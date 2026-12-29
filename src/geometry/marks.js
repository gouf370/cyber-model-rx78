import {filmPlan,contour} from './stock.js';
// Decals are built in the owner's rest space, never in the camera plane.
// Clip the ink to the actual carrier faces, then resolve which face is outermost.
// This preserves type counters, bent surfaces, openings, the pick ID and all joints.
import * as T from 'three';
import {V,rot,mark,put} from './tools.js';
import {printWidth} from './print-scale.js';
import {parts} from '../inventory.js';
import {triangulate} from './lettering.js';
import {artwork,groupFor,describe} from './artwork.js';
export const placements=[];
// The public #01–#91 numbering predates the current mesh builders.
// Keep the example last and the printed checklist independent of build order.
export const checklist=`
head-c4:ア head-c5:ウイ head-d20:え head-d19:え chest-a13:こ chest-a20:かすぬな
chest-b8:かKかLO chest-b7:はは chest-b4:とと backpack-g10:のうう backpack-g11-1:か
backpack-g11-2:か waist-e15:し waist-e14:ね right-arm-f13:IHく right-arm-f10:おせ
right-arm-e1:い right-arm-e2:き right-arm-g3:す left-arm-f13:BHIく left-arm-f10:おそ
left-arm-e1:あ left-arm-e2:き left-arm-g4:す right-leg-f6:し right-leg-f5:えそ
right-leg-f9:に right-leg-f12:きそ right-leg-e6:い left-leg-f8:し left-leg-f7:えせ
left-leg-f9:に left-leg-f12:きせ left-leg-e5:あ right-foot-a16:うさ right-foot-a14:つ
right-foot-a15:さぬな right-foot-e3:お right-foot-f2:あ left-foot-a16:うけ
left-foot-a14:つ left-foot-a15:け left-foot-e3:お left-foot-f2:い core-a12:た
core-d12:く core-a11:た core-d13:く core-a8:MN core-b1:こ shield-d22:ふひちて
rifle-k20:AF napalm-g14:E bazooka-d1:BG bazooka-k19:C bazooka-k8:D sabers-d3-1:お
sabers-d3-2:お shield-a17:A
`.trim().split(/\s+/).flatMap(entry=>{
 const [part,ids]=entry.split(':');
 const seen=new Map();
 return Array.from(ids,id=>{
   const i=(seen.get(id)||0)+1;seen.set(id,i);
   return {part,id,key:part+'-'+id.toLowerCase()+(i>1?'-'+i:'')}
 })
});
// Plate numbers identify a location. The ankle arrows printed on page 23
// point the other way from the calf arrows immediately above them.
export const oldPrintKey=new Map([
 ['right-foot-f2-あ','right-foot-f2-い'],
 ['left-foot-f2-い','left-foot-f2-あ']
]);
const order=new Map(checklist.map(({key},i)=>[key,i]));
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
 const layer=extra.example?4:groupFor(id),ordinal=p.markings.filter(v=>v.id===id).length;
 const key=p.key+'-'+(layer>=3?id.toLowerCase():id)+(ordinal?'-'+(ordinal+1):'');
 const meta={key,part:p.key,group:p.group,id,layer,location,name:describe(id),width,point,angles,...extra};
 p.markings.push(meta);placements.push(meta);
 meta.parent=parent;
 return meta
}
export function stamp(parent,id,location,point,angles=[0,0,0],opt={}){
 const width=opt.fit??printWidth[id];
 if(!(width>0))throw Error('No width for '+id);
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
 let x=Infinity,y=Infinity,u=-Infinity,v=-Infinity;
 for(let p of t){
   x=Math.min(x,p[0]);u=Math.max(u,p[0]);
   y=Math.min(y,p[1]);v=Math.max(v,p[1])
 }
 return [x,u,y,v]
}
const overlaps=([a,b,c,d],[i,j,k,l])=>a<j-1e-8&&i<b-1e-8&&c<l-1e-8&&k<d-1e-8;
function carriers(root,frame,box,meta){
 let faces=[];
 let inverse=frame.clone().invert(),m=new T.Matrix4(),p=V();
 root.traverse(obj=>{
   if(!obj.isMesh||obj.userData.layer||meta.base&&!meta.base.includes(obj.userData.color))return;
   const {attributes:{position:pos,normal:ns},index}=obj.geometry;
   m.multiplyMatrices(inverse,obj.matrixWorld);
   // A placement only spans a few square millimetres. Cull the whole
   // submesh first, before projecting its triangles and their normals.
   const depth=meta.depth??3.5;
   const g=obj.geometry;
   if(!g.boundingBox)g.computeBoundingBox();
   const local=g.boundingBox.clone().applyMatrix4(m);
   if(local.max.x<box[0]||local.min.x>box[1]||local.max.y<box[2]||local.min.y>box[3]||
      local.max.z< -depth||local.min.z>depth)return;
   const normalMatrix=new T.Matrix3().getNormalMatrix(m);
   const from=(q,i)=>q.fromBufferAttribute(pos,index?index.getX(i):i).applyMatrix4(m);
   const toPoint=(q,i)=>{
     p.fromBufferAttribute(ns,index?index.getX(i):i).applyMatrix3(normalMatrix).normalize();
     return [q.x,q.y,q.z,p.x,p.y,p.z]
   };
   const l=V(),r=V(),t=V();
   for(let i=0;i<(index||pos).count;i+=3){
     from(l,i);from(r,i+1);from(t,i+2);
     if(Math.min(l.z,r.z,t.z)>depth||Math.max(l.z,r.z,t.z)<-depth)continue;
     const minX=Math.min(l.x,r.x,t.x),maxX=Math.max(l.x,r.x,t.x);
     if(minX>=box[1]-1e-8||box[0]>=maxX-1e-8)continue;
     const minY=Math.min(l.y,r.y,t.y),maxY=Math.max(l.y,r.y,t.y);
     if(minY>=box[3]-1e-8||box[2]>=maxY-1e-8)continue;
     const bounds=[minX,maxX,minY,maxY];
     let a=toPoint(l,i),b=toPoint(r,i+1),c=toPoint(t,i+2);
     let den=area(a,b,c);if(Math.abs(den)<1e-8)continue;
     if(den<0){[b,c]=[c,b];den=-den}
     let u=((b[2]-a[2])*(c[1]-a[1])-(c[2]-a[2])*(b[1]-a[1]))/den,
         v=((b[0]-a[0])*(c[2]-a[2])-(c[0]-a[0])*(b[2]-a[2]))/den;
     if(Math.hypot(u,v)>(meta.slope||3.2))continue;
     const z=([x,y])=>a[2]+(x-a[0])*u+(y-a[1])*v;
     const border=[p=>area(a,b,p),p=>area(b,c,p),p=>area(c,a,p),p=>depth-z(p),p=>depth+z(p)];
     const outward=V(-u,-v,1).normalize();
     const normals=[a,b,c].map(h=>{
       let n=V(...h.slice(3));if(n.dot(outward)<0)n.negate();
       return n.dot(outward)>.65?n:outward
     });
     const normal=q=>{
       const ub=area(c,a,q)/den,uc=area(a,b,q)/den;
       return normals[0].clone().multiplyScalar(1-ub-uc).addScaledVector(normals[1],ub).addScaledVector(normals[2],uc).transformDirection(frame)
     };
     faces.push({z,normal,axis:outward.clone().transformDirection(frame),bounds,border,order:faces.length,color:obj.userData.color})
   }
 });
 return faces
}
function conform(root,meta,frame){
 let {width,id,key,layer}=meta;
 if(!plates.has(id))plates.set(id,artwork(id));
 // Preserve the artwork's centre on the carrier even when its printed
 // width differs from the nominal 100-unit working rectangle.
 const triangles=plates.get(id);
 const [left,right]=extent(triangles.flatMap(a=>a.t)),scale=width/(right-left);
 const art=triangles.map(({t,color})=>({color,t:t.map(([x,y])=>[x*scale,y*scale])}));
 // P.23 kana labels use a clear, unprinted surround. Only apply this to
 // evidenced adhesive labels. Dry transfers have no backing in this build.
 const pigment=extent(art.flatMap(o=>o.t));
 if(layer===2){
   const {bounds,paper,cut}=filmPlan(key,id,pigment);
   const ring=contour(bounds,cut);
   art.unshift(...triangulate(ring).map(t=>({t,color:'film'})));
   meta.film={bounds,paper,cut};
 }

 // The transfer lies on the outside of the cylinder. Its width on a flat
 // sheet is an arc length. Convert it to a chord before face clipping.
 if(meta.wrapX||meta.wrapY){
   const k=meta.wrapX?0:1,r=meta.wrapX||meta.wrapY;
   for(const {t} of art)for(const p of t)p[k]=Math.sin(p[k]/r)*r;
 }
 const limits=extent(art.flatMap(item=>item.t));
 const surfaces=carriers(root,frame,limits,meta);
 const visible=new Map(),colors=new Set();
 const lift=.009;
 // Test the winding at the same precision used in the renderer and GLB.
 // Coplanar fragments can collapse or invert at a clipping boundary.
 const direction=V(0,0,1).transformDirection(frame);
 const points=[V(),V(),V()],a3=V(),b3=V();
 const cast=(corner,v,z)=>{
   corner.set(v[0],v[1],z).applyMatrix4(frame);
   corner.set(Math.fround(corner.x),Math.fround(corner.y),Math.fround(corner.z))
 };
 let filmTotal=0,filmCovered=0,total=0,covered=0,near=Infinity,far=-Infinity;
 for(let {t,color} of art){
   const a=area(...t),film=color==='film';
   if(film)filmTotal+=Math.abs(a);else total+=Math.abs(a);
   if(!visible.has(color))visible.set(color,{positions:[],normals:[]});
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
         const triangle=[p,q,r],levels=triangle.map(f.z);
         for(let j=0;j<3;j++)cast(points[j],triangle[j],levels[j]+(film?.004:lift));
         a3.subVectors(points[1],points[0]);b3.subVectors(points[2],points[0]);
         // A rounded sliver can remain front-facing yet stand almost
         // perpendicular to its own plastic. Reject that collapsed edge.
         const n=a3.cross(b3);
         if(n.dot(direction)<=0||n.dot(f.axis)<.1*n.length())continue;
         if(film)filmCovered+=Math.abs(d);
         else {
           covered+=Math.abs(d);colors.add(f.color);
           near=Math.min(near,...levels);far=Math.max(far,...levels)
         }
         for(let j=0;j<3;j++){
           buf.positions.push(...points[j].toArray());
           buf.normals.push(...f.normal(triangle[j]).toArray())
         }
       }
     }
   }
 }
 let faces=0;
 mark(()=>{
   for(let [color,{positions,normals}] of visible){
     if(!positions.length)continue;
     if(color!=='film')faces+=positions.length/9;
     const geo=new T.BufferGeometry();
     geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
     geo.setAttribute('normal',new T.Float32BufferAttribute(normals,3));put(root,color,geo);
   }
 },layer,key);
 if(!faces){near=far=0}
 meta.coverage=covered/total;meta.faceCount=faces;meta.range=[near,far];meta.baseColors=[...colors];
 if(filmTotal)meta.filmCoverage=filmCovered/filmTotal;
 meta.height=pigment[3]-pigment[2];
 return (near+far)/2+lift;
}
export function settleMarks(){
 // Keep every numbered guide entry stable even when new examples are added.
 placements.sort((a,b)=>order.get(a.key)-order.get(b.key));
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
   p.decals=(p.markings[0].example?'作例加贴 · ':p.markings[0].layer===1?'p.10 箔贴 · ':'p.23 · ')+list
 }
}
