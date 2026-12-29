// Rectified sheet coordinates, with Y down. Hand-picked from the metal
// paper and tracing paper in MGGNDM2-0302-{20,22}. Each line gives the
// design, centre of the circled index, then one or more printed centres.
// Kept in sampling coordinates so a measurement can be checked by eye.
import {columns,cutBounds} from './stock.js';
import {printWidth} from './print-scale.js';
import {proofFor} from './proof.js';

const foil=[
 ['ア',76,66,257,161],
 ['イ',440,65,501,149],
 ['ウ',593,65,644,149]
];
const dry=[
 ['A',77,63,220,63,439,63,659,63],['B',77,129,220,130,439,130,659,130],
 ['C',77,187,130,242],['D',227,193,336,197],['E',200,260,325,262],
 ['F',437,191,616,196],['G',444,256,619,262],
 ['H',77,335,180,335,320,335],['I',77,418,195,418,367,418],
 ['J',472,331,620,390],['K',77,475,111,533],['L',273,475,240,533],
 ['M',333,531,420,533],['N',491,531,571,533],['O',652,498,723,500]
];
function positions(list){
 const items=[],labels=[];
 for(const [id,x,y,...pairs] of list){
    labels.push({id,x,y});
    for(let j=0;j<pairs.length;j+=2)items.push({id,x:pairs[j],y:pairs[j+1]})
 }
 return {items,labels}
}
function labels(scale){
 const items=[],labels=[];
 columns.forEach(([left,width,list],col)=>{
   const w=width*scale,x=left+w/2;
   // The shared edge is a single cut. Adjacent starts from the two
   // photos can differ by a sample. Preserve the separate strips.
   let end=-Infinity;
   for(const [id,n,height,measured] of list){
     const h=height*scale;
     const top=Math.abs(measured-end)<=1.25?end:measured;
     end=top+n*h;
     const over=col===0||col===2;
     labels.push({id,x:over?x:left-23.5,y:over?top-19.5:top+h*.46});
     for(let j=0;j<n;j++)items.push({id,x,y:top+h*(j+.5),w,h})
   }
 });
 return {items,labels}
}
export const layouts={
 1:{width:775,height:444,scale:22.115,r:25,...positions(foil)},
 2:{width:772,height:608,scale:11.25,r:10.2,...labels(11.25)},
 3:{width:800,height:660,scale:13.2,r:12.4,...positions(dry)}
};
// Coefficients to map the very same ink paths into the printed field.
// Align the cut first. Some designs are off-centre on their backing.
export function field(sheet,item){
 const {id,w,h}=item,o=proofFor(id);
 const mm=printWidth[id]/o.width,scale=mm*sheet.scale;
 let [a,b,c,d]=o.bounds.map(v=>v*mm);
 if(w)[a,b,c,d]=cutBounds(id,[a,b,c,d]);
 const x=item.x-(a+b)*.5*sheet.scale,y=item.y+(c+d)*.5*sheet.scale;
 const width=w||o.width*scale,height=h||o.height*scale;
 return {x,y,scale,width,height}
}
