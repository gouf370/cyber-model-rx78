// Test both feet and their connections to J10. Moving the shin changes
// every anchor in world space, but never the clearance of the pistons.
import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {mkdirSync,writeFileSync} from 'node:fs';
import {build} from '../src/kit.js';
import {byKey} from '../src/inventory.js';
import {defaults} from '../src/rig.js';
import {legHome} from '../src/geometry/joints.js';
import {arches} from '../src/geometry/feet.js';
import {frontPin,lastPin,rearPin} from '../src/geometry/sole.js';
import {barrelDepth,barrelShoulder,rodLength,bootBall,bank,ankleHome,topCentre,ankleTravel,cuffAxis,pivot,spigots,upperBall,lowerBall,damper} from '../src/geometry/ankle.js';
import {contacts} from '../scripts/contacts.js';
const {root}=build(),report={steps:101,degrees:{...arches,bank,ankle:ankleTravel},paths:[],maxPinError:0,maxRodError:0,minInsertion:Infinity,minHeadClearance:Infinity};
const at=(k,pos)=>new Vector3(...pos).applyMatrix4(byKey[k].node.matrixWorld);
const fit=(a,b)=>report.maxPinError=Math.max(report.maxPinError,a.distanceTo(b));
const isFoot=p=>p.group.endsWith('-foot');
const inspect=(a,b)=>isFoot(a)||isFoot(b);
function sample(name,make,count=101){
 const row={name,steps:count,pairs:0,broad:0,hits:[]};
 for(let i=0;i<count;i++){
   const motions=make(i);
   const r=contacts(root,{...defaults(),gear:false,motions},inspect);
   row.pairs+=r.count;row.broad+=r.broad;
   if(r.total)row.hits.push([i,r.touch.map(t=>t.slice(0,2))]);
   for(let s of [-1,1]){
     const u=s>0?'left':'right',prefix=u+'-foot-';
     const point=(k,v)=>at(prefix+k,v);
     const delta=ankleHome(s).invert().multiply(legHome(s));
     for(let pos of spigots){
       const centre=new Vector3(...pos).applyMatrix4(delta).toArray();
       fit(at(u+'-leg-j10',pos),point('j6',centre))
     }
     for(let anchor of [bootBall])fit(point('pc5',anchor),point('j8',anchor));
     fit(point('j6',pivot),point('j8',pivot));
     fit(point('j18',rearPin),point('j24',rearPin));
     for(let k of ['j20','j21','j22','j23']){
       fit(point(k,frontPin),point('j18',frontPin));
       fit(point(k,lastPin),point('j25',lastPin));
     }
     for(let k of ['j17','e3','e10','e11','f2'])fit(point(k,cuffAxis),point('j7',cuffAxis));
     for(let k of [1,2]){
       const n=k===1?1:-1;
       const top=topCentre(n,s),low=lowerBall(n);
       const a=point('j1-'+k,top),b=point('j2-'+k,low);
       fit(a,point('j6',upperBall(n)));fit(b,point('j18',low));
       const d=a.distanceTo(b);
       const v=new Vector3(0,1,0);
       const p=point('j2-'+k,new Vector3(...low).addScaledVector(v,d).toArray());
       const q=point('j1-'+k,new Vector3(...top).addScaledVector(v,-d).toArray());
       report.maxRodError=Math.max(report.maxRodError,p.distanceTo(a),q.distanceTo(b),Math.abs(d-damper(n,(motions[u+'Ankle']||0)*.01).len));
       report.minInsertion=Math.min(report.minInsertion,rodLength+barrelDepth-d);
       report.minHeadClearance=Math.min(report.minHeadClearance,d-rodLength-barrelShoulder-.046)
     }
   }
 }
 console.log(name,row.pairs,row.hits.length,JSON.stringify(row.hits.at(0)||[]),JSON.stringify(row.hits.at(-1)||[]));
 report.paths.push(row)
}
const axes=['Ankle','Toe','Arch','Heel','Cuff'];
const pose=(left,right)=>Object.fromEntries(axes.flatMap((k,j)=>[['left'+k,left(j)],['right'+k,right(j)]]));
for(const k of axes)sample(k,i=>({['left'+k]:i,['right'+k]:100-i}));
sample('all',i=>pose(()=>i,()=>i));
sample('opposed',i=>pose(j=>j%2?i:100-i,j=>j%2?100-i:i));
sample('both knees',i=>({leftKnee:i,rightKnee:i,...pose(()=>i,()=>i)}));
sample('opposite knees',i=>({leftKnee:i,rightKnee:100-i,...pose(()=>100-i,()=>i)}));
sample('all endpoints at maximum bend',i=>({leftKnee:100,rightKnee:100,...pose(j=>i>>j&1?100:0,j=>i>>j&1?0:100)}),32);
// Isolate the two possible strikes introduced by the deeper ankle cap.
// Cuff and arch move independently. For F2/F3 the front toe, instep and
// guard do not affect the relative transform, so test just ankle and heel.
const guards={poses:0,pairs:0,hits:[]};
const movingRim=p=>/^right-foot-(f1|f2|f3|e3|e10|e11)$/.test(p.key);
const ring=p=>p.group==='right-foot'||p.key==='right-leg-f9'||p.key==='right-leg-f12';
const aroundShoe=(a,b)=>movingRim(a)&&ring(b)||movingRim(b)&&ring(a);
for(let x=0;x<=100;x+=10)for(let y=0;y<=100;y+=10){
 for(const z of [0,35,75,100]){
    const motions={rightAnkle:x,rightArch:z,rightCuff:y,rightHeel:y};
    const row=contacts(root,{...defaults(),gear:false,motions},aroundShoe);
    guards.poses++;guards.pairs+=row.count;
    if(row.total)guards.hits.push({motions,contacts:row.touch})
 }
}
report.guards=guards;
console.log('heel clip / hoop',guards.poses,guards.pairs,guards.hits.length,guards.hits[0]||'');
mkdirSync('artifacts',{recursive:true});
writeFileSync('artifacts/feet.json',JSON.stringify(report,null,2)+'\n');
console.log('pins',report.maxPinError,'rods',report.maxRodError,'smallest insertion',report.minInsertion,'head clearance',report.minHeadClearance);
assert.equal(guards.hits.length,0);
for(let r of report.paths)assert.equal(r.hits.length,0,r.name);
assert(report.maxPinError<1e-9&&report.maxRodError<1e-9&&report.minInsertion>2&&report.minHeadClearance>2.75)
