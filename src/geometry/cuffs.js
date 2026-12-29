// The two discs face out. J17's bosses ride on J7. A horizontal band and
// shallow vertical ribs are visible with the U-shaped E3 cover removed.
import {sub,side,flat,shape,box,tube,cyl,clamp,oval,sides,V} from './tools.js';
import {panel,turn,span,mix} from './panels.js';
import {pocket} from './pocket.js';
import {stamp} from './marks.js';
import {cuffAxis} from './ankle.js';
const [,cy,cz]=cuffAxis;
function boss(p,n){
 // Leave a groove for the outer arms of the rear ankle guard.
 // The break in the upper side of the socket is visible on m111_161.
 const curve=span(37).map(t=>(.358+t*5.567));
 const point=(r,a)=>[cz+r*Math.sin(a),cy+r*Math.cos(a)];
 const c=curve.map(a=>point(3.727,a)).concat(curve.slice().reverse().map(a=>point(1.976,a)));
 side(p,'graphite',c,n*9.136,2.13,.124);
 tube(p,'iron',n*8.104,cy,cz,3.636,1.945,.324,'x',44);
 cyl(p,'graphite',n*10.471,cy,cz,3.873,.412,[n,0,0],3.834,40);
 box(p,'gun',10.683*n,cy,cz,.221,.596,6.346,.061);
 box(p,'gun',10.66*n,cy,cz,.238,6.745,1.365,.061)
}
const reflect=list=>list.slice().reverse().map(([x,y,z,u,v,w])=>[-x,y,z,-u,v,w]).concat(list);
const strip=(data,depth,b=.111)=>{
 const mirror=data.map(([x,y,z,u,v,w],i)=>{
   const before=data[Math.max(i-1,0)],after=data[Math.min(i+1,data.length-1)];
   let d=V(after[0]-before[0]+after[3]-before[3],0,after[2]-before[2]+after[5]-before[5]);
   return V(d.z,0,-d.x).normalize();
 });
 const offset=(a,t)=>a.map(([x,y,z],i)=>[x+t*mirror[i].x,y,z+t*mirror[i].z]);
 const row=t=>data.map(([x,y,z,u,v,w])=>[mix(x,u,t),mix(y,v,t),mix(z,w,t)]);
 const shell=[offset(row(0),b),row(.024),row(.973),offset(row(1),b)];
 return [shell,shell.map((a,i)=>offset(a,depth-(i===0||i===3?b:0)))]
};
function bezel(n,p){
 const cap=(color,path)=>turn(p,color,cuffAxis,[n,0,0],path,56);
 const rim=cap('white',[[3.891,8.106],[4.441,8.106],[4.65,8.205],[4.772,8.405],[4.826,8.622],
    [4.809,12.502],[4.776,13.025],[4.722,13.324],[4.571,13.503],[4.388,13.622],
    [4.179,13.644],[4.081,13.606],[4.014,13.508],[4.014,13.146],[3.906,13.146],
    [3.915,10.841],[3.918,8.193],[3.891,8.106]]);
 // J17's strap enters at the front. Continue the rebate around the
 // lower quadrant for the swept top edge of F1 at full arch flexion.
 const pos=rim.geometry.attributes.position;
 for(let i=0;i<pos.count;i++){
   const u=pos.getZ(i)-cz,v=pos.getY(i)-cy;
   const t=clamp(((u+Math.max(0,-v)*.61)/Math.hypot(u,v)-.449)/.123);
   if(n*pos.getX(i)<9)pos.setX(i,pos.getX(i)+n*2.101*t)
 }
 rim.geometry.computeVertexNormals();
 cap('ceramic',[[0,10.893],[4.319,10.893],[4.319,13.117],[3.995,13.117],[3.747,13.157],[0,13.157]]);
 cap('seam',[[3.718,13.082],[4.014,13.082],[4.014,13.193],[3.718,13.193],[3.718,13.082]]);
 const c=cap('white',[[0,13.129],[3.755,13.129],[3.826,13.3],[3.827,13.777],[3.751,13.872],
    [3.621,13.927],[3.512,13.933],[0,13.933]]);
 const ax=[0,90*n,49.55*n,'YXZ'];
 pocket(c,[13.933*n,cy,cz],ax,7.326,.911,.379,{floor:'off',wall:'whiteEdge',radius:.122,reach:.227,
       stations:[[.995,.931,.096],[.966,.924,.927],[.947,.874,1]]});
 const v=sub(p,[13.561*n,cy,cz],ax.slice(0,3),'YXZ');
 for(let s of sides)box(v,'ceramic',2.315*s,0,.046,.153,.726,.177,.024)
}
function front(s,G){
 let p=G('J17',[0,4,14],{joint:'轴套上方有缺口，内孔扣住 J7。罩上 E3 后，内框的纵筋和横纹会被遮住'});
 for(let n of sides)boss(p,n);
 const points=reflect([
   [6.871,13.548,15.986,6.416,20.327,13.953],
   [7.379,13.534,15.732,6.78,20.317,13.774],
   [10.322,13.44,11.973,9.918,19.462,10.436],
   [10.398,13.231,11.188,10.039,19.286,9.862],
   [10.084,13.107,4.612,10.103,17.825,4.076],
   [9.92,13.166,2.737,9.982,17.069,2.825]
 ]);
 const [row,back]=strip(points,.447,.069);
 panel(p,'graphite',row,{flip:true,back,inner:'gun'});
 for(let x of [-5.551,-2.797,0,2.797,5.551]){
   const r=sub(p,[x,17.081,14.804],[-16.465,0,0]);
   box(r,'gun',0,.246,.2,1.277,7.583,.546,.11);
   for(let i=0;i<3;i++)box(r,'graphite',0,-2.472+i*2.044,.449,1.252,1.804,.19,.073)
 }
 for(let n of sides){
   const r=sub(p,[n*9.941,15.905,8.016],[9.663,n*5,1.31*n],'YXZ');
   for(let j=0;j<2;j++){
     box(r,'graphite',.119*n,.059,-1.283+2.655*j,.628,5.71,1.228,.108);
     for(let k=0;k<2;k++)box(r,'gun',.414*n,-1.36+2.155*k,-1.283+2.655*j,.138,1.94,1.171,.065)
   }
 }
 p=G('E3',[0,9,21],{joint:'白色开口罩从前面包住 J17。下沿偏左或偏右印有红色警示'});
 const [shell,inner]=strip(reflect([
   [7.622,12.786,17.65,6.871,21.632,14.664],
   [8.038,12.798,17.536,7.348,21.521,14.543],
   [8.388,12.795,17.273,7.631,21.424,14.333],
   [11.359,12.848,12.305,10.649,20.767,10.935],
   [11.706,12.847,11.688,10.985,20.572,10.348],
   [11.772,12.82,11.363,11.131,20.475,9.893],
   [11.393,12.537,6.044,11.173,18.409,5.692],
   [11.321,12.675,5.451,11.143,18.123,5.399]
 ]),.641,.137);
 panel(p,'white',shell,{flip:true,back:inner,inner:'ceramic'});
 stamp(p,'お','踝甲前缘',[s*2.299,13.984,17.225],[-16.35,0,0]);
 for(let n of sides)bezel(n,G(n>0?'E10':'E11',[n*18,0,0],{joint:'圆盖扣住 J17 外侧。斜槽朝外，与踝甲一起抬起'}))
}
// P.15, 7(6) and m111_123. The C-shaped spring ends are part of F2.
// The shallow brackets on the back are recessed grooves, not two more decals.
function rear(s,P){
 const p=P('F2',[0,6,-19],{joint:'开口朝前，两侧卡爪扣住 J7 的横轴。抬起后跟时绕横轴上让，顶边凹口露出后活塞'});
 // Outer and inner XZ, followed by sill and lip. Run both skins around
 // the corners together so a grazing light does not reveal a butt joint.
 const half=[
   [3.676,-10.046,3.676,-9.085,9.901,15.111],
   [3.928,-10.046,3.928,-9.085,9.901,15.158],
   [4.126,-10.046,4.126,-9.085,9.902,15.314],
   [4.237,-10.046,4.237,-9.085,9.908,15.583],
   [4.273,-10.046,4.273,-9.085,9.912,16.016],
   [4.369,-10.046,4.369,-9.085,9.917,16.307],
   [4.62,-10.046,4.62,-9.085,9.926,16.397],
   [6.385,-10.046,6.31,-9.085,9.992,16.397],
   [6.743,-10.014,6.472,-9.059,10.015,16.412],
   [7.075,-9.926,6.587,-8.982,10.044,16.444],
   [7.42,-9.666,6.702,-8.844,10.115,16.581],
   [7.678,-9.326,6.783,-8.665,10.197,16.695],
   [7.837,-9.009,6.812,-8.531,10.238,16.792],
   [7.888,-8.657,6.823,-8.369,10.252,16.9],
   [7.888,-7.34,6.823,-7.324,10.203,17.431],
   [7.888,-5.8,6.823,-5.8,9.96,18.134]
 ];
 const contour=half.slice().reverse().map(([x,z,u,v,a,b])=>[-x,z,-u,v,a,b]).concat(half);
 const rows=back=>[0,.027,.97,1].map((t,i)=>contour.map(([x,z,u,v,a,b])=>{
   const k=(i===0||i===3) ? .118 : 0,d=back?1-k:k;
   return [mix(x,u,d),mix(a,b,t),mix(z,v,d)]
 }));
 const rear=panel(p,'white',rows(false),{back:rows(true),inner:'ceramic',smoothSides:true});
 stamp(p,s>0?'い':'あ','后踝护甲开口下方',[s*2.737,13.759,-10.061],[0,180,0]);
 for(const n of sides){
   const slot=(x,y,w,h)=>pocket(rear,[n*x,y,-10.0465],[0,180,0],w,h,.217,{floor:'off',wall:'whiteEdge',radius:.032,reach:.225});
   slot(6.051,13.423,.162,2.326);
   for(let k of sides)slot(5.754,13.423+1.241*k,.688,.15);
   // The two rails turn up behind the opening and meet the side cheeks.
   const bridge=[[-9.899,16.385],[-8.707,16.85],[-7.231,17.41],[-5.935,17.966],
       [-5.934,17.117],[-7.071,16.523],[-8.491,15.841],[-9.202,15.189],[-9.703,15.047]];
   side(p,'white',bridge,n*5.654,2.547,.081);
   const cs=span(31).map(t=>.392-t*3.927);
   const arc=cs.map(a=>[cz+1.947*Math.sin(a),cy+1.947*Math.cos(a)]);
   const jaw=[[-6.129,10.203],[-6.129,17.717],[-5.522,18.056],[-3.631,19.632],[-2.463,19.771],[.311,19.771],[1.422,19.321],[2.192,18.219],
      [2.394,17.125],[1.679,16.811],...arc,
      [1.962,13.526],[2.216,13.411],[2.216,12.142],[1.264,10.839],[-.049,10.173],[-5.509,9.931],[-5.966,10.058]];
   side(p,'white',jaw,n*7.355,1.058,.092);
 }
}
export function guards(s,G,P){front(s,G);rear(s,P)}
