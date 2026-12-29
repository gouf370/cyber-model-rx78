import {shoulder} from './shoulder.js';
import {elbow,arc,eyes} from './elbow.js';
import {sleeves} from './sleeve.js';
import {hand} from './hand.js';
import {factory,box,loft,shape,side,cyl,tube,sides} from './tools.js';
import {armHome,armChain,elbowPins,which} from './joints.js';

// The centre tongue fits between I1 and I4 (I2 and I3 on the right).
function tongue(p,i){
 const [,y,z]=elbowPins[i],d=i?-1:1;
 tube(p,'graphite',0,y,z,1.622,.788,4.081,'x',36);
 const contour=[[z-1.332,y+d*1.04],[z+1.101,y+d*1.352],[z+1.114,y+d*5.966],
  [z-.401,y+d*6.592],[-2.841,y+d*6.553],[-2.478,y+d*3.325],[z-1.339,y+d*2.926]];
 side(p,'iron',contour,0,3.844,.091);
 box(p,'graphite',0,y+d*2.289,z+1.151,3.891,1.616,.23,.133);
 for(let f of sides){
   const [,h]=eyes[i];
   box(p,'graphite',f*2.252,h,-2.454,.296,.754,3.935,.065);
   box(p,'graphite',f*3.089,h,-4.551,1.799,.69,.508,.075);
   box(p,'graphite',f*4.068,h,-3.014,.319,.724,3.462,.114);
   box(p,'graphite',f*3.211,h,-1.364,1.851,.699,.5,.097);
 }
}
function upper(U){
 const p=U('I36',[0,-2,-7],{joint:'上接 I21 或 I22 立轴，后方开有滑杆导槽'});
 tongue(p,0);
 tube(p,'graphite',0,-8.185,0,3.026,2.177,4.611,'y',40);
 tube(p,'iron',0,-6.268,0,3.182,2.578,.659,'y',40);
 box(p,'graphite',0,-13.094,1.316,7.936,4.874,5.21,.334);
 box(p,'iron',0,-13.397,-1.515,4.333,6.018,4.911,.216);
 for(let f of sides){
   box(p,'iron',f*3.472,-10.207,.991,.984,8.639,4.23,.169);
   for(let n=0;n<2;n++){
     const y=-8.352-4.873*n;
     side(p,'graphite',[[-1.117,y+1.977],[2.644,y+1.977],[3.398,y+1.307],[3.398,y-1.717],[-1.107,y-1.717]],
        f*3.808,.718,.081,[[[.099,y+.981],[2.91,y+.981],[2.91,y+.229],[2.181,y+.229],[2.181,y-.816],[1.044,y-.816],[1.044,y+.211],[.099,y+.211]]]);
   }
 }
 box(p,'graphite',0,-10.31,3.625,5.337,8.565,1.088,.311);
 for(let y of [-8.554,-12.268])box(p,'iron',0,y,4.18,5.919,1.422,.371,.105);
}
function lower(L,s){
 let p=L('I32',[-s*9,3,5],{joint:'连接第二肘轴，伸入前臂架的前端'});
 tongue(p,1);
 box(p,'graphite',0,-36.624,2.454,5.214,5.975,4.212,.349);
 for(let f of sides){
   side(p,'gun',[[-1.079,-31.533],[-1.079,-39.254],[4.55,-39.253],[4.55,-36.72],[3.033,-36.72],[1.686,-31.44]],
     f*3.094,1.738,.109,[[[.313,-33.55],[1.609,-36.889],[.311,-36.898]]]);
 }
 p=L('I33',[0,-4,-4],{joint:'锁合 I32，后部方孔连通 E2，下端承托腕部软套'});
 shape(p,'iron',[[-2.198,-39.42],[2.198,-39.42],[2.198,-35.26],[-2.198,-35.26]],-3.75,3.78,.115,
    [[[-1.596,-38.938],[1.596,-38.938],[1.596,-35.742],[-1.596,-35.742]]]);
 box(p,'carbon',0,-37.34,-1.602,3.814,3.811,.458,.087);
 box(p,'iron',0,-42.71,1.385,8.152,5.915,5.658,.311);
 for(let f of sides){
   box(p,'graphite',f*4.794,-40.43,-.2,1.164,10.83,7.216,.306);
   box(p,'graphite',f*4.439,-39.009,-4.177,.983,8.519,1.516,.211);
   box(p,'graphite',f*3.061,-39.227,-5.085,2.084,8.716,.844,.154);
   for(let i=0;i<3;i++)box(p,'carbon',5.286*f,-38.464-i*2.636,.015,.613,1.922,7.729,.174);
 }
 tube(p,'iron',0,-46.043,0,5.114,3.61,2.353);
 p=L('PC4',[0,-12,-1],{joint:'承托 I9 腕部球轴'});
 tube(p,'rubber',0,-47.578,0,3.383,2.309,3.62);
 p=L('I20',[0,-16,0],{joint:'套住 PC4，方边与 E2 对齐'});
 loft(p,'graphite',[[-49.393,10.34,10.69,0,0,3.4],[-48.71,11.49,11.677,0,0,3.63],[-47.45,11.527,11.644,0,0,3.91]],{wall:1.54,n:32});
}
// pp.10, 11 and 14. The two sides have different elbow cheeks.
export function arms(){
 for(let s of sides){
   const key=which(s)+'-arm',rest=armHome(s);
   const [U,M,L]=[0,1,2].map(i=>factory(key,rest,armChain(s,i)));
   shoulder(s);upper(U);elbow(s,M);lower(L,s);
   sleeves(U,L,s);hand(L,s);
 }
}
