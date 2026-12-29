import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {Matrix4} from 'three';
import {parts,groups} from '../src/inventory.js';
import {placements} from '../src/geometry/marks.js';
import {build} from '../src/kit.js';
import {compose} from '../src/geometry/joints.js';
import {defaults,apply} from '../src/rig.js';
import {plans} from '../src/steps.js';
import {restore,prepared,embedded} from '../src/cache.js';
import {bake,slices} from '../scripts/bake.js';

const now=()=>performance.now(),start=now(),original=build(),cold=now()-start;
const blob=bake(original),bytes=gunzipSync(blob);
const datasets=[0,12.5,50,100,'mixed'].map(t=>
  Object.fromEntries(Object.keys(plans).map((key,i)=>[key,t==='mixed'?(19*i)%101:t])));
const modes=[{},...['plain','sticker','foil','example','transfer'].map(decals=>({decals})),
 {motions:{rail:49}},{gear:false},{mode:'frame'},{carry:'hip',weapon:'bazooka'},{carry:'shield',shield:'back'},
 {view:'core',stand:true},{view:'core',motions:{fold:75}},{view:'core',explode:100},
 {motions:datasets.at(-1),explode:29},{view:'left-arm',motions:datasets.at(-1)},
 {view:'head',motions:{head:-100,headPitch:0}},{view:'head',motions:{head:0,headPitch:100}},
 {view:'head',motions:{head:-88,headPitch:92},hidden:new Set(['head-g6'])},
 {view:'head',only:true,part:'head-c4'},{view:'javelin'},{weapon:'dual'}];
function snapshot(){
 const out=[];
 for(let p of parts){
   const {key,inside,support,effect,joint,rest,dir,side,box,center,radius,motion,decals,markings}=p;
   const steps=datasets.map(v=>compose(new Matrix4(),motion,v).elements);
   out.push({key,inside,support,effect,joint,rest,dir,side,box,center,radius,motion,decals,markings,steps})
 }
 const poses=modes.map(state=>{
   apply({...defaults(),...state});
   return groups.flatMap(g=>[g.node,...g.node.children].map(node=>
      [node.name,node.visible,node.matrix.elements.slice(),node.children.map(child=>child.visible)]))
 });
 return JSON.stringify([out,placements,poses])
}
const base=snapshot();
const before=now(),restored=restore(bytes),ms=now()-before;
assert.deepEqual(restored.stats,original.stats);
function validate(root){
 let floats=0,bins=0;
 const list=n=>{const meshes=[];n.traverse(m=>{if(m.isMesh)meshes.push(m)});return meshes};
 const a=list(original.root),b=list(root);
 assert.equal(a.length,b.length);
 for(let i=0;i<a.length;i++){
   const previous=a[i],current=b[i];
   assert.equal(previous.name,current.name);
   for(const key of ['color','layer','placement'])assert.equal(previous.userData[key],current.userData[key]);
   for(const key of ['position','normal']){
     const u=previous.geometry.attributes[key].array,v=current.geometry.attributes[key].array;
     assert.equal(u.length,v.length);assert.equal(Buffer.compare(Buffer.from(u.buffer),Buffer.from(v.buffer)),0,previous.name+' '+key);
     floats+=u.length
   }
   bins++
 }
 const snap=snapshot();
 if(snap!==base){
   const i=Array.from({length:Math.min(snap.length,base.length)},(_,i)=>i).find(j=>base[j]!==snap[j]);
   throw Error('Model state mismatch at '+i+' '+base.slice(i-72,i+64)+' vs '+snap.slice(i-72,i+64))
 }
 return {floats,bins}
}
const report={...validate(restored.root),parts:parts.length,placements:placements.length,states:modes.length,jointStates:datasets.length,bytes:blob.length,triangles:restored.stats.triangles};
const {files,version}=slices(blob),names=Array.from(files.keys(),key=>key+'?v='+version);
let calls=0;
globalThis.location=new URL('https://example.invalid/subdirectory/');
globalThis.fetch=async path=>{
  calls++;
  const url=new URL(path,location);
  assert.equal(url.search,'?v='+version);
  const body=files.get(url.pathname.slice('/subdirectory/'.length));
  if(!body)return new Response('Missing',{status:404});
  return new Response(body)
};
const remote=await prepared(names);
assert.equal(calls,files.size);validate(remote);
assert.equal(await prepared([...names.slice(0,-1),'wrong.bin?v='+version]),null);
assert.equal(await prepared(names.slice().reverse()),null);
location.protocol='file:';
globalThis.location=new URL('file:///offline.html');
calls=0;assert.equal(await prepared(names),null);assert.equal(calls,0);
const inline=Array.from(files.values(),chunk=>chunk.toString('base64'));
const native=Uint8Array.fromBase64;
try{
 Uint8Array.fromBase64=undefined;
 validate(await embedded(inline))
}finally{Uint8Array.fromBase64=native}
assert.equal(calls,0);
assert.equal(await embedded(inline.slice(1)),null);
assert.equal(await embedded(['!bad']),null);
assert.equal(calls,0);
assert.throws(()=>restore(bytes.subarray(0,-20)),/Truncated/);
fs.mkdirSync('artifacts',{recursive:true});
fs.writeFileSync('artifacts/cache.json',JSON.stringify(report,null,2)+'\n');
console.log(report,{buildMS:Math.round(cold),restoreMS:Math.round(ms)});
