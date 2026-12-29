// Detect cap triangles spanning cutouts before merging plastic of like colour.
// The body and its holes can be triangulated many ways, but the cap area must
// equal the area of the outside polygon minus the sum of the holes.
import assert from 'node:assert/strict';
import {ShapeUtils} from 'three';
import {build} from '../src/kit.js';
const original=ShapeUtils.triangulateShape,area=loop=>Math.abs(ShapeUtils.area(loop));
let count=0,perforated=0,openings=0,maxResidual=0;
try{
  ShapeUtils.triangulateShape=function(outline,holes){
    const faces=original.call(ShapeUtils,outline,holes);
    if(!holes.length&&outline.length<80)return faces;
    const vertices=[...outline,...holes.flat()];
    const expected=holes.reduce((n,loop)=>n-area(loop),area(outline));
    const actual=faces.reduce((n,face)=>n+area(face.map(i=>vertices[i])),0);
    const residual=Math.abs(actual-expected);maxResidual=Math.max(maxResidual,residual);
    assert(residual<1e-6,'Triangulation overlaps a hole or leaves a gap of '+residual);
    if(holes.length)perforated++;
    openings+=holes.length;count++;return faces
  };
  build()
}finally{
  ShapeUtils.triangulateShape=original
}
assert(perforated>0&&openings>0);
console.log('Cap areas',JSON.stringify({count,perforated,openings,maxResidual}));
