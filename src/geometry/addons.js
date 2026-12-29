import {sabers,spear} from './blades.js';
import {factory,box,side,flat,cyl,oct,sides} from './tools.js';
import {hammer} from './hammer.js';
import {suit,jacket} from './figures.js';
import {pocket} from './pocket.js';

// P.22, 19(5). The tongue is the male end for Action Base 1.
// 0V7A0063 shows the central rib and the two pairs of lightening recesses.
function adapter(p){
 const lower=flat(p,'graphite',oct(5.131,5.144,.083),3.658,6.506,.134);
 for(let s of sides){
   for(let t of sides)for(let k=0;k<2;k++){
      pocket(lower,[t*1.372,1.979+k*3.011,s*2.572],[0,90-90*s,0],1.198,1.909,.969,
         {wall:'iron',floor:'carbon',radius:.08,reach:.209,stations:[[.94,.973,.099],[.885,.936,1]]})
   }
   box(p,'graphite',0,3.815,s*2.604,1.822,6.709,.832,.088);
   box(p,'gun',0,3.776,s*2.952,.388,6.38,.301,.057);
 }
 // A flat-bottomed U. The throat is open at both ends and along the top.
 const ears=[[-4.191,6.887],[-4.338,7.226],[-4.173,9.314],[-3.472,12.279],
    [-2.397,12.279],[-2.263,11.819],[-2.638,11.454],[-3.018,9.306],
    [-2.763,8.342],[2.763,8.342],[3.018,9.306],[2.638,11.454],
    [2.263,11.819],[2.397,12.279],[3.472,12.279],[4.173,9.314],[4.338,7.226],[4.191,6.887]];
 side(p,'graphite',ears,0,6.631,.14);
 for(let s of sides){
   const wall=side(p,'graphite',[[s*4.251,7.103],[s*4.442,7.679],[s*4.366,9.55],
     [s*3.555,12.322],[s*3.097,12.219],[s*3.165,10.908],[s*3.54,8.247]],0,5.883,.142);
   pocket(wall,[0,9.015,s*4.472],[0,s===1?0:180,0],1.07,1.07,.237,
      {wall:'graphite',floor:'iron',radius:.532,reach:.218});
   cyl(p,'graphite',0,9.015,s*4.265,.356,.121,'z',.359,28);
   box(p,'graphite',0,7.679,3.511*s,5.086,1.312,.519,.179)
 }
}

export function extras(){
 const P=factory('accessories');
 adapter(P('H19',[0,-8,-4],{joint:'上端开口卡在胯下，下方带筋的方榫接入另售的展示支架 1。仅展示转接件'}));
 suit(P('D5',[-12,3,6],{joint:'独立的白色站姿驾驶员，右手屈肘，左臂斜垂。按板件轮廓推定编号'}));
 jacket(P('D24',[12,3,6],{joint:'独立的白色站姿人偶，穿短夹克，左臂夹住文件夹。按板件轮廓推定编号'}))
}
export function addons(){sabers();spear();hammer();extras()}
