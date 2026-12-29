// Shallow moulded pockets. Split the curved carrier triangles, retaining their
// interpolated vertex normals, then add continuous recessed floors and edge walls.
// Dimensions are in the parent part's rest axes, before rigging and paint.
import * as T from 'three';
import {toCreasedNormals} from 'three/addons/utils/BufferGeometryUtils.js';
import {at,V,put} from './tools.js';
export const cuts=[];
export function pocket(mesh,center,angles,width,height,depth,opts={}){
 const {wall='seam',floor='iron',radius=Math.min(width,height)*.22,reach=.44,through=false,profile=null}=opts;
 mesh.updateMatrix();
 const frame=at(...center,...angles),check=frame.clone().invert().multiply(mesh.matrix);
 const g=mesh.geometry,pos=g.attributes.position,norm=g.attributes.normal;
 const output=[],normals=[],sides=[],bottom=[];
 const boundary=profile||rounded(width,height,radius);
 const lines=boundary.map(([x,y],i)=>{
   const [u,v]=boundary[(i+1)%boundary.length],l=Math.hypot(v-y,u-x);
   return q=>((q.y-y)*(u-x)-(q.x-x)*(v-y))/l;
 });
 const hit=(a,b,c,d)=>{
   const t=c/(c-d);
   return {uv:a.uv.clone().lerp(b.uv,t),p:a.p.clone().lerp(b.p,t),n:a.n.clone().lerp(b.n,t).normalize()}
 };
 const split=(poly,fn)=>{
   if(!poly.length)return [[],[]];
   const front=[],back=[];
   let a=poly.at(-1),l=fn(a.uv);
   for(const b of poly){
     let r=fn(b.uv);if(Math.abs(r)<1e-7)r=0;if(Math.abs(l)<1e-7)l=0;
     if(l*r<0){let v=hit(a,b,l,r);front.push(v);back.push(v)}
     if(r>=0)front.push(b);if(r<=0)back.push(b);
     a=b;l=r
   }
   return [front,back]
 };
 const lineA=V(),lineB=V();
 const emit=poly=>{
   const a=poly[0];
   for(let i=2;i<poly.length;i++){
     const b=poly[i-1],c=poly[i];
     if(lineA.subVectors(b.p,a.p).cross(lineB.subVectors(c.p,a.p)).lengthSq()<1e-17)continue;
     output.push(a.p.x,a.p.y,a.p.z,b.p.x,b.p.y,b.p.z,c.p.x,c.p.y,c.p.z);
     normals.push(a.n.x,a.n.y,a.n.z,b.n.x,b.n.y,b.n.z,c.n.x,c.n.y,c.n.z)
   }
 };
 const read=(v,i)=>{
   const k=g.index?g.index.getX(i):i;
   v.p.fromBufferAttribute(pos,k);v.n.fromBufferAttribute(norm,k);v.uv.copy(v.p).applyMatrix4(check)
 };
 const buf=Array.from({length:3},()=>({p:V(),n:V(),uv:V()}));
 const [a,b,c]=buf.map(p=>p.uv);
 const xs=boundary.map(q=>q[0]),ys=boundary.map(q=>q[1]);
 const left=Math.min(...xs)-1e-6,right=Math.max(...xs)+1e-6;
 const low=Math.min(...ys)-1e-6,high=Math.max(...ys)+1e-6;
 // Optional drawn well with elliptical throat. Stations are relative x/y
 // radii and fraction along the true lip-to-base depth, in the cutter frame.
 const stations=opts.stations||[[1,1,1]];
 const section=(v,[sx,sy,t])=>{
   const q=v.uv;
   return V(q.x*sx,q.y*sy,q.z*(1-t)-t*depth).applyMatrix4(frame);
 };
 const back=v=>section(v,stations.at(-1));
 const rim=v=>v.uv.clone().applyMatrix4(frame);
 const tri=(out,a,b,c)=>out.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z);
 let area=0;
 for(let i=0;i<(g.index||pos).count;i+=3){
   const poly=buf;
   read(poly[0],i);read(poly[1],i+1);read(poly[2],i+2);
   if(Math.min(a.z,b.z,c.z)>reach||Math.max(a.z,b.z,c.z)< -reach||
      Math.max(a.x,b.x,c.x)<left||Math.min(a.x,b.x,c.x)>right||
      Math.max(a.y,b.y,c.y)<low||Math.min(a.y,b.y,c.y)>high||
      lines.some(fn=>fn(a)<-1e-7&&fn(b)<-1e-7&&fn(c)<-1e-7)){emit(poly);continue}
   let mid=poly,rem=[],piece;
   for(let fn of lines){
     [mid,piece]=split(mid,fn);
     if(piece.length>=3)rem.push(piece);
     if(mid.length<3)break;
   }
   if(mid.length<3||mid.some(v=>v.uv.z>reach||v.uv.z< -reach)){emit(poly);continue}
   for(let q of rem)emit(q);
   for(let j=2;j<mid.length;j++){
     const a=mid[0],b=mid[j-1],c=mid[j];
     let cross=b.uv.clone().sub(a.uv).cross(c.uv.clone().sub(a.uv)).z;
     area+=Math.abs(cross)*.5;
     if(!through&&Math.abs(cross)>1e-10)tri(bottom,back(a),back(cross>0?b:c),back(cross>0?c:b))
   }
   for(let j=0;j<mid.length;j++){
     const a=mid[j],b=mid[(j+1)%mid.length];
     if(a.p.distanceToSquared(b.p)<1e-14)continue;
     if(lines.some(fn=>Math.abs(fn(a.uv))<3e-7&&Math.abs(fn(b.uv))<3e-7)){
       let x=rim(a),y=rim(b);
       for(const station of stations){
         const xx=section(a,station),yy=section(b,station);
         tri(sides,x,y,xx);tri(sides,y,yy,xx);x=xx;y=yy;
       }
     }
   }
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(output,3));
 geo.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
 mesh.geometry=geo;
 function insert(buf,color){
   if(!buf.length)return;
   let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(buf,3));geo.computeVertexNormals();
   if(opts.softWall&&buf===sides)geo=toCreasedNormals(geo,Math.PI*.43);
   put(mesh.parent,color,geo)
 }
 insert(bottom,floor);insert(sides,wall);
 let total=boundary.reduce((a,[x,y],i)=>{let [u,v]=boundary[(i+1)%boundary.length];return a+(x*v-y*u)/2},0);
 cuts.push({center,width,height,depth,coverage:area/total});
 if(Math.abs(area/total-1)>.001)console.warn('Pocket bounds',center,area/total);
 return mesh
}
export function rounded(w,h,r,n=4){
 let u=w/2,v=h/2;r=Math.min(r,u*.999,v*.999);
 return [[u-r,v-r],[-u+r,v-r],[-u+r,-v+r],[u-r,-v+r]].flatMap(([x,y],k)=>Array.from({length:n+1},(_,j)=>{
   let a=(k+j/n)*Math.PI*.5;
   return [x+r*Math.cos(a),y+r*Math.sin(a)]
 }))
}
