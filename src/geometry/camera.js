import {formed} from './lens-pad.js';
// Gunpla MG Ver.2.0, p.10 step 3(2). Rectify the die line on the foil,
// excluding the red waste visible on the backing after both foils are used.
import {sub,side,box,sides} from './tools.js';
import {opticCorners,redFacet} from './foil.js';
import {burnish} from './marks.js';
import {spline,panel} from './panels.js';
const guide=[[8.335,7.53],[8.335,9.443],[7.812,9.486],[4.923,9.772],
 [2.445,9.932],[-.449,9.926],[-1.923,9.614],[-4.678,8.356],[-5.562,7.548],
 [-7.746,6.516],[-7.79,4.427],[-6.394,4.394],[-5.928,5.922],
 [-4.553,6.933],[-2.844,7.674],[2.774,8.104],[5.553,7.81],[6.989,7.517]];
export function lightPipe(p){
 side(p,'glass',guide,0,2.08,.052);
 for(let s of sides){
   const a=s===1,corners=opticCorners(a);
   const q=sub(p,[0,a?8.587:5.438,a?8.372:-7.848],[0,a?0:180,0]);
   // Distinct upper/lower widths. Only the die-cut central trapezoid is
   // transferred to the clear optic. The extra pigment stays on the sheet.
   formed(q,'clearEye',corners,0,.257,.041,false);
   burnish(q,a?'イ':'ウ',a?'前端窄边朝上':'后端窄边朝上',[0,0,.152],redFacet(a)[1][0]*2,[0,0,0],()=>{
     formed(q,'lens',redFacet(a),.148,.027,.008,false)
   })
 }
 // Stepped returns below the bridge of the light guide.
 for(const [z,y] of [[4.722,7.618],[1.111,7.727],[-2.348,7.548]]){
   box(p,'glass',0,y,z,1.936,.677,1.218,.114)
 }
}
export function cowl(p){
 // Continuous arch across the side walls. The ends return around the
 // optical faces, leaving a visible shadow gap to each clear window.
 // In the isolated side photograph (kg5) the crown rises to a
 // shallow break behind the median plane. The aft run is almost
 // straight, sloping down to the rear window. Its two faces are cut
 // at different heights and have separate retaining lips.
 const rail=spline([
  // Z, top, roof underside, bottom of side, outer half-width
  [8.982,10.031,9.955,7.151,2.091],[8.952,10.52,10.004,7.112,2.13],
  [8.857,10.838,10.096,7.089,2.153],[8.697,10.996,10.16,7.076,2.156],
  [8.421,11.062,10.183,7.082,2.157],[6.077,11.354,10.385,7.18,2.157],
  [3.586,11.682,10.72,7.461,2.147],[.704,11.866,10.981,7.662,2.144],
  [-1.19,11.967,11.107,7.562,2.139],[-1.763,11.926,11.01,7.485,2.132],
  [-2.149,11.723,10.768,7.371,2.131],[-3.651,10.732,9.739,6.832,2.117],
  [-5.628,9.12,8.19,5.755,2.091],[-6.342,8.531,7.881,4.634,2.095],
  [-7.741,7.465,6.831,3.591,2.112],[-8.071,7.212,6.645,3.448,2.12],
  [-8.24,7.033,6.595,3.427,2.122],[-8.293,6.708,6.582,3.464,2.085]
 ],3,.33);
 const outer=rail.map(([z,h,roof,base,w])=>{
   const row=[[w,base],[w-.059,base+.149],[w-.236,h-.368],[w-.265,h-.204],
      [w-.326,h-.109],[w-.411,h-.039],[w-.491,h]];
   return row.map(([x,y])=>[-x,y,z]).concat([[0,h+.004,z]],row.reverse().map(([x,y])=>[x,y,z]))
 });
 const inside=rail.map(([z,h,roof,base])=>{
   const row=[[1.335,base],[1.29,base+.116],[1.27,roof-.167],[1.253,roof-.109],
     [1.22,roof-.052],[1.166,roof-.014],[1.062,roof]];
   return row.map(([x,y])=>[-x,y,z]).concat([[0,roof,z]],row.reverse().map(([x,y])=>[x,y,z]))
 });
 panel(p,'white',outer,{flip:true,back:inside});
 box(p,'white',0,7.22,8.289,3.329,.381,1.332,.068);
 box(p,'white',0,3.849,-7.646,3.584,.791,1.263,.063)
}
