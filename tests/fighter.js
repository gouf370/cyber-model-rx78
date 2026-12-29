// The deployed fighter and the installed block share the same parts.
import {mkdirSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {Ray,DoubleSide,Vector3} from 'three';
import {MeshBVH} from 'three-mesh-bvh';
import {build} from '../src/kit.js';
import {byKey} from '../src/inventory.js';
import {defaults} from '../src/rig.js';
import {foldPins,wingPin,ductX,ductY,hatchPin,travel} from '../src/geometry/powerplant.js';
import {finPin} from '../src/geometry/tail.js';
import {seatPin} from '../src/geometry/cockpit.js';
import {contacts} from '../scripts/contacts.js';
const {root}=build();
const own=p=>p.group==='core';
const point=(key,v)=>new Vector3(...v).applyMatrix4(byKey[key].node.matrixWorld);
const r={steps:101,maxAxisError:0,axisTests:0,paths:[],wingDraw:[],pegChecks:[],seatOrientation:[]};
function axis(a,b,v,k){
 for(let n of [-.84,0,.84]){
   let pos=v.slice();pos[k]+=n;r.axisTests++;
   r.maxAxisError=Math.max(r.maxAxisError,point('core-'+a,pos).distanceTo(point('core-'+b,pos)))
 }
}
function at(key){return new Vector3(0,0,1).transformDirection(byKey[key].node.matrixWorld)}
function apertures(){
 const plastic=key=>byKey[key].node.children.filter(m=>!m.userData.layer).map(m=>new MeshBVH(m.geometry));
 // H41 has a round bearing at A10 and an open C-clip at D6. Send
 // rays through both bores, then across the lip and both seats.
 const link=plastic('core-h41');
 r.linkRays=0;
 for(let [i,p] of foldPins.entries()){
   const probe=(src,dir,limit,want)=>{
     const ray=new Ray(new Vector3(...src),new Vector3(...dir));
     assert.equal(link.some(m=>m.raycastFirst(ray,DoubleSide,0,limit)),want,'H41 bore '+i+' '+dir);
     r.linkRays++
   };
   for(let z of [-.342,0,.342])for(let x of [-.649,0,.649]){
      for(let sign of [-1,1])probe([x,p[1],p[2]+z],[0,sign,0],1.78,i===0||sign>0);
      probe([-1.384,p[1]+x*.65,p[2]+z],[1,0,0],2.768,false)
   }
 }
 const seats=plastic('waist-h34');
 for(let sign of [1,-1]){
   const nozzle=sign>0?'core-h39':'core-h38',shell=plastic(nozzle);
   let inserted=0,tests=0;
   for(let j=0;j<4;j++)for(let k=0;k<16;k++){
     const dx=j*.366*Math.cos(Math.PI*k/8),dy=j*.366*Math.sin(Math.PI*k/8);
     const start=[sign*ductX+dx,ductY+dy,-13.72];
     const end=point(nozzle,start).applyMatrix4(byKey['waist-h34'].node.matrixWorld.clone().invert());
     const channel=new Ray(new Vector3(...start),new Vector3(0,0,1));
     const peg=new Ray(end.clone().add(new Vector3(0,3,0)),new Vector3(0,-1,0));
     assert(!shell.some(m=>m.raycastFirst(channel,DoubleSide,0,2.116)),nozzle+' obstructed');
     assert(seats.some(m=>m.raycastFirst(peg,DoubleSide,0,1.301)),nozzle+' missing peg');
     if(!j)inserted=3-Math.min(...seats.map(m=>m.raycastFirst(peg,DoubleSide,0,3)?.distance??3));
     tests++
   }
   r.pegChecks.push({nozzle,tests,inserted});
 }
}
for(const [view,driver] of [['core','fold'],['core','missiles'],['core','canopy'],['core','blockDoor'],
  ['full','shutter'],['full','blockDoor']]){
 const row={view,driver,pairs:0,broad:0,hits:[]};
 for(let t=0;t<=100;t++){
   const state={...defaults(),view,gear:false,stand:true,motions:{fold:driver==='blockDoor'?100:0,[driver]:t}};
   const data=contacts(root,state,(a,b)=>own(a)||own(b));
   row.pairs+=data.count;row.broad+=data.broad;
   if(data.total)row.hits.push([t,data.touch.map(pair=>pair.slice(0,2))]);
   axis('d10','d11',seatPin,0);
   axis('b3','a8',finPin,0);
   axis('a10','h41',foldPins[0],0);
   axis('h41','d6',foldPins[1],0);
   for(let s of [-1,1]){
      axis(s<0?'a6':'a7',s<0?'a12':'a11',wingPin(s),2);
      axis(s<0?'d8':'d9',s<0?'d12':'d13',hatchPin(s),2)
   }
   if(view==='core'&&driver==='fold'&&(t===0||t===100)){
      r.wingDraw.push(point('core-a7',wingPin(1)).distanceTo(point('core-a10',wingPin(1))))
   }
   if(view==='core'&&driver==='fold'&&[0,30,100].includes(t))r.seatOrientation.push(at('core-d7').toArray());
   if(view==='full'&&driver==='shutter'&&t===0){
      apertures();
      assert(at('core-d7').dot(new Vector3(0,0,1))>.999999,'Pilot should face the front of the chest')
   }
 }
 r.paths.push(row);
 console.log(view,driver,row.pairs,row.hits.length,JSON.stringify(row.hits.slice(0,1)))
}
mkdirSync('artifacts',{recursive:true});
writeFileSync('artifacts/fighter.json',JSON.stringify(r,null,2)+'\n');
assert(r.maxAxisError<1e-8);
assert(Math.abs(r.wingDraw[1]-r.wingDraw[0]-travel)<1e-8);
for(let p of r.paths)assert.equal(p.hits.length,0,p.view+' '+p.driver+' intersects');
