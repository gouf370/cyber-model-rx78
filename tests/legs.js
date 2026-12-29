// The end points must coincide in world space. Contact checks are between
// parts, not individual mesh primitives of a single moulding.
import assert from 'node:assert/strict';
import {Vector3,Matrix4} from 'three';
import {mkdirSync,writeFileSync} from 'node:fs';
import {build} from '../src/kit.js';
import {byKey} from '../src/inventory.js';
import {defaults} from '../src/rig.js';
import {legPeg} from '../src/geometry/hips.js';
import {hipAxis,lidAxis} from '../src/geometry/waist.js';
import {kneePins,kneeAngles,thighAxis} from '../src/geometry/joints.js';
import {upperSeat,guide,lowerSeat,lowerGuide,centrePin,linkage} from '../src/geometry/knee.js';
import {contacts} from '../scripts/contacts.js';
const {root}=build(),report={steps:101,degrees:kneeAngles,paths:[],maxPinError:0,maxFollowerError:0,minInsertion:Infinity};
const point=(k,pos)=>new Vector3(...pos).applyMatrix4(byKey[k].node.matrixWorld);
const fit=(a,b)=>report.maxPinError=Math.max(report.maxPinError,a.distanceTo(b));
function sample(name,driver,predicate){
 const row={name,pairs:0,broad:0,hits:[]};
 for(let i=0;i<=100;i++){
   let motions=driver(i);
   const r=contacts(root,{...defaults(),gear:false,motions},predicate);
   row.pairs+=r.count;row.broad+=r.broad;
   if(r.total)row.hits.push([i,r.touch.map(t=>t.slice(0,2))]);
   fit(point('waist-a26',lidAxis),point('waist-e15',lidAxis));
   for(let s of [-1,1]){
     const u=s>0?'left':'right',prefix=u+'-leg-';
     const at=(k,v)=>point(prefix+k,v);
     const bridge=s>0?'j13':'j15';
     const which=s>0?'j14':'j16';
     for(let x of [.482,4.192])fit(at('j3',legPeg(s,x)),point('waist-pc2',[x*s,hipAxis[1],hipAxis[2]]));
     for(let offset of [-1.619,1.618]){
       const p=thighAxis.map((v,i)=>v+(i===1?offset:0));
       fit(at('j4',p),at('j5',p));
     }
     for(let p of [bridge,which]){
       fit(at('j5',kneePins[0]),at(p,kneePins[0]));
       fit(at('j10',kneePins[1]),at(p,kneePins[1]));
       fit(at('j9',upperSeat),at(p,upperSeat));
       fit(at('j12',lowerSeat),at(p,lowerSeat));
     }
     fit(at('j11',lowerGuide),at('j10',lowerGuide));
     fit(at('j12',centrePin),at('j11',centrePin));
     const a=at('j9',upperSeat),g=at('j5',guide),len=g.distanceTo(a);
     const v=at('j9',guide).sub(a).normalize();
     report.maxFollowerError=Math.max(report.maxFollowerError,a.addScaledVector(v,len).distanceTo(g));
     report.minInsertion=Math.min(report.minInsertion,18.473-len);
     assert(Number.isFinite(linkage((motions[u+'Knee']||0)*.01).outer))
   }
 }
 console.log(name,row.pairs,row.hits.length,JSON.stringify(row.hits.at(0)||[]),JSON.stringify(row.hits.at(-1)||[]));
 report.paths.push(row)
}
const waist=(a,b)=>a.group==='waist'||b.group==='waist';
const leg=p=>p.group.endsWith('-leg');
const inspect=(a,b)=>leg(a)||leg(b);
sample('both knees',i=>({leftKnee:i,rightKnee:i}),inspect);
sample('alternate knees',i=>({leftKnee:i,rightKnee:100-i}),(a,b)=>a.group!==b.group&&inspect(a,b));
for(let k of ['skirt','sideSkirt','rearSkirt','heat'])sample(k,i=>({[k]:i}),waist);
sample('skirts and hatch',i=>({sideSkirt:i,rearSkirt:i,skirt:i,heat:i}),waist);
mkdirSync('artifacts',{recursive:true});
writeFileSync('artifacts/legs.json',JSON.stringify(report,null,2)+'\n');
console.log('pins',report.maxPinError,'guides',report.maxFollowerError,'insertion',report.minInsertion);
for(let r of report.paths)assert.equal(r.hits.length,0,r.name);
assert(report.maxPinError<1e-9&&report.maxFollowerError<1e-9&&report.minInsertion>0);
