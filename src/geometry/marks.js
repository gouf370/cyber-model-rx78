// Decals are built in the owner's rest space, never in the camera plane.
// Clip the ink to the actual carrier faces, then resolve which face is outermost.
// This preserves type counters, bent surfaces, openings, the pick ID and all joints.
import * as T from 'three';
import {V,rot,mark,put} from './tools.js';
import {parts} from '../inventory.js';
import {artwork,groupFor,describe,kindNames} from './artwork.js';
export const placements=[];
const plates=new Map();
export function resetMarks(){
 placements.length=0;
 for(const p of parts){p.markings=[];delete p.decals}
}
function place(parent,id,location,point,angles,width,extra){
 let node=parent;
 while(node&&!node.userData.p)node=node.parent;
 const p=node?.userData.p;
 if(!p||!groupFor(id))throw Error('Invalid placement '+id);
 const layer=groupFor(id),ordinal=p.markings.filter(v=>v.id===id).length;
 const key=p.key+'-'+(layer===3?id.toLowerCase():id)+(ordinal?'-'+(ordinal+1):'');
 const meta={key,part:p.key,group:p.group,id,layer,location,name:describe(id),width,point,angles,...extra};
 p.markings.push(meta);placements.push(meta);
 meta.parent=parent;
 return meta
}
export function stamp(parent,id,location,point,width,angles=[0,0,0],opt={}){
 return place(parent,id,location,point,angles,width,opt);
}
// Foil is burnished over a moulded lens (p.10). Its contoured masks share
// the carrier's construction coordinates, unlike a printed marking.
export function burnish(parent,id,location,point,width,angles,draw){
 const meta=place(parent,id,location,point,angles,width,{lens:true});
 mark(draw,1,meta.key);
}
function area(a,b,c){return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])}
const close=(a,b)=>Math.abs(a-b)<1e-7;
function clip(loop,line,invert=false){
 if(!loop.length)return loop;
 let prev=loop.at(-1),last=line(prev)*(invert?-1:1),result=[];
 for(const v of loop){
   let d=line(v)*(invert?-1:1);
   if((d<0)!==(last<0)){
     const t=last/(last-d);
     result.push([prev[0]+t*(v[0]-prev[0]),prev[1]+t*(v[1]-prev[1])])
   }
   if(d>=0)result.push(v);
   prev=v;last=d;
 }
 return result
}
function inner(loop,borders){
 for(const h of borders){loop=clip(loop,h);if(loop.length<3)return []}
 return loop
}
// Difference of a convex polygon and a convex occluder. Ignore the shared
// edge between consecutive triangles, which has no area.
function subtract(a,borders){
 if(borders.some(line=>a.every(p=>line(p)<=1e-8)))return [a];
 const pieces=[];
 for(let line of borders){
   let outside=clip(a,line,true);
   if(outside.length>2)pieces.push(outside);
   a=clip(a,line);if(a.length<3)break
 }
 return pieces
}
function extent(t){
 return [Math.min(...t.map(p=>p[0])),Math.max(...t.map(p=>p[0])),Math.min(...t.map(p=>p[1])),Math.max(...t.map(p=>p[1]))]
}
const overlaps=([a,b,c,d],[i,j,k,l])=>a<j-1e-8&&i<b-1e-8&&c<l-1e-8&&k<d-1e-8;
function carriers(root,frame,box,meta){
 let faces=[];
 let inverse=frame.clone().invert(),m=new T.Matrix4(),p=V();
 root.traverse(obj=>{
   if(!obj.isMesh||obj.userData.layer||meta.base&&!meta.base.includes(obj.userData.color))return;
   const {attributes:{position:pos},index}=obj.geometry;
   m.multiplyMatrices(inverse,obj.matrixWorld);
   const toPoint=i=>p.fromBufferAttribute(pos,index?index.getX(i):i).applyMatrix4(m).toArray();
   const depth=meta.depth??3.5;
   for(let i=0;i<(index||pos).count;i+=3){
     let a=toPoint(i),b=toPoint(i+1),c=toPoint(i+2);
     if(Math.min(a[2],b[2],c[2])>depth||Math.max(a[2],b[2],c[2])<-depth)continue;
     const bounds=extent([a,b,c]);if(!overlaps(bounds,box))continue;
     let den=area(a,b,c);if(Math.abs(den)<1e-8)continue;
     if(den<0){[b,c]=[c,b];den=-den}
     let u=((b[2]-a[2])*(c[1]-a[1])-(c[2]-a[2])*(b[1]-a[1]))/den,
         v=((b[0]-a[0])*(c[2]-a[2])-(c[0]-a[0])*(b[2]-a[2]))/den;
     if(Math.hypot(u,v)>(meta.slope||3.2))continue;
     const z=([x,y])=>a[2]+(x-a[0])*u+(y-a[1])*v;
     const border=[p=>area(a,b,p),p=>area(b,c,p),p=>area(c,a,p),p=>depth-z(p),p=>depth+z(p)];
     faces.push({z,bounds,border,order:faces.length,color:obj.userData.color})
   }
 });
 return faces
}
function conform(root,meta,frame){
 let {width,id,key,layer}=meta;
 if(!plates.has(id))plates.set(id,artwork(id));
 const art=plates.get(id).map(({t,color})=>({color,t:t.map(([x,y])=>[x*width*.01,y*width*.01])}));
 const limits=extent(art.flatMap(item=>item.t));
 const surfaces=carriers(root,frame,limits,meta);
 const visible=new Map(),colors=new Set();
 const lift=.009,hold=V();
 let total=0,covered=0,near=Infinity,far=-Infinity;
 for(let {t,color} of art){
   const a=area(...t);total+=Math.abs(a);
   if(!visible.has(color))visible.set(color,[]);
   const buf=visible.get(color),bbox=extent(t);
   const faces=surfaces.filter(f=>overlaps(f.bounds,bbox));
   for(const f of faces){
     let loop=inner(t,f.border);
     if(loop.length<3)continue;
     let chunks=[loop];
     for(let front of faces){
       if(f===front||!overlaps(front.bounds,f.bounds))continue;
       let offset=front.order<f.order?1e-6:-1e-6;
       let inFront=q=>front.z(q)-f.z(q)+offset;
       if(loop.every(q=>inFront(q)<=0))continue;
       let lines=front.border.concat(inFront);
       chunks=chunks.flatMap(u=>subtract(u,lines));
       if(!chunks.length)break;
     }
     for(const poly of chunks){
       for(let i=2;i<poly.length;i++){
         let p=poly[0],q=poly[i-1],r=poly[i],d=area(p,q,r);
         if(Math.abs(d)<2e-9)continue;
         if(d<0)[q,r]=[r,q];
         covered+=Math.abs(d);colors.add(f.color);
         for(let v of [p,q,r]){
           let z=f.z(v);near=Math.min(near,z);far=Math.max(far,z);
           hold.set(v[0],v[1],z+lift).applyMatrix4(frame);buf.push(hold.x,hold.y,hold.z)
         }
       }
     }
   }
 }
 let faces=0;
 mark(()=>{
   for(let [color,positions] of visible){
     if(!positions.length)continue;
     faces+=positions.length/9;
     const geo=new T.BufferGeometry();
     geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
     geo.computeVertexNormals();put(root,color,geo);
   }
 },layer,key);
 if(!faces){near=far=0}
 meta.coverage=covered/total;meta.faceCount=faces;meta.range=[near,far];meta.baseColors=[...colors];
 meta.height=limits[3]-limits[2];
 return (near+far)/2+lift;
}
export function settleMarks(){
 for(let p of parts){
   if(!p.markings.length)continue;
   const root=p.node;root.updateMatrixWorld(true);
   for(let meta of p.markings){
     let {parent,point,angles}=meta;
     const frame=parent.matrixWorld.clone().multiply(new T.Matrix4().makeTranslation(...point)).multiply(rot(...angles));
     let z=meta.lens?0:conform(root,meta,frame);
     meta.center=V(0,0,z).applyMatrix4(frame).toArray();
     meta.normal=V(0,0,1).transformDirection(frame).toArray();
     meta.up=V(0,1,0).transformDirection(frame).toArray();
     delete meta.parent;
   }
   const list=p.markings.map(v=>v.id+' '+v.name+'（'+v.location+'）').join(' · ');
   p.decals=(p.markings[0].layer===1?'p.10 箔贴 · ':'p.23 · ')+list
 }
}
