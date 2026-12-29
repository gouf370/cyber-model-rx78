import {stops} from './stops.js';
// Test the assembled pose. The kit can still be opened, peeled or
// inspected part by part without disturbing a held grip.
import {BufferAttribute,BufferGeometry,Box3,Matrix4} from 'three';
import {MeshBVH} from 'three-mesh-bvh';
import {parts,groups,byKey} from './inventory.js';

// Local trees are lazy. Build from a private copy of positions only,
// with the full marking stack present, regardless of the display mode.
let pool=new WeakMap();
function record(p){
 let r=pool.get(p.node);
 if(!r){
   r={p,world:new Matrix4(),box:new Box3(),seen:new WeakMap()};
   pool.set(p.node,r)
 }
 return r
}
function geometry(r){
 if(r.mesh)return r.mesh;
 const g=new BufferGeometry(),list=r.p.node.children.map(m=>m.geometry.attributes.position.array);
 let pos=new Float32Array(list.reduce((n,a)=>n+a.length,0)),cursor=0;
 for(let a of list){pos.set(a,cursor);cursor+=a.length}
 g.setAttribute('position',new BufferAttribute(pos,3));
 g.boundsTree=new MeshBVH(g,{maxLeafTris:10});
 return r.mesh=g
}
// The same rigid fit expressed through a different world-space parent
// can differ by floating-point noise. Keep the full-precision matrix on
// a miss. The tolerance is below a single float32 ulp at 0.001 mm.
function same(a,b){
 for(let i=0;i<16;i++)if(Math.abs(a.elements[i]-b.elements[i])>1e-11)return false;
 return true
}
const rel=new Matrix4(),localBox=new Box3();
function touches(a,b){
 if(!a.box.intersectsBox(b.box))return false;
 rel.copy(a.world).invert().multiply(b.world);
 let entry=a.seen.get(b);
 if(entry&&same(entry.pose,rel))return entry.contact;
 // A second rejection in component space avoids many expensive checks
 // of tilted or narrow pieces (gun barrel, saber, shield edges).
 if(!localBox.copy(b.p.box).applyMatrix4(rel).intersectsBox(a.p.box))return false;
 const contact=geometry(a).boundsTree.intersectsGeometry(geometry(b),rel);
 if(entry){entry.pose.copy(rel);entry.contact=contact}
 else a.seen.set(b,{pose:rel.clone(),contact});
 return contact
}
function test(a,b){
 if(!a.box.intersectsBox(b.box))return;
 for(let x of a.parts){
   if(!x.box.intersectsBox(b.box))continue;
   for(let y of b.parts)if(touches(x,y))return [x.p,y.p]
 }
}
export function probe(frame){
 const active=[];
 for(let g of groups){
   if(g.extra&&!g.gear||g.gear&&!frame.arms.includes(g.key))continue;
   const make=()=>({name:g.key,parts:[],box:new Box3(),moving:g.gear||g.key.endsWith('-arm')});
   const block=make(),other=g.key==='sabers'?make():null;
   for(let p of g.parts){
     if(p.support)continue;
     const r=record(p);
     if(!frame.place(r.world,p))continue;
     const dst=other&&p.index===2?other:block;
     dst.box.union(r.box.copy(p.box).applyMatrix4(r.world));
     dst.parts.push(r)
   }
   active.push(block);
   if(other)active.push(other)
 }
 for(let i=active.length-1;i>0;i--){
   const a=active[i];
   for(let j=i-1;j>=0;j--){
     const b=active[j];
     if(!a.moving&&!b.moving)continue;
     const pair=test(a,b);
     if(pair)return pair
   }
 }
}
// Complete one-slider sweeps are computed once, offline. Use only
// integer samples in their original loadout. A second input, even one
// affecting a different body group, gets a fresh test on the meshes.
const results=new Map();
let model;
function answer(inputs,moves,pair){
 if(!pair)return null;
 const changed=Object.keys(inputs).filter(k=>inputs[k]!==moves[k]);
 return {moves,pair:pair.map(key=>byKey[key]),changed}
}
function stop(range,k,moves){
 const d=range?.[k];
 if(!d)return;
 if(moves[k]<d[0]){moves[k]=d[0];return d[2]}
 if(moves[k]>d[1]){moves[k]=d[1];return d[3]}
}
function limitingPair(st,keys,range,moves){
 let pair;
 // The moving palm and the held grip share a transform. I13 or I12
 // will meet the grip at the same aperture regardless of arm posture.
 if(st.carry==='hand'){
   pair=stop(range,'rightHand',moves);
   if(st.weapon==='dual')pair=stop(range,'leftHand',moves)||pair
 }
 // A low launcher can also clear the cover BELOW it. Do not jump to
 // that disjoint interval through F13 when adjusting just the elbow.
 if(st.weapon==='bazooka'&&st.carry==='hand'&&
    !keys.some(k=>/^right(Arm|Pitch|Out|Twist|Shoulder|Lean|Wrist|Tilt)$|^bazGrip$/.test(k))){
    pair=stop(range,'rightElbow',moves)||pair
 }
 return pair
}
const joint=/^(right|left)(Arm|Elbow|Tilt|Twist|Wrist|Shoulder|Hand|Lean|Out|Pitch|Index|Grip)$/;
function avoid(moves,collide,neutral){
 const hit=collide(moves);
 if(!hit)return;
 // Solve deterministically from the mount pose. A deep link must
 // resolve identically regardless of the last frame or drag direction.
 const active=Object.keys(moves).filter(k=>moves[k]!==(neutral[k]??0));
 const sides=new Set();
 for(const p of hit){
   const g=p.group;
   if(g==='shield'||g==='left-arm'||g==='sabers'&&p.index===2)sides.add('left');
   if(g==='right-arm'||g==='sabers'&&p.index===1||['napalm','rifle','bazooka','javelin','hammer'].includes(g))sides.add('right')
 }
 const arm=active.filter(k=>joint.test(k)&&[...sides].some(s=>k.startsWith(s)));
 const bend=arm.filter(k=>k.endsWith('Elbow'));
 const raise=arm.filter(k=>k.endsWith('Arm'));
 const swing=arm.filter(k=>!k.endsWith('Shoulder'));
 const both=active.filter(k=>joint.test(k)||/^(scope|grip|sight|bazGrip|bracket|rail|visor|hooks)$/.test(k));
 const tried=new Set();
 // Prefer the smallest intervention, never translate the gun off its
 // mounting peg. Verify every candidate in the assembled pose.
 for(const keys of [bend,raise,swing,arm,both,active]){
   if(!keys.length||tried.has(keys.join()))continue;
   tried.add(keys.join());
   const span=Math.max(...keys.map(k=>Math.abs(moves[k]-(neutral[k]||0))));
   if(!span)continue;
   let best,obstacle=hit;
   const sample=i=>{
     const trial={...moves};
     for(const k of keys){
       const start=neutral[k]||0;
       trial[k]=start+Math.trunc((moves[k]-start)*i/span)
     }
     const conflict=collide(trial);
     if(conflict){obstacle=conflict;return false}
     best=trial;return true
   };
   if(!sample(0))continue;
   let lo=0,hi=span;
   while(hi-lo>1){
     const i=lo+Math.floor((hi-lo)/2);
     if(sample(i))lo=i;
     else hi=i
   }
   Object.assign(moves,best);
   return obstacle.map(p=>p.key)
 }
 // Explicit zero values can override automatic lift/cover linkages.
 // An empty set restores those linkages as well as all original angles.
 for(const k of Object.keys(moves))delete moves[k];
 return hit.map(p=>p.key)
}
export function resolve(state,raw,evaluate,frame){
 const inputs=state.motions;
 if(raw.noArm||!inputs||!parts[0].node)return raw;
 const keys=Object.keys(inputs);
 if(!keys.length)return raw;
 if(model!==parts[0].node){model=parts[0].node;results.clear()}
 const config=[raw.weapon,raw.carry,raw.armShield?'arm':raw.backShield?'back':'none'].join('/');
 const cache=config+JSON.stringify(inputs);
 if(!results.has(cache)){
   const moves={...inputs},range=stops[config],k=keys[0];
   let pair;
   if(keys.length===1&&range&&Object.prototype.hasOwnProperty.call(range,k)&&Number.isInteger(inputs[k])){
     pair=stop(range,k,moves)
   }else{
     pair=limitingPair(raw,keys,range,moves);
     const test=m=>probe(frame(evaluate(m)));
     pair=avoid(moves,test,evaluate({}).values)||pair;
   }
   if(results.size>=192)results.clear();
   results.set(cache,answer(inputs,moves,pair))
 }
 const limit=results.get(cache);
 return limit?{...evaluate(limit.moves),limit}:raw
}
