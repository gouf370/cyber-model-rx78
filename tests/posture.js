// Cross-check the compound shoulder paths against the already seated
// neck, the backpack and the chest, including the onset of both slides.
import {mkdirSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {contacts} from '../scripts/contacts.js';
import {defaults} from '../src/rig.js';
import {build} from '../src/kit.js';
const {root}=build();
const elevations=[0,17,48,82,100];
const abduction=[0,1,2,4,6,8,10,12,14,16,18,20,22,25,30,36,45,58,76,87,100];
const pitch=Array.from({length:26},(_,i)=>i*4);
const panels=new Set(['chest','head','backpack']);
const tops=new Set(['i19','i18','i21','i22','i23','i24','i25','pc1','f11','f13']);
const report={elevations,abduction,pitch,tests:[]};
for(let side of ['left','right']){
 const row={side,poses:0,pairs:0,broad:0,hits:[]};
 const relevant=p=>p.group===side+'-arm'&&tops.has(p.key.split('-').at(-1));
 const predicate=(a,b)=>panels.has(a.group)&&relevant(b)||panels.has(b.group)&&relevant(a);
 for(let y of elevations){
   for(let x of abduction)for(let t of pitch){
     const motions={[side+'Shoulder']:y,[side+'Arm']:x,[side+'Pitch']:t};
     const c=contacts(root,{...defaults(),gear:false,motions},predicate);
     row.poses++;row.pairs+=c.count;row.broad+=c.broad;
     if(c.total)row.hits.push({motions,touch:c.touch})
   }
   console.log(side,y,row.poses,row.pairs,row.hits.length,row.hits[0]||'')
 }
 report.tests.push(row);
}
mkdirSync('artifacts',{recursive:true});
writeFileSync('artifacts/posture.json',JSON.stringify(report,null,2)+'\n');
for(let row of report.tests){assert(row.pairs>0&&row.broad>0);assert.equal(row.hits.length,0,row.side)}
