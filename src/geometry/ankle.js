// Front and rear sockets along Z. Robot Watch pt20/26/27 and m111_166/167.
// J1 and J2 each stay rigid. The upper and lower balls describe the same
// line, even though only the lower anchor moves with the sole.
import {hinge,side,shape,sub,box,cyl,tube,ball,flat,motion,sides,oval,V,D} from './tools.js';
import {footHome,legHome,which} from './joints.js';
import {turn,panel,span} from './panels.js';

export const bootBall=[0,8.305,.418],cuffAxis=[0,15.151,.418],ankleTravel=12.236;
export const pivot=[0,21.319,.418];
export const upperBall=n=>[0,27.898,n>0?4.682:-5.254];
export const lowerBall=n=>[0,8.426,n>0?9.368:-7.874];
// All dimensions use the axes of the part carrying the feature. The
// upper socket tilts with the shin. See 7<4>, 8<5>, 9<5>, pt20, pt26, pt27,
// m111_155,156,158,162,166,167 and both copies of J10 on the J runner.
export const deckFloor=-40.135,bladeZ=.147;
export const tongueX=5.187;
export const spigots=[-1,1].map(n=>[n*tongueX,deckFloor-3.384,bladeZ]);
export const rodLength=12.473,barrelDepth=11.534,barrelShoulder=2.279,pitch=1.848;
const [x0,y0,z0]=bootBall;
// Let J8, J7 and the cuff follow the lean of the shin. The floor is
// level. PC5 is the common centre between these two local frames.
export const bank=9.78;
const tilt=s=>hinge(bootBall,'z',s*bank);
export const ankleHome=s=>footHome(s).multiply(tilt(s));
export const topCentre=(n,s)=>V(...upperBall(n)).applyMatrix4(tilt(s)).toArray();
export function damper(n,t,s=1){
 const [x,y,z]=lowerBall(n),[u,v,w]=topCentre(n,s);
 const a=t*ankleTravel*D;
 const dy=v-y0-Math.cos(a)*(y-y0)+Math.sin(a)*(z-z0);
 const dz=w-z0-Math.sin(a)*(y-y0)-Math.cos(a)*(z-z0);
 const side=Math.hypot(dy,dz);
 return {deg:Math.atan2(dz,dy)/D,roll:Math.atan2(x-u,side)/D,len:Math.hypot(side,u-x)}
}
// A cup with an open lip, lined to the ball. Do not bury the ball inside
// a closed cylinder: removing it should expose the curved bearing surface.
export function bearing(p,c,origin,direction,r,R,lo,hi){
 const arc=span(15).map(t=>{
   const h=hi+(lo-hi)*t;
   return [Math.sqrt(Math.max(0,r*r-h*h)),h]
 });
 turn(p,c,origin,direction,[[0,lo-.39],[R-.125,lo-.39],[R,lo-.23],[R,hi-.096],
             [R-.093,hi],...arc,[0,lo]],40)
}
// Two Euler components, in this order, point each local Y towards
// the other bearing. Counter-rotate the lower link by the sole pitch.
export const ankleTrack=(n,rate,s=0)=>s
  ? t=>damper(n,t,s).roll
  : t=>damper(n,t).deg-rate*t;
function rams(s,S,ankleTurn){
 for(const n of [1,-1]){
   const up=topCentre(n,s),lo=lowerBall(n);
   const move=(pos,rate)=>[s,0].map(k=>({
     ...motion(which(s)+'Ankle',pos,k?'z':'x',0),
     solver:['ankle',n,rate,k],track:ankleTrack(n,rate,k)
   }));
   let p=S('J2',[0,9,12*n],{joint:(n>0?'脚背':'脚跟')+'双杆，球头朝下压入 J18。两支圆杆各自进入 J1 的空心缸套',
        motion:[...move(lo,ankleTravel),ankleTurn]});
   let q=sub(p,lo);
   ball(q,'gun',0,0,0,1.648,1.648,1.648,32);
   cyl(q,'iron',0,1.939,0,.928,1.992,'y',.868,32);
   box(q,'gun',0,2.957,0,pitch*2+.239,.784,2.143,.229);
   for(let k of sides){
     turn(q,'alloy',[k*pitch,0,0],[0,1,0],[[0,2.587],[1.126,2.587],[1.167,2.679],[1.167,3.207],
       [1.011,3.397],[.993,rodLength-.147],[.876,rodLength],[0,rodLength]],36)
   }
   p=S('J1',[0,14,12*n],{joint:(n>0?'前':'后')+'双缸，上球头压入 J6。侧边的两道短横筋连着左右套筒',
        motion:move(up,0)});
   q=sub(p,up);
   ball(q,'alloy',0,0,0,1.636,1.636,1.636,32);
   cyl(q,'iron',0,-1.908,0,.843,1.881,'y',.751,28);
   for(let k of sides){
     const x=pitch*k,d=barrelDepth,l=barrelShoulder;
     turn(q,'graphite',[x,0,0],[0,1,0],
       [[0,-l-.046],[1.122,-l-.046],[1.122,-d+.121],[1.203,-d],[1.478,-d],[1.572,-d+.118],[1.572,-d+.637],
        [1.655,-d+.779],[1.655,-4.121],[1.595,-4.057],[1.595,-l-.209],[1.43,-l],[0,-l]],36);
   }
   box(q,'graphite',0,-3.043,0,2.882,1.343,2.857,.156);
   box(q,'iron',0,-7.055,0,1.376,8.891,.417,.093);
   for(let j=0;j<2;j++)box(q,'gun',0,-6.184-j*2.185,0,1.321,.583,2.97,.099)
 }
}
function bridge(s,P){
 const p=P('J6',[0,14,0],{joint:'中间的方口接 J10，小腿外侧的两排横格对准 U 形窗口。前后弧口收 J1 双缸的上球头'});
 const q=sub(p);
 ankleHome(s).invert().multiply(legHome(s)).decompose(q.position,q.quaternion,q.scale);
 // The ladder on J10 can be seen *through* both sides of the seat.
 // Keep the side channels open all the way down to the bottom step.
 const d=deckFloor,z=bladeZ;
 const band=sub(q,[0,d,z]);
 flat(band,'graphite',[[-4.047,-3.274],[4.047,-3.274],[4.047,3.274],[-4.047,3.274]],-1.148,2.256,.132,[
   [[-3.569,-2.371],[3.569,-2.371],[3.569,2.371],[-3.569,2.371]]
 ]);
 for(let n of sides){
   side(band,'graphite',[[-3.701,-.267],[-3.414,-.148],[-2.309,-.148],[-2.258,-6.939],[2.257,-6.939],
     [2.301,-.148],[3.421,-.148],[3.74,-.327],[3.786,-3.391],[3.541,-4.399],
     [3.455,-8.003],[3.189,-8.281],[-3.239,-8.281],[-3.504,-8.013],[-3.532,-4.469],[-3.771,-3.416]],
     5.068*n,1.708,.095);
   // The rectangular web on each inner face ends above the
   // cross-pin. It backs the relief on the slotted lower ends of J10.
   box(band,'iron',3.796*n,-4.11,0,.561,5.147,5.664,.104);
   box(band,'graphite',3.975*n,-7.01,0,1.037,2.768,5.697,.184);
   box(band,'gun',5.064*n,-1.737,2.965,1.973,3.171,1.372,.15);
   box(band,'gun',5.064*n,-1.737,-2.965,1.973,3.171,1.372,.15);
 }
 // The fork of J8 snaps over the pin under the bridge.
 box(band,'iron',0,-6.892,0,7.775,1.393,6.046,.181);
 cyl(p,'iron',...pivot,1.215,10.257,'x',1.214,40);
 tube(p,'graphite',...pivot,2.023,1.018,2.802,'x',36);
 const [,y,w]=pivot;
 for(let n of sides){
   side(p,'graphite',[[w-2.534,y+2.285],[w-2.448,y-.647],[w-1.243,y-1.763],[w+1.509,y-1.763],
       [w+2.425,y-.672],[w+2.346,y+2.284]],4.398*n,1.445,.155);
   tube(p,'steel',5.064*n,y,w,1.769,1.216,.304,'x',32);
   yoke(p,n)
 }
}
function yoke(p,n){
 const ear=sub(p,upperBall(n));
 // The arc in front is open to the ball, including at the back of the
 // foot. A spherical seat grips the hidden side. The shallow shelf
 // forms two short fins at either side of the opening (pt26 and pt27).
 const sweep=inside=>[-.689,-.62,-.447,-.203,0,.222,.514,.826,1.008,1.18,1.369,1.503,1.601].map((h,i)=>
   span(36).map(t=>{
     const a=(62.5+t*235)*D;
     const r=inside?Math.sqrt(1.751**2-h*h):Math.min(2.196,2.176-.139*h)-.076*+(i===0);
     return [r*Math.sin(a),h,n*r*Math.cos(a)]
   }));
 panel(ear,'graphite',sweep(false),{back:sweep(true),inner:'iron',flip:n>0});
 const lip=span(24).map(t=>[-1.994*Math.cos(t*Math.PI),1.994*Math.sin(t*Math.PI)]);
 shape(ear,'graphite',[[-2.824,-.523],[-2.634,-.692],[-2.103,-.692],[-1.994,-.414],...lip,
    [1.994,-.513],[2.162,-.693],[2.643,-.693],[2.811,-.391],[2.811,1.928],[2.54,2.453],
    [2.26,2.836],[-2.476,2.835],[-2.824,2.136]],1.073*n,.876,.103);
 flat(ear,'graphite',[[-4.077,-1.636],[4.077,-1.636],[4.077,.149],[2.418,1.428],
   [2.178,1.461],[-2.148,1.461],[-4.077,.169]],2.496,1.041,.114,[
    oval(5.12,1.725,2.762,26).map(([u,v])=>[u,v-.207])
 ]).rotation.z=n>0?0:Math.PI;
 for(let k of sides){
   box(ear,'graphite',3.149*k,1.18,-.872*n,1.493,3.478,1.745,.181);
   flat(ear,'gun',[[2.514,-1.523],[4.482,-1.519],[5.129,-1.047],[5.133,.511],
      [4.679,.896],[3.508,1.053],[2.803,1.332]].map(([x,z])=>[x*k,z*n]),.937,.703,.146);
 }
}
function knuckle(P,S){
 let p=S('PC5',[0,9,1],{joint:'球座压入 J18 中孔，凹面朝上接 J8'});
 bearing(p,'rubber',bootBall,[0,1,0],2.717,3.854,-2.692,1.586);
 tube(p,'rubber',x0,9.642,z0,4.021,3.411,.519,'y',44);
 p=P('J8',[0,9,-4],{joint:'上叉与 J6 横销扣合，下端球头置入 PC5。中段的窄颈用来卡住 J7'});
 ball(p,'iron',...bootBall,2.584,2.584,2.584,40);
 turn(p,'gun',[0,0,z0],[0,1,0],[[0,9.342],[1.597,9.342],[1.597,10.767],[2.868,10.872],[3.04,11.104],
   [3.049,11.81],[2.528,11.99],[2.528,12.351],[3.203,12.533],[3.262,13.428],
   [3.112,13.557],[2.375,13.558],[2.375,16.473],[2.83,16.56],[2.831,16.794],[0,16.794]],44);
 for(let n of sides){
   const [,y,z]=pivot;
   // A split snap fork with an open mouth. The small flats at the
   // mouth are tangent to the relieved circular bearing, not a cap.
   const data=[[-1.481,16.728],[-1.457,18.007],[-2.12,y-.871],[-2.179,y+.412],[-2.01,y+1.152],[-1.753,y+1.663],
     [-1.362,y+1.691],[-1.144,y+1.09],[-1.251,y+.82]];
   const arc=span(28).map(t=>{
     const a=(-213.8+247.6*t)*D;
     return [Math.cos(a)*1.507,y+Math.sin(a)*1.507]
   });
   side(p,'graphite',[...data.slice(0,-1),...arc,...data.slice(0,-1).reverse().map(([u,v])=>[-u,v])].map(([u,v])=>[z+u,v]),
       2.429*n,1.554,.089);
   box(p,'gun',1.994*n,17.413,z,1.167,1.534,2.239,.154);
 }
 p=P('J7',[0,5,11],{joint:'开口朝后，扣住 J8 窄颈。左右两只短轴支承 J17'});
 const shape=span(52).map(v=>-2.315+v*4.63),r=3.657;
 const curve=(a,d)=>[Math.sin(a)*d,z0+d*Math.cos(a)];
 flat(p,'graphite',[...shape.map(a=>curve(a,r)),...shape.reverse().map(a=>curve(a,2.591))],cuffAxis[1],2.538,.102);
 for(let n of sides){
   const ax=[n,0,0];
   turn(p,'gun',cuffAxis,ax,[[0,3.405],[1.463,3.405],[1.534,3.436],[1.544,5.67],[2.491,5.827],[2.49,6.619],
     [1.798,6.787],[1.781,9.937],[1.623,10.133],[0,10.133]],36)
 }
}
export function ankle(s,P,S,turn){
 knuckle(P,S);
 bridge(s,P);
 rams(s,S,turn);
}
