// P.11 steps 4(6), 5(5) and p.14 step 6. The shoulder fairing bears on
// the outside of the shoulder block; the pin stays with the torso.
import {factory,sub,box,shape,side,flat,cyl,tube,oct,oval,sides} from './tools.js';
import {armHome,shoulderSwing,armourAxis,trussLift,armourChain,which} from './joints.js';
import {pocket} from './pocket.js';
import {stamp} from './marks.js';
import {turn,panel,span,mix} from './panels.js';
const circle=(x,y,r,n=36)=>oval(r*2,r*2,2,n).map(([u,v])=>[u+x,v+y]);
const rect=(x,y,w,h,c)=>oct(w,h,c/Math.min(w,h)).map(([u,v])=>[u+x,v+y]);
// One U moulding: the face, radiused turn and top are continuous.
// At the inner return a second radius clears the I19 latch. The rim at
// the bottom of either face lies on a slant, independent of the top.
function fairing(p,s){
 const stations=[
   // left / right X, level at both ends, Z, normal at the turn
   [-4.961,6.58,-10.594,-6.94,8.729,0,true],
   [-5.086,6.675,-10.452,-6.734,8.88,0],
   [-5.094,6.758,-10.124,-6.431,8.88,0],
   [-5.143,10.272,5.481,5.481,8.88,0],
   [-5.138,10.33,5.887,5.887,8.88,0]
 ];
 const radius=.713;
 for(const k of span(9)){
   const a=k*Math.PI/2,h=7.095-radius+radius*Math.sin(a);
   stations.push([-5.138,10.33,h,h,8.88-radius+radius*Math.cos(a),a])
 }
 for(let z of [7.917,6.36,3.812,1.444])stations.push([-5.138,10.33,7.095,7.095,z,Math.PI/2]);
 const cols=[0,.155,.334,.558,-.558,-.334,-.155,0];
 const half=(f,inside)=>stations.map(([a,b,j,k,z,d,base])=>cols.map((dx,i)=>{
    const u=i<4?a+dx:b+dx,v=(u-a)/(b-a);
    const edge=(i===0||i===7),r=edge?.145:0;
    let h=mix(j,k,v);
    if(inside){
      if(d===0&&h<=5.887)return [u*s,h>0?h-.641:h,f*7.276];
      return [u*s,5.516+.318*Math.sin(d),f*(6.958+.318*Math.cos(d))]
    }
    return [u*s,h-r*Math.sin(d)+(base&&edge?(i===0?.102:.046):0),f*(z-r*Math.cos(d))]
 }));
 const join=inside=>half(1,inside).concat(half(-1,inside).reverse());
 const top=panel(p,'white',join(false),{flip:s>0,back:join(true),inner:'ceramic'});
 // Analytic normals keep the wide inscription fields dead flat, including
 // the last station before a small bevel. Never smooth across the edge.
 const normals=top.geometry.attributes.normal,rows=2*stations.length;
 for(let i=0;i<rows;i++){
   const f=i<rows/2?1:-1,t=f>0?i:rows-1-i;
   const [, , , , ,a,base]=stations[t];
   for(let j=0;j<cols.length;j++){
     const x=j===0?-.935:j===cols.length-1?.935:0;
     const y=base?-.931:Math.sin(a),z=f*Math.cos(a),l=1/Math.hypot(x,y,z);
     normals.setXYZ(i*cols.length+j,x*s*l,y*l,z*l)
   }
 }
 for(const f of sides){
   box(p,'white',s*-5.074,-1.713,f*7.421,.359,16.413,.652,.121);
   box(p,'white',s*8.131,-.292,f*7.415,.494,12.215,.479,.106,[0,0,-16.122*s]);
   box(p,'white',s*2.421,6.222,f*7.136,15.168,.729,.621,.095);
   // m111_101. The two H-shaped recesses belong to F13. A bare kit
   // has no printed black H or separate metal insert in these positions.
   for(let h of sides)pocket(top,[s*8.571,7.095,f*4.868+h*.555],[-90,0,0],2.227,.242,.219,
       {floor:'off',wall:'whiteEdge',radius:.062,reach:.31});
   pocket(top,[s*8.049,7.095,f*4.868],[-90,0,0],.276,.867,.214,
       {floor:'off',wall:'whiteEdge',radius:.049,reach:.31})
 }
}
export function shoulder(s){
 const key=which(s)+'-arm',r=s<0,rest=armHome(s);
 const P=factory(key,rest,shoulderSwing(s)),Q=factory(key,rest,armourChain(s));
 const [x,high]=armourAxis(s),y=high-trussLift;
 let p=P('PC1',[-s*10,4,1],{joint:'内侧孔接 H24 或 H25，外圈夹在肩座内'});
 tube(p,'rubber',s*-.341,0,0,2.338,1.601,6.418,'x',40);
 tube(p,'rubber',s*-2.939,0,0,2.396,2.247,1.144,'x',36);
 for(let f of sides){
   const outer=f===s;
   p=P(outer?(r?'I22':'I21'):(r?'I25':'I24'),[f*9,3,4*f],{joint:outer?'套住 PC1 外侧，纵向插销接入 I36':'夹住 PC1，外缘定位 I23'});
   const x0=f*1.753;
   tube(p,'graphite',x0,0,0,3.914,2.674,3.457,'x',48);
   for(let n of sides){
     box(p,'gun',x0,-2.633,n*2.873,3.241,2.51,1.857,.213);
     box(p,'iron',x0,-3.806,n*1.813,3.305,1.129,1.771,.193);
     box(p,'graphite',x0,-.712,3.875*n,3.354,2.687,.541,.106);
     tube(p,'iron',x0,-.093,n*3.337,.826,.486,3.415,'x',28);
   }
   box(p,'graphite',x0,-3.678,0,3.327,1.303,4.997,.133);
   if(outer){
     const q=[s*3.443,0,0];
     turn(p,'graphite',q,[s,0,0],[[3.831,0],[3.751,.252],[3.607,.437],[3.413,.497],[2.778,.496],[2.663,.407],[2.657,.241],[0,.241]],48);
     cyl(p,'iron',s*3.753,0,0,1.224,.261,'x',1.267,36);
     for(let n of sides)cyl(p,'gun',s*3.709,-.172,n*1.787,.376,.235,'x',.375,24);
     // The socket of the opposite half stays clear of the long pin.
     cyl(p,'graphite',0,-4.913,0,3.242,1.004,'y',3.177,40);
     cyl(p,'gun',0,-5.554,0,3.347,.307,'y',3.293,40);
     cyl(p,'carbon',0,-7.821,0,1.973,4.558,'y',1.973,32);
     cyl(p,'iron',0,-10.018,0,2.069,.497,'y',2.067,36)
   }
 }
 p=P('I23',[0,7,-5],{joint:'方形衬片遮住肩轴内缘，圆孔对准 PC1'});
 side(p,'graphite',rect(0,-.731,8.36,7.191,.818),-s*3.927,.776,.104,[circle(0,0,2.797)]);
 tube(p,'gun',-s*4.867,0,0,2.356,1.877,1.379,'x',48);
 tube(p,'graphite',-s*4.135,0,0,2.833,2.054,.362,'x',36);
 for(let f of sides)for(let v of sides)tube(p,'iron',-s*4.326,2.597*f,2.604*v,.566,.363,.176,'x',24);
 p=P('F11',[s*9,2,10],{joint:'U 形护套罩在肩关节外缘，沿背面缺口定位'});
 // The inner edge is open. The curved return at the other end covers
 // the far half of the bearing, while leaving the spindle free.
 const sideProfile=[[-5.17,-4.921],[-5.171,3.873],[-5.099,4.359],[-4.886,4.735],[-4.446,4.917],
    [4.423,4.917],[4.874,4.723],[5.097,4.328],[5.167,3.916],[5.167,-4.921]];
 const wall=[...sideProfile, [4.429,-4.921],[4.424,3.762],[4.196,4.034],[3.998,4.136],
   [-3.993,4.136],[-4.244,4.007],[-4.417,3.729],[-4.429,-4.921]];
 // Back clearance under the knuckle of I18.
 side(p,'white',wall,s*.589,8.095,.121);
 const cap=side(p,'white',sideProfile,s*4.634,.977,.119);
 pocket(cap,[s*5.1225,-3.497,.07],[0,s*90,0],.846,2.311,.215,{radius:.108,wall:'whiteEdge',floor:'off'});
 box(p,'white',s*5.012,-3.875,.07,.178,1.438,.359,.048);
 p=P('I18',[-s*7,11,0],{joint:'从内侧套住 I23 的外圆，顶部横轴支承 I19'});
 side(p,'graphite',rect(0,-.565,8.307,7.049,.988),-s*4.912,.943,.128,[circle(0,0,2.557)]);
 tube(p,'graphite',-s*5.547,0,0,3.069,2.477,.398,'x',48);
 tube(p,'iron',-s*5.742,0,0,2.764,2.408,.188,'x',40);
 for(let f of sides){
   for(let v of sides){
     const z=2.807*v,h=2.72*f;
     tube(p,'iron',-s*5.424,h,z,.572,.398,.233,'x',24);
     cyl(p,'graphite',-s*5.462,h,z,.379,.099,'x',.378,24);
   }
   box(p,'iron',-s*4.965,3.273+.5*trussLift,f*3.271,.962,1.326+trussLift,1.498,.174);
   tube(p,'graphite',x,high,f*3.231,1.057,.646,2.065,'z',32);
   tube(p,'gun',x,high,f*2.375,1.084,.651,.337,'z',32);
 }
 cyl(p,'iron',x,high,0,.593,10.683,'z',.594,28);
 const carrier=(...args)=>sub(Q(...args),[0,trussLift,0]);
 p=carrier('I19',[s*4,16,-1],{joint:'三孔桁架的一端扣入 I18，另一端托起 F13 顶板'});
 const mirror=line=>line.map(([u,v])=>[s*u,v]);
 // SG's orthographic shoulders and m111_149: three asymmetric open bays,
 // the notches of the outside upright and a cutout between the top bridges.
 const truss=[[-4.927,-9.361],[-4.997,3.788],[-4.778,4.612],[-4.187,5.079],[-.768,5.079],
   [-.678,4.374],[.529,4.374],[.756,5.401],[6.144,5.401],[6.612,4.841],[7.186,4.841],
   [7.265,4.121],[6.697,4.011],[6.718,2.694],[7.323,2.624],[6.764,-4.416],[6.031,-4.468],
   [5.938,-5.638],[6.144,-5.749],[6.048,-6.616]];
 const tri=[[-3.416,3.029],[-.012,3.029],[-.217,1.165],[-3.188,.688],[-3.416,.854]];
 const rightBay=[[1.455,3.003],[5.669,3.003],[5.256,-4.493],[4.326,-4.566],[.647,.351]];
 const btm=[[-3.499,-1.057],[-.603,-.487],[3.214,-5.637],[-3.452,-7.852]];
 for(let f of sides){
   shape(p,'graphite',mirror(truss),6.611*f,.782,.105,[tri,rightBay,btm].map(mirror));
   const tab=sub(p,[s*1.436,-7.673,f*6.831],[0,0,15.566*s]);
   box(tab,'iron',0,-.072,0,9.504, .389,.424,.086);
   tube(p,'gun',x,y,f*5.145,1.064,.678,1.593,'z',32);
   box(p,'graphite',-s*4.589,4.45,f*5.831,1.254,1.362,.771,.179);
   box(p,'graphite',s*6.707,4.852,f*5.435,1.365,.943,2.092,.135);
 }
 tube(p,'gun',x,y,0,1.023,.684,3.982,'z',32);
 flat(p,'graphite',rect(1.35*s,0,11.329,12.491,.4),5.433,.639,.097,[rect(1.49*s,0,6.825,8.049,.19)]);
 for(let f of sides)box(p,'iron',s*5.766,5.417,f*4.727,2.03,.714,.511,.091);
 p=carrier('F13',[s*6,26,0],{joint:'前后两片在顶端连成一体，开口朝外压入 I19'});
 fairing(p,s);
  // P.23 and the rear photo both read I on the viewer’s left and H on the
  // viewer’s right. This swaps the decorated shoulder in the rear view!
  // Local baselines are parallel to the upper seam. A four-corner fit
  // to m111_08, _10 and the weathered build gives B ~14, H 7.3–8.2.
  const front=[0,0,0],back=[0,180,0];
  if(r){
    stamp(p,'I','右肩前面',[-.918,.758,8.88],front);
    stamp(p,'H','右肩背面',[-3.519,1.467,-8.88],back);
  }else{
    stamp(p,'B','左肩前面上缘',[2.183,4.317,8.88],front);
    stamp(p,'H','左肩前面',[3.511,.984,8.88],front);
    stamp(p,'I','左肩背面',[.918,.758,-8.88],back);
  }
  stamp(p,'く',(r?'右':'左')+'肩顶面',[s*6.01,7.095,.03],[-90,0,s*90],{depth:.25,base:['white']});
}
