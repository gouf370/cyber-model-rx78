import {artwork,dry,foil,spare,seals} from './artwork.js';
import {palette} from './tools.js';

export const sheets=[
 {name:'箔贴',ids:Object.keys(foil),layer:1},
 {name:'干转印',ids:Object.keys({...dry,...spare}).sort(),layer:3},
 {name:'标记贴',ids:Object.keys(seals),layer:2}
];
export const proofIDs=sheets.flatMap(g=>g.ids);
const cache=new Map();
export const inkColor=key=>'#'+palette[key].toString(16).padStart(6,'0');
export const coordinate=x=>+x.toFixed(4);
// Draw the very triangles sent to surface clipping. Use a single winding
// and one compound path per pigment to avoid seams at shared edges.
export function proofFor(id){
 if(cache.has(id))return cache.get(id);
 const art=artwork(id),colors=new Map();
 let l=Infinity,r=-Infinity,b=Infinity,h=-Infinity;
 for(const {color,t} of art){
    for(let [x,y] of t){l=Math.min(l,x);r=Math.max(r,x);b=Math.min(b,y);h=Math.max(h,y)}
    const [[x0,y0],[x1,y1],[x2,y2]]=t;
    const winding=(x1-x0)*(y2-y0)-(y1-y0)*(x2-x0);
    if(!winding)continue;
    const loop=winding>0?t:t.slice().reverse();
    const d='M'+loop.map(([x,y])=>coordinate(x)+','+coordinate(-y)).join('L')+'Z';
    if(!colors.has(color))colors.set(color,[]);
    colors.get(color).push(d)
 }
 const paths=[...colors].map(([key,paths])=>({key,d:paths.join(''),fill:inkColor(key)}));
 const proof={paths,bounds:[l,r,b,h],width:r-l,height:h-b,
  reverse:colors.has('snowInk')||id==='う'};
 cache.set(id,proof);
 return proof
}
