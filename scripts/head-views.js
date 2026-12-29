// Reproduce the seven photograph cameras on either revision. No reference
// images needed. The old and new parts get the same shader and projection.
// BASE=/path/to/previous node scripts/head-views.js artifacts/head-old
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {Matrix4} from 'three';
import {V,hinge} from '../src/geometry/tools.js';
import {forkPin,looseAngle} from '../src/geometry/neck-joints.js';
import {orientation} from '../src/view.js';
import {raster} from '../src/raster.js';
import {capture} from './image.js';
const [out='artifacts/head-views',...choose]=process.argv.slice(2);
const previous=!!process.env.BASE;
const get=file=>import(pathToFileURL(path.resolve(process.env.BASE||'.','src',file+'.js')));
const {initParts,finalize}=await get('geometry/tools');
const {head}=await get('geometry/head');
const {groupMap}=await get('inventory');
const {resetMarks,settleMarks}=await get('geometry/marks');
initParts();resetMarks();head();settleMarks();finalize();
const {node,parts}=groupMap.head;
for(const p of parts)p.node.matrix.identity();
fs.mkdirSync(out,{recursive:true});
const {cameras}=JSON.parse(fs.readFileSync(process.env.CAMERAS||'docs/head-cameras.json','utf8'));
const keep=new Map();
const frames={};
for(const [id,[yaw,pitch,roll,scale,x,y,F]] of Object.entries(cameras)){
 if(choose.length&&!choose.includes(id))continue;
 const sg=id.startsWith('sg'),w=sg?560:715,h=({sg23:456,sg24:514,sg25:481})[id]||477;
 const dx=sg?(id==='sg23'?360:320):0;
 const rot=new Matrix4().makeRotationZ(-roll*Math.PI/180).multiply(orientation(yaw,pitch));
 const cam={yaw:0,pitch:0,x:x-w/2-dx,y:y-h/2,scale,center:V()};
 node.traverse(o=>{
   if(!o.isMesh)return;
   const {p,layer}=o.userData;
   o.visible=!['G6','H14'].includes(p.raw)&&(!sg||p.raw!=='H12')&&
     (!layer||layer===1&&(!sg||p.raw==='C4'));
   if(!o.visible)return;
   if(!keep.has(o))keep.set(o,o.geometry);
   const g=keep.get(o).clone();
   // kg3..6 have the loose H12 fork tilted out. Only v3 models its pivot.
   if(!previous&&p.raw==='H12')g.applyMatrix4(hinge(forkPin,'x',looseAngle));
   g.applyMatrix4(rot);
   const a=g.attributes.position;
   // Project vertices before the orthographic rasterizer. Material shading
   // uses the oriented surface normals. Do not distort them by the scale.
   for(let i=0;i<a.count;i++){
     const f=F/(F-a.getZ(i));
     a.setXY(i,a.getX(i)*f,a.getY(i)*f)
   }
   g.computeBoundingBox();g.computeBoundingSphere();o.geometry=g;
 });
 const {pick}=raster(node,cam,w,h,{pickOnly:true});
 const bounds={};
 for(const p of parts){
    let l=w,t=h,r=-1,b=-1,n=0;
    for(let i=0;i<pick.length;i++)if(pick[i]===p.idx){
       const u=i%w,v=Math.floor(i/w);
       l=Math.min(l,u);t=Math.min(t,v);r=Math.max(r,u);b=Math.max(b,v);n++
    }
    if(n)bounds[p.raw]=[l+dx,t,r+dx+1,b+1,n];
 }
 frames[id]={w,h,dx,bounds};
 if(!process.env.BOUNDS_ONLY)capture(node,out+'/'+id+'.png',{cam,w,h,
    factor:+process.env.SAMPLES||2,clay:!!process.env.CLAY,light:+process.env.LAMP||0,quality:2});
}
fs.writeFileSync(out+'/bounds.json',JSON.stringify(frames,null,1)+'\n');
console.log('Head registration',Object.keys(frames).length,'views in',out);
