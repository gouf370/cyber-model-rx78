import fs from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=fileURLToPath(new URL('..',import.meta.url));
const sources=process.argv.slice(2).filter(a=>!a.startsWith('--'));
const rows={},metrics={};
let count=0,hits=0;
for(const name of sources.length?sources:['artifacts/strokes.json']){
 const data=JSON.parse(fs.readFileSync(name,'utf8'));
 Object.assign(rows,data.result);Object.assign(metrics,data.log);count+=data.count;hits+=data.hits
}
if(Object.keys(rows).length!==31)throw Error('Expected the 31 equipment assemblies');
const keys=Object.keys(rows).sort(),ranges=[],sets=[],out=[];
function intern(list,thing){
 const value=JSON.stringify(thing);
 const idx=list.indexOf(value);return idx>=0?idx:list.push(value)-1
}
for(let key of keys){
 const lines=Object.entries(rows[key]).map(([k,v])=>intern(ranges,[k,...v]));
 const s=intern(sets,Object.keys(metrics[key]));
 out.push(" '"+key+"':["+s+",["+lines.join(',')+"]]")
}
let js=[
 '// From npm run calibrate:poses. Closed intervals containing the mount pose.',
 '// Each stop names the two parts touching at the next slider step.',
 'const rows=[',...ranges.map(s=>' '+s+','),'];',
 'const keys=[',...sets.map(s=>' '+s+','),'];',
 'const index={',out.join(',\n'),'};',
 'export const stops=Object.fromEntries(Object.entries(index).map(([id,[s,ids]])=>{',
 ' const range=Object.fromEntries(keys[s].map(k=>[k,null]));',
 ' for(const i of ids){const [k,...q]=rows[i];range[k]=q}',
 ' return [id,range]',
 '}));',''].join('\n');
const file=resolve(root,'src/stops.js');
if(process.argv.includes('--verify')){
 if(fs.readFileSync(file,'utf8')!==js)throw Error('Recalculate stops with npm run calibrate:poses')
}else fs.writeFileSync(file,js);
const report={count,hits,presets:keys.length,axes:keys.reduce((n,k)=>n+Object.keys(metrics[k]).length,0),
              withLimits:keys.reduce((n,k)=>n+Object.keys(rows[k]).length,0)};
console.log(report);
fs.writeFileSync(resolve(root,'artifacts/pose-range.json'),JSON.stringify(report,null,2)+'\n');
