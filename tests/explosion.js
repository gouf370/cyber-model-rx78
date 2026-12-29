// The disassembly drawing is a sequence of exploded plates. These tests
// cover specific slider values, not continuous motion or insertion paths.
import {strict as assert} from 'node:assert';
import fs from 'node:fs';
import {build} from '../src/kit.js';
import {defaults,apply,shown} from '../src/rig.js';
import {groups,parts} from '../src/inventory.js';
import {stops} from '../src/stops.js';
import {steps,stepView} from '../src/steps.js';
import {contacts} from '../scripts/contacts.js';

const {root}=build(),summary={samples:0,checks:0,broad:0,hits:0,restored:0},rows=[];
function sample(label,opt){
 const state={...defaults(),...opt};
 const capture=()=>{
   apply(state);root.updateMatrixWorld(true);
   return parts.filter(shown).map(p=>[p.key,p.node.matrixWorld.toArray()])
 };
 const pose=capture();
 for(const explode of [0,50,100]){
   const {count,broad,total,touch}=contacts(root,{...state,explode});
   rows.push({label,explode,parts:pose.length,count,broad,total,...(total?{touch}:{})});
   summary.samples++;summary.checks+=count;summary.broad+=broad;summary.hits+=total;
   if(total)console.error(label,explode,total,touch.slice(0,5));
 }
 assert.deepEqual(capture(),pose,label+' must return to the same pose');
 summary.restored++
}
for(const {key:view} of groups)sample('group/'+view,{view});
for(const {num:step} of steps)sample('step/'+step,{step,view:stepView(step)});
for(const key of Object.keys(stops)){
 const [weapon,carry,shield]=key.split('/');
 sample(key,{weapon,carry,shield})
}
fs.mkdirSync('artifacts',{recursive:true});
fs.writeFileSync('artifacts/explosion.json',JSON.stringify({summary,rows},null,1)+'\n');
console.log(summary);
assert.equal(summary.samples,(19+19+31)*3);
assert.equal(summary.hits,0)
