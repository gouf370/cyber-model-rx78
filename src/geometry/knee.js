// Manual 8–9 (1–3), Robot Watch pt16,18, Dalong m111_16[2–5].
// Two cross pins, an upper sliding follower, and a lower folding link.
// All stations are in mm relative to the E4 circular cover, not a pivot.
import {shape,sub,box,side,cyl,tube,sides,motion,oval,D} from './tools.js';
import {pocket} from './pocket.js';
import {turn,panel,crease} from './panels.js';
import {which,kneePins,kneeAngles,legChain} from './joints.js';

export const upperSeat=[0,7.576,4.221],guide=[0,13.678,4.954];
export const lowerSeat=[0,-7.68,4.04],lowerGuide=[0,-12.667,-2.718];
export const strutA=12.385,strutB=7.829;
const rot=([x,y,z],p,a)=>{
 const u=y-p[1],v=z-p[2],c=Math.cos(a*D),s=Math.sin(a*D);
 return [x,p[1]+c*u-s*v,p[2]+s*u+c*v]
};
const pitch=(a,b)=>Math.atan2(b[2]-a[2],b[1]-a[1])/D;
const diff=(a,b)=>(a-b+540)%360-180;
export function linkage(t){
 const angle=kneeAngles[1]*t;
 const [,y,z]=lowerSeat,b=rot(lowerGuide,kneePins[1],angle);
 const dy=b[1]-y,dz=b[2]-z,d=Math.hypot(dy,dz);
 // Two circles meet on either side of the line between the end pins.
 // Take the solution on the shin side. Switching roots folds it backwards.
 const along=(strutA*strutA-strutB*strutB+d*d)/(2*d);
 const h=Math.sqrt(strutA*strutA-along*along);
 const C=[0,y+(along*dy+h*dz)/d,z+(along*dz-h*dy)/d];
 const G=rot(guide,kneePins[0],-kneeAngles[0]*t);
 return {C,top:pitch(upperSeat,G),outer:pitch(lowerSeat,C),bar:pitch(b,C)-angle}
}
const init=linkage(0);
export const kneeTrack=k=>t=>diff(linkage(t)[k],init[k]);
export const centrePin=init.C;
const bore=(z,y,r,n=32)=>oval(2*r,2*r,2,n).map(([u,v])=>[u+z,v+y]);
function links(s,M,L){
 const path=(q,k)=>({ ...motion(which(s)+'Knee',q,'x',0),solver:['knee',k],track:kneeTrack(k)});
 const mid=(k,q)=>[path(q,k),...legChain(s,1)];
 let p=M('J9',[0,1,10],{joint:'下端短销夹在膝框内，双活塞沿 J5 正面导道伸缩',motion:mid('top',upperSeat)});
 let q=sub(p,upperSeat,[init.top,0,0]);
 cyl(q,'iron',0,0,0,.841,8.949,'x',.847,36);
 cyl(q,'graphite',0,0,0,1.298,5.056,'x',1.299,36);
 for(const n of sides){
   // J9's relief is flat at the back. Keep its two narrow half-round rods.
   for(const [y,r,h,c] of [[5.074,.756,9.193,'alloy'],[13.847,1.168,9.252,'graphite']]){
     const g=cyl(q,c,1.382*n,y,0,r,h,'y',r,28);
     const {position:a,normal:b}=g.geometry.attributes;
     for(let i=0;i<a.count;i++)if(a.getZ(i)<-.28*r){
       a.setZ(i,-.28*r);if(Math.abs(b.getY(i))<.1)b.setXYZ(i,0,0,-1);
     }
   }
   box(q,'iron',1.382*n,10.072,.168,2.195,.671,1.068,.141)
 }
 box(q,'graphite',0,17.473,.131,4.926,1.876,.913,.235);
 p=M('J12',[0,-3,13],{joint:'上销嵌入两侧膝框，下销穿过 J11 的叉口。屈膝时从折叠位向外张开',motion:mid('outer',lowerSeat)});
 q=sub(p,lowerSeat,[init.outer,0,0]);
 cyl(q,'iron',0,0,0,.832,8.91,'x',.827,32);
 cyl(q,'gun',0,0,0,1.284,4.474,'x',1.276,32);
 cyl(q,'iron',0,strutA,0,.712,5.447,'x',.707,32);
 for(let n of sides){
   let x=n*1.911;
   cyl(q,'graphite',x,0,0,1.485,1.448,'x',1.486,32);
   cyl(q,'graphite',x,strutA,0,1.716,1.438,'x',1.724,32);
   side(q,'graphite',[[-1.285,-.015],[-1.024,1.104],[-1.031,8.438],[-1.459,9.067],[-1.497,strutA],
     [1.551,strutA],[1.551,9.264],[1.087,8.544],[1.087,.526]],x,1.392,.116);
   box(q,'alloy',x+n*.653,5.96,0,.226,5.829,.474,.068)
 }
 p=L('J11',[-s*8,1,2],{motion:[path(lowerGuide,'bar'),...legChain(s,2)],joint:'两端开口分别扣在 J10 与 J12 横销上。中间两个小窗随板转动'});
 q=sub(p,lowerGuide,[init.bar,0,0]);
 const d=strutB;
 // C-shaped snap ends and a diagonal cross piece. Do not span the openings.
 const poly=[[.635,1.326],[.982,.691],[.911,-.233],[.663,-1.583],[1.116,-1.583],[1.562,-.962],
    [1.562,1.344],[1.301,1.816],[1.301,d-1.736],[1.561,d-1.161],[1.561,d+.909],
    [1.128,d+1.406],[.599,d+1.406],[.964,d+.235],[.88,d-.481],[.581,d-.779],[-.581,d-.779],
    [-.88,d-.481],[-.964,d+.235],[-.599,d+1.406],[-1.128,d+1.406],[-1.561,d+.909],
    [-1.561,d-1.161],[-1.301,d-1.736],[-1.301,1.816],[-1.562,1.344],[-1.562,-.962],
    [-1.116,-1.583],[-.663,-1.583],[-.911,-.233],[-.982,.691],[-.635,1.326]];
 side(q,'alloy',poly,0,1.861,.062,[[[-.754,2.058],[.731,2.058],[.731,3.399],[-.754,4.837]],[[-.754,5.665],[.731,4.172],[.731,6.09],[-.754,6.09]]])
}
// 8<2–3> and 9<2–3>: the two notches on each boss and the outer slit
// share an index line. J13–16 and E4 are separate solids. See m111_154,
// pt18, gunmod88's loose knee halves and the J runner. The backs of E4
// are not dimensioned in the instructions. Key depth and taper are estimates.
const keyAngle=n=>[0,n*90,n*46];
function spindle(p,n){
 const origin=[0,0,0],axis=[n,0,0];
 turn(p,'gun',origin,axis,[[0,4.381],[4.263,4.381],[4.385,4.52],[4.374,4.673],
   [4.321,4.815],[4.211,4.912],[3.398,4.912],[3.264,4.858],[2.996,4.857],
   [2.932,4.922],[2.868,5.094],[2.826,7.396],[2.803,7.442],[0,7.442]],56);
 // Leave the keyways open at the rim. Cutting two closed depressions
 // in a disk would leave a bridge in the path of the tenons.
 const q=sub(p,origin,keyAngle(n));
 const radius=2.765,angle=Math.asin(.611/radius);
 const arc=Array.from({length:29},(_,i)=>{
   const a=angle+(Math.PI-2*angle)*i/28;
   return [radius*Math.cos(a),radius*Math.sin(a)]
 });
 const cheek=[[1.313,.096],[1.399,.162],[1.421,.489],[1.553,.611],...arc,
   [-1.553,.611],[-1.421,.489],[-1.399,.162],[-1.313,.096]];
 for(let f of sides)shape(q,'gun',cheek.map(a=>a.map(x=>x*f)),7.83,.865,.047);
 box(q,'iron',0,0,8.001,2.818,.284,.22,.028)
}
function covers(M,n){
 const p=M('E4',[n*20,0,0],{joint:'白色圆盖从外侧套上膝框凸轴。盖背两键对准斜槽，斜线方向见说明书第 15、16 页'});
 turn(p,'white',[0,0,0],[n,0,0],[[3.178,5.042],[3.874,5.042],[4.198,5.22],[4.342,5.584],
    [4.296,7.773],[4.18,8.755],[4.019,9.362],[3.786,9.571],[3.543,9.728],[3.139,9.733],
    [3.015,9.682],[2.963,9.531],[2.962,8.973],[2.805,8.763],[0,8.763],[0,8.554],
    [2.842,8.554],[2.984,8.395],[3.042,5.178],[3.178,5.042]],56);
 const q=sub(p,[0,0,0],keyAngle(n));
 for(const f of sides)shape(q,'off',[[1.606,-.339],[1.694,-.408],[3.133,-.464],
   [3.133,.464],[1.694,.408],[1.606,.339]].map(a=>a.map(x=>x*f)),8.145,1.045,.037);
 cyl(p,'seam',n*8.853,0,0,2.947,.441,'x',2.944,56);
 const lid=turn(p,'white',[0,0,0],[n,0,0],[[0,8.801],[2.856,8.801],
   [2.832,9.371],[2.8,9.452],[2.714,9.4985],[0,9.4985]],56);
 pocket(lid,[9.4985*n,0,0],keyAngle(n),5.289,.797,.37,
        {floor:'ceramic',wall:'whiteEdge',reach:.235,radius:.096,stations:[[.986,.861,.154],[.977,.823,1]]});
 // Two short lower lands at either end of the central slotted panel.
 box(q,'white',0,0,9.167,2.711,.688,.196,.046);
}
// Each journal has a recessed middle band. The rear opening is only
// as wide as the corresponding fork. X positions are local to the knee.
export function journal(p,[,y,z],radius){
 const q=radius;
 turn(p,'graphite',[0,y,z],[1,0,0],[[1.398,-2.486],[q-.148,-2.486],
   [q-.041,-2.442],[q,-2.353],[q,-.741],[q-.119,-.622],[2.383,-.622],
   [2.383,.622],[q-.119,.622],[q,.741],[q,2.353],[q-.041,2.442],
   [q-.148,2.486],[1.398,2.486],[1.398,-2.486]],40);
 tube(p,'iron',0,y,z,2.479,2.311,1.052,'x',40);
}
// The rear plate spans the opening only between the two rolling
// knuckles. At the ends, leave both tracks open to the folding members.
function crosspiece(p,n,outer){
 const rail=[[-9.535,1.398],[-9.43,3.289],[-9.233,5.166],[-8.498,6.906],
   [-7.934,8.305],[-6.977,8.036],[-7.534,5.917],[-7.855,4.101],
   [-7.802,-4.071],[-7.49,-5.989],[-7.193,-8.483],[-7.972,-8.875],
   [-9.026,-5.521],[-9.298,-3.164],[-9.439,-1.27]];
 side(p,'graphite',rail,n*3.319,1.356,.086);
 const x=3.22*n,mid=outer?n*1.034:n*2.983;
 if(outer){
   tube(p,'graphite',mid,0,-6.293,1.027,.683,5.185,'x',32);
   tube(p,'gun',n*1.07,1.127,-1.38,1.098,.673,5.146,'x',32);
   tube(p,'gun',n*1.07,-1.127,-1.38,1.098,.673,5.146,'x',32);
   const arc=[[-6.947,.396],[-8.095,.443],[-8.068,2.243],[-8.454,2.725],
     [-9.333,2.482],[-9.709,2.27],[-9.724,-.551],[-9.271,-.851],
     [-9.128,-1.484],[-8.562,-1.429],[-7.996,-1.154],[-7.196,-.875]];
   side(p,'graphite',arc,0,4.927,.144);
   box(p,'gun',0,-1.131,-9.196,4.667,1.115,.816,.075);
   box(p,'gun',n*2.954,.446,-8.535,1.567,3.059,1.552,.096);
   box(p,'graphite',n*.715,0,-3.651,5.941,1.304,3.672,.103);
 }else{
   for(let [y,z] of [[0,-6.293],[1.127,-1.38],[-1.127,-1.38]]){
     cyl(p,'graphite',x,y,z,.986,1.089,'x',1.002,32);
     cyl(p,'iron',1.591*n,y,z,.525,3.092,'x',.523,28);
   }
 }
}
function cheeks(p,n){
 for(let f of sides){
   const a=[[-1.004,4.994],[.21,5.084],[1.677,4.92],[3.276,4.159],[5.017,3.584],
     [5.22,5.006],[3.381,5.446],[2.913,6.242],[2.342,6.974],[-.172,7.955],
     [-2.861,8.137],[-4.215,8.031],[-4.362,7.423],[-6.035,6.665],
     [-6.593,5.724],[-6.116,6.056],[-5.315,6.373],[-4.414,6.396],
     [-3.251,5.962],[-2.494,5.054]];
   side(p,'gun',a.map(([z,y])=>[z,y*f]),4.537*n,.321,.075)
 }
}
export function knee(s,M,L){
 links(s,M,L);
 const r=s<0;
 for(let n of sides){
   const outer=n===s;
   let p=M(r?(outer?'J15':'J16'):(outer?'J13':'J14'),[n*12,2,1],{joint:'两个后孔分别夹住 J5 和 J10。两侧小孔收进 J9 与 J12 的短销'});
   const body=[[-9.361,1.393],[-9.256,3.271],[-8.993,5.971],[-7.936,8.192],[-5.961,9.234],[-3.649,10.835],[.47,10.228],[5.733,8.551],
      [5.721,6.361],[5.315,4.823],[4.193,1.336],[4.238,-1.321],[5.422,-4.982],[5.686,-6.431],[5.687,-7.891],[5.324,-8.861],[.164,-10.743],[-3.221,-10.999],
      [-6.704,-9.706],[-7.876,-8.872],[-8.862,-5.625],[-9.139,-3.113],[-9.286,-1.32]];
   const plate=side(p,'graphite',body,n*4.034,1.106,.135,[
     ...kneePins.map(([,y,z])=>bore(z,y,2.097)),
     ...[upperSeat,lowerSeat].map(([,y,z])=>bore(z,y,1.125,24))]);
   // The rear rail steps inboard after the bosses. Keep the two bore
   // lands planar and the back of the rail clear of the calf at full bend.
   crease(plate,[v=>v.x-6.981,v=>v.x-7.614],v=>{
     const t=Math.max(0,Math.min(1,(v.x-6.981)/.633));
     v.z-=n*.562*t*(.5+n*v.z/1.106);
     return v
   });
   pocket(plate,[n*4.025,0,-8.069],[0,n*90,0],.702,2.182,.185,
     {floor:'iron',wall:'graphite',radius:.096,reach:.167,stations:[[.801,.938,.235],[.766,.897,1]]});
   spindle(p,n);
   crosspiece(p,n,outer);
   cheeks(p,n);
   box(p,'iron',1.817*n,0,1.087,3.527,2.944,2.374,.254);
   box(p,'graphite',1.742*n,0,2.772,3.314,7.982,2.971,.335);
   covers(M,n);
 }
 const p=M('E9',[0,6,13],{joint:'白色五角承片随膝框转动，弯膝时从 E12 下方露出'});
 // M111_128: a single broad white facing follows the middle knee frame.
 // The rear edge runs around the two pin bosses, broadening at the centre.
 const brow=[
   [-8.385,3.203,7.043,6.492],[-8.213,3.38,7.468,6.048],
   [-6.072,4.384,8.458,6.067],[-4.914,4.799,8.982,5.845],
   [-2.612,5.107,10.086,5.084],[-1.124,5.241,10.799,4.542],
   [.154,5.307,10.991,4.493],[1.328,5.232,10.751,4.57],
   [2.331,5.114,10.27,4.919],[4.932,4.792,9.018,5.829],
   [6.41,4.26,8.308,6.089],[8.123,3.434,7.484,6.104],[8.444,3.286,6.813,6.368]
 ];
 const hull=(inner)=>brow.map(([y,w,z,t])=>{
   const a=inner?t:z,k=inner?1:-1;
   const right=[[0,y,a],[w-.26,y,a],[w-.122,y,a+.053*k],[w-.019,y,a+.141*k],[w,y,a+.194*k]];
   return right.slice(1).reverse().map(([x,h,d])=>[-x,h,d]).concat(right);
 });
 const m=panel(p,'white',hull(false),{flip:true,back:hull(true),smoothSides:true});
 pocket(m,[0,6.312,8.355],[-25.68,0,0],1.099,2.985,.211,{floor:'ceramic',wall:'whiteEdge',radius:.117,reach:.47});
 const stop=sub(p,[0,6.125,8.484],[-25.68,0,0]);
 box(stop,'ceramic',0,0,-.133,1.018,.138,.217,.037);
}
