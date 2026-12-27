import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {build} from '../src/kit.js';
import {capture} from './image.js';
import {V} from '../src/geometry/tools.js';
import {apply,defaults} from '../src/rig.js';
import {fit,visibleBounds} from '../src/view.js';
import {parts,groupMap,groups} from '../src/inventory.js';
import {buildStudy} from '../src/geometry/study.js';
const {root}=build();
const study=buildStudy();
const info={};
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
run('head',{view:'head'},500,474,[[0,0],[33,6],[90,0],[180,8]],'head-final');
run('left-leg',{view:'left-leg'},284,544,[[0,0],[33,4],[90,0],[180,0]],'leg-final');
run('left-foot',{view:'left-foot'},296,265,[[0,1],[36,12],[95,2],[184,11],[8,-87]],'foot-final');
run('chest',{view:'chest'},405,383,[[0,0],[26,15],[90,0],[171,21]],'chest-final');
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
