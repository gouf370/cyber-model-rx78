// D19 / D20 and D18 meet on the same inclined curve. Crown dimensions
// come from the isolated side and oblique views. The port under D14 is
// left open. All heights are before applying the common head scale.
import {mix,span} from './panels.js';

const half=2.205,radius=8.236,rise=7.166,centre=.506;
const apex=Math.acos(half/radius);
function arch(u,a){
 const r=radius*Math.cos(a),b=u*Math.acos(Math.min(1,half/r));
 const z=centre+(b>0?9.708:8.031)*Math.cos(a)*Math.sin(b);
 return [r*Math.cos(b),2.216-.19*z+rise*Math.sin(a),z]
}
function root(u){
 let a=0;
 for(let i=0;i<8;i++){
   const [x,y,z]=arch(u,a);
   const low=z>7.049?.765+.726*(z-7.049):2.104-.19*z;
   a+=(low-y)/7.79
 }
 return [u,a]
}
const bend=Math.asin((7.049-centre)/9.708)/apex;
const rear=span(41).slice(0,-1).map(t=>root(mix(-1,bend,t)));
const front=span(21).map(t=>root(mix(bend,1,t)));
const arcs=rear.concat(front);
export const brim=front.map(([u,a])=>arch(u,a)).reverse();
export const crown=span(28).map(t=>arcs.map(([u,a])=>{
 const v=mix(a,apex,1-(1-t)**1.58);
 if(t!==1)return arch(u,v);
 // Regular terminal strip. Its two outermost points coincide with
 // the end of the centre cut. Avoid a fan of zero-area triangles.
 const q=arch(u,mix(a,apex,1-(.62/28)**1.58));
 return [half,q[1],q[2]]
}));
