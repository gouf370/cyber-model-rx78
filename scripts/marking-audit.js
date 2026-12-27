import {orientation} from '../src/view.js';
import {compareLayout} from './marking-layout.js';
import {guide,faces} from './marking-guide.js';
import {V} from '../src/geometry/tools.js';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {build} from '../src/kit.js';
import {parts,byKey,groups} from '../src/inventory.js';
import {placements} from '../src/geometry/marks.js';
import {seals,dry,foil,kindNames} from '../src/geometry/artwork.js';
import {markCamera} from '../src/mark-view.js';
import {apply,defaults,decalLayers} from '../src/rig.js';
import {raster} from '../src/raster.js';
import {capture} from './image.js';
const {root}=build();
const draw=process.argv.includes('--capture'),strict=process.argv.includes('--strict');
const data=[],bad=[];
const W=320,H=186;
const out='artifacts/stamp-audit';
fs.mkdirSync(out,{recursive:true});
function sample(cam,m,save){
 const mask=new Uint8Array(W*H);
 const {pick,depth}=raster(root,cam,W,H,{mask,target:m.key,fast:true});
 if(save)save.depth=depth;
 const count=mask.reduce((sum,val)=>sum+val,0);
 for(let i=0;i<mask.length;i++)if(mask[i])assert.equal(pick[i],byKey[m.part].idx,m.key+' shared pick');
 return count
}
const accepted={};
assert.equal(placements.length,91);
assert.equal(Object.keys(guide).length,58);
const ids=t=>Array.from(t).sort().join('');
for(const p of parts)assert.equal(ids(p.markings.map(m=>m.id)),ids(guide[p.key]||''),p.key+' placement list');
for(const k of Object.keys(faces))assert(placements.some(m=>m.key===k),'Cannot find '+k);
assert.equal(Object.keys(faces).length,placements.length);
const projected=compareLayout(root);
let transforms=0,normalChecks=0,rigidError=0;

for(const m of placements){
 const {key,part,group,layer,id}=m,p=byKey[part],node=p.node;
 const st={...defaults(),view:group,mark:key,stand:false,effects:'hide'};
 apply(st);
 if(faces[key]){
   let [sign,axis]=faces[key];
   if(group==='sabers')apply({...defaults(),shield:'none'});
   root.updateMatrixWorld(true);
   const dir=V(...m.normal).transformDirection(node.matrixWorld);
   const up=V(...m.up).transformDirection(node.matrixWorld);
   assert(dir[axis.toLowerCase()]*(sign==='-'?-1:1)>.65,key+' wrong side');
   if(layer===3)assert(up.y>.7,key+' rotated text');
   if(m.id==='た')assert(up.z>.98,key+' wing direction');
   if(group==='core'&&m.id==='く')assert(up.x*(part==='core-d13'?-1:1)>.95,key+' lid direction');
   if(group==='shield'&&(m.id==='ひ'||m.id==='ふ'))assert(m.center[0]*(m.id==='ひ'?1:-1)>0,key+' reversed bracket');
   normalChecks++;apply(st);
 }
 const cam=markCamera(m,W,H,[0,0,0,0],null,true);
 node.updateWorldMatrix(true,false);
 const oriented=orientation(cam.yaw,cam.pitch).multiply(node.matrixWorld);
 const screenUp=V(...m.up).transformDirection(oriented).y;
 assert(screenUp>.90,key+' upside down reading camera '+screenUp);
 const stamped={},peeled={};
 const seen=sample(cam,m,stamped);
 const reverse=layer===1?null:sample({...cam,yaw:cam.yaw+180,pitch:-cam.pitch},m);
 if(draw)capture(root,out+'/'+String(data.length+1).padStart(2,'0')+'.png',{cam,w:W,h:H,factor:2,quality:1});
 for(let part of parts)part.node.visible=part===p;
 for(let obj of node.children)obj.visible=obj.userData.placement===key;
 const peak=sample(cam,m),visible=seen/Math.max(1,peak);
 const visibleOK=peak>0&&seen>0&&(m.lens||visible>.975)&&!reverse;
 const relativeDepth=m.range?(m.range[1]-m.range[0])/m.width:null;
 const mapped=m.lens||Math.abs(m.coverage-1)<.0005&&relativeDepth<.15;
 if(!visibleOK||!mapped){
   const issue=[key,m.location,'seen',seen,peak,visible.toFixed(4),'reverse',reverse,'mapped',m.coverage?.toFixed(4)];
   console.log(...issue);bad.push(key)
 }
 for(let mode of Object.keys(decalLayers)){
   apply({...st,decals:mode});
   const marks=node.children.filter(a=>a.userData.placement===key);
   assert(marks.length>0,key+' not bound');
   let yes=mode==='guide'||mode!=='plain'&&layer===1||mode==='transfer'&&layer===3||mode==='sticker'&&layer===2;
   assert(marks.every(a=>a.visible===yes),key+' mode '+mode)
 }
 apply({...st,mark:key,peel:true});
 for(let mesh of node.children)assert.equal(mesh.visible,mesh.userData.placement!==key,key+' individual peel');
 assert.equal(sample(cam,m,peeled),0,key+' residual ink');
 // Printed details must not alter the plastic depth used by the AO pass.
 if(layer>1)assert.deepEqual(stamped.depth,peeled.depth,key+' raised ink');
 // Check registration of each child mesh during separation, isolated inspection,
 // detachment, reattachment and the actual hinge sweep of its owner.
 const marks=node.children.filter(a=>a.userData.placement===key);
 const stages=[{}, {explode:50},{explode:100},{detach:new Set([part])},{part,only:true}];
 for(const k of new Set(p.motion.map(q=>q.key)))for(const v of [0,50,100])stages.push({motions:{[k]:v}});
 for(const pose of stages){
   apply({...st,...pose});
   node.updateWorldMatrix(true,true);
   for(const a of marks){
     const rel=node.matrixWorld.clone().invert().multiply(a.matrixWorld).elements;
     const err=Math.max(...rel.map((q,i)=>Math.abs(q-(i%5===0?1:0))));
     rigidError=Math.max(rigidError,err);
     assert(err<1e-8&&a.visible,key+' drift');
   }
   transforms++;
 }
 const angle=[cam.yaw,cam.pitch].map(d=>+d.toFixed(3));
 data.push({...m,screenUp,relativeDepth,camera:angle,seenPixels:seen,inkPixels:peak,exposedRatio:visible,reversePixels:reverse});
 accepted[id]=(accepted[id]||0)+1;
}
const kinds=Object.keys({...foil,...seals,...dry});
assert.deepEqual(Object.keys(accepted).sort(),kinds.sort());
assert.equal(new Set(placements.map(m=>m.key)).size,placements.length);
for(let p of parts)for(let m of p.node.children){
 const {placement,layer}=m.userData;if(!layer)continue;
 assert(p.markings.some(x=>x.key===placement&&x.layer===layer),p.key+' unregistered mark')
}
let report={projected,depthComparisons:placements.filter(m=>m.layer>1).length,kit:'MG RX-78-2 Gundam Ver.2.0 · 557',reference:'P.10 / P.23',layers:[1,2,3].map(n=>({name:kindNames[n],designs:new Set(placements.filter(m=>m.layer===n).map(m=>m.id)).size,sites:placements.filter(m=>m.layer===n).length})),
 carriers:parts.filter(p=>p.markings.length).length,normalChecks,transforms,rigidError,designs:kinds.length,total:data.length,methods:'每处在所在组装好、无支架、默认姿势下，以专用视角比较可见墨层与单独墨层像素（320 × 186）。箔贴允许被眼檐遮挡，印字背面另查翻面漏出。覆盖率只指模型表面投影。标记贴和干转印逐项揭下前后逐像素对比深度。另查逐项揭贴、方向、分解、拆下及关联动作。深度变化超过标记宽度的 15% 时复核是否误入邻面，本阈值只用于本模型排错。',countPerID:accepted,issues:bad,placements:data};
console.log({layers:report.layers,carriers:report.carriers,total:data.length,issues:bad.length,projected:projected.length,transforms,normalChecks,rigidError});
fs.writeFileSync('artifacts/markings.json',JSON.stringify(report,(_,x)=>typeof x==='number'?+x.toFixed(6):x,2)+'\n');
if(strict)assert.equal(bad.length,0,'Check surface visibility and carrier clipping');
