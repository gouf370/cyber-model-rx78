// P.10, 4(1–3). The white cap belongs to the middle link. The two
// working axes are forward of its centre. The pin at the base of each U
// stays on the middle link while its two rods pass through a rear guide.
import {sub,box,shape,side,cyl,tube,oval,sides,vec,hinge,motion,D} from './tools.js';
import {armChain,elbowPins,which} from './joints.js';
import {turn,span} from './panels.js';
import {pocket} from './pocket.js';
export const rodPins=[[0,-19.031,-3.11],[0,-29.136,-3.11]];
export const eyes=[[0,-16.781,-3.11],[0,-31.673,-3.11]];
export const caps=[0,-23.841,-.433],rodX=3.155;
export const stems=[12.994,13.382];
export const arc=(x,y,r)=>oval(2*r,2*r,2,32).map(([u,v])=>[x+u,y+v]);
export function rodTrack(s,i){
 const joint=armChain(s)[1-i],origin=rodPins[i],d=i?-1:1;
 return {...motion(which(s)+'Elbow',origin,'x',0),solver:['elbow',s,i],track:t=>{
   const deg=((joint.base||0)+joint.angle*t)*(i?1:-1);
   const {y,z}=vec(eyes[i]).applyMatrix4(hinge(elbowPins[i],'x',deg)).sub(vec(origin));
   return Math.atan2(z*d,y*d)/D
 }}
}
function slider(p,i){
 const [,y,z]=rodPins[i],d=i?-1:1,N=stems[i];
 // Curved transverse bottom of the U and retaining collars.
 cyl(p,'gun',0,y,z,.664,7.494,'x',.665,32);
 for(const f of sides){
   const x=rodX*f;
   cyl(p,'graphite',x,y,z,1.043,1.361,'x',1.034,36);
   cyl(p,'alloy',3.848*f,y,z,.789,.113,[f,0,0],.723,32);
   cyl(p,'iron',3.899*f,y,z,.428,.052,'x',.429,28);
   box(p,'graphite',x,y+d*1.006,z,1.304,1.755,1.475,.206);
   box(p,'steel',x,y+d*(N+.8)*.5,z,1.056,N-.913,1.009,.165);
   const tip=i?1.993:2.123;
   box(p,'graphite',x,y+d*(N-tip*.5),z,1.317,tip,1.358,.172);
   box(p,'gun',x,y+(i?-1:1)*2.619,z,1.351,1.628,1.278,.125);
 }
}
function boss(p,f){
 const [,y,z]=caps;
 const pt=[3.309*f,y,z];
 tube(p,'gun',3.643*f,y,z,3.74,2.336,.417,'x',48);
 turn(p,'iron',pt,[f,0,0],[[3.66,.18],[3.664,.493],[3.575,.606],[2.727,.606],[2.58,.548],[0,.548]],48);
 // Opposed lugs visible with E7 off.
 const k=sub(p,[4.136*f,y,z],[0,90*f,-41*f]);
 tube(k,'graphite',0,0,-.017,2.301,1.949,.589,'z',44);
 for(let d of sides){
   const lip=span(16).map(t=>{
     const a=.246+t*(Math.PI-.492);
     return [1.986*Math.cos(a),d*1.986*Math.sin(a)]
   });
   shape(k,'graphite',[...lip,[-1.27,.52*d],[-.928,.183*d],[.934,.183*d],[1.205,.52*d]],0,.599,.053)
 }
}
function cover(p,f){
 const [,y,z]=caps,origin=[4.026*f,y,z];
 // Turned skirt, shallow inset and rounded edge of the recessed face.
 turn(p,'white',origin,[f,0,0],[
    [2.472,.631],[2.487,.081],[2.546,.008],[3.101,.008],[3.219,.083],[3.27,.193],
    [3.266,2.722],[3.247,2.931],[3.166,3.089],[3.03,3.195],[2.878,3.244],
    [2.204,3.248],[2.099,3.204],[2.009,3.094],[1.977,2.996],[1.976,2.767],
    [1.921,2.719],[0,2.719]],64);
 cyl(p,'ceramic',4.831*f,y,z,2.496,.342,'x',2.511,44);
 const surface=sub(p,[6.807*f,y,z],[0,f*90,-42*f]);
 for(let d of sides){
   const rim=span(27).map(t=>{
     const a=.051+t*(Math.PI-.102);
     return [1.904*Math.cos(a),d*1.904*Math.sin(a)];
   });
   shape(surface,'white',rim,0,.184,.023);
 }
}
function link(p,f){
 const [a,b]=elbowPins,[top,btm]=rodPins;
 const sideWall=[[-3.917,-20.52],[-3.917,-27.673],[-1.759,-27.687],[-1.254,-28.844],[1.314,-28.852],
    [3.412,-29.879],[4.607,-29.126],[4.811,-28.657],[4.808,-25.452],[4.277,-25.208],[4.277,-22.875],
    [4.817,-22.599],[4.818,-19.375],[4.177,-18.531],[1.705,-19.271],[-1.184,-19.293],[-1.939,-20.517]];
 const holes=[a,b].map(([,y,z])=>arc(z,y,.797));
 side(p,'graphite',sideWall,f*2.883,1.476,.081,holes);
 for(const [,y,z] of [a,b]){
   // One axle moulded into each side. They stop short of the mid-plane.
   cyl(p,'iron',f*1.874,y,z,.704,3.676,'x',.705,32);
   tube(p,'iron',f*3.504,y,z,1.053,.743,.355,'x',32);
   cyl(p,'alloy',f*3.652,y,z,.699,.094,'x',.697,28);
   box(p,'graphite',2.643*f,y,5.069,1.119,2.351,1.357,.211);
 }
 for(const [,y,z] of [top,btm]){
   const n=y>caps[1]?1:-1;
   tube(p,'graphite',f*1.746,y,z,1.294,.746,1.212,'x',32);
   box(p,'gun',f*1.749,y-1.857*n,z-.224,1.156,1.622,1.502,.163);
   box(p,'iron',f*2.184,y-2.099*n,z,1.977,1.093,1.365,.129);
 }
 const front=sub(p,[1.881*f,-24.084,5.227]);
 box(front,'graphite',0,0,0,2.241,3.861,1.314,.16);
 box(front,'iron',-.631*f,0,.642,2.31,3.162,.695,.182);
 for(let n of sides)box(front,'gun',-.741*f,n*.782,1.005,2.067,1.306,.156,.084);
 box(p,'iron',f*1.12,-23.945,-2.77,2.113,4.831,2.698,.211);
 for(const h of [-21.486,-26.731])box(p,'iron',f*3.585,h,-2.72,.121,.216,1.711,.052);
 boss(p,f)
}
export function elbow(s,M){
 const r=s<0;
 for(let f of sides){
   const outer=f===s;
   let p=M(r?(outer?'I2':'I3'):(outer?'I1':'I4'),[f*9,1,-5],{joint:'两轴分别穿入 I36 和 I32，后侧套合滑杆横销'});
   link(p,f);
   p=M('E7',[f*16,0,-2],{joint:'卡入肘部中央凸台，外面带圆形浅凹和斜槽'});
   cover(p,f);
 }
 const p=M('E8',[0,0,-13],{joint:'包住肘部后侧，两端让开滑杆横销'});
 side(p,'white',[[-6.324,-20.963],[-7.234,-23.478],[-7.251,-24.414],[-6.383,-27.217],[-4.848,-27.227],
   [-4.361,-26.749],[-4.36,-21.398],[-4.827,-20.909]],0,6.546,.198);
 for(let i=0;i<2;i++){
   const motion=[rodTrack(s,i),...armChain(s,1)];
   const q=M(i?'I34':'I35',[0,i?-3:3,i?-8:8],{motion,joint:i?'横销装在下端，双杆穿过前臂导槽':'横销装在上端，双杆穿过上臂导槽'});
   slider(q,i)
 }
}
