import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {Vector3} from 'three';
import {build} from '../src/kit.js';
import {byKey} from '../src/inventory.js';
import {defaults} from '../src/rig.js';
import {shafts} from '../src/geometry/intake.js';
import {contacts} from '../scripts/contacts.js';
const {root}=build();
const moving=p=>/^chest-(?:a2[45]-[123]|h[12])$/.test(p.key);
const report={steps:101,pinChecks:0,maxAxisDistance:0,maxLinkInclination:0,checkedPairs:0,broad:0,intersections:[]};
const at=(part,v)=>new Vector3(...v).applyMatrix4(part.node.matrixWorld);
for(let t=0;t<=100;t++){
 const state={...defaults(),view:'chest',gear:false,motions:{vents:t}};
 const r=contacts(root,state,(a,b)=>moving(a)||moving(b));
 report.checkedPairs+=r.count;
 report.broad+=r.broad;
 if(r.total)report.intersections.push({t,pairs:r.touch});
 for(let s of [-1,1]){
   const lever=byKey[s>0?'chest-h1':'chest-h2'];
   const bracket=byKey[s>0?'chest-h6':'chest-h5'];
   const direction=new Vector3(0,1,0).transformDirection(lever.node.matrixWorld);
   report.maxLinkInclination=Math.max(report.maxLinkInclination,direction.angleTo(new Vector3(0,1,0)));
   for(const [i,{pivot,pin}] of shafts(s).entries()){
     const vane=byKey[(s>0?'chest-a24-':'chest-a25-')+(i+1)];
     report.maxAxisDistance=Math.max(report.maxAxisDistance,
       at(vane,pin).distanceTo(at(lever,pin)),at(vane,pivot).distanceTo(at(bracket,pivot)));
     report.pinChecks+=2
   }
 }
}
mkdirSync('artifacts',{recursive:true});
writeFileSync('artifacts/intake.json',JSON.stringify(report,null,2)+'\n');
console.log(report);
assert(report.maxAxisDistance<1e-8&&report.maxLinkInclination<1e-8);
assert.equal(report.intersections.length,0,'A moving vane/link crosses another chest surface');
