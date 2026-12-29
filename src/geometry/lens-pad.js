// Very shallow bow of the clear relief and its bonded foil. Estimate only.
// The face and the edge are formed together, with no change to the projected
// die line. Subdivide the extrusion in its plane before bending it. The back
// still seats on the flat carrier, even when viewed after removing the foil.
import {BufferGeometry,Float32BufferAttribute} from 'three';
import {shape} from './tools.js';
import {hgt} from './foil.js';

export function formed(p,color,loop,z,depth,b=0,eye=true){
 const m=shape(p,color,loop,z,depth,b),g=m.geometry;
 const {position,normal}=g.attributes;
 const pos=[],norm=[];
 function point(x,y,w,nx,ny,nz){
   const a=eye?.0187:.014,b=eye?.0161:.013;
   const u=eye?x-Math.sign(x)*3.067:x,v=hgt*y+(eye?.46:0);
   const rise=(eye?.074:.037)-a*u*u-b*v*v;
   // Each clear boss has a level back. Bond all layers over it at
   // the same height, including the sliver that turns below the gold.
   const bonded=color==='lens'||color==='eye'||color==='foilEdge';
   const t=bonded?1:w/depth+.5;
   const axial=nz/(bonded?1:1+rise/depth);
   pos.push(x,y,w+t*rise);
   norm.push(nx+2*a*u*t*axial,ny+2*b*v*t*hgt*axial,axial)
 }
 const n=eye?6:4;
 const vertex=i=>[position.getX(i),position.getY(i),position.getZ(i),
    normal.getX(i),normal.getY(i),normal.getZ(i)];
 for(let i=0;i<position.count;i+=3){
   const A=vertex(i),B=vertex(i+1),C=vertex(i+2);
   const sample=(j,k)=>point(...A.map((a,d)=>((n-j-k)*a+B[d]*j+C[d]*k)/n));
   for(let j=0;j<n;j++)for(let k=0;j+k<n;k++){
     sample(j,k);sample(j+1,k);sample(j,k+1);
     if(j+k+1<n){sample(j+1,k);sample(j+1,k+1);sample(j,k+1)}
   }
 }
 m.geometry=new BufferGeometry();
 m.geometry.setAttribute('position',new Float32BufferAttribute(pos,3));
 m.geometry.setAttribute('normal',new Float32BufferAttribute(norm,3));
 g.dispose();
 return m
}
