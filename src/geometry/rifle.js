// Manual p.18–19, steps 13(1–2) and 14. Compare the top rifle on sg70
// with the loose parts in Robot Watch (2nd article). +Z is the muzzle.
import {toCreasedNormals} from 'three/addons/utils/BufferGeometryUtils.js';
import {factory,sub,box,shell,loft,shape,side,flat,cyl,tube,ball,oval,sides,motion,D} from './tools.js';
import {turn,span} from './panels.js';
import {pocket} from './pocket.js';
import {stamp} from './marks.js';
export const bolt=[-.56,9.934,2.593],clipEnd=[-.56,9.934,-5.014];
export const handlePin=[0,8.204,11.072];
const cy=14.145;
export const telescope=[0,cy,22.75];
export const lug=[0,3.355,4.12];
const bore=(x,y,r)=>oval(2*r,2*r,2,32).map(([a,b])=>[a+x,b+y]);
function grips(P){
 let p=P('K18',[0,-8,-3],{inside:true,joint:'主握把侧槽接掌心凸榫，上沿嵌入 K17 底部'});
 side(p,'gun',[[-15.362,8.746],[-15.047,10.289],[-7.697,10.256],[-7.312,8.813],[7.224,8.813],[7.224,7.721],
    [3.487,7.132],[2.463,6.469],[2.103,5.751],[1.312,3.128],[-.664,-6.572],
    [.411,-7.802],[.068,-8.054],[-4.11,-7.933],[-4.78,-7.09],[-3.814,-2.441],[-1.914,6.823],
    [-2.703,7.194],[-3.105,7.612]],0,3.824,.107,
    [[[-2.13,-1.858],[-.709,-1.858],[.13,1.858],[-1.306,1.858]]]);
 cyl(p,'graphite',0,10.538,-13.306,.739,.747,'y',.697,28);
 p=P('K16',[0,-14,4],{inside:false,joint:'扳机框前端有一根短轴，供 K14 侧转'});
 side(p,'graphite',[[1.573,2.352],[7.533,1.993],[8.424,2.092],[9.087,2.614],[9.524,3.465],
    [9.608,4.021],[9.608,7.547],[8.728,7.547],[8.736,4.093],[8.542,3.383],[8.106,2.866],
    [7.487,2.417],[1.585,2.613]],0,2.089,.035);
 box(p,'graphite',0,8.304,9.117,3.797,3.967,3.274,.16);
 for(let f of sides){
   tube(p,'iron',f*1.891,8.475,8.334,.714,.553,.239,'x',28);
   cyl(p,'gun',f*1.919,8.475,8.334,.542,.148,'x',.548,28);
   box(p,'alloy',f*2.004,8.39,8.367,.081,.166,1.094,.031,[42,0,0]);
 }
 cyl(p,'iron',0,8.204,12.645,.923,4.313,'z',.921,32);
 const handle=motion('grip',handlePin,'z',-86.5);
 p=P('K14',[6,-11,2],{motion:[handle],inside:true,joint:'上孔套在 K16 的前向轴销上，后缘向下收斜'});
 const rib=[[-2.044,10.264],[1.836,10.264],[1.84,5.349],[2.196,5.154],[2.196,-8.814],
    [1.734,-9.206],[-1.738,-9.206],[-2.168,-8.747],[-2.168,5.151],[-2.044,5.324]];
 const wall=shape(p,'iron',rib,13.027,4.126,.136,[bore(0,8.204,1.168)]);
 const pos=wall.geometry.attributes.position;
 for(let i=0;i<pos.count;i++)pos.setZ(i,pos.getZ(i)+Math.max(0,4.81-pos.getY(i))*.115);
 wall.geometry.computeVertexNormals();
 tube(p,'graphite',0,8.204,11.033,1.549,1.02,.226,'z',36);
 for(let i=0;i<4;i++){
   const y=3.582-3.246*i;
   box(p,'gun',0,y,14.819+.089*(10.466-y),4.366,1.055,.857,.119);
 }
 p=P('K13',[-6,-18,6],{motion:[handle],inside:false,joint:'四道凹槽朝外，包住 K14 的前缘'});
 const tip=[[15.451,10.466],[19.152,10.466],[19.664,-7.03],[21.361,-8.449],[21.273,-9.638],[17.244,-9.63]];
 const g=side(p,'gun',tip,0,4.976,.122);
 // Narrow horizontal rebates around the projecting finger ridges.
 for(let i=0;i<4;i++){
   const y=3.582-3.246*i,t=10.466-y,z=17.299+.059*t;
   for(const f of sides)pocket(g,[f*2.488,y,z],[0,f*90,0],3.109-.0612*t,.399,.189,
     {radius:.096,wall:'iron',floor:'carbon',stations:[[.973,.796,.36],[.944,.758,1]]});
 }
}
function receiver(P){
 let p=P('K17',[0,7,0],{inside:true,joint:'后段支承 K11 和 K12，三枚卡齿露在 K20 侧窗内'});
 box(p,'iron',0,11.966,-2.273,4.641,1.825,25.581,.193);
 cyl(p,'iron',0,14.396,-1.92,1.947,26.828,'z',1.947,36);
 cyl(p,'graphite',0,16.631,1.708,2.537,8.833,'z',2.424,40);
 cyl(p,'gun',0,16.637,-6.381,2.522,6.795,'z',2.611,40);
 cyl(p,'iron',0,16.616,-2.804,2.019,.91,'z',2.034,36);
 for(let z of [-9.311,-8.336,-4.747,-3.343,-2.18,2.446,5.133])tube(p,'alloy',0,16.644,z,2.612,2.28,.288,'z',36);
 for(let f of sides){
   for(let j=0;j<3;j++){
     box(p,'steel',2.101*f,15.663+.697*j,5.63,.855,.462,2.081,.068);
     box(p,'iron',2.343*f,14.938,2.418-j*1.735,.834,1.938,.841,.111);
   }
   box(p,'iron',f*2.146,14.471,-6.973,1.013,1.691,3.738,.171);
   box(p,'graphite',f*2.282,14.641,-6.888,.783,1.711,2.043,.083);
   box(p,'iron',f*2.073,15.733,3.209,1.061,1.862,1.848,.102,[25,0,0]);
   tube(p,'alloy',2.627*f,15.687,3.287,.454,.218,.193,'x',20);
   cyl(p,'carbon',2.644*f,15.687,3.287,.215,.109,'x');
 }
 // Inside K20, the two journals are narrower than the visible barrel.
 cyl(p,'graphite',0,cy,14.275,1.772,10.956,'z',1.765,32);
 cyl(p,'iron',0,cy,23.372,1.683,10.832,'z',1.679,36);
 cyl(p,'alloy',0,cy,22.75,1.839,3.419,'z',1.842,36);
 cyl(p,'carbon',0,cy,-17.413,1.373,5.338,'z',1.342,32);
 cyl(p,'gun',bolt[0],10.202,bolt[2],.773,2.348,'y',.772,32);
 p=P('K12',[8,3,-7],{inside:false,joint:'套住 K17 下方立销，翻出后接后腰或盾背',motion:[motion('rackClip',bolt,'y',90)]});
 const [x,y,z]=bolt;
 const hole=bore(x,z,.976);
 const base=[[x-1.145,z-7.911],[x+1.145,z-7.911],[x+1.145,z-4.997],
    [x+1.293,z-4.579],[x+1.293,z+.483],[x+.981,z+1.106],[x+.543,z+1.32],
    [x-.586,z+1.32],[x-1.288,z+.536],[x-1.288,z-4.617],[x-1.145,z-4.963]];
 flat(p,'graphite',base,y,1.587,.096,[hole]);
 tube(p,'iron',x,y,z,1.352,.859,1.686,'y',40);
 box(p,'gun',x,y,z-4.283,1.884,1.786,1.224,.126);
 box(p,'iron',x,y,z-6.349,1.421,1.738,.782,.098)
}

function armour(P){
 let p=P('K20',[0,15,-3],{inside:false,joint:'从上方罩住 K17，两侧保留观察口和三条纵槽'});
 const outside=[[-16.009,8.239],[-16.009,18.541],[-10.949,21.663],[9.808,21.663],[9.808,14.491],
  [19.748,14.491],[19.748,11.158],[10.562,11.158],[10.562,7.742],[5.944,7.742],[4.688,11.238],
  [-5.634,11.238],[-6.737,8.239]];
 const opening=[[-9.359,15.408],[-9.359,18.311],[-6.707,20.307],[6.565,20.307],[6.565,15.408]];
 for(const s of sides){
   const vents=Array.from({length:3},(_,i)=>{
     const z=-14.301+i*1.191;
     return [[z-.406,12.007],[z-.338,14.998],[z-.259,15.178],[z+.275,15.178],
       [z+.387,15.053],[z+.391,12.009],[z+.296,11.856],[z-.259,11.856]]
   });
   side(p,'gun',outside,s*3.527,1.261,.084,[opening,...vents]);
   box(p,'carbon',s*2.819,13.451,-13.134,.177,3.799,3.753,.065);
   for(let i=0;i<3;i++)box(p,'graphite',s*2.947,13.448,-14.301+i*1.191,.146,2.974,.361,.055);
   // Photograph m111_20. With perspective removed the entire F is
   // approximately 1.15 times the width of the opening above.
   stamp(p,s>0?'F':'A',s>0?'枪口朝左的一面':'枪口朝右的一面',[s*4.1575,13.164,-.878],[0,90*s,0]);
 }
 side(p,'gun',[[-15.992,18.578],[-10.959,21.64],[9.837,21.64],[9.837,20.453],
    [-10.49,20.453],[-15.965,17.111]],0,6.476,.082);
 box(p,'graphite',0,17.326,-12.917,6.005,1.533,4.744,.188);
 // Tapered fairing in front of the side hatch, open underneath.
 shell(sub(p,[0,cy,0],[90,0,0]),'gun',[[9.7,5.676,10.419],[10.08,5.69,10.059],
    [18.529,5.83,5.688],[19.619,5.78,5.48]],182,358,.691,30,38);
 for(let z of [20.13,24.938])tube(p,'gun',0,cy,z,3.139,1.939,.588,'z',36);
 box(p,'graphite',0,10.979,22.534,4.757,.51,5.193,.199);
 p=P('K11',[0,0,-15],{inside:false,joint:'空心尾盖压入 K17 的细轴'});
 const cap=loft(sub(p,[0,cy,0],[90,0,0]),'gun',[[-24.059,5.186,5.186],[-23.948,5.558,5.558],
    [-17.877,5.952,5.952],[-17.371,5.944,5.944],[-16.844,5.422,5.422]],{n:52,wall:.927});
 for(let i=0;i<8;i++){
   const a=i*45;
   pocket(cap,[2.889*Math.sin(a*D),-21.497,2.889*Math.cos(a*D)],[0,a,0],.547,4.296,.196,
      {radius:.181,wall:'iron',floor:'graphite',reach:.39});
 }
 cyl(p,'graphite',0,cy,-23.857,1.898,.347,'z',1.929,36);
}
function optics(P){
 const scope=motion('scope',telescope,'z',89.8);
 const [x,y,z]=telescope;
 let p=P('K15',[0,13,5],{inside:false,motion:[scope],joint:'C 形座卡住 K17 的细轴，镜框随座转动'});
 // An open C, with a narrow bridge and a stepped rear boss.
 shell(sub(p,telescope,[90,0,0]),'gun',[[-1.758,5.574,5.574],[1.758,5.574,5.574]],134,406,.816,42,32);
 box(p,'graphite',0,17.876,z,3.143,3.176,3.142,.264);
 const Y=24.196;
 const g=sub(p,[0,Y,z],[90,0,0]);
 loft(g,'gun',[[-2.728,9.556,9.556],[-2.4,10.003,10.003],[1.582,10.063,10.063],[1.712,10.206,10.206],
    [2.433,10.181,10.181],[2.518,9.919,9.919]],{n:60,wall:.776});
 cyl(p,'graphite',0,Y,z-2.267,4.443,.812,'z',4.447,48);
 turn(p,'iron',[0,Y,z-2.428],[0,0,-1],[[2.494,.099],[2.492,.301],[1.463,.364],
    [1.356,.467],[1.341,1.144],[1.197,1.214],[.898,1.211],[.834,.992],[0,.992]],48);
 p=P('A23',[0,14,13],{inside:false,motion:[scope],joint:'一体黄色件压入 K15，中心凸镜与三道径向细槽同向'});
 const lens=sub(p,[0,Y,z],[90,0,0]);
 const surface=loft(lens,'yellow',[[-1.447,7.949,7.949],[-1.362,8.139,8.139],[1.931,8.183,8.183],
   [2.031,8.054,8.054],[2.074,7.896,7.896]],{n:64});
 for(let i=0;i<3;i++){
   const a=60+120*i;
   pocket(surface,[2.488*Math.sin(a*D),2.074,2.488*Math.cos(a*D)],[-90,0,a-180],.131,2.623,.119,
      {radius:.064,wall:'amber',floor:'amber'});
 }
 turn(p,'gold',[0,Y,z+2.017],[0,0,1],[[1.32,0],[1.301,.148],[1.212,.208],[1.096,.208],[1.043,.134],[0,.131]],48);
 ball(p,'yellow',0,Y,z+2.122,1.049,1.049,.446,36)
}
function lugMount(P){
 const p=P('K4',[0,-9,16],{inside:false,joint:'枪管下方的定位销，G13 横眼套住上方的 K17 细轴'});
 const g=sub(p,lug);
 box(g,'gun',0,5.996,18.631,6.682,2.618,5.096,.468);
 cyl(g,'graphite',0,5.97,24.53,1.069,9.061,'z',1.06,32);
 tube(g,'gun',0,5.97,28.173,1.338,1.116,2.967,'z',36);
 cyl(g,'graphite',0,5.97,29.485,1.172,.421,'z',1.074,32);
 for(let f of sides){
   box(g,'iron',2.974*f,7.241,18.568,.947,.909,4.216,.103);
   box(g,'gun',3.057*f,7.789,18.568,.579,.984,3.548,.094);
 }
}
function barrel(P){
  const p=P('K1',[0,0,20],{inside:false,joint:'阶梯枪管插进枪机前端，枪口开槽'});
  const base=sub(p,lug),body=sub(base,[0,10.79,0],[90,0,0]);
  // The short, small-diameter rear spigot passes through the G13 eye.
  const barrel=loft(body,'gun',[[22.73,6.82,6.82],[23.19,7.08,7.08],[24.05,7.08,7.08],[32.25,6.53,6.53],[35.91,6.26,6.26],[36.05,5.97,5.97],[39.13,5.83,5.83],[39.59,4.29,4.29],[43.18,4.29,4.29],[43.34,4.93,4.93],[47.58,5.24,5.24],[47.82,5.58,5.58],[52.77,5.56,5.56]],{n:40,wall:.76});
  for(let s of sides)for(let z of [25.93,30.02]){
    const x=3.531-(z-24.05)*.033;
    pocket(barrel,[s*x,z,0],[0,90*s,90],2.99,.531,.163,{radius:.238,wall:'carbon',floor:'graphite'});
  }
  for(let z of [40.03,41.42,42.58])tube(base,'alloy',0,10.79,z,2.38,1.66,.49,'z',32);
  // Split the end into four curved sectors so each longitudinal slit is
  // open to the bore. A small return softens each slot end.
  const end=[[52.77,5.56,5.56],[52.924,5.56,5.56],[53.235,5.56,5.56],[54.11,5.56,5.56],[60.96,5.09,5.09],[61.57,4.96,4.96],[61.89,4.63,4.63]];
  for(let i=0;i<4;i++){
    const sector=shell(body,'gun',end,90*i+.009,90*i+89.991,.745,14,35);
    const pos=sector.geometry.attributes.position;
    for(let k=0;k<pos.count;k++){
      let x=pos.getX(k),z=pos.getZ(k),y=pos.getY(k),a=Math.atan2(z,x),r=Math.hypot(x,z);
      const range=Math.max(0,Math.min(1,(y-52.77)/.511)),flare=y>61.48?(y-61.48)*.188:0;
      // Normalise the polar angle to this quadrant before applying the end relief.
      const u=((a/(Math.PI/2)-i+4)+4)%4;
      const v=a+(Math.sqrt(1-(1-range)**2)*.175+flare)*(1-2*u);
      pos.setXYZ(k,Math.cos(v)*r,y,Math.sin(v)*r);
    }
    sector.geometry=toCreasedNormals(sector.geometry,34*D)
  }
}
export function rifle(){
 const P=factory('rifle');
 grips(P);receiver(P);lugMount(P);armour(P);barrel(P);optics(P)
}
