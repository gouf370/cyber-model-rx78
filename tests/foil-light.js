// p.10: compare a fixed illuminated view against its own uncovered lens.
// Isolate the die face geometrically so neither colour nor the lamp
// determines which pixels are tested. Keep the full head for occlusion.
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {initParts,finalize,V} from '../src/geometry/tools.js';
import {head} from '../src/geometry/head.js';
import {groupMap,byKey} from '../src/inventory.js';
import {resetMarks,settleMarks} from '../src/geometry/marks.js';
import {raster} from '../src/raster.js';
initParts();resetMarks();head();settleMarks();finalize();
const {node,parts}=groupMap.head;
for(const p of parts)p.node.matrix.identity();
const angles=[-53,-29,0,26,55];
const views=[
 ['head-c4-ア',0,-4.7,V(0,.27,9.351),36,412,120],
 ['head-c5-イ',0,0,V(0,8.807,8.52),68,220,168],
 ['head-c5-ウ',180,0,V(0,5.899,-7.99),68,220,168]
];
const round=x=>Number(x.toFixed(4));
const range=a=>[Math.min(...a),Math.max(...a)].map(round);
const results=[];
for(const [target,yaw,pitch,center,scale,w,h] of views){
 const cam={yaw,pitch,x:0,y:0,center,scale};
 const gold=target.endsWith('ア'),colour=gold?'eye':'lens';
 const part=byKey[target.slice(0,7)];
 const foil=state=>node.traverse(o=>{
   if(o.isMesh)o.visible=!o.userData.layer||o.userData.layer===1&&
     (state==='full'||state==='die'&&o.userData.color===colour);
 });
 function image(light,extra={}){
   const mask=new Uint8Array(w*h);
   return {...raster(node,cam,w,h,{mask,target,light,quality:1,...extra}),mask};
 }
 foil('bare');
 const bare=image(0);
 assert(!bare.mask.some(Boolean));
 foil('die');
 const die=image(0,{pickOnly:true});
 foil('full');
 const full=image(0);
 const halves=gold?[[],[]]:[[]],rise=[],field=[];
 for(let i=0;i<w*h;i++){
   if(!full.mask[i])continue;
   assert.equal(full.pick[i],part.idx);
   if(!die.mask[i]){field.push(i);continue}
   if(bare.pick[i]!==part.idx)continue;
   halves[gold&&i%w>=w/2?1:0].push(i);
   rise.push(full.depth[i]-bare.depth[i]);
 }
 const where={target,pixels:halves.map(v=>v.length),range:range(rise),surround:field.length,lamps:[]};
 for(const angle of angles){
    const {data,mask}=angle===0?full:image(angle);
    assert.deepEqual(mask,full.mask,'light must not change coverage');
    const faces=halves.map(list=>{
      let y=0,chroma=0,levels=[];
      for(const i of list){
        const p=i*4,r=data[p],g=data[p+1],b=data[p+2];
        const l=.2126*r+.7152*g+.0722*b;
        y+=l;levels.push(l);
        if(gold?g>b+23&&r>b+32:r>Math.max(g,b)+48)chroma++;
      }
      return {mean:round(y/list.length),colour:round(chroma/list.length),range:range(levels)}
    });
    if(gold&&angle===0)where.fieldAtRest=round(field.reduce((n,i)=>n+full.data[i*4+1],0)/field.length);
    where.lamps.push({angle,faces});
 }
 results.push(where);
}
mkdirSync('artifacts',{recursive:true});
writeFileSync('artifacts/foil-light.json',JSON.stringify(results,null,1)+'\n');
for(const r of results){
  const gold=r.target.endsWith('ア');
  if(gold){
    assert.equal(r.pixels[0],r.pixels[1],'C4 symmetry');
    assert(r.surround>10000&&r.fieldAtRest<40,'C4 dark surround');
  }else assert.equal(r.surround,0,'C5 foil silhouette');
  // These are line-of-sight differences at the same pixel, not wall gauges.
  assert(r.range[0]>.015&&r.range[1]<(gold?.35:.05),r.target+' shell offset');
  const excursions=[];
  for(let i=0;i<r.pixels.length;i++){
    assert(r.pixels[i]>(gold?3200:16000),r.target+' aperture');
    const faces=r.lamps.map(l=>l.faces[i]);
    assert(faces.every(f=>f.colour>(gold?.72:.96)),r.target+' chroma');
    const [low,high]=range(faces.map(f=>f.mean));
    assert(high-low>(gold?55:16),r.target+' must respond to light');
    excursions.push([low,high]);
  }
  console.log(r.target,r.pixels,'mean brightness',excursions)
}
