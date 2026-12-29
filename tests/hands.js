// Tests paths of the arm module in isolation; equipped checks live in
// weapons.js and shield.js. Surface contact is separate from pin fit.
import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {mkdirSync,writeFileSync} from 'node:fs';
import {build} from '../src/kit.js';
import {defaults} from '../src/rig.js';
import {byKey} from '../src/inventory.js';
import {elbowPins,which,wristAxis,wristBall} from '../src/geometry/joints.js';
import {rodPins,eyes,rodX,stems} from '../src/geometry/elbow.js';
import {fingerBase,fingerPin,thumbBase} from '../src/geometry/hand.js';
import {contacts} from '../scripts/contacts.js';
const {root}=build();
const report={steps:101,paths:[],maxPinError:0,maxGuideError:0,minOverlap:Infinity};
for(const s of [1,-1]){
 const id=which(s),view=id+'-arm';
 const at=(key,p)=>new Vector3(...p).applyMatrix4(byKey[view+'-'+key].node.matrixWorld);
 const fit=(a,b,p)=>{report.maxPinError=Math.max(report.maxPinError,at(a,p).distanceTo(at(b,p)))};
 for(const path of ['Elbow','Twist','Out','Pitch','Wrist','Lean','Tilt','Hand','Index','Grip','arc','mixed']){
   if(process.env.MECHANISM&&!new RegExp(process.env.MECHANISM).test(view+':'+path))continue;
   const row={view,path,pairs:0,broad:0,hits:[]};
   for(let t=0;t<=100;t++){
     const sample=path==='mixed'?{Elbow:t,Arm:t,Shoulder:t,Twist:100-t,Hand:t,Tilt:t}:
        path==='arc'?{Index:100,Grip:100,Hand:t,Wrist:t,Tilt:t}:{[path]:t};
     const motions=Object.fromEntries(Object.entries(sample).map(([k,v])=>[id+k,v]));
     const r=contacts(root,{...defaults(),view,motions});
     row.pairs+=r.count;row.broad+=r.broad;
     if(r.total)row.hits.push([t,r.touch.map(p=>p.slice(0,2))]);
     const centre=s<0?'i2':'i1',palm=s<0?'i6':'i5';
     for(let j=0;j<2;j++){
       const stem=j?'i34':'i35',frame=j?'i32':'i36';
       fit(centre,frame,elbowPins[j]);fit(centre,stem,rodPins[j]);
       const [,y,z]=rodPins[j],d=j?-1:1;
       const base=at(stem,[rodX,y,z]),tip=at(stem,[rodX,y+d*stems[j],z]);
       const guide=at(frame,[rodX,...eyes[j].slice(1)]),axis=tip.clone().sub(base).normalize();
       const h=guide.clone().sub(base).dot(axis);
       report.maxGuideError=Math.max(report.maxGuideError,base.addScaledVector(axis,h).distanceTo(guide));
       report.minOverlap=Math.min(report.minOverlap,stems[j]-h);
     }
     fit('pc4','i9',wristBall);fit('i9',palm,wristAxis(s));fit(palm,s<0?'i13':'i12',thumbBase(s));
     for(let j=0;j<4;j++){
       const root=j?(s<0?'i16':'i17'):(s<0?'i14':'i15');
       fit(palm,root,fingerBase(s,j));fit(root,(s<0?'i11-':'i10-')+(j+1),fingerPin(s,j))
     }
   }
   report.paths.push(row);console.log(view,path,row.pairs,row.hits.length,JSON.stringify(row.hits[0]),JSON.stringify(row.hits.at(-1)));
 }
}
mkdirSync('artifacts',{recursive:true});
writeFileSync(process.env.MECHANISM?'artifacts/hand-sample.json':'artifacts/hands.json',JSON.stringify(report,null,2)+'\n');
assert(report.maxPinError<1e-8&&report.maxGuideError<1e-8);assert(report.minOverlap>.09);
for(const r of report.paths)assert.equal(r.hits.length,0,r.view+' '+r.path+' interference');
