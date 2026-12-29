// Validate actual triangles of the guns, the supporting hand and the
// adjacent body. Clip seats are checked in local part space after posing.
import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {mkdirSync,writeFileSync} from 'node:fs';
import {build} from '../src/kit.js';
import {defaults} from '../src/rig.js';
import {byKey} from '../src/inventory.js';
import {bolt,clipEnd,handlePin,telescope} from '../src/geometry/rifle.js';
import {bazPivot,latch,loop} from '../src/geometry/launcher.js';
import {rearDock} from '../src/geometry/waist.js';
import {contacts} from '../scripts/contacts.js';
const {root}=build(),report={steps:101,maxPinError:0,maxSeatError:0,paths:[],presets:[]};
const real=(key,pos)=>new Vector3(...pos).applyMatrix4(byKey[key].node.matrixWorld);
const pin=(u,v,pos)=>{report.maxPinError=Math.max(report.maxPinError,real(u,pos).distanceTo(real(v,pos)))};
function check(weapon,st){
 if(['napalm','rifle'].includes(weapon)){
   pin('rifle-k12','rifle-k17',bolt);pin('rifle-k16','rifle-k14',handlePin);pin('rifle-k17','rifle-k15',telescope)
 }
 if(weapon==='bazooka'){
   pin('bazooka-k19','bazooka-k2',bazPivot);pin('bazooka-k19','bazooka-k3',bazPivot);
   pin('bazooka-k10','bazooka-d4',loop);pin('bazooka-k9','bazooka-k5',latch)
 }
 if(st.carry==='hip'){
   const tip=weapon==='rifle'?real('rifle-k12',clipEnd):real('bazooka-k9',[latch[0],latch[1],latch[2]+6.229]);
   report.maxSeatError=Math.max(report.maxSeatError,tip.distanceTo(real('waist-e14',rearDock)))
 }
}
function sample(key,state,set){
 const row={key,pairs:0,broad:0,hits:[]},gear=state.view==null,weapon=state.weapon;
 const groupNames=new Set([weapon,...(weapon==='napalm'?['rifle']:[]),...(gear?['shield']:[])]);
 const pred=(a,b)=>groupNames.has(a.group)||groupNames.has(b.group);
 for(let i=0;i<=100;i++){
   const st={...defaults(),...state,motions:set(i)},r=contacts(root,st,pred);
   row.pairs+=r.count;row.broad+=r.broad;
   if(r.total)row.hits.push([i,r.touch.map(q=>q.slice(0,2))]);
   check(weapon,st)
 }
 console.log(key,row.pairs,row.hits.length,JSON.stringify(row.hits.at(0)||[]),JSON.stringify(row.hits.at(-1)||[]));
 report.paths.push(row)
}
for(const weapon of ['rifle','napalm','bazooka','saber','dual','javelin','hammer','none']){
 for(const shield of ['none','arm','back'])for(const carry of ['hand','hip','shield']){
   if(weapon==='dual'&&shield==='arm'||carry==='hip'&&!['rifle','bazooka'].includes(weapon)||carry==='shield'&&(weapon!=='rifle'||shield==='none'))continue;
   const st={...defaults(),weapon,shield,carry};
   const r=contacts(root,st,(a,b)=>a.group!==b.group&&[a,b].some(p=>['left-arm','right-arm','shield','rifle','napalm','bazooka','hammer','javelin','sabers'].includes(p.group)));
   const key=[weapon,shield,carry].join('/');
   if(r.total)console.log(key,r.touch);
   check(weapon,st);
   report.presets.push({key,pairs:r.count,broad:r.broad,hits:r.touch})
 }
}
console.log('presets',report.presets.length);
sample('rifle links',{view:'rifle',weapon:'rifle'},t=>({grip:t,scope:t,rackClip:t}));
sample('bazooka links',{view:'bazooka',weapon:'bazooka'},t=>({sight:t,bazClip:t,bazGrip:t}));
sample('rifle slung',{weapon:'rifle',shield:'back',carry:'hip'},t=>({rail:t}));
sample('bazooka slung',{weapon:'bazooka',shield:'back',carry:'hip'},t=>({rail:t}));
sample('napalm installed',{weapon:'napalm',shield:'none'},t=>({grip:t,scope:t}));
sample('shouldered',{weapon:'bazooka',shield:'back'},t=>({sight:t,rail:t}));
mkdirSync('artifacts',{recursive:true});
writeFileSync('artifacts/weapons.json',JSON.stringify(report,null,2)+'\n');
console.log(report.maxPinError,report.maxSeatError);
for(let r of [...report.presets,...report.paths])assert.equal(r.hits.length,0,r.key);
assert(report.maxPinError<1e-9&&report.maxSeatError<1e-9);
