import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {mkdirSync,writeFileSync} from 'node:fs';
import {build} from '../src/kit.js';
import {defaults,shown,apply} from '../src/rig.js';
import {byKey} from '../src/inventory.js';
import {spindle,swivel,thrust} from '../src/geometry/backpack.js';
import {contacts} from '../scripts/contacts.js';
const {root}=build();
const report={steps:101,paths:[],maxPinError:0};
const at=(key,p)=>new Vector3(...p).applyMatrix4(byKey['backpack-'+key].node.matrixWorld);
const fit=(a,b,p)=>{report.maxPinError=Math.max(report.maxPinError,at(a,p).distanceTo(at(b,p)))};
for(const key of ['right','left','both']){
  const row={key,pairs:0,broad:0,hits:[]};
  for(let i=0;i<=100;i++){
    const t=key==='left'?0:i,u=key==='right'?0:i;
    const motions={rightRack:t,rightBell:t,leftRack:u,leftBell:u};
    const r=contacts(root,{...defaults(),weapon:'none',shield:'none',motions},(a,b)=>a.group==='backpack'||b.group==='backpack');
    row.pairs+=r.count;row.broad+=r.broad;
    if(r.total)row.hits.push([i,r.touch.map(a=>a.slice(0,2))]);
    for(let s of [-1,1]){
      const j=s<0?1:2,p=s<0?'i39':'i40';
      assert.equal(shown(byKey['sabers-d3-'+j]),(s<0?t:u)===0);
      fit('i37','g9-'+j,thrust(s));fit('i37',p,spindle(s));fit(p,'i38-'+j,swivel(s));
    }
  }
  console.log(key,row.pairs,row.hits.length,JSON.stringify(row.hits.slice(0,1)),JSON.stringify(row.hits.slice(-1)));
  report.paths.push(row)
}
for(const weapon of ['javelin','saber','dual']){
  apply({...defaults(),weapon,shield:'none',motions:{leftRack:100,rightRack:100}});
  assert(shown(byKey['sabers-d3-1']));assert.equal(shown(byKey['sabers-d3-2']),weapon==='dual')
}
mkdirSync('artifacts',{recursive:true});
writeFileSync('artifacts/backpack.json',JSON.stringify(report,null,2)+'\n');
assert(report.maxPinError<1e-8);
for(const r of report.paths)assert.equal(r.hits.length,0,'Backpack interference '+r.key);
