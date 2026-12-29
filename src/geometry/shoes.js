// M111_124–126, 157–161. Raised pads, open U-shaped soles, real bores.
// The white instep does not rotate with the tip. Its front lip disappears
// behind the inside of the thinner red moulding as the tip flexes.
import {box,side,flat,tube,sides,oval,rings,clamp,V} from './tools.js';
import {panel,spline,mix} from './panels.js';
import {stamp} from './marks.js';
import {pocket} from './pocket.js';
import {anchors} from './sole.js';
const circle=(x,z,r)=>oval(2*r,2*r,2,32).map(([u,v])=>[x+u,z+v]);
const mirror=(q,n)=>q.map(([x,z])=>[x*n,z]);
// A thin flanged wall traversing a U section. Each station describes
// bottom XZ, top XZ, low/high and the inward normal of the contact surface.
function wall(p,color,stations,depth,bevel=.114,reverse=false){
 const levels=[[0,bevel],[.027,0],[.972,0],[1,.72*bevel]];
 const strip=stations.concat(stations.slice().reverse().map(v=>v.concat(1)));
 const rows=levels.map(([t,b])=>strip.map(([x,z,u,v,h,l,n,m,k=0])=>{
   const d=k?depth-b*.52:b;
   return [mix(x,u,t)+n*d,mix(color==='red'?.138:h,l,t),mix(z,v,t)+m*d]
 }));
 rings(p,color,reverse?rows.map(r=>r.reverse()):rows,31)
}
const reflect=q=>q.slice().reverse().map(([x,z,u,v,h,l,n,m])=>[-x,z,-u,v,h,l,-n,m]).concat(q);
function heel(p,s){
 const [a,b]=anchors.back;
 const poly=[[5.493,1.41],[11.248,1.41],[10.985,-9.735],[7.853,-12.482],[-7.853,-12.482],
    [-10.985,-9.735],[-11.248,1.41],[-5.493,1.41],[-5.493,-7.107],[5.493,-7.107]];
 const pads=flat(p,'red',poly,.858,.948,.093,sides.map(n=>circle(a*n,b,1.513)));
 wall(p,'red',reflect([
   [7.751,-12.968,7.529,-12.212,.384,4.944,-.229,1],
   [8.289,-12.818,8.035,-12.117,.384,4.867,-.473,.922],
   [11.184,-10.193,10.59,-9.936,.379,4.482,-.791,.695],
   [11.457,-9.636,10.786,-9.246,.373,4.396,-.959,.16],
   [11.546,-5.391,10.822,-5.342,.367,4.142,-1,.025],
   [11.736,1.463,10.971,1.187,.366,4.024,-1,.026]
 ]),.571);
 for(let n of sides){
   const tread=mirror([[6.02,1.352],[11.436,1.352],[11.375,-3.534],[6.02,-3.534]],n);
   flat(p,'red',tread,.323,.643,.063,[circle(a*n,b,1.535)]);
   flat(p,'red',mirror([[6.015,-3.917],[11.312,-3.917],[11.16,-9.488],[8.167,-12.346],[4.703,-12.346],[4.703,-7.623],[6.015,-7.623]],n),
         .344,.66,.077,[circle(n*8.413,-8.053,.865)]);
   tube(p,'crimson',n*8.413,.602,-8.053,.843,.711,.569,'y',32);
   box(p,'red',n*3.963,.344,-9.965,.487,.644,3.47,.06);
   box(p,'red',n*7.311,1.801,-10.339,1.94,1.483,2.469,.217)
 }
 const middle=flat(p,'red',[[-3.69,-12.408],[3.69,-12.408],[3.69,-7.665],[2.468,-7.665],
     [2.468,-10.99],[-2.468,-10.99],[-2.468,-7.665],[-3.69,-7.665]],.323,.646,.069);
 stamp(p,'う','红色后跟正后方',[0,1.891,-12.705],[9.39,180,0,'YXZ']);
 stamp(p,s>0?'け':'さ','红色后跟外侧',[s*11.412,1.716,-2.142],[-11.28,s*90,0,'YXZ'])
}
function footbed(p,s){
 const [a,b]=anchors.front;
 const poly=[[5.671,2.473],[11.722,2.473],[12.144,17.348],[9.116,17.362],[8.688,18.429],
   [-8.688,18.429],[-9.116,17.362],[-12.144,17.348],[-11.722,2.473],[-5.671,2.473],[-5.671,15.679],[5.671,15.679]];
 const holes=sides.flatMap(n=>[circle(a*n,b,1.574),circle(n*a,14.734,.963)]);
 flat(p,'red',poly,.825,.983,.106,holes);
 for(let n of sides){
   wall(p,'red',[
     [12.185*n,2.274,11.149*n,2.195,.354,4.293,-n,0],
     [12.361*n,6.204,11.422*n,6.204,.354,4.587,-n,.032],
     [12.508*n,12.734,11.591*n,12.734,.354,5.584,-n,.013],
     [12.534*n,18.464,11.522*n,18.509,.354,6.213,-n,.035]
   ],.743,.117,n===-1);
   flat(p,'red',mirror([[6.149,2.506],[11.871,2.506],[12.044,8.294],[6.149,8.294]],n),
        .322,.644,.088,[circle(a*n,b,1.595)]);
   flat(p,'red',mirror([[6.111,8.723],[12.138,8.723],[12.249,16.364],[11.133,17.393],
     [7.402,17.393],[6.085,16.328]],n),.336,.672,.073,[circle(a*n,14.734,.952)]);
   tube(p,'crimson',n*a,.578,14.734,.865,.799,.657,'y',32);
   box(p,'red',10.965*n,2.13,10.296,.801,2.853,15.992,.131);
   box(p,'red',9.713*n,2.437,17.921,4.248,3.571,.883,.167);
   box(p,'red',5.824*n,1.347,17.217,2.475,1.582,2.186,.196)
 }
 const bridge=flat(p,'red',[[-5.384,15.928],[5.384,15.928],[5.384,17.989],[3.711,17.989],[3.711,18.516],
   [-3.711,18.516],[-3.711,17.989],[-5.384,17.989]],.369,.738,.091);
 pocket(bridge,[0,0,17.192],[90,0,0],2.036,1.553,.183,{wall:'crimson',floor:'red',radius:.171});
 // Chamfer only the heel-facing underside across all adjoining raised pads.
 p.traverse(m=>{
   if(!m.isMesh)return;
   m.updateMatrix();
   const inv=m.matrix.clone().invert(),pos=m.geometry.attributes.position;
   for(let i=0;i<pos.count;i++){
     const q=V().fromBufferAttribute(pos,i).applyMatrix4(m.matrix);
     q.z+=.663*clamp((3.742-q.z)/1.21)*clamp((1.561-q.y)/1.337);
     q.applyMatrix4(inv);pos.setXYZ(i,...q.toArray())
   }
   m.geometry.computeVertexNormals()
 });
 stamp(p,s>0?'け':'さ','前掌外侧',[s*12.266,1.636,15.976],[-10.19,s*90,0,'YXZ']);
 if(s<0){
   stamp(p,'ぬ','右前掌内侧靠脚尖',[12.134,2.014,11.74],[-10.31,91,0,'YXZ']);
   stamp(p,'な','右前掌内侧靠脚跟',[11.96,1.897,8.259],[-11.52,91,0,'YXZ'])
 }
}
function tip(p,s){
 const shape=[[12.158,18.853],[11.49,23.534],[8.428,29.121],[7.148,29.367],[-7.148,29.367],[-8.428,29.121],
   [-11.49,23.534],[-12.158,18.853]];
 flat(p,'red',shape,.846,.932,.115);
 wall(p,'red',reflect([
   [7.782,30.207,7.526,26.85,.412,6.614,-.119,-1],
   [8.762,29.867,8.427,26.562,.416,6.561,-.607,-.921],
   [9.474,28.973,8.919,25.951,.404,6.516,-.811,-.673],
   [12.325,23.219,11.227,21.851,.372,6.311,-.943,-.223],
   [12.528,22.575,11.462,21.211,.361,6.248,-1,-.093],
   [12.554,18.787,11.506,18.824,.358,6.176,-1,-.004]
 ]),.647,.109,true);
 for(let n of sides){
   flat(p,'red',mirror([[2.326,18.943],[4.606,18.943],[4.606,20.473],[5.025,20.473],[5.025,18.943],
      [10.551,18.943],[10.551,24.132],[8.357,28.588],[7.548,28.836],[2.326,28.836]],n),.349,.698,.073);
   flat(p,'red',mirror([[2.412,29.212],[7.854,29.212],[7.225,29.604],[2.412,29.886]],n),.362,.621,.066);
   box(p,'vermilion',n*7.997,2.152,20.511,1.195,2.692,2.766,.215);
   box(p,'red',n*4.053,1.795,23.035,6.385,1.754,1.073,.226);
   box(p,'red',n*9.142,1.368,19.509,4.288,1.541,1.137,.216)
 }
 flat(p,'red',[[-1.871,19.454],[1.871,19.454],[1.871,29.647],[-1.871,29.647]],.331,.662,.069);
 box(p,'red',0,2.346,26.996,13.271,.677,1.053,.151);
 stamp(p,'つ','红色脚尖外侧',[s*12.369,1.691,21.205],[-10.23,s*91.472,1.771*s,'YXZ'])
}
export function redShoe(s,H,F,T){
 heel(H('A16',[0,-10,-9],{joint:'U 形后底板，两侧长孔对准 J24，中央留出足底后环'}),s);
 footbed(F('A15',[0,-10,9],{joint:'前掌底板。透过后方两个大孔可见深色定位柱，中间露出 J19'}),s);
 tip(T('A14',[0,-6,17],{joint:'脚尖套在 J25 双齿上，沿前掌小销抬起'}),s)
}
function instep(F){
 const p=F('F1',[0,9,13],{joint:'脚背上方的缺口给 J2 留出行程。脚背跟随前掌，脚尖抬起时从两侧包住白甲'});
 // [Z, sill Y, half width, top of flank Y/X, front chamfer Y/X, top Y,
 //  half-width at the centre pocket]. Repeated flank stations preserve the
 //  straight arris between the large faces in the bare plastic.
 const rows=[
   [2.214,4.482,10.991,6.391,10.521,8.299,8.641,8.713,6.064],
   [3.997,4.581,11.146,7.072,10.43,9.087,8.737,9.67,5.968],
   [6.266,4.823,11.319,8.026,10.383,11.539,8.115,12.015,5.052],
   [8.491,5.156,11.402,9.31,10.294,13.26,7.598,13.515,4.183],
   [10.837,5.506,11.489,9.809,9.963,13.977,7.032,14.326,4.142],
   [12.678,5.791,11.483,9.683,9.787,13.695,6.891,14.041,3.773],
   [14.077,5.967,11.467,9.678,9.551,13.377,6.783,13.574,3.532],
   [15.641,6.112,11.401,9.462,9.371,12.826,6.714,12.988,3.532],
   [17.371,6.278,11.086,9.051,9.152,12.047,6.663,12.168,3.532],
   [18.201,6.339,10.802,8.785,8.977,11.695,6.597,11.84,3.532],
   [18.724,5.946,10.639,8.657,8.845,11.482,6.531,11.623,3.532],
   [21.278,5.839,10.093,8.247,8.227,10.3,6.281,10.451,3.532],
   [23.324,5.81,8.892,7.69,7.804,9.34,6.068,9.517,3.532],
   [24.311,5.81,8.219,7.329,7.38,8.694,5.931,8.832,3.532],
   [25.259,5.846,7.62,7.048,7.087,7.704,5.857,7.83,3.532],
   [26.002,5.847,7.152,6.313,6.837,6.71,5.873,6.734,3.532]
 ];
 const surface=spline(rows,3,.337).map(([z,y,w,v,x,h,u,c,d])=>{
   const side=[[w-.089,y,z],[w,y+.126,z]];
   const inset=Math.min(1.011,(h-y)*.115);
   for(let i=1;i<=7;i++){
     let t=i/7;
     let px=mix(w,u,t)+t*(1-t)*inset;
     side.push([px,mix(y+.126,h,t),z])
   }
   side.push([u-.146,h+.034,z],[d,c-.021,z]);
   return side.map(([x,y,z])=>[-x,y,z]).concat([[0,c,z]],side.reverse())
 });
 const back=([x,y,z],i,j)=>{
   const k=Math.min(j,22-j);
   // Preserve the order of the two points at the hard break. An abrupt
   // change in wall thickness would reverse the strip on the inside.
   const dx=k<2?.674:k<=8?.674-.034*(k-1):k===9?.369:.025;
   const dy=k<2?0:k<=8?.063*(k-1):k===9?.457:.729;
   return [x-Math.sign(x)*dx,y-dy,z-(i===surface.length-1?.235:0)]
 };
 const top=panel(p,'white',surface,{hole:(i,j)=>i<24&&j>=10&&j<12,back,inner:'ceramic'});
 // Shallow paired U marks, seen on an unlined foot as well as on m111_129.
 for(let n of sides){
   // The longitudinal grooves and the cross cut form a shallow open U.
   const x=5.348*n,r=[-65.108,n*1.706,0,'YXZ'];
   for(let e of sides)pocket(top,[x+e*.503,11.341-n*e*.026,19.18],r,.166,1.143,.217,
        {radius:.03,reach:.435,floor:'off',wall:'whiteEdge'});
   pocket(top,[x,11.034,19.819],r,1.187,.177,.202,{radius:.028,reach:.435,floor:'off',wall:'whiteEdge'})
 }
}
function counter(H){
 const p=H('F3',[0,5,-14],{joint:'从后跟上方套入，两侧留空。后边缘的短脚对准 J24'});
 wall(p,'white',reflect([
   [7.447,-12.148,6.633,-12.156,5.072,8.051,-.127,1],
   [7.895,-11.924,7.239,-11.986,5.018,8.029,-.421,.89],
   [10.411,-9.697,9.228,-9.546,4.604,7.888,-.816,.618],
   [10.602,-9.158,9.377,-9.196,4.547,7.883,-1,.204],
   [10.726,-5.383,9.515,-5.392,4.321,7.929,-1,.019],
   [10.849,1.292,9.744,1.047,4.168,8.321,-1,.015]
 ]),.753,.127);
 for(let n of sides){
   box(p,'ceramic',6.654*n,5.122,-11.279,1.04,1.521,.71,.103);
   box(p,'white',n*9.34,.5*(4.283+7.831),.907,1.434,3.548,.972,.126)
 }
}
export function uppers(H,F){
 counter(H);
 instep(F)
}
