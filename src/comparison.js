// The two source frames have identical cameras and dimensions. Do not
// rescale one to the object's silhouette or move either image while sliding.
import {attr} from './shell.js';

export function imageComparison(s,frames,group,title,labels=['上一版','本次修订']){
 const pair=frames.map(([src,locator=''],i)=>
   `<img draggable="false" src="${src}" alt="${attr(labels[i]+' · '+title)}">${locator}`);
 const toggle=`<div class="comparison-mode" role="group" aria-label="对照方式">${['并排','滑动'].map((name,i)=>
   `<button type="button" data-action="comparison:${i}" aria-pressed="${s.wipe===!!i}">${name}</button>`).join('')}</div>`;
 if(!s.wipe){
   return `<div class="${group}">${pair.map((html,i)=>
     `<figure>${group.startsWith('pair-images')?`<div class="pair-frame">${html}</div>`:html}<figcaption>${labels[i]}</figcaption></figure>`).join('')}</div>${toggle}`
 }
 return `<figure class="wipe-figure">
  <div id="wipe-box" style="--divider:${s.divider}%">
    <div class="wipe-first">${pair[0]}</div>
    <div class="wipe-final">${pair[1]}</div>
    <input id="wipe-range" type="range" min="0" max="100" step="1" value="${s.divider}"
      aria-label="拖动分界线，左侧${labels[0]}，右侧${labels[1]}" aria-valuetext="${s.divider}% 位置">
    <div class="wipe-line" aria-hidden="true"><span>‹ ›</span></div>
  </div>
  <figcaption><span>${labels[0]}</span><span>拖动分界线</span><span>${labels[1]}</span></figcaption>
 </figure>${toggle}`
}
