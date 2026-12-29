// pp.10–11. Position and orientation of the U-shaped I9 link, split palm
// and grip tab from the 2nd part of Robot Watch, gundam_10 to gundam_13.
import {factory,sub,shape,side,box,tube,cyl,loft,ball,rod,strut,oct,sides,motion,D} from './tools.js';
import {armHome,which,wristChain,wristAxis,ballChain,wristBall} from './joints.js';
import {turn} from './panels.js';
import {pocket} from './pocket.js';
import {stamp} from './marks.js';
const rootZ=[4.443,1.204,-1.542,-4.288];
export const fingerBase=(s,j)=>[s*2.25,-59.53,rootZ[j]];
export const thumbBase=s=>[s*.667,-52.989,4.515];
const proximal=5.376,bend=80.43;
export const fingerPin=(s,j)=>{
  const [x,y,z]=fingerBase(s,j);
  return [x-s*Math.sin(bend*D)*proximal,y-Math.cos(bend*D)*proximal,z]
};
function link(p,s){
  const [x,y]=wristAxis(s);
  ball(p,'graphite',...wristBall,2.185,2.185,2.185,26);
  cyl(p,'graphite',0,-50.062,0,1.456,1.871,'y',1.342,28);
  strut(p,'iron',[0,-50.72,0],[s*1.984,-51.254,0],1.132,3.361,.212);
  // Fork opens toward the palm. The two coaxial pins belong to I5 / I6.
  for(let f of sides){
    const z=f*1.148;
    tube(p,'graphite',x,y,z,1.285,.749,1.198,'z',24);
    strut(p,'graphite',[s*.462,-50.719,z],[s*2.05,-51.749,z],1.237,1.138,.201);
  }
}
function palm(p,s){
  const [x,y]=wristAxis(s);
  // Deep central notch leaves the root free to turn on the wrist axle.
  side(p,'graphite',[[-5.354,-58.021],[-5.627,-57.41],[-5.639,-52.363],[-5.261,-51.777],
    [-1.962,-51.777],[-1.962,-54.58],[1.962,-54.58],[1.962,-51.777],[3.221,-51.777],
    [3.221,-54.531],[4.617,-54.531],[5.577,-55.368],[5.577,-57.51],[5.355,-58.021]],s*1.938,2.456,.095);
  for(const f of sides){
    cyl(p,'iron',x,y,f*1.412,.683,2.103,'z',.675,24);
    box(p,'iron',s*2.864,-53.246,f*3.066,.948,2.665,1.789,.195);
  }
  box(p,'graphite',s*2.667,-53.038,4.529,1.138,2.629,2.331,.179);
  turn(p,'graphite',thumbBase(s),[s,0,0],[[1.163,.461],[1.271,.452],[1.314,.511],
      [1.313,1.381],[1.272,1.74],[0,1.74]],28);
  turn(p,'iron',thumbBase(s),[s,0,0],[[0,1.224],[.507,1.122],[.892,.862],[1.163,.461]],28);
  box(p,'gun',s*.889,-53.239,-3.758,.788,2.746,2.788,.204);
  const lip=side(p,'iron',[[-5.323,-57.487],[-4.934,-57.849],[-2.541,-57.849],[-1.994,-57.641],
     [2.013,-57.641],[2.554,-57.849],[4.934,-57.849],[5.334,-57.387],[5.334,-56.082],[4.973,-55.676],
     [2.634,-55.676],[2.066,-55.113],[-2.059,-55.113],[-2.584,-55.676],[-4.973,-55.676],[-5.323,-56.082]],s*.779,.52,.084);
  for(let n of sides)pocket(lip,[s*.519,-56.707,n*3.97],[0,-s*90,0],1.125,1.125,.334,
    {wall:'carbon',floor:'graphite',radius:.56,reach:.27,stations:[[.878,.878,.26],[.826,.826,1]]});
  // Slanted key observable in the open-hand photograph, no ink on its face.
  box(p,'graphite',s*.271,-56.384,.112,.667,.853,3.085,.109,[8.45,0,0]);
  box(p,'alloy',-s*.133,-56.384,.112,.216,.69,2.929,.076,[8.45,0,0]);
  for(let z of rootZ){
    // Concave seat. Its opening straddles the arc of the knuckle's neck.
    const pole=[s*.653,.757,0],rings=[[1.397,.434],[1.292,1.075],[.957,1.537],[0,1.54]];
    turn(p,'graphite',[s*2.25,-59.53,z],pole,rings,24);
    turn(p,'iron',[s*2.25,-59.53,z],pole,[[0,1.206],[.421,1.143],[.761,.953],[1.051,.637],[1.146,.417],[1.397,.434]],24);
  }
}
function hingePlate(p,s){
  // Four rectangular notches and the round central boss of I7 / I8.
  side(p,'iron',[[-5.443,-58.353],[-5.443,-52.381],[-5.073,-52.044],[-2.011,-52.044],
    [-2.011,-54.553],[2.011,-54.553],[2.011,-52.044],[4.917,-52.044],[5.443,-52.381],
    [5.443,-58.353]],s*3.664,.546,.086);
  box(p,'graphite',s*4.174,-58.223,0,.304,2.73,10.843,.128);
  for(let z of rootZ)box(p,'iron',s*4.164,-58.469,z,.231,1.929,.927,.112);
  tube(p,'carbon',s*4.006,-55.877,0,1.091,.561,.502,'x');
}
function backPlate(p,s){
  const outer=[[-5.612,-60.159],[-6.242,-59.429],[-6.345,-53.836],[-5.657,-52.287],[-4.47,-51.693],
    [4.473,-51.693],[5.647,-52.287],[6.354,-53.836],[6.255,-59.429],[5.545,-60.159]];
  const m=side(p,'gun',outer,s*4.871,.962,.183);
  for(let f of sides){
    const c=[s*5.352,-59.108,4.257*f],a=[0,90*s,0];
    pocket(m,c,a,.824,1.798,.237,{wall:'iron',floor:'carbon',radius:.162,stations:[[.826,.956,.25],[.775,.944,1]]});
    box(p,'graphite',s*5.206,-59.367,4.257*f,.135,1.036,.484,.059);
    shape(p,'gun',[[1.539,-59.034],[1.755,-53.484],[2.392,-52.566],[4.793,-52.267],
      [5.088,-53.813],[5.088,-59.296],[3.579,-60.016],[2.007,-59.703]].map(([u,v])=>[s*u,v]),f*6.158,.597,.12);
  }
  stamp(p,'す','手背两道凹口之间',[s*5.352,-58.841,0],[0,s*90,0],{base:['gun'],depth:.13});
}

function finger(p,s,j){
  const a=fingerBase(s,j),g=sub(p,a,[0,0,-s*bend]);
  ball(g,'graphite',0,0,0,1.101,1.101,1.101,20);
  cyl(g,'iron',0,-1.142,0,.645,1.07,'y',.638,18);
  loft(g,'graphite',[[-3.944,2.255,2.389,0,0,.207],[-3.819,2.536,2.56,0,0,.168],
    [-1.926,2.529,2.564,0,0,.164],[-1.677,2.416,2.421,0,0,.156],[-1.596,2.268,2.286,0,0,.149]],{smooth:46});
  for(let f of sides){
    const z=f*.933;
    box(g,'graphite',0,-4.149,z,1.824,1.257,.592,.139);
    tube(g,'iron',0,-proximal,z,.956,.422,.586,'z',24)
  }
  // I16 / I17 is a single moulded piece at the three trailing finger bases.
  if(j===1)box(g,'graphite',0,-2.316,-2.742,1.093,.673,5.435,.126);
}
function tip(p,s,j){
  const hinge=fingerPin(s,j),g=sub(p,hinge,[0,0,-s*136]);
  const len=[3.12,3.48,3.205,2.486][j];
  cyl(g,'iron',0,0,0,.855,1.166,'z',.856,24);
  cyl(g,'graphite',0,0,0,.361,2.48,'z',.366,20);
  box(g,'iron',0,-.874,0,1.665,1.518,1.045,.105);
  loft(g,'gun',[[-3.3,1.893,2.11,0,s*.081,.22],[-3.186,2.075,2.29,0,0,.18],[-1.551,2.247,2.35,0,0,.166],[-1.306,2.211,2.337,0,0,.19],[-1.202,1.924,2.164,0,0,.19]],{smooth:34});
  const tip=sub(g,[0,-3.162,0],[0,0,-s*34.2]);
  // One rigid end part, with a second sculpted knuckle and a flat fingertip.
  loft(tip,'graphite',[[-len,1.39,1.647,0,-.195*s,.225],[-len+.125,1.59,1.919,0,-.196*s,.193],
    [-len+.79,1.994,2.246,0,-.078*s,.165],[-.417,2.219,2.36,0,0,.181],
    [-.136,2.104,2.258,0,0,.164],[-.017,1.921,2.015,0,0,.226]],{smooth:37});
  box(g,'iron',s*.291,-3.21,0,1.479,.546,1.783,.087);
}
function thumb(p,s){
 const a=thumbBase(s);
 ball(p,'graphite',...a,1.138,1.138,1.138,22);
 const stages=[[-.42,-52.84,4.473],[-2.227,-52.338,4.363],[-5.54,-52.411,3.728],[-7.636,-54.025,2.729]];
 const pts=stages.map(([x,y,z])=>[x*s,y,z]);
 rod(p,'iron',a,pts[0],.716,.686,20);
 strut(p,'graphite',pts[0],pts[1],2.359,2.451,.392);
 strut(p,'gun',pts[1],pts[2],2.416,2.499,.349);
 ball(p,'iron',...pts[1],1.064,1.071,1.162,18);
 ball(p,'iron',...pts[2],1.053,1.098,1.104,18);
 strut(p,'graphite',pts[2],pts[3],2.339,2.396,.374);
}
export function hand(L,s){
  const P=factory(which(s)+'-arm',armHome(s),wristChain(s));
  const r=s<0,key=which(s)+'Hand',chain=wristChain(s);
  link(L('I9',[0,-6,4],{motion:ballChain(s),joint:'腕球嵌入 PC4，叉形座接掌根横轴'}),s);
  palm(P(r?'I6':'I5',[-s*5,-8,0],{joint:'掌心斜榫贴合武器握把，四个球窝容纳指根'}),s);
  hingePlate(P(r?'I7':'I8',[s*5,-10,-4],{joint:'从手背侧夹住指根'}),s);
  backPlate(P(r?'G3':'G4',[s*12,-9,2],{inside:false,joint:'从外侧盖住指根座'}),s);
  const trigger=which(s)+'Index',grasp=which(s)+'Grip';
  const close=[motion(trigger,fingerBase(s,0),'z',s*31.5),motion(grasp,fingerBase(s,1),'z',s*8.21)];
  const fold=motion(key,fingerBase(s,0),'z',s*bend);
  let root;
  for(let j=0;j<4;j++){
    const z=rootZ[j];
    if(j<2)root=P(j===0?(r?'I14':'I15'):(r?'I16':'I17'),[-s*5,-14,j?-3:6],{motion:[close[j],fold,...chain],joint:j?'三指根部一体成型':'食指单独成型'});
    finger(root,s,j);
    const unfold=motion(key,fingerPin(s,j),'z',s*(136-bend));
    const curl=motion(j?grasp:trigger,fingerPin(s,j),'z',s*(j?5.6:-14.71));
    tip(P(r?'I11':'I10',[-s*(13+j*1.36),-16-j*1.57,z*2.66],{motion:[curl,unfold,close[j?1:0],fold,...chain],joint:['食指','中指','无名指','小指'][j]+'末节，短轴夹在叉形指根之间'}),s,j);
  }
  const fan=motion(key,thumbBase(s),'y',s*62);
  const flex=motion(key,thumbBase(s),'z',s*41);
  thumb(P(r?'I13':'I12',[-s*12,-6,11],{motion:[flex,fan,...chain],joint:'拇指经球头接到掌根的单独球窝'}),s)
}
