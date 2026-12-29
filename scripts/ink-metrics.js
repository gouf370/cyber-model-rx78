// Areas of labelled regions inside a crop of a pre-projection plate.
// Artwork coordinates are in units of 1/100 of nominal width, Y up.
// Raster bounds are left, top, right-exclusive, bottom-exclusive, Y down.
import {drawInk} from './ink.js';
import {proofIDs} from '../src/geometry/proof.js';
import {mkdirSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
function measure(data,width,box,level,minArea){
 const [left,top,right,bottom]=box;
 const w=right-left,h=bottom-top;
 if(w<1||h<1)throw Error('Invalid ROI '+box);
 const hit=new Uint8Array(w*h),black=[],white=[];
 let ink=0,x0=w,y0=h,x1=0,y1=0;
 for(let y=0,t=0;y<h;y++)for(let x=0;x<w;x++,t++){
   if(data[4*((y+top)*width+x+left)+3]<level)continue;
   hit[t]=1;ink++;
   x0=Math.min(x,x0);y0=Math.min(y,y0);x1=Math.max(x+1,x1);y1=Math.max(y+1,y1)
 }
 const queue=new Int32Array(w*h);
 for(let k=0;k<queue.length;k++){
    const base=hit[k];if(base===2)continue;
    let i=0,n=1,l=w,r=0,b=0,t=h;
    queue[0]=k;hit[k]=2;
    function add(j){if(hit[j]===base){hit[j]=2;queue[n++]=j}}
    while(i<n){
      const p=queue[i++],x=p%w,y=(p/w)|0;
      l=Math.min(x,l);r=Math.max(x+1,r);b=Math.max(y+1,b);t=Math.min(y,t);
      if(x>0)add(p-1);
      if(x<w-1)add(p+1);
      if(y>0)add(p-w);
      if(y<h-1)add(p+w);
      if(base===0){
        if(x>0){if(y>0)add(p-w-1);if(y<h-1)add(p+w-1)}
        if(x<w-1){if(y>0)add(p-w+1);if(y<h-1)add(p+w+1)}
      }
    }
    if(n>=minArea&&(base||l*t>0&&r<w&&b<h))(base?black:white).push([l+left,t+top,r+left,b+top,n]);
 }
 const bounds=[x0+left,y0+top,x1+left,y1+top];
 const sort=(a,b)=>a[0]-b[0]||a[1]-b[1];
 return {threshold:level,bounds,size:[x1-x0,y1-y0],edge:bounds.some((x,i)=>x===box[i]),
   hits:ink,components:black.length,holes:white.length,shapes:black.sort(sort),hollows:white.sort(sort)}
}
export function metric(id,region=null,{only=null,scale=8,minimum=5,levels=[96,160]}={}){
 const {canvas,width:w,height:h,origin:[x,y]}=drawInk(id,{only,scale});
 const values=canvas.getContext('2d').getImageData(0,0,w,h).data;
 const box=region?[Math.max(0,Math.floor(x+region[0]*scale)),Math.max(0,Math.floor(y-region[3]*scale)),
    Math.min(w,Math.ceil(x+region[1]*scale)),Math.min(h,Math.ceil(y-region[2]*scale))]:[0,0,w,h];
 return {id,only,scale,minimum,box,samples:levels.map(level=>measure(values,w,box,level,minimum))}
}
const trials=[
  ['I line 1','I',[-51,51,7.73,23]],
  ['I line 2','I',[-51,51,-7,7.73]],
  ['I footer','I',[-51,51,-23,-9]],
  ['I short','I',[-39,39,-16.53,-12]],
  ['I long','I',[-39,39,-21,-16.53]],
  ['G short','G',[-15,15,-1.71,.16]],
  ['G long','G',[-21,22,-3.56,-1.71]],
  ...['K','L'].flatMap(id=>[[-22.95,-17.68],[-27.82,-22.95],[-34,-27.82]].map(([b,t],i)=>
    [id+' copy '+(i+1),id,[...(id==='K'?[-52,8]:[-8,52]),b,t]])),
  ...['え','お','か'].flatMap(id=>[[id+' short',id,[-52,52,0,14]],[id+' long',id,[-52,52,-14,0]]]),
  ...['あ','い'].flatMap(id=>[[id+' short',id,[-52,52,-17.6,-7]],[id+' long',id,[-52,52,-28,-17.6]]]),
  ['H emblem','H',[-53,-18,-19,21]],
  ['102','H',[-17,52,-19,5]],
  ['WHITE BASE','H',[-17,52,6,20]],
  ['F legend','F',[-53,21,-6,6]],
  ['F block','F',[22,52,-6,6]],
  ['G legend','G',[-52,52,.16,10]],
  ['G strip','G',[-39,39,-9,-3.56]],
  ['K DANGER','K',[-44,-3.34,-17,-9.78]],
  ['L DANGER','L',[3.34,44,-17,-9.78]],
  ['M EFSF','M',[-1,51,-7,5]],
  ['N EFSF','N',[-51,1,-7,5]],
  ['M WB','M',[-52,52,-49,-10]],
  ['N WB','N',[-52,52,-49,-10]],
  ['O prefix','O',[-53,-18,-12,10]],
  ['O A.RAY','O',[-17,52,-9,10]],
  ['lens pair','ア',null,'eye'],
  ['DANGER','う',[-32,50,-8,10],'ink'],
  ['RESCUE','こ',[-7,53,-23,24],'ink'],
  ['こ window','こ',[-43,-15,-23,-4.2],'ink'],
  ['あ CAUTION','あ',[-52,31,0,17]],
  ['い CAUTION','い',[-31,52,0,17]],
  ['き triangle','き',[-17,17,11.6,30]],
  ['き brackets','き',[-52,52,-29,11.6]],
  ['く brackets','く',[-52,52,-11.6,29]],
  ['く triangle','く',[-17,17,-30,-11.6]],
  ['PULL HANDLE','こ',[-52,-6,11.69,21],'snowInk'],
  ['TO JETTISON','こ',[-52,-6,3.61,11.69],'snowInk'],
  ['CANOPIES','こ',[-52,-6,-4.35,3.61],'snowInk'],
  ['し CAUTION','し',[-37,37,2,15]],
  ['せ CAUTION','せ',[-45,17,1,13]],
  ['そ CAUTION','そ',[-17,45,1,13]],
  ['た NO STEP','た',[-42,42,2,18]],
  ['ち WINDOW','ち',[-25,39,-6,11]],
  ['せ ring','せ',[25,51,-13,13]],
  ['そ ring','そ',[-51,-25,-13,13]],
  ['て CAUTION','て',[-53,53,-43,-18]],
  ['と CAUTION','と',[-53,53,-43,-18]],
  ['て arrow','て',[-23,23,-18,42]],
  ['は arrows','は',[-49,49,-9,32]],
  ['ひ arrow','ひ',null,'paint'],
  ['ふ arrow','ふ',null,'paint'],
  ['ね links','ね',[-42,42,-26,59]],
  ['ね CAUTION','ね',[-44,44,-45,-29]],
  ['ぬ gold','ぬ',null,'goldInk'],
  ['な gold','な',null,'goldInk'],
  ['ぬ top','ぬ',[-50,50,-28,-17]],
  ['ぬ middle','ぬ',[-50,50,-39.36,-28]],
  ['ぬ last','ぬ',[-50,50,-51,-39.36]],
  ...[21,10,0,-11].map((y,i)=>['の row '+(i+1),'の',[-42,42,y-10.17,y]]),
  ...['し','す'].flatMap(id=>[[id+' long',id,[-51,51,-6.21,2]],[id+' short',id,[-51,51,-15,-6.21]]]),
  ['に frame','に',[-48,48,-10,39]],
  ['J emblem','J',[-41,41,12.1,27]],
  ['J 102','J',[-9,48,-11,10]]
];
export function allMetrics(){
 return [...proofIDs.map(id=>[id,id]),...trials].map(([name,id,region,only])=>({name,...metric(id,region,{only})}))
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const reports=allMetrics();
 mkdirSync('artifacts',{recursive:true});
 writeFileSync('artifacts/ink-metrics.json',JSON.stringify(reports,null,1)+'\n');
 for(let r of reports){
    console.log(r.name,...r.samples.map(q=>q.size.join('x')+'/'+q.components+'c'+q.holes+'h'+(q.edge?'*':'')))
 }
}
