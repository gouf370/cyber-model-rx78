// Independent of a colour threshold on the render. Test the pick IDs of
// H15 seen through D19/D20 and measure against the width of the white shell.
import {mkdirSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {initParts,finalize,V} from '../src/geometry/tools.js';
import {head} from '../src/geometry/head.js';
import {groupMap,byKey} from '../src/inventory.js';
import {resetMarks,settleMarks} from '../src/geometry/marks.js';
import {raster} from '../src/raster.js';
import {printWidth} from '../src/geometry/print-scale.js';
import {eyeWidth,eyeBottom,redFacet,unfoldEye,hgt} from '../src/geometry/foil.js';
import {proofFor} from '../src/geometry/proof.js';

initParts();resetMarks();head();settleMarks();finalize();
const {node,parts}=groupMap.head;
for(let p of parts)p.node.matrix.identity();
const w=1360,h=1350,cam={yaw:0,pitch:-2.42,scale:56,x:0,y:0,center:V(0,1.38,0)};
const pick=raster(node,cam,w,h,{pickOnly:true}).pick;
const key=id=>byKey['head-'+id].idx,at=(x,y)=>pick[y*w+x];
const shell=new Set([key('d19'),key('d20')]);
let left=w,right=0,top=h,foot=0;
for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  if(shell.has(at(x,y))){left=Math.min(left,x);right=Math.max(right,x+1)}
  if(at(x,y)===key('d14'))top=Math.min(top,y);
  if(at(x,y)===key('a19'))foot=Math.max(foot,y+1);
}
// sg23, original 1200x456, centre head only. Endpoints are exclusive.
// x=515..768 on the widest row, y=109..384 on the midline.
// Samples are the mean of the two dark patches. See print-samples.json.
const pairs=[
 [[529,245,547,258],[737,242,755,255]],
 [[528,265,546,279],[738,262,756,276]],
 [[529,288,548,300],[737,285,756,297]],
 [[532,309,551,327],[735,306,754,324]],
 [[533,335,550,353],[736,332,754,350]]
];
const round=n=>Number(n.toFixed(3));
const planes=[];
for(let sign of [-1,1]){
 const rectangles=[];
 let was=false;
 for(let y=top;y<foot;y++){
    let xs=[];
    for(let c=365;c<=530;c++){
      const x=w/2+sign*c;
      if(at(x,y)===key('h15'))xs.push(c);
    }
    const open=xs.length>3;
    if(open){
      if(!was)rectangles.push([w,y,0,y+1,0]);
      const q=rectangles.at(-1);
      q[0]=Math.min(q[0],xs[0]);q[2]=Math.max(q[2],xs.at(-1)+1);
      q[3]=y+1;q[4]+=xs.length
    }
    was=open;
 }
 // Ignore exterior glimpses of the frame beyond the supported slots.
 const labels=rectangles.filter(([a,b,c,d,count])=>count>400);
 assert.equal(labels.length,5,'unobstructed rows '+JSON.stringify(labels));
 const samples=labels.map(([a,b,c,d,count],j)=>{
   const [l,r]=pairs[j];
   const ref=[(r[0]+r[2]-l[0]-l[2])*.25,((l[1]+l[3]+r[1]+r[3])*.25-109),
     (l[2]-l[0]+r[2]-r[0])*.5,(l[3]-l[1]+r[3]-r[1])*.5];
   const view=[(a+c)*.5*254/(right-left),((b+d)*.5-top)*276/(foot-top),
      (c-a)*254/(right-left),(d-b)*276/(foot-top)].map(round);
   const error=view.map((v,i)=>round(v-ref[i]));
   return {ref,view,error,count}
 });
 planes.push({sign,samples})
}
const unfolded=unfoldEye(1)(eyeBottom),width=unfolded.at(-1)[0]-unfolded[0][0];
assert(Math.abs(width-printWidth.ア)<1e-6);
const die=['ア','イ','ウ'].map((id,i)=>{
 const mesh=proofFor(id);
 const heightMM=mesh.height/mesh.width*printWidth[id];
 const template=i===0?Math.max(...eyeBottom.map(q=>(1.229-q[1])*hgt)):redFacet(i===1)[2][1]*2*hgt;
 assert(Math.abs(template-heightMM)<1e-6);
 return {id,width:printWidth[id],height:heightMM}
});
mkdirSync('artifacts',{recursive:true});
const result={shell:[left,top,right,foot],cam,pairs,planes,die,eyeWidth,unfoldedMM:width};
writeFileSync('artifacts/optics.json',JSON.stringify(result,null,1)+'\n');
console.log('Louver deviations in photo pixels (centre, y, width, height)',planes[0].samples.map(p=>p.error));
for(let {samples} of planes)for(let {error} of samples){
  assert(error.every((e,i)=>Math.abs(e)<[1.7,1.8,1.7,1.8][i]),'cheek projection '+error)
}
