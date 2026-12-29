// Inspect both cutout links as well as each individual ring in the single
// selectable body of the chain. In addition to no surface intersections,
// require the rails of adjacent links to pierce one another's openings.
import assert from 'node:assert/strict';
import {writeFileSync,mkdirSync} from 'node:fs';
import {Matrix4} from 'three';
import {MeshBVH} from 'three-mesh-bvh';
import {initParts} from '../src/geometry/tools.js';
import {hammer,bodyCount,chainFrames,eyelet,swivel} from '../src/geometry/hammer.js';
import {byKey} from '../src/inventory.js';
import {build} from '../src/kit.js';
import {defaults} from '../src/rig.js';
import {contacts} from '../scripts/contacts.js';

initParts();hammer();
const frames=[eyelet,...chainFrames(),swivel];
const nodes=suffix=>byKey['hammer-'+suffix].node.children;
const meshes=[nodes('hm-1-3').find(m=>m.geometry?.index&&m.geometry.attributes.position.count===280),
  ...nodes('pomlink-1'),...nodes('pom'),...nodes('pomlink-2'),nodes('hm-1-2').at(-1)];
assert.equal(meshes.length,bodyCount+4);
const check={links:bodyCount,connectors:2,tabEyes:2,pairs:0,threaded:0,presets:[]};
function crosses(a,b,j){
 // The end of one rod goes through the opening in the neighbour.
 const d=b.axis.dot(a.perp),v=b.perp.dot(a.perp);
 assert(Math.abs(v)<.38&&Math.abs(d)<.38);
 const delta=b.mid.clone().sub(a.mid);
 const pos=delta.dot(a.axis);
 const tip=delta.addScaledVector(b.axis,-Math.sign(pos)*(j===0||j===frames.length-1?2.65:2.745));
 const q=tip.addScaledVector(b.across,-tip.dot(a.perp)/b.across.dot(a.perp));
 return Math.abs(q.dot(a.across))<.7&&Math.abs(q.dot(a.axis))<2.23
}
for(let i=0;i<frames.length;i++){
 const a=meshes[i];assert(a,'missing link '+i);
 const bvh=new MeshBVH(a.geometry);
 for(let j=i+1;j<frames.length;j++){
   const b=meshes[j];assert(b,'missing link '+j);
   assert(!bvh.intersectsGeometry(b.geometry,new Matrix4()),'rod crossing '+i+' / '+j);
   check.pairs++;
   if(j===i+1){
     assert(crosses(frames[i],frames[j],j)&&crosses(frames[j],frames[i],i),'unlinked '+i+' / '+j);
     check.threaded++
   }
 }
}
const {root}=build();
const checkPair=(a,b)=>['sabers','javelin','hammer'].includes(a.group)||['sabers','javelin','hammer'].includes(b.group);
for(let weapon of ['hammer','saber','javelin','dual']){
 for(let shield of ['none','arm','back']){
   if(weapon==='dual'&&shield==='arm')continue;
   const r=contacts(root,{...defaults(),gear:true,effects:'auto',weapon,shield},checkPair);
   console.log(weapon,shield,r.count,r.broad,r.total);
   assert.deepEqual(r.touch,[]);
   check.presets.push({weapon,shield,pairs:r.count,broad:r.broad,hits:r.total})
 }
}
mkdirSync('artifacts',{recursive:true});
writeFileSync('artifacts/effects.json',JSON.stringify(check,null,2)+'\n');
console.log('chain pairs',check.pairs,'threaded',check.threaded);
