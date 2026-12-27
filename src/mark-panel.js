import {placements} from './geometry/marks.js';
import {kindNames} from './geometry/artwork.js';
import {findMark} from './mark-view.js';
import {byKey,groupMap,manual} from './inventory.js';
import {icon} from './icons.js';
import {ico,btn,link,attr,asset} from './shell.js';

const title=m=>groupMap[m.group].name;
const code=m=>byKey[m.part].code;
const compact=str=>str.normalize('NFKC').toUpperCase().replace(/[.\-_\s・]/g,'');
const ordinal=n=>String(n).padStart(2,'0');
const refPage=m=>m.layer===1?[6,10]:[12,23];
export function filteredMarks(s){
 const terms=s.query.trim().normalize('NFKC').split(/\s+/).map(compact).filter(Boolean);
 return placements.filter((m,i)=>{
   if(s.filter!=='all'&&m.layer!==Number(s.filter))return false;
   return terms.every(t=>{
     if(/^#\d{1,2}$/.test(t))return Number(t.slice(1))===i+1;
     if(/^[A-Z]$/.test(t))return t===m.id;
     if(/^[A-Z]\d+$/.test(t))return code(m)===t.replace(/^([A-Z])0+/,'$1');
     return [m.id,code(m),m.location,byKey[m.part].name,m.name,title(m),kindNames[m.layer],m.group].some(v=>compact(v).includes(t))
   })
 })
}
export function markTop(s){
 return `<div class="pane-title"><h2>贴纸核对</h2><span class="count"><b>${placements.length}</b> 处</span>${ico('collapse','collapse','收起侧栏','panel-collapse',18)}</div>
 <div class="search">${icon('search',18)}<input id="query" type="text" autocomplete="off" spellcheck="false" aria-label="搜索标记编号、清单序号、零件或文字" maxlength="64" value="${attr(s.query)}" placeholder="搜 H、し、F13 或 #36"/>${ico('clear','x','清空搜索','clear-search',15)}<kbd>/</kbd></div>`
}
export function markFilters(s){
 return `<div class="mark-filters">${['全部',...kindNames.slice(1)].map((name,i)=>{
  let k=i?String(i):'all';
  return `<button data-action="ink-filter:${k}" aria-pressed="${s.filter===k}">${name}</button>`
 }).join('')}</div>`
}
export function markList(s){
 let last='',list=filteredMarks(s);
 if(!list.length)return `<div class="mark-nothing">${icon('search',24)}<p>${compact(s.query.trim())==='J'?'第 23 页没有给 J 指定贴放位置。':'这个范围内没有匹配的标记。'}</p>${btn('ink-clear','查看全部','soft')}</div>`;
 let header=s.query||s.filter!=='all'?`<div class="mark-hits">找到 ${list.length} 处${btn('ink-clear','清除筛选')}</div>`:'';
 return header+'<div class="mark-list">'+list.map(m=>{
    const start=m.group!==last?`<h4>${title(m)}</h4>`:'';
    last=m.group;
    return start+`<button class="mark-row" data-action="mark:${m.key}" aria-pressed="${m.key===s.mark}">
     <span class="stamp layer-${m.layer}" title="${kindNames[m.layer]} · #${ordinal(placements.indexOf(m)+1)}">${m.id}</span><span class="row-info"><strong>${m.name}</strong>
     <small><b>${code(m)}</b> · ${m.location}</small></span>${icon('next',15)}</button>`
 }).join('')+'</div>'
}
export function markFoot(s){
 const m=findMark(s.mark),[pdf,page]=refPage(m);
 return `<div class="mark-foot">
   <div>${btn('locate:'+m.part,icon('cube',15)+'查看 '+code(m))}${link(manual+'#page='+pdf,icon('book',15)+'P.'+page)}${ico('copy','link','复制这处标记的链接','',16)}</div>
   ${btn('modal:recheck',icon('compare',17)+'查看修订前后','soft wide')}
 </div>`
}
export function markTitle(s){
 const m=findMark(s.mark),[pdf,page]=refPage(m);
 return `<h1><b class="stamp layer-${m.layer}">${m.id}</b><span>${m.name}</span></h1><div class="mark-meta"><span>${title(m)} · ${code(m)} · ${m.location}</span></div>
  <div class="mark-source">${link(manual+'#page='+pdf,icon('book',13)+' P.'+page)}<i></i>${kindNames[m.layer]} · #${ordinal(placements.indexOf(m)+1)}${s.peel?'<b>已揭下</b>':''}</div>`
}
export function markControls(s){
 const list=filteredMarks(s),index=list.findIndex(m=>m.key===s.mark);
 const count=index<0?'—':ordinal(index+1);
 const btnToggle=(key,svg,label)=>`<button data-action="ink-toggle:${key}" aria-pressed="${!!s[key]}">${icon(svg,17)}${label}</button>`;
 return `<div class="mark-nav"><button title="上一处（[）" aria-label="上一处标记" data-action="ink-step:prev" ${!list.length?'disabled':''}>${icon('prev',19)}</button>
 ${btn('expand','<b>'+count+'</b> / '+ordinal(list.length),'mark-no','展开标记清单')}
 <button title="下一处（]）" aria-label="下一处标记" data-action="ink-step:next" ${!list.length?'disabled':''}>${icon('next',19)}</button></div>
 <i></i>${btnToggle('context','focus',s.context?'近看':'定位')}${btnToggle('peel',s.peel?'eye':'blind',s.peel?'贴回':'揭下')}${btnToggle('macro',s.macro?'zoomOut':'zoomIn',s.macro?'近看':'特写')}
 ${ico('reset','reset','恢复核对视角','ink-reset',18)}`
}
// Paired model renders. Both cameras and exposure settings are fixed across revisions.
export const markPairs=[
 ['left-armor','左肩正面','left-arm-f13-h','在 F13 前面分开排 B 与 H。锚徽在 102 左侧，WHITE BASE 紧靠数字上缘。'],
 ['mark','左肩背面','left-arm-f13-i','从背后看，画面左侧是机体左肩。这里用 I，正面才是 B 与 H。两面文字分别朝外。'],
 ['right-armor','右肩正面','right-arm-f13-i','I 分成 RX-78-2 和 GUNDAM 两行，下方两行小字按疏密简化。同一枚图案也出现在左肩背面。'],
 ['face','头部箔贴','head-c4-ア','箔贴以第 10 页的透明件为准。ア 包含黑色眼框和金色双眼，イ 与 ウ 分别覆在前、后摄影机。'],
 ['rifle','步枪侧面','rifle-k20-f','枪口朝左能读到 F 的 BEAM RIFLE 与右端框线。三条散热槽开在塑料护罩上，揭下贴纸后仍可见。'],
 ['reverse-gun','步枪另一侧','rifle-k20-a','从枪口朝右的一面看，K20 上是白色 E.F.S.F.。同一件上的两种干转印分别跟随各自的外表面。'],
 ['payload','下挂燃烧弹','napalm-g14-e','E 只在 G14 的这一面。锚徽在左，SUPER 位于 NAPALM X4 上方。'],
 ['bazooka','火箭筒','bazooka-d1-g','筒口朝左看 D1 上的 G。C 的白色锚徽位于 K19，D 的 X4 放在弹仓下缘。'],
 ['tube','火箭筒另一侧','bazooka-d1-b','筒口朝右的一面改为 B 的深色 E.F.S.F.。两侧弹仓开槽属于塑件。'],
 ['shield','盾牌背面','shield-d22-ち','D22 的 ひ 和 ふ 分居左右，ち 在观察窗下，て 位于滑轨一侧。背面的加强筋和滑窗按塑件处理。'],
 ['fighter','核心战机','core-a12-た','外翼顶面各有一处 NO STEP，白色发射舱盖用 く。折叠时各标记跟随所属外壳。'],
 ['rudder','垂直尾翼','core-a8-n','M、N 分居 A8 两面。锚徽和小字交换位置，两边的 WB 都正读。'],
 ['pack','背包底部','backpack-g10-の','G10 背面的铭牌与侧面的黄色条分开。重新对齐铭牌边线，避开凸起件。'],
 ['foot','脚掌外侧','right-foot-a15-さ','前掌与脚跟用同向边标，脚尖为 つ。按图只在右前掌内侧保留黄色标记。'],
 ['helmet','头盔侧后','head-d19-え','后摄影机的红色箔贴和侧面灰色双行标记分属两件。え 下方的细长凹槽留在头盔上。'],
 ['cockpit','胸部与腹部','chest-b8-l','从机体左侧看，进气口外侧是 L，右侧是 K。两枚折角各自带有短行小字。蓝色舱盖左侧还有上下箭头。'],
 ['upper-left','上臂外侧','left-arm-f10-そ','按右臂另标 せ 的说明，左臂贴 そ。圆点在 CAUTION 左侧，另一边的字仍正读。'],
 ['hand','手背与前臂','right-arm-g3-す','手背有白色三行 す。上方的 き 在前臂后侧，黑色方孔为独立的凹陷。'],
 ['calf','小腿后上缘','left-leg-e5-あ','背视图的左腿为 あ，右腿为 い。两枚短钩相向，位于外侧腿肚的凹槽上方。'],
 ['cuff','脚踝背面','left-foot-f2-あ','左脚踝上用 あ，右脚踝上用 い。黄色条纹 う 在两只脚后跟的红色外壳上。'],
 ['rear','后腰挂孔','waist-e14-ね','中央后裙甲加上 ね，黄色的 ぬ 与 な 在上方红色腹甲右下角。两块塑件移动时各自带动标记。'],
 ['right-rear','右肩背面','right-arm-f13-h','背视图右侧只有 H。白色肩甲背面的 102 紧靠锚徽，不加正面用的 E.F.S.F.。'],
 ['glass','眼框与面罩','head-c4-ア','眼框在鼻梁折角处连成一片。眼下的红色来自 A19，面罩上的两道开槽由 D17 形成。'],
 ['barrel','步枪枪口','rifle-k20-f','枪口开槽、枪管短槽及环纹属于 K1 的塑料轮廓。K20 护罩侧面才有 F 和 A。'],
 ['magazine','弹仓下沿','bazooka-k8-d','白色 X4 和左侧三行短字落在第五条开槽下方。右侧没有重复的 X4。'],
 ['shell-open','下挂组件拆开','napalm-g14-e','前盖加深，内侧加上加强筋。拆开可见两件 G12 和后筒的定位结构。E 跟着 G14 移动。'],
 ['window','观察窗下方','shield-d22-ち','从盾背看，WINDOW 左边为上下双头箭头。两枚红色箭头朝向各自的挂钩。'],
 ['reverse','肩背总览','right-arm-f13-h','第 23 页的正视图和背视图都是画面左边为 I，右边为 H。对照机体本身，右肩背面是 102，左肩背面是 GUNDAM。'],
 ['shoulder-top','肩甲顶面','left-arm-f13-く','两侧 F13 各有一枚 く，三角朝肩甲外缘。两旁短槽属于塑料件，揭下 く 后保留。'],
 ['saber-print','收纳时的剑柄','sabers-d3-2-お','剑柄装入背包时，末端的 お 朝前，位于第一道环纹上方。核对视角按收纳方向摆放，两支剑柄分别贴标。']
];
export function pairForMark(key){
 const n=markPairs.findIndex(row=>row[2]===key),m=findMark(key);
 return n>=0?n:Math.max(0,markPairs.findIndex(row=>findMark(row[2])?.group===m?.group));
}
export function recheck(s){
 const idx=markPairs[s.recheck]?s.recheck:0,[file,name,key,desc]=markPairs[idx];
 return `<div class="pair-bar">
 <details class="pair-pick"><summary aria-label="选择对照部位"><strong>${name}</strong><span>${ordinal(idx+1)} / ${markPairs.length}</span>${icon('down',15)}</summary>
 <div class="pair-index">${markPairs.map(([,label],i)=>btn('ink-pair:'+i,label,i===idx?'on':'')).join('')}</div></details>
 <div class="pair-turn">${btn('ink-pair:'+((idx-1+markPairs.length)%markPairs.length),'上一组','soft')}${btn('ink-pair:'+((idx+1)%markPairs.length),'下一组','soft')}</div></div>
 <div class="pair-images">${['上一版','本次修订'].map((label,i)=>`<figure><img src="${asset((i?'new-':'old-')+file,'review')}" alt="${label} · ${name}"><figcaption>${label}</figcaption></figure>`).join('')}</div>
 <p>${desc}</p>
 <div class="callouts">${btn('mark:'+key,icon('focus',16)+'在模型中查看','primary') }${btn('copy',icon('link',15)+'复制对比链接','soft')}</div>
 <p class="fine">两图都是同机位的三维模型渲染。位置参考说明书 P.10、P.23，尺寸与色值由实拍估算。看不清的小字用短笔画示意。第 23 页未标位置的 J 未贴。</p>
 <div class="callouts">${link(manual+'#page=12',icon('book',14)+'万代标记图','cite')}${link('https://www.dalong.net/reviews/mg/m111/m111_p.htm',icon('link',14)+'同版细节实拍','cite')}${link('https://schizophonic9.com/re9/mg_gundamver2.html',icon('link',14)+'贴纸表与素组','cite')}</div>`
}
