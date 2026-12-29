// PDF 4 p.7, 1(3), Robot Watch photos 12–16 show H40 and its two
// pin centres with B1 removed. Opening angles and section radii are estimates.
import {sub,box,side,tube,cyl,rod,oval,sides,slide,motion} from './tools.js';
import {spline,span,panel} from './panels.js';
export const lowerPin=[0,-.68,20.14],upperPin=[0,3.361,19.84];
export function canopyMotion(){
 const arm=motion('canopy',lowerPin,'x',-56.15);
 const top=motion('canopy',upperPin,'x',24.72);
 // When the nose slides down in Block mode the lid stays in the blue
 // sleeve. H40 still turns about its lower pin, with less room to lift.
 const inside=motion('blockDoor',lowerPin,'x',-37);
 const lid=motion('blockDoor',upperPin,'x',18.74);
 return {arm:[arm,inside],lid:[top,arm,lid,inside]}
}
export function support(p){
 const [x,y,z]=lowerPin,[,h,b]=upperPin;
 // Rear link recessed into the blue upper fairing, with double trunnion.
 cyl(p,'carbon',0,y,z,.398,4.17,'x',.398,24);
 side(p,'graphite',[[z+.44,y],[z+.31,h-.476],[b+.36,h+.17],[b+.218,h+.45],
   [b-.412,h+.406],[b-.568,h+.186],[z-.697,y+.014],[z-.43,y-.34]],0,1.25,.065);
 for(let s of sides)rod(p,'carbon',[s*.64,y,z-.315],[s*.64,h-.02,b-.26],.109,.124);
 cyl(p,'steel',0,h,b,.289,3.69,'x',.289,24)
}
export function windscreen(p){
 // Section ordinates from the clear photographs. Angular shoulders on
 // each side, continuous arc over the roof and a jog along the lower edge.
 const rows=spline([
   [20.77,2.082,4.68,2.19,2.348,2.63],[21.01,2.083,4.754,2.12,2.15,2.659],
   [22.93,2.06,4.83,1.878,1.87,2.792],[23.58,2.057,4.817,1.85,1.793,2.862],
   [24.83,2.039,4.716,1.436,1.454,2.921],[25.39,2.021,4.61,1.394,1.41,2.92],
   [27.25,1.991,4.17,1.369,1.405,2.916],[29.44,1.951,3.284,1.327,1.349,2.768],
   [29.8,1.945,3.017,1.301,1.336,2.681]],3);
 const edge=(r,t,s)=>{
   let [z,w,h,b,l,x]=r;
   return [s*(x+(w+.084-x)*t),l+.136+(h-.258-l)*t,z]
 };
 const roof=rows.map(([z,w,h])=>span(10).map(t=>[(2*t-1)*w,h-.061*(2*t-1)**2,z]));
 panel(p,'glass',roof,{back:([x,y,z])=>[x*.978,y-.201,z+.015],wall:'frost'});
 for(let s of sides){
   const cheeks=rows.map(r=>span(3).map(t=>edge(r,t,s)));
   panel(p,'glass',cheeks,{flip:s>0,back:([x,y,z])=>[x-s*.166,y-.063,z+.015],wall:'frost'});
   const shoulder=rows.map(r=>[[r[1]*s,r[2]-.061,r[0]],edge(r,1,s)]);
   panel(p,'glass',shoulder,{flip:s<0,back:([x,y,z],i,j)=>[x-(j?.166:.043)*s,y-(j?.063:.201),z+.015],wall:'frost'});
   // Narrow folded edges hold a line of reflection on the clear styrene.
   for(let j=1;j<rows.length;j++){
     const corner=([,w,h],k)=>[s*(w+.032),h-.074,rows[k][0]];
     const a=corner(rows[j-1],j-1),b=corner(rows[j],j);
     rod(p,'frost',a,b,.041,.041,8);
     const start=edge(rows[j-1],0,s),end=edge(rows[j],0,s);
     rod(p,'frost',start,end,.049,.049,8)
   }
   // The rear clevis belongs to the clear canopy, not the blue fairing.
   const [,y,z]=upperPin;
   side(p,'glass',[[z-.624,y-.293],[z-.615,y+.42],[z+.51,y+.786],[20.86,4.588],
      [21.11,4.401],[21.076,3.067],[20.61,2.886],[z-.326,y-.53]],s*1.33,.873,.047,
      [oval(.759,.759,2,22).map(([a,b])=>[z+a,y+b])]);
   tube(p,'frost',s*1.747,y,z,.486,.323,.176,'x',22)
 }
 // Trapezoid at the front meets H42. The inside face is recessed;
 // the short lower edge is captured between the two side returns.
 const front=span(8).map(t=>{
   const u=t*2-1;
   return [[u*1.95,2.983-.052*u*u,29.799],[u*2.189,2.616,29.949],
       [u*2.403,1.534,29.899]]
 });
 panel(p,'glass',front,{flip:true,hole:(i,j)=>j===1&&i>0&&i<7,back:([x,y,z])=>[x*.989,y,z-.131]});
 // Folded nose and rear return remain attached in isolation.
 for(let i of [0,rows.length-1]){
   const [z,w,h,b,l,x]=rows[i];
   const line=span(10).map(t=>[w*(2*t-1),h-.061*(2*t-1)**2,z]);
   panel(p,'glass',[line,line.map(([x,y])=>[x,y-(i?.384:.208),z+(i?.18:-.036)])],
         {flip:!i,back:([x,y,z])=>[x,y,z+(i?-.159:.135)],wall:'frost'});
 }
}
