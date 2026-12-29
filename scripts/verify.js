import {cuts} from '../src/geometry/pocket.js';
import {placements,oldPrintKey} from '../src/geometry/marks.js';
import {markPairs,pairForMark,overviewFor} from '../src/mark-panel.js';
import {PNG} from 'pngjs';
import assert from 'node:assert/strict';
import {existsSync,readFileSync,writeFileSync,mkdirSync,readdirSync} from 'node:fs';
import {Vector3,Matrix4} from 'three';
import {build} from '../src/kit.js';
import {groups,parts,byKey,groupMap,match,manual} from '../src/inventory.js';
import {evidenceFor} from '../src/evidence.js';
import {ledger,comparisons,flow} from '../src/flow.js';
import {plans,motionMin,stepFor,steps,weapons,shields} from '../src/steps.js';
import {apply,defaults,shown,actions,decalLayers} from '../src/rig.js';
import {parseQuery,serialize,visitFlow,visitStep,empty,normalizeEquipment} from '../src/state.js';
import {fit,visibleBounds} from '../src/view.js';
import {hinge,clamp,axis} from '../src/geometry/tools.js';
import {compose} from '../src/geometry/joints.js';
import {raster} from '../src/raster.js';
const strict=process.argv.includes('--strict');
const {root,stats}=build();
const info=JSON.parse(readFileSync('model.json'));
assert.equal(info.manualId,557);assert.equal(info.manual,manual);assert.equal(info.instanceCount,parts.length);
const report={source:info.manual,groups:groups.length,instances:parts.length,...stats};
assert.equal(parts.length,367);assert.equal(groups.length,19);
assert.equal(new Set(parts.map(p=>p.key)).size,367);assert.equal(new Set(groups.map(g=>g.key)).size,19);
assert.equal(steps.length,19);assert.equal(flow.length,9);
report.recesses=cuts.length;
assert(cuts.length>=49&&cuts.every(c=>Math.abs(c.coverage-1)<.001),'Moulded cuts must be fully supported on a single outer wall');
report.markings={sites:placements.length,designs:new Set(placements.map(m=>m.id)).size,owners:parts.filter(p=>p.markings.length).length};
assert.deepEqual(report.markings,{sites:92,designs:45,owners:59});
assert.equal(placements.filter(m=>!m.example).length,91);
assert.equal(placements.at(-1).key,'shield-a17-a');
// A camera stores the location as well as the projection. Preserve the
// prior assignment on both F2 pieces so each side really compares the
// two different print IDs. Everything else must stay in registration.
const comparisonView=JSON.parse(readFileSync('docs/markings/camera.json','utf8'));
const priorView=JSON.parse(readFileSync('docs/revision2/markings/camera.json','utf8'));
for(const row of comparisonView){
  const slot=row[9];
  if(slot&&oldPrintKey.has(slot.key))slot.key=oldPrintKey.get(slot.key);
}
assert.deepEqual(comparisonView,priorView,'Mismatched comparison cameras');
report.comparisons=markPairs.length;
assert.equal(markPairs.length,144);
assert.equal(new Set(markPairs.map(row=>row[0])).size,markPairs.length);
report.pairs=[];
for(const dir of ['docs/revision2/markings/','docs/markings/']){
 const load=name=>JSON.parse(readFileSync(dir+name+'.json','utf8'));
 const cameras=new Map(load('camera').map(row=>[row[0],row]));
 const spots=load('spots'),margins=load('margins');
 const old=dir.includes('revision2'),len=old?91:92;
 assert.equal(Object.keys(spots).length,len);
 assert.equal(margins.length,placements.length);
 const dimensions=file=>{
   const row=cameras.get(file);assert(row,file+' camera');
   const [,,,,,,w=684,h=414]=row;
   return [w,h]
 };
 let minMargin=Infinity,minArea=Infinity,minBorder=Infinity;
 for(const [file,,key] of markPairs){
   assert(placements.some(m=>m.key===key),key+' missing');
   const bytes=readFileSync(dir+file+'.png');
   assert.deepEqual([bytes.readUInt32BE(16),bytes.readUInt32BE(20)],dimensions(file),file+' crop');
   if(strict)PNG.sync.read(bytes,{checkCRC:true});
 }
 for(const [i,m] of placements.entries()){
   const n=i+1,scene=markPairs[overviewFor(n)][0],file=markPairs[pairForMark(m.key)][0];
   const key=old?(oldPrintKey.get(m.key)||m.key):m.key;
   const line=dir+file+' '+key;
   assert.equal(file,'print-'+String(n).padStart(2,'0'));
   assert.deepEqual(cameras.get(file)[9],{ord:n,part:m.part,key},line);
   const {ord,placement,n:vertices,margin}=margins[i];
   assert.equal(ord,n);assert.equal(placement,key);
   if(old&&m.example){
     assert.equal(spots[n],undefined);assert.equal(vertices,0);assert.equal(margin,null);
     continue
   }
   const [w,h,l,t,r,b,count]=spots[n];
   assert.deepEqual([w,h],dimensions(scene),scene);
   const border=Math.min(l,t,w-r,h-b);
   assert(count>=10&&r>l&&b>t&&count<=(r-l)*(b-t)&&border>=3,line+' context');
   assert(vertices>=3&&margin>=9,line+' macro');
   minMargin=Math.min(margin,minMargin);
   minArea=Math.min(minArea,count);minBorder=Math.min(minBorder,border);
 }
 report.pairs.push({fileCount:markPairs.length,located:len,minMargin,minArea,minBorder})
}
const mapping={A:[26,'14 15 16','24 25'],B:[8],C:[9,'','8'],D:[24,'3'],
 E:[20,'1 2 3 5 6 8 9 10 11 12 13 20','','4 7'],F:[13,'1 2 3 4 9 10 11 12 13'],
 G:[15,'1 2 5 7 8 9 11 12'],H:[47,'13 26 29 30 47'],I:[40,'9 18 19 20 23 32 33 34 35 36 38','','10 11'],
 J:[25,'3 4 5 6 7 8 9 10 11 12 17 18 19 20 21 22 23 24 25','','1 2'],
 K:[22],PC:[5,'1 4 5'],'SB1-':[1,'1'],'HM-1-':[5]};
const checkRunners={};
for(let [r,[n,d='',t='',f='']] of Object.entries(mapping)){
  let count=0;
  for(let i=1;i<=n;i++){
    let expected=1;
    for(let [j,ids] of [d,t,f].entries())if(ids.split(' ').includes(String(i)))expected=j+2;
    if(r==='HM-1-'&&i===1)expected=9;
    const code=r+i,found=parts.filter(p=>p.code===code);
    assert.equal(found.length,expected,code+' multiplicity');
    assert.deepEqual(parts.filter(p=>match(p,code)).map(p=>p.key),found.map(p=>p.key),'exact search '+code);
    count+=expected;
  }
  checkRunners[r.replace(/-$/,'')]=count;
}
checkRunners.POM=parts.filter(p=>p.code==='').length;
for(let [k,n] of ledger)assert.equal(checkRunners[k],n,k);
assert.equal(Object.keys(checkRunners).length-1,info.runnerCount);
assert.equal(Object.values(checkRunners).reduce((a,b)=>a+b),367);
report.ledger=checkRunners;
let moves=new Set(),layers=[0,0,0,0,0],orphans=[];
const finite=a=>a.every(Number.isFinite);
for(const g of groups){
 assert(g.parts.length&&evidenceFor(g.key));assert(existsSync('static/assets/'+g.key+'.png'));
 for(const p of g.parts){
   assert.equal(p.group,g.key);assert.equal(p.node.parent,g.node);assert.equal(parts[p.idx-1],p);
   assert(p.page===Math.floor(p.print/2)+1&&p.page>=4&&p.page<=12&&stepFor(p.step));
   assert(p.dir.length===3&&finite(p.dir)&&p.dir.some(x=>Math.abs(x)>.001),p.key+' movement');
   assert(p.node.children.length>0&&p.radius>0&&Number.isFinite(p.radius),p.key+' bounds');
   let base=0;
   for(const m of p.node.children){
     const {p:owner,layer,color}=m.userData;
     assert.equal(owner,p);
     const a=m.geometry.attributes;
     assert(!m.geometry.index&&a.position.count>0&&a.position.count%3===0);
     assert.equal(a.position.count,a.normal.count);
     assert(finite(a.position.array)&&finite(a.normal.array),p.key+' invalid vertex');
     assert([0,1,2,3,4].includes(layer));layers[layer]++;if(!layer)base++
   }
   assert(base>0,p.key+' missing base');
   for(let q of p.motion){
     assert(plans[q.key],q.key);assert(q.from<q.to&&q.from>=motionMin(q.key)&&q.to<=100);
     assert(finite(q.pivot)&&finite(q.shift)&&Number.isFinite(q.angle));
     assert(Math.abs(axis(q.axis).length()-1)<1e-9);moves.add(q)
   }
 }
}
report.surfaceLayerMeshes=layers;
assert(layers.every(n=>n>0));
const cameras=JSON.parse(readFileSync('docs/viewpoints.json','utf8'));
const registered=JSON.parse(readFileSync('docs/shin-cameras.json','utf8'));
const surfaces=JSON.parse(readFileSync('docs/finish-cameras.json','utf8'));
report.modelViews={};
for(const item of comparisons){
 const group=item.key;
 assert.equal(item.paths.length,item.views.length);
 if(item.notes)assert.equal(item.notes.length,item.paths.length);
 report.modelViews[group]=item.paths.length;
 for(const filename of item.paths){
   const camera=registered.find(c=>c.key===filename&&group==='shin')||
      surfaces.find(c=>c.key===filename&&c.zone===group);
   if(camera?.lamps){
     const lamp=group==='light';
     assert.deepEqual(camera.lamps,lamp?[-66,64]:[0,0]);
     assert.deepEqual(camera.editions,lamp?[3,3]:[2,3])
   }
   const records=[];
   for(const stage of ['first','final']){
     const name=group+'-'+stage+'/'+filename;
     const bytes=readFileSync('docs/'+name+'.png'),rec=camera||cameras[name];
     assert(rec,name+' camera');
     assert.deepEqual([bytes.readUInt32BE(16),bytes.readUInt32BE(20)],[rec.w,rec.h]);
     if(strict)PNG.sync.read(bytes,{checkCRC:true});
     const {w,h,yaw,pitch,center,scale,span}=rec;
     records.push([w,h,yaw,pitch,center,scale||w/span])
   }
   assert.deepEqual(records[0],records[1],group+'/'+filename+' camera')
 }
}
assert.equal(Object.values(report.modelViews).reduce((n,c)=>n+c,0),41);
const viz=s=>{const st=apply(s);root.updateMatrixWorld(true);return parts.filter(shown)};
let st=defaults(),all=viz(st);report.assembledVisible=all.length;
const rest=parts.map(p=>p.node.matrixWorld.clone());
assert.equal(all.length,318);
assert.equal(viz({...defaults(),gear:false}).length,294);
let box=visibleBounds(root,0,0,null,true);report.bareBounds={min:box.box.min.toArray(),max:box.box.max.toArray()};
// The 18 m datum ends at D14, not at the high tips of the V-fin.
const headCap=visibleBounds(root,0,0,p=>p.key==='head-d14',true);
const fin=visibleBounds(root,0,0,p=>p.key==='head-d15',true);
const footBox=visibleBounds(root,0,0,p=>p.group.endsWith('-foot'),true);
report.heights={headCap:headCap.box.max.y-footBox.box.min.y,vFin:fin.box.max.y-footBox.box.min.y,
   overall:box.size.y,sole:footBox.box.min.y};
assert(Math.abs(report.heights.headCap-180)<.2);
assert(Math.abs(report.heights.sole)<.01);
assert(report.heights.vFin>report.heights.headCap&&report.heights.vFin<183);
assert(Math.abs(report.heights.overall-report.heights.vFin)<1e-4);
for(let g of groups){
 for(let explode of [0,50,100]){
    let list=viz({...defaults(),view:g.key,explode});
    assert(g.parts.every(shown),g.key+' group visibility');
    assert(list.length===g.parts.length+(g.key==='javelin'?1:0),g.key);
    let camera=fit(root,420,720,g.angle,.84,[18,66,18,123],null,false);
    assert(camera.scale>0&&Number.isFinite(camera.scale)&&!camera.box.isEmpty(),g.key+' fit')
 }
}
const partAudit={only:0,separated:0,hidden:0};
for(let p of parts){
  let v={...defaults(),view:p.group,part:p.key};
  assert.deepEqual(viz({...v,only:true}).map(q=>q.key),[p.key]);partAudit.only++;
  viz(v);
  let center=new Vector3().setFromMatrixPosition(p.node.matrixWorld);
  viz({...v,detach:new Set([p.key])});
  let next=new Vector3().setFromMatrixPosition(p.node.matrixWorld);
  assert(next.distanceTo(center)>.1,p.key+' detach');partAudit.separated++;
  viz({...v,hidden:new Set([p.key])});assert(!shown(p));partAudit.hidden++;
}
report.partAudit=partAudit;
let stepCounts=[];
for(let n=1;n<=19;n++){
  const s=empty();visitStep(s,n);
  const show=viz(s);stepCounts.push(show.length);assert(show.length);
  if(n<19)assert(parts.filter(p=>p.step===n).every(shown),'step '+n);
  if(stepFor(n).driver)assert(actions(s).includes(stepFor(n).driver),'driver '+n);
  assert.equal(parseQuery(serialize(s)).step,n)
}
report.stepCounts=stepCounts;
for(let n=1;n<=flow.length;n++){
 const s=empty();visitFlow(s,n);assert(viz(s).length);assert.equal(parseQuery(serialize(s)).flow,n)
}
let variants=0;
for(let weapon of Object.keys(weapons))for(let shield of Object.keys(shields))for(let carry of ['hand','hip','shield']){
  let s={...defaults(),weapon,shield,carry};
  normalizeEquipment(s);
  let t=viz(s);
  assert.equal(t.filter(p=>p.code==='D3').length,2);
  assert.equal(t.filter(p=>p.raw==='SB1-1').length,weapon==='saber'?1:weapon==='dual'?2:0);
  assert.equal(t.filter(p=>p.group==='shield').length,s.shield==='none'?0:10);
  assert.equal(t.filter(p=>p.group==='napalm').length,weapon==='napalm'?5:0);
  assert.equal(t.filter(p=>p.group==='javelin').length,weapon==='javelin'?7:0);
  assert.equal(t.filter(p=>p.group==='rifle').length,weapon==='rifle'||weapon==='napalm'?12:0);
  assert.equal(t.filter(p=>p.group==='hammer').length,weapon==='hammer'?16:0);
  variants++
}
report.equipmentInputs=variants;
for(let decals of Object.keys(decalLayers)){
 apply({...defaults(),decals});
 for(const p of parts)for(let m of p.node.children)assert.equal(m.visible,decalLayers[decals].includes(m.userData.layer))
}
let maxPivotError=0,maxMatrixError=0,checks=0,rotationCount=0,returnError=0;
const unit=(m)=>{
 const x=new Vector3().setFromMatrixColumn(m,0),y=new Vector3().setFromMatrixColumn(m,1),z=new Vector3().setFromMatrixColumn(m,2);
 let err=Math.max(Math.abs(m.determinant()-1),Math.abs(x.lengthSq()-1),Math.abs(y.lengthSq()-1),Math.abs(z.lengthSq()-1),Math.abs(x.dot(y)),Math.abs(x.dot(z)),Math.abs(y.dot(z)));
 assert(err<1e-8);maxMatrixError=Math.max(maxMatrixError,err);checks++;
};
const samples=strict?Array.from({length:101},(_,i)=>i):[0,50,100];
for(let q of moves){
  for(let u of samples){
    const value=q.from<0?u*2-100:u;
    let t=clamp((value-q.from)/(q.to-q.from));
    let a=axis(q.axis),p=new Vector3(...q.pivot);
    let x=compose(new Matrix4(),[q],{[q.key]:value});unit(x);
    for(let d of [0,7.5,-2.1]){
       let pt=p.clone().addScaledVector(a,d);
       let expected=pt.clone().addScaledVector(new Vector3(...q.shift),t);
       let err=pt.applyMatrix4(x).distanceTo(expected);
       assert(err<1e-8,q.key+' pivot drift');maxPivotError=Math.max(err,maxPivotError)
    }
    rotationCount++
  }
}
const sets=Object.fromEntries(Object.keys(plans).map(k=>[k,new Set(parts.filter(p=>p.motion.some(q=>q.key===k)))]));
for(const [driver,set] of Object.entries(sets)){
 const affected=Array.from(set),first=affected[0];
 let s={...defaults(),view:first?.group||'full'};
 if(driver.endsWith('Knee')){s.view='full';s.gear=false}
 for(let u of samples){
    s.motions={[driver]:motionMin(driver)<0?u*2-100:u};viz(s);
    for(let p of (driver==='combine'?parts:affected))unit(p.node.matrixWorld)
 }
 viz(defaults());
 for(let p of parts){
   const orig=rest[p.idx-1].elements;let now=p.node.matrixWorld.elements;
   for(let i=0;i<16;i++)returnError=Math.max(returnError,Math.abs(now[i]-orig[i]));
 }
}
assert.equal(returnError,0);report.motion={distinctTransforms:moves.size,drivers:Object.keys(plans).length,samplesPerTransform:samples.length,rotationCount,rigidityChecks:checks,maxPivotError,maxMatrixError,returnError};
console.log('Numbered instances, duplicate counts, group visibility, mounting variants, decals, joint pivots and return to rest passed.');
console.log(JSON.stringify(report.motion));
if(strict){
 const {runPixelChecks}=await import('../tests/pixels.js');report.pickAndLayers=runPixelChecks(root);
 mkdirSync('artifacts',{recursive:true});writeFileSync('artifacts/verification.json',JSON.stringify(report,null,2)+'\n')
}
