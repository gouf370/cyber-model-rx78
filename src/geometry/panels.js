// Profile lofts for open shells. Cutouts remove cells of the surface, with
// continuous inner returns around the holes. Normal sharing stops at a return.
import * as T from 'three';
import {put,V} from './tools.js';
export const mix=(x,y,t)=>x+(y-x)*t;
export const between=(a,b,t)=>a.map((v,k)=>mix(v,b[k],t));
export const span=n=>Array.from({length:n+1},(_,i)=>i/n);
export function spline(lines,n=3,weight=.48){
  // Cubic Hermite sections. Tangents shorten on the smaller side of a step.
  const d=(a,b)=>Math.hypot(...a.map((x,j)=>x-b[j]));
  const segment=(a,b,i)=>{
    const u=lines[i-1]??a,v=lines[i+2]??b,h=d(a,b);
    const start=weight*2*h/(h+d(u,a)||1),end=weight*2*h/(h+d(v,b)||1);
    return span(n).slice(0,-1).map(t=>a.map((x,j)=>{
      const q=1-t;
      return mix(x,b[j],t*t*(3-2*t))+t*q*(q*start*(b[j]-u[j])-t*end*(v[j]-x))
    }))
  };
  return lines.slice(0,-1).flatMap((a,i)=>segment(a,lines[i+1],i)).concat([lines.at(-1)])
}
export const columns=grid=>grid[0].map((_,j)=>grid.map(row=>row[j]));
export const roundRows=(rows,n,weight)=>columns(columns(rows).map(c=>spline(c,n,weight)));
// Row direction x column direction is outward. Provide a second grid (or
// a function returning back vertices) to close all turned edges in the part.
export function panel(parent,color,rows,{flip=false,back,hole=()=>false,wall=color,inner=color,flat=false,smoothSides=false}={}){
 const n=rows.length,m=rows[0].length;
 if(m<2||n<2||rows.some(r=>r.length!==m))throw Error('Invalid panel grid');
 const rear=typeof back==='function'?rows.map((r,i)=>r.map((v,j)=>back(v,i,j))):back;
 const rim=[],returns=[],a=[],b=[];
 const inside=(i,j)=>i>=0&&j>=0&&i<n-1&&j<m-1&&!hole(i,j);
 const index=(i,j)=>i*m+j;
 const q=(arr,p,q,r,t,rev)=>rev?arr.push(p,t,r,p,r,q):arr.push(p,q,r,p,r,t);
 const shell=rows.flat(),bottom=rear?.flat();
 const edge=(p,t)=>q(smoothSides&&Math.abs(t-p)===m?returns:rim,p,p+shell.length,t+shell.length,t,flip);
 for(let i=0;i<n-1;i++)for(let j=0;j<m-1;j++){
   if(!inside(i,j))continue;
   let l=index(i,j),r=l+1,u=l+m,v=u+1;
   q(a,l,u,v,r,flip);
   if(!rear)continue;
   q(b,l,u,v,r,!flip);
   if(!inside(i,j-1))edge(l,u);
   if(!inside(i+1,j))edge(u,v);
   if(!inside(i,j+1))edge(v,r);
   if(!inside(i-1,j))edge(r,l)
 }
 const grid=(pts,idx,c,smooth)=>{
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(pts.flat(),3));g.setIndex(idx);
   const output=smooth?g:g.toNonIndexed();output.computeVertexNormals();
   return put(parent,c,output)
 };
 const top=grid(shell,a,color,!flat);
 if(rear){
   top.lining=grid(bottom,b,inner,!flat);
   if(rim.length)grid(shell.concat(bottom),rim,wall,false);
   if(returns.length)grid(shell.concat(bottom),returns,wall,true)
 }
 return top
}
// Variable-diameter turned recess, from an outer lip towards its base.
// Profiles are [radius, distance along axis]. A blind well ends at radius 0.
// Lathe normals from the profile in radius / axial position. Large flat
// end caps shouldn't dominate a short radius and the walls of counterbores.
// Keep separate normals at an actual shoulder. Circular sweeps of the same
// profile have the same slope, independent of the triangulation diagonal.
export function turn(parent,color,center,axis,profile,n=40){
 const normal=V(...axis).normalize();
 const x=V(0,0,1).applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),normal));
 const y=V().crossVectors(normal,x);
 const radial=Array.from({length:n},(_,i)=>x.clone().multiplyScalar(Math.cos(i*2*Math.PI/n))
     .addScaledVector(y,Math.sin(i*2*Math.PI/n)));
 const slopes=profile.slice(1).map(([r,h],i)=>{
   const [a,b]=profile[i];
   return new T.Vector2(h-b,a-r).normalize()
 });
 const blend=(s,t)=>t&&s.dot(t)>.62?s.clone().add(t).normalize():s;
 const positions=[],normals=[],indices=[];
 function ring([r,h],s){
    const base=positions.length/3;
    const count=r===0?1:n;
    for(let i=0;i<count;i++){
      const p=radial[i],q=V(...center).addScaledVector(normal,h).addScaledVector(p,r);
      const d=normal.clone().multiplyScalar(s.y).addScaledVector(p,r?s.x:0).normalize();
      positions.push(q.x,q.y,q.z);normals.push(d.x,d.y,d.z)
    }
    return base
 }
 for(let j=0;j<slopes.length;j++){
    const s=slopes[j];
    const p=ring(profile[j],blend(s,slopes[j-1]));
    const q=ring(profile[j+1],blend(s,slopes[j+1]));
    const a=!profile[j][0],b=!profile[j+1][0];
    for(let i=0;i<n;i++){
      const k=(i+1)%n;
      if(!a)indices.push(p+i,p+k,q+(b?0:i));
      if(!b)indices.push(q+i,p+(a?0:k),q+k)
    }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
 g.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
 g.setIndex(indices);
 return put(parent,color,g)
}

// Split triangles at each bend *before* changing the plate's cross-section.
// Otherwise the diagonal spanning the old planar face becomes a false ridge.
export function crease(mesh,planes,deform){
 const {index,attributes:{position}}=mesh.geometry;
 const read=i=>V().fromBufferAttribute(position,index?index.getX(i):i);
 const out=[];
 const cut=(list,dist)=>{
   let pos=[],neg=[],a=list.at(-1),h=dist(a);
   for(let b of list){
     const k=dist(b);
     if(k*h<0){const c=a.clone().lerp(b,h/(h-k));pos.push(c);neg.push(c)}
     if(k>=0)pos.push(b);if(k<=0)neg.push(b);
     a=b;h=k
   }
   return [pos,neg].filter(line=>line.length>=3)
 };
 for(let i=0;i<(index||position).count;i+=3){
   let polygons=[[read(i),read(i+1),read(i+2)]];
   for(let plane of planes)polygons=polygons.flatMap(poly=>poly.every(v=>plane(v)<=0)||poly.every(v=>plane(v)>=0)?[poly]:cut(poly,plane));
   for(let poly of polygons){
     const pts=poly.map(v=>deform(v.clone()).toArray());
     for(let j=2;j<pts.length;j++)out.push(...pts[0],...pts[j-1],...pts[j])
   }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(out,3));g.computeVertexNormals();mesh.geometry=g;
 return mesh
}
