// Neck centres and visible apertures. Measure against plastic only.
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {Ray,DoubleSide,Vector3} from 'three';
import {MeshBVH} from 'three-mesh-bvh';
import {build} from '../src/kit.js';
import {byKey} from '../src/inventory.js';
import {defaults} from '../src/rig.js';
import {upperCentre,lowerCentre,hgt,lift} from '../src/geometry/skull.js';
import {dowel,mountY} from '../src/geometry/face.js';
import {contacts} from '../scripts/contacts.js';
const {root}=build();
const belongs=p=>p.group==='head';
const r={steps:101,maxAxisDrift:0,pairs:0,broad:0,hits:[],pinRays:0,slotRays:0,webRays:0};
const at=(key,x,y,z)=>new Vector3(x,y,z).applyMatrix4(byKey[key].node.matrixWorld);
const plastic=new Map();
function solid(key,x,y,z,d){
 const root=byKey['head-'+key].node;
 if(!plastic.has(key))plastic.set(key,root.children.filter(p=>!p.userData.layer).map(p=>new MeshBVH(p.geometry)));
 const ray=new Ray(new Vector3(x,lift+y*hgt,z),new Vector3(0,0,-1));
 return plastic.get(key).some(b=>b.raycastFirst(ray,DoubleSide,0,d))
}
for(let t=0;t<=100;t++){
 const state={...defaults(),view:'full',gear:false,motions:{head:t}};
 const c=contacts(root,state,(a,b)=>belongs(a)||belongs(b));
 r.pairs+=c.count;r.broad+=c.broad;
 if(c.total)r.hits.push([t,c.touch]);
 for(let k of ['h15','h16']){
  r.maxAxisDrift=Math.max(r.maxAxisDrift,at('head-h14',0,upperCentre,0).distanceTo(at('head-'+k,0,upperCentre,0)))
 }
 r.maxAxisDrift=Math.max(r.maxAxisDrift,at('head-h14',0,lowerCentre,0).distanceTo(at('chest-pc3',0,154.583,-.5)));
 for(let s of [-1,1])for(let j=0;j<8;j++){
    const a=j*Math.PI/4,x=s*dowel+.713*Math.cos(a),y=mountY+.713*Math.sin(a);
    assert(!solid('h15',x,y,6.2,2.69),'Receiver is obstructed');
    assert(solid('a19',x,y,5.6,1.99),'Missing rear dowel');r.pinRays+=2;
 }
 for(let x of [-.91,-.62,-.32,0,.32,.62,.91]){
    const tilt=Math.abs(x)*.322;
    for(let y of [-3.799,-4.974]){
      assert(!solid('d17',x,y-tilt,13,4.2),'Mouth opening blocked');
      assert(solid('d17',x,y-tilt-.548,13,4.2),'Missing web at mouth');
      r.slotRays++;r.webRays++
    }
 }
}
mkdirSync('artifacts',{recursive:true});
writeFileSync('artifacts/head.json',JSON.stringify(r,null,2)+'\n');
console.log(JSON.stringify(r).slice(0,480));
assert(r.maxAxisDrift<1e-8);assert.equal(r.hits.length,0);
