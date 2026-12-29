import {imageComparison} from './comparison.js';
import earlier from '../docs/revision2/markings/spots.json' with {type:'json'};
import revised from '../docs/markings/spots.json' with {type:'json'};
import {sceneForPrint} from './related.js';
import {printNotes} from './proof-panel.js';
import {placements,checklist} from './geometry/marks.js';
import {kindNames} from './geometry/artwork.js';
import {findMark} from './mark-view.js';
import {byKey,groupMap,manual} from './inventory.js';
import {icon} from './icons.js';
import {ico,btn,link,attr,asset} from './shell.js';

const title=m=>groupMap[m.group].name;
const code=m=>byKey[m.part].code;
const compact=str=>str.normalize('NFKC').toUpperCase().replace(/[.\-_\s・]/g,'');
const ordinal=n=>String(n).padStart(2,'0');
const exampleURL='https://ameblo.jp/bunny-says/entry-12653402119.html';
const refPage=m=>m.layer===1?[6,10]:[12,23];
// Include descriptive keywords in search without adding inferred lettering to a label.
const keywords={こ:'TO JETTISON CANOPIES RESCUE',な:'GROUND 接地'};
export function filteredMarks(s){
 const terms=s.query.trim().normalize('NFKC').split(/\s+/).map(compact).filter(Boolean);
 return placements.filter((m,i)=>{
   if(s.filter!=='all'&&m.layer!==Number(s.filter))return false;
   return terms.every(t=>{
     if(/^#\d{1,2}$/.test(t))return Number(t.slice(1))===i+1;
     if(/^[A-Z]$/.test(t))return t===m.id;
     if(t!=='X4'&&/^[A-Z]\d+$/.test(t))return code(m)===t.replace(/^([A-Z])0+/,'$1');
     return [m.id,code(m),keywords[m.id]||'',m.location,byKey[m.part].name,m.name,title(m),kindNames[m.layer],m.group].some(v=>compact(v).includes(t))
   })
 })
}
export function markTop(s){
 return `<div class="pane-title"><h2>贴纸核对</h2><span class="count"><b>${placements.length}</b> 处</span>${ico('collapse','collapse','收起侧栏','panel-collapse',18)}</div>
 <div class="search">${icon('search',18)}<input id="query" type="text" autocomplete="off" spellcheck="false" aria-label="搜索标记编号、清单序号、零件或文字" maxlength="64" value="${attr(s.query)}" placeholder="搜 H、し、F13 或 #36"/>${ico('clear','x','清空搜索','clear-search',15)}<kbd>/</kbd></div>`
}
export function markFilters(s){
 return `<div class="mark-filters">${['全部','箔贴','标记贴','干转印','作例'].map((name,i)=>{
  let k=i?String(i):'all';
  return `<button data-action="ink-filter:${k}" aria-pressed="${s.filter===k}">${name}</button>`
 }).join('')}</div>`
}
export function markList(s){
 let last='',list=filteredMarks(s);
 if(!list.length)return `<div class="mark-nothing">${icon('search',24)}<p>${compact(s.query.trim())==='J'?'第 23 页没有给 J 指定贴放位置。':'这个范围内没有匹配的标记。'}</p>${compact(s.query.trim())==='J'?btn('proof:J','查看 J 的组合图案','primary'):''}${btn('ink-clear','查看全部','soft')}</div>`;
 let header=s.query||s.filter!=='all'?`<div class="mark-hits">找到 ${list.length} 处${btn('ink-clear','清除筛选')}</div>`:'';
 return header+'<div class="mark-list">'+list.map(m=>{
    const start=m.group!==last?`<h4>${m.example?'作例加贴 · ':''}${title(m)}</h4>`:'';
    last=m.group;
    return start+`<button class="mark-row" data-action="mark:${m.key}" aria-pressed="${m.key===s.mark}">
     <span class="stamp layer-${m.layer}" title="${kindNames[m.layer]} · #${ordinal(placements.indexOf(m)+1)}">${m.id}</span><span class="row-info"><strong>${m.name}</strong>
     <small><b>${code(m)}</b> · ${m.location}</small></span>${icon('next',15)}</button>`
 }).join('')+'</div>'
}
export function markFoot(s){
 const m=findMark(s.mark),[pdf,page]=refPage(m);
 return `<div class="mark-foot">
   <div>${btn('locate:'+m.part,icon('cube',15)+'查看 '+code(m))}${m.example?link(exampleURL,icon('book',15)+'实拍'):link(manual+'#page='+pdf,icon('book',15)+'P.'+page)}${ico('copy','link','复制这处标记的链接','',16)}</div>
   <section class="mark-actions">${btn('modal:prints',icon('zoomIn',16)+'印花放大','soft')}${btn('modal:recheck',icon('compare',16)+'修订对照','soft')}</section>
 </div>`
}
export function markTitle(s){
 const m=findMark(s.mark),[pdf,page]=refPage(m);
 return `<h1><b class="stamp layer-${m.layer}">${m.id}</b><span>${m.name}</span>${ico('modal:prints','zoomIn','放大查看 '+m.id+' 的印花轮廓','proof-launch',16)}</h1><div class="mark-meta"><span>${title(m)} · ${code(m)} · ${m.location}</span></div>
  <div class="mark-source">${m.example?link(exampleURL,icon('book',13)+' 实拍'):link(manual+'#page='+pdf,icon('book',13)+' P.'+page)}<i></i>${kindNames[m.layer]} · #${ordinal(placements.indexOf(m)+1)}${s.peel?'<b>已揭下</b>':''}</div>`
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
const assemblyViews=[
 ['left-armor','左肩正面','left-arm-f13-h','左肩的 B 加宽到面板宽度的约 88%。H 的锚徽位于 102 左侧，WHITE BASE 紧靠数字上沿。'],
 ['mark','左肩背面','left-arm-f13-i','从背后看，画面左侧是机体左肩。这里用 I，正面才是 B 与 H。两面文字分别朝外。'],
 ['right-armor','右肩正面','right-arm-f13-i','I 分成 RX-78-2 和 GUNDAM 两行，下方两行小字按疏密简化。同一枚图案也出现在左肩背面。'],
 ['face','头部箔贴','head-c4-ア','ア 沿着鼻梁弯折，左右金色小面改为五边形。イ 和 ウ 各自贴合前后摄影机的透明件。'],
 ['rifle','步枪侧面','rifle-k20-f','枪口朝左能读到 F 的 BEAM RIFLE 与右端框线。K20 的三条纵槽与开窗由塑件本身形成。'],
 ['reverse-gun','步枪另一侧','rifle-k20-a','从枪口朝右的一面看，K20 上是白色 E.F.S.F.。同一件上的两种干转印分别跟随各自的外表面。'],
 ['payload','下挂燃烧弹','napalm-g14-e','E 只在 G14 的这一面。锚徽在左，SUPER 位于 NAPALM X4 上方。'],
 ['bazooka','火箭筒','bazooka-d1-g','筒口朝左看 D1 上的 G。C 的白色锚徽位于 K19，D 的 X4 放在弹仓下缘。'],
 ['tube','火箭筒另一侧','bazooka-d1-b','筒口朝右的一面改为 B 的深色 E.F.S.F.。两侧弹仓开槽属于塑件。'],
 ['shield','盾牌背面','shield-d22-ち','D22 的 ひ 和 ふ 分居左右，ち 在观察窗下，て 位于滑轨一侧。背面的加强筋和滑窗按塑件处理。'],
 ['fighter','核心战机','core-a12-た','外翼顶面各有一处 NO STEP，白色发射舱盖用 く。折叠时各标记跟随所属外壳。'],
 ['rudder','垂直尾翼','core-a8-n','M、N 分居 A8 两面。锚徽和 E.F.S.F. 交换位置，两边的 WB 都正读。'],
 ['pack','背包底部','backpack-g10-の','G10 背面的铭牌与侧面的黄色 DANGER 分开。重新对齐铭牌边线，避开凸起件。'],
 ['foot','脚掌外侧','right-foot-a15-さ','前掌与脚跟用同向边标，脚尖为 つ。按图只在右前掌内侧保留黄色标记。'],
 ['helmet','头盔侧后','head-d19-え','后摄影机的窄红箔贴在 C5 上，灰色双行 え 贴在 D19 外侧。头盔的通风口保留内壁。'],
 ['cockpit','胸部与腹部','chest-b8-l','从机体左侧看，进气口外侧是 L，右侧是 K。两枚带有 DANGER 的折角逐面贴合到转角处。蓝色舱盖左侧还有上下箭头。'],
 ['upper-left','上臂外侧','left-arm-f10-そ','按右臂另标 せ 的说明，左臂贴 そ。圆点在 CAUTION 左侧，另一边的字仍正读。'],
 ['hand','手背与前臂','right-arm-g3-す','手背有白色三行 す。上方的 き 在前臂后侧，黑色方孔为独立的凹陷。'],
 ['calf','小腿后上缘','left-leg-e5-あ','背视图的左腿为 あ，右腿为 い。两枚上指箭头靠近机体中线，CAUTION 位于外侧。'],
 ['cuff','脚踝背面','left-foot-f2-い','背视图左脚踝用 い，右脚踝用 あ，箭头都朝外。上方两枚小腿贴的箭头朝内。两侧红色后跟都有黄色 DANGER 标记 う。'],
 ['rear','后腰挂孔','waist-e14-ね','后腰的 ね 改成两道相扣的折线和 CAUTION。红色腹甲上并列的 ぬ 与 な 分别为 E 形标和接地符号。'],
 ['right-rear','右肩背面','right-arm-f13-h','背视图右侧只有 H。白色肩甲背面的 102 紧靠锚徽，不加正面用的 E.F.S.F.。'],
 ['glass','眼框与面罩','head-c4-ア','眼框在鼻梁折角处连成一片。眼下的红色来自 A19，面罩上的两道开槽由 D17 形成。'],
 ['barrel','步枪枪口','rifle-k20-f','K1 枪口的四个开槽、枪管短槽及环纹都属于塑料件。K20 护罩侧面才有 F 和 A。'],
 ['magazine','弹仓下沿','bazooka-k8-d','白色 X4 和左侧三行短字落在第五条开槽下方。右侧没有重复的 X4。'],
 ['shell-open','下挂组件拆开','napalm-g14-e','两组 G12 先滑出再分开。G14 的阶梯接口与前盖咬合，E 转印紧贴筒壁。'],
 ['window','观察窗下方','shield-d22-ち','从盾背看，WINDOW 左边为上下双头箭头。两枚红色箭头朝向各自的挂钩。'],
 ['reverse','肩背总览','right-arm-f13-h','第 23 页的正视图和背视图都是画面左边为 I，右边为 H。对照机体本身，右肩背面是 102，左肩背面是 GUNDAM。'],
 ['shoulder-top','肩甲顶面','left-arm-f13-く','两侧 F13 各有一枚 く，三角朝肩甲外缘。两旁短槽属于塑料件，揭下 く 后保留。'],
 ['saber-print','收纳时的剑柄','sabers-d3-2-お','剑柄装入背包时，末端的 お 朝前，落在末端环槽与三道平行环槽之间。核对视角按收纳方向摆放，两支剑柄分别贴标。'],
 ['guard','盾面作例','shield-a17-a','A17 盾面的白色 E.F.S.F. 只见于作例。新版把它独立到作例层，默认的说明书贴法仍保留红色空白。'],
 ['seat','核心战机座舱','core-b1-こ','透明舱盖和外框沿同一轨道开合。侧面 こ 的黄箭头细节可在贴纸特写中查看。'],
 ['waist','前裙甲','waist-e15-し','E15 侧面有一枚灰色 CAUTION。A26 被按下时，H17 上的横槽会露出来。'],
 ['leg','右腿装甲','right-leg-f12-き','膝下 F12 正面的三角指向上方。脚踝外侧的 そ 在 CAUTION 左边留出带缺口的圆环。'],
 ['helmet-right','头盔右后方',checklist[3].key,'右侧 D20 后方只有两行灰色微字。下方的横槽是头盔上的凹槽，揭下贴纸后仍在。'],
 ['chest-high','前胸俯视',checklist[14].key,'两枚白色双行 か 靠近领口两侧。机体左边的进气口上缘还要贴 O，右侧的字样是 A.RAY。'],
 ['right-vent','右肩轴与进气口',checklist[11].key,'机体右侧是 K。折角的两端朝向胸前，三行小字在 DANGER 下方。肩轴后方另有白色的 は。'],
 ['bearing','左肩轴与进气口',checklist[16].key,'B7 上的两支白色箭头向内相对，中间留有窄缝。前方 B8 的折角是 L。'],
 ['hatch-side','舱门右侧',checklist[17].key,'B4 两侧壁各贴一枚白色上下箭头 と。舱盖升起时，CAUTION 与箭头会一起上移。'],
 ['pack-right','背包右侧',checklist[20].key,'右侧的 う 位于喷口上方，黄色 DANGER 下有一行更窄的小字。右侧剑座上贴 か。'],
 ['pack-left','背包左侧',checklist[21].key,'左侧剑座上的 か 保留两行白字。下方的黄色警告贴纸沿背包侧面倾斜。'],
 ['right-top','右肩甲顶面',checklist[28].key,'机体右肩上的 く 和左肩成对，向下的小三角朝外侧，左右两端各有缺口。'],
 ['upper-right','右臂肘部',checklist[30].key,'F10 外侧的圆点在 CAUTION 右侧，前缘是红色双行标记 お。下方 E1 上的箭头位于字组左侧。'],
 ['hand-left','左前臂与手背',checklist[41].key,'E2 背面的 き 朝上，两道折边之间有两组微字。手背 G4 上的 す 采用白色。'],
 ['thighs','大腿后方',checklist[43].key,'大腿背面各贴一枚灰色 CAUTION。左侧由 F8 承载，右侧由 F6 承载。'],
 ['leg-left','左腿装甲',checklist[54].key,'左侧大腿与胫甲外侧分别有一枚 せ。膝甲尖端下方的 き 朝上，左右两端留有缺口。'],
 ['calf-right','右小腿后方',checklist[49].key,'右侧小腿的 い 靠近腿肚上缘，近脚踝处 F9 上的红框 に 中空，框下有两行字组。'],
 ['arch','右前掌内侧',checklist[61].key,'黄色 E 形的 ぬ 靠近脚尖，接地符号 な 靠近后跟。说明书只在右前掌内侧标出这一组。'],
 ['heel','右踝后方',checklist[64].key,'右踝白甲 F2 改回右边带箭头的 あ，红色后跟 A16 上是黄色 DANGER。两处标记各自随塑件移动。'],
 ['foot-left','左脚外侧',checklist[68].key,'左前掌和后跟外侧使用左指的 け，脚尖另用 つ。白色踝甲前缘是红色的 お。'],
 ['rudder-other','垂尾另一面',checklist[75].key,'机鼻朝右时可见垂尾的 M。锚徽居左，E.F.S.F. 位于右侧，WB 在下方。'],
 ['saber-right','右侧剑柄',checklist[89].key,'机体右侧的剑柄也有一枚红色双行标记 お。圆周上的线条跟随剑柄末端弯曲。']
];
export const markPairs=assemblyViews.concat(checklist.map(({part,id,key},i)=>{
 const p=byKey[part],n=ordinal(i+1);
 const detail=part.endsWith('-foot-f2')?'第 23 页背视图中，左脚踝贴 い，右脚踝贴 あ。这一对的箭头靠近脚踝外侧。':'';
 return ['print-'+n,'#'+n+' '+p.code+' · '+id,key,detail+printNotes[id]];
}));
const firstPrint=assemblyViews.length;
export function pairForMark(key){
 const n=checklist.findIndex(m=>m.key===key);
 return n<0?0:firstPrint+n
}
export function overviewFor(number){
 const name=sceneForPrint[number-1];
 return assemblyViews.findIndex(row=>row[0]===name)
}
// The photograph-style frames contain the complete assembly. These four
// screen-space corners only appear on a jump from the corresponding detail.
function locator(slot,after){
 const coords=(after?revised:earlier)[slot];
 if(!coords)return '';
 const [w,h,l,t,r,b]=coords;
 const x=l-12,y=t-12,u=r+12,v=b+12;
 const d=`M${x+10} ${y}H${x}v10 M${u-10} ${y}H${u}v10 M${x+10} ${v}H${x}v-10 M${u-10} ${v}H${u}v-10`;
 return `<svg aria-hidden="true" class="pair-focus" viewBox="0 0 ${w} ${h}"><path d="${d}"/><path d="${d}"/></svg>`
}
export function recheck(s){
 const idx=markPairs[s.recheck]?s.recheck:0,[file,name,key,desc]=markPairs[idx];
 const macro=idx>=firstPrint;
 const origin=!macro&&overviewFor(s.fromPrint)===idx?s.fromPrint:0;
 const item=origin?checklist[origin-1].key:key,m=findMark(item);
 const index=macro?idx-firstPrint:idx,n=macro?checklist.length:firstPrint;
 const row=dir=>(macro?firstPrint:0)+(index+dir+n)%n;
 const menu=(label,offset,count)=>`<span class="pair-label">${label}<small>${count}</small></span><div class="pair-menu">${markPairs.slice(offset,offset+count).map(([,text],i)=>btn('ink-pair:'+(i+offset),text,i+offset===idx?'on':'')).join('')}</div>`;
 const sub=macro||origin?`<span class="pair-owner">${origin?'#'+ordinal(origin)+' · ':''}${title(m)} · ${m.location}</span>`:'';
 const toggle=macro?'ink-scene:'+(index+1):'ink-pair:'+pairForMark(item);
 const toggleText=macro?'查看装配部位':(origin?'返回 #'+ordinal(origin)+' 特写':'贴纸特写');
 const recipe=macro?'两版各以承载件为基准固定相机，隐去其他图案。':'两版使用固定机位。';
 const extra=m.example?'上一版没有这处加贴。新版显示作例模式。':'';
 return `<div class="pair-bar">
 <details class="pair-pick"><summary aria-label="选择对照部位或贴标编号"><strong>${name}</strong><span>${ordinal(index+1)} / ${n}</span>${icon('down',15)}</summary>
 <div class="pair-index">${menu('装配部位',0,firstPrint)}${menu('逐处贴标',firstPrint,checklist.length)}</div></details>
 <div class="pair-turn">${btn('ink-pair:'+row(-1),'上一组','soft')}${btn('ink-pair:'+row(1),'下一组','soft')}</div></div>
 ${imageComparison(s,['old-','new-'].map((prefix,i)=>[asset(prefix+file,'review'),locator(origin,i)]),'pair-images '+(macro?'ink-detail':''),name)}
 <p>${sub}${desc}</p>
 <div class="callouts">${btn('mark:'+item,icon('focus',16)+'在模型中查看','primary')}${btn('proof:'+m.id,icon('zoomIn',16)+'印花放大','soft')}${btn(toggle,toggleText,'soft')}${btn('copy',icon('link',15)+'复制对比链接','soft')}</div>
 <p class="fine">${origin?'橙色角标标出当前印花的位置。':''}${recipe}两图均以本版灯光和材质渲染。${extra}色值和尺寸由实拍估算。未辨清的微字按行分组示意。</p>
 <div class="callouts">${link(manual+'#page='+(m.layer===1?6:12),icon('book',14)+'万代说明书','cite')}${link('https://www.dalong.net/reviews/mg/m111/m111_p.htm',icon('link',14)+'同版细节实拍','cite')}${link(m.example?exampleURL:'https://schizophonic9.com/re9/mg_gundamver2.html',icon('link',14)+(m.example?'盾面作例':'贴纸表与素组'),'cite')}</div>`
}
