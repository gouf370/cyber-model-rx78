import fs from 'node:fs';
import {build} from '../src/kit.js';
import {parts,groups,byKey,groupMap,materialName} from '../src/inventory.js';
import {apply,defaults,plateVector} from '../src/rig.js';
import {plans,weapons} from '../src/steps.js';
import {evidenceFor} from '../src/evidence.js';
import {contacts} from './contacts.js';
const {root,stats}=build();
const clean=x=>JSON.parse(JSON.stringify(x,(k,v)=>typeof v==='number'?+v.toFixed(6):v));
const list=parts.map(p=>{
 const {key,group,code,name,side,index,count,step,sub,page,print,joint,motion,dir,inside,effect,support,decals}=p;
 const markings=[...new Set(p.node.children.map(m=>m.userData.layer).filter(Boolean))];
 return clean({key,group,code,name,side,index,count,step,sub,page,print,plastic:materialName(p),joint,dir:plateVector(p),...(group==='core'?{stowedDir:plateVector(p,100)}:{}),inside,effect,support:!!support,
   anchor:p.rest.toArray(),motion,reference:evidenceFor(group)[0],markings,markKeys:p.markings.map(m=>m.key),decals:decals||(markings.length?'P.23 及装配图，局部简化':''),triangles:p.node.children.reduce((n,m)=>n+m.geometry.attributes.position.count/3,0)})
});
fs.writeFileSync('docs/instances.json',JSON.stringify({unit:'mm',axis:'机体左 +X，头顶 +Y，前方 +Z',drivers:plans,instances:list},null,1)+'\n');
let rows=[],details=[];
function test(name,opt,mode){
 const scope=(a,b)=>mode==='body'?a.group!==b.group:mode==='gear'?a.group!==b.group&&(groupMap[a.group].gear||groupMap[b.group].gear):true;
 let {count,broad,total,touch}=contacts(root,{...defaults(),...opt},scope);
 let row={name,opt,mode,count,broad,total};
 rows.push(row);details.push({...row,pairs:touch.map(([a,b])=>[a,b])})
}
test('bare',{gear:false},'body');
for(let w of Object.keys(weapons))test(w,{weapon:w,shield:w==='dual'?'none':'arm'},'gear');
for(let [weapon,carry,shield] of [['rifle','hip','back'],['bazooka','hip','arm'],['rifle','shield','arm']])test(weapon+'-'+carry,{weapon,carry,shield},'gear');
for(let [view,driver] of [['head','head'],['chest','vents'],['chest','hatch'],['chest','shutter'],['core','fold'],['core','canopy'],['left-leg','leftKnee'],['left-foot','leftToe'],['left-arm','leftElbow'],['waist','heat'],['shield','visor'],['shield','rail'],['rifle','scope'],['rifle','grip'],['rifle','rackClip'],['bazooka','sight'],['bazooka','bazGrip'],['bazooka','bazClip'],['core','missiles'],['left-foot','leftCuff'],['left-foot','leftHeel']]){
  for(let t of [0,50,100])test(driver+'-'+t,{view,stand:false,motions:{[driver]:t}},'within');
}
for(const explode of [0,50,100])test('napalm-'+explode,{view:'napalm',explode},'within');
for(const explode of [0,50,100])test('backpack-'+explode,{view:'backpack',explode},'within');
for(const explode of [0,50,100])test('main-'+explode,{explode},'all');
const counts=x=>rows.reduce((n,item)=>n+item[x],0);
const summary={samples:rows.length,pairChecks:counts('count'),aabbOverlaps:counts('broad'),triangleContacts:counts('total')};
fs.writeFileSync('docs/contact-sample.json',JSON.stringify({summary,rows},null,1)+'\n');
fs.writeFileSync('artifacts/contact-details.json',JSON.stringify(details,null,1)+'\n');
console.log('Pair tests include intended joints, coplanar faces and approximated parts. No manufacturing tolerance inferred.');
console.log(summary);
