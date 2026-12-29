import {build} from '../src/kit.js';
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {defaults} from '../src/rig.js';
import {contacts} from '../scripts/contacts.js';
const {root}=build();
const door=p=>/^chest-(?:b[456]|h11)$/.test(p.key);
const report={steps:101,paths:[]};
for(let key of ['shutter','hatch','both','open']){
 const r={key,pairs:0,broad:0,hits:[]};
 for(let i=0;i<=100;i++){
   const shutter=key==='open'?100:key==='hatch'?0:i,hatch=key==='shutter'?0:i;
   const values={...defaults(),motions:{hatch,shutter},gear:false};
   const row=contacts(root,values,(a,b)=>door(a)||door(b));
   r.pairs+=row.count;r.broad+=row.broad;
   if(row.total)r.hits.push([i,row.touch.map(p=>p.slice(0,2))])
 }
 report.paths.push(r);
 console.log(key,r.hits.length,r.pairs,JSON.stringify(r.hits.slice(0,1)))
}
mkdirSync('artifacts',{recursive:true});
writeFileSync('artifacts/hatch.json',JSON.stringify(report,null,2)+'\n');
for(const r of report.paths)assert.equal(r.hits.length,0,'Hatch interference '+r.key);
