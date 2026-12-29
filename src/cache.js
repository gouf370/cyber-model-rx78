// Fast path for the site and standalone file. Exact build geometry, local
// operators for the joints. If the cache is unavailable, reconstruct normally.
import {Box3,Group,Mesh,BufferGeometry,BufferAttribute} from 'three';
import {parts,byKey,groups,groupMap} from './inventory.js';
import {initParts,palette,V} from './geometry/tools.js';
import {placements,resetMarks} from './geometry/marks.js';
import {slideTrack} from './geometry/slider.js';
import {ankleTrack} from './geometry/ankle.js';
import {kneeTrack} from './geometry/knee.js';
import {rodTrack} from './geometry/elbow.js';
import {neckTrack} from './geometry/neck-joints.js';
function solve([kind,a,b,c]){
 switch(kind){
   case 'neck':return neckTrack(a);
   case 'slide':return slideTrack(a);
   case 'ankle':return ankleTrack(a,b,c);
   case 'elbow':return rodTrack(a,b).track;
   case 'knee':return kneeTrack(a);
   default:throw Error('Unknown linkage')
 }
}
function inflateSurface(streams,offsets,count,n){
 const g=new BufferGeometry();
 const idx=new Uint16Array(n);
 let span=offsets[6],input=streams[6],v=0;
 for(let i=0;i<n;i++){
   v=(v+input[span+i]+(input[span+n+i]<<8))&65535;
   if(v>=count)throw Error('Invalid corner');
   idx[i]=v
 }
 offsets[6]+=n*2;
 const dictionary=new Uint32Array(count);
 for(let j=0;j<2;j++){
   const output=new Uint32Array(n*3);
   for(let k=0;k<3;k++){
     const r=j*3+k,bytes=streams[r],q=offsets[r];v=0;
     for(let i=0;i<count;i++){
       const t=q+i;
       const d=bytes[t]|(bytes[t+count]<<8)|(bytes[t+2*count]<<16)|(bytes[t+3*count]<<24);
       dictionary[i]=v=(v+d)>>>0
     }
     for(let i=0;i<n;i++)output[3*i+k]=dictionary[idx[i]];
     offsets[r]+=count*4
   }
   g.setAttribute(j?'normal':'position',new BufferAttribute(new Float32Array(output.buffer),3))
 }
 g.computeBoundingBox();
 return g
}
export function restore(bytes){
 const size=new DataView(bytes.buffer,bytes.byteOffset,bytes.length).getUint32(0,true);
 const meta=JSON.parse(new TextDecoder().decode(bytes.subarray(4,4+size)));
 if(meta.version!==1||meta.rows.length!==parts.length||meta.lengths.length!==7||
    new Set(meta.rows.map(({key})=>key)).size!==parts.length)throw Error('Model data mismatch');
 let pos=size+4;
 const streams=meta.lengths.map(length=>{
   if(!Number.isSafeInteger(length)||length<0)throw Error('Invalid stream length');
   const data=bytes.subarray(pos,pos+length);
   pos+=length;return data
 });
 if(pos!==bytes.length)throw Error('Truncated mesh data');
 const offsets=Array(7).fill(0),root=new Group();
 initParts();resetMarks();
 for(let {key,dir,side,inside,effect,joint,support,motion,decals,rest,surfaces} of meta.rows){
    const p=byKey[key],node=new Group();
    if(!Object.hasOwn(byKey,key))throw Error('Unknown part');
    for(const q of motion)if(q.solver)q.track=solve(q.solver);
    p.rest.fromArray(rest);
    Object.assign(p,{node,dir,side,inside,effect,joint,support,motion,decals,box:new Box3()});
    node.name=key;node.matrixAutoUpdate=false;node.userData.p=p;
    groupMap[p.group].node.add(node);
    for(let [color,layer,placement,count,n] of surfaces){
      if(!Object.hasOwn(palette,color)||!Number.isInteger(n)||n<3||n>3e6||!Number.isInteger(count)||count<1||count>65536||n%3)throw Error('Invalid mesh');
      const g=inflateSurface(streams,offsets,count,n);
      const m=new Mesh(g,null);m.name=key;m.userData={color,layer,p,placement};
      node.add(m);p.box.union(g.boundingBox);
    }
    p.center=p.box.getCenter(V());p.radius=p.box.getSize(V()).length()*.5
 }
 if(streams.some((s,i)=>s.length!==offsets[i]))throw Error('Incomplete geometry');
 for(const mark of meta.placements){
   if(!Object.hasOwn(byKey,mark.part))throw Error('Unknown marking owner');
   placements.push(mark);byKey[mark.part].markings.push(mark)
 }
 for(let g of groups)root.add(g.node);
 return {root,stats:meta.stats}
}
async function decompress(blocks){
 const stream=new Blob(blocks).stream().pipeThrough(new DecompressionStream('gzip'));
 const bytes=new Uint8Array(await new Response(stream).arrayBuffer());
 return restore(bytes).root
}
// The single-file edition carries the same lossless mesh in eight blocks.
// It must never fetch adjacent files, including when opened via file://.
export async function embedded(blocks){
 if(!blocks?.length||typeof DecompressionStream!=='function')return null;
 try{
   const binary=blocks.map(s=>{
     if(Uint8Array.fromBase64)return Uint8Array.fromBase64(s);
     const raw=atob(s),bytes=new Uint8Array(raw.length);
     for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
     return bytes
   });
   return await decompress(binary)
 }catch{return null}
}
export async function prepared(names){
 if(!names.length||typeof DecompressionStream!=='function'||location.protocol==='file:')return null;
 const network=globalThis.navigator?.connection;
 if(network?.saveData||network?.downlink&&network.downlink<5)return null;
 const cancel=new AbortController();
 const limit=setTimeout(()=>cancel.abort(),3900);
 try{
   const blocks=await Promise.all(names.map(async path=>{
     const response=await fetch(path,{signal:cancel.signal});
     if(!response.ok)throw Error('Missing mesh data');
     return response.arrayBuffer()
   }));
   return await decompress(blocks);
 }catch(error){
   cancel.abort();
   return null;
 }finally{clearTimeout(limit)}
}
