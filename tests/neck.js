// Independent of camera and visibility. Check the head and collar at both
// yaw stops, both pitch stops and between them, including the loose fork.
import assert from 'node:assert/strict';
import {writeFileSync,mkdirSync} from 'node:fs';
import {Vector3} from 'three';
import {build} from '../src/kit.js';
import {byKey} from '../src/inventory.js';
import {defaults,apply} from '../src/rig.js';
import {upperCentre,lowerCentre,forkPin,neckAngle} from '../src/geometry/neck-joints.js';
import {contacts} from '../scripts/contacts.js';
const {root}=build();
const isHead=p=>p.group==='head';
const at=(k,p)=>new Vector3(...p).applyMatrix4(byKey[k].node.matrixWorld);
const r={samples:0,loose:0,equipped:0,tests:0,broad:0,maxDrift:0,extremes:{},hits:[]};
const checkPoint=(a,b)=>{r.maxDrift=Math.max(r.maxDrift,a.distanceTo(b))};
function sample(head,headPitch,settings={}){
 const s={...defaults(),gear:false,motions:{head,headPitch},...settings};
 const c=contacts(root,s,(a,b)=>isHead(a)||isHead(b));
 r.tests+=c.count;r.broad+=c.broad;r.samples++;
 if(c.total)r.hits.push([s.motions,s.view,s.gear&&s.weapon,c.touch]);
 for(const k of ['h15','h16']){
   const pos=[0,upperCentre,0];
   checkPoint(at('head-h14',pos),at('head-'+k,pos))
 }
 for(let x of [-3.8,0,3.8]){
   const pos=[x,...forkPin.slice(1)];
   checkPoint(at('head-h15',pos),at('head-h12',pos))
 }
 if(s.view==='full'){
    checkPoint(at('head-h14',[0,lowerCentre,0]),at('chest-pc3',[0,154.583,-.5]));
    const n=at('head-h16',[0,0,1]).sub(at('head-h16',[0,0,0]));
    assert(Math.abs(Math.asin(-n.y)*180/Math.PI-neckAngle(s.motions))<1e-7);
    assert(Math.abs(Math.atan2(n.x,n.z)*180/Math.PI-head*.29)<1e-7)
 }
 if(s.hidden.size)r.loose++;
 if(s.gear)r.equipped++;
}
// Every integer yaw at the extremes. A 21 x 21 grid in between.
for(let t=-100;t<=100;t++){
 for(let v of [0,50,100])sample(t,v);
 if(t%10===0)for(let u=5;u<100;u+=5)if(u!==50)sample(t,u);
}
for(let t=-100;t<=100;t+=10)for(let p of [0,50,100]){
 sample(t,p,{view:'head',hidden:new Set(['head-g6'])});
 sample(t,p,{gear:true,weapon:'bazooka'})
}
for(let t of [0,25,50,75,100]){
 r.extremes[t]=[0,50,100].map(headPitch=>neckAngle({head:t,headPitch}));
}
apply(defaults());
mkdirSync('artifacts',{recursive:true});
writeFileSync('artifacts/neck.json',JSON.stringify(r,null,2)+'\n');
console.log(JSON.stringify(r).slice(0,650));
assert(r.maxDrift<1e-8);assert.equal(r.hits.length,0);
