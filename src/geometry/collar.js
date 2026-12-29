// A5: p.9, illustrated step 2(7). Gentle crown, a raised side return
// and a thin recess around the three transverse facets.
import {flat,sides,oval} from './tools.js';
import {pocket} from './pocket.js';
import {panel,span,spline} from './panels.js';
export function collar(p){
 const neck=[[-4.19,-6.128],[4.19,-6.128],[6.39,-3.92],[6.39,3.34],[4.367,5.894],
    [-4.367,5.894],[-6.39,3.34],[-6.39,-3.92]];
 const lip=[[-8.76,-7.22],[8.76,-7.22],[9.84,-5.78],[9.84,5.7],[8.01,7.711],
   [-8.01,7.711],[-9.84,5.7],[-9.84,-5.78]];
 const frame=flat(p,'yellow',lip,156.743,1.542,.106,[neck]);
 // Four shallow seats. Dark centres are visible from above but the photos
 // do not establish a through hole (Dalong front and rear neck close-ups).
 for(let x of [-5.77,5.77])for(let z of [-5.556,5.42])
   pocket(frame,[x,157.514,z],[-90,0,0],.825,.825,.44,{profile:oval(.825,.825,2,24),
    reach:.203,wall:'amber',floor:'shade',stations:[[.852,.852,.147],[.81,.81,1]],softWall:true});
 const surface=(u,v,drop=0)=>{
   const flex=1-u*u;
   return [u*(5.46+2.07*v),152.417+v*5.097+.136*flex-drop*.648,
        13.32-5.67*v+.48*flex+.235*v*(1-v)-drop*.762]
 };
 const rule=(v,height=.081)=>[[v-.009,0],[v,.018],[v+.006,height],
       [v+.015,height],[v+.021,.013],[v+.026,0]];
 const levels=[[0,.026],[.017,0],[.064,0],...rule(.29),[.48,0],...rule(.607),[.805,0],[.96,0],[.992,.02],[1,.131]];
 const us=span(16).map(t=>t*2-1);
 panel(p,'yellow',levels.map(([v,r])=>us.map(t=>surface(t,v,r))),{
   flip:true,back:([x,y,z])=>[x,y-.79,z-.962],wall:'amber',inner:'gold'
 });
 // The frame shares its inside contour with the curved front, including
 // the sloping lower edge and the small overlapped corners.
 const lower=span(5).map(t=>us.map(u=>{
   const [x,y,z]=surface(u,0);
   return [x*(1-.023*t),y-.641*(1-t)-.047,z+.52*(1-t)-.062]
 }));
 panel(p,'yellow',lower,{flip:true,back:([x,y,z])=>[x,y-.631,z-.754]});
 for(let s of sides){
   const bank=span(12).map(v=>{
     const [x,y,z]=surface(s,v);
     return [[x-s*.08,y-.16,z-.047],[x+s*.051,y-.043,z-.063],
       [x+s*(.56+.71*v),y-.041+v*1.42,z+.037-.524*v],
       [x+s*(.61+.77*v),y-.113+v*1.353,z-.014-.572*v],
       [x+s*(.88+1.36*v),y-.46-.227*v,z-.728]]
   });
   const trail=spline([[7.04,158.866,9.48,157.012],[6.47,158.987,9.67,157.012],
    [4.52,159.128,9.789,157.006],[.267,159.02,9.846,157.012],[-4.81,158.45,9.806,157.017],
    [-7.072,157.975,9.4,157.014]],4);
   const rear=trail.slice(1).map(([z,y,x,t])=>[
     [s*7.45,157.354,z+.614],[s*7.657,157.475,z+.562],[s*(x-1.637),y,z+.11],
     [s*(x-1.493),y-.083,z],[s*x,t,z-.112]]);
   const r0=bank[0].map(([x,y,z],j)=>[x-s*.21,y-.63,z+.49]);
   panel(p,'yellow',[r0,...bank,...rear],{flip:s>0,flat:true,
     back:([x,y,z],i,j)=>[x,y-(i<6?.689:1.01),z-(i<14?.96:.134)],inner:'gold'});
 }
}
