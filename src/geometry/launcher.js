// P.19, step 15. Side stations sampled on the top of sg86 (the other
// photograph is a different version). Longitudinal +Z points at the muzzle.
// The 0.198 mm/px estimate is also checked against the rear view, m111_47.
import {factory,sub,box,shell,loft,shape,side,rod,cyl,tube,ball,sides,motion,D} from './tools.js';
import {panel,span} from './panels.js';
import {pocket} from './pocket.js';
import {stamp} from './marks.js';
export const bazPivot=[0,3.125,6.623],bazArm=[0,-4.207,-12.474];
export const latch=[-5.936,10.54,-25.384];
export const handleSwing=-38.2;
const cy=10.54;
function tubeBack(P){
 const p=P('D1',[0,0,-12],{joint:'后筒插进 K19，右侧开口朝向 K5'});
 // A cut through both walls of the same round sheet. K5 is on the -X
 // side. Split the cells along the two lips of the opening.
 const rows=[[-67.048,3.33],[-64.606,3.33],[-64.471,4.617],[-62.952,4.617],
    [-62.878,4.563],[-62.658,4.563],[-62.571,4.617],[-52.56,4.619],[-37.384,4.619],
    [-26.824,4.617],[-19.49,4.617],[-12,4.616],[-5.116,4.616],[-4.976,4.423],[.068,4.423]];
 const circle=span(56).map(t=>t*Math.PI*2);
 const tubeRows=k=>rows.map(([z,r])=>circle.map(a=>[(r-k)*Math.cos(a),cy-(r-k)*Math.sin(a),z]));
 panel(p,'white',tubeRows(0),{back:tubeRows(.922),inner:'ceramic',hole:(i,j)=>i===9&&j>=24&&j<32});
 side(p,'white',[[-45.085,6.432],[-40.154,2.202],[-36.266,2.795],[-35.13,6.234],[-34.435,6.331]],0,6.692,.104);
 box(p,'white',0,6.548,-52.724,4.542,1.172,21.615,.154);
 for(let s of sides){
   const z0=-62.751;
   for(let f of sides)box(p,'ceramic',s*4.576,cy+.631*f,z0,.133,.398,.701,.056);
   stamp(p,s>0?'G':'B',s>0?'筒口朝左的一面':'筒口朝右的一面',[s*4.619,10.54,s>0?-29.468:-34.207],
      [0,90*s,0],{wrapY:4.617});
 }
}
function mount(P){
 const [x,y,z]=latch;
 let p=P('K5',[-7,5,-6],{inside:false,joint:'内侧方舌嵌入 D1 上的长孔，叉耳容纳 K9 竖销'});
 box(p,'graphite',-3.988,y,-23.161,1.318,2.689,6.716,.329);
 for(let f of sides){
   tube(p,'gun',x,y+1.647*f,z,1.209,.679,.669,'y',28);
   box(p,'gun',-5.33,y+1.676*f,-22.201,1.966,.671,4.563,.164);
 }
 p=P('K9',[-13,5,-6],{inside:false,joint:'绕 K5 轴销翻出，接后腰方孔',motion:[motion('bazClip',latch,'y',-90)]});
 cyl(p,'iron',x,y,z,.617,4.036,'y',.616,32);
 cyl(p,'gun',x,y,z,1.022,2.366,'y',1.02,32);
 box(p,'graphite',x,y,z+2.326,1.789,2.39,4.981,.164);
 box(p,'iron',x,y,z+4.857,2.32,2.438,2.744,.137);
}
function barrel(P){
 const p=P('D2',[0,0,25],{joint:'前筒插进 K19 前端，开口端略向外扩'});
 const g=sub(p,[0,cy,0],[90,0,0]);
 loft(g,'white',[[.236,8.791,8.791],[9.81,8.791,8.791],[10.02,9.365,9.365],
    [12.026,9.381,9.381],[40.973,9.298,9.298],[46.61,9.37,9.37],[50.91,9.683,9.683],
    [53.522,10.156,10.156],[55.441,10.641,10.641],[55.693,10.694,10.694],[55.889,10.53,10.53]],{n:56,wall:.964});
 tube(p,'ceramic',0,cy,16.242,3.39,3.01,29.681,'z',40)
}
function exhaust(P){
 let p=P('K7',[0,0,-31],{inside:false,joint:'十道浅槽朝外，内腔套在 K6 上'});
 const g=sub(p,[0,cy,0],[90,0,0]);
 const sleeve=loft(g,'gun',[[-97.615,9.963,9.963],[-97.458,10.243,10.243],[-90.502,10.251,10.251],[-89.811,10.127,10.127],
    [-89.622,9.79,9.79],[-89.425,8.59,8.59],[-85.693,7.11,7.11],[-83.822,7.059,7.059],[-83.466,6.91,6.91]],{n:60,wall:1.012});
 for(let i=0;i<10;i++){
   const a=i*36*D;
   pocket(sleeve,[5.124*Math.sin(a),-94.349,5.124*Math.cos(a)],[0,36*i,0],.937,4.968,.281,
     {radius:.351,wall:'iron',floor:'graphite',reach:.38});
 }
 p=P('K6',[0,-4,-22],{inside:false,joint:'六枚导流片插入 K7 的后部内孔'});
 tube(p,'iron',0,cy,-93.992,3.914,3.23,5.896,'z',48);
 for(let i=0;i<6;i++){
   const a=sub(p,[0,cy,-93.967],[0,0,60*i]);
   box(a,'graphite',0,1.724,0,.583,3.354,4.552,.088);
 }
 cyl(p,'iron',0,cy,-93.572,.834,5.253,'z',.875,32);
 cyl(p,'graphite',0,cy,-87.03,1.702,8.712,'z',1.473,32);
}
function support(P){
 let p=P('K22',[0,-11,3],{inside:false,joint:'卡在 D1 下方，长边沿后筒延伸，短边靠近弹仓'});
 side(p,'gun',[[-64.044,5.517],[-64.133,-1.617],[-63.154,-1.877],[-62.816,-1.646],[-62.408,3.391],
   [-46.794,3.39],[-40.641,-2.576],[-40.436,-2.61],[-40.432,.771],[-45.803,5.616],[-63.33,5.646]],0,7.157,.138);
 for(const z of [-58.368,-49.833])box(p,'iron',0,4.294,z,7.21,.846,.635,.089);
}
function slot(x,y,w,h){
 const r=h*.497;
 return [1,-1].flatMap(f=>span(6).map(t=>[x+f*((w-h)*.5+r*Math.sin(t*Math.PI)),y-f*r*Math.cos(t*Math.PI)]));
}
function magazine(P){
 let p=P('K21',[-6,-10,-8],{inside:true,joint:'从后侧推入 K8 弹仓'});
 // The long edge is square to D1. The opposite wall tapers toward it.
 for(let i=0;i<5;i++){
   const y=4.951-4.442*i,z=-85.097+i*1.141,w=17.683-i*1.141;
   cyl(p,'graphite',0,y,z+w/2,1.886,w,'z',1.886,36);
   tube(p,'iron',0,y,z+.12,1.973,1.655,1.132,'z',32);
   cyl(p,'alloy',0,y,z+.031,1.616,.394,'z',1.618,32);
   cyl(p,'graphite',0,y,z-.213,.721,.201,'z',.609,28);
 }
 box(p,'iron',0,-3.842,-68.217,4.253,21.028,2.622,.243);
 p=P('K8',[0,-16,-3],{inside:false,joint:'左侧下缘印 X4，五条逐渐收短的圆头凹槽位于两侧'});
 const vents=Array.from({length:5},(_,i)=>slot(-75.282+.555*i,4.99-i*4.442,12.318-i*1.108,1.586));
 const wall=[[-64.913,11.244],[-66.521,12.618],[-82.503,12.618],[-85.798,7.929],[-86.024,6.832],
   [-80.008,-17.529],[-79.726,-17.84],[-67.469,-17.84],[-66.797,-17.46],[-65.097,-15.633],[-64.837,-15.121]];
 const inset=[[-66.537,6.824],[-67.653,8.128],[-80.868,8.178],[-81.956,5.138],[-77.378,-16.233],
    [-68.127,-16.233],[-66.537,-14.398]];
 const rim=[[-66.408,6.907],[-67.593,8.257],[-80.976,8.31],[-82.092,5.139],[-77.473,-16.369],
    [-68.047,-16.369],[-66.408,-14.445]];
 for(const s of sides){
   side(p,'gun',wall,s*4.587,1.712,.103,[rim]);
   side(p,'graphite',inset,s*4.908,.721,.072,vents);
   side(p,'iron',inset,s*4.428,.25,.032);
   for(let i=0;i<5;i++)side(p,'carbon',slot(-75.282+.555*i,4.99-i*4.442,12.333-i*1.108,1.601),s*4.589,.106,.029);
   const b=side(p,'gun',wall,s*3.932,.612,.063);
   tube(p,'gun',s*5.422,10.083,-67.432,1.097,.742,.174,'x',32);
   cyl(p,'iron',s*5.463,10.083,-67.432,.684,.113,'x',.651,32);
   if(s>0)stamp(p,'D','弹仓左侧下缘',[5.269,-14.991,-72.711],[0,90,0],{base:['graphite'],depth:.166});
 }
 side(p,'graphite',[[-66.426,6.814],[-66.711,-15.431],[-68.093,-17.71],[-67.293,-17.688],[-64.967,-14.867],
    [-65.071,6.812]],0,8.113,.15);
 box(p,'gun',0,-17.082,-73.604,8.899,1.586,11.71,.26);
 for(let i=0;i<5;i++){
   box(p,'iron',0,2.761-i*4.442,-84.596+1.14*i,7.413,.279,1.238,.071,[-6,0,0])
 }
 shell(sub(p,[0,cy,0],[90,0,0]),'gun',[[-83.342,10.312,10.312],[-65.018,10.312,10.312]],159,381,.77,38,32);
 tube(p,'graphite',0,cy,-79.392,3.442,1.846,4.912,'z',36);
}

export const loop=[0,16.911,-76.321];
function sight(P){
 let p=P('K10',[0,14,-5],{inside:false,joint:'窄端朝筒口，后端两耳夹住白色支架'});
 box(p,'graphite',0,16.716,-63.146,4.716,1.681,25.396,.252);
 side(p,'gun',[[-82.429,15.961],[-82.429,17.267],[-69.204,17.267],[-67.189,16.737],[-67.189,15.921],[-71.228,15.961],[-71.228,15.961]],0,4.478,.08);
 box(p,'iron',0,16.21,-47.284,3.394,1.809,21.535,.33);
 box(p,'graphite',0,16.436,-45.984,4.112,2.241,3.057,.257);
 for(let s of sides){
   tube(p,'iron',s*2.081,16.776,-45.998,1.146,.77,.163,'x',24);
   cyl(p,'graphite',s*2.091,16.775,-45.998,.721,.127,'x',.718,24);
   box(p,'gun',s*3.044,16.36,-73.783,1.152,1.803,3.447,.156);
   tube(p,'gun',s*3.071,loop[1],loop[2],1.143,.797,1.034,'x',28)
 }
 side(p,'gun',[[-44.144,15.612],[-44.144,17.69],[-39.912,17.69],[-38.536,16.416],[-38.536,15.579]],0,3.558,.123);
 p=P('D4',[0,17,-16],{motion:[motion('sight',loop,'x',-17.691)],joint:'套住 K10 两侧的轴孔，上翻后留出喷口'});
 for(const s of sides){
   const points=[[s*4.44,loop[1],loop[2]],[s*4.44,loop[1],-81.948],
      [s*4.44,16.733,-82.741],[s*4.44,20.19,-87.314],[s*4.44,20.377,-88.116],[s*3.75,20.372,-88.765]];
   points.forEach((p0,i)=>{
     if(i)rod(p,'white',points[i-1],p0,.769,.769,24);
     ball(p,'white',...p0,.769,.769,.769,24)
   });
   cyl(p,'white',3.486*s,loop[1],loop[2],.641,2.116,'x',.647,24);
 }
 cyl(p,'white',0,20.372,-88.765,.785,7.508,'x',.783,32);
}
export function bazooka(){
 const P=factory('bazooka');
 tubeBack(P);mount(P);
 const p=P('K19',[0,6,9],{inside:false,joint:'连接白色前后两筒，底部的长架支承握把横销'});
 tube(p,'gun',0,cy,2.36,5.57,4.58,14.27,'z',48);
 tube(p,'iron',0,cy,9.174,5.591,4.603,.685,'z',48);
 stamp(p,'C','前后筒连接箍，筒口朝左的一侧',[5.57,10.54,2.31],[0,90,0],{base:['gun'],depth:.792,wrapY:5.57});
 // PT37, sg86 (upper) and dp27. The two lands end below the anchor.
 // Each small return runs tangentially round the cylinder to the root.
 const base=[[2.831,5.267],[3.616,5.143],[4.161,5.39],[5.162,7.376],
  [5.098,7.588],[4.464,7.584],[3.348,6.671]];
 const lip=[[3.767,5.32],[4.121,5.316],[4.358,5.492],[5.273,7.308],
   [5.17,7.455],[4.959,7.443],[3.757,5.565]];
 for(const s of sides)for(const z of [-.083,4.721]){
   const half=path=>path.map(([x,y])=>[s*x,y]);
   shape(p,'carbon',half(base),z,2.077,.055);
   shape(p,'gun',half(lip),z,1.649,.052)
 }
 bazookaHandle(P,p);
 barrel(P);exhaust(P);magazine(P);support(P);sight(P)
}
function bazookaHandle(P,p){
  const axle=motion('bazGrip',bazPivot,'x',handleSwing);
  const hole=Array.from({length:24},(_,i)=>{
    const a=i*Math.PI/12;return [9.424+.702*Math.cos(a),1.917+.702*Math.sin(a)]
  });
  side(p,'gun',[[-2.85,5.499],[9.682,5.499],[9.682,3.659],[10.782,2.808],[10.782,1.079],
    [10.361,.662],[7.781,.662],[6.859,1.513],[-.833,1.513],[-2.361,1.992]],0,1.348,.11,[hole]);
  cyl(p,'iron',...bazPivot,.544,3.163,'x',.54,28);
  for(let s of sides){
    for(let z of [.144,4.214])box(p,'graphite',s*3.784,6.005,z,.836,1.629,1.85,.124,[0,0,25*s]);
    const piece=P(s>0?'K3':'K2',[s*9,-9,2],{motion:[axle],inside:false,joint:'夹住 K19 长滑架，前端为横轴，侧槽与掌心定位榫配合'});
    const g=sub(piece,bazArm);
    side(g,'gun',[[-5.234,7.468],[-4.975,8.39],[4.127,8.39],[4.63,7.693],[5.933,7.693],
       [6.238,7.337],[6.193,4.984],[2.41,4.894],[1.625,4.052],[-1.219,-9.191],
       [12.502,-9.191],[13.319,-8.502],[14.424,-8.502],[15.33,-8.502],[21.914,-15.447],[21.611,-15.877],[17.997,-15.872],[12.701,-10.584],
       [7.34,-10.584],[-4.04,-10.584],[-5.121,-9.695],[-4.771,-7.798],[-2.099,4.42],[-2.748,5.263],[-5.212,5.263]],s*.986,1.904,.109,
       [[[-2.849,-4.582],[-1.406,-4.582],[-.59,-.871],[-2.024,-.871]]]);
    // Thinner walls above the finger guard leave room for the fixed centre web.
    const ref=Array.from({length:28},(_,i)=>{
       const a=i*Math.PI/14;return [bazPivot[2]+.726*Math.cos(a),bazPivot[1]+.726*Math.sin(a)]
    });
    side(piece,'gun',[[-7.035,4.653],[-4.122,4.652],[-3.991,4.2],[-1.861,4.212],[-1.451,3.968],[2.875,3.968],[3.245,4.281],
      [5.064,4.281],[5.612,4.008],[7.452,4.008],[7.601,3.719],[7.601,1.982],[2.006,1.982],
      [1.758,1.721],[.524,1.721],[.318,1.983],[-7.035,1.997]],s*1.358,1.138,.071,[ref]);
    side(g,'graphite',[[2.059,4.847],[4.07,4.811],[3.617,3.277],[3.014,3.12],[2.813,2.869],
      [1.191,2.754]],s*.821,1.561,.068);
    box(g,'graphite',s*1.962,-10.295,14.623,.107,.374,2.77,.045,[-18,0,0]);
  }
}
