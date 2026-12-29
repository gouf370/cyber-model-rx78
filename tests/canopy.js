import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {Vector3} from 'three';
import {build} from '../src/kit.js';
import {byKey} from '../src/inventory.js';
import {defaults} from '../src/rig.js';
import {lowerPin,upperPin} from '../src/geometry/canopy.js';
import {contacts} from '../scripts/contacts.js';
const {root}=build();
const report={steps:101,paths:[]};
const at=(key,v)=>new Vector3(...v).applyMatrix4(byKey['core-'+key].node.matrixWorld);
const link=p=>p.key==='core-c1'||p.key==='core-h40';
for(const [view,driver] of [['core','canopy'],['core','fold'],['core','blockDoor'],['full','blockDoor'],['full','shutter']]){
 const row={view,driver,maxAxisDistance:0,checkedPairs:0,broad:0,contacts:[]};
 for(let t=0;t<=100;t++){
   const opts={...defaults(),view,gear:false,stand:false,motions:{hatch:100,...(driver==='blockDoor'?{fold:100}:{}),[driver]:t}};
   const r=contacts(root,opts,(a,b)=>link(a)||link(b));
   row.checkedPairs+=r.count;row.broad+=r.broad;
   if(r.total)row.contacts.push([t,r.touch.map(a=>a.slice(0,2))]);
   for(let dx of [-1,0,1]){
     for(let [pivot,host] of [[lowerPin,'d10'],[upperPin,'c1']]){
        const test=[dx,pivot[1],pivot[2]];
        row.maxAxisDistance=Math.max(row.maxAxisDistance,at(host,test).distanceTo(at('h40',test)))
     }
   }
 }
 console.log(view,driver,row.checkedPairs,row.maxAxisDistance,row.contacts.length,JSON.stringify(row.contacts.slice(0,2)));
 report.paths.push(row);
}
mkdirSync('artifacts',{recursive:true});
writeFileSync('artifacts/canopy.json',JSON.stringify(report,null,2)+'\n');
for(const row of report.paths){
 assert(row.maxAxisDistance<1e-8,'C1/H40/D10 pin separation');
 assert.equal(row.contacts.length,0,row.view+' '+row.driver+' canopy collision')
}
