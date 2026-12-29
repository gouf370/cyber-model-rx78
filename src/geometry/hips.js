// Section 9(5). J3 faces forward, J4 carries the lower twist pin and
// F4 covers only the back of the joint. Preserve the world X-axis of
// the press fit even though the thighs splay out and toe out.
import {sub,box,side,cyl,tube,sides,V,at} from './tools.js';
import {hipHome,kneePins} from './joints.js';
import {hipAxis} from './waist.js';
import {span,turn} from './panels.js';
import {guide,journal} from './knee.js';

export function legPeg(s,x){
 return V(x*s,hipAxis[1],hipAxis[2]).applyMatrix4(hipHome(s).invert()).toArray()
}
export function hips(s,U){
 const pole=[0,35.404,-.346],d=6.572;
 let p=U('J3',[-s*12,7,0],{joint:'球头前半，与 J4 对合。外露的短横销水平穿进 PC2'});
 turn(p,'graphite',pole,[0,0,1],[[0,-3.033],[5.601,-3.033],
   // End at the exact pole. Rounding pi/2 to 1.571 gave a negative radius.
   ...span(19).slice(0,-1).map(t=>{
      const a=-.469+t*(Math.PI/2+.469);return [d*Math.cos(a),d*Math.sin(a)]
   }),[0,d]],52);
 const a=legPeg(s,0),b=V(...legPeg(s,1)).sub(V(...a)).toArray();
 turn(p,'gun',a,b,[[0,.268],[1.72,.268],[1.977,.491],[2.016,1.079],[2.016,2.632],
     [1.764,2.881],[1.764,3.589],[1.934,3.662],[1.958,4.795],[2.637,4.795],[2.721,5.091],
     [2.721,7.247],[2.756,7.319],[2.756,8.286],[0,8.286]],40);
 turn(p,'steel',a,b,[[2.102,5.492],[2.804,5.492],[2.804,6.102],[2.102,6.102],[2.102,5.492]],40);
 const head=legPeg(s,18.477);
 turn(p,'iron',head,b,[[0,-.673],[2.287,-.673],[2.32,.232],[2.126,.33],[1.936,.33],[1.936,.094],[0,.094]],40);
 p=U('J4',[0,15,-2],{joint:'球头后半，下销插入 J5，背面包覆 F4'});
 turn(p,'graphite',pole,[0,0,-1],[[0,3.136],[5.426,3.136],[5.181,3.563],[4.846,3.739],
   [4.146,4.771],[3.065,5.435],[1.978,5.931],[0,6.061]],48);
 side(p,'graphite',[[-3.822,32.781],[-3.954,29.25],[-2.461,28.657],[1.623,28.657],[1.784,28.736],[-2.419,28.826],[-3.53,29.436],[-3.53,32.61]],0,4.16,.062);
 cyl(p,'iron',0,26.853,-.536,2.072,3.863,'y',2.056,40);
 tube(p,'graphite',0,28.696,-.536,2.36,1.92,.218,'y',36);
 p=U('F4',[s*10,10,-6],{joint:'罩在球头后侧，前部和插销一侧露出灰色骨架'});
 const cap=span(14).map(t=>.619+.95175*t);
 turn(p,'white',pole,[0,0,-1],[...cap.map(t=>[7.095*Math.cos(t),7.095*Math.sin(t)]),[0,7.095],[0,6.427],
   ...cap.slice().reverse().map(t=>[6.427*Math.cos(t),6.427*Math.sin(t)+.339]),[7.095*Math.cos(.619),7.095*Math.sin(.619)]],52)
}
export function femur(s,U){
 let p=U('J5',[0,10,-2],{joint:'上口接 J4，前方留出 J9 的伸缩导槽。下端圆耳对准膝框后上孔'});
 const [,y,z]=kneePins[0];
 cyl(p,'iron',0,y,z,1.824,9.032,'x',1.822,40);
 journal(p,kneePins[0],3.122);
 side(p,'graphite',[[-6.94,4.266],[-5.051,11.18],[-4.594,15.96],[1.236,15.96],[1.79,12.963],
  [-1.058,5.897],[-1.933,3.694]],0,4.651,.19);
 for(const n of sides)side(p,'graphite',[[-7.671,4.914],[-6.761,7.189],[-5.248,11.975],[-4.572,12.572],
   [-4.841,10.432],[-6.43,5.248]],n*1.488,1.529,.119);
 box(p,'graphite',0,18.685,-1.827,8.804,12.233,5.681,.663);
 tube(p,'graphite',0,26.658,-.536,4.696,2.248,3.533,'y',44);
 tube(p,'iron',0,28.246,-.536,4.238,2.216,.477,'y',44);
 for(let e of sides){
   const x=4.503*e;
   box(p,'gun',x,20.212,1.047,2.401,15.495,8.481,.525);
   box(p,'iron',x,19.897,4.347,2.716,15.438,3.457,.252);
   box(p,'graphite',e*4.123,19.575,5.834,1.847,14.28,1.352,.255);
   box(p,'alloy',e*5.87,18.885,2.728,.639,13.51,3.641,.122);
   for(let i=0;i<2;i++)box(p,'carbon',e*6.216,14.824+i*2.174,2.676,.32,1.062,2.734,.184);
   for(let i=0;i<3;i++)box(p,'gun',e*5.553,22.512+i*2.278,-.663,1.977,1.671,6.143,.237);
   cyl(p,'iron',e*4.199,13.432,5.162,.674,.719,'z',.681,26)
 }
 box(p,'gun',0,guide[1],3.884,6.441,1.533,1.021,.216);
 box(p,'graphite',0,guide[1],2.439,6.256,1.552,2.482,.293);
 p=U('G5',[0,6,-12],{inside:true,joint:'从后面搭上大腿主框，两侧各有四段加强筋'});
 box(p,'graphite',0,20.831,-5.788,6.799,13.817,.635,.234);
 for(let i=0;i<4;i++){
   let h=14.662+3.727*i;
   box(p,'gun',0,h,-6.431,9.844,3.278,1.409,.373);
   box(p,'iron',0,h,-7.125,3.068,.511,.292,.142);
   for(let e of sides)box(p,'graphite',5.647*e,h,-5.152,1.276,3.117,2.433,.484)
 }
}
