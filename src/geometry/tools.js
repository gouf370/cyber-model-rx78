import * as T from 'three';
import {toCreasedNormals} from 'three/addons/utils/BufferGeometryUtils.js';
import {groupMap,groups,parts} from '../inventory.js';

export const D=Math.PI/180, PI=Math.PI, TAU=PI*2, sides=[-1,1];
export const V=(x,y,z)=>new T.Vector3(x,y,z);
export const vec=a=>Array.isArray(a)?V(...a):a;
export const trans=(x,y,z)=>new T.Matrix4().makeTranslation(x,y,z);
export const rot=(x=0,y=0,z=0,order='XYZ')=>new T.Matrix4().makeRotationFromEuler(new T.Euler(x*D,y*D,z*D,order));
export const at=(x,y,z,rx=0,ry=0,rz=0,order)=>trans(x,y,z).multiply(rot(rx,ry,rz,order));
export const axis=a=>typeof a==='string'?({x:V(1,0,0),y:V(0,1,0),z:V(0,0,1)})[a]:vec(a).clone().normalize();
export function hinge(pivot,ax,deg,translation=[0,0,0]){
  return trans(...pivot.map((n,i)=>n+translation[i])).multiply(new T.Matrix4().makeRotationAxis(axis(ax),deg*D)).multiply(trans(...pivot.map(n=>-n)));
}
export const motion=(key,pivot,ax,angle,shift=[0,0,0],from=0,to=100)=>({key,pivot,axis:ax,angle,shift,from,to});
export const slide=(key,shift,from,to)=>motion(key,[0,0,0],'x',0,shift,from,to);
export const clamp=(x,l=0,h=1)=>Math.max(l,Math.min(h,x));
export const palette={
  white:0xefefeb, snow:0xf2f2ef, off:0xd3d5d7, ceramic:0xe4e6e7, whiteEdge:0xa2abb7,
  blue:0x176ac4, sky:0x2781ce, navy:0x194994, blueEdge:0x103568, deep:0x0b254b,
  red:0xda3f31, vermilion:0xe44431, crimson:0xa21d21, maroon:0x72151e,
  yellow:0xffb838, gold:0xffc331, amber:0xe89112, shade:0xb4600b, eye:0xffc734,lens:0xe12234,
  graphite:0x4b505b, carbon:0x383d47, gun:0x484f5b, steel:0x6d7989, nickel:0x8e9aab, alloy:0x5b687b,iron:0x3a4250,
  black:0x121a26, rubber:0x252e3b, slot:0x162235, void:0x0b101a, seam:0x778494,
  crystal:0xe5ebef,facet:0xe0e7ed,frost:0xc0ddf4, glass:0xb9d6e4, window:0x47627c, beam:0xff75af, beamcore:0xffbddc,
  ink:0x283344, paint:0xde383e, greyInk:0x535966, snowInk:0xf1f4fa, goldInk:0xffc62c, clearEye:0x91a5b3,
  film:0xf4f9fc,foilEdge:0xbf7810, ruby:0x8e0925
};

let layer=0,placement='';
export function mark(f,level=2,key=''){
 const old=layer,last=placement;layer=level;placement=key;
 try{f()}finally{layer=old;placement=last}
}
export function initParts(){
  for(const m of groups){
    m.node=new T.Group();m.node.name=m.key;m.node.matrixAutoUpdate=false;
    for(const p of m.parts){p.node=null;p.idx=parts.indexOf(p)+1;p.motion=[];p.rest=new T.Matrix4()}
  }
}
// Coordinates at component rest. The transform for each joint is rebuilt from rest.
export function factory(group,rest=new T.Matrix4(),moves=[]){
  return (code,dir,opt={})=>{
    const p=groupMap[group].parts.find(x=>x.raw===code&&!x.node);
    if(!p)throw Error('Missing or duplicate '+group+' / '+code);
    const node=new T.Group();node.name=p.key;node.matrixAutoUpdate=false;
    Object.assign(p,{node,dir,rest,motion:moves},opt);node.userData.p=p;
    groupMap[group].node.add(node);return node;
  }
}
export function sub(parent,position=[0,0,0],angles=[0,0,0],order='XYZ'){
  let g=new T.Group();g.position.set(...position);g.rotation.set(...angles.map(n=>n*D),order);parent.add(g);return g;
}
export function put(parent,color,geo,x=0,y=0,z=0,angles){
  const m=new T.Mesh(geo,null);m.position.set(x,y,z);if(angles)m.rotation.set(...angles.map(n=>n*D));
  m.userData={color,layer,placement};parent.add(m);return m;
}
function tri(target,a,b,c){target.push(...a,...b,...c)}
function quad(t,a,b,c,d){tri(t,a,b,c);tri(t,a,c,d)}
// Caps use planar earcut, also for hollow cross sections.
function cap(buf,ring,reverse,ax='y',inner){
  let project=({x:p=>[p[2],p[1]],y:p=>[p[0],p[2]],z:p=>[p[0],p[1]]})[ax];
  const points=r=>r.map(p=>new T.Vector2(...project(p))),hole=inner?[points(inner)]:[];
  const faces=T.ShapeUtils.triangulateShape(points(ring),hole),list=inner?ring.concat(inner):ring;
  for(let [a,b,c] of faces){if(reverse)tri(buf,list[a],list[c],list[b]);else tri(buf,list[a],list[b],list[c])}
}
function raw(buf,smooth=0){
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(buf,3));
  if(smooth>0)g=toCreasedNormals(g,smooth*D);else g.computeVertexNormals();return g
}
export function polyhedron(parent,color,pts,faces,smooth=0){
  const buf=[];
  for(const f of faces)for(let i=2;i<f.length;i++)tri(buf,pts[f[0]],pts[f[i-1]],pts[f[i]]);
  return put(parent,color,raw(buf,smooth))
}
// In XZ, each ring winds counterclockwise (+X to +Z), bottom to top.
export function rings(parent,c,levels,smooth=0,inner=null,caps=true){
  let buf=[];
  function sidesFor(rr,rev){
    for(let l=0;l<rr.length-1;l++){
      const a=rr[l], b=rr[l+1];
      if(a.length!==b.length)throw Error('Inconsistent section lengths');
      for(let i=0;i<a.length;i++){
        const j=(i+1)%a.length;
        if(rev)quad(buf,a[i],a[j],b[j],b[i]);else quad(buf,a[i],b[i],b[j],a[j]);
      }
    }
  }
  sidesFor(levels,false);if(inner)sidesFor(inner,true);
  if(caps){cap(buf,levels[0],false,'y',inner?.[0]);cap(buf,levels.at(-1),true,'y',inner?.at(-1))}
  return put(parent,c,raw(buf,smooth));
}
export const oct=(w,d,ch=.12)=>{let a=w/2,b=d/2,k=Math.min(a,b,Math.min(w,d)*ch);return [[-a+k,-b],[a-k,-b],[a,-b+k],[a,b-k],[a-k,b],[-a+k,b],[-a,b-k],[-a,-b+k]]};
export const oval=(w,d,power=2,n=24,offset=0)=>Array.from({length:n},(_,i)=>{
  let a=i*TAU/n+offset, f=n=>Math.sign(n)*Math.abs(n)**(2/power);
  return [w*.5*f(Math.cos(a)),d*.5*f(Math.sin(a))];
});
export function section([y,w,d,z=0,x=0,ch=.12],n,shrink=0){
  let cnt=n?oval(w-shrink*2,d-shrink*2,ch<1?2:ch,n):oct(w-shrink*2,d-shrink*2,ch);
  return cnt.map(([u,v])=>[x+u,y,z+v]);
}
export function loft(parent,c,rows,{n=0,smooth=n?48:0,wall=0}={}){
  return rings(parent,c,rows.map(r=>section(r,n)),smooth,wall>0?rows.map(r=>section(r,n,wall)):null);
}
// A partial rounded shell with optional offsets along its cut.
export function shell(parent,c,rows,start,end,thick=.75,n=16,smooth=46,edge){
  let buf=[];const r=rows.map(([y,w,d,z=0,x=0,pow=2],k)=>{
    let row=[],inr=[];
    for(let i=0;i<=n;i++){
      let a=(start+(end-start)*i/n)*D;
      const amp=v=>Math.sign(v)*Math.abs(v)**(2/pow);
      let u=amp(Math.cos(a)),v=amp(Math.sin(a)),dy=edge?edge(u,v,i,k):0;
      row.push([x+w*u/2,y+dy,z+d*v/2]);inr.push([x+(w/2-thick)*u,y+dy,z+(d/2-thick)*v]);
    }return [row,inr]
  });
  for(let k=1;k<r.length;k++){
    let [a,b]=r[k-1],[u,v]=r[k];
    for(let i=0;i<n;i++){
      quad(buf,a[i],u[i],u[i+1],a[i+1]);quad(buf,b[i],b[i+1],v[i+1],v[i]);
    }
    quad(buf,a[0],b[0],v[0],u[0]);quad(buf,a[n],u[n],v[n],b[n])
  }
  for(let i=0;i<n;i++){
    let [a,b]=r[0],[u,v]=r.at(-1);
    quad(buf,a[i],a[i+1],b[i+1],b[i]);quad(buf,u[i],v[i],v[i+1],u[i+1]);
  }
  return put(parent,c,raw(buf,smooth));
}
export function box(parent,c,x,y,z,w,h,d,b=0,angles){
  if(!b)return put(parent,c,new T.BoxGeometry(w,h,d),x,y,z,angles);
  b=Math.min(w*.42,h*.42,d*.42,b);
  const ys=[-h*.5,-h*.5+b,h*.5-b,h*.5];
  const r=ys.map((t,i)=>{
    let k=(i==0||i==3)?b*.78:0;
    return oct(w-2*k,d-2*k,(b-.8*k)/Math.min(w-2*k,d-2*k)).map(([u,v])=>[u,t,v])
  });
  const m=rings(parent,c,r,49);m.position.set(x,y,z);
  if(angles)m.rotation.set(...angles.map(a=>a*D));return m
}
export function shape(parent,c,points,z,depth,b=0,holes=[]){
  // three r180 bundles Earcut 3.0.1. In the hashed path (>80 vertices)
  // the bounds scan skips vertex 0. Starting on a unique extremum can
  // make a cap triangle bridge an entire hole. Rotate the loop, never the
  // part, so that the first (clockwise) vertex lies inside those bounds.
  if(points.length+holes.reduce((n,h)=>n+h.length,0)>80){
    let loop=points.map(q=>new T.Vector2(...q));
    if(!T.ShapeUtils.isClockWise(loop))loop.reverse();
    const safe=loop.findIndex((v,i)=>['x','y'].every(k=>
      loop.some((p,j)=>i!==j&&p[k]<=v[k])&&loop.some((p,j)=>i!==j&&p[k]>=v[k])));
    if(safe>=0)points=loop.slice(safe).concat(loop.slice(0,safe)).map(p=>p.toArray());
    holes=holes.map(h=>T.ShapeUtils.isClockWise(h.map(p=>new T.Vector2(...p)))?h.slice().reverse():h);
  }
  let path=new T.Shape(points.map(q=>new T.Vector2(...q)));
  for(let h of holes)path.holes.push(new T.Path(h.map(q=>new T.Vector2(...q))));
  b=Math.min(b,depth*.35);
  let geo=new T.ExtrudeGeometry(path,{depth:depth-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:1,curveSegments:12});
  geo.translate(0,0,-depth/2+b);return put(parent,c,geo,0,0,z)
}
export function side(parent,c,pts,x,d,b=0,holes=[]){
  // points are [z,y] pairs, positive x is the machine's left
  let m=shape(parent,c,pts.map(([z,y])=>[-z,y]),0,d,b,holes.map(h=>h.map(([z,y])=>[-z,y])));
  m.rotation.y=PI/2;m.position.x=x;return m;
}
export function flat(parent,c,pts,y,d,b=0,holes=[]){
  let m=shape(parent,c,pts,0,d,b,holes);m.rotation.x=PI/2;m.position.y=y;return m;
}
export function cyl(parent,c,x,y,z,r,h,a='y',rt=r,n=20,open=false){
  const m=put(parent,c,new T.CylinderGeometry(rt,r,h,n,1,open),x,y,z);
  m.quaternion.setFromUnitVectors(V(0,1,0),axis(a));return m
}
export function ball(parent,c,x,y,z,a,b=a,d=a,n=20){
  let m=put(parent,c,new T.SphereGeometry(1,n,Math.max(5,Math.floor(n*.6))),x,y,z);m.scale.set(a,b,d);return m;
}
export function rod(parent,c,from,to,r,rt=r,n=12){
  let a=vec(from),b=vec(to),v=b.clone().sub(a);
  return cyl(parent,c,...a.clone().lerp(b,.5).toArray(),r,v.length(),v,rt,n);
}
export function strut(parent,c,from,to,w,depth=w,b=.04){
  let a=vec(from),v=vec(to).clone().sub(a),m=box(parent,c,...a.clone().addScaledVector(v,.5).toArray(),w,v.length(),depth,b);
  m.quaternion.setFromUnitVectors(V(0,1,0),v.normalize());return m;
}
export function tube(parent,c,x,y,z,r,R,h,a='y',n=28){
  let m=loft(parent,c,[[-h/2,2*r,2*r],[h/2,2*r,2*r]],{n,wall:r-R});
  m.position.set(x,y,z);m.quaternion.setFromUnitVectors(V(0,1,0),axis(a));return m;
}
export function torus(parent,c,x,y,z,r,wall,a='z',n=24){
  const m=put(parent,c,new T.TorusGeometry(r,wall,6,n),x,y,z);m.quaternion.setFromUnitVectors(V(0,0,1),axis(a));return m
}
export function disk(parent,c,x,y,z,r,h,a='x',inner='graphite',slot=false){
  const v=axis(a),pos=V(x,y,z),p=f=>pos.clone().addScaledVector(v,f).toArray();
  cyl(parent,c,x,y,z,r*.9,h,a,r,28);tube(parent,c,...p(h/2+.09),r,r*.76,.23,a);
  cyl(parent,inner,...p(h/2+.015),r*.77,.05,a,r*.77,28);
  if(slot){
    let n=sub(parent,p(h/2+.06));
    n.quaternion.setFromUnitVectors(V(0,0,1),v);box(n,c==='white'?'off':'rubber',0,0,0,r*1.38,r*.18,.10,.035,[0,0,-47])
  }
}
// Write each bin into its final arrays once. Position / normal pairs stay
// in corner order, including hard edges, so gl_VertexID still gives the
// barycentric coordinates and the CPU pick buffer sees the same triangles.
function assemble(segments){
  let n=0;
  for(let m of segments)n+=(m.geometry.index||m.geometry.attributes.position).count;
  const positions=new Float32Array(n*3),normals=new Float32Array(n*3);
  const normalMatrix=new T.Matrix3();
  // A pole or a tapered grid can collapse an edge after conversion to
  // float32. Store only triangles with area, preserving the order and the
  // split normals of the rest (including genuinely thin lettering).
  const pa=V(),pb=V(),pc=V();
  let offset=0;
  for(let m of segments){
    const {attributes:{position:a,normal:b},index}=m.geometry;
    const matrix=m.matrixWorld;
    normalMatrix.getNormalMatrix(matrix);
    const f=matrix.elements,g=normalMatrix.elements,p=a.array,t=b.array;
    const end=(index||a).count;
    for(let i=0;i<end;i++){
      const k=3*(index?index.array[i]:i);
      const x=p[k],y=p[k+1],z=p[k+2],tx=t[k],ty=t[k+1],tz=t[k+2];
      positions[offset]=f[0]*x+f[4]*y+f[8]*z+f[12];
      positions[offset+1]=f[1]*x+f[5]*y+f[9]*z+f[13];
      positions[offset+2]=f[2]*x+f[6]*y+f[10]*z+f[14];
      const nx=g[0]*tx+g[3]*ty+g[6]*tz,ny=g[1]*tx+g[4]*ty+g[7]*tz,nz=g[2]*tx+g[5]*ty+g[8]*tz;
      const length=1/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1);
      normals[offset]=nx*length;normals[offset+1]=ny*length;normals[offset+2]=nz*length;
      offset+=3;
      if(offset%9===0){
        pa.fromArray(positions,offset-9);
        pb.fromArray(positions,offset-6).sub(pa);
        pc.fromArray(positions,offset-3).sub(pa);
        if(!pb.cross(pc).lengthSq())offset-=9
      }
    }
  }
  const g=new T.BufferGeometry();
  const pack=data=>new T.BufferAttribute(offset===data.length?data:data.slice(0,offset),3);
  g.setAttribute('position',pack(positions));
  g.setAttribute('normal',pack(normals));g.computeBoundingBox();
  return g
}
export function finalize(){
  let meshes=0,triangles=0;
  for(let p of parts){
    const root=p.node;if(!root)continue;
    root.updateMatrixWorld(true);
    const bins=new Map();
    root.traverse(m=>{
      if(!m.isMesh)return;
      const {color,layer,placement}=m.userData;
      if(!palette[color])throw Error(p.key+' color '+color);
      const k=color+'/'+layer+'/'+(placement||'');
      if(!bins.has(k))bins.set(k,[]);bins.get(k).push(m)
    });
    root.clear();
    p.box=new T.Box3();
    for(const [k,segments] of bins){
      const [color,layer,placement]=k.split('/');
      const geo=assemble(segments);p.box.union(geo.boundingBox);
      const mesh=new T.Mesh(geo,null);mesh.name=p.key;mesh.userData={color,layer:+layer,p,placement};
      root.add(mesh);meshes++;triangles+=geo.attributes.position.count/3
    }
    p.center=p.box.getCenter(V());p.radius=p.box.getSize(V()).length()*.5;
  }
  return {meshes,triangles}
}
