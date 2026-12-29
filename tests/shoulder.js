import assert from 'node:assert/strict';
import {Vector3} from 'three';
import {mkdirSync,writeFileSync} from 'node:fs';
import {build} from '../src/kit.js';
import {defaults} from '../src/rig.js';
import {byKey} from '../src/inventory.js';
import {armourAxis,shoulderAxis,crossPin} from '../src/geometry/joints.js';
import {support,clevis} from '../src/geometry/slider.js';
import {contacts} from '../scripts/contacts.js';
const {root}=build();
const report={steps:101,paths:[],maxPinError:0,maxCylinderError:0,minRodOverlap:Infinity,minRingClearance:Infinity};
const at=(key,p)=>new Vector3(...p).applyMatrix4(byKey[key].node.matrixWorld);
const fit=(a,b)=>{report.maxPinError=Math.max(report.maxPinError,a.distanceTo(b))};
const shoulder=p=>/^chest-(h13|h2[2-5789]|h30)|-arm-(pc1|i2[1-5]|f1[13]|i1[89])/.test(p.key);
const predicate=(a,b)=>shoulder(a)||shoulder(b);
for(const path of ['Arm','Shoulder','together','opposite','Pitch']){
 const row={path,pairs:0,broad:0,hits:[]};
 for(let i=0;i<=100;i++){
   const x=path==='Shoulder'||path==='Pitch'?0:i,y=path==='Arm'||path==='Pitch'?0:path==='opposite'?100-i:i;
   const pitch=path==='Pitch'?i:0;
   const motions={leftPitch:pitch,rightPitch:pitch,leftArm:x,leftShoulder:y,rightArm:x,rightShoulder:y};
   const t=contacts(root,{...defaults(),gear:false,motions},predicate);
   row.pairs+=t.count;row.broad+=t.broad;
   if(t.total)row.hits.push([i,t.touch.map(q=>q.slice(0,2))]);
   for(const s of [-1,1]){
     const j=s<0?1:2,a=s<0?'right-arm-':'left-arm-',H='chest-h';
     const h24=H+(s<0?25:24),h27=H+(s<0?28:27),h23=H+(s<0?22:23);
     fit(at(h24,shoulderAxis(s)),at(H+'29-'+j,crossPin(s)));
     fit(at(h24,[0,0,0]),at(a+'pc1',[0,0,0]));
     fit(at(a+'i18',armourAxis(s)),at(a+'i19',armourAxis(s)));
     fit(at(H+'13-'+j,clevis(s)),at(H+'30-'+j,clevis(s)));
     fit(at(H+'13-'+j,clevis(s)),at(h23,clevis(s)));
     fit(at(h27,support(s)),at(H+'9',support(s)));
     const tip=at(h23,clevis(s)),base=at(h27,support(s));
     const dist=tip.distanceTo(base),length=new Vector3(...clevis(s)).distanceTo(new Vector3(...support(s)));
     const projected=at(h27,clevis(s)).sub(base).multiplyScalar(dist/length).add(base);
     report.maxCylinderError=Math.max(report.maxCylinderError,tip.distanceTo(projected));
     report.minRodOverlap=Math.min(report.minRodOverlap,10.08+7.433-dist);
     report.minRingClearance=Math.min(report.minRingClearance,dist-7.433-2.974-.814);
   }
 }
 report.paths.push(row);
 console.log(path,row.pairs,row.hits.length,JSON.stringify(row.hits[0]),JSON.stringify(row.hits.at(-1)));
}
mkdirSync('artifacts',{recursive:true});
writeFileSync('artifacts/shoulder.json',JSON.stringify(report,null,2)+'\n');
assert(report.maxPinError<1e-8&&report.maxCylinderError<1e-8);
assert(report.minRodOverlap>.25&&report.minRingClearance>.025);
for(const row of report.paths)assert.equal(row.hits.length,0,row.path+' interference');
