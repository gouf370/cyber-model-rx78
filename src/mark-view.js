import {byKey} from './inventory.js';
import {orientation} from './view.js';
import {D,V} from './geometry/tools.js';
import {placements} from './geometry/marks.js';
export const findMark=key=>key?placements.find(m=>m.key===key):null;
export function poseForMark(meta){
 const p=byKey[meta.part];
 p.node.updateWorldMatrix(true,false);
 const m=p.node.matrixWorld;
 let n=V(...meta.normal).transformDirection(m),up=V(...meta.up).transformDirection(m);
 const center=V(...meta.center).applyMatrix4(m);
 let yaw=Math.atan2(n.x,n.z)/D,pitch=Math.asin(Math.min(1,Math.max(-1,n.y)))/D;
 if(Math.abs(n.y)>.999||meta.id==='く'){
   // Top-side marks are read from the edge of the wing, never mirrored.
   yaw=Math.atan2(-up.x*n.y,-up.z*n.y)/D;
   pitch=Math.sign(n.y)*84;
 }
 if(meta.part==='waist-e15'){yaw=35;pitch=4}
 if(meta.id==='M'||meta.id==='N')pitch=5;
 if(meta.id==='ア')pitch=-6;
 if(meta.id==='イ')pitch=6;
 if(meta.id==='ウ')pitch=5;
 if(meta.group==='sabers')yaw=n.z>0?0:180;
 return {center,yaw,pitch};
}
export function markCamera(meta,w,h,pad=[0,0,0,0],angles=null,macro=false){
 let {center,yaw,pitch}=poseForMark(meta);
 let [l,t,r,b]=pad;
 if(angles)[yaw,pitch]=angles;
 let span=Math.max(macro?4.4:11.4,meta.width*(macro?1.34:1.91));
 // Keep the mounting context around a small mark. Long markings can fill the width.
 if(!macro){
   if(meta.part.endsWith('-f13')&&meta.layer===3){
     span=21;
     // The two separate left-front transfers share one contextual frame.
     const p=byKey[meta.part],s=meta.group==='left-arm'?1:-1;
     center=V(1.48*s,1.32,meta.center[2]).applyMatrix4(p.node.matrixWorld);
   }
   if(meta.group==='head'&&meta.lens)span=meta.id==='ア'?24.2:12.5;
   if(['F','A','G','E'].includes(meta.id))span=Math.max(span,meta.id==='E'?23.7:32.5);
 }
 let height=Math.max(meta.height||2.25,span*(macro?.43:.47))*(macro?1.15:1.36);
 if(macro){
   // The origin at which a decal is applied is not necessarily its visual
   // centre (M/N have a tall anchor). Measure the actual clipped triangles,
   // including film, even while peeled. Reframing never depends on visibility.
   const basis=orientation(yaw,pitch),p=byKey[meta.part];
   const toView=basis.clone().multiply(p.node.matrixWorld);
   const point=V();
   let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
   for(const m of p.node.children){
     if(m.userData.placement!==meta.key)continue;
     const pos=m.geometry.attributes.position;
     for(let i=0;i<pos.count;i++){
       point.fromBufferAttribute(pos,i).applyMatrix4(toView);
       x0=Math.min(x0,point.x);x1=Math.max(x1,point.x);
       y0=Math.min(y0,point.y);y1=Math.max(y1,point.y);
     }
   }
   if(x0<x1&&y0<y1){
     center.applyMatrix4(basis);
     center.x=.5*(x0+x1);center.y=.5*(y0+y1);
     center.applyMatrix4(basis.invert());
     span=Math.max(span,(x1-x0)*1.18);height=Math.max(height,(y1-y0)*1.16);
   }
 }
 let scale=Math.max(.01,Math.min((w-l-r)/span,(h-b-t)/height));
 return {center,yaw,pitch,x:(l-r)/2,y:(t-b)/2,scale};
}

// Cache the front-facing reading angle only after the rig has been assembled.
// No device-specific scale is cached, so a deep link fits any viewport.
export function prepareMarkViews(place){
 const groups=new Set(placements.map(m=>m.group));
 for(const group of groups){
   place(group,placements.find(m=>m.group===group).key);
   for(const m of placements)if(m.group===group){
     let {yaw,pitch}=poseForMark(m);
     m.readingAngle=[yaw,pitch].map(v=>Math.round(v*10)/10);
   }
 }
}
export const openingMark='left-arm-f13-h';
