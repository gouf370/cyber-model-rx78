// Page 9, 2(8). Inner structure visible in gundam_57/58 and m111_147.
// +X is the machine's left. The nozzle is hollow right up to the ball.
import {factory,oct,sub,box,shape,side,rod,cyl,tube,ball,strut,sides,motion} from './tools.js';
import {pocket} from './pocket.js';
import {turn} from './panels.js';
import {stamp} from './marks.js';
const rect=(x,y,w,h)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>[x+u*w/2,y+v*h/2]);
export const rack=s=>[s*14.86,152.909,-15.175];
export const spindle=s=>[s*7.71,142.698,-15.28];
export const swivel=s=>[s*10.42,151.379,-15.28];
export const thrust=s=>[s*7.4,132.484,-14.062];
const axis=[0,-1,0],zero=[0,0,0];
const name=(s,key)=>(s>0?'left':'right')+key;
function frame(p){
  box(p,'iron',0,149.01,-13.99,10.91,10.84,1.642,.16);
  box(p,'graphite',0,147.05,-11.862,4.56,2.321,3.172,.132);
  // Bevelled square hole and a deep receiver with its own rear wall.
  const plaque=(x,y,w,h,r)=>oct(w,h,r/Math.min(w,h)).map(([u,v])=>[x+u,y+v]);
  const recess=shape(p,'graphite',plaque(0,148.963,19.53,6.68,.305),-20.303,1.758,.128,
     [plaque(0,148.949,2.947,2.946,.204)]);
  // A continuous dark return behind the clearance around the raised
  // rectangle. Keep the centre clear for the I28 mounting peg.
  shape(p,'carbon',plaque(0,148.969,20.882,8.081,.28),-20.08,.311,.08,
    [rect(0,148.949,17.737,5.516)]);
  pocket(recess,[0,152.068,-21.182],[0,180,0],2.488,.327,.151,
    {profile:[[-1.061,-.15],[1.061,-.15],[1.244,.15],[-1.244,.15]],reach:.158,wall:'graphite',floor:'iron'});
  shape(p,'carbon',rect(0,148.88,4.302,4.207),-16.993,5.509,.095,[rect(0,148.949,2.953,2.954)]);
  box(p,'slot',0,148.949,-14.431,3.33,3.32,.44,.043);
  shape(p,'graphite',rect(0,148.28,10.841,7.902),-18.63,1.193,.123,[rect(0,148.949,3.024,3.024)]);
  // The two recesses under the top of G10 and the middle barrel.
  cyl(p,'graphite',0,153.55,-17.395,1.29,5.603,'x',1.29,32);
  for(let s of sides){
    shape(p,'iron',rect(s*4.009,153.545,2.807,2.234),-17.134,4.352,.116,
      [rect(s*4.009,153.611,2.337,1.333)]);
    cyl(p,'iron',s*1.951,153.58,-17.385,1.328,.197,'x',1.328,32);
    box(p,'iron',s*7.316,144.083,-19.64,5.289,3.912,.942,.168);
    const [ax,ay]=spindle(s);
    cyl(p,'graphite',ax,ay,-15.625,.942,7.721,'z',.917,32);
    cyl(p,'carbon',ax,ay,-11.717,1.394,.382,'z',1.382,32);
    // A dark annular seam around the raised cap. The diagonal is a cut
    // in the cap, with a drafted wall and a rounded end at either side.
    const q=sub(p,[s*6.604,148.993,-21.298],[0,0,s*45]);
    cyl(q,'rubber',0,0,-.017,2.993,.561,'z',2.976,56);
    turn(q,'graphite',zero,[0,0,-1],[[2.859,.196],[2.827,.472],[2.81,.51],[2.75,.545],[2.683,.546]],56);
    const cap=cyl(q,'graphite',0,0,.026,2.693,1.144,'z',2.7,56);
    pocket(cap,[0,0,-.546],[0,180,0],4.801,.517,.409,
      {wall:'iron',floor:'rubber',radius:.181,stations:[[.98,.817,.118],[.959,.797,.949],[.95,.666,1]]});
    const x=7.4*s;
    box(p,'graphite',x,139.576,-14.733,5.539,2.356,6.075,.246);
    const cheek=box(p,'gun',x,141.128,-19.427,5.535,3.502,1.249,.162);
    pocket(cheek,[x-.97*s,141.61,-20.049],[0,180,0],.829,.829,.243,{radius:.409,wall:'iron',floor:'carbon'});
    const center=thrust(s);
    const g=sub(p,center);
    cyl(g,'graphite',0,4.958,0,2.421,5.267,'y',2.624,32);
    for(let [t,r,h] of [[2.99,2.574,.744],[3.95,2.655,.928],[6.11,2.626,.193]]){
       cyl(g,'iron',0,t,0,r,h,'y',r,32)
    }
    for(let i=-1;i<=1;i++){
       const rib=sub(g,[0,0,0],[0,53*i,0]);
       box(rib,'gun',0,5.413,-2.354,.408,3.92,.821,.067);
    }
    // Pin and the spherical surface visible through the open end of G9.
    cyl(g,'graphite',0,1.778,0,.582,2.582,'y',.711,32);
    ball(g,'graphite',0,0,0,1.253,1.253,1.253,32);
  }
  for(let s of sides)box(p,'iron',s*4.45,140.71,-16.02,1.087,6.641,4.927,.194);
  for(let s of sides)for(let j of [0,1])box(p,'graphite',s*(j+.499),144.711,-19.676,.908,2.241,1.346,.139);
  cyl(p,'graphite',0,144.152,-18.332,.497,11.659,'x',.516,32);
  let g=sub(p,[0,142.54,-17.684],[-32,0,0]);
  shape(g,'graphite',rect(0,-4.535,5.498,9.382),0,1.416,.102,sides.map(s=>rect(s*1.325,-4.724,1.487,7.334)));
  for(let s of sides)box(g,'iron',s*1.344,-4.722,-.248,.59,7.753,1.546,.173);
  box(g,'iron',0,-8.844,.412,5.498,1.708,1.542,.26);
}
function bell(p,s){
  const q=sub(p,thrust(s),[2.5,0,0]);
  // Cross section read from the throat, along three narrow mould grooves
  // and across the rolled rim. Separate stations keep the edge normals crisp.
  const outer=[[1.069,-.909],[1.203,-.934],[1.849,-.934],[2.004,-.901],[2.083,-.799],[2.204,-.138]];
  for(const t of [0,.404,.805]){
    const r=2.235+t*.182;
    outer.push([r,t],[r-.041,t+.044],[r-.027,t+.107],[r+.026,t+.132])
  }
  outer.push([2.996,3.924],[3.019,4.112],[3.015,4.195],[2.985,4.237],[2.932,4.264],[2.731,4.264]);
  turn(q,'gun',zero,axis,outer,48);
  turn(q,'iron',zero,axis,[[2.731,4.264],[2.698,4.238],[2.67,4.173],[2.644,3.891],[1.855,1.102],
    [1.819,1.006],[1.703,.861],[1.594,.818],[1.111,.813]],48);
  const socket=Array.from({length:17},(_,i)=>{
    const z=.813-1.722*i/16;return [Math.sqrt(1.39**2-z*z),z]
  });
  turn(q,'carbon',zero,axis,[[1.111,.813],...socket,[1.069,-.909]],48);
}

function casing(p){
  // Keep the surface cuts in local coordinates until final packing. At
  // y≈145 the bevel/screw cuts would otherwise round repeatedly at float32
  // precision and leave very thin unintended slivers under the adhesive.
  const seat=148.954;
  const border=[[-12.11,141.09],[-12.05,155.78],[-11.61,156.18],[11.61,156.18],[12.05,155.78],[12.11,141.09],[3.03,141.09],[3,143.31],[-3,143.31],[-3.03,141.09]];
  const shell=shape(p,'gun',border.map(([x,y])=>[x,y-seat]),-21.14,1.42,.16,[oct(20.64,7.548,.052)]);
  shell.position.y=seat;
  box(p,'gun',0,156.046,-16.489,23.99,.736,10.384,.126);
  pocket(shell,[0,155.787,-21.85],[0,180,0],6.14,.448,.163,{
    profile:[[-2.847,-.216],[2.847,-.216],[3.098,.212],[-3.098,.212]],
    stations:[[.961,.714,.235],[.954,.632,1]],reach:.211,wall:'gun',floor:'graphite'
  });
  // The ends of the cover turn into a U with a short vertical face at
  // either side of the rolled bell. Only the rear lip stops higher.
  for(let s of sides){
    // Keep a true opening at the side for the linkage, as in gundam_57.
    const profile=[[-19.534,155.92],[-20.83,155.96],[-21.462,154.83],[-21.532,141.15],
      [-18.997,130.021],[-18.882,129.42],
      [-18.28,128.97],[-11.63,128.97],[-11.13,129.49],[-11.19,141.236],[-19.521,142.304]];
    side(p,'gun',profile,s*11.53,1.13,.137);
    // At this end the thin angled back becomes a U around the nozzle.
    const skirt=side(p,'gun',[[-21.76,141.206],[-20.844,141.36],[-17.972,130.058],
        [-18.071,129.794],[-18.795,129.794],[-18.926,130.029]],s*7.621,8.731,.092);
    side(p,'gun',[[-12.04,143.27],[-21.58,143.31],[-21.508,140.94],[-18.73,129.504],[-18.368,128.97],[-11.89,128.97],[-11.54,129.48]],s*3.38,.94,.13);
    pocket(skirt,[s*7.5,132.059,-19.536],[-14.22,180,0],.684,2.432,.152,{wall:'iron',floor:'graphite',radius:.289,stations:[[.761,.924,.485],[.678,.892,1]]});
    pocket(shell,[s*10.31,142.84,-21.85],[0,180,0],1.139,1.139,.216,{radius:.569,wall:'graphite',floor:'iron',stations:[[.87,.87,.388],[.79,.79,1]]});
    cyl(p,'iron',s*10.31,142.84,-21.654,.339,.106,'z',.357,24);
  }
  stamp(p,'の','从背面看主盖右上铭牌',[-7.55,143.68,-21.85],[0,180,0],{depth:.43});
  for(let s of sides)stamp(p,'う',s>0?'左喷口外侧':'右喷口外侧',[s*12.11,132.32,-15.47],[0,s*90,-19*s]);
  side(p,'gun',[[-21.64,143.37],[-20.589,143.41],[-11.74,130.63],[-11.74,129.32],[-12.71,129.32]],0,6.31,.146);
  box(p,'iron',0,129.43,-12.23,1.33,.47,.92,.107);
  box(p,'gun',0,129.23,-12.29,.88,.24,.51,.056);
}

function holder(P,s){
  const axis=spindle(s),tip=swivel(s),meta={side:s>0?'左':'右'};
  const retract=motion(name(s,'Rack'),axis,'z',s*18.48);
  const adjust=motion(name(s,'Rack'),tip,'z',-s*17.43);
  const [x,y,z]=axis,[tx,ty,tz]=tip;
  let p=P(s>0?'I40':'I39',[s*11,5,2],{...meta,motion:[retract],joint:'下方圆孔套入 I37 轴销，上端卡住 I38 球头'});
  tube(p,'iron',x,y,z,1.818,1.042,6.671,'z',36);
  // Fork with two cheeks around the ball. The bridge between them carries
  // the outer cover below the moving pin.
  for(const f of sides){
    const arm=[[6.637,143.932],[9.1,143.844],[11.858,151.086],[11.695,151.957],
      [11.032,152.652],[9.541,152.566],[9.359,151.955]].map(([u,v])=>[u*s,v]);
    shape(p,'iron',arm,z+f*1.636,.683,.076);
    cyl(p,'graphite',tx,ty,z+f*1.187,.884,.228,'z',.859,26);
    strut(p,'graphite',[7.32*s,144.435,z+f*1.934],[9.212*s,151.052,z+f*1.934],.532,.386,.063);
    strut(p,'graphite',[9.08*s,144.105,z+f*1.934],[11.254*s,150.493,z+f*1.934],.493,.365,.061);
  }
  strut(p,'iron',[8.9*s,145.235,z],[10.336*s,149.904,z],1.731,3.228,.114);
  box(p,'graphite',s*11.239,148.289,z,3.876,1.971,2.804,.189);
  p=P('I38',[s*6,12,4],{...meta,motion:[adjust,retract],joint:'圆头夹在剑座上端，短销插入 D3 的剑口'});
  ball(p,'graphite',tx,ty,tz,1.03,1.03,1.03,24);
  const pin=rack(s),q=sub(p,pin,[4,0,-15*s],'ZXY');
  const second=[pin[0]-.336*s,pin[1]-1.253,pin[2]-.087];
  rod(p,'graphite',tip,second,.689,.786,28);
  ball(p,'graphite',...second,1.245,1.238,1.245,30);
  cyl(q,'carbon',0,.299,0,.721,2.424,'y',.704,32);
  cyl(q,'carbon',0,1.574,0,.703,.131,'y',.609,32);
  p=P('G11',[s*17,2,-6],{...meta,motion:[retract],joint:'套上剑座。先取下 D3，再将空座转入背包侧面'});
  // A tapered open pocket. Photographs show that the side facing the
  // backpack is open at the top, allowing the support pin to swing.
  const cheek=[[12.436,142.473],[13.788,142.485],[14.109,142.706],[17.389,152.316],[17.3,152.635],
    [12.756,153.811],[12.386,153.641]].map(([u,v])=>[s*u,v]);
  for(const f of sides)shape(p,'gun',cheek,z+f*3.097,.643,.115);
  box(p,'gun',s*13.194,142.649,z,1.584,.44,5.806,.088);
  const rim=sub(p,[s*15.568,147.628,z],[0,0,-s*18.834]);
  const skin=box(rim,'gun',0,0,0,.52,10.619,6.057,.123);
  pocket(skin,[s*.26,-3.189,.012],[0,s*90,0],.504,2.159,.159,{wall:'iron',floor:'graphite',radius:.215,reach:.22});
  stamp(rim,'か','剑座外侧',[s*.26,2.77,.128],[0,90*s,0],{depth:.193});
  box(p,'gun',s*13.541,147.369,z,.486,3.959,5.793,.108);
}
export function backpack(){
  const P=factory('backpack');
  frame(P('I37',[0,0,8],{joint:'前方矩形插头穿过 B7，接入 H9 背孔'}));
  casing(P('G10',[0,-3,-14],{inside:false,joint:'扣合 I37，露出两枚斜槽圆盘与中央挂孔'}));
  for(const s of sides){
    holder(P,s);
    const tilt=motion(name(s,'Bell'),thrust(s),'x',8.1);
    bell(P('G9',[s*4,-15,-4],{side:s>0?'左':'右',motion:[tilt],inside:true,joint:'喷口套在 I37 球头。演示从朝下到稍向后的俯仰分量'}),s)
  }
}
