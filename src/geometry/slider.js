// Manual p.8, 2(1–2). The double-ended links can be seen before the
// cover goes on in Robot Watch, BODY UNIT. The inferred lateral travel and
// in-plane bearings reproduce one path through that 3-axis shoulder.
import {box,side,shape,flat,sub,cyl,tube,shell,sides,motion,oval,D} from './tools.js';
import {abduction,armHome,shoulderAxis,crossPin,which,shoulderDraw,coverDraw,shoulderShifts,pitchClearance,coverDriver,travelOf} from './joints.js';
const circle=(x,y,r,n=32)=>oval(r*2,r*2,2,n).map(([a,b])=>[a+x,b+y]);
export const support=s=>[s*4.816,153.047,-6.71];
export const clevis=s=>[s*13.153,153.047,1.13];
const bearing=(s,d=0)=>Math.atan2(clevis(s)[0]+s*d-support(s)[0],clevis(s)[2]-support(s)[2])/D;
export const slideTrack=s=>{
 const cover=coverDriver(s);
 return (t,v)=>bearing(s,t*shoulderDraw+travelOf(cover,v)*coverDraw)-bearing(s)
};
const direction=(s,pivot)=>({
 ...motion(which(s)+'Arm',pivot,'y',bearing(s,shoulderDraw)-bearing(s)),
 ...pitchClearance(s),solver:['slide',s],track:slideTrack(s)
});
export function bridge(p){
 const bore=sides.map(s=>circle(s*4.816,-6.71,.923));
 const deck=[[-10.072,-8.752],[10.072,-8.752],[10.072,-1.659],[8.477,3.904],[5.674,6.066],
   [-5.674,6.066],[-8.477,3.904],[-10.072,-1.659]];
 flat(p,'graphite',deck,150.273,2.213,.156,bore);
 box(p,'iron',0,146.753,-8.257,21.877,9.847,1.507,.281);
 tube(p,'graphite',0,151.81,-.51,4.545,3.804,1.432,'y',48);
 for(let s of sides){
   // Raised rails with a long side opening for the T-shaped H30 slide.
   tube(p,'iron',s*4.816,151.281,-6.71,1.431,.779,.653,'y',36);
   tube(p,'graphite',s*7.569,151.361,2.86,1.549,.81,2.472);
   for(let f of sides){
     const y=148.228+1.053*f;
     box(p,'graphite',s*12.909,y,-3.17,8.342,.747,1.615,.099);
     box(p,'iron',s*16.552,y,-3.17,.718,.803,1.633,.096);
   }
   box(p,'carbon',s*12.879,148.227,-4.094,8.359,2.361,.667,.166);
   box(p,'graphite',s*6.283,147.157,1.419,3.769,4.92,5.78,.347);
 }
}
export function slider(P,s){
 const slide=shoulderShifts(s),meta={side:s>0?'左':'右',motion:slide};
 const [x,y,z]=clevis(s),[a,b,c]=support(s),[u,v]=crossPin(s);
 let p=P('H30',[s*6,5,-8],{...meta,joint:'下舌滑入 H9，立柱穿过 H29 与 H13 的环孔'});
 box(p,'graphite',x-s*1.232,148.217,-2.183,5.655,1.205,2.917,.097);
 box(p,'iron',x,148.326,.525,3.261,1.469,4.554,.223);
 cyl(p,'iron',x,148.818,z,1.843,1.309,'y',1.82,36);
 cyl(p,'graphite',x,151.729,z,1.024,5.107,'y',1.017,40);
 cyl(p,'steel',x,154.265,z,1.04,.205,'y',.952,40);
 p=P('H29',[s*18,-3,1],{...meta,joint:'环孔套在 H30 下层，横销穿入 H24 或 H25 的侧孔'});
 tube(p,'iron',x,v,z,1.936,1.119,2.101,'y',40);
 for(let f of sides)tube(p,'graphite',x,v+.683*f,z,1.967,1.356,.417,'y',40);
 const l=sub(p,[x,v,z]);
 box(l,'graphite',s*1.896,0,-2.692,5.873,1.953,1.238,.197);
 box(l,'graphite',0,0,-1.948,2.249,1.918,1.468,.184);
 cyl(p,'carbon',u,v,-1.392,1.341,1.121,'z',1.418,32);
 cyl(p,'iron',u,v,1.073,.917,4.358,'z',.914,32);
 cyl(p,'steel',u,v,3.176,.922,.275,'z',.812,32);
 // Aim both ends of the cylinder at each other as the carrier moves.
 const moving={...meta,motion:[direction(s,clevis(s)),...slide]};
 p=P('H13',[s*14,4,3],{...moving,joint:'环孔套在 H30 上层，短销插入缸耳'});
 tube(p,'graphite',x,y,z,1.919,1.137,2.216,'y',40);
 tube(p,'iron',x,y+.951,z,1.951,1.317,.357,'y',40);
 let end=sub(p,[x,y,z],[0,bearing(s),0]);
 box(end,'iron',0,0,-2.301,1.413,1.247,1.688,.185);
 cyl(end,'graphite',0,0,-2.974,.811,1.301,'y',.814,32);
 cyl(end,'steel',0,0,-2.974,.504,2.378,'y',.507,28);
 p=P(s>0?'H23':'H22',[s*8,9,6],{...moving,joint:'两耳夹住 H13，缸壁开纵槽露出活塞杆'});
 end=sub(p,[x,y,z],[0,bearing(s),0]);
 for(let f of sides){
   tube(end,'iron',0,f*.973,-2.974,.884,.557,.568,'y',32);
   box(end,'graphite',0,f*1.061,-4.106,1.357,.491,1.066,.072);
 }
 const sleeve=sub(end,[0,0,0],[90,0,0]);
 tube(sleeve,'graphite',0,-4.337,0,1.306,.869,.766,'y',40);
 for(let angle of [-78,102])shell(sleeve,'gun',[[-9.473,2.623,2.623],[-4.569,2.623,2.623]],angle,angle+156,.406,20,43);
 tube(sleeve,'iron',0,-9.642,0,1.344,.858,.784,'y',40);
 tube(sleeve,'alloy',0,-10.004,0,1.302,.828,.153,'y',40);
 p=P(s>0?'H27':'H28',[s*16,10,7],{...meta,motion:[direction(s,support(s))],joint:'立销入 H9，长杆沿同侧缸体内壁伸缩'});
 const plunger=sub(p,[a,b,c],[0,bearing(s),0]);
 cyl(plunger,'graphite',0,-1.66,0,.686,3.531,'y',.713,32);
 cyl(plunger,'iron',0,0,0,1.036,2.131,'y',1.066,32);
 cyl(plunger,'steel',0,1.073,0,.87,.161,'y',.81,32);
 cyl(plunger,'nickel',0,0,4.062,.682,6.716,'z',.695,32);
 cyl(plunger,'alloy',0,0,7.159,.745,.548,'z',.743,32);
 p=P(s>0?'H24':'H25',[s*26,0,0],{...meta,rest:armHome(s),motion:abduction(s),joint:'侧孔接 H29 横销，长轴插入肩部 PC1'});
 const [h,k]=shoulderAxis(s);
 const cheek=[[-1.897,-.985],[-1.181,-2.02],[1.604,-2.02],[2.115,-1.47],[2.115,1.273],[1.598,1.869],
   [-1.163,1.869],[-1.897,.939]].map(([x,y])=>[s*x+h,y+k]);
 shape(p,'graphite',cheek,.011,3.626,.087,[circle(h,k,1.193)]);
 for(let f of sides)tube(p,'iron',h,k,f*1.772,1.567,1.046,.162,'z',40);
 cyl(p,'iron',s*-3.613,0,0,1.391,6.773,'x',1.383,32);
 cyl(p,'graphite',s*-1.187,0,0,1.513,.973,'x',1.512,32);
 cyl(p,'steel',s*-.145,0,0,1.361,.365,[s,0,0],1.217,32);
}
