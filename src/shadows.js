// A second orthographic camera looks from the softbox at the opaque
// assembly. Its depth is shared conceptually by the two renderers. All
// distances are in model units until the final shadow-texel projection.
import {Box3,Matrix3,Matrix4,Vector3} from 'three';
import {frameTest} from './view.js';

export const taps=24;
const disk=new Float32Array(taps*3);
let weights=0;
for(let i=0;i<taps;i++){
 const theta=i*2.39996323+.42,r=Math.pow(i/(taps-.5),.77);
 const k=Math.exp(-1.43*r*r);
 disk.set([r*Math.cos(theta),r*Math.sin(theta),k],i*3);
 weights+=k
}
for(let i=0;i<taps;i++)disk[3*i+2]/=weights;
export {disk};

export function softbox(casters,camera,cs,sn,quality=1,cull=true){
 if(!casters.length)return;
 const {w,h,scale,dx,dy}=camera;
 const z=new Vector3(-.486*cs+.513*sn,.708,.486*sn+.513*cs).normalize();
 const x=new Vector3(z.z,0,-z.x).normalize(),y=z.clone().cross(x);
 const basis=new Matrix4().makeBasis(x,y,z).transpose();
 const rotation=new Matrix3().setFromMatrix4(basis);
 const matrix=basis.multiply(camera.matrix);
 const region=new Box3(),tmp=new Box3(),m=new Matrix4();
 // Restrict the footprint to visible receivers. Parts outside this crop
 // remain casters and can still shade the work under inspection.
 for(let mesh of casters){
   const g=mesh.geometry;
   if(!g.boundingBox)g.computeBoundingBox();
   tmp.copy(g.boundingBox).applyMatrix4(m.multiplyMatrices(camera.matrix,mesh.matrixWorld));
   if(tmp.max.x*scale+dx<0||tmp.min.x*scale+dx>w||dy-tmp.max.y*scale>h||dy-tmp.min.y*scale<0)continue;
   region.union(tmp.copy(g.boundingBox).applyMatrix4(m.multiplyMatrices(matrix,mesh.matrixWorld)));
 }
 if(region.isEmpty())return;
 const centre=region.getCenter(new Vector3()),extent=region.getSize(new Vector3());
 const span=Math.max(5,extent.x,extent.y);
 const size=Math.max(512,Math.min(quality===2?2048:1536,Math.ceil(Math.max(w,h)/128)*128));
 const density=(size-32)/span,ox=Math.round(size*.5-centre.x*density),oy=Math.round(size*.5-centre.y*density);
 const radius=Math.max(1.6,Math.min(10.75,density*.96));
 // An occluder outside the eye's frustum may cast onto a visible part.
 // Only reject it against the complete, padded light texture.
 if(cull)casters=casters.filter(frameTest(matrix,(-ox-1)/density,(size-ox+1)/density,(-oy-1)/density,(size-oy+1)/density));
 return {casters,matrix,rotation,size,density,ox,oy,radius}
}

// Depth-only raster, positive Z nearest. Keep the bottom-left convention
// of the depth framebuffer so the kernel sees the same taps as WebGL.
export function depthMap(view,scratch){
 const {casters,matrix,size,density,ox,oy}=view;
 const depth=new Float32Array(size*size).fill(-1e5);
 const transform=new Matrix4();
 for(let item of casters){
   const xyz=item.geometry.attributes.position.array;
   const m=transform.multiplyMatrices(matrix,item.matrixWorld).elements;
   for(let j=0;j<xyz.length;j+=3){
     const x=xyz[j],y=xyz[j+1],z=xyz[j+2];
     scratch[j]=(m[0]*x+m[4]*y+m[8]*z+m[12])*density+ox;
     scratch[j+1]=(m[1]*x+m[5]*y+m[9]*z+m[13])*density+oy;
     scratch[j+2]=m[2]*x+m[6]*y+m[10]*z+m[14]
   }
   for(let j=0;j<xyz.length;j+=9){
     const x=scratch[j],y=scratch[j+1],z=scratch[j+2],bx=scratch[j+3],by=scratch[j+4],cx=scratch[j+6],cy=scratch[j+7];
     const l=Math.max(0,Math.ceil(Math.min(x,bx,cx)-.5)),r=Math.min(size-1,Math.floor(Math.max(x,bx,cx)-.5));
     const b=Math.max(0,Math.ceil(Math.min(y,by,cy)-.5)),t=Math.min(size-1,Math.floor(Math.max(y,by,cy)-.5));
     if(l>r||b>t)continue;
     const u=bx-x,v=by-y,a=cx-x,q=cy-y,div=u*q-v*a;
     if(Math.abs(div)<1e-6)continue;
     const sx=q/div,sy=-a/div,tx=-v/div,ty=u/div,za=scratch[j+5]-z,zb=scratch[j+8]-z;
     for(let py=b;py<=t;py++){
       let e=(l+.5-x)*sx+(py+.5-y)*sy,f=(l+.5-x)*tx+(py+.5-y)*ty;
       for(let px=l,p=py*size+l;px<=r;px++,p++,e+=sx,f+=tx){
          if(e<0||f<0||e+f>1)continue;
          const d=z+e*za+f*zb;
          if(d>depth[p])depth[p]=d
       }
     }
   }
 }
 return depth
}
export function softVisibility(view,map){
 const {rotation,size,density,ox,oy,radius}=view;
 const m=rotation.elements;
 const bias=.147+.015*density;
 const offsets=disk.slice();
 for(let i=0;i<offsets.length;i+=3){offsets[i]*=radius;offsets[i+1]*=radius}
 return (x,y,z,nx,ny,nz)=>{
   const facing=nx*m[2]+ny*m[5]+nz*m[8];
   if(facing<.044)return 0;
   const a=nx*m[0]+ny*m[3]+nz*m[6],b=nx*m[1]+ny*m[4]+nz*m[7];
   const u=(x*m[0]+y*m[3]+z*m[6])*density+ox,v=(x*m[1]+y*m[4]+z*m[7])*density+oy;
   const d=x*m[2]+y*m[5]+z*m[8];
   let total=0;
   for(let i=0;i<offsets.length;i+=3){
     const tx=Math.floor(u+offsets[i]),ty=Math.floor(v+offsets[i+1]);
     if(tx<0||ty<0||tx>=size||ty>=size)continue;
     // Compare against the receiver tangent plane, including the subpixel
     // location of the actual depth sample, not the ideal disk location.
     const gap=(map[tx+ty*size]-d)*density*facing+(tx+.5-u)*a+(ty+.5-v)*b-bias;
     if(gap>0)total+=offsets[i+2]*Math.min(1,gap*2.16)
   }
   return total*facing
 }
}
