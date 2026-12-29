// Validate the actual vertex order and split shading normals after all
// shell clipping, grooves, bends and Float32 rounding. An inward-facing
// cavity is valid: it must agree with its own winding at all three corners.
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {Vector3} from 'three';
import {build} from '../src/kit.js';
import {parts} from '../src/inventory.js';
const {stats}=build();
const a=new Vector3(),b=new Vector3(),c=new Vector3(),n=new Vector3();
const r={parts:parts.length,triangles:0,corners:0,collapsed:0,invalid:0,opposed:0,
         minimumDot:1,worstLengthError:0,lowest:null,examples:[]};
for(const part of parts)for(const mesh of part.node.children){
 const {position,normal}=mesh.geometry.attributes;
 assert.equal(mesh.geometry.index,null);
 assert.equal(position.count,normal.count);
 assert.equal(position.count%3,0);
 const location=i=>[part.key,mesh.userData.color,i];
 for(let i=0;i<position.count;i+=3){
   r.triangles++;
   a.fromBufferAttribute(position,i);
   b.fromBufferAttribute(position,i+1).sub(a);
   c.fromBufferAttribute(position,i+2).sub(a);
   const face=b.cross(c);
   const area2=face.length();
   if(!(area2>0&&Number.isFinite(area2))){
     r.collapsed++;
     if(r.examples.length<12)r.examples.push(location(i));
     continue
   }
   face.divideScalar(area2);
   for(let j=i;j<i+3;j++){
     n.fromBufferAttribute(normal,j);
     const err=Math.abs(n.length()-1),d=face.dot(n);
     r.corners++;
     r.worstLengthError=Math.max(r.worstLengthError,err);
     if(d<r.minimumDot){r.minimumDot=d;r.lowest=location(j)}
     if(!(err<1e-6))r.invalid++;
     if(d<0)r.opposed++;
     if((!(err<1e-6)||d<0)&&r.examples.length<12)r.examples.push([...location(j),d])
   }
 }
}
mkdirSync('artifacts',{recursive:true});
writeFileSync('artifacts/normals.json',JSON.stringify(r,null,1)+'\n');
console.log(r);
assert.equal(r.triangles,stats.triangles);
assert.equal(r.corners,r.triangles*3);
assert.equal(r.invalid+r.collapsed+r.opposed,0);
