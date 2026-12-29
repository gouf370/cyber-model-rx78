// Independent regression of the displayed pose. Use the actual graph
// matrices (not the guard's preflight transforms) and a new set of BVHs.
import assert from 'node:assert/strict';
import {writeFileSync,mkdirSync} from 'node:fs';
import {build} from '../src/kit.js';
import {parts,groupMap} from '../src/inventory.js';
import {apply,defaults,stage,probeState,actions} from '../src/rig.js';
import {parseQuery,serialize,empty} from '../src/state.js';
import {stops} from '../src/stops.js';
import {contacts} from '../scripts/contacts.js';
import {motionMin} from '../src/steps.js';

const {root}=build();
const report={states:0,pairs:0,broad:0,adjusted:0,roundTrips:0,failures:[],presets:{}};
const moving=p=>groupMap[p.group].gear||p.group.endsWith('-arm');
const test=(a,b)=>(a.group!==b.group||a.group==='sabers'&&a.index!==b.index)&&(moving(a)||moving(b));
function check(s){
 const st=stage(s),accepted=st.limit?.moves||s.motions;
 const goal={...s,motions:accepted};
 const row=contacts(root,s,test);
 report.pairs+=row.count;report.broad+=row.broad;report.states++;
 if(st.limit)report.adjusted++;
 const wrong=row.total||probeState(goal);
 if(wrong){
   report.failures.push({weapon:s.weapon,carry:s.carry,shield:s.shield,input:s.motions,accepted,
      pairs:row.total?row.touch:wrong.map(p=>p.key)});
 }
 const follow=parseQuery(serialize({...empty(),...goal}));
 assert.deepEqual(stage(follow).values,st.values);
 report.roundTrips++
}
let seed=557;
function next(limit=101){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%limit}
for(const [preset,range] of Object.entries(stops)){
 const [weapon,carry,shield]=preset.split('/');
 const s={...defaults(),weapon,carry,shield};
 const a=actions(s),count=report.states;
 assert.deepEqual(new Set(a),new Set(Object.keys(range)));
 assert(!probeState(s),preset);
 for(const [k,r] of Object.entries(range)){
    if(!r)continue;
    for(let side=0;side<2;side++){
      const pair=r[2+side];
      if(!pair)continue;
      const last=r[side];
      const raw={...s,motions:{[k]:last+(side?1:-1)}};
      assert(probeState(raw),preset+' next '+k);
      assert.equal(stage(raw).limit.moves[k],last);
      check(raw);
      check({...s,motions:{[k]:side?100:motionMin(k)}});
    }
 }
 const paths=[
   ['rightArm','rightElbow','leftArm','leftElbow','head','headPitch','rail','sideSkirt','heat','leftKnee','rightKnee','hatch'],
   ['rightShoulder','leftShoulder','rightElbow','rightWrist','leftWrist','rightTilt','leftTilt','rightPitch','leftPitch','rightHand','leftHand','scope','sight','bazGrip']
 ];
 for(const path of paths)for(const t of [0,20,40,60,75,80,85,90,95,100]){
    const motions=Object.fromEntries(path.filter(k=>a.includes(k)).map(k=>[k,k==='head'?-100+2*t:t]));
    check({...s,motions})
 }
 for(let i=0;i<12;i++){
   const motions={};
   const pool=a.filter(k=>!['combine','blockDoor','hatch'].includes(k));
   for(let j=0;j<6+i;j++)motions[pool[next(pool.length)]]=next();
   motions.rightElbow=i%3===0?100:next();
   check({...s,motions})
 }
 report.presets[preset]=report.states-count;
 console.log(preset,report.states,report.adjusted,report.failures.length)
}
for(const view of ['left-arm','right-arm']){
 const pose=apply({...defaults(),view,motions:{rightElbow:100,leftElbow:100}});
 assert.equal(pose.values.rightElbow,100);
 assert.equal(pose.values.leftElbow,100);
 assert(!pose.limit)
}
const free=stage({...defaults(),gear:false,motions:{rightElbow:100}});
assert.equal(free.values.rightElbow,100);
mkdirSync('artifacts',{recursive:true});
writeFileSync('artifacts/loadout.json',JSON.stringify(report,null,1)+'\n');
console.log(report.states,report.pairs,report.broad,report.adjusted,report.failures.slice(0,2));
assert.equal(report.failures.length,0)
