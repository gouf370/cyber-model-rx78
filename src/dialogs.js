import {imageComparison} from './comparison.js';
import {proofDialog} from './proof-panel.js';
import {recheck} from './mark-panel.js';
import {kindNames} from './geometry/artwork.js';
import {attr,btn,ico,link,asset} from './shell.js';
import {icon} from './icons.js';
import {sources,ref,evidenceFor} from './evidence.js';
import {parts,groups,byKey,groupMap,url,manual,materialName} from './inventory.js';
import {stepFor,steps,plans} from './steps.js';
import {ledger,comparisons} from './flow.js';
import {pickSet,num} from './panels.js';
const cite=(id,label=ref(id).name)=>link(ref(id).url,icon('link',14)+label,'cite');
const list=items=>`<dl class="definition">${items.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const paragraph=(title,body)=>`<h4>${title}</h4><p>${body}</p>`;
const docs=()=>`<div class="source-table">${sources.map(({name,note,url})=>`<div>${link(url,icon('link',16)+name)}<p>${note}</p></div>`).join('')}</div>`;
function guide(){
 const pages=[[1,'封面与套件名','封面'],[3,'板件表及材料','P.4–5'],[4,'核心战机','P.6–7'],[5,'胸部和背包','P.8–9'],[6,'头部及手臂','P.10–11'],[7,'涂装资料','P.12–13'],[8,'上半身、脚与右腿','P.14–15'],[9,'左腿与腰部','P.16–17'],[10,'合体与步枪','P.18–19'],[11,'武器及盾牌','P.20–21'],[12,'展示与贴纸位置','P.22–23']];
 return `<div class="manual-lead"><img src="${asset('head')}" alt=""><div><h3>MG 1/100 RX-78-2 ガンダム Ver.2.0</h3><span>BANDAI · 2008.07.26 · No. 557</span></div></div>
 <div class="callouts">${link(manual,icon('book',17)+'打开原版 PDF','primary')}
${link(url,'万代说明书库','soft')}</div>
 <p class="fine">下列页码按纸本标注。PDF 共 12 个文件页，多数为双页跨页。部分浏览器会从封面打开。</p>
 <div class="pdf-index">${pages.map(([page,name,print])=>link(manual+'#page='+page,`<b>${print}</b><span>${name}</span>`)).join('')}</div>
 <div class="callouts">${btn('modal:refs','查阅其他来源','soft')}${btn('modal:ledger','板件统计','soft')}</div>`
}
function runnerTable(){
 return `<p>以板件表和装配图的用量为准，左右重复件逐个计数。14 类板件共 364 件，另有塑料链与接环 3 件。</p>
 <div class="runner-grid">${ledger.map(([label,num,note])=>btn('search:'+label,`<strong>${label}</strong><span>${note}</span><b>${num}</b>`,'runner')).join('')}</div>
 <p class="fine">点击板件查看零件。未将贴纸、转印标记或外购支架计为塑料件。多处安装时复用原有剑柄。</p>
 ${link(manual+'#page=3',icon('book',15)+'核对板件表 P.4–5','cite')}`
}
function compare(s){
 const pick=comparisons.find(p=>p.key===s.compare)||comparisons[0];
 const angle=pick.views[s.compareAngle]?s.compareAngle:0;
 const lighting=pick.key==='light',own=['body','surface'].includes(pick.key);
 const labels=lighting?['左侧光 · −66°','右侧光 · +64°']:own?['上一版','本次修订']:['校正前','校正后'];
 return `<div class="compare-choices">${pickSet('compare-part',pick.key,{body:'整机',head:'头部',chest:'胸部',leg:'小腿',shin:'内架',foot:'脚掌',surface:'材质',light:'转灯'})}</div>
 ${imageComparison(s,['first','final'].map(k=>[asset(pick.key+'-'+k+'-'+pick.paths[angle],'compare')]),'paired '+pick.key,pick.title+' · '+pick.views[angle],labels)}
 <div class="angles">${pickSet('compare-angle',String(angle),pick.views,pick.views.length>4?'joint-view':'')}</div>
 ${paragraph(pick.title,pick.notes?.[angle]||pick.note)}
 <p class="fine">${lighting?'两张图都是本次修订。固定零件与视角，只改变主灯方位。实际塑料的反射和透色仍为估算。':own?'两版共用同一机位和画幅，保留各自的材质与光照。若只想观察本版的光源变化，可切换到“转灯”。':'校正前取自上一版。两图共用相机、比例、材质和灯光。比较腿脚时先对齐局部坐标，消去站姿外旋。'}</p>
 <div class="callouts">${btn('copy',icon('link',15)+'复制对比链接','soft')}${cite(pick.source,'查看同版参考实拍')}</div>`
}
function ortho(s){
 let angle=s.ortho||0;
 return `<div class="triple">${['block','frame','detail'].map((key,i)=>`<figure><img src="${asset(key+'-'+angle,'compare')}" alt="${['草模','内架','成品'][i]}"><figcaption>${['比例草模','内架','装甲合拢'][i]}</figcaption></figure>`).join('')}</div>
 ${pickSet('ortho',String(angle),{'0':'正面','90':'左侧','180':'背面','24':'斜前'})}
 <p>相机采用正交投影，原图为 432 × 800 像素，统一使用每毫米 4 像素的比例。对齐足底与中心轴，外部装备均已卸下。</p>
 <p class="fine">按机设换算到头顶约 180 mm。画面可用于比较轮廓，无法证明实物精度。</p>
 <div class="callouts">${btn('copy',icon('link',15)+'复制视图链接','soft')}${link(manual+'#page=12',icon('book',15)+'对照贴纸位置图 P.23','cite')}</div>`
}
function report(s,engine){
 const groupsOfMeshes=parts.flatMap(p=>p.node.children);
 const batches=groupsOfMeshes.length.toLocaleString('en-US');
 const triangles=groupsOfMeshes.reduce((n,m)=>n+m.geometry.attributes.position.count/3,0).toLocaleString('en-US');
 return `<p>模型用于理解分件、形状和装配次序。部分尺寸参考实拍网格及直尺估算，注塑壁厚和真实关节限位仍缺少同版实测。</p>
 ${list([['目录','19 组 · 367 个实例'],['网格',batches+' 个渲染批次 · '+triangles+' 个三角面'],['渲染方式',engine==='software'?'软件光栅化':'WebGL 2'],['坐标基准','机体左侧为 +X，头顶为 +Y，面向 +Z。'],['比例','约 180 mm 至头顶，未计天线、剑柄和支架。']])}
 ${paragraph('查验范围','正面、侧面、背面与斜视角使用统一尺度复查主轮廓。对照页有 25 组局部修形、8 组整机与材质对比、8 组转灯观察。可以拖动分界线或并排比较。检查多个行程位置、回零、装备互斥和重复板号。')}
 ${paragraph('尚未核实','卡扣、孔深、联动杆和透明件光学为近似。局部接缝、驾驶舱内与关节极限位置仍可能重叠。部分左右细件按图推断，人偶的衣褶和面部有简化。')}
 ${paragraph('贴纸与印花','按 P.10 和 P.23 核对 3 处箔贴、71 处标记贴、17 处干转印。左右以机体自身为准。这 91 处附着在 58 个塑件上。作例模式另为盾面 A17 加上白色 E.F.S.F.。每处都能单独揭下。“印花放大”收录 3 张原纸的 46 款图案，共 100 枚，含手册未指定位置的 J。71 枚标记贴中有 24 枚采用估计的原裁边，47 枚按安装面修边。无法读清的极小字以字块示意。')}
 <div class="callouts">${btn('modal:prints',icon('zoomIn',16)+'印花放大','soft')}${btn('modal:recheck',icon('compare',16)+'修订对照','soft')}</div>
 ${paragraph('阅读爆炸图','整机先分离组件，再拉开各组内的零件。分解距离为便于辨认做过偏移，不代表实际拆卸路径。')}
 <div class="callouts">${btn('modal:ortho','三视图对照','soft')}${btn('modal:compare','修形与材质','soft')}${btn('modal:refs','参考来源','soft')}</div>`
}
function help(){
 return `<p>从目录打开特写，或直接点选模型。滚动到武器分组可以查看未装配的附件。</p>
 ${list([['旋转与平移','左键拖动旋转，右键或按住 Shift 拖动平移。'],['放大局部','滚轮围绕指针缩放，双击零件将其置于画面中央。'],['触摸操作','单指拖动旋转，双指捏合缩放或一起移动。轻点选件。'],['目录','点组名查看特写，点左侧折叠符号只展开清单。点眼睛隐藏或显示。'],['拆装','拖动拆解程度滑杆，或选中零件后单独拆下。'],['贴纸核对','输入板号、标记编号、文字或清单序号（如 #36）。按 [ 和 ] 切换标记。定位显示整组与贴放位置，特写放大图案，揭下可检查同一处的塑料表面。印花放大可查 46 款原纸图案，含未贴的 J。用 [ 和 ] 翻看，按 + 或 - 缩放，按 0 还原。修订对照可看每一处的同机位前后图。'],['快捷键','/ 搜索，F 居中，R 复位，Esc 关闭面板或取消选择。']])}
 <div class="callouts">${btn('modal:refs','参考来源','soft')}${btn('modal:report','模型说明','soft')}${btn('copy','复制视图链接','soft')}</div>`
}
function where(p){
 const info=evidenceFor(p.group);
 return `<div class="manual-lead"><img src="${asset(p.group)}" alt=""><div><h3>${p.code||'POM'} · ${p.name}</h3><span>${groupMap[p.group].name} · ${p.key}</span></div></div>
 ${list([['塑料',materialName(p)],['装配','步骤 '+p.step+(p.sub?' · 小节 '+p.sub:'')+' · 纸本 P.'+p.print+' · PDF 第 '+p.page+' 页'],['接合方式',p.joint],['活动关联',[...new Set(p.motion.map(m=>plans[m.key]?.[0]).filter(Boolean))].join('、')||'随组件移动'],['同号数量',p.code?parts.filter(o=>o.code===p.code).length+' 件':'板件表未单独编号']])}
 ${p.markings?.length?`<h4>表面标记 · ${p.markings.length} 处</h4><div class="part-marks">${p.markings.map(m=>btn('mark:'+m.key,`<b class="stamp layer-${m.layer}">${m.id}</b>${kindNames[m.layer]} · ${m.location}${icon('next',14)}`)).join('')}</div>`:''}
 <p>${info[2]}</p><div class="callouts">${link(manual+'#page='+p.page,icon('book',16)+'装配图','soft')}${btn('step:'+p.step,'进入这一步','soft')}${btn('copy',icon('link',15)+'复制链接','soft')}</div>
 ${cite(info[0])}`
}
function groupSource(key){
 let g=groupMap[key],info=evidenceFor(key),page=g.parts[0].page;
 return `<div class="manual-lead"><img src="${asset(key)}" alt=""><div><h3>${g.name} · ${g.parts.length} 件</h3><span>${info[1]}</span></div></div>
 <p>${info[2]}</p><div class="callouts">${link(manual+'#page='+page,icon('book',16)+'装配图','soft')}${btn('group:'+key,'查看特写','soft')}</div>
 ${cite(info[0],'实拍依据 · '+ref(info[0]).name)}`
}
function stepList(n){
 let list=parts.filter(p=>p.step===n);
 let known=n===11?'本步将已组装的双腿接入腰部。':n===12?'将已装好的核心块和上下机体合为一体。':'';
 return `<p>${known||'本步首次装入 '+list.length+' 个实例。已在前面组好的部件按组复用。'}</p>
 <div class="step-table">${list.map(p=>btn('locate:'+p.key,`<span class="code">${p.code||'POM'}</span><span>${p.name}</span><small>${groupMap[p.group].name}</small>`)).join('')}</div>
 <div class="callouts">${stepFor(n).groups?.map(k=>btn('group:'+k,groupMap[k].name,'soft')).join('')||''}</div>
 ${link(stepFor(n).url,icon('book',16)+'查看原装配页','cite')}`
}
export function dialog(s,engine){
 const [type,key]=s.modal.split(':');
 const views={
  prints:['印花放大',()=>proofDialog(s)],
  recheck:['贴纸与细节修订',()=>recheck(s)],
  guide:['万代原版说明书',guide],
  ledger:['板件统计',runnerTable],
  refs:['资料来源与用途',docs],
  compare:['修形与材质对照',()=>compare(s)],
  ortho:['等比例视图对照',()=>ortho(s)],
  report:['建模范围与复核',()=>report(s,engine)],
  help:['操作指南',help],
  'part-info':['零件详情',()=>where(byKey[key])],
  'source':['分件依据',()=>groupSource(key)],
  'step-list':['步骤 '+num(key)+' · '+stepFor(+key)?.name,()=>stepList(+key)],
  'copy':['当前视图链接',()=>`<p>复制下方链接，可重新打开当前角度、零件和装配状态。</p><input class="copy-field" type="text" readonly id="copy-url">`]
 };
 const entry=views[type]||views.help;
 return `<div class="dialog-head"><h3 id="dialog-heading">${entry[0]}</h3>${ico('close-modal','x','关闭窗口','',20)}</div><div class="dialog-content scroll ${type}">${entry[1]()}</div>`
}
