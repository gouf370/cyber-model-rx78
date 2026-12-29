// P.20, step 17. Moulded dark parts and a separate plastic chain.
// Pitch, wire size and count estimated from m111_44 and mg_gundamver2114.
// The two split links are separate parts. No chain dynamics are implied.
import {Matrix4,Quaternion,BufferGeometry,Float32BufferAttribute} from 'three';
import {factory,sub,V,put,oval,sides,D,clamp,rings} from './tools.js';
import {span,turn} from './panels.js';
import {pocket} from './pocket.js';

export const bodyCount=35, pitch=4.392, radius=11.437;
const atY=i=>{
 const v=Math.min(i/5,1)*90*D,t=clamp((i-19)/15)*162.55*D,a=61*D;
 return V(-Math.sin(a)*Math.sin(t),-Math.sin(v)*Math.cos(t),Math.cos(v)+Math.cos(a)*Math.sin(t))
};
export function chainFrames(){
 const list=[],p=V(0,0,17.615),v=V(1,0,0);
 for(let i=0;i<=bodyCount+1;i++){
   const axis=atY(i);
   if(i){
     p.addScaledVector(atY(i-.5),pitch);
     v.applyQuaternion(new Quaternion().setFromUnitVectors(atY(i-1),axis))
   }
   const across=i%2?v.clone().cross(axis):v.clone();
   const perp=across.clone().cross(axis);
   list.push({mid:p.clone(),axis,across,perp})
 }
 return list
}
const reverse=({mid,axis,across,perp},along)=>({
 mid:mid.clone().addScaledVector(axis,along),axis:axis.clone(),across:perp.clone(),perp:across.clone().negate()
});
export const eyelet={mid:V(0,0,13.242),axis:V(0,0,1),across:V(0,1,0),perp:V(1,0,0)};
const ends=chainFrames();
export const swivel=reverse(ends.at(-1),4.339);
export const centre=swivel.mid.clone().addScaledVector(swivel.axis,15.334);
// Sweep a constant-diameter rod around straight runs and tangent arcs.
// Keep the narrow slit on the long rail of each split connector.
function link(p,frame,slot=false,tab=false){
 const {mid,axis,across,perp}=frame;
 const w=tab?1.239:1.334,h=tab?2.65:2.745,r=tab?.821:1.049;
 const width=tab?.421:slot?.501:.454;
 const curve=[];
 const sample=(x,y,a,scale=1)=>curve.push([x,y,Math.cos(a),Math.sin(a),scale]);
 if(slot){sample(w,.071,0,.867);sample(w,.152,0)}
 for(let q=0;q<4;q++){
   const x=(q===0||q===3?1:-1)*(w-r),y=(q<2?1:-1)*(h-r);
   for(let t of span(6)){
     let a=(q+t)*Math.PI/2;
     sample(x+r*Math.cos(a),y+r*Math.sin(a),a)
   }
 }
 if(slot){sample(w,-.152,0);sample(w,-.071,0,.867)}
 const v=[],nv=[],index=[],n=10,N=curve.length;
 curve.forEach(([x,y,u,b,scale],i)=>{
   const o=mid.clone().addScaledVector(across,x).addScaledVector(axis,y);
   const normal=across.clone().multiplyScalar(u).addScaledVector(axis,b);
   for(let j=0;j<n;j++){
     const phi=j*2*Math.PI/n;
     const d=normal.clone().multiplyScalar(Math.cos(phi)).addScaledVector(perp,Math.sin(phi));
     v.push(...o.clone().addScaledVector(d,scale*width).toArray());
     nv.push(...d.toArray());
     const a=i*n+j,c=i*n+(j+1)%n,e=((i+1)%N)*n;
     if(!slot||i<N-1)index.push(a,e+j,c,e+j,e+(j+1)%n,c);
   }
 });
 // A cut rail has a flat face normal to its axis. Duplicate the rim
 // so the end doesn't share smoothing with the round shank.
 if(slot)for(let k of [0,N-1]){
   const cap=v.length/3,d=axis.clone().multiplyScalar(k?1:-1);
   v.push(...v.slice(k*n*3,(k+1)*n*3));
   for(let j=0;j<n;j++)nv.push(d.x,d.y,d.z);
   for(let j=2;j<n;j++){
     if(k)index.push(cap,cap+j,cap+j-1);
     else index.push(cap,cap+j-1,cap+j)
   }
 }
 const geo=new BufferGeometry();
 geo.setAttribute('position',new Float32BufferAttribute(v,3));
 geo.setAttribute('normal',new Float32BufferAttribute(nv,3));geo.setIndex(index);
 return put(p,tab?'graphite':'gun',geo)
}
function grip(p){
 const lathe=(c,L)=>turn(p,c,[0,0,0],[0,0,1],L,40);
 const shaft=lathe('graphite',[[0,-12.727],[1.38,-12.727],[1.611,-12.6],[1.601,-6.8],[1.579,-2.65],
    [1.581,2.82],[1.617,7.75],[1.6,7.869],[1.494,7.937]]);
 pocket(shaft,[-1.585*Math.cos(21*D),-1.585*Math.sin(21*D),-.096],[0,-90,21,'ZXY'],4.108,1.045,.922,{radius:.121,wall:'graphite',floor:'iron',
    stations:[[.971,.887,.061],[.949,.846,.948],[.933,.776,1]]});
 lathe('iron',[[1.494,7.937],[1.41,8.024],[1.411,8.244],[1.49,8.294]]);
 lathe('graphite',[[1.49,8.294],[1.594,8.379],[1.632,8.472],[1.63,10.609],[1.579,10.753],
    [1.391,10.882],[.704,10.93],[.643,11.038],[.656,11.591],[.524,11.734],[0,11.734]]);
 link(p,eyelet,false,true);
 // An anchor with a thick central ridge and two inward-facing barbs.
 const rim=[[-15.184,0],[-14.977,.798],[-11.019,8.395],[-10.198,10.124],[-9.436,10.497],[-8.674,10.281],
    [-7.016,9.107],[-6.021,8.093],[-6.135,7.938],[-8.392,8.368],[-8.996,8.31],[-9.514,7.547],
    [-10.544,4.382],[-11.738,1.03],[-12.05,0]];
 const section=(x,d)=>rim.concat(rim.slice(1,-1).reverse().map(([z,y])=>[z,-y])).map(([z,y])=>
    [x*(1-.036*Math.abs(y)),y*(1-d*.014),z+d*(z< -14?.573:z< -10.8?-.516:0)]);
 // Cross-section in ZY. Transfer the X loft into the grip frame.
 const hull=sub(p,[0,0,0],[0,0,-90]);
 const layers=[[-1.538,1],[-1.31,.491],[0,0],[1.31,.491],[1.538,1]].map(([x,d])=>
    section(x,d).map(([x,y,z])=>[-y,x,z]));
 rings(hull,'graphite',layers,22)
}
const angle=i=>{
 const elev=i===8?-90:i===9?90:i<4?25.568:-25.568;
 const az=i===8||i===9?0:i*90+(i<4?27.77:72.77);
 return [-elev,az,0,'YXZ']
};
export const polar=i=>{
 let [t,a]=angle(i);t*=-D;a*=D;
 return V(Math.sin(a)*Math.cos(t),Math.sin(t),Math.cos(a)*Math.cos(t))
};
const mount=new Matrix4().makeBasis(swivel.across,swivel.axis.clone().negate(),swivel.perp.clone().negate());
function ball(P){
 const world=i=>polar(i).transformDirection(mount);
 for(let f of sides){
   let p=P(f>0?'HM-1-4':'HM-1-5',swivel.axis.clone().multiplyScalar(-f*15).toArray(),
     {joint:'锤体赤道接缝垂直于接栓，环状止口朝向另一半球。两半编号朝向按外形推定'});
   let g=sub(p,centre.toArray());g.quaternion.setFromRotationMatrix(mount);
   const skin=turn(g,'graphite',[0,0,0],[0,f,0],[[0,.056],[11.151,.056],[11.336,.078],[11.411,.176],
     ...span(34).map(t=>t*(Math.PI/2-.064)+.032).map(t=>[radius*Math.cos(t),radius*Math.sin(t)]),[0,radius]],76);
   // A turned tongue and seat at the parting line.
   if(f>0)turn(g,'iron',[0,0,0],[0,1,0],[[9.251,-.926],[9.923,-.925],[10.049,-.713],[10.057,.198],[9.206,.214],[9.251,-.926]],56);
   else pocket(skin,[0,-.056,0],[-90,0,0],20.48,20.48,1.234,{profile:oval(20.48,20.48,2,56),reach:.13,wall:'iron',floor:'graphite'});
   for(let k of (f<0?[4,5,6,7,8]:[0,1,2,3,9])){
     const dia=k===9?6.776:7.962;
     pocket(skin,polar(k).multiplyScalar(radius).toArray(),angle(k),dia,dia,4.845,{
       profile:oval(dia,dia,2,40),reach:.894,wall:'iron',floor:'iron',softWall:true,
       stations:[[.976,.976,.029],[.974,.974,.245],[.934,.934,.268],[.466,.466,.268],[.428,.428,.3],[.423,.423,1]]
     })
   }
 }
 for(let k=0;k<10;k++){
   const n=world(k),p=P(k===9?'HM-1-2':'HM-1-1',n.clone().multiplyScalar(14.978).toArray(),
     {joint:k===9?'锤顶接栓穿过独立接环':'圆柱底销插入锤体的两级沉孔，锥底留一圈窄缝'});
   turn(p,'graphite',centre.toArray(),n.toArray(),k===9?
     [[0,7.168],[.998,7.168],[1.232,7.392],[1.234,10.355],[2.821,10.365],[3.112,10.467],[3.145,10.764],
       [3.113,11.263],[3.022,11.439],[2.102,12.475],[1.914,12.619],[.867,12.691],[.82,13.242],[0,13.242]]:
     [[0,7.107],[1.196,7.107],[1.421,7.427],[1.427,10.387],[3.422,10.387],[3.642,10.52],
       [3.689,10.681],[3.703,10.943],[3.665,11.071],[3.517,11.243],[.394,15.272],[.241,15.384],[.124,15.425],[0,15.437]],44);
   if(k===9)link(p,swivel,false,true)
 }
}
export function hammer(){
 const P=factory('hammer');
 ball(P);
 grip(P('HM-1-3',[0,3,-14],{joint:'锚形柄带有手掌卡槽，末端穿接环'}));
 const chain=P('POM',[0,-9,9],{joint:'塑料链整条选取。按实拍估计 35 环，走向是固定展示姿势'});
 ends.forEach((pose,i)=>{
   const end=i===0||i===ends.length-1;
   link(end?P('POMlink',[0,i?15:-12,i?9:-3],{joint:'独立接环，窄缝朝外。无流道编号'}):chain,pose,end)
 })
}
