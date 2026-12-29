import {carriage} from './cockpit.js';
import {fairing} from './fairing.js';
import {powerplant} from './powerplant.js';
import {tail,primary,noseJoint} from './tail.js';
import {stand} from './coreStand.js';
import {canopyMotion,support,windscreen} from './canopy.js';
import {pocket} from './pocket.js';
import {factory,sub,box,loft,side,sides,slide,at} from './tools.js';

// pp.7–8. Core Fighter uses its own frame: +Z is nose, +Y is canopy.
// For installation the folded assembly is rotated -90° about X. Its underside faces the hatch.
export const coreMount=()=>at(0,133.14,.167,-90,0,0);
export function fighter(){
  const P=factory('core');
  const retract=slide('fold',[0,0,-4.92],5,43);
  const canopy=canopyMotion(),extend={...slide('blockDoor',[0,0,4.26]),follow:'shutter'};
  const body=[noseJoint,primary],cockpit=[extend,retract,...body];
  powerplant(P);tail(P);stand(P);
  fairing(P,body);
  carriage(P,cockpit);
  let p=P('B2',[0,0,24],{motion:cockpit,joint:'装入 D10 前端，顶面凹槽接 H42 仪表罩'});
  const nose=sub(p,[0,0,0],[90,0,0]);
  const skin=loft(nose,'blue',[[29.96,6.32,4.483,.9,0,.098],[30.35,6.418,4.436,.92,0,.103],[36.93,5.13,2.37,1.59,0,.09],[37.4,4.75,2.02,1.59,0,.085]]);
  const tip=skin.geometry.attributes.position;
  for(let i=0;i<tip.count;i++){
    if(tip.getY(i)<30)tip.setY(i,30.205-.408*(tip.getZ(i)+1.234))
  }
  skin.geometry.computeVertexNormals();
  for(let s of sides)for(let i=0;i<2;i++){
    pocket(skin,[s*3.11,31.79,.28+i*.87],[0,s*90,0],.259,1.924,.34,{
      radius:.041,wall:'blueEdge',floor:'deep',stations:[[.87,.98,.108],[.78,.953,1]]
    })
  }
  pocket(skin,[0,31.626,-.968],[14.501,180,0],1.913,1.686,1.205,
     {reach:.21,radius:.086,wall:'navy',floor:'blueEdge'});
  p=P('H42',[0,8,25],{motion:cockpit,inside:true,joint:'前仪表板压入 B2'});
  side(p,'carbon',[[30.198,1.529],[33.557,.632],[34.046,.607],[33.782,.933],[32.654,1.977],
      [30.339,2.921],[30.176,2.811]],0,4.135,.099);
  box(p,'carbon',0,.963,31.568,1.445,1.325,1.181,.092,[-14,0,0]);
  box(p,'carbon',0,1.769,29.394,2.868,.864,1.594,.131,[-14,0,0]);
  box(p,'iron',0,1.693,28.946,2.04,.762,.521,.121,[-14,0,0]);
  p=P('H40',[0,7,13],{motion:[...canopy.arm,...cockpit],joint:'下轴嵌入 D10，上轴接 C1，开舱时向后摆'});
  support(p);
  p=P('C1',[0,13,22],{motion:[...canopy.lid,...cockpit],joint:'由 H40 托起并后移，核心块状态沿机鼻退入蓝罩'});
  windscreen(p);

}
