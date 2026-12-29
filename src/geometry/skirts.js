// The white mouldings have an inner return. H43–47 can be removed to
// expose the peg and seat of each raised yellow (or white) block.
import {sub,box,side,shape,flat,loft,rod,cyl,tube,ball,sides,motion,oct,oval,at,V} from './tools.js';
import {crease} from './panels.js';
import {pocket} from './pocket.js';
const rect=(x,y,w,h,b=.18)=>oct(w,h,b/Math.min(w,h)).map(([a,b])=>[a+x,b+y]);
const circ=(x,y,r)=>oval(2*r,2*r,2,28).map(([a,b])=>[a+x,b+y]);
export const hipWing=(s,f)=>[s*10.077,113.276,8.33*f];
export const sideBall=s=>[18.379*s,117.53,0];
// The upright seam on m111_118 steps sideways halfway down. The
// mouldings meet on the chamfer, not on the principal front/side planes.
// Bend the two returns and thin them from the inside near the joint.
const returns={
 front:{x:6.36,z:2.8375,a:.191,b:.633,rx:.499,rz:.741,t:.752},
 side:{x:10.48,z:2.3295,a:.112,b:.456,rx:.519,rz:.65,t:.86}
};
function corner(m,shape,signs){
 const {x,z,a,b,rx,rz,t}=shape;
 const dist=(v,s)=>v.x*s-x;
 const depth=v=>z-v.z-m.position.z;
 crease(m,signs.flatMap(s=>[v=>dist(v,s),v=>dist(v,s)*t-depth(v)*rz]),v=>{
   const s=Math.sign(v.x);
   if(!signs.includes(s))return v;
   const w=Math.max(0,dist(v,s)),thin=Math.min(Math.max(0,depth(v))*rz,w*t);
   v.x-=s*(w*a+thin*rx);v.z-=w*b-thin;
   return v
 })
}
function notch(m,shape,s,u,y){
 const {x,z,a,b}=shape;
 const turn=Math.atan2(b,1-a),nx=Math.cos(turn),nz=Math.sin(turn);
 const pos=d=>[s*(u-(u-x)*a-d*nx),y,z-(u-x)*b+d*nz];
 const e=[0,s*turn*180/Math.PI,0],style={floor:'off',wall:'whiteEdge',radius:.035,reach:.34};
 pocket(m,pos(0),e,.184,1.981,.18,style);
 for(let k of sides){
   const at=pos(.366);at[1]+=k*.907;
   pocket(m,at,e,.547,.163,.171,style)
 }
}
function hingePair(P,s,f){
 const front=f>0,right=s<0,n=front?(right?['A2','E19','H43','H21']:['A1','E18','H44','H20']):(right?['A3','E17','H45','H26']:['A4','E16','H46','H26']);
 const u=s*f,origin=[12.579*s,109.068,15.648*f],angles=[-8.257,(front?0:180)+u*8.24,0];
 const face=p=>sub(p,origin,angles,'YXZ');
 const basis=at(...origin,...angles,'YXZ');
 const pivot=V(0,9.121,-2.369).applyMatrix4(basis).toArray();
 const axis=V(1,0,0).transformDirection(basis).toArray();
 const first=hipWing(s,f),key=front?'skirt':'rearSkirt';
 const lower=motion(key,pivot,axis,front?-44:-31);
 const sideName=right?'右':'左',meta={motion:[lower],side:sideName};
 let p=P(n[3],[s*6,7,f*9],{side:sideName,joint:front?'内侧短轴接 H33，另一端的耳轴卡在前裙内衬中':'弯臂同时支承后裙板和 H47 侧裙座。两片各自有转轴'});
 const root=front?first:[s*13.726,first[1],first[2]];
 cyl(p,'graphite',...root,.926,3.977,'x',.924,32);
 let q=face(p);
 cyl(q,'gun',0,9.121,-2.369,.835,8.21,'x',.837,32);
 tube(q,'graphite',0,9.121,-2.369,1.236,.716,3.842,'x',36);
 const bend=[root[0],root[1],10.335*f],elbow=[pivot[0],root[1],10.99*f];
 rod(p,'iron',root,bend,.73,.679);rod(p,'iron',bend,elbow,.568,.612);rod(p,'iron',elbow,pivot,.649,.761);
 if(!front){
   const ballJoint=sideBall(s);
   flat(p,'graphite',[[13.468,-9.286],[14.852,-9.286],[14.851,-6.121],[17.81,-5.381],[17.81,.694],[16.466,.694],[16.466,-4.465],[13.599,-5.792]].map(([x,z])=>[s*x,z]),113.374,1.695,.113);
   ball(p,'gun',...ballJoint,1.39);
   box(p,'gun',s*17.382,115.577,0,1.086,4.544,1.454,.195);
   cyl(p,'iron',17.914*s,ballJoint[1],0,.704,1.93,'x',.703,28);
 }
 p=P(n[2],[s*9,-4,f*11],{...meta,joint:'上沿两端的轴耳夹住横销。透过下方长孔可见外甲背面'});
 q=face(p);
 const liner=[[-5.671,-6.781],[-4.965,-7.241],[5.32,-5.929],[5.702,-5.483],[5.702,7.249],[5.156,7.738],[-5.323,7.738],[-5.671,7.244]];
 shape(q,'graphite',liner.map(([x,y])=>[u*x,y]),-.577,.902,.119,
   [rect(0,-4.051,5.475,1.174,.24),...sides.map(e=>rect(e*4.172,.54,.847,2.975,.212))]);
 for(let e of sides){
   side(sub(q,[0,4.86,.261]),'iron',[[-1.97,2.882],[-3.442,2.882],[-3.829,3.601],[-3.829,4.932],[-3.452,5.495],[-1.139,5.495],[-.965,2.904]],
         e*3.116,1.394,.095,[circ(-2.63,4.261,1.079)]);
   cyl(q,'gun',e*4.397,-3.988,-1.031,.734,.365,'z',.727,28);
   cyl(q,'steel',e*4.397,-3.988,-1.236,.426,.134,'z',.424,24);
   box(q,'iron',e*4.958,.944,-1.032,.399,5.511,.54,.084)
 }
 box(q,'iron',0,-5.147,-1.071,5.873,.533,.49,.118);
 // The corners of the skirt and the notches at the side are moulded in.
 const outer=[[-7.307,-10.872],[-6.631,-11.322],[-5.334,-11.303],[6.516,-7.743],[11.359,-7.566],
   [11.754,-6.891],[10.608,.336],[9.582,1.173],[8.493,8.291],[8.194,9.173],
   [6.265,9.519],[-6.243,9.519],[-7.132,8.637],[-7.253,6.178]];
 p=P(n[1],[s*14,-5,f*18],{...meta,joint:'窄槽供饰块的方榫穿入，内侧四边包住灰色衬板'});
 q=face(p);
 const m=shape(q,'white',outer.map(([x,y])=>[x*u,y]),1.446,2.783,.178,[rect(0,1.346,5.194,2.48,.337)]);
 corner(m,returns.front,[u]);
 notch(m,returns.front,u,7.863,4.149);
 for(let t of sides){
   box(q,'white',t*6.228,1.073,-.008,.546,11.849,1.963,.171);
   cyl(q,'off',t*5.787,-6.421,.067,.291,.225,'z',.391,24);
 }
 for(let t of sides)box(q,'white',0,8.485*t+(t<0?.058:0),t<0?-.086:.085,10.471,.507,t<0?1.112:.535,.097,t<0?[0,0,u*14.29]:null);
 p=P(n[0],[s*19,4,f*27],{...meta,joint:'方榫穿入裙甲。四周拔模面收窄到正面'});
 q=face(p);
 loft(sub(q,[0,1.346,0],[90,0,0]),'yellow',[[2.891,10.371,10.285,0,0,.048],[3.214,10.56,10.504,0,0,.052],
    [5.642,10.162,10.193,0,0,.055],[6.055,9.423,9.431,0,0,.037]],{smooth:33});
 box(q,'amber',0,1.346,1.685,4.371,1.558,2.582,.124)
}
function flank(P,s){
 const meta={side:s>0?'左':'右',motion:[motion('sideSkirt',sideBall(s),'z',s*29.217)]};
 const face=p=>sub(p,[s*21.67,109.64,0],[-9.38,s*90,0],'YXZ');
 let p=P('H47',[s*11,-6,1],{...meta,joint:'背面夹口扣在 H26 球头上，可单独抬起'});
 let q=face(p);
 shape(q,'graphite',rect(0,1.528,14.416,16.691,.846),-.903,1.238,.156,[circ(0,8.231,1.634),rect(0,-4.612,7.652,1.303),...sides.map(t=>rect(t*5.339,1.031,1.199,4.83))]);
 for(let t of sides){
   box(q,'iron',t*3.813,5.621,-1.481,2.028,2.571,1.388,.327);
   box(q,'iron',t*5.883,-4.266,-1.498,1.842,2.631,.518,.192);
   cyl(q,'steel',t*5.883,-4.245,-1.846,.532,.222,'z',.512,28);
 }
 p=P('E13',[s*20,-1,0],{...meta,joint:'上下交错的边缘对齐前后裙甲的侧缺口'});
 q=face(p);
 const m=shape(q,'white',[[-14.157,-7.61],[-13.507,-8.282],[13.507,-8.282],[14.157,-7.61],
   [14.087,-.469],[14.639,.459],[14.031,7.895],[13.811,8.924],
   [-13.811,8.924],[-14.031,7.895],[-14.639,.459],[-14.087,-.469]],
   1.133,2.393,.163,[rect(0,2.718,5.416,3.322)]);
 corner(m,returns.side,sides);
 for(let e of sides){
   box(q,'white',e*8.977,-.878,-.194,1.253,13.364,2.311,.309);
   notch(m,returns.side,e,13.117,-3.314);
 }
 p=P('E20',[s*27,2,0],{...meta,joint:'方榫从外侧嵌入 E13，纵向凹口靠上'});
 q=face(p);
 const tab=box(q,'white',0,3.458,3.774,8.946,11.633,2.737,.352);
 box(q,'off',0,2.718,1.451,4.531,2.451,2.232,.204);
 pocket(tab,[0,7.768,5.14],[0,0,0],.848,2.477,.262,{floor:'whiteEdge',wall:'seam',radius:.089});
 box(q,'white',0,7.876,4.94,.386,1.978,.207,.057);
}
export function skirts(P){
 for(let f of [1,-1])for(let s of sides)hingePair(P,s,f);
 for(let s of sides)flank(P,s)
}
