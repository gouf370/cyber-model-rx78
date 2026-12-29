// A carrier may be highlighted or have a different finish. The visible
// printing on it, including the burnished eye-mask, must not be re-tinted.
import {mkdirSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {build} from '../src/kit.js';
import {defaults,apply} from '../src/rig.js';
import {byKey} from '../src/inventory.js';
import {placements} from '../src/geometry/marks.js';
import {raster} from '../src/raster.js';
import {markCamera} from '../src/mark-view.js';
import {fit,project} from '../src/view.js';
import {theme,passes} from '../src/finish.js';
import {palette} from '../src/geometry/tools.js';

const {root}=build(),w=246,h=153;
const report={w,h,printed:0,fullPasses:0,tests:[],scenes:[]};
const selected=new Set(['ア','イ','ウ','A','B','F','H','I','ね','し','な','の','こ','ぬ','お','う','O','M','N','ひ','ち']);
const lit=new Set();
const read=(cam,opts)=>raster(root,cam,w,h,opts);
const identical=(a,b)=>a.length===b.length&&Buffer.compare(
  Buffer.from(a.buffer,a.byteOffset,a.byteLength),Buffer.from(b.buffer,b.byteOffset,b.byteLength))===0;
for(let m of placements){
 const p=byKey[m.part],mask=new Uint8Array(w*h);
 const state={...defaults(),view:m.group,mark:m.key,decals:m.example?'example':'guide',stand:false,effects:'hide'};
 apply(state);
 const camera=markCamera(m,w,h,undefined,null,true);
 const full=selected.has(m.id)&&!lit.has(m.id)||m.example||m.group==='sabers';
 if(full){lit.add(m.id);report.fullPasses++}
 const fast=!full,light=full?37:-24;
 const base=read(camera,{mask,target:m.key,fast,light});
 const picked=read(camera,{select:p.idx,light,fast});
 const coated=read(camera,{hover:p.idx,metal:true,light,fast});
 let ink=0,tinted=0,changed=0;
 for(let image of [picked,coated]){
   assert(identical(image.pick,base.pick),m.key+' changed IDs');
   assert(identical(image.depth,base.depth),m.key+' changed depth');
 }
 for(let i=0;i<mask.length;i++){
    if(mask[i]){
      ink++;assert.equal(base.pick[i],p.idx,m.key+' hit test');
      for(let j=i*4;j<i*4+4;j++){
        if(base.data[j]!==picked.data[j]||base.data[j]!==coated.data[j]){tinted++;break}
      }
    }else if(base.pick[i]===p.idx&&base.data[i*4+2]!==picked.data[i*4+2])changed++
 }
 report.tests.push({key:m.key,fast,light,ink,tinted,changed});
 if(tinted||!ink)console.log('Review',report.tests.at(-1));
 report.printed+=ink;
}
assert.equal(report.tests.length,92);
const paint=Object.fromEntries(Object.keys(palette).map(c=>[c,theme(c)]));
for(let [name,state,angle,zoom] of [
 ['front',{gear:false},[0,1],1],
 ['chest',{view:'chest',motions:{vents:48,hatch:51}},[29,12],1.63],
 ['eye',{view:'head'},[-17,6],3.87],
 ['waist',{view:'waist',motions:{sideSkirt:89,skirt:94,heat:100}},[32,45],1.86],
 ['clear crystal',{view:'javelin'},[-36,15],1],
 ['clear canopy',{view:'core',stand:false,motions:{canopy:73}},[-44,15],1.924],
 ['swords',{view:'sabers'},[33,6],1],
 ['rifle',{view:'rifle'},[61,4],2.05],
 ['ankle',{view:'left-foot',motions:{leftCuff:79,leftArch:91,leftAnkle:78}},[182,12],1.61],
 ['suspension',{view:'left-leg',mode:'frame',motions:{leftKnee:60}},[44,-27],2.586]
]){
 apply({...defaults(),...state});root.updateMatrixWorld(true);
 const cam=fit(root,w,h,angle,.91*zoom),camera=project(cam,w,h);
 const meshes=cull=>passes(root,paint,camera,{cull}).queues.flat().length;
 const base=read(cam,{light:-54});
 const all=read(cam,{light:-54,cull:false});
 const alternate=read(cam,{light:54});
 const lamp=read(cam,{light:-54,shadows:false});
 for(let q of [all,alternate,lamp]){
   assert(identical(q.pick,base.pick)&&identical(q.depth,base.depth),name+' changed pick/depth')
 }
 assert(identical(all.data,base.data),name+' incorrectly culled');
 let filled=0,total=0,shadow=0;
 for(let k=0;k<base.pick.length;k++){
    if(!base.pick[k])continue;
    filled++;
    if(base.data[4*k]+3<lamp.data[4*k])shadow++;
    for(let j=0;j<3;j++)total+=Math.abs(base.data[4*k+j]-alternate.data[4*k+j]);
 }
 const swing=total/(3*filled);
 report.scenes.push({name,filled,swing,shadow,before:meshes(false),after:meshes(true)});
 assert(filled>0&&swing>.4,name+' lamp check');
 console.log(name,filled,'shaded',shadow,'light change',swing.toFixed(2),meshes(false),meshes(true))
}
mkdirSync('artifacts',{recursive:true});
writeFileSync('artifacts/finish.json',JSON.stringify(report,null,2)+'\n');
console.log(report.tests.length,'markings,',report.printed,'sampled ink pixels,',report.fullPasses,'with shadows');
for(let t of report.tests)assert(t.ink>0&&!t.tinted,t.key);
assert(report.scenes[0].shadow>0&&report.scenes.some(q=>q.after<q.before));
