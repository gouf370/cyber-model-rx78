// Reproduce from a revision-2 BASE, or reuse the larger camera series via
// SERIES=artifacts/series. Never scale or crop the two versions separately.
import {comparisons} from '../src/flow.js';
import {spawnSync} from 'node:child_process';
import {strict as assert} from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
const base=process.env.BASE,series=process.env.SERIES||'artifacts/series';
const list=name=>comparisons.find(p=>p.key===name).paths;
const body=[...list('body'),...list('surface')],light=list('light');
if(!process.env.SERIES){
 if(!base)throw Error('Specify the revision 2 directory with BASE');
 function render(dir,root,take,angle){
   const run=spawnSync(process.execPath,['scripts/precision.js',series+'/'+dir,root,...take],{
     stdio:'inherit',env:{...process.env,COMMON_SHADER:'',MAT:'original',SAMPLES:'2',LAMP:String(angle)}
   });
   if(run.status)throw Error('Failed rendering '+dir)
 }
 render('v2',base,body,0);
 render('v3','.',body,0);
 render('upper-west-v3','.',light,-66);
 render('upper-east-v3','.',light,64)
}
const cameras=[];
function take(folder,file,zone,slot,lamp){
 const src=path.join(series,folder),target='docs/'+zone+'-'+slot;
 const lines=JSON.parse(fs.readFileSync(path.join(src,'cameras.json')));
 const camera=lines.find(r=>r.key===file);
 assert(camera,file);assert.equal(camera.light,lamp);
 const bytes=fs.readFileSync(path.join(src,file+'.png'));
 assert.equal(camera.w,bytes.readUInt32BE(16));
 assert.equal(camera.h,bytes.readUInt32BE(20));
 const {state,light,...rest}=camera;
 const spec={...rest,state:{step:0,explode:0,weapon:'rifle',shield:'arm',...state}};
 fs.mkdirSync(target,{recursive:true});
 fs.writeFileSync(path.join(target,file+'.png'),bytes);
 return spec
}
for(const zone of ['body','surface','light']){
 const lamps=zone==='light'?[-66,64]:[0,0];
 const folders=zone==='light'?['upper-west-v3','upper-east-v3']:['v2','v3'];
 for(const file of list(zone)){
    const one=take(folders[0],file,zone,'first',lamps[0]),two=take(folders[1],file,zone,'final',lamps[1]);
    assert.deepEqual(one,two,file+' registration');
    cameras.push({zone,...one,lamps,editions:zone==='light'?[3,3]:[2,3]})
 }
}
fs.writeFileSync('docs/finish-cameras.json',JSON.stringify(cameras,null,1)+'\n');
console.log(cameras.length,'matched views, including',light.length,'lighting pairs')
