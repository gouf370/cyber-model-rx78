// The closed G13 eye and the G14 bore cannot leave the rifle sideways.
// Check the labelled steps, exploded tray, individual picks, both spread
// groups and the real held pose against the complete visible assembly.
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {Vector3} from 'three';
import {build} from '../src/kit.js';
import {defaults,apply} from '../src/rig.js';
import {groupMap,byKey} from '../src/inventory.js';
import {contacts} from '../scripts/contacts.js';
import {caseAxis} from '../src/geometry/guns.js';
import {lug} from '../src/geometry/rifle.js';
const {root}=build();
const report={samples:0,pairs:0,broad:0,intersections:0,paths:[],maxSlip:0};
const selected=(a,b)=>a.group==='napalm'||b.group==='napalm';
const ref=k=>byKey[k].node.matrixWorld;
const local=(k,origin,p)=>new Vector3(...p).applyMatrix4(ref(k)).applyMatrix4(ref(origin).clone().invert());
const probe=[0,caseAxis,31.846];
function fitDistance() {
 const seat=local('napalm-g13','rifle-k1',[0,10.79,21.93]);
 return seat.distanceTo(new Vector3(lug[0],lug[1]+10.79,lug[2]+21.93));
}
function run(name,state,drive,check=false){
 const data={name,pairs:0,broad:0,intersections:0,first:null};
 for(let t=0;t<=100;t++){
   const config={...defaults(),...state,...drive(t)};
   const {count,broad,total,touch}=contacts(root,config,selected);
   if(total&&!data.first)data.first={t,touch};
   data.pairs+=count;data.broad+=broad;data.intersections+=total;report.samples++;
   if(!check)continue;
   const u=config.explode||0;
   if(u<=18)report.maxSlip=Math.max(report.maxSlip,fitDistance());
   const group=local('napalm-g13','rifle-k17',[0,10.79,21.93]);
   if(u>=19)assert(group.z>lug[2]+30.15,name+' locating peg');
   if(u>=47){
     // The loose saddle moves upward again as it leaves G14. Check
     // the actual arch top against the lowest point on the thick K1.
     const archTop=local('napalm-g13','rifle-k1',[0,13.64,21.93]).y;
     assert(archTop+10<lug[1]+10.79-3.54,name+' fork clearance');
   }
   if(u<=46){
      const p=local('napalm-g14','napalm-g13',probe);
      report.maxSlip=Math.max(report.maxSlip,p.distanceTo(new Vector3(...probe)));
   }
   if(u===100){
      // At the last stop the backs of both inserts are past the far
      // end of the tube, and their fronts stop short of the cap.
      for(const key of ['napalm-g12-1','napalm-g12-2']){
        assert(local(key,'napalm-g14',[0,0,22.79]).z>43.489);
        assert(local(key,'napalm-g15',[0,0,52.33]).z<42.706);
      }
   }
 }
 report.paths.push(data);
 for(const key of ['pairs','broad','intersections'])report[key]+=data[key];
 if(data.first)console.log(name,JSON.stringify(data.first));
}
const unit=groupMap.napalm.parts.map(p=>p.key);
const explode=t=>({explode:t});
for(const [name,state] of Object.entries({unit:{view:'napalm'},step14:{step:14},arm:{weapon:'napalm',shield:'none'}})){
 const full=name!=='unit';
 const items=full?[...unit,'rifle-k1','rifle-k4','rifle-k17','rifle-k15','rifle-k13','rifle-k14']:unit;
 run(name,state,explode,full);
 for(const key of items)run(name+' '+key,{...state,detach:new Set([key])},explode);
 run(name+' tray',{...state,detach:new Set(unit)},explode);
 for(const keys of full?[['napalm'],['rifle'],['rifle','napalm']]:[['napalm']]){
    run(name+' spread '+keys.join('+'),{...state,spread:new Set(keys)},explode);
 }
 console.log(name,report.samples,report.pairs,report.intersections);
}
for(const grip of [51,100])run('grip '+grip,{step:14,motions:{grip,scope:75}},explode,true);
run('carry',{weapon:'napalm',shield:'arm'},t=>({motions:{grip:t,scope:t}}),true);
const initial={...defaults(),step:14};
apply(initial);root.updateMatrixWorld(true);
const positions=unit.map(k=>ref(k).clone());
apply({...initial,explode:100});root.updateMatrixWorld(true);
apply(initial);root.updateMatrixWorld(true);
unit.forEach((k,i)=>assert(ref(k).equals(positions[i])));
mkdirSync('artifacts',{recursive:true});
writeFileSync('artifacts/carrier.json',JSON.stringify(report,null,2)+'\n');
console.log('carrier',report.samples,report.pairs,report.intersections,report.maxSlip);
assert(report.maxSlip<1e-9);
assert.equal(report.intersections,0);
