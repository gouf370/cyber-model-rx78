// p.9, steps 2(6) and 2(7), bare parts gundam_51 / 52. B6 has the
// T-shaped runner; H11 captures it, with a window behind the upper panel B5.
import {sub,shape,box,side,cyl,rings,sides,motion,slide,D} from './tools.js';
import {stamp} from './marks.js';
import {crease} from './panels.js';
const angle=22.71,d=angle*D,travel=7.708;
const frame=p=>sub(p,[0,121.48,13.765],[angle,0,0]);
export const pivot=[0,146.158,16.444];
export function hatch(P){
 const gate=motion('hatch',pivot,'x',-75);
 const thumb=slide('shutter',[0,travel*Math.cos(d),travel*Math.sin(d)]);
 let p=P('H11',[0,2,18],{motion:[gate],joint:'双侧卡脚扣入 B4，长孔承托 B6 的 T 形滑舌'});
 let g=frame(p);
 const window=[[-1.527,8.693],[1.527,8.693],[1.527,19.397],[-1.527,19.397]];
 const clips=sides.map(s=>[[s*2.81,13.18],[s*3.67,13.18],[s*3.67,15.26],[s*2.81,15.26]]);
 shape(g,'graphite',[[-2.147,8.041],[2.147,8.041],[2.147,12.43],[4.133,12.43],
   [4.133,15.938],[2.147,15.938],[2.147,19.773],[-2.147,19.773],
   [-2.147,15.938],[-4.133,15.938],[-4.133,12.43],[-2.147,12.43]],-1.376,.621,.052,[window,...clips]);
 for(let s of sides){
   box(g,'carbon',s*2.029,12.689,-1.702,.42,8.94,.356,.068);
   box(g,'iron',s*2.143,18.647,-1.772,.41,1.788,.511,.069);
 }
 p=P('B6',[0,-11,24],{motion:[thumb,gate],joint:'将窄舌穿过 H11，沿长孔滑到 B5 后方'});
 g=frame(p);
 shape(g,'blue',[[-3.971,.791],[3.971,.791],[3.971,8.914],[1.349,8.914],
    [1.349,10.903],[-1.349,10.903],[-1.349,8.914],[-3.971,8.914]],-.21,1.218,.072);
 // Shallow pull tab, two guide ribs and the undercut T key.
 box(g,'blue',0,1.244,.544,4.19,.53,.389,.059);
 box(g,'blue',0,10.135,-1.537,2.631,1.38,1.56,.083);
 for(const s of sides)box(g,'blue',s*.936,10.076,.44,.703,1.597,.32,.056);
 box(g,'blue',0,10.188,-2.278,3.748,1.334,.299,.055);

 p=P('B4',[0,1,30],{motion:[gate],joint:'两侧短轴接在胸口，H11 与 B5 扣在框内'});
 for(let s of sides){
   const cheek=side(p,'blue',[[11.592,121.517],[12.451,121.137],[14.93,121.137],[22.169,138.41],
       [22.16,138.73],[16.435,146.64],[14.544,146.64],[13.661,141.81],[12.499,138.86]],s*4.756,1.014,.083);
   crease(cheek,[v=>v.y-138.81],v=>{
      v.z+=s*(Math.max(0,v.y-138.81)*.055+(v.y-138.81)*.0091+.343*Math.max(0,1-Math.abs(v.y-138.81)/7.865)*(s*v.z+.52));return v
   });
   cyl(p,'blue',s*5.603,pivot[1],pivot[2],.356,.739,'x',.348,24);
   stamp(p,'と',s>0?'舱门左侧壁':'舱门右侧壁',[5.232*s,127.41,14.84],[0,90*s,-22*s]);
 }
 // Rolled front arris and the flat trapezoid ending at the hinge seam.
 const plate=[[138.686,5.419,22.116,21.477],[138.812,5.575,22.209,21.42],
   [139.103,5.612,22.122,21.357],[146.507,5.728,16.638,15.479],
   [146.641,5.593,16.471,15.455],[146.726,5.412,16.332,15.576]];
 rings(p,'blue',plate.map(([y,x,z,b])=>[[-x+.128,b],[x-.128,b],[x,b+.134],[x,z-.138],
     [x-.129,z],[-x+.129,z],[-x,z-.138],[-x,b+.134]].map(([w,q])=>[w,y,q])),25);
 g=frame(p);
 box(g,'blue',0,.193,-.089,8.936,.776,2.54,.121);
 box(g,'blue',0,19.098,.715,8.89,.245,1.312,.061);
 for(let s of sides){
   // Low return inside the shell. Locators enter the side slots on H11.
   box(g,'blue',s*3.274,14.234,-2.019,.68,1.797,1.252,.065);
   box(g,'blue',s*3.733,14.234,-2.49,1.548,1.797,.578,.071);
 }
 p=P('B5',[0,5,34],{motion:[gate],joint:'扣入 B4 上方，滑盖收在其后'});
 g=frame(p);
 box(g,'blue',0,14.099,1.062,8.227,9.614,.635,.1);
 for(let s of sides)box(g,'blue',s*4.046,14.112,.81,.187,9.263,.533,.039)
}
