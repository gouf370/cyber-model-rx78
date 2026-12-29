// Check every pair of markings on the same part, including clear margins.
// Also test each marking against other plastic parts in assembled poses.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {Matrix4} from 'three';
import {MeshBVH} from 'three-mesh-bvh';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {build} from '../src/kit.js';
import {byKey,parts} from '../src/inventory.js';
import {placements} from '../src/geometry/marks.js';
import {apply,shown,defaults} from '../src/rig.js';

const {root}=build();
const identity=new Matrix4(),mat=new Matrix4();
const report={pairs:0,close:[],samples:0,tested:0,broad:0,contacts:[]};
const mesh=list=>{
  const g=mergeGeometries(list.map(o=>o.geometry));
  g.computeBoundingBox();
  g.boundsTree=new MeshBVH(g);
  return g;
};
const labels=placements.map(m=>{
 const p=byKey[m.part];
 const g=mesh(p.node.children.filter(o=>o.userData.placement===m.key));
 return {p,key:m.key,g,box:g.boundingBox,world:g.boundingBox.clone()}
});
const solids=new Map();
for(let i=0;i<labels.length;i++){
  const a=labels[i];
  for(const b of labels.slice(i+1)){
    if(a.p!==b.p)continue;
    report.pairs++;
    const r=a.g.boundsTree.closestPointToGeometry(b.g,identity,{},{},0,.198);
    if(r)report.close.push([a.key,b.key,r.distance]);
  }
}
const seen=new Map();
function sample(state){
 const s={...defaults(),...state,decals:'example'};
 apply(s);root.updateMatrixWorld(true);report.samples++;
 const live=parts.filter(shown);
 for(const p of live)p.world=p.box.clone().applyMatrix4(p.node.matrixWorld);
 for(const {p,key,g,box,world} of labels){
    if(!shown(p))continue;
    world.copy(box).applyMatrix4(p.node.matrixWorld);
    for(const q of live){
      if(q===p)continue;
      report.tested++;
      if(!world.intersectsBox(q.world))continue;
      const k=key+' '+q.key;
      mat.copy(p.node.matrixWorld).invert().multiply(q.node.matrixWorld);
      if(seen.get(k)?.equals(mat))continue;
      seen.set(k,mat.clone());report.broad++;
      if(!solids.has(q))solids.set(q,mesh(q.node.children.filter(o=>!o.userData.layer)));
      if(g.boundsTree.intersectsGeometry(solids.get(q),mat))report.contacts.push([k,report.samples])
    }
 }
}
sample({});
for(const q of ['shield','napalm','rifle','bazooka','sabers','core','head'])sample({view:q});
for(const weapon of ['bazooka','dual','hammer','javelin','rifle'])sample({weapon});
for(let i=0;i<=100;i+=4){
 sample({motions:{head:-100+2*i,headPitch:i,vents:i,hatch:i,shutter:i,skirt:i,sideSkirt:i,heat:i,rightArm:i,leftArm:i,
  leftKnee:i,rightKnee:i,leftAnkle:i,rightAnkle:i,rightCuff:i,leftCuff:i,rightToe:i,leftToe:i,
  leftElbow:i,rightElbow:i,visor:i,rail:i,hooks:i,leftBell:i,rightBell:i}});
 sample({view:'core',stand:false,motions:{fold:i}});
 sample({view:'shield',motions:{visor:i,rail:i,hooks:i,bracket:i,brace:i}});
}
fs.mkdirSync('artifacts',{recursive:true});
fs.writeFileSync('artifacts/neighbours.json',JSON.stringify(report,null,1)+'\n');
console.log(report.close);
console.log(report.pairs,report.samples,report.tested,report.broad,report.contacts.length,report.contacts.slice(0,8));
assert.equal(report.contacts.length,0);
assert(report.close.every(([, ,d])=>d>.015));
