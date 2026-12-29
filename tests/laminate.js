// p.23. Check the finished Float32 triangles, not just their drawn bounds.
// For each sample first find the OUTERMOST solid surface of its own part.
// On an adhesive label repeat on the clear film under the print. Using the
// actual depth buffer alone would miss an occluded stroke or a floating patch.
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {Vector3,Ray,DoubleSide} from 'three';
import {MeshBVH} from 'three-mesh-bvh';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {build} from '../src/kit.js';
import {byKey} from '../src/inventory.js';
import {placements} from '../src/geometry/marks.js';

build();
const tolerance=.00012;
const distances={film:.004,ink:.009,inkToFilm:.005};
const report={tolerance,distances,sites:0,labels:0,faces:0,film:0,ink:0,samples:0,probes:0,errors:0};
const rows=[],tree=list=>new MeshBVH(mergeGeometries(list.map(c=>c.geometry)));
const solids=new Map(),ray=new Ray(),q=new Vector3();
const a=new Vector3(),b=new Vector3(),c=new Vector3(),edge=new Vector3(),cross=new Vector3();
const weights=[[1/3,1/3,1/3],[.84,.08,.08],[.08,.84,.08],[.08,.08,.84]];
const rounded=x=>Number(x.toFixed(6));
for(const m of placements){
 if(m.layer===1)continue; // formed foil is checked in optics.js and foil-light.js
 const all=byKey[m.part].node.children;
 const label=all.filter(p=>p.userData.placement===m.key);
 const film=label.filter(p=>p.userData.color==='film');
 assert.equal(film.length,m.layer===2?1:0,m.key+' backing');
 const backing=film.length?tree(film):null;
 if(backing)report.labels++;
 if(!solids.has(m.part))solids.set(m.part,tree(all.filter(p=>!p.userData.layer)));
 const carrier=solids.get(m.part);
 const dir=new Vector3(...m.normal).normalize();
 ray.direction.copy(dir).negate();
 const row={key:m.key,film:0,ink:0,range:{},errors:0};
 function probe(bvh,tag,triangle){
   const start=6;
   ray.origin.copy(q).addScaledVector(dir,start);
   const hit=bvh.raycastFirst(ray,DoubleSide,0,start+5);
   const dz=hit?hit.distance-start:null;
   report.probes++;
   if(hit){
     const limits=row.range[tag]??=[Infinity,-Infinity];
     limits[0]=Math.min(limits[0],dz);
     limits[1]=Math.max(limits[1],dz);
   }
   if(!hit||Math.abs(dz-distances[tag])>tolerance){
     row.errors++;
     row.first??={tag,triangle,dz,at:q.toArray()};
     report.errors++;
   }
 }
 for(const mesh of label){
   const kind=mesh.userData.color==='film'?'film':'ink';
   const pos=mesh.geometry.attributes.position;
   assert.equal(mesh.userData.layer,m.layer,m.key);
   assert.equal(mesh.geometry.index,null);
   for(let j=0;j<pos.count;j+=3){
     a.fromBufferAttribute(pos,j);b.fromBufferAttribute(pos,j+1);c.fromBufferAttribute(pos,j+2);
     cross.subVectors(b,a).cross(edge.subVectors(c,a));
     assert.ok(cross.dot(dir)>0,m.key+' reversed or collapsed triangle '+j/3);
     row[kind]++;report[kind]++;report.faces++;
     for(const [u,v,w] of weights){
       q.copy(a).multiplyScalar(u).addScaledVector(b,v).addScaledVector(c,w);
       probe(carrier,kind,j/3);
       if(backing&&kind==='ink')probe(backing,'inkToFilm',j/3);
       report.samples++;
     }
   }
 }
 assert.ok(row.ink>0&&(!backing||row.film>0),m.key);
 assert.equal(row.ink,m.faceCount,m.key+' print count');
 for(const [key,range] of Object.entries(row.range))row.range[key]=range.map(rounded);
 if(row.errors)console.error(row);
 report.sites++;rows.push(row);
}
mkdirSync('artifacts',{recursive:true});
writeFileSync('artifacts/laminate.json',JSON.stringify({...report,rows},null,1)+'\n');
console.log(report);
assert.equal(report.sites,89);
assert.equal(report.errors,0);
