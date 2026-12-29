// Initial survey of carrier support for the untrimmed rectangles (mm).
// The small guard includes neighbouring ink on the same plastic. A sharp
// fold can trigger the slope or jump heuristics even when the backing fits.
// Final per-copy cuts live in stock.js. See tests/laminate, neighbours and
// stock for checks on the resulting surfaces and neighbouring copies.
import {Vector3,Ray,DoubleSide} from 'three';
import {build} from '../src/kit.js';
import {byKey} from '../src/inventory.js';
import {placements} from '../src/geometry/marks.js';
import {cutBounds} from '../src/geometry/stock.js';
import {proofFor} from '../src/geometry/proof.js';
import {MeshBVH} from 'three-mesh-bvh';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import fs from 'node:fs';
build();
const round=x=>+x.toFixed(4);
const reports={};
const size=.058;
const u=new Vector3(),dir=new Vector3(),v=new Vector3(),origin=new Vector3(),ray=new Ray();
const mat=new Map(),solid=list=>list.length?new MeshBVH(mergeGeometries(list.map(p=>p.geometry))):null;
const outpath=process.argv[2]||'artifacts/fitted.json';
const outside=(d,r)=>r?Math.sin(d/r)*r:d;
for(const m of placements.filter(m=>m.layer===2)){
 const {id,key,width,wrapX,wrapY,part}=m;
 const {bounds,width:w}=proofFor(id),pigment=bounds.map(b=>b*width/w);
 const [l,r,b,t]=pigment,whole=cutBounds(id,pigment);
 const all=byKey[part].node.children;
 if(!mat.has(part))mat.set(part,solid(all.filter(g=>!g.userData.layer)));
 const plastic=mat.get(part);
 const others=solid(all.filter(g=>g.userData.layer&&g.userData.placement!==key&&g.userData.color!=='film'));
 dir.fromArray(m.normal);v.fromArray(m.up);u.crossVectors(v,dir);origin.fromArray(m.center);
 ray.direction.copy(dir).negate();
 let [x0,x1,y0,y1]=whole;
 const guard=.097, nx=Math.ceil((x1-x0+guard*2)/size),ny=Math.ceil((y1-y0+guard*2)/size);
 const baseline=(m.range[0]+m.range[1])*.5+.009;
 const fail=[],reasons={};
 let prior=[];
 for(let j=0;j<=ny;j++){
   const next=[];
   for(let i=0;i<=nx;i++){
     const x=x0-guard+i*(x1-x0+guard*2)/nx,y=y0-guard+j*(y1-y0+guard*2)/ny;
     const a=outside(x,wrapX),d=outside(y,wrapY);
     ray.origin.copy(origin).addScaledVector(dir,6).addScaledVector(u,a).addScaledVector(v,d);
     const h=plastic.raycastFirst(ray,DoubleSide,0,11);
     const z=h?6-h.distance+baseline:null;
     const tilt=h?Math.abs(h.face.normal.dot(dir)):0;
     const dz=Math.abs(z-baseline+.009);
     const near=others?.raycastFirst(ray,DoubleSide,0,11);
     let why='';
     if(!h)why='missing';
     else if(near&&Math.abs(near.distance-h.distance)<.1)why='print';
     else if(Math.abs(z)>(m.depth||3.5))why='limit';
     else if(!wrapX&&!wrapY){
       if(tilt<.81)why='slope';
       else if(dz>Math.max(.49,m.width*.19))why='offset';
       else if((i&&Math.abs(z-next.at(-1))>size*.94)||(j&&Math.abs(z-prior[i])>size*.94))why='break';
     }
     next.push(z);
     if(!why)continue;
     reasons[why]=(reasons[why]||0)+1;
     fail.push([x,y,why]);
   }
   prior=next;
 }
 const padded=.096;
 const extra=.154;
 const limit=1.59;
 const maxL=Math.min(l-x0,limit),maxR=Math.min(x1-r,limit);
 let best=null;
 const sizes=(max)=>[max,...Array.from({length:Math.floor((max-extra)/.047)},(_,i)=>extra+.047*i)];
 const base=fail.filter(([x,y])=>x>l-extra-padded&&x<r+extra+padded&&y>b-extra-padded&&y<t+extra+padded);
 for(const left of sizes(maxL))for(const right of sizes(maxR)){
   let lo=Math.min(b-y0,limit),hi=Math.min(y1-t,limit),errors=0;
   for(let [x,y] of fail)if(x>=l-left-padded&&x<=r+right+padded){
      if(y<b-extra-padded)lo=Math.min(lo,b-y-padded);
      else if(y>t+extra+padded)hi=Math.min(hi,y-t-padded);
      else errors++;
   }
   if(errors>base.length)continue;
   const score=(r-l+left+right)*(t-b+lo+hi)-.36*(Math.abs(left-right)+Math.abs(lo-hi));
   if(!best||score>best.score)best={score,span:[left,right,lo,hi],errors};
 }
 if(!best)throw Error(key);
 const [a0,a1,c0,c1]=m.film.bounds;
 // Classify samples against the actual octagonal cut, separately from
 // the rectangular trial and its padded search band. Round only in
 // the report. A negative inset is a distance outside this footprint.
 const inset=(x,y)=>{
   const X=Math.min(x-a0,a1-x),Y=Math.min(y-c0,c1-y);
   return Math.min(X,Y,(X+Y-m.film.cut)*Math.SQRT1_2);
 };
 const inside={},band={},sides={};
 let closest=Infinity;
 for(const [x,y,why] of fail){
   const gap=-inset(x,y);
   closest=Math.min(closest,gap);
   if(gap<=.21){
     const distances=[x-a0,a1-x,y-c0,c1-y],edge=['left','right','bottom','top'][distances.indexOf(Math.min(...distances))];
     sides[edge]=Math.min(sides[edge]??Infinity,round(gap));
   }
   if(gap<=1e-7)inside[why]=(inside[why]||0)+1;
   else if(gap<=padded)band[why]=(band[why]||0)+1;
 }
 const support={inside,band,sides,minGapToWarning:fail.length?round(closest):null};
 const final=[l-a0,a1-r,b-c0,c1-t];
 const span=[l-x0,x1-r,b-y0,y1-t],keep=best.span.every((v,i)=>Math.abs(v-span[i])<.0001);
 reports[key]={id,pigment:pigment.map(round),whole:whole.map(round),span:span.map(round),grid:[nx+1,ny+1],wholeCandidate:keep,trial:best.span.map(round),warnings:best.errors,reasons,support,final:final.map(round),trimmed:m.film.cut>0};
 if(!keep||best.errors)console.log(key,best.span.map(v=>v.toFixed(2)).join(' '),best.errors,Object.keys(reasons).join('/'));
}
const rr=Object.values(reports);
console.log(rr.length,'labels,',rr.reduce((v,{grid})=>v+grid[0]*grid[1],0),'grid samples,',rr.filter(r=>r.wholeCandidate).length,'full-size candidates,',rr.filter(r=>!r.warnings).length,'without local fold warnings');
for(const area of ['inside','band']){
 const summary={};
 for(const [key,r] of Object.entries(reports))for(const [why,n] of Object.entries(r.support[area])){
   summary[why]=(summary[why]||0)+n;
   if(area==='inside')console.log(key,why,n,r.support.minGapToWarning);
 }
 console.log(area,summary)
}
fs.mkdirSync('artifacts',{recursive:true});
fs.writeFileSync(outpath,JSON.stringify(reports,null,1)+'\n');
if(rr.length!==71||rr.some(r=>Object.keys(r.support.inside).length||Object.keys(r.support.band).length))
 throw Error('A finished film cut or the outer 0.096 mm band failed. See '+outpath);
