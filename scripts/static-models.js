// Optional static interchange files. Run from the project root with node scripts/static-models.js.
import fs from 'node:fs';
import path from 'node:path';
import * as T from 'three';
import {build} from '../src/kit.js';
import {parts,groups,groupMap,materialName} from '../src/inventory.js';
import {defaults,apply,shown} from '../src/rig.js';
import {orientation,visibleBounds} from '../src/view.js';
import {capture} from '../scripts/image.js';
import {theme} from '../src/finish.js';
import {palette,V,trans} from '../src/geometry/tools.js';
import assert from 'node:assert/strict';
const folder=process.argv[2]||'exports';
fs.mkdirSync(folder,{recursive:true});
const {root}=build();
const basename=k=>path.join(folder,k);
const data=[];
function glb(name){
 root.updateMatrixWorld(true);
 const pose={};
 const doc={asset:{version:'2.0',generator:'KITLAB · RX-78-2 model study'},scene:0,scenes:[{name,nodes:[]}],nodes:[],meshes:[],materials:[],bufferViews:[],accessors:[],buffers:[{byteLength:0}]};
 const chunks=[],index=new Map();
 const access=(values,type,components,target,bounds=false)=>{
    const bytes=values.byteLength,n=doc.bufferViews.length,offset=doc.buffers[0].byteLength;
    doc.bufferViews.push({buffer:0,byteOffset:offset,byteLength:bytes,target});
    const bb=Buffer.from(values.buffer,values.byteOffset,bytes),pad=(4-bytes%4)%4;
    chunks.push(bb);if(pad)chunks.push(Buffer.alloc(pad));
    doc.buffers[0].byteLength+=bytes+pad;
    const ac={bufferView:n,componentType:type,count:values.length/components,type:components===3?'VEC3':'SCALAR'};
    if(bounds){
       ac.min=Array(components).fill(Infinity);ac.max=Array(components).fill(-Infinity);
       values.forEach((v,i)=>{let j=i%components;ac.min[j]=Math.min(ac.min[j],v);ac.max[j]=Math.max(ac.max[j],v)})
    }
    return doc.accessors.push(ac)-1;
 };
 function mat(id,layer){
   const ink=layer>1,cacheKey=id+(id==='film'?' · 透明底膜':ink?' · 外表面印刷':layer?' · 箔贴':'');
   if(index.has(cacheKey))return index.get(cacheKey);
   const info=theme(id,{},layer),rgb=new T.Color(palette[id]).toArray();
   // Interchange has no viewer-specific reflection pass. Leave the substrate
   // visible below the cut film, with a subtle nominal coverage in glTF.
   const alpha=id==='film'?.045:info.opacity;
   const material={name:cacheKey,pbrMetallicRoughness:{baseColorFactor:[...rgb,alpha],
      roughnessFactor:info.rough,metallicFactor:info.metal},doubleSided:!ink};
   if(alpha<1)material.alphaMode='BLEND';
   if(info.glow)material.emissiveFactor=rgb.map(n=>n*info.glow*.7);
   const idx=doc.materials.push(material)-1;index.set(cacheKey,idx);return idx
 }
 let total=0;
 const markingKeys=new Set(),owners=new Set();
 for(const g of groups){
   let items=g.parts.filter(shown);
   if(!items.length)continue;
   let parent={name:g.name+' · '+g.en,children:[],extras:{key:g.key,instances:items.length}};
   const anchor=new T.Box3().setFromObject(g.node).getCenter(new T.Vector3());
   parent.translation=anchor.toArray().map(n=>n*.001);
   doc.scenes[0].nodes.push(doc.nodes.push(parent)-1);
   for(let p of items){
      let label=(p.code||'POM')+' · '+p.name+' ['+p.key+']',primitives=[];
      for(let m of p.node.children){
        if(!m.visible)continue;
        const a=m.geometry.attributes.position.array,b=m.geometry.attributes.normal.array;
        let pos=[],norm=[],idx=[],vtx=new Map(),center=p.center.toArray();
        let layer=m.userData.layer;
        const A=V(),B=V(),C=V(),N=V();
        for(let j=0;j<a.length;j+=9){
          A.fromArray(a,j);B.fromArray(a,j+3);C.fromArray(a,j+6);
          B.sub(A);C.sub(A);N.crossVectors(B,C);if(N.lengthSq()<=1e-15)continue;N.normalize();
          for(let k=j;k<j+9;k+=3){
             let u=V().fromArray(b,k);if(u.lengthSq()<1e-10)u.copy(N);u.normalize();
             const T0=[(a[k]-center[0])*.001,(a[k+1]-center[1])*.001,(a[k+2]-center[2])*.001],T1=u.toArray();
             let key=T0.concat(T1).map(Math.fround).join(',');
             if(!vtx.has(key)){vtx.set(key,pos.length/3);pos.push(...T0);norm.push(...T1)}
             idx.push(vtx.get(key))
          }
        }
        if(!idx.length)continue;
        const small=vtx.size<65535,placement=m.userData.placement;
        if(layer){
          assert(placement&&p.markings.some(v=>v.key===placement&&v.layer===layer));
          markingKeys.add(placement);owners.add(p.key);
        }
        primitives.push({
          attributes:{POSITION:access(new Float32Array(pos),5126,3,34962,true),NORMAL:access(new Float32Array(norm),5126,3,34962)},
          indices:access(small?new Uint16Array(idx):new Uint32Array(idx),small?5123:5125,1,34963),
          material:mat(m.userData.color,layer),extras:layer?{layer,placement}:{layer}
        });total+=idx.length/3;
      }
      assert(primitives.length);
      let world=p.node.matrixWorld;
      pose[p.key]=world.toArray();
      const center=p.center.clone().applyMatrix4(world).sub(anchor).multiplyScalar(.001);
      const q=new T.Quaternion().setFromRotationMatrix(world).normalize();
      let node={name:label,mesh:doc.meshes.push({name:label,primitives})-1,translation:center.toArray(),rotation:q.toArray(),
        extras:{part:p.key,group:g.key,runner:p.code,material:materialName(p),step:p.step,page:p.print,pdf_page:p.page,inside:p.inside,attachment:p.joint,markings:p.markings.filter(m=>markingKeys.has(m.key)).map(m=>m.key)}};
      parent.children.push(doc.nodes.push(node)-1)
   }
 }
 const json=Buffer.from(JSON.stringify(doc),'utf8'),jsonPad=(4-json.length%4)%4,jsonLen=json.length+jsonPad;
 const h=Buffer.alloc(20),bin=Buffer.alloc(8),binLen=doc.buffers[0].byteLength;
 h.write('glTF',0);h.writeUInt32LE(2,4);h.writeUInt32LE(28+jsonLen+binLen,8);h.writeUInt32LE(jsonLen,12);h.write('JSON',16);
 bin.writeUInt32LE(binLen,0);bin.writeUInt32LE(0x004E4942,4);
 const bytes=Buffer.concat([h,json,Buffer.alloc(jsonPad,32),bin,...chunks]);
 fs.writeFileSync(basename(name+'.glb'),bytes);
 fs.writeFileSync(basename(name+'.pose.json'),JSON.stringify(pose)+'\n');
 const report={name,components:doc.meshes.length,groups:doc.scenes[0].nodes.length,triangles:total,bytes:bytes.length,markings:markingKeys.size,carriers:owners.size};
 console.log(report);data.push(report);
}
apply(defaults());glb('RX-78-2-assembled');
capture(root,basename('RX-78-2-assembled.png'),{w:1024,h:1340,angle:[19,6],fill:.915,factor:2,quality:2});
// Each group is rigidly re-oriented toward the user. No part is cloned or stretched.
const transforms={};
const panels=[];
// Independent drawings at the 100% endpoint. Leave an inspection gap
// in both the orthographic plate and the exported default front view.
const layout={
 'head':[-218,184],'chest':[-130,184],'core':[-24,184],'backpack':[66,184],'waist':[174,184],
 'right-arm':[-214,53],'left-arm':[-145,53],'right-leg':[-76,53],'left-leg':[1,53],
 'right-foot':[78,91],'left-foot':[78,11],
 'shield':[149,53],'sabers':[220,16],
 'rifle':[-183,-80],'napalm':[-75,-80],'bazooka':[-141,-186],
 'javelin':[-6,-139],'hammer':[83,-139],'accessories':[218,-164]
};
for(let g of groups){
  let st={...defaults(),view:g.key,explode:100};apply(st);
  let [x,y]=layout[g.key],angle=g.angle;
  const {center,box}=visibleBounds(root,...angle,p=>p.group===g.key,true);
  let mat=trans(x,y+260,0).multiply(orientation(...angle)).multiply(trans(-center.x,-center.y,-center.z));
  transforms[g.key]={m:mat.multiply(g.node.matrix),parts:g.parts.map(p=>p.node.matrix.clone())}
}
for(let g of groups){
  g.node.visible=true;g.node.matrix.copy(transforms[g.key].m);
  g.parts.forEach((p,i)=>{p.node.visible=true;p.node.matrix.copy(transforms[g.key].parts[i]);for(let m of p.node.children)m.visible=m.userData.layer!==4})
}
root.updateMatrixWorld(true);
for(let g of groups){
   const box=new T.Box3().setFromObject(g.node,true);
   let minGap=Infinity;
   for(let [name,b] of panels){
     let x=Math.max(b.min.x-box.max.x,box.min.x-b.max.x);
     let y=Math.max(b.min.y-box.max.y,box.min.y-b.max.y);
     minGap=Math.min(minGap,Math.max(x,y));
     assert(Math.max(x,y)>6,'Insufficient gap between '+name+' and '+g.key);
   }
   panels.push([g.key,box]);
}
assert.equal(parts.filter(shown).length,367);glb('RX-78-2-all-parts');
capture(root,basename('RX-78-2-all-parts.png'),{w:1540,h:1440,angle:[0,0],fill:.946,factor:2,quality:2});
assert.equal(data[0].components,318);assert.equal(data[0].markings,86);assert.equal(data[0].carriers,54);assert.equal(data[1].components,367);assert.equal(data[1].markings,91);assert.equal(data[1].carriers,58);
fs.writeFileSync(basename('summary.json'),JSON.stringify(data,null,2)+'\n')
