// PDF 5 / p.9, step 2(3). The offset pins on one bank drive one floating
// link. The row of three small holes translates on arcs without tipping.
import {box,side,sub,rod,shape,cyl,tube,sides,motion,oval,D} from './tools.js';
const closed=54,swing=-44;
const offset=[-.627,-1.283],a=closed*D;
const dy=offset[0]*Math.cos(a)-offset[1]*Math.sin(a);
const dz=offset[0]*Math.sin(a)+offset[1]*Math.cos(a);
export const shafts=s=>[0,1,2].map(i=>{
 const x=11.57*s,y=140.346+i*2.115,z=13.426;
 return {pivot:[x,y,z],pin:[x-s*3.16,y+dy,z+dz]}
});
export function intake(P,s){
 const sideName=s>0?'左':'右',mounts=shafts(s),[x]=mounts[0].pivot;
 const config=joint=>({side:sideName,joint});
 const holes=mounts.map(({pivot:[,y,z]})=>oval(.932,.932,2,20).map(([u,v])=>[z+u,y+v]));
 function bearing(p,sign){
   const u=x+sign*4.997;
   side(p,'graphite',[[11.208,138.382],[13.439,138.382],[14.032,139.358],[14.088,144.88],
     [13.987,145.762],[11.178,145.762]],u,.629,.031,holes);
   for(const {pivot:[,y,z]} of mounts)tube(p,'carbon',u-sign*.31,y,z,.762,.438,.366,'x',24)
 }
 let p=P(s>0?'H6':'H5',[s*10,-3,7],config('风道后壁与外侧孔板合成 U 形支架'));
 box(p,'graphite',x,142.105,10.638,10.53,8.097,.932,.118);
 box(p,'carbon',x,138.061,12.138,10.63,.394,2.845,.061);
 box(p,'carbon',x,146.134,12.439,10.63,.497,3.406,.071);
 // The projecting bosses at the three pivot holes remain flush against
 // the window walls. Narrow corner ledges bridge to the back plate.
 for(let y of [138.438,145.644])box(p,'graphite',x+s*4.97,y,11.297,.632,.752,1.013,.083);
 bearing(p,s);
 p=P(s>0?'H3':'H4',[s*17,-3,14],config('合拢风道，三孔支承格栅共轴端'));
 bearing(p,-s);
 for(let y of [138.881,145.271])cyl(p,'graphite',x-s*5.038,y,11.794,.432,.936,'x',.406,20);
 const {pivot,pin}=mounts[0];
 // Cancel the rotating frame about the pin, then apply the blade motion.
 // All three offsets are identical, so no interpolation or IK approximation
 // is needed between the open and closed poses.
 p=P(s>0?'H1':'H2',[s*9.46,-16.43,27.161],{
   ...config('三孔分别套入格栅后侧短轴，平行联动'),
   motion:[motion('vents',pin,'x',-swing),motion('vents',pivot,'x',swing)]});
 const lh=mounts.map(({pin:[,y,z]})=>oval(.754,.754,2,20).map(([u,v])=>[z+u,y+v]));
 const [u,v,w]=pin;
 side(p,'graphite',[[w-.53,v-.684],[w+.357,v-.684],[w+.476,v-.392],
      [w+.476,v+4.477],[w+.376,v+4.741],[w-.53,v+4.741]],u,.674,.035,lh);
 for(const {pin} of mounts)tube(p,'carbon',...pin,.548,.352,.879,'x',24);
 for(const [i,{pivot}] of mounts.entries()){
   p=P(s>0?'A24':'A25',[s*(11+i*1.28),8.34*(i-1),20-i],{
     ...config('主轴两端嵌入风道孔板，偏心短轴扣入联动片'),
     motion:[motion('vents',pivot,'x',swing)]});
   const q=sub(p,pivot,[closed,0,0]);
   // Thin front edge and the two shoulders of the thicker axle housing.
   side(q,'yellow',[[-.763,.011],[-.606,-.236],[-.12,-.466],[.31,-.324],[.57,-.242],
     [2.04,-.108],[2.109,-.059],[2.109,.058],[2.049,.122],[.565,.247],
     [.255,.434],[-.21,.448],[-.558,.318],[-.714,.145]],0,8.727,.045);
   cyl(q,'yellow',0,0,0,.456,8.849,'x',.456,24);
   for(let end of sides){
     cyl(q,'yellow',end*4.781,0,0,.351,.833,'x',.351,24);
     cyl(q,'gold',end*5.222,0,0,.352,.083,[end,0,0],.289,24);
   }
   for(const k of [-3.98,-2.38]){
     side(q,'yellow',[[.14,.29],[-.369,.39],[-1.197,-.356],[-1.408,-.42],
       [-1.417,-.861],[-1.325,-1.078],[-.97,-1.01],[-.04,-.398]],s*k,.555,.062);
   }
   cyl(q,'yellow',-s*3.16,...offset,.311,2.046,'x',.311,22);
 }
}
