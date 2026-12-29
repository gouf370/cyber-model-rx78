import {printWidth} from './print-scale.js';
// The assembled shell scales the height of every head part except G6/H14.
// Use the same datum to express a measured die in construction coordinates.
export const hgt=.933;
export const eyeWidth=9.376;
export const slope=Math.acos(eyeWidth/printWidth.ア)*180/Math.PI;
export const unfoldEye=s=>r=>r.map(([x,y])=>[s*x*printWidth.ア/eyeWidth,y]);
// MGGNDM2-0302-20, camera roll removed. Average the two halves about
// the centre fold. Distances are measured from the upper cut, in mm.
export const eyeTop=()=>1.229;
const eyeFace=points=>points.map(([u,v])=>[u*eyeWidth/printWidth.ア,eyeTop()-v/hgt]);
export const sill=eyeFace([[0,1.527],[1.42,2.51],[3.407,2.964],[6.03,2.483]]);
export const eyeBottom=sill.slice(1).reverse().map(([x,y])=>[-x,y]).concat(sill);
export const goldFacet=eyeFace([[1.681,.966],[4.472,.961],[4.864,1.842],[2.784,2.457],[1.376,1.837]]);
const [, ,outer,tip,inside]=goldFacet;
export const returnEdge=[inside,tip,outer,[tip[0]+.005,tip[1]+.046]];
// Both clear optics are slightly wider than the two trapezoidal foil cuts.
export function redFacet(front){
 const x=printWidth[front?'イ':'ウ']/2;
 const u=front?.959:.893,v=(front?.981:.957)/hgt;
 return [[-x,-v],[x,-v],[u,v],[-u,v]]
}
export const opticCorners=front=>redFacet(front).map(([x,y])=>[x/.982,y/.981]);
