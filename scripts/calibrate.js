import {readFileSync,writeFileSync} from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {build} from '../src/kit.js';
import {capture} from './image.js';
import {V} from '../src/geometry/tools.js';
import {apply,defaults} from '../src/rig.js';
import {fit,visibleBounds,orientation} from '../src/view.js';
import * as joints from '../src/geometry/joints.js';
import {placements} from '../src/geometry/marks.js';
import {buildStudy} from '../src/geometry/study.js';
const {root}=build();
const study=buildStudy();
const info={};
const saved=JSON.parse(readFileSync('docs/viewpoints.json','utf8'));
const current={root,apply,defaults,joints};
let previous;
if(process.env.BASE){
 const get=id=>import(pathToFileURL(path.resolve(process.env.BASE,'src/'+id+'.js')));
 const kit=await get('kit');
 previous={...kit.build(),...await get('rig'),joints:await get('geometry/joints')};
 const old=await get('geometry/marks');
 if(old.placements.length!==91||placements.length!==92)throw Error('Expected revision 2 as BASE');
}
// Use one common projection. Normalise only the display pose of the leg
// and the foot, in the frame of the unloaded kit part, before measuring
// the union of the two envelopes. Never fit the two images separately.
function detail(kind,view,w,h,angles,folder){
 function prepare(edition){
   const {root,joints,apply,defaults}=edition;
   root.matrixAutoUpdate=false;
   apply({...defaults(),view});
   root.matrix.identity();
   if(folder==='leg')root.matrix.copy(joints.legHome(1)).invert();
   if(folder==='foot')root.matrix.copy(joints.footHome(1)).invert();
   root.updateMatrixWorld(true);
 }
 const versions=previous?[['first',previous],['final',current]]:[['final',current]];
 for(const [,edition] of versions)prepare(edition);
 for(let [yaw,pitch] of angles){
   const name=kind+'-'+yaw+'_'+pitch;
   const oldKey=folder+'-first/'+name,record=saved[oldKey];
   let center,scale;
   if(previous){
     const a=visibleBounds(root,yaw,pitch,null,true);
     const b=visibleBounds(previous.root,yaw,pitch,null,true);
     const box=a.box.union(b.box),size=box.getSize(V());
     center=box.getCenter(V()).applyMatrix4(orientation(yaw,pitch).invert());
     scale=.916*Math.min(w/size.x,h/size.y)
   }else{
     if(!record||record.w!==w||record.h!==h)throw Error('Missing fixed camera. Supply BASE for the control images.');
     center=V(...record.center);scale=record.scale;
     info[oldKey]=record
   }
   const cam={yaw,pitch,scale,x:0,y:0,center};
   for(const [version,edition] of versions){
     const id=folder+'-'+version+'/'+name;
     const q=visibleBounds(edition.root,yaw,pitch,null,true).box;
     const c=center.clone().applyMatrix4(orientation(yaw,pitch));
     const border=Math.min(w/2-scale*Math.max(q.max.x-c.x,c.x-q.min.x),
                           h/2-scale*Math.max(q.max.y-c.y,c.y-q.min.y));
     if(border<4)throw Error(id+' needs a wider shared frame. Supply BASE to refit both editions.');
     capture(edition.root,'docs/'+id+'.png',{w,h,factor:2,cam,quality:2});
     info[id]={w,h,yaw,pitch,scale,center:center.toArray(),registration:edition.root.matrix.toArray()}
   }
 }
 for(const [,edition] of versions){
   edition.root.matrix.identity();edition.root.matrixAutoUpdate=true;
 }
 console.log('Rendered fixed cameras',folder)
}
function run(kind,state,w,h,angles,folder,opts={}){
 const scene=state.study?study:root;
 apply({...defaults(),...state});
 for(let [yaw,pitch=0] of angles){
   const name=kind+'-'+yaw+(folder==='calibration'?'':'_'+pitch);
   const cam=folder==='calibration'?{yaw,pitch,scale:4,center:V(0,90,0),x:0,y:0}:fit(scene,w,h,[yaw,pitch],.92);
   capture(scene,'docs/'+folder+'/'+name+'.png',{w,h,factor:2,cam,quality:2,...opts});
   info[folder+'/'+name]={w,h,yaw,pitch,scale:cam.scale,center:cam.center.toArray()};
 }
 console.log('Rendered',folder,kind)
}
const strip=[[0,0],[90,0],[180,0],[24,0]];
run('block',{study:true},432,800,strip,'calibration');
run('detail',{gear:false},432,800,strip,'calibration');
run('frame',{gear:false,mode:'frame'},432,800,strip,'calibration');
detail('head','head',668,612,[[0,0],[33,6],[90,0],[180,8]],'head');
detail('left-leg','left-leg',396,740,[[0,0],[33,4],[90,0],[180,0]],'leg');
detail('left-foot','left-foot',554,476,[[0,1],[36,12],[95,2],[184,11],[8,-87]],'foot');
detail('chest','chest',612,574,[[0,0],[26,15],[90,0],[171,21]],'chest');
run('complete',{},620,866,[[16,6],[-37,3],[126,4]],'finished');
run('head',{view:'head',explode:100},666,569,[[42,15]],'finished');
run('core',{view:'core',stand:false},735,535,[[29,22]],'finished');
run('core',{view:'core',motions:{fold:100}},528,431,[[137,-33]],'finished');
run('shield',{view:'shield',motions:{visor:100}},426,720,[[145,6]],'finished');
run('full',{explode:100},820,824,[[28,12]],'finished');
for(let light of [-55,0,55])for(let view of ['sabers','javelin','core']){
 run(view,{view,stand:false},view==='core'?372:168,view==='core'?262:509,[[35,9]],'lighting/'+light,{light})
}
writeFileSync('docs/viewpoints.json',JSON.stringify(info,null,1)+'\n')
