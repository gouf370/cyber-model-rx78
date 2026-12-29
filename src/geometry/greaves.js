import {toCreasedNormals} from 'three/addons/utils/BufferGeometryUtils.js';
// White calf halves, two continuous shin shells and the open-front knee
// fairing. Use shared seam stations, with a narrow gap for each parting line.
import {sides,clamp,box,sub} from './tools.js';
import {pocket} from './pocket.js';
import {stamp} from './marks.js';
import {panel,spline,mix,roundRows} from './panels.js';

const heel=[[.045,-26.661,-9.788],[1.943,-26.707,-9.61],[3.484,-26.877,-8.919],
  [4.671,-27.425,-7.841],[5.664,-29.214,-6.413],[6.724,-31.141,-4.683],
  [7.164,-31.834,-2.934],[7.397,-32.061,-1.07]];
const cut=[[7.526,-31.567,.673],[7.488,-30.047,2.211],[7.082,-26.839,3.314],
  [6.812,-23.615,4.418],[6.531,-20.82,5.44],[6.131,-19.103,6.051]];
const first=[...heel,...cut];
const lapse=(x,y,z)=>[x,y,z];
const grow=([x,y,z],depth,center=0)=>{
  const k=depth/Math.hypot(x,z-center);
  return [x*(1-k),y,z-(z-center)*k]
};
const mapGrid=(grid,fn)=>grid.map((row,i)=>row.map((p,j)=>fn(p,i,j)));
const pair=(row,offset=0)=>row.slice(1).reverse().map(([x,y,z])=>[-x,y,z]).concat(row);
const edge=(row,dy,depth)=>row.map(p=>{let [x,y,z]=grow(p,depth);return [x,y+dy,z]});
function lower(s,L){
 for(let f of sides){
   const front=f>0,p=L(front?'F12':'F9',[0,-12,18*f],{joint:front?'中间的低口容纳 E12 尖端。两边斜口与 G8 之间保留开窗':'后缘有一道窄槽。上口沿两片腿肚的弧形底边扣合'});
   let seam=front?[[0,-25.947,8.274],[1.773,-25.941,8.136],[2.147,-25.646,8.042],
     [3.695,-22.175,7.584],[4.949,-18.955,7.071],[5.442,-18.842,6.79],...cut.slice().reverse(),heel[7]]:heel.map(p=>p.slice());
   seam[0][0]=0;
   const rim=pair(spline(seam.map(([x,y,z],i)=>[x,y-(front&&i<6?0:.279),z+(i===seam.length-1?f*.049:front&&i>=6?.187:0)]),4,.386));
   const upper=rim.map(([x,y,z],i)=>i===0?-Math.PI*.5:i===rim.length-1?Math.PI*.5:Math.atan2(x,Math.abs(z+1.07)));
   const rows=spline([[-50.31,8.933,9.512,.055,3.424],[-47.425,8.61,9.145,-.062,3.49],[-43.671,7.994,8.473,-.123,3.369],
       [-39.787,7.52,7.976,-.375,3.198],[-35.016,7.231,7.553,-.756,2.868]],4);
   const cutout=(a,y,w,d,c,pow)=>{
     const ux=Math.sign(a)*Math.abs(Math.sin(a))**(2/pow),uz=Math.max(0,Math.cos(a))**(2/pow),v=Math.abs(ux);
     const h=y+clamp((-44.775-y)/5.535)**2*(front?.516-1.751*uz:.512-.151*uz);
     const j=.83*clamp((-37.934-y)/2.146);
     return [ux*w,h,c+j*(1-uz)**4+f*(uz*d+.05)]
   };
   let grid=rows.map(row=>upper.map(a=>cutout(a,...row)));
   const transition=rim.map(([x,y,z],i)=>{
     const q=grid.at(-1)[i],k=front?clamp((z-1)/5.79):0;
     return [mix(q[0],x,.58)+.191*k*Math.sin(upper[i]),mix(q[1],y,.56),mix(q[2],z,.58)+k*.311];
   });
   grid.push(...roundRows([grid.at(-1),transition,rim],3,.346).slice(1));
   grid.unshift(edge(grid[0],-.124,.108));grid.push(edge(grid.at(-1),.049,.069));
   const mesh=panel(p,'white',grid,{flip:front,back:([x,y,z],i)=>grow([x,y,z],.823,-1.885*clamp((i-16)/6)),inner:'ceramic'});
   if(front){
     pocket(mesh,[0,-45.396,8.719],[4,0,0],.572,2.372,.237,{wall:'whiteEdge',floor:'ceramic',radius:.093,reach:.547});
     for(const n of sides)pocket(mesh,[n*7.485,-39.46,1.238],[0,n*88,0],1.239,.391,.206,{wall:'whiteEdge',floor:'ceramic',radius:.076});
     stamp(p,'き','膝甲尖端下方',[0,-27.543,8.332],[5,0,0]);
     stamp(p,s<0?'そ':'せ','胫甲下缘外侧',[s*8.372,-48.924,4.182],[0,s*81,12*s])
   }else{
     pocket(mesh,[0,-48.35,-9.284],[-4,180,0],.48,2.861,.235,{wall:'seam',floor:'off',radius:.083});
     stamp(p,'に','小腿背面近踝口',[-s*2.39,-48.18,-9.237],[-4.5,180+1.47*s,0,'YXZ'],{base:['white'],depth:.293})
   }
 }
}
// Medial and lateral skins. Preserve the folded return at the top, an
// interrupted vertical seam on the rear, and the short blind slot below it.
const curves=[
 first,
 [[.044,-23.252,-10.924],[2.535,-23.279,-10.721],[4.638,-23.342,-10.047],[6.328,-23.677,-8.919],
   [7.461,-24.308,-7.211],[8.157,-25.449,-5.413],[8.527,-26.106,-3.563],[8.625,-26.448,-1.588],
   [8.522,-26.368,.386],[8.242,-25.443,1.794],[7.943,-23.779,3.122],[7.434,-21.805,4.395],[6.976,-19.988,5.479],[6.362,-18.261,6.389]],
 [[.043,-18.472,-12.598],[2.953,-18.471,-12.279],[5.509,-18.524,-11.407],[7.544,-18.847,-10.076],
   [8.863,-19.33,-8.253],[9.665,-19.813,-6.218],[10.063,-20.03,-4.07],[10.215,-20.19,-2.013],
   [10.104,-20.168,.325],[9.73,-19.913,2.092],[9.224,-19.326,3.402],[8.588,-18.353,4.564],[7.667,-17.203,5.728],[6.716,-16.188,6.811]],
 [[.043,-13.269,-13.142],[3.061,-13.269,-12.842],[5.83,-13.284,-11.901],[7.994,-13.363,-10.551],[9.467,-13.526,-8.694],
   [10.418,-13.681,-6.653],[10.932,-13.768,-4.323],[11.126,-13.822,-1.98],[10.973,-13.767,.605],
   [10.551,-13.641,2.343],[9.964,-13.325,3.827],[9.185,-12.851,5.048],[8.192,-12.376,6.189],[7.135,-11.648,7.038]],
 [[.044,-9.666,-12.374],[2.831,-9.694,-12.139],[5.498,-9.704,-11.364],[7.491,-9.621,-10.295],[8.964,-9.491,-8.474],
   [9.837,-9.333,-6.48],[10.397,-9.121,-4.134],[10.568,-9.01,-1.999],[10.401,-8.861,.371],
   [10.035,-8.611,2.249],[9.516,-8.369,3.792],[8.904,-8.094,4.965],[8.137,-7.664,6.076],[7.314,-7.287,6.954]]
];
// The two small peaks can be seen on the loose halves in pt19. The
// line following the lip is a recess in each E moulding. It ends at
// the return and does not separate a third piece of armour.
const crest=[
 [ .044,-8.738,-11.452],[1.009,-8.74,-11.402],[2.047,-8.737,-11.257],
 [3.174,-8.71,-11.096],[3.939,-8.668,-10.812],[4.359,-8.505,-10.712],
 [4.559,-8.182,-10.423],[4.735,-6.798,-9.968],[4.913,-6.347,-9.745],
 [5.23,-5.931,-9.424],[5.689,-5.652,-9.219],[6.129,-5.29,-8.977],
 [6.692,-4.963,-8.569],[7.316,-4.558,-8.041],[7.898,-4.279,-7.448],
 [8.373,-4.065,-6.761],[8.709,-3.982,-5.955]
];
const hood=spline([crest.at(-1),[9.133,-4.197,-4.681],[9.367,-4.448,-3.284],
   [9.314,-4.584,-1.62],[9.126,-4.691,-.077],[8.764,-4.586,1.703],
   [8.334,-3.824,3.126],[8.055,-3.412,4.042],[7.764,-3.008,5.312],[7.469,-2.61,6.336]],4,.395);
function calfNet(){
 const end=crest.concat(hood.slice(1));
 const st=[[0,.511,0],[6,.502,0],[7,.475,.132],[9,.392,1],[12,.647,1],[14,.819,1],
    [16,1.192,1],[21,1.008,1],[26,.941,1],[32,.815,1],[39,.621,1],[46,.411,1],[49,.394,.335],[50,.398,0],[52,.439,0]];
 const lip=end.map((p,j)=>{
   const i=st.findIndex(a=>a[0]>j);
   if(i<1)return st.at(-1).slice(1);
   const a=st[i-1],b=st[i],k=(j-a[0])/(b[0]-a[0]);
   return [1,2].map(t=>mix(a[t],b[t],k))
 });
 const rise=(j,d,h=0)=>{
   const [x,y,z]=end[j],q=clamp((j-6)/4)*clamp((51-j)/22);
   d*=.405+.595*clamp((j-4)/3);
   return grow([x,y-d,z],h-d*(.294+.166*q),-1.885)
 };
 const root=end.map((_,j)=>rise(j,lip[j][0]+.289));
 // Close stations at the inside angle of the fork. Carry them down
 // one section so the triangles on the return never double back.
 const ribs=curves.map(r=>spline(r,4,.474));
 const span=[.044,1.029,2.104,3.254,4.017,4.448,4.731,4.946,5.158,5.524,5.984,6.521,7.071,7.604];
 span.forEach((x,j)=>ribs.at(-1)[j][0]=x);
 const mesh=roundRows(ribs.concat([root]),4,.438);
 const inside=mesh.slice(),depth=mesh.map(()=>0);
 for(const [dy,offset] of [[.123,0],[.074,.022],[.046,.166],[-.036,.166],[-.074,.021],[-.118,0]]){
   const row=h=>end.map((_,j)=>rise(j,lip[j][0]+dy,h*lip[j][1]));
   mesh.push(row(offset));inside.push(row(0));depth.push(offset);
 }
 mesh.push(end);inside.push(end);depth.push(0);
 // One smooth family of sections supports both sides of the step.
 // Width, rear depth and corner exponent are fitted independently
 // from the belly into the raised return. Preserve the E12 joint.
 const skin=(rows,face)=>mapGrid(rows,([x,y,z],i,j)=>{
   const t=(y+13.478)/10;
   const w=11.071-t*(.57+1.296*t),d=11.158-t*(1.059+3.738*t);
   const e=2.312+t*(.236+.506*t),h=z+1.981;
   const u=clamp((y+13.279)/2.97)*clamp((32-j)/8);
   if(!u)return [x,y,z];
   const r=((x/w)**e+Math.abs(h/d)**e)**(-1/e);
   const a=x*mix(1,r,clamp((j-8)/7)),k=u*u*(3-2*u);
   const b=j<15?-d*Math.max(0,1-(a/w)**e)**(1/e):h*r;
   const q=[mix(x,a,k),y,mix(h,b,k)-1.981];
   return face?grow(q,lip[j][1]*depth[i],-1.885):q
 });
 return {mesh:skin(inside,true),inside:skin(inside,false)}
}
function calf(s,L){
 const {mesh,inside}=calfNet();
 for(let n of sides){
   const p=L(n>0?'E5':'E6',[n*19,-3,-4],{joint:'两片沿后侧纵缝对合。上口的双尖角避让 E4，两侧凹线与小腿肚一体成型，后方各有一个窄槽'});
   const gridOf=a=>{
     const rows=mapGrid(a,([x,y,z])=>[x*n,y,z]);
     return [edge(rows[0],-.053,.064),...rows,edge(rows.at(-1),.094,.088)]
   };
   const back=mapGrid(gridOf(inside),q=>grow(q,.841,-1.885));
   const m=panel(p,'white',gridOf(mesh),{flip:n<0,back,inner:'ceramic'});
   m.geometry=toCreasedNormals(m.geometry,.743);
   pocket(m,[n*7.622,-14.483,-10.734],[2,180-n*37.37,0,'YXZ'],3.085,.484,.34,
     {floor:'graphite',wall:'seam',radius:.137,reach:.496});
   if(n===s)stamp(p,s<0?'い':'あ','外侧小腿肚上缘',[s*6.601,-8.15,-10.307],[-21,180-s*30,-s*8,'YXZ']);
 }
}
function cap(L){
 const p=L('E12',[0,1,29],{joint:'一体中空护甲，从前面嵌进 G8。尖端两侧留空，可见深灰内框'});
 const stations=[[-25.428,1.563,9.536,9.347,8.604],[-24.874,1.84,9.978,9.691,8.826],
   [-21.271,3.618,11.662,11.311,8.201],[-18.537,4.928,12.816,12.367,6.69],
   [-14.564,6.213,14.088,13.727,7.122],[-10.063,7.079,14.876,14.437,7.244],
   [-6.047,7.387,14.997,14.713,7.095],[-2.694,7.32,14.793,14.419,7.227],
   [1.997,6.954,13.931,13.683,8.728],[4.804,6.267,12.93,12.746,9.166],
   [8.686,4.162,11.134,11.037,9.712]];
 // Interpolate the outside of the cap first. The turned edge needs
 // extra stops where it follows the circular cover at the lower pivot.
 const data=spline(stations,4,.37);
 const lip=[[-6.047,7.095],[-4.04,6.91],[-2.68,6.624],[-2.498,6.553],
    [-2.341,6.02],[-2.022,4.116],[-1.91,3.996],[-1.554,4.08],[-.925,4.293],
    [-.32,4.375],[.405,4.366],[1.146,4.238],[1.321,4.215],[1.573,4.332],
    [2.954,7.755],[3.34,7.976],[4.804,8.574],[8.686,9.396]];
 const rows=data.slice();
 for(let [y] of lip){
   const i=data.findIndex(q=>q[0]>y);
   if(i<1||data.some(q=>Math.abs(q[0]-y)<1e-3))continue;
   const a=data[i-1],b=data[i];
   rows.push(a.map((v,j)=>mix(v,b[j],(y-a[0])/(b[0]-a[0]))))
 }
 rows.sort((a,b)=>a[0]-b[0]);
 for(const row of rows){
   const y=row[0],i=lip.findIndex(q=>q[0]>=y);
   if(i<1)continue;
   const a=lip[i-1],b=lip[i];
   row[4]=mix(a[1],b[1],(y-a[0])/(b[0]-a[0]))
 }
 const cross=([y,w,z,t,edge],k,inside)=>{
   // The lip climbs up the outside of E12. Taper its inner return
   // at the point, where the two ribs on G8 pass under the cut-outs.
   const rise=(inside?.132:1.021)*clamp((4-Math.abs(12-k))/4);
   const corner=k<=12?Math.min(t-.241,10.216+.184*(y+23.616)):
     mix(t-.137,edge,.316);
   const d=inside ? .714-.336*clamp((-y-22.1)/3.328) : 0,outer=w-d*.719;
   const H=t-d;
   return pair([[0,y,z-d],[.56*outer,y,mix(z,t,.39)-d],[.873*outer,y,H+.068],[.963*outer,y,H-.006],
     [outer,y,H-.137],[outer+.012,y+rise,k<=12?Math.min(corner,H-.238):corner-d*.68],
     [outer-.134+clamp((7.151-edge)/2)*.436+clamp((-y-8)/7)*clamp((23+y)/5)*.853,y,edge]]);
 };
 const grid=rows.map((r,i)=>cross(r,i,0));
 const rear=rows.map((r,i)=>cross(r,i,1));
 const m=panel(p,'white',grid,{back:rear,flip:true,inner:'ceramic',flat:false,hole:(k,j)=>k<12&&(j===0||j===11)});
 pocket(m,[0,6.932,11.952],[-24.737,0,0],1.075,2.655,.251,{wall:'whiteEdge',floor:'ceramic',radius:.093,reach:.427});
 const rib=sub(p,[0,6.676,12.074],[-24.737,0,0]);
 box(rib,'ceramic',0,0,-.163,1.013,.155,.218,.035);
}
export function greaves(s,L){lower(s,L);calf(s,L);cap(L)}
