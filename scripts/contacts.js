import {build} from '../src/kit.js';
import {defaults,apply,shown} from '../src/rig.js';
import {groups,parts} from '../src/inventory.js';
import {MeshBVH} from 'three-mesh-bvh';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {Matrix4,Vector3,Box3} from 'three';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';

const cache=new Map();
function hull(p){
 if(!cache.has(p)){
  const copy=mergeGeometries(p.node.children.filter(m=>!m.userData.layer).map(m=>m.geometry.clone()));
  copy.boundsTree=new MeshBVH(copy,{maxLeafTris:10});
  cache.set(p,copy);
 }
 return cache.get(p)
}
export function contacts(root,state,predicate=()=>true,post=null){
 const st=apply(state);if(post)post(st);root.updateMatrixWorld(true);
 const live=parts.filter(shown);
 for(let p of live)p.world=p.box.clone().applyMatrix4(p.node.matrixWorld);
 let count=0,broad=0,touch=[],m=new Matrix4(),v=new Vector3(),w=new Box3();
 for(let i=0;i<live.length;i++){
  let a=live[i];
  for(let j=i+1;j<live.length;j++){
   let b=live[j];
   if(!predicate(a,b))continue;
   count++;
   if(!a.world.intersectsBox(b.world))continue;
   broad++;
   m.copy(a.node.matrixWorld).invert().multiply(b.node.matrixWorld);
   if(hull(a).boundsTree.intersectsGeometry(hull(b),m)){
     w.copy(a.world).intersect(b.world).getSize(v);
     touch.push([a.key,b.key,+Math.min(v.x,v.y,v.z).toFixed(2)]);
   }
  }
 }
 return {count,broad,total:touch.length,touch};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const {root}=build();
 const [cfg='[{}]',pattern='.',mode='other',file]=process.argv.slice(2);
 const test=new RegExp(pattern),log=[];
 for(let opt of JSON.parse(cfg)){
  const record=contacts(root,{...defaults(),...opt},(a,b)=>(mode==='all'||a.group!==b.group)&&test.test(a.key+' '+b.key));
  console.log(JSON.stringify(opt),record.count,record.broad,record.total);
  console.log(record.touch.map(([a,b,d])=>a+'/'+b+' '+d).join('  '));log.push({opt,...record})
 }
 if(file)fs.writeFileSync(file,JSON.stringify(log,null,1))
}
