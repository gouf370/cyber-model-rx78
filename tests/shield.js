import assert from 'node:assert/strict';
import {Vector3,Ray,DoubleSide} from 'three';
import {MeshBVH} from 'three-mesh-bvh';
import {mkdirSync,writeFileSync} from 'node:fs';
import {build} from '../src/kit.js';
import {defaults,apply,stage} from '../src/rig.js';
import {byKey} from '../src/inventory.js';
import {clipEnd} from '../src/geometry/rifle.js';
import {carriage,fork,shackle,pegBase} from '../src/geometry/shield.js';
import {contacts} from '../scripts/contacts.js';

const {root}=build(),shield=k=>byKey['shield-'+k];
const report={samples:101,paths:[],maxPivotError:0,maxSeatError:0,rays:{}};
const world=(p,a)=>new Vector3(...a).applyMatrix4(p.node.matrixWorld);
const point=(key,a)=>world(shield(key),a);
const hinge=(a,b,p)=>{report.maxPivotError=Math.max(report.maxPivotError,point(a,p).distanceTo(point(b,p)))};
const seat=(a,b)=>{report.maxSeatError=Math.max(report.maxSeatError,a.distanceTo(b))};
const pred=(a,b)=>a.group==='shield'||b.group==='shield'||a.group!==b.group&&(a.group==='rifle'||b.group==='rifle');
function sample(key,mode){
 const row={key,pairs:0,broad:0,hits:[]},gear=!!mode,defaultsForKey=gear?{...defaults(),...mode}:{...defaults(),view:'shield'};
 for(let i=0;i<=100;i++){
   const motions=gear?{visor:i,rail:i}:key==='compound'?{visor:i,rail:i,brace:i,shieldGrip:i,bracket:i,hooks:i}:{[key]:i};
   const r=contacts(root,{...defaultsForKey,motions},pred);
   row.pairs+=r.count;row.broad+=r.broad;
   if(r.total)row.hits.push([i,r.touch.map(a=>a.slice(0,2))]);
   hinge('i30','i31',carriage);hinge('i31','i28',fork);hinge('i30','i29',shackle);
   for(let x of [-12.047,12.047])hinge('d22',x>0?'i26':'i27',[x,31.69,0]);
   if(gear){
     const pin=point('i28',pegBase),tip=point('i28',[pegBase[0]-2.584,pegBase[1],pegBase[2]]);
     if(mode.shield==='arm'){
       const arm=byKey['left-arm-e2'];
       seat(pin,world(arm,[0,-37.34,-7.021]));seat(tip,world(arm,[0,-37.34,-4.437]));
     }else{
       seat(pin,new Vector3(0,148.949,-21.987));seat(tip,new Vector3(0,148.949,-19.403));
     }
     if(mode.carry==='shield'){
       // The K12 clip turns about its pin, then enters the square I26 hole.
       const tip=world(byKey['rifle-k12'],clipEnd);
       seat(tip,point('i26',[12.047,31.69,-3.766]));
     }
   }
 }
 console.log(key,row.pairs,row.hits.length,JSON.stringify(row.hits.at(0)||[]),JSON.stringify(row.hits.at(-1)||[]));
 report.paths.push(row)
}
for(const key of ['visor','brace','rail','hooks','bracket','shieldGrip','compound'])sample(key);
for(const shield of ['arm','back'])for(const carry of ['hand','shield'])sample(shield+'-'+carry,{shield,carry});
// Sweep the onset and release of the shoulder clearance, including
// a user-raised shoulder and elbows already bent past the hook.
const avoidance={tests:0,pairs:0,hits:[],max:0};
const checkRim=(a,b)=>a.key==='left-arm-f13'&&b.group==='shield'||b.key==='left-arm-f13'&&a.group==='shield';
for(const leftArm of [0,7,24,68,100])for(const leftShoulder of [0,22,40,78])
 for(const leftElbow of [0,6,13,15,50])for(const rail of [0,24,28,33,37,41,45,47,50,53,56,76,100]){
   const pose={...defaults(),motions:{leftArm,leftElbow,leftShoulder,rail}};
   const row=contacts(root,pose,checkRim);
   const lift=stage(pose).values.leftShoulder;
   assert(lift>=leftShoulder);
   if(rail<=24||leftShoulder>43)assert.equal(lift,leftShoulder);
   avoidance.max=Math.max(avoidance.max,lift-leftShoulder);avoidance.tests++;
   avoidance.pairs+=row.count;
   if(row.total)avoidance.hits.push({rail,leftArm,leftElbow,leftShoulder,touch:row.touch});
 }
for(const preset of [{shield:'back'},{shield:'none'},{carry:'shield'},{gear:false},{view:'shield'}]){
 const placed=apply({...defaults(),...preset,motions:{leftShoulder:3,rail:100}});
 assert.equal(placed.values.leftShoulder,3)
}
report.avoidance=avoidance;
console.log('F13 / I27 clearance',avoidance.tests,avoidance.hits.length,avoidance.hits[0]||'');
assert.equal(avoidance.hits.length,0);
function solids(k){
 return shield(k).node.children.filter(m=>m.isMesh&&!m.userData.layer).map(m=>new MeshBVH(m.geometry.clone()));
}
const walls=[...solids('d22'),...solids('a17')],window=solids('d21');
function blocked(meshes,x,y){
 const ray=new Ray(new Vector3(x,y,10),new Vector3(0,0,-1));
 return meshes.some(g=>g.raycastFirst(ray,DoubleSide))
}
let open=0,mid=0,closed=0;
for(let j=-5;j<=5;j++)for(let i=-13;i<=13;i++){
 const x=i*.5,y=43.36+j*.5;
 assert(!blocked(walls,x,y),'Cap spans the viewport');
 for(let s of [-1,1])assert(!blocked(walls,s*12.047+x*.21,31.69+j*.136),'Hook bore blocked');
 if(blocked(window,x,y))open++;
 if(blocked(window,x,y-7.401*.5))mid++;
 if(blocked(window,x,y-7.401))closed++;
}
report.rays={grid:297,bores:594,obscured:{open,mid,closed}};
mkdirSync('artifacts',{recursive:true});
writeFileSync('artifacts/shield.json',JSON.stringify(report,null,2)+'\n');
console.log(report.rays,report.maxPivotError,report.maxSeatError);
assert.equal(open,0);assert.equal(closed,297);assert(mid>95&&mid<195);
assert(report.maxSeatError<1e-7&&report.maxPivotError<1e-7);
for(const row of report.paths)assert.equal(row.hits.length,0,'Interference on '+row.key)
