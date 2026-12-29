import {bazooka} from './launcher.js';
import {rifle,lug} from './rifle.js';
import {stamp} from './marks.js';
import {factory,sub,box,loft,shape,side,flat,cyl,tube,sides,at,D} from './tools.js';
import {panel,span} from './panels.js';

export function guns(){rifle();napalm();bazooka()}
// P.19 step 14. The jigsaw joint and the slotted top of the two shells
// are visible in mg_gundamver2 100/128, Robot Watch pt35 and m111_24.
// Cylinder offsets are in the K1 support frame, not weapon world space.
export const caseAxis=-1.34,caseRadius=6.145;
const cy=caseAxis,R=caseRadius,offset=2.39;
const circle=(x,y,r,n,roll=0)=>Array.from({length:n},(_,j)=>{
  const a=roll+j*Math.PI*2/n;
  return [x+Math.cos(a)*r,y+Math.sin(a)*r]
});
function napalm(){
  const P=factory('napalm',at(...lug));
  for(let s of sides)inserts(P,s);
  carrier(P);
  saddle(P);
  cover(P);
}
function inserts(P,s){
  const p=P('G12',[s*8.42,0,10.42],{inside:true,joint:'两件双联件并排装入 G14，细端朝四孔盖。先退出筒身再向两侧分开'});
  const x=s*offset;
  for(let j of sides){
    const y=j*offset+cy;
    const q=sub(p,[x,y,0],[90,0,0]);
    loft(q,'graphite',[[22.79,1.49,1.49],[27.82,1.49,1.49],[28.03,1.74,1.74],
      [29.53,1.77,1.77],[29.66,1.63,1.63],[29.76,1.84,1.84],[35.12,2.58,2.58],
      [40.7,3.076,3.076],[42.18,3.116,3.116],[42.3,2.93,2.93],[42.44,3.11,3.11],
      [44.67,3.06,3.06],[44.79,2.91,2.91],[44.93,3.045,3.045],[47.23,2.714,2.714],
      [49.93,1.928,1.928],[51.68,1.245,1.245],[52.19,.907,.907],[52.33,.682,.682]],{n:28});
    for(let n=0;n<6;n++){
      const vane=sub(p,[x,y,0],[0,0,n*60]);
      side(vane,'gun',[[22.811,.48],[22.811,1.123],[22.963,1.247],[27.318,1.247],[27.81,.754],[27.81,.48]],0,.334,.046)
    }
  }
  box(p,'gun',x,cy,40.018,.832,3.672,4.26,.072);
}
// Complementary openings across the seam. Both mating ledges, their
// inside walls, and the top edge of the step are real faces.
function casing(p,front){
  const stations=front?[[42.706,R],[43.587,R],[45.44,R],[45.606,R],[51.817,R],[52.246,R]]
    :[[21.363,R-.227],[21.555,R],[22.256,R],[32.225,R],[42.608,R],[43.489,R]];
  const cuts=[60,33,17,-17,-33,-57,-78,-102,-123,-147,-163,-197,-213,-240];
  const azimuth=[60];
  const tabs=[];
  for(let i=1;i<cuts.length;i++){
    const tab=(i%2)===0;
    const trim=front?-.34:.34;
    const end=cuts[i]+(i===cuts.length-1?0:(tab?-trim:trim));
    const start=azimuth.at(-1),steps=Math.ceil((start-end)/4.5);
    for(let k=1;k<=steps;k++){
      azimuth.push(start+(end-start)*k/steps);
      tabs.push(tab);
    }
  }
  const profile=(z,r,angle)=>[r*Math.cos(D*angle),cy+r*Math.sin(D*angle),z];
  const rows=k=>stations.map(([z,r])=>azimuth.map(a=>profile(z,r-k,a)));
  panel(p,'gun',rows(0),{back:rows(.764),inner:'iron',hole:(i,j)=>front?i===0&&!tabs[j]:i===4&&tabs[j]});
  if(front){
    // The short flat land clears the front lip of the mounting bracket.
    const close=k=>stations.slice(1).map(([z,r])=>span(16).map(t=>{
      const [x,y]=profile(z,r-k,120-60*t);
      return [x,z<45.5?cy+(r-k)*Math.sin(60*D):y,z]
    }));
    panel(p,'gun',close(0),{back:close(.764),inner:'iron'})
  }
}
function carrier(P){
  const p=P('G14',[0,0,-17.41],{inside:false,joint:'十字筋与中间的八角套筒夹住 G12。顶面是纵槽，端部齿口与 G15 互补'});
  casing(p,false);
  const outline=circle(0,cy,R-.102,72).map(([x,y])=>[x,Math.min(4.064,y)]);
  shape(p,'gun',outline,21.826,.916,.066);
  // An open-ended trough at the rear and a narrow through-slot at the
  // front, with a transverse bridge between them. See RW's loose G14.
  for(const s of sides){
    const wall=k=>[[21.525,1.39],[32.434,1.39],[32.851,.598],[43.459,.598]].map(([z,start])=>[
      [start*s,cy+4.285-k,z],[(start+.16)*s,cy+4.285-k,z],
      [(start+.41)*s,cy+5.21-k,z],[s*(R-k)*.5,cy+(R-k)*Math.sin(60*D),z]
    ]);
    panel(p,'gun',wall(0),{back:wall(.764),inner:'iron',flip:s<0});
  }
  box(p,'graphite',0,2.647,27.138,3.535,.601,11.459,.033);
  box(p,'gun',0,3.312,32.586,3.43,1.464,.801,.083);
  shape(p,'gun',circle(0,cy,1.712,8,Math.PI/8),32.6,20.889,.052,[circle(0,cy,.92,28)]);
  for(let n=0;n<4;n++){
    const fin=sub(p,[0,cy,0],[0,0,n*90]);
    const hi=n===0?3.996:5.62;
    side(fin,'graphite',[[22.16,1.4],[28.167,1.4],[31.03,3.008],[42.388,3.008],[42.388,hi],[22.16,hi]],0,.598,.041)
  }
  stamp(p,'E','四孔筒口朝左的一面',[R,cy,31.846],[0,90,0],{wrapY:R,base:['gun']});
}
function saddle(P){
  const p=P('G13',[0,10.24,0],{inside:false,joint:'后端闭环套在 K17 的细轴上，前叉卡在 K1 的细颈，底板嵌入 G14 纵槽'});
  flat(p,'graphite',[[-2.823,21.27],[-1.615,21.27],[-1.615,30.5],[1.615,30.5],[1.615,21.27],
    [2.823,21.27],[2.823,43.899],[2.312,44.715],[-2.312,44.715],[-2.823,43.899]],
    4.526,.783,.072,[[[-.935,36.483],[.935,36.483],[.935,42.788],[-.935,42.788]]]);
  box(p,'iron',0,3.748,34.59,.925,1.23,2.85,.083);
  for(let s of sides){
    side(p,'gun',[[21.32,4.315],[43.41,4.315],[43.82,5.57],[40.41,5.57],[40.41,6.63],[33.34,6.63],
      [32.99,5.94],[21.32,5.94]],2.49*s,.94,.081);
    side(p,'gun',[[39.58,5.47],[42.98,5.47],[42.98,9.24],[42.64,9.61],[40.07,9.61],[39.58,9.3]],
       s*2.477,.838,.095);
    // The very short returns are below the narrow part of K1.
    shape(p,'gun',[[1.784,8.871],[2.172,8.752],[2.581,8.965],[2.43,9.606],[2.154,9.606],[1.782,9.084]]
      .map(([x,y])=>[x*s,y]),41.251,2.795,.046);
  }
  for(let n=0;n<4;n++){
    const z=30.911+n*1.723;
    shape(p,'gun',[[-2.374,4.81],[2.374,4.81],[2.374,5.994],[1.851,5.639],[.772,5.363],[0,5.326],[-.772,5.363],[-1.851,5.639],[-2.374,5.994]],z,.44,.048);
  }
  shape(p,'gun',[[-2.827,4.335],[2.827,4.335],[2.714,5.447],[1.233,5.674],[0,5.746],[-1.233,5.674],[-2.714,5.447]],44.327,1.389,.114);
  const arch=(r,rev=false)=>span(20).map(t=>[(rev?-1:1)*r*Math.cos(Math.PI*t),10.79+r*Math.sin(Math.PI*t)]);
  shape(p,'gun',[[2.85,5.11],...arch(2.85),[-2.85,5.11],[-1.94,5.11],...arch(1.94,true),[1.94,5.11]],21.93,1.08,.083);
}
function cover(P){
  const p=P('G15',[0,0,21.726],{inside:false,joint:'四孔前盖最后套入。按 P.19 背视图旋转到位，内侧定位柱插进 G14 中心孔'});
  casing(p,true);
  const holes=[circle(0,cy,.638,28)];
  for(let x of sides)for(let y of sides)holes.push(circle(x*offset,cy+y*offset,1.699,36));
  shape(p,'gun',circle(0,cy,R-.07,80),53.012,1.923,.155,holes);
  cyl(p,'gun',0,cy,46.687,.79,10.892,'z',.81,28);
  tube(p,'graphite',0,cy,48.531,1.019,.708,7.403,'z',28);
  for(let n=0;n<4;n++){
    const fin=sub(p,[0,cy,0],[0,0,n*90]);
    box(fin,'gun',0,n?2.976:2.605,48.05,.587,n?5.053:4.277,8.363,.038);
  }
}
