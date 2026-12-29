// Fit the exploded plate to the geometry. These are offsets for diagrams,
// never part dimensions, joint travel, or simulated insertion paths.
// Run after calibrating stops. The generated directions are checked again
// with the full scene in tests/explosion.js, including other assemblies.
import fs from 'node:fs';
import {Matrix4,Vector3} from 'three';
import {build} from '../src/kit.js';
import {groups} from '../src/inventory.js';
import {defaults,apply,shown} from '../src/rig.js';
import {intersects} from './contacts.js';
import {stops} from '../src/stops.js';

const {root}=build();
const output=process.argv[2]||'artifacts/parts-layout.json';
const offsets={},folded={};
const v=(...a)=>new Vector3(...a);
const plans=new Map();
const protectedGroup=new Set(['sabers','napalm','backpack','javelin','hammer','accessories']);
// The two ends of the neck bar slide along the grooves in G6.
// Make room for the chin pins in front of the head frame.
const start={
 'head-h15':[0,0,1.88],'head-h16':[0,1.2,-11],
 'head-h12':[0,-9.6,6.35],'head-g6':[0,-10.75,-12.86],
 'head-h14':[0,-16.25,0],'head-a19':[0,-2.18,8.06],
 'head-c4':[0,2.1,13.19],'head-d17':[0,-3.32,18.66],
 'head-d18':[0,5.48,16],'head-d19':[13.5,2,-2],
 'head-d20':[-13.5,2,-2],'head-d15':[0,10,19.25],'head-a18':[0,10,25.56],
};
const samples=[.71,1];
function record(cfg,selected){
 const stage=apply({...defaults(),...cfg});
 for(const g of groups){
   if(!g.node.visible||protectedGroup.has(g.key)||selected&&selected!==g)continue;
   const id=g.key==='core'&&stage.values.fold===100?'block':g.key;
   const parts=g.parts.filter(shown);
   if(!parts.length)continue;
   if(!plans.has(id))plans.set(id,new Map());
   const poses=plans.get(id),matrices=new Map(parts.map(p=>[p,p.node.matrix.clone()]));
   const stamp=[...matrices].map(([p,m])=>p.key+m.toArray().map(n=>Math.round(n*1e7)).join('/')).join('|');
   if(!poses.has(stamp))poses.set(stamp,matrices)
 }
}
for(const g of groups)record({view:g.key},g);
for(const preset of Object.keys(stops)){
 const [weapon,carry,shield]=preset.split('/');
 record({weapon,carry,shield})
}
for(let step=1;step<=19;step++)record({step});
const axes=[v(1,0,0),v(0,1,0),v(0,0,1)];
const rays=[];
for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++){
 if(!(a%2||b%2||c%2))continue;
 rays.push(v(a,b,c).normalize())
}
const rounded=v=>v.toArray().map(n=>+n.toFixed(2));
const vol=p=>{const s=p.box.getSize(v());return s.x*s.y*s.z};
const distance=(pos,aim)=>{
 const delta=pos.clone().sub(aim),travel=aim.clone().normalize();
 return delta.length()+.32*delta.clone().cross(travel).length()+.9*Math.max(0,-delta.dot(travel))
};
function* candidates(aim,p){
 yield aim.toArray();
 const along=aim.clone().normalize();
 const variants=[along,...rays],seen=new Set();
 const size=Math.min(1.1,Math.max(.46,Math.cbrt(vol(p))*.13));
 for(const [a,b] of [[1,3],[4,6],[7,11],[12,18],[19,28],[29,44],[45,62]]){
   const batch=[];
   for(let i=a;i<=b;i++)for(const delta of variants){
     const at=aim.clone().addScaledVector(delta,i*size),pos=rounded(at);
     if(seen.has(pos.toString())||at.dot(along)<.38*aim.length())continue;
     // Keep symmetry for the frame, camera, crest, mask and neck.
     if(p.group==='head'&&aim.x===0&&pos[0]!==0)continue;
     seen.add(pos.toString());batch.push([distance(at,aim),pos]);
   }
   batch.sort((a,b)=>a[0]-b[0]);
   for(const [,pos] of batch)yield pos
 }
}
let checks=0,tries=0;
for(const [key,poses] of plans){
 const map=key==='block'?folded:offsets;
 const pieces=[...new Set([...poses.values()].flatMap(s=>[...s.keys()]))];
 const placed=[];
 const order=p=>p.group==='head'&&start[p.key]?2e6+vol(p):vol(p);
 pieces.sort((a,b)=>order(b)-order(a));
 const frames=[...poses.values()].flatMap(matrices=>samples.map(t=>({matrices,t,fixed:new Map()})));
 for(const part of pieces){
   const aim=v(...(start[part.key]||part.dir));
   const used=frames.filter(q=>q.matrices.has(part));
   // All offsets are in the part's unposed basis. Do not apply them
   // in camera space, or in the coordinate frame of a bent joint.
   const r=new Matrix4().extractRotation(part.rest),relative=new Matrix4();
   let accepted;
   for(const dir of candidates(aim,part)){
     tries++;
     const motion=v(...dir).applyMatrix4(r);
     const trial=[];
     let conflict=false;
     for(const {matrices,t,fixed} of used){
       const m=matrices.get(part).clone(),e=m.elements;
       e[12]+=t*motion.x;e[13]+=t*motion.y;e[14]+=t*motion.z;
       const box=part.box.clone().applyMatrix4(m);
       for(const [other,q] of fixed){
         if(!box.intersectsBox(q.box))continue;
         relative.multiplyMatrices(q.inv,m);
         checks++;
         if(intersects(other,part,relative)){conflict=true;break}
       }
       if(conflict)break;
       trial.push([fixed,{box,inv:m.invert()}])
     }
     if(!conflict){
       for(const [f,q] of trial)f.set(part,q);
       accepted=dir;break
     }
   }
   if(!accepted)throw Error('No joint display space for '+part.key);
   if(part.dir.some((x,i)=>x!==accepted[i]))map[part.key]=accepted;
   placed.push(part.key)
 }
 console.log(key,poses.size,placed.length,placed.filter(p=>map[p]).length,tries,checks)
}
fs.mkdirSync('artifacts',{recursive:true});
fs.writeFileSync(output,JSON.stringify({offsets,folded},null,1)+'\n')
