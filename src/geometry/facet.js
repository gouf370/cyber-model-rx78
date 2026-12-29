// Small moulded, faceted parts. The input is a convex core, bounded
// by ax+by+cz <= d. Sweep the same radius over its faces, edges and
// corners. Explicit normals keep the wide faces planar up to the fillets.
import {BufferGeometry,Float32BufferAttribute} from 'three';
import {V,put} from './tools.js';

export function facet(parent,colour,radius,limits,steps=4){
 const planes=limits.map(([a,b,c,d])=>{
   const normal=V(a,b,c);
   return {distance:d/normal.length(),normal:normal.normalize(),loop:[]}
 });
 const vertices=[];
 for(let [i,a] of planes.entries())for(let j=i+1;j<planes.length;j++)for(let k=j+1;k<planes.length;k++){
    const b=planes[j],c=planes[k];
    const q=V().crossVectors(b.normal,c.normal),den=a.normal.dot(q);
    if(Math.abs(den)<1e-7)continue;
    const p=q.multiplyScalar(a.distance)
       .addScaledVector(V().crossVectors(c.normal,a.normal),b.distance)
       .addScaledVector(V().crossVectors(a.normal,b.normal),c.distance).divideScalar(den);
    if(planes.some(h=>h.normal.dot(p)>h.distance+1e-6)||vertices.some(x=>p.distanceToSquared(x.p)<1e-9))continue;
    const v={p,arcs:[]};
    for(const h of planes)if(Math.abs(h.normal.dot(p)-h.distance)<1e-6)h.loop.push(v);
    vertices.push(v)
 }
 const points=[],normals=[],edges=new Map();
 function triangle(a,b,c){
    const dir=V().crossVectors(V().subVectors(b.p,a.p),V().subVectors(c.p,a.p));
    for(const v of dir.dot(a.n)>0?[a,b,c]:[a,c,b]){
       points.push(v.p.x,v.p.y,v.p.z);normals.push(v.n.x,v.n.y,v.n.z)
    }
 }
 const at=(v,n)=>({p:v.p.clone().addScaledVector(n,radius),n});
 for(let {normal:n,loop} of planes){
   if(loop.length<3)continue;
   const base=loop.reduce((s,v)=>s.add(v.p),V()).divideScalar(loop.length);
   const axis=V().subVectors(loop[0].p,base).normalize(),side=V().crossVectors(n,axis);
   const order=v=>{
     const h=V().subVectors(v.p,base);
     return Math.atan2(h.dot(side),h.dot(axis))
   };
   loop.sort((a,b)=>order(a)-order(b));
   for(let j=2;j<loop.length;j++)triangle(at(loop[0],n),at(loop[j-1],n),at(loop[j],n));
   for(let i=0;i<loop.length;i++){
      const a=loop[i],b=loop[(i+1)%loop.length];
      const key=[vertices.indexOf(a),vertices.indexOf(b)].sort().join('/');
      if(!edges.has(key)){edges.set(key,n);continue}
      const from=edges.get(key);
      let prev=from;
      for(let j=1;j<=steps;j++){
        const q=from.clone().lerp(n,j/steps).normalize();
        triangle(at(a,prev),at(b,prev),at(a,q));
        triangle(at(b,prev),at(b,q),at(a,q));
        a.arcs.push([prev,q]);b.arcs.push([prev,q]);
        prev=q
      }
      edges.delete(key)
   }
 }
 if(edges.size||vertices.length<4)throw Error('Unclosed facet');
 for(let v of vertices){
   const axis=v.arcs.reduce((s,[a,b])=>s.add(a).add(b),V()).normalize();
   for(let [a,b] of v.arcs){
     const x=a.clone().add(axis).normalize(),y=b.clone().add(axis).normalize();
     triangle(at(v,a),at(v,b),at(v,x));triangle(at(v,x),at(v,y),at(v,b));
     triangle(at(v,x),at(v,y),at(v,axis))
   }
 }
 const geo=new BufferGeometry();
 geo.setAttribute('position',new Float32BufferAttribute(points,3));
 geo.setAttribute('normal',new Float32BufferAttribute(normals,3));
 return put(parent,colour,geo)
}
