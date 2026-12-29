// E1 has a projecting tab towards the front. The rear square socket
// in E2 stops at the frame. It is not the seam at the front of the sleeve.
import {panel,span} from './panels.js';
import {D,clamp,sides} from './tools.js';
import {stamp} from './marks.js';
import {pocket} from './pocket.js';
import {caps} from './elbow.js';
const directions=span(128).map(t=>[(t*360-90)*D]);
const row=(w,d,k)=>directions.map(([a])=>{
 const u=Math.cos(a),v=Math.sin(a),r=(Math.abs(u)**k+Math.abs(v)**k)**(-1/k);
 return [u*w*r*.5,v*d*r*.5]
});
const tab=(x,z)=>z>0?clamp((3.593-Math.abs(x))/.749)*1.816:0;
function borders(r,f){
 return r.map(([x,z])=>[x,f(x,z),z])
}
// Inboard and outboard scallops line up with E7 only when extended.
function end(x,z,upper){
 const offset=upper?caps[2]:.346,dy=Math.min(Math.abs(z-offset),Math.abs(z*.861-offset)),r=upper?3.588:3.705;
 const relief=Math.sqrt(Math.max(0,r*r-dy*dy));
 const lip=z<0?clamp((4.826-Math.abs(x))/.711):clamp((4.959-Math.abs(x))/.662);
 // Finish the forward scallop below the first transverse ring. The
 // old lip crossed that ring at the front, just below the pair of tags.
 if(upper)return Math.max(caps[1]+relief,-22.513+(z>0?.634:.17)*(Math.abs(z)/5)**2+(z>0?3.721:3.139)*lip);
 return Math.min(-23.077-relief,-25.493-.239*(Math.abs(z)/5)**2-(z>0?4.427:2.499)*lip);
}
const cross=(outer,w)=>outer.map(([x,y,z])=>[x*(1-w),y,z*(1-w)]);
function cap(parent,upper){
 const middle=(y,w,d,k)=>borders(row(w,d,k),()=>y);
 const collar=upper?borders(row(11.577,11.857,4.229),(x,z)=>end(x,z,true)):
    borders(row(11.772,12.242,3.984),(x,z)=>end(x,z,false));
 const inset=(b,mag,d)=>b.map(([x,y,z])=>[x*mag,y+d,z*mag]);
 const layers=upper?[inset(collar,.982,0),inset(collar,.998,.106),
    middle(-17.546,11.938,12.147,5.901),middle(-14.977,11.924,12.083,5.299),
    middle(-11.284,11.822,11.837,3.234),middle(-9.649,11.737,11.762,2.192),middle(-6.196,11.559,11.542,2.219),middle(-6.022,11.251,11.211,2.216)]:
    [borders(row(13.221,13.489,5.187),(x,z)=>-32.616-tab(x,z)),
     borders(row(13.429,13.713,5.28),(x,z)=>-32.433-tab(x,z)),
     middle(-30.519,13.106,13.514,4.946),inset(collar,1.001,-.159),inset(collar,.975,0)];
 return panel(parent,'white',layers,{back:layers.map((r,i)=>cross(r,upper?(i>3?.086:.114):.121)),inner:'ceramic'});
}
function lower(parent){
 // Construct a real four-wall opening, including the small chamfer and
 // step in cross-section. The edge at +/-1.736 is shared with both rims.
 const n=13.416/2,k=5.28,z=13.719/2;
 const edge=Array.from({length:128},(_,i)=>(i-64)*Math.PI/64);
 const p=1.736,mag=(1-(p/n)**k)**(1/k),corner=Math.atan(p/(mag*n));
 const angles=[-Math.PI,-Math.PI+corner,...edge.filter(t=>Math.abs(t)<Math.PI-corner-.021),Math.PI-corner,Math.PI];
 const row=(y,a=1)=>angles.map(t=>{
   // The -π and +π corners share an edge. Use exactly the same X at
   // both endpoints, including on the hidden lip inside the sleeve.
   const u=Math.abs(t)===Math.PI?0:-Math.sin(t),v=Math.cos(t),r=a*(Math.abs(u)**k+Math.abs(v)**k)**(-1/k);
   const x=n*r*u,w=z*r*v;
   return [x,y-(y>-34?tab(x,w):0),w]
 });
 const rows=[row(-48.244,.941),row(-48.035,.983),row(-47.723),row(-39.061),row(-35.61),row(-33.014),row(-32.764,.984)];
 const back=rows.map((r,i)=>cross(r,i<3?.087:.117));
 const panelMesh=panel(parent,'white',rows,{inner:'ceramic',back,hole:(i,j)=>i===3&&(j===0||j===angles.length-2)});
 for(let f of sides){
   pocket(panelMesh,[6.704*f,-46.641,0],[0,90*f,0],.844,2.564,.14,{
     radius:.156,wall:'ceramic',floor:'ceramic',stations:[[.736,.924,.48],[.688,.889,1]]});
 }
}
export function sleeves(U,L,s){
 const r=s<0;
 let p=U('F10',[s*14,2,1],{joint:'从臂根套向肘部，两侧月牙口避让 E7'});
 cap(p,true);
 stamp(p,'お','上臂前下缘',[0,-16.546,6.056]);
 stamp(p,r?'せ':'そ','上臂外侧',[s*5.933,-16.42,.34],[0,90*s,0]);
 p=L('E1',[s*10,1,10],{joint:'前面的小舌朝腕部，嵌进 E2 的上缘'});
 cap(p,false);
 stamp(p,r?'い':'あ','前臂肘盖下方',[s*6.348,-29.24,-1.77],[0,s*94,7*s]);
 p=L('E2',[s*15,-5,3],{joint:'从腕部套入，后方方孔接盾牌组件'});
 lower(p);
 stamp(p,'き','前臂背面方孔下方',[0,-40.729,-6.859],[0,180,0]);
}
