// Lossless static transport. Each (position,normal) pair is interned in its
// own mesh only. Separate integer byte planes and first differences help
// gzip on repeated station coordinates. No quantisation or normal welding.
import {gzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import {parts,groups} from '../src/inventory.js';
import {placements} from '../src/geometry/marks.js';
import {build} from '../src/kit.js';
const words=a=>new Uint32Array(a.buffer,a.byteOffset,a.length);
function packAttributes(geometry,out){
  const a=words(geometry.attributes.position.array),b=words(geometry.attributes.normal.array);
  const indices=new Uint16Array(a.length/3);
  const dictionary=new Map();
  const scratch=new Uint32Array(6*indices.length);
  for(let i=0;i<a.length;i+=3){
    const v=a[i]+','+a[i+1]+','+a[i+2]+','+b[i]+','+b[i+1]+','+b[i+2];
    let id=dictionary.get(v);
    if(id==null){
      id=dictionary.size;dictionary.set(v,id);
      const k=id*6;
      scratch[k]=a[i];scratch[k+1]=a[i+1];scratch[k+2]=a[i+2];
      scratch[k+3]=b[i];scratch[k+4]=b[i+1];scratch[k+5]=b[i+2];
    }
    indices[i/3]=id
  }
  const count=dictionary.size;
  if(count>65536)throw Error('Split oversized mesh before baking');
  for(let k=0;k<6;k++){
    const stream=Buffer.allocUnsafe(count*4);
    for(let j=0,last=0;j<count;j++){
      const x=scratch[6*j+k],d=x-last;last=x;
      stream[j]=d;stream[j+count]=d>>>8;stream[j+2*count]=d>>>16;stream[j+3*count]=d>>>24
    }
    out[k].push(stream)
  }
  const n=indices.length,id=Buffer.allocUnsafe(n*2);
  for(let i=0;i<n;i++){
    const d=indices[i]-(i?indices[i-1]:0);
    id[i]=d;id[i+n]=d>>>8
  }
  out[6].push(id);
  return [count,n]
}
export function bake(model=build()){
  const streams=Array.from({length:7},()=>[]);
  // Serialize in draw order. The directory and picker still use the
  // original runner order, including duplicate instances on opposite sides.
  const rows=groups.flatMap(g=>g.node.children.map(({userData:{p}})=>{
    for(let move of p.motion)if(move.track&&!move.solver)throw Error('Unknown movement '+p.key);
    const surfaces=p.node.children.map(({geometry,userData:{color,layer,placement}})=>
      [color,layer,placement,...packAttributes(geometry,streams)]);
    const {key,dir,side,inside,effect,joint,support,motion,decals}=p;
    return {key,dir,side,inside,effect,joint,support,motion,decals,rest:p.rest.toArray(),surfaces}
  }));
  if(rows.length!==parts.length)throw Error('Missing kit parts');
  const bytes=streams.map(s=>Buffer.concat(s));
  const header=Buffer.from(JSON.stringify({version:1,rows,placements,lengths:bytes.map(b=>b.length),stats:model.stats}));
  const prefix=Buffer.alloc(4);prefix.writeUInt32LE(header.length);
  return gzipSync(Buffer.concat([prefix,header,...bytes]),{level:7})
}
export function slices(blob){
 const count=8,width=Math.ceil(blob.length/count);
 const version=createHash('sha256').update(blob).digest('hex').slice(0,16);
 const files=new Map();
 for(let i=0;i<count;i++)files.set('mesh/part-'+i+'.bin',blob.subarray(i*width,(i+1)*width));
 return {files,version}
}
