// The proof remains a view, independent of rig, peel state and layer filters.
import {printWidth} from './geometry/print-scale.js';
import {placements} from './geometry/marks.js';
import {proofFor,proofIDs,sheets,coordinate} from './geometry/proof.js';
import {inkPaths,paperSheet} from './print-paper.js';
import {contour,quantity} from './geometry/stock.js';
import {describe} from './geometry/artwork.js';
import {byKey,groupMap,manual} from './inventory.js';
import {btn,ico,link,attr} from './shell.js';
import {icon} from './icons.js';

export const printNotes={
 ア:'两块金色五边形随黑色眼框在鼻梁处折起。这里沿中缝展开，原纸切线外的黑色余料未计入。',
 イ:'前摄影机的红色箔片上窄下宽，下层是 C5 的透明导光件。',
 ウ:'后摄影机和前端共用 C5，后端的箔片稍矮，窄边朝上。',
 A:'白色字样有四个句点。说明书把 A 放在步枪上，盾牌正面的 A 仅在作例模式显示。',
 B:'四个句点各自独立。左肩正面上排和火箭筒的一侧使用深色版本。',
 C:'白色锚徽在发射筒中段的深色 K19 上。上下两道横臂都收成尖端。',
 D:'X4 在三行短字的右侧。左侧小字按行宽和疏密概括。',
 E:'锚徽右侧分两行。首行 SUPER，下行 NAPALM X4。右上角两行极小字以短笔表示。',
 F:'按枪身近照校正了倾角和字间距。右端细框内是一条长行和两段短行，微字无法逐字辨认。',
 G:'HYPER BAZOOKA 下方有两排微字，分别为两组和三组。再下方的细框内有五组，文字内容无法确认。',
 H:'左侧是锚徽，右侧从上到下是 WHITE BASE 和 102。数字 1 只有斜起笔和竖干。',
 I:'RX-78-2 的首个连字符收在 7 的顶横下方。底下注字上排两组、下排四组，按肩甲近照还原疏密，未逐字识读。',
 J:'随盒转印纸上的备用组合。说明书 P.23 没有指定位置，模型中不自动贴附。',
 K:'机体右胸。折角左下的 DANGER 下方有三行小字，每行四组。',
 L:'机体左胸。折角翻向另一侧，DANGER 与下方三行微字移到右下，仍然正读。',
 M:'垂尾的一面。左侧是锚徽，右侧有一行 E.F.S.F.，下方是较大的 WB。',
 N:'垂尾另一面的锚徽在右，E.F.S.F. 在左，两行文字都正读。',
 O:'右侧可辨为 A.RAY。首个 A 后的小点落在字底，末尾的 A 与 Y 各自独立。左边两个小形状只按轮廓描出，含义待核实。',
 あ:'上指箭头位于右侧，CAUTION 下方还有两行微字。用于左前臂、左小腿和右脚踝。',
 い:'上指箭头移到左侧，CAUTION 和下方两行小字仍然正读。用于右前臂、右小腿和左脚踝。',
 う:'黄色底上有深色菱形和 DANGER。字腔里能看到黄色，底下还有一行窄黄色小字。',
 え:'后脑近照中灰字上排两组、下排三组。与红白两款的间隔相近，小字无法逐字辨认。',
 お:'红字上排两组、下排三组。剑柄上的贴纸沿圆周弯曲，展开可查看底膜和字间留白。',
 か:'白字上排两组、下排三组。上排约为下排宽度的 86%，透明底膜保留一圈余边。',
 き:'实心三角位于上方。上下两道折边在左右两端留出缺口，框内保留两组微字。',
 く:'三角位于下方。框内仍保留两组微字，贴到肩甲顶面时三角朝向肩甲外缘。',
 け:'左侧的粗斜线旁有一枚向左的小三角。右边两行白色微字错开排列。',
 さ:'斜线和三角移到右侧。文字在左侧，下面一行的起点更靠左。',
 こ:'白字前两行为 PULL HANDLE 和 TO JETTISON。末行按近照暂读作 CANOPIES。黄色的 RESCUE 箭头指向深色边框内的白块。',
 し:'灰色 CAUTION 约占整行宽度的 57%。正文按三枚原贴的重复间隔分为两行，每行两组。',
 す:'上方白色 CAUTION 宽度约为整幅的 55%。下面两行微字保留分组。',
 せ:'圆点在右侧。圆环在右上和左下各留一道缺口。CAUTION 下方第一行较长，第二行稍短。',
 そ:'圆环移至左侧，缺口在左上和右下。CAUTION 保持正读。',
 た:'外翼顶面为 NO STEP。下方两行小字按原贴分组，末行约为上行宽度的 72%。',
 ち:'盾背观察窗下方有双向箭头和 WINDOW。箭头与滑窗结构分别制作。',
 つ:'上方较粗的白字分成四组，下面一行略窄。两行的中点对齐。',
 て:'盾背的深色上下箭头和 CAUTION 共用一片透明底膜。箭头宽度约为标题的四成。',
 と:'白色上下箭头位于 CAUTION 正上方，贴在蓝色舱盖上。',
 な:'黄色接地符号的三道横线依次缩短，白色小字分两行。',
 に:'红框中间镂空。框下的两行红色微字一长一短，最下一行较细。',
 ぬ:'黄色 E 形标的上、中两横等长，最下一横约为它们的四分之三。下方白色微字按三行概括。',
 ね:'后腰图案为两组相扣的折线，中部留出窄缝。下方是 CAUTION 和一行微字。',
 の:'背包铭牌白框内有两列四行微字，两列靠外侧对齐。左列第三行中间有一道空隙，原文无法逐字确认。',
 は:'两枚箭头从左右同时指向中央。两道折边在中间留有细缝，下方有两行白色小字。',
 ひ:'从盾背看，红箭头朝左上，指向挂钩。右侧细字只保留间隔与行宽。',
 ふ:'从盾背看，红箭头朝右上，指向另一只挂钩。左侧细字只保留间隔与行宽。'
};
export const cyclePrint=(id,dir)=>proofIDs[(proofIDs.indexOf(id)+dir+proofIDs.length)%proofIDs.length];
const rank=m=>String(placements.indexOf(m)+1).padStart(2,'0');
const length=v=>Number(v.toFixed(2));
const size=([l,r,b,t])=>length(r-l)+' × '+length(t-b)+' mm';
const button=(action,label,active,title='')=>`<button type="button" data-action="${action}" class="${active?'on':''}" aria-pressed="${active}"${title?' title="'+attr(title)+'" aria-label="'+attr(title)+'"':''}>${label}</button>`;
function enlarged(id,o,current,trim){
 const film=current?.film,ratio=o.width/current?.width;
 const polygon=(box,cut=0)=>contour(box,cut).map(([x,y])=>coordinate(x*ratio)+','+coordinate(-y*ratio)).join(' ');
 const frame=film?polygon(film.bounds,film.cut):'';
 const [l,r,b,t]=film?(trim?film.paper:film.bounds).map(v=>v*ratio):o.bounds;
 const margin=trim?Math.max(r-l,t-b)*.073:6;
 const box=[l-margin,-t-margin,r-l+2*margin,t-b+2*margin].map(coordinate).join(' ');
 return `<svg role="img" aria-label="${attr(id+' '+describe(id))}" xmlns="http://www.w3.org/2000/svg" viewBox="${box}" preserveAspectRatio="xMidYMid meet">
    ${trim&&film.cut?`<polygon class="proof-die" points="${polygon(film.paper)}"/>`:''}
    ${frame?`<polygon class="proof-film" points="${frame}"/>`:''}
    ${inkPaths(o)}
   </svg>`
}
function edgeNote(current,targets){
 const {bounds,paper,cut}=current.film;
 const positions=targets.map(m=>{
   const p=byKey[m.part],name='#'+rank(m)+' '+p.code;
   return button('proof-site:'+m.key,name,m===current,groupMap[m.group].name+' · '+name+' '+m.location)
 }).join('');
 return `<div class="edge-note">
   <div class="site-choice" role="group" aria-label="选择留边位置">${positions}</div>
   <div class="proof-metrics">
   ${cut?`<span class="die">原纸约 ${size(paper)}</span><span>修边后约 ${size(bounds)}</span>`:
     `<span>整片保留 · 约 ${size(bounds)}</span>`}
   </div>
   <p>${groupMap[current.group].name} · ${current.location}。${cut?'只裁掉透明边，油墨的位置和大小不变。':'这处的透明膜按原预切线贴附。'}留边按模型表面估算。</p>
  </div>`
}
function sheetInfo(group,s){
 return `<div class="sheet-switch">
   <div class="site-choice" role="group" aria-label="切换原纸">
   ${sheets.map(g=>button('proof-stock:'+g.layer,g.name+' '+g.ids.reduce((v,k)=>v+quantity(k),0),group===g)).join('')}
   </div>
   ${group.layer!==1?button('proof-tint',s.paperTone?'纸色':'反差底',!s.paperTone,'切换原纸底色与对比底色'):''}
 </div>
 <p class="paper-caption">橙框标出同款，点图案可放大。${group.layer===1?'黑色和红色外圈是裁下的余料。':'可切换底色辨认浅色油墨。'}按随盒实拍重排。底部尺条用于比对估算尺寸，省略商标和版记。</p>`
}
export function proofDialog(s){
 const id=proofIDs.includes(s.proof)?s.proof:'H';
 const sheet=sheets.find(g=>g.ids.includes(id)),o=proofFor(id);
 const targets=placements.filter(m=>m.id===id);
 const current=targets.find(m=>m.key===s.imprint)||targets.find(m=>m.key===s.mark)||targets[0];
 const whole=s.proofMode==='sheet',trim=s.proofMode==='trim'&&!!current?.film;
 const zoom=s.inkZoom,used=targets.filter(m=>!m.example).length,stock=quantity(id);
 const linked=targets.map(m=>{
    const part=byKey[m.part];
    return btn('proof-mark:'+m.key,`<b>#${rank(m)}</b><span><strong>${groupMap[m.group].name} · ${part.code}${m.example?' · 作例':''}</strong>
      <small>${m.location}${m.film?' · '+(m.film.cut?'修边':'整片'):''}</small></span>${icon('focus',15)}`,m===current?'current':'','查看 '+part.code+' 的'+m.location)
 }).join('');
 const paper='https://zvw35.blog.fc2.com/blog-entry-591.html';
 const width=printWidth[id].toFixed(2).replace(/0$/,'');
 return `<div class="proof-toolbar">
   <b class="stamp layer-${sheet.layer}">${id}</b>
   <div class="proof-title" aria-live="polite"><strong>${describe(id)}</strong><small>${sheet.name} · ${sheet.layer===1?'展开':'印刷'}宽约 ${width} mm</small></div>
   ${btn('proof-step:prev','上一款','soft','上一款图案（[）')}${btn('proof-step:next','下一款','soft','下一款图案（]）')}
 </div>
 <div class="proof-tabs">
   <div class="site-choice" role="group" aria-label="查看方式">
     ${button('proof-mode:ink','图案',!whole&&!trim)}
     ${current?.film?button('proof-mode:trim','裁边',!!trim):''}
     ${button('proof-mode:sheet','整张纸',whole)}
   </div>
   <small>随盒 <b>${stock}</b> 枚 · 说明书使用 <b>${used}</b> 枚 · 余 <b>${stock-used}</b> 枚</small>
 </div>
 <div class="proof-window ${whole?'sheet-full':o.reverse?'dark':''}${trim?' cutting':''}" id="proof-window" tabindex="0" aria-label="查看图案，放大后可拖动" data-zoom="${zoom}">
   <div style="width:${zoom*100}%;height:${zoom*100}%">
    ${whole?paperSheet(sheet,id,s.paperTone):enlarged(id,o,current,trim)}
   </div>
 </div>
 <div class="proof-tools">
   <div class="choice" role="group" aria-label="放大倍数">${[1,2,4].map(k=>button('proof-zoom:'+k,k+'×',zoom===k)).join('')}</div>
   <span>${zoom>1?'拖动查看局部':whole?'按实拍排版':trim?'留边估算':current?.film?'细边表示透明底膜':sheet.layer===1?'箔贴展开图':'干转印轮廓'}</span>
   ${ico('copy','link','复制当前图案链接')}
 </div>
 ${trim?edgeNote(current,targets):whole?sheetInfo(sheet,s):''}
 <p class="proof-caption">${printNotes[id]}${id==='A'?'作例另用 1 枚，余 1 枚。':''}</p>
 <div class="proof-catalog">
   <div class="proof-index">
     ${sheets.map(g=>`<div class="sheet-label">${g.name}<small>${g.ids.length} 款</small></div><div class="sheet-keys">
     ${g.ids.map(k=>`<button data-action="proof:${k}" aria-label="${attr(k+' '+describe(k))}" title="${attr(describe(k))}" aria-pressed="${id===k}">${k}</button>`).join('')}</div>`).join('')}
   </div>
   <div class="proof-sites">
    <div class="sheet-label">${linked?'在模型中查看':'未指定贴附位置'}</div>
    ${linked||`<p class="fine">J 仅供对照，不计入 91 处说明书标记。</p>`}
    <div class="proof-sources">${link(manual+'#page='+(sheet.layer===1?6:12),icon('book',14)+' P.'+(sheet.layer===1?10:23),'cite') }
      ${link(paper,'原纸实拍'+icon('link',13),'cite')}</div>
   </div>
 </div>
 <p class="fine">三张纸共 46 款、100 枚。贴完说明书指定的 91 枚，余 9 枚。图案与三维模型共用手绘轮廓。箔贴量展开裁线，其余宽度不计底膜。尺寸按原纸旁的刻度估算，未辨清的微字用短笔示意。</p>`
}
