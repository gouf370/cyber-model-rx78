// A navigable reconstruction of the three supplied sheets. Use the
// actual shared paths once per design, even for six copies of a label.
import {layouts,field} from './geometry/sheet-layout.js';
import {coordinate as px,proofFor} from './geometry/proof.js';
import {describe,foilOutline} from './geometry/artwork.js';
import {attr} from './shell.js';

export function inkPaths(o){
 return o.paths.map(({fill,d})=>`<path fill="${fill}" fill-rule="nonzero" d="${d}"/>`).join('')
}
const idFor=id=>'art-'+id.codePointAt(0);
function cell(sheet,item,id){
 const {x,y,scale,width:w,height:h}=field(sheet,item),art=proofFor(item.id);
 const hot=item.id===id;
 const pad=item.w?0:sheet.scale*.42;
 const hitW=w+2*pad,hitH=h+2*pad;
 const rect=`x="${px(item.x-hitW/2)}" y="${px(item.y-hitH/2)}" width="${px(hitW)}" height="${px(hitH)}" rx="${item.w?0:px(sheet.scale*.29)}"`;
 return `<g data-design="${item.id}" data-action="proof-pick:${item.id}" class="paper-cell${art.reverse?' white':''}${hot?' picked':''}">
   <title>${attr(item.id+' · '+describe(item.id))}</title>
   <rect class="paper-bed" ${rect}/>
   <use href="#${idFor(item.id)}" transform="translate(${px(x)} ${px(y)}) scale(${+scale.toFixed(7)})"/>
   <rect class="paper-select" ${rect}/>
 </g>`
}
// An editorial scale occupies the space where the retail sheet has
// publisher text. Do not infer a printable scale from CSS pixels.
function scaleBar(plan,layer){
 const foil=layer===1,n=foil?5:10;
 const y=plan.height-(foil?108:layer===2?27:46),x=plan.width-(n*plan.scale+123);
 const ticks=Array.from({length:n+1},(_,i)=>{
    const a=px(x+plan.scale*i);
    return `M${a} ${y-2}v${i%5?7:13}`
 }).join('');
 return `<g fill="#39424b" font-family="sans-serif" font-weight="500" font-size="${foil?25:19}" pointer-events="none">
 <text x="${foil?70:38}" y="${y+7}" letter-spacing="1.2">MG  1/100   RX-78-2   Ver.2.0</text>
 <path d="M${px(x)} ${y}h${px(n*plan.scale)}${ticks}" stroke="#38434e" stroke-width="2" fill="none"/>
 <text x="${plan.width-105}" y="${y+7}">${n} mm</text>
 </g>`
}
export function paperSheet(sheet,id,natural){
 const {layer,ids}=sheet;
 const plan=layouts[layer];
 const {width,height,labels,items,r}=plan;
 const hints=labels.map(p=>`<g data-action="proof-pick:${p.id}" class="paper-id${p.id===id?' picked':''}" transform="translate(${px(p.x)} ${px(p.y)})">
     <circle r="${r}"/><text text-anchor="middle" y="${px(r*.45)}" font-size="${px(r*1.22)}">${p.id}</text>
   </g>`).join('');
 const line=k=>layer!==1?'':`<polygon fill="none" stroke="#ffe3a1" stroke-width="${k==='ア'?.53:2.7}" stroke-linejoin="round" points="${foilOutline(k).map(([x,y])=>px(x)+','+px(-y)).join(' ')}"/>`;
 const defs=ids.map(k=>`<g id="${idFor(k)}">${inkPaths(proofFor(k))}${line(k)}</g>`).join('');
 // Metallic foil surrounds on the discard side of the cut. These
 // areas and the index rings do not become part of the 3D marking.
 const surplus=layer===1?`<g class="paper-bleed">
  <path fill="#2b2320" d="M91 211V124Q91 94 121 94H393Q423 94 423 124V211L343 229Q311 232 276 216L257 204L239 216Q205 232 167 229Z"/>
  <path fill="#b72b33" d="M442 171L445 125Q448 91 478 91H521Q551 91 555 125L559 169Q559 201 527 201H474Q442 201 442 171Z"/>
  <path fill="#b72b33" d="M585 171L590 125Q594 91 624 91H666Q696 91 701 125L705 169Q705 201 673 201H617Q585 201 585 171Z"/>
 </g>`:'';
 return `<svg class="paper-map stock-${layer}${natural?' natural':''}" viewBox="-3 -3 ${width+6} ${height+6}" aria-label="${attr(sheet.name+'排版示意，'+items.length+'枚，选中 '+id)}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
 <defs>${defs}<linearGradient id="foil-paper" x1="0" x2=".78" y1="0" y2="1"><stop stop-color="#aa9986"/><stop offset=".45" stop-color="#ded2bc"/><stop offset="1" stop-color="#a89781"/></linearGradient></defs>
 <rect class="paper-base" width="${width}" height="${height}" rx="5" fill="${layer===1?'url(#foil-paper)':layer===3?'#dddcd8':'#e1e4df'}"/>
 ${surplus}
 ${items.map(item=>cell(plan,item,id)).join('')}
 ${hints}
 ${scaleBar(plan,layer)}
 </svg>`
}
