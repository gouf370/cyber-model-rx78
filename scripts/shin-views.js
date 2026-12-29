// Pass a revision 2 checkout as argv[2], or set SERIES to reuse matched
// sets previously rendered with scripts/precision.js and COMMON_SHADER=1.
import {readFileSync,writeFileSync,mkdirSync,copyFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {comparisons} from '../src/flow.js';
const {paths}=comparisons.find(v=>v.key==='shin');
const records=[];
for(const [version,stage,root] of [['v2','first',process.argv[2]],['v3','final','.']]){
 const src=(process.env.SERIES||'artifacts/series')+'/shin-'+version;
 if(!process.env.SERIES){
   assert(root,'Give the directory of the previous source as the argument');
   execFileSync(process.execPath,['scripts/precision.js',src,root,...paths],{
     env:{...process.env,COMMON_SHADER:'1',SAMPLES:'2',MAT:'original',LAMP:'0'},stdio:'inherit'});
 }
 const rows=JSON.parse(readFileSync(src+'/cameras.json','utf8'));
 const cams=paths.map(key=>rows.find(row=>row.key===key));
 assert(cams.every(c=>c?.state.origin==='right-leg-j10'&&c.factor===2&&c.mat==='original'&&c.light===0));
 records.push(cams);
}
assert.deepEqual(records[0],records[1]);
for(const [i,label] of ['first','final'].entries()){
 const folder='docs/shin-'+label;
 const src=(process.env.SERIES||'artifacts/series')+'/shin-v'+(2+i);
 mkdirSync(folder,{recursive:true});
 for(const {key} of records[i])copyFileSync(src+'/'+key+'.png',folder+'/'+key+'.png');
}
writeFileSync('docs/shin-cameras.json',JSON.stringify(records[1],null,1)+'\n');
console.log(paths.length,'matched photographs of the two digital assemblies');
