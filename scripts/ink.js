// Render the pre-projection paths to transparent RGBA for measurement.
// Positive Y in the drawing, top-left pixel coordinates in the report.
import {createCanvas,Path2D} from '@napi-rs/canvas';
import {mkdirSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {proofFor,proofIDs} from '../src/geometry/proof.js';
export function drawInk(id,{scale=8,pad=6,only=null,card=false}={}){
 const {paths,bounds,width,height,reverse}=proofFor(id);
 const [left,,,top]=bounds,w=Math.ceil(width*scale)+2*pad,h=Math.ceil(height*scale)+2*pad;
 const c=createCanvas(w,h),g=c.getContext('2d');
 if(card){g.fillStyle=reverse?'#28415a':'#e6e8e8';g.fillRect(0,0,w,h)}
 const origin=[pad-left*scale,pad+top*scale];
 g.translate(...origin);g.scale(scale,scale);
 for(let {key,fill,d} of paths){
   if(only&&key!==only)continue;
   g.fillStyle=fill;g.fill(new Path2D(d))
 }
 return {canvas:c,width:w,height:h,origin,scale,pad}
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const out=process.argv[2]||'artifacts/ink';
 mkdirSync(out,{recursive:true});
 const index=[];
 for(let id of proofIDs){
   const {paths,bounds}=proofFor(id);
   const {canvas,...loc}=drawInk(id);
   writeFileSync(out+'/'+id+'.png',canvas.toBuffer('image/png'));
   writeFileSync(out+'/'+id+'-card.png',drawInk(id,{card:true,pad:32}).canvas.toBuffer('image/png'));
   index.push({id,...loc,bounds,pigments:paths.map(p=>p.key)});
   if(paths.length>1)for(let p of paths){
     writeFileSync(out+'/'+id+'-'+p.key+'.png',drawInk(id,{only:p.key}).canvas.toBuffer('image/png'))
   }
 }
 writeFileSync(out+'/index.json',JSON.stringify(index,null,1)+'\n');
 console.log(index.length,'designs including the unassigned J')
}
