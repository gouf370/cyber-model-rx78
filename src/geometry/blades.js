// P.19 and 21. Opaque D3 is reused. A long rose-coloured one-piece
// injection and colourless C-runner parts are two distinct plastics.
import {factory,sub,rings,sides,V,D,oval} from './tools.js';
import {turn,span} from './panels.js';
import {pocket} from './pocket.js';
import {hilt} from './hilt.js';

export const shaftY=159.462, orb=5.784,socketPitch=45;
export function sabers(){
 const P=factory('sabers');
 for(const s of sides){
   const p=P('D3',[s*9,-17,0],{side:s>0?'左':'右',joint:'端部窄孔套在背包剑座上，拔出后可接 SB1-1 或 D23'});
   hilt(p);
   const q=P('SB1-1',[s*16,19,1],{side:s>0?'左':'右',effect:true,joint:'透明粉红刃，根部圆销插入 D3。远端细长，末端有很小的圆角'});
   // Stem, convex neck, gently tapering body, one rounded terminal.
   // No separate internal objects. Colour depth is a material property.
   turn(q,'beam',[0,0,0],[0,1,0],[[0,22.528],[.768,22.528],[.92,22.744],[.964,25.91],
     [.973,26.201],[1.183,26.34],[1.723,26.839],[2.022,27.392],[2.198,27.923],[2.313,28.647],
     [2.348,29.722],[2.312,31.044],[2.237,32.111],[2.02,34.394],[1.903,36.441],
     [1.702,43.751],[1.558,54.568],[1.327,80.964],[1.049,113.624],[.698,157.862],
     [.694,158.522],[.629,158.809],[.436,159.051],[.247,159.151],[0,159.181]],40)
 }
}
export const pole=(k=3)=>{
 const theta=k===3?0:socketPitch*D,phi=(k*120+18.4)*D;
 return V(Math.sin(theta)*Math.sin(phi),Math.cos(theta),Math.sin(theta)*Math.cos(phi))
};
function shaft(p){
 const go=(c,list)=>turn(p,c,[0,0,0],[0,1,0],list,44);
 // m111_42. Five evenly spaced mould grooves, not raised rings.
 let wall=[[0,22.565],[.762,22.565],[.946,22.781],[.946,26.218],[1.46,26.226],[1.639,26.312],
     [1.727,26.489]];
 for(let i=1;i<6;i++){
   const y=26.226+i*22.178;
   go('white',[...wall,[1.754,y-.137],[1.731,y-.088],[1.684,y-.066]]);
   go('off',[[1.684,y-.066],[1.662,y-.041],[1.662,y+.044],[1.684,y+.07]]);
   wall=[[1.684,y+.07],[1.733,y+.096],[1.754,y+.126]]
 }
 go('white',[...wall,[1.743,152.826],[1.81,152.912],[1.764,153.268],[1.718,153.558],
       [1.655,153.839],[1.655,158.913],[1.514,159.054],[0,159.054]])
}
function sphere(P){
 const center=[0,shaftY,0];
 const sphereBand=(a,b,n)=>span(n).map(k=>a+(b-a)*k).map(t=>[
    orb*Math.cos(t*D),orb*Math.sin(t*D)
 ]);
 let p=P('C7',[0,-8,-5],{effect:true,joint:'透明球靠长柄一侧。中央通孔朝向 D23，端面的小台阶对准前半球'});
 // The equatorial seam is transverse to the shaft, visible even where
 // unlined. Keep material in the central sleeve, leave the annulus open.
 turn(p,'crystal',center,[0,-1,0],[[4.914,.061],[5.562,.061],[5.742,.11],...sphereBand(1.89,70.73,24),
     [1.826,5.452],[1.762,5.376],[1.762,.185],[1.831,.071],[2.495,.071],[2.543,.179],[2.543,3.886],
     ...span(16).map(t=>[4.933*Math.cos((51-49.9*t)*D),4.933*Math.sin((51-49.9*t)*D)]),[4.914,.061]],60);
 p=P('C6',[0,8,5],{effect:true,joint:'透明球带孔一侧。顶孔接 C9，其余三个孔按等角间距接 C8'});
 const face=turn(p,'crystal',center,[0,1,0],[[0,.072],[5.583,.072],[5.74,.122],...sphereBand(1.925,87.45,36),[0,orb]],72);
 turn(p,'crystal',center,[0,1,0],[[4.64,-.67],[4.777,-.67],[4.856,-.582],[4.856,.112],[4.633,.112],[4.64,-.67]],48);
 for(let k=0;k<4;k++){
   let big=k===3,normal=pole(k),q=V(...center).addScaledVector(normal,orb);
   const dia=big?2.536:1.936;
   pocket(face,q.toArray(),[big?-90:-45,k*120+18.4,0,'YXZ'],dia,dia,big?3.94:2.448,{
     profile:oval(dia,dia,2,36),reach:.504,wall:'crystal',floor:'crystal',softWall:true,
     stations:[[.951,.951,.036],[.945,.945,.938],[.895,.895,1]]})
 }
}
export const facetDims=big=>big
 ? {radius:2.545,stem:1.013,root:2.164,waist:12.76,length:31.395,tip:.732}
 : {radius:1.963,stem:.794,root:3.602,waist:10.392,length:17.619,tip:.64};
function spike(p,k){
 const big=k===3,az=k*120+18.4,q=sub(p,[0,shaftY,0],[big?0:45,az,0],'YXZ');
 const {radius,stem,root,waist,length,tip}=facetDims(big);
 turn(q,'crystal',[0,0,0],[0,1,0],[[0,root],[stem-.11,root],[stem,root+.11],[stem,5.934],[0,5.934]],28);
 // The runner diagram specifies a diamond, with narrow flats truncated
 // at the point. Each side face is a plane. No normals across the four edges.
 const facets=sub(q,[0,0,0],[0,big?25.98:7.34,0]);
 const row=(y,r,b=.063)=>{
   const x=r*b,z=r-x;
   return [[z,x],[x,z],[-x,z],[-z,x],[-z,-x],[-x,-z],[x,-z],[z,-x]].map(([x,z])=>[x,y,z])
 };
 rings(facets,'facet',[
   row(5.86,radius*.578),row(6.059,radius*.621),row(waist-.083,radius),
   row(waist+.12,radius),row(length-.187,tip),row(length-.053,tip*.956),row(length,tip*.837)
 ],11)
}
export function spear(){
 const P=factory('javelin');
 shaft(P('D23',[0,-22,0],{joint:'长柄凹槽等距，短销接一支 D3，长销插入 C7'}));
 sphere(P);
 for(const k of [3,0,1,2]){
   const p=P(k===3?'C9':'C8',pole(k).multiplyScalar(k===3?23:15).toArray(),
      {effect:true,joint:k===3?'主刃菱形截面沿长轴，底销对准 C6 顶孔':'保留短刃的定位销。菱形截面外侧有四道极窄倒角'});
   spike(p,k)
 }
}
