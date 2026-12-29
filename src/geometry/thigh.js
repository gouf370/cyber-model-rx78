import {stamp} from './marks.js';
import {pocket} from './pocket.js';
import {D,sides,clamp} from './tools.js';
import {panel,spline,mix} from './panels.js';

// White F5/6, F7/8. A dog-leg in the parting line, a low front lip at the
// hip and two cutaways around the knee. The cap doesn't run into the shells.
const ease=(a,b,u)=>clamp((u-a)/(b-a));
const bevel=(a,b,u)=>{let t=ease(a,b,u);return t*t*(3-2*t)};
export function breeches(s,U){
 for(let f of sides){
   const front=f>0;
   const p=U(s<0?(front?'F5':'F6'):(front?'F7':'F8'),[0,6,17*f],{joint:'前后两片沿折线对合。上口给髋球让位，下方缺口包住膝框和活塞'});
   const stations=spline([[0,7.992,8.532,.08,3.21],[.165,8.197,8.776,.171,3.273],
     [.488,8.663,9.013,.131,3.146],[.746,8.886,9.008,.107,2.984],
     [1,8.451,8.97,.092,2.793]],3);
   const angles=[0,1.5,3.5,6,9,12,15,18,21,25,29,33,37,41,45,49,52,55,57,59,61,63,65,67,69,71,73,75,77,79,81,83,86,90];
   const phi=angles.concat(angles.slice(0,-1).reverse().map(a=>180-a));
   const ring=(a,t,w,d,c,pow,depth,dy=0)=>{
     const v=Math.cos(a*D),u=Math.abs(v)**(2/pow),z=Math.max(0,Math.sin(a*D))**(2/pow);
     let x=Math.sign(v)*u*(w-depth);
     const arc=Math.sqrt(Math.max(0,4.626**2-(z*7.588)**2));
     // The opening is shorter on the back. Carry the return just far
     // enough forward to clear the J13–16 flanges at full knee flexion.
     const outer=bevel(0,.367,t);
     const heel=front?3.057+5.627*(1-bevel(.677,.813,u)):
       3.617+mix(5.486,7.971,outer)*(1-bevel(mix(.628,.679,outer),mix(.754,.776,outer),u));
     const base=Math.max(arc,heel),top=front?30.99+.298*z:30.99+1.851*bevel(.285,.586,z);
     const h=mix(base,top,t)+dy;
     // Split the height at the same stations on both halves, even though
     // the lower cutaways have different depths at centre front and rear.
     const tz=1-bevel(.041,.503,z);
     const jog=tz*(-1.051+1.301*ease(16.122,17.713,h)-.777*ease(29.104,30.675,h));
     x-=Math.sign(x)*(.489*bevel(27.5,31,h)*(1-bevel(.11,.545,z)));
     if(!front)x-=Math.sign(x)*.965*bevel(27.81,31.282,h)*bevel(.726,.91,u)*(1-bevel(.65,.855,z));
     // Relieve just the back/medial corner by the return of the heat hatch.
     if(!front&&s*x<0)x+=s*.268*bevel(23.198,27.624,h)*bevel(.671,.854,u)*bevel(.197,.41,z)*(1-bevel(.651,.802,z));
     if(z<.042)x-=Math.sign(x)*.015;
     return [x,h,(c+jog)*tz+f*((d+f*c-depth)*z+.04*tz)];
   };
   const surface=depth=>{
     let rings=stations.map(([t,w,d,c,pow])=>phi.map(a=>ring(a,t,w,d,c,pow,depth)));
     const edge=(rev)=>phi.map(a=>ring(a,...stations[rev?stations.length-1:0],depth?depth-(rev?.092:0.143):.109,rev?.128:-0.133));
     return [edge(false),...rings,edge(true)]
   };
   const mesh=panel(p,'white',surface(0),{back:surface(.801),inner:'ceramic',flip:!front});
   if(front){
     stamp(p,'え','大腿前甲膝盖上方',[0,10.355,8.754]);
     stamp(p,s<0?'そ':'せ','大腿外侧',[s*8.21,7.44,2.641],[0,87*s,0]);
     for(let b of sides)pocket(mesh,[b*8.605,16.145,.942],[0,b*90,0],1.078,.383,.206,{floor:'whiteEdge',wall:'seam',radius:.093,reach:.535})
   }else stamp(p,'し','大腿背面',[0,23.522,-8.895],[0,180,0]);
 }
}
