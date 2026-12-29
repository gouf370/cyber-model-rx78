// Only used when revising a camera table. Read two measurements
// in owner space. Move ONE shared camera to the centre of the union
// and increase its field width if the combined footprint needs it.
// Run with two FIT_SHEET=1 FRAME_ONLY=1 macro output directories.
import {readFileSync,writeFileSync} from 'node:fs';
import {Vector3} from 'three';
import {orientation} from '../src/view.js';
import {printCameras} from './print-cameras.js';
import assert from 'node:assert/strict';
const [base,current,output]=process.argv.slice(2);
const measurements=[base,current].map(dir=>{
 const read=file=>JSON.parse(readFileSync(dir+'/'+file+'.json','utf8'));
 const cams=read('camera').filter(v=>v[9]);
 assert.equal(cams.length,printCameras.length);
 const rows=read('margins');
 return rows.map(({ord,xy,n},j)=>{
   const [id,a,b,target,span]=printCameras[j],cam=cams[j];
   assert.equal(id,ord);
   assert.deepEqual([a,b,target,span],cam.slice(2,6));
   if(!n){assert.equal(id,92);return null}
   assert.equal(xy.length,4);
   return xy
 })
});
const width=576,height=344,border=18,changed=[];
let source=readFileSync('scripts/print-cameras.js','utf8');
for(const [j,[id,a,b,target,span]] of printCameras.entries()){
 const [old,now]=measurements.map(m=>m[j]);
 if(Math.min(...now,...(old||[]))>=13)continue;
 const [l,r,t,d]=now.map((v,i)=>old?Math.min(old[i],v):v);
 const delta=new Vector3((l-r)/2,(d-t)/2,0)
   .multiplyScalar(span/width).applyMatrix4(orientation(a,b).invert());
 const center=new Vector3(...target).add(delta).toArray().map(x=>+x.toFixed(5));
 const field=span*Math.max(1,(width-l-r)/(width-2*border),(height-t-d)/(height-2*border));
 const updated=[id,a,b,center,Math.ceil(field*1000)/1000];
 const before=JSON.stringify(printCameras[j]);
 assert(source.includes(before),before+' camera line');
 source=source.replace(before,JSON.stringify(updated));
 changed.push('print-'+String(id).padStart(2,'0'))
}
writeFileSync(output,source);
console.log(changed.join(' '));
