// pp.20–21. In SG's paired comparisons only the left shield is Ver.2.0.
// Its middle ridge goes through the tip of the star. There are no engraved
// diagonal panels on A17. The two round screw heads belong to I26 and I27.
import {stamp} from './marks.js';
import {factory,sub,box,shape,side,flat,cyl,tube,strut,sides,motion,slide,polyhedron,oct,oval,D} from './tools.js';
import {crease,turn} from './panels.js';
import {pocket} from './pocket.js';
const y=43.36,ridge=6.37,hy=31.69,hx=12.047;
const rect=(x,y,w,h,b=.12)=>oct(w,h,b/Math.min(w,h)).map(([u,v])=>[x+u,y+v]);
const circle=(x,y,r,n=40)=>oval(2*r,2*r,2,n).map(([u,v])=>[x+u,y+v]);
const outline=[[13.197,-54.643],[22.046,ridge],[13.593,54.61],[-13.593,54.61],[-22.046,ridge],[-13.197,-54.643]];
const travel=7.401;
export const carriage=[0,-2.156,-6.171],fork=[9.219,carriage[1],-7.879];
export const pegBase=[7.021,carriage[1],-16.641];
export const shackle=[0,-19.583,-6.208],bar=[0,carriage[1]-19.173,-18.705];
export const runout=12.756;
const rail=slide('rail',[0,-runout,0]);
const swivel=motion('bracket',carriage,'z',180);
const straighten=motion('brace',fork,'y',-90);
const cover=rect(0,y,14.407,5.787,.375);
function frame(P){
 const p=P('D22',[0,0,-8],{joint:'D21 在上下导槽里升降，中央长槽容纳 I30，两个侧孔从背面插 I26、I27'});
 const slot=rect(0,-15.584,5.141,41.831,.281);
 const bores=sides.map(s=>circle(s*hx,hy,2.266));
 const cut=[...bores,slot];
 // There is daylight from one side of the window to the other. The T-shaped
 // shutter travels in the central void. Only the thumb tab reaches the back.
 const long=rect(0,29.218,3.023,11.481,.329);
 shape(p,'white',outline,-.962,.546,.068,[cover,long,...cut]);
 shape(p,'white',outline,.959,.55,.069,[cover,...cut]);
 shape(p,'white',outline,0,1.374,.041,[
   [[-7.934,32.212],[-2.327,32.212],[-2.327,21.496],[2.327,21.496],[2.327,32.212],[7.934,32.212],[7.934,47.024],[-7.934,47.024]],...cut]);
 // White window lip on the red face and a second, stepped lip on the rear.
 shape(p,'white',rect(0,y,16.952,8.175,.521),3.102,3.698,.171,[rect(0,y,14.653,6.034,.464)]);
 shape(p,'white',rect(0,y,16.138,7.433,.467),-1.578,.736,.146,[rect(0,y,14.79,6.129,.386)]);
 shape(p,'ceramic',rect(0,29.22,5.7,14.022,.624),-1.337,.282,.06,[rect(0,29.22,5.391,13.67,.521)]);
 shape(p,'white',rect(0,-15.42,10.209,44.721,.724),-1.853,1.363,.11,[rect(0,-15.42,8.753,43.309,.431)]);
 for(let s of sides){
  const bead=(points,t=.413,depth=.553,c='white')=>{
   for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i],z=-1.212-depth*.465;
    strut(p,c,[s*a[0],a[1],z],[s*b[0],b[1],z],t,depth,.063)
   }
  };
  for(let [x,a] of [[12.812,-54.13],[13.212,54.131]]){
   strut(p,'white',[s*x,a,-1.61],[s*21.612,ridge,-1.61],.879,1.608,.128)
  }
  bead([[5.34,54.02],[4.19,50.02]],.876,.8);
  bead([[3.29,48.982],[3.29,47.59]],.865,.761);
  bead([[11.483,49.681],[11.991,49.681],[13.548,38.34],[14.864,35.67]]);
  bead([[11.723,47.51],[9.933,47.51],[9.382,46.79],[9.382,39.62],[10.08,38.85],[13.224,38.85]]);
  bead([[4.98,36.443],[13.886,36.443]],1.025,.745);
  bead([[5.128,26.543],[14.753,26.543]],1.012,.727);
  bead([[15.94,24.331],[9.657,24.331],[8.612,23.349],[8.612,13.44],[9.628,12.386],[18.26,12.386]]);
  bead([[8.71,10.421],[18.972,10.421]],.924,.804);
  bead([[3.014,19.633],[3.014,7.112],[4.183,6.324]],.774,.763);
  bead([[5.237,.866],[19.643,.866]],.786,.841);
  bead([[18.918,-1.762],[10.382,-1.762],[9.315,-2.937],[9.315,-13.529],[10.386,-14.638],[17.075,-14.638]]);
  bead([[8.961,-17.012],[16.53,-17.012]],.811,.863);
  bead([[15.932,-20.883],[9.69,-20.883],[8.781,-21.893],[8.781,-42.83],[9.838,-43.975],[12.469,-43.975]]);
  bead([[3.31,-38.431],[3.31,-48.36]],.772,.722);
  bead([[11.76,-50.128],[4.829,-50.128],[3.387,-53.483]],.763,.703);
  for(let n=0;n<28;n++)box(p,'ceramic',s*3.491,-35.11+n*1.461,-1.398,1.632,.612,.478,.076);
  tube(p,'ceramic',s*6.216,-46.722,-1.437,1.16,.858,.54,'z',28);
  turn(p,'white',[s*9.224,5.953,-1.23],[0,0,-1],[[2.548,-.06],[2.496,.403],[2.376,.562],[2.213,.597],[0,.592]],48);
  for(let j of [-39.2,-34.8,-29.7,-12.32,-5.94,17.563,43.554]){
   const x=(j<-15||j>30?11.164:13.36);
   box(p,'white',s*x,j,-1.631,1.05,1.038,1.023,.116);
  }
  for(let f of sides){
   const tab=sub(p,[s*5.331,51.83*f,1.228]);
   shape(tab,'ceramic',rect(0,0,.967,3.516,.124),.012,.057,.017,[rect(0,0,.686,3.311,.117)]);
   for(let n of sides)box(tab,'off',0,.816*n,.139,.546,1.487,.263,.075);
  }
  stamp(p,s>0?'ひ':'ふ',s>0?'从盾背看左挂钩下方':'从盾背看右挂钩下方',[s*6.391,28.54,-1.235],[0,180,0]);
 }
 for(let s of sides){
  box(p,'white',0,s*54.081,-1.633,25.78,1.076,1.49,.133);
  box(p,'white',0,s*49.831,-1.502,23.197,.688,.838,.069)
 }
 stamp(p,'ち','盾背观察窗下方',[0,37.907,-1.235],[0,180,0]);
 stamp(p,'て','从盾背看滑轨右侧，仅一处',[-5.711,8.718,-1.235],[0,180,0]);
}
function door(P){
 const p=P('D21',[0,-8,-16],{motion:[slide('visor',[0,travel,0])],joint:'沿背面的长孔推上，完全遮住观察窗'});
 const yc=y-travel;
 shape(p,'white',[[-7.574,yc+3.267],[-7.574,yc-3.244],[-1.956,yc-3.244],[-1.956,22.19],
   [1.956,22.19],[1.956,yc-3.244],[7.574,yc-3.244],[7.574,yc+3.267]],0,.918,.099);
 box(p,'off',0,25.49,-.861,2.478,2.657,1.976,.163);
 const tab=box(p,'white',0,25.49,-1.84,2.666,3.14,1.181,.292);
 pocket(tab,[0,25.49,-2.43],[0,180,0],2.29,.36,.222,{floor:'whiteEdge',radius:.097});
 for(let s of sides)box(p,'ceramic',0,yc,s*.519,9.831,.259,.189,.049)
}

// Front facets meet at the ridge instead of inside one another. The narrow
// side planes stop at the square returns around the two cylindrical sockets.
const slope=a=>a>ridge?-.0406:.0389;
const deck=a=>5.528+slope(a)*(a-ridge);
function face(P){
 const p=P('A17',[0,0,9],{joint:'从正面嵌入白色外框，侧翼绕过两枚轴帽，中线开槽安装 A21'});
 const points=[[-11.826,-48.86],[11.826,-48.86],[19.829,ridge],[15.933,28.71],
   [15.49,28.938],[14.651,34.555],[14.862,34.763],[12.269,49.076],[-12.269,49.076],
   [-14.862,34.763],[-14.651,34.555],[-15.49,28.938],[-15.933,28.71],[-19.829,ridge]];
 const slots=[-12.054,-35.794];
 const m=shape(p,'red',points,0,4.26,.117,[rect(0,y,17.754,8.983,.59),
   ...slots.map(t=>rect(0,t,1.247,5.664,.183)),...sides.map(s=>circle(hx*s,hy,2.028))]);
 const rim=(v,s)=>s*v.x-(15.373+(v.y-ridge)*(v.y>ridge?-.118:.101));
 // The ear steps out across the fold at the two outer corners.
 const edge=v=>Math.max(0,Math.abs(v.y-hy)-2.599)*12;
 crease(m,[v=>v.y-ridge,...sides.map(s=>v=>rim(v,s)),...sides.flatMap(s=>[v=>v.y-hy-2.599*s,v=>v.y-hy-2.966*s]),
   ...sides.map(s=>v=>rim(v,s)-edge(v))],v=>{
     const field=deck(v.y),step=Math.min(Math.max(0,rim(v,Math.sign(v.x))),edge(v));
     v.z=1.269+(v.z+2.13)/4.26*(field-1.269-.594*step);return v
   });
 // This additional dry transfer appears on a photographed build, not p.23.
 const a=9.84;
 stamp(p,'A','盾面星徽左上方（作例）',[-6.079,a,deck(a)],[Math.atan(slope(a))/D,0,0],{base:['red'],depth:.451,example:true});
 const g=P('A21',[0,-5,18],{joint:'四尖徽章的两枚舌片插入 A17 中线'});
 const tips=[[0,6.353],[2.146,-14.602],[12.871,-16.731],[2.111,-18.946],[0,-49.755],[-2.111,-18.946],[-12.871,-16.731],[-2.146,-14.602]];
 const low=tips.map(([x,y])=>[x,y,deck(y)+.042]);
 const high=low.map(([x,y,z])=>[x,y,z+.456]),faces=[];
 for(let i=0;i<8;i++){
   const j=(i+1)%8;faces.push([j,i,16],[i,j,j+8,i+8],[8+i,8+j,17])
 }
 polyhedron(g,'gold',[...high,...low,[0,-16.731,6.869],[0,-16.731,deck(-16.731)+.042]],faces);
 for(let q of slots){
  const z=deck(q),b=1.547;
  box(g,'yellow',0,q,(z+b+.247)*.5,.786,5.049,z-b+.247,.078)
 }
}
function hooks(P){
 for(let s of sides){
  const x=hx*s;
  let p=P(s>0?'I26':'I27',[s*12,7,-12],{side:s>0?'左':'右',joint:'从盾背穿过 D22 和 A17 的圆孔，外侧方孔接 K12',
    motion:[motion('hooks',[x,hy,0],'z',s*65)]});
  const q=sub(p,[x,hy,0]);
  tube(q,'graphite',0,0,.661,1.579,.924,5.469,'z',40);
  const h=sub(q,[0,0,deck(hy)-.143],[0,0,51*s]);
  cyl(h,'carbon',0,0,-.621,1.769,1.027,'z',1.744,44);
  // Open-ended diagonal slot in the head, with bevel and a separate bed.
  for(let f of sides){
    const a=Array.from({length:21},(_,k)=>{const u=.114+(Math.PI-.228)*k/20;return [1.637*Math.cos(u),f*1.637*Math.sin(u)]});
    shape(h,'graphite',a,-.122,.369,.062);
  }
  // x runs inward from the hanging lug to either side of the track.
  shape(q,'graphite',rect(0,0,4.891,5.064,.463),-3.664,4.46,.154,[rect(0,0,2.938,2.946,.083)]);
  shape(q,'gun',rect(.092*s,0,3.939,5.374,.13),-1.968,.588,.088,[rect(0,0,2.951,2.979,.078)]);
  box(q,'carbon',-2.101*s,0,-3.743,.792,5.537,4.95,.104);
  for(let [a,b,r1,r2] of [[2.438,6.766,1.63,1.539],[6.766,6.932,1.409,1.409],
      [6.932,8.084,1.535,1.507],[8.084,8.42,1.48,1.337]]){
    cyl(q,'gun',-s*(a+b)/2,0,-3.537,r1,b-a,[-s,0,0],r2,32)
  }
 }
}

function carrier(P){
 let p=P('I30',[0,-4,-19],{inside:false,motion:[rail],joint:'夹在 D22 齿轨上，圆孔承托 I31，底端横轴接 I29'});
 const [,y]=carriage;
 // Captive tab above the plate, two sliding rails, actual aperture at bottom.
 shape(p,'graphite',rect(0,y,8.37,8.429,1.14),-4.427,3.321,.189,[circle(0,y,2.097)]);
 box(p,'graphite',0,y+5.041,-2.739,4.66,2.321,2.135,.273);
 tube(p,'iron',0,y,-2.155,2.41,1.934,1.781,'z',36);
 box(p,'gun',0,-7.149,-3.618,4.743,4.561,2.812,.177);
 shape(p,'graphite',rect(0,-14.851,8.073,11.486,.942),-3.993,2.45,.18,[rect(0,-14.83,3.371,9.321,.67)]);
 for(let s of sides){
   box(p,'carbon',s*2.134,-3.255,-.907,.419,12.119,3.657,.072);
   box(p,'carbon',s*2.023,-14.11,-.907,.782,12.119,3.657,.072);
   box(p,'gun',s*2.012,-8.613,.189,.89,23.159,.871,.17);
   const [,g,b]=shackle;
   side(p,'graphite',[[b-1.464,g+.182],[b-1.352,g+1.684],[b-.965,g+2.415],
    [-5.254,-14.067],[-3.537,-14.113],[-3.431,-20.241],[-4.729,g-1.262],
    [b-.47,g-1.377],[b-1.284,g-.798]],s*2.928,2.717,.124,[circle(b,g,1.023,28)]);
   tube(p,'iron',s*4.382,g,b,1.392,.936,.876,'x',32);
 }
}
function grip(P){
 const [,a,b]=shackle,[,y,z]=bar;
 const p=P('I29',[0,-12,-26],{inside:false,motion:[motion('shieldGrip',shackle,'x',-78),rail],joint:'横轴插入 I30。腕挂时穿过左掌，背挂时向下折回'});
 cyl(p,'iron',...shackle,.808,13.759,'x',.819,30);
 cyl(p,'gun',...bar,1.587,14.661,'x',1.587,36);
 const right=[[5.167,b+.607],[5.167,b-1.392],[6.923,b-2.409],[6.923,z+.461],
     [8.279,z+.353],[8.279,b-1.627],[6.478,b-.322],[6.478,b+.64]];
 for(let s of sides){
  tube(p,'gun',s*5.878,a,b,1.563,.784,1.656,'x',32);
  cyl(p,'graphite',s*7.604,y,z,1.986,1.606,'x',1.98,32);
  const q=sub(p,shackle,[-7.967,0,0]);
  flat(q,'graphite',right.map(([x,t])=>[s*x,t-b]),0,2.971,.155);
  for(let [x,d,r] of [[6.469,.456,1.67],[6.872,.198,1.591]])cyl(p,'graphite',s*x,y,z,r,d,'x',r,36);
 }
}
function adapter(P){
 const [,y]=carriage,[x,,a]=fork;
 let p=P('I31',[0,3,-25],{inside:false,motion:[swivel,rail],joint:'圆柱插入 I30。外侧槽口随转座改变方向，两片支耳夹住 I28'});
 const c=sub(p,carriage);
 // Hollow pivot visible when the bracket is removed from the shield.
 tube(c,'gun',0,0,2.476,1.827,.87,4.861,'z',44);
 tube(c,'graphite',0,0,2.129,1.873,1.596,.731,'z',44);
 shape(c,'graphite',circle(0,0,4.128,60),-1.511,2.91,.213,[
   circle(0,0,.857),...sides.map(s=>Array.from({length:22},(_,i)=>{const a=.243+2.653*i/21;return [2.852*Math.cos(a),s*2.943*Math.sin(a)]}).concat([[-1.747,.701*s],[0,1.849*s],[1.747,.701*s]]))]);
 const lid=cyl(c,'gun',0,0,-2.947,3.869,.673,'z',4.037,56);
 pocket(lid,[0,0,-3.2835],[0,180,24],7.712,.561,.391,{floor:'carbon',wall:'iron',radius:.206,reach:.377});
 for(let s of sides){
   const q=sub(p,[0,y,0]),t=2.678*s;
   flat(q,'graphite',[[2.476,-6.371],[x+.533,-6.371],[x+1.459,-7.218],[x+1.454,-8.53],
     [x+.624,-9.252],[2.543,-9.252]],t,1.291,.119,[circle(x,a,1.059,28)]);
   box(q,'gun',5.721,t+.61*s,-7.767,4.748,.173,.682,.079);
 }
 p=P('I28',[0,9,-31],{inside:false,motion:[straighten,swivel,rail],joint:'横向方榫接 E2。将两截拉直，再旋转 I31，对准 I37 背包插口'});
 const q=sub(p,fork);
 cyl(q,'iron',0,0,0,.869,6.842,'y',.864,34);
 for(let s of sides){
   cyl(q,'graphite',0,s*1.193,0,1.669,1.305,'y',1.683,34);
   box(q,'graphite',.211,s*1.447,-4.565,1.914,.781,7.382,.112)
 }
 box(q,'graphite',.828,0,-4.53,.727,3.446,7.117,.139);
 box(q,'gun',.186,0,-1.752,2.713,3.801,.996,.127);
 const [u,,v]=pegBase;
 side(p,'graphite',rect(v,y,5.779,5.629,1.056),u+2.528,1.148,.171);
 side(p,'gun',rect(v,y,3.945,3.957,.494),u+1.051,2.102,.156);
 // Split square spigot. Keep the two prongs and the open slit visible.
 for(let s of sides)box(p,'graphite',u-1.504,y+s*.714,v,3.243,1.097,2.501,.124);
 box(p,'iron',u-2.573,y,v,.938,2.461,2.511,.118)
}
export function shield(){
 const P=factory('shield');
 frame(P);door(P);face(P);hooks(P);carrier(P);grip(P);adapter(P)
}
