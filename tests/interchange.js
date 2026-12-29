// Decode the files again, using both a glTF validator and an independent
// loader. Reassemble the loaded, indexed buffers for the kit's CPU rasterizer
// so the same camera and part IDs can be tested without a browser.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import validator from 'gltf-validator';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {build} from '../src/kit.js';
import {byKey,parts} from '../src/inventory.js';
import {placements} from '../src/geometry/marks.js';
import {palette,trans,V} from '../src/geometry/tools.js';
import {theme} from '../src/finish.js';
import {fit} from '../src/view.js';
import {apply,defaults,shown} from '../src/rig.js';
import {raster} from '../src/raster.js';
import {markCamera} from '../src/mark-view.js';
import {capture} from '../scripts/image.js';
const folder=process.argv[2]||'artifacts/export',dest=path.join(folder,'reopened');
const at=p=>path.join(folder,p);
const json=p=>JSON.parse(fs.readFileSync(at(p+'.json'),'utf8'));
const save=(k,result)=>fs.writeFileSync(path.join(dest,k+'.json'),JSON.stringify(result,null,1)+'\n');
fs.mkdirSync(dest,{recursive:true});
const {root}=build();
const sorted=array=>[...array].sort();
const toMesh=(geo,owner,layer,placement,color)=>{
 const m=new T.Mesh(geo,null);
 m.userData={p:owner,color,layer,placement};
 return m
};
const writer=(name,object,cam,w,h)=>capture(object,path.join(dest,name+'.png'),{cam,w,h,factor:1,quality:2});
const round=n=>+n.toFixed(8);
function score(ref,copy,cam,w,h,target){
 const frame=obj=>{
   const mask=new Uint8Array(w*h);
   return {...raster(obj,cam,w,h,{fast:true,mask,target}),mask};
 };
 const a=frame(ref),b=frame(copy);
 let coverage=0,disagree=0,mae=0,inside=0,union=0;
 for(let i=0;i<w*h;i++){
   if(a.pick[i]||b.pick[i]){
     coverage++;
     if(a.pick[i]!==b.pick[i])disagree++;
     for(let c=0;c<4;c++)mae+=Math.abs(a.data[i*4+c]-b.data[i*4+c]);
   }
   if(target){
     if(a.mask[i]||b.mask[i])union++;
     if(a.mask[i]&&b.mask[i])inside++;
   }
 }
 return {coverage,disagree,meanAbs:round(mae/coverage/4),
   ...(target?{union,inside,iou:round(inside/union)}:{})}
}
async function reload(entry,assembled){
 const {name}=entry,poses=json(name+'.pose');
 const contents=fs.readFileSync(at(name+'.glb'));
 assert.equal(contents.length,entry.bytes);
 const validation=await validator.validateBytes(contents,{uri:name+'.glb',maxIssues:24});
 const {numErrors,numWarnings,numInfos,numHints,messages}=validation.issues;
 console.log('Reopened',name,numErrors,numWarnings,numInfos,numHints);
 save(name+'-validation',validation.issues);
 if(numErrors||numWarnings)console.log(messages.slice(0,2));
 assert.equal(numErrors+numWarnings,0);
 const {scene}=await new GLTFLoader().parseAsync(
   contents.buffer.slice(contents.byteOffset,contents.byteOffset+contents.byteLength),'');
 scene.scale.setScalar(1000);scene.updateMatrixWorld(true);
 const result=new T.Group(),instances=new Map(),keys=new Set(),carriers=new Set(),boxes=[];
 let triangles=0,films=0,maxTransform=0,clearance=Infinity;
 assert.equal(scene.children.length,entry.groups);
 apply(defaults());root.updateMatrixWorld(true);
 const expected=new Set(parts.filter(p=>!assembled||shown(p)).map(p=>p.key));
 for(const g of scene.children){
   const {key,instances:count}=g.userData;
   assert.equal(count,g.children.length,key);
   if(!assembled){
     const b=new T.Box3().setFromObject(g,true);
     for(let a of boxes)clearance=Math.min(clearance,Math.max(
       a.min.x-b.max.x,b.min.x-a.max.x,a.min.y-b.max.y,b.min.y-a.max.y));
     boxes.push(b)
   }
   for(const item of g.children){
     const {part,group,runner,markings}=item.userData;
     const p=byKey[part],refs=new Set();
     assert(expected.has(part)&&!instances.has(part),part);
     assert.equal(key,group);assert.equal(p.group,key);assert.equal(p.code,runner);
     const groupNode=new T.Group();groupNode.matrixAutoUpdate=false;
     groupNode.matrix.copy(item.matrixWorld).multiply(new T.Matrix4().makeScale(.001,.001,.001))
       .multiply(trans(-p.center.x,-p.center.y,-p.center.z));
     const delta=Math.max(...groupNode.matrix.elements.map((n,i)=>Math.abs(n-poses[part][i])));
     assert(delta<1e-5,part+' pose '+delta);
     maxTransform=Math.max(maxTransform,delta);
     if(assembled)assert(p.node.matrixWorld.elements.every((n,i)=>Math.abs(n-poses[part][i])<1e-7),part+' pose default');
     instances.set(part,groupNode);result.add(groupNode);
     const paletteKeys=[];
     item.traverse(m=>{
       if(!m.isMesh)return;
       const {layer,placement}=m.geometry.userData;
       const mat=m.material,color=mat.name.split(' · ')[0];
       assert(palette[color]&&layer>=0&&layer<=3,part+' '+color+' '+layer);
       assert.equal(mat.color.getHex(),palette[color],color);
       const info=theme(color,{},layer);
       assert.equal(mat.roughness,info.rough);assert.equal(mat.metalness,info.metal);
       assert.equal(mat.opacity,color==='film'?.045:info.opacity);
       assert.equal(mat.transparent,mat.opacity<1,color);
       assert.equal(mat.side,layer>1?T.FrontSide:T.DoubleSide);
       if(color==='film'){assert.equal(layer,2);films++}
       if(layer){
         assert(p.markings.some(q=>q.key===placement&&q.layer===layer&&!q.example),part);
         keys.add(placement);refs.add(placement);carriers.add(part)
       }
       const geometry=m.geometry.toNonIndexed();
       geometry.scale(1000,1000,1000).translate(...p.center);
       geometry.computeBoundingBox();
       triangles+=geometry.attributes.position.count/3;
       groupNode.add(toMesh(geometry,p,layer,placement,color));
       paletteKeys.push([color,layer,placement||''].join('/'))
     });
     assert.deepEqual(sorted(refs),sorted(markings),part+' label ownership');
     const wanted=p.node.children.filter(m=>m.userData.layer!==4).map(({userData:d})=>[d.color,d.layer,d.placement||''].join('/'));
     assert.deepEqual(sorted(paletteKeys),sorted(wanted),part+' meshes')
   }
 }
 assert.deepEqual(sorted(instances.keys()),sorted(expected));
 assert.equal(instances.size,entry.components);assert.equal(triangles,entry.triangles);
 assert.equal(keys.size,entry.markings);assert.equal(carriers.size,entry.carriers);
 assert(films>0&&clearance>6);
 const checks={name,validator:validator.version(),numErrors,numWarnings,numInfos,numHints,triangles,instances:instances.size,
   groups:scene.children.length,placements:keys.size,owners:carriers.size,films,maxTransform,
   ...(assembled?{}:{groupGapMM:round(clearance)}),views:[],prints:[]};
 if(!assembled){
   for(let [key,node] of instances){
     let p=byKey[key];p.node.matrix.copy(node.matrix);p.node.visible=true;p.node.parent.matrix.identity();
     p.node.parent.visible=true;
     for(let m of p.node.children)m.visible=m.userData.layer!==4
   }
   root.updateMatrixWorld(true)
 }
 const angles=assembled?[[19,6],[-34,9],[171,-6]]:[[0,0]];
 for(let [y,pitch] of angles){
   const w=assembled?548:872,h=assembled?740:820;
   const cam=fit(root,w,h,[y,pitch],.93);
   const check=score(root,result,cam,w,h);
   console.log('View',y,check);
   checks.views.push({y,pitch,...check});
   assert(check.coverage>5000&&check.disagree/check.coverage<.002&&check.meanAbs<.32);
   writer(name+'-'+y,result,cam,w,h)
 }
 const proof=new Set(['left-arm-f13-h','right-arm-f13-i','head-c4-ア','chest-a13-こ','rifle-k20-f','bazooka-d1-g','chest-b8-o']);
 // Put the original and loaded carriers in the same neutral group pose,
 // keeping the local folds of the masks and the real moulded substrate.
 for(const mark of placements){
   if(!keys.has(mark.key))continue;
   apply({...defaults(),view:mark.group,stand:false});
   root.updateMatrixWorld(true);
   const p=byKey[mark.part],a=new T.Group(),b=instances.get(p.key);
   for(let m of p.node.children)if(m.visible){
     const {layer,placement,color}=m.userData;
     a.add(toMesh(m.geometry,p,layer,placement,color))
   }
   a.matrixAutoUpdate=false;a.matrix.copy(p.node.matrixWorld);
   b.removeFromParent();b.matrix.copy(a.matrix);
   const w=290,h=190,cam=markCamera(mark,w,h,undefined,null,true);
   const check=score(a,b,cam,w,h,mark.key);
   if(check.iou<.998||!check.union||check.meanAbs>.38)console.log('Detail',mark.key,check);
   assert(check.union>5&&check.iou>.99&&check.meanAbs<1.6,mark.key+' imprint');
   checks.prints.push({key:mark.key,...check});
   if(!assembled&&proof.has(mark.key)){
      writer('macro-'+String(placements.indexOf(mark)+1).padStart(2,'0'),b,{...cam,scale:cam.scale*2},2*w,2*h);
   }
 }
 assert.equal(checks.prints.length,entry.markings);
 save(name+'-review',checks);
 console.log(name,checks.placements,'min projected print IoU',Math.min(...checks.prints.map(p=>p.iou)),
   'max transform delta',maxTransform,'minimum panel gap',checks.groupGapMM)
}
const reports=json('summary');
for(let [i,item] of reports.entries())await reload(item,!i);
