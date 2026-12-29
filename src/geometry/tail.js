// The slot in A9 is open at the top. The narrow B3 arm is drawn
// forward as the nose swings down, laying A8 into this centre channel.
import {box,side,cyl,tube,rod,oval,sides,slide,motion,D} from './tools.js';
import {pocket} from './pocket.js';
import {stamp} from './marks.js';
import {span} from './panels.js';
import {foldPins} from './powerplant.js';
export const finPin=[0,2.581,-2.984];
const bore=(z,y,r,n=32)=>oval(2*r,2*r,2,n).map(([u,v])=>[z+u,y+v]);
export const primary=motion('fold',foldPins[0],'x',99.6,[0,0,0],45,100);
export const noseJoint=motion('fold',foldPins[1],'x',80.4,[0,0,0],45,100);
export function tail(P){
 const rail=slide('fold',[0,0,5.952],54,98);
 const fin=motion('fold',finPin,'x',-48.176,[0,0,0],54,98);
 let p=P('A8',[0,13,-10],{motion:[fin,rail],joint:'一体垂尾由 B3 前拉，向后倒入两侧发动机之间的中槽'});
 const [,y,z]=finPin;
 const outline=[[-3.338,3.296],[-3.338,4.312],[-9.886,15.302],[-10.876,15.928],
   [-14.244,15.928],[-14.451,15.674],[-14.239,15.282],[-13.677,15.281],
   [-13.995,14.452],[-14.112,14.317],[-12.998,13.941],[-11.272,7.937],[-9.226,4.528],
   [-7.702,3.398],[-6.821,3.419],[-5.648,2.678],[-3.639,2.601]];
 const blade=side(p,'red',outline,0,.937,.064);
 tube(p,'red',0,y,z,.871,.439,.816,'x',32);
 side(p,'red',[[z-.549,y+.432],[z-.491,y+.853],[z-2.702,y+.945],[z-2.461,y-.22],[z-.688,y-.526]],
   0,.773,.027,[bore(z-1.281,y+.118,.295)]);
 cyl(p,'red',0,y-.153,z-2.133,.353,1.667,'x',.353,24);
 rod(p,'vermilion',[0,15.848,-14.312],[0,15.848,-10.886],.641,.641,20);
 rod(p,'red',[0,14.496,-14.01],[0,14.496,-11.193],.514,.518,16);
 for(let s of sides){
   pocket(blade,[s*.468,10.946,-10.927],[0,s*90,0],.117,5.733,.094,
     {radius:.043,reach:.126,wall:'crimson',floor:'crimson'});
   stamp(p,s>0?'N':'M',s>0?'机鼻朝左的一面':'机鼻朝右的一面',[.4685*s,7.989,-8.063],[0,90*s,0],{depth:.078,base:['red']})
 }
 p=P('B3',[0,9,-6],{motion:[rail],joint:'横销穿入 A8 的根部圆孔。上侧窄臂随折叠向机头方向前移'});
 for(let s of sides){
   side(p,'blue',[[z-.61,y-.171],[z-.39,y-.607],[z+.09,y-.655],[z+1.225,y-.186],
      [z+1.537,y+.885],[z+.677,y+1.114],[z-.447,y+.511]],.678*s,.284,.036);
   tube(p,'navy',s*.692,y,z,.701,.394,.309,'x',26)
 }
 cyl(p,'blue',0,y,z,.357,1.609,'x',.357,24);
 side(p,'blue',[[z+1.002,2.017],[z+1.863,1.884],[z+4.654,1.884],[z+5.207,2.445],[z+5.207,3.454],
   [z+1.074,3.571],[z+1.013,3.294]],0,1.377,.073);
 box(p,'blue',0,3.882,z+3.708,1.581,1.021,6.042,.145);
 cyl(p,'blue',0,2.728,z+4.868,.41,1.711,'x',.41,24);
 p=P('H41',[0,-4,7],{inside:true,motion:[primary],joint:'闭合圆孔套在 A10 横轴，开口端由下方扣住 D6 的白色横销'});
 const [,h,u]=foldPins[0],b=foldPins[1][2];
 // In 1(5) H41 hangs vertically and the C opens toward the nose.
 // In the deployed rest pose that mouth faces down. The inside arc
 // returns past the equator of the pin, as in gundam_15 / 16.
 const seat=span(36).map(t=>{
   const a=3.938-4.734*t;
   return [b+.797*Math.cos(a),h+.797*Math.sin(a)]
 });
 const path=[[u-1.089,h-.435],[u-.734,h-.937],[u-.208,h-1.165],
   [u+.277,h-1.112],[u+.793,h-.795],[b-1.374,h-.795],
   [b-1.289,h-1.112],[b-1.094,h-1.205],[b-.748,h-1.168],
   [b-.529,h-.904],[b-.514,h-.688],...seat,[b+.514,h-.682],[b+.521,h-.938],
   [b+.652,h-1.046],...span(16).map(t=>{
      const a=-.831+2.411*t;
      return [b+1.153*Math.cos(a),h+1.151*Math.sin(a)]
   }),[u-.484,h+1.095],[u-1.113,h+.476]];
 side(p,'graphite',path,0,1.998,.056,[bore(u,h,.846)]);
 tube(p,'iron',0,h,u,1.198,.738,2.327,'x',36);
 for(let s of sides)box(p,'carbon',s*1.031,h+.119,(u+b)/2-.089,.225,.542,b-u-2.001,.064)
}
