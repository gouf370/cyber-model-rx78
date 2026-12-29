import {parts,groups,groupMap,byKey,materialName,manual,match,url} from './inventory.js';
import {steps,stepFor,plans,motionMin,weapons,shields} from './steps.js';
import {flow} from './flow.js';
import {stage,actions} from './rig.js';
import {ref} from './evidence.js';
import {icon} from './icons.js';
import {ico,btn,link,attr,asset,slider,tools} from './shell.js';
import {hasEffect} from './state.js';
export const num=n=>String(n).padStart(2,'0');
const on=(k,v)=>k===v?'on':'';
const chevron=icon('next',16);
const sectionTop=(title,aside='')=>`<div class="pane-title"><h2>${title}</h2>${aside}${ico('collapse','collapse','收起侧栏','panel-collapse',18)}</div>`;
export function partsTop(s){
 return sectionTop('零件目录','<span class="count"><b>367</b> 件</span>')+
  `<div class="search">${icon('search',18)}<input id="query" type="text" autocomplete="off" spellcheck="false" aria-label="搜索零件名或板号" maxlength="64" value="${attr(s.query)}" placeholder="搜索零件名称或板号"/>${ico('clear','x','清空搜索','clear-search',15)}<kbd>/</kbd></div>`
}
export function hiddenInfo(s){
 const count=s.hidden.size;
 return count?`<div class="hidden-info">${icon('blind',15)}<span>已隐藏 ${count} 件</span>${btn('restore-hidden','全部显示')}</div>`:''
}
export function allRow(s){
 let query=s.query.trim();
 if(query){
   const matches=parts.filter(p=>match(p,query));
   return `<div class="results-label"><span>搜索结果</span><b>${matches.length} 件</b></div>`
 }
 const full=s.view==='full'&&!s.only;
 return `<div class="root-row ${full?'active':''}">
 ${btn('full',icon('all',20)+'<strong>整机总览</strong><span>19 组</span>','root-button')}
 ${ico('modal:ledger','tree','查看板件统计','root-info',18)}</div>`
}
function partRow(s,p){
 const hidden=s.hidden.has(p.key),loose=s.detach.has(p.key);
 let g=groupMap[p.group];
 return `<div class="part-row ${on(s.part,p.key)} ${hidden?'muted':''}" data-part="${p.key}">
 ${btn('part:'+p.key,`<span class="code">${p.code||'POM'}</span><span class="part-name">${p.name}</span>${loose?icon('explode',14):''}`,'part-select',g.name+' · '+(p.code||'无编号')+' '+p.name)}
 ${ico('hide:'+p.key,hidden?'blind':'eye',(hidden?'显示':'隐藏')+p.name,'part-eye '+(hidden?'hid':''),16)}
 </div>`
}
const searchRows=(s,list)=>list.map(p=>partRow(s,p)).join('');
const isOff=(s,g)=>g.parts.every(p=>s.hidden.has(p.key));
function groupRow(s,g){
 const cur=s.view===g.key&&!s.only,open=s.expanded===g.key,off=isOff(s,g);
 const any=(g.node?.visible??(!g.gear&&!g.extra||g.key==='shield'||g.key==='rifle'||g.key==='sabers'))&&!off;
 return `<div class="group ${open?'open':''} ${cur?'current':''}" data-group="${g.key}">
   <div class="group-row">
     ${btn('expand-group:'+g.key,icon(open?'down':'next',15),'tree-toggle',(open?'收起':'展开')+g.name+'零件列表')}
     ${btn('group:'+g.key,`<span class="thumb"><img src="${asset(g.key)}" alt="" draggable="false"></span><span class="group-title">${g.name}</span><span class="total">${g.parts.length}</span>`,'group-select','查看'+g.name+'，共'+g.parts.length+'件')}
     ${ico('eye-group:'+g.key,any?'eye':'blind',(any?'隐藏':'显示')+g.name,'eye-btn '+(any?'':'dim'),17)}
   </div>
   ${open?`<div class="children"><div class="group-controls">
     ${btn('group:'+g.key,icon('focus',14)+'特写',cur?'accent':'')}
     ${btn('spread:'+g.key,icon(s.spread.has(g.key)?'all':'explode',15)+(s.spread.has(g.key)?'合拢本组':'拆开本组'))}
     ${ico('source:'+g.key,'info','查看依据与装配位置','group-info',16)}
   </div>${searchRows(s,g.parts)}</div>`:''}
 </div>`
}
export function partsList(s){
 if(s.query.trim()){
   const html=groups.map(g=>{
      let hits=g.parts.filter(p=>match(p,s.query));
      if(!hits.length)return '';
      return `<div class="search-section">
      ${btn('group:'+g.key,`<img src="${asset(g.key)}" alt=""><span>${g.name}</span><span class="total">${hits.length}</span>${chevron}`,'result-group')}
      ${searchRows(s,hits)}</div>`
   }).join('');
   return html||`<div class="no-results">${icon('search',28)}<strong>未找到匹配零件</strong><p>试试板号 D15、PC1，或名称「面罩」。</p>${btn('clear','查看全部','soft')}</div>`;
 }
 return `<div class="tree-list">${groups.map(g=>groupRow(s,g)).join('')}</div>`
}
export function selection(s){
 let p=byKey[s.part];if(!p)return '';
 const g=groupMap[p.group],code=p.code||'POM',loose=s.detach.has(p.key),off=s.hidden.has(p.key);
 return `<section class="selected-panel">
  <div class="selected-name"><b class="code">${code}</b><h3>${p.name}</h3>${ico('deselect','x','取消选择','',17)}</div>
  <div class="meta">${btn('source:'+g.key,g.name,'source-btn')}<i>·</i>${materialName(p)}<i>·</i>${link(manual+'#page='+p.page,'P.'+p.print+' '+icon('book',14))}</div>
  <div class="part-options">
   ${btn('only',icon('focus',16)+(s.only?'返回':'单件'),s.only?'on':'',s.only?'退出单件特写':'只显示当前零件')}
   ${btn('detach:'+p.key,icon(loose?'all':'explode',16)+(loose?'装回':'拆下'),loose?'on':'')}
   ${btn('hide:'+p.key,icon(off?'eye':'blind',16)+(off?'显示':'隐藏'))}
   ${ico('part-info:'+p.key,'info','查看零件详情','',17)}
  </div>
 </section>`
}
export const titleBox=s=>{
 const info=stepFor(s.step),g=groupMap[s.view],p=byKey[s.part],part=!!(s.only&&p);
 const name=part?p.name:info?info.name:g?g.name:s.study?'比例草模':'';
 const spec=part?(p.code||'POM')+'  /  '+gTitle(p.group):info?'STEP '+num(info.num)+'  /  19':g?g.en+'  /  '+g.parts.length+' 件':s.study?'1/100  ·  180 mm（估算）':'';
 const main=`<span class="designation">RX-78-2</span><span class="zh-name">高达</span>`;
 return `<h1>${name?attr(name):main}</h1><div class="sub-title">${name?attr(spec):'<b>MG</b><span>1/100</span><i></i><span>Ver.2.0</span>'}</div>
 ${(part||g)&&s.tab==='parts'?btn(part?'only':'full',icon('all',14)+(part?'退出单件':'返回整机'),'return-all'):''}`
};
const gTitle=group=>groupMap[group].name;
export function rangeMotion(s,key,mini=false){
 const values=stage(s).values,[title,start,end]=plans[key];
 const off=key==='blockDoor'?values.fold!==100:(key==='canopy'||key==='missiles')&&!!values.fold;
 return slider('motion:'+key,title,Math.round(values[key]||0),{start,end,mini,off,min:motionMin(key)})
}
export function studyNav(s){
 const process=s.tab==='flow',total=process?flow.length:steps.length,n=process?s.flow:s.step,list=process?flow:steps;
 const data=list[n-1];
 return {
   top:sectionTop(process?'建模流程':'装配步骤',`<div class="step-number"><b>${num(n)}</b> / ${num(total)}</div>`)+`<div class="study-progress"><i style="width:${n/total*100}%"></i></div>`,
   body:`<div class="guide-list">${list.map((info,i)=>{
    let active=i+1===n;
    return `<div class="guide-item ${active?'current':''}" data-index="${i+1}">
      ${btn('visit:'+(i+1),`<span class="step-no">${num(i+1)}</span><strong>${info.name}</strong>${process?icon(info.icon,17):`<span class="page-label">P.${info.pages}</span>`}`,'guide-select')}
      ${active?`<div class="guide-body"><p>${info.text||info.note}</p>
       ${info.driver?rangeMotion(s,info.driver,true):''}
       ${process?`<div class="callouts">${info.panels.map(([act,name])=>btn('demo:'+act,name,'soft')).join('')}</div>
       <p class="insight">${info.hint}</p>
       <div class="source-links">${info.sources.map(key=>link(ref(key).url,icon('link',13)+ref(key).name)).join('')}</div>`:
       `<div class="instruction-links">${link(info.url,icon('book',15)+'说明书 P.'+info.pages)}${btn('step-list:'+n,icon('steps',15)+'零件表')}</div>
        ${n===19?btn('tool:gear',icon('gear',16)+'配置装备','soft'):''}`}
      </div>`:''}
     </div>`
   }).join('')}</div>`,
   bottom:`<div class="study-footer"><button data-action="previous" class="soft" ${n===1?'disabled':''}>上一步</button>${btn('next',n===total?'回到整机':'下一步','primary')}</div>`
 }
}
export function miniGuide(s){
 const process=s.tab==='flow',info=process?flow[s.flow-1]:stepFor(s.step);
 if(!info||s.part)return '';
 const n=process?s.flow:s.step,total=process?flow.length:steps.length;
 return `<div class="quick-guide">${ico('previous','prev','上一步','',16)}${btn('expand',`<b>${num(n)}/${num(total)}</b><span>${info.name}</span>`,'quick-label')}${ico('next','next',n===total?'回到整机':'下一步','',16)}</div>`
}

export function pickSet(act,current,items,extra=''){
 return `<div class="choice ${extra}">${Object.entries(items).map(([key,name])=>`<button type="button" class="${on(current,key)}" data-action="${act}:${key}" aria-pressed="${key===current}">${name}</button>`).join('')}</div>`
}
const toggle=(s,key,label)=>`<button class="switch-row" type="button" role="switch" aria-checked="${!!s[key]}" data-action="toggle:${key}"><span>${label}</span><i></i></button>`;
function gearBox(s){
 const st=stage(s);
 if(st.only||st.focus||st.list||s.study||s.mode==='frame')return `<p>切到整机实体视图，可更换武器、隐藏装备，或调整盾牌挂载位置。</p>${btn('gear-ready','在整机上配置','primary wide')}`;
 const hand=s.weapon==='rifle'||s.weapon==='bazooka';
 const guard=s.shield!=='none'&&s.weapon==='rifle';
 let hide=s.gear?'':'disabled';
 return `${toggle(s,'gear','显示整机装备')}
 <fieldset ${hide}><legend>手持武器</legend>${pickSet('weapon',s.weapon,weapons,'weapons two')}
 <h4>盾牌位置</h4>${pickSet('shield',s.shield,s.weapon==='dual'?{back:'背部',none:'卸下'}:shields)}
 ${s.weapon==='dual'?'<p class="tip">双持时左臂握剑，盾牌可以改挂背部。</p>':''}
 ${hand?`<h4>武器位置</h4>${pickSet('carry',s.carry,{hand:'右手',hip:'后腰',...(guard?{shield:'盾侧'}:{})})}`:''}
 <div class="hint-line">${icon('info',15)}<span>单独查看武器和展示附件，可从零件目录选择对应组。</span></div>
 </fieldset>`
}
function motionBox(s){
 const all=actions(s);
 if(s.study||!all.length)return `<p>${s.study?'比例草模仅用于观察尺寸和轮廓。':'当前对象没有单独设置可动轴。'}</p>${btn('demo:core','查看战机折叠','soft')}`;
 const {openCore:core,armShield,onShield,noArm}=stage(s);
 return `<div class="motion-header"><small>行程按结构估算</small>${btn('neutral','关节复位','inline')}</div>
 ${!noArm?'<p class="tip">持握或挂载装备时，关节在接触前停住。提示中的两个板号表示相邻部件。进入单独的手臂可查看完整行程。</p>':''}
 ${all.includes('headPitch')?'<p class="tip">转头时，抬头与低头的幅度会随领圈余量收窄。'+(s.view==='head'?'隐藏颈甲 G6，可以看到下巴背后的双杆摆出。':'')+'</p>':''}
 ${core?`${toggle(s,'stand','展示透明支架')}<p class="tip">开始折叠时，支架会收起，舱盖和发射舱自动闭合。折到核心块后，可沿滑轨拉开内舱盖。</p>`:all.includes('blockDoor')?'<p class="tip">合体时，上推滑盖会联动下拉机鼻，打开内舱盖会先掀起外盖。实物需分步操作。</p>':''}
 ${stage(s).hipCarry?'<p class="tip">后腰挂枪时后裙甲保持闭合。盾牌若装在背包上，转座会转到横置位让开枪身。</p>':''}
 ${all.includes('sideSkirt')&&s.view==='full'?'<p class="tip">抬起侧裙甲会带动两臂向外让位。持火箭筒的右臂保留扛肩姿势。</p>':''}
 ${armShield&&!onShield?'<p class="tip">推高臂盾时，左肩甲会先抬起，让开盾背挂钩。这是展示用的联动，实物需手动调整。</p>':''}
 ${onShield?'<p class="tip">步枪收在盾背时，挂扣转入左方孔，握把折回，转座随安装位置调整。取下步枪可单独调节瞄准镜和前握把。</p>':''}
 ${all.includes('rightRack')?'<p class="tip">收剑座时会先取下对应剑柄，回到外展位后装回。已握在手中的武器不受影响。</p>':''}
 <div class="motion-stack">${all.map(key=>rangeMotion(s,key)).join('')}</div>`
}
function finishBox(s){
 const printButtons=first=>`<div class="callouts print-buttons">${first}${btn('modal:prints','印花放大','soft')}${btn('modal:recheck','修订对照','soft')}</div>`;
 const layers=s.mark?`<h4>当前标记</h4>${printButtons(btn('ink-toggle:peel',s.peel?'贴回此处':'揭下此处','soft'))}`:
 `<h4>表面标记</h4>${pickSet('decals',s.decals,{plain:'素组',foil:'仅箔贴',sticker:'箔贴＋标记贴',transfer:'箔贴＋干转印',guide:'说明书全套',example:'含作例加贴'},'two ink-choices')}
 <p class="tip">说明书贴法共 91 处。作例另在盾面加贴白色 E.F.S.F.。无法辨清的微字按行分组示意。</p>
 ${printButtons(btn('tab:marks','逐处核对','soft'))}`;
 return `${layers}
 <div class="separator"></div>
 ${toggle(s,'metal','金属反射')}
 ${slider('light','主灯方位',s.light,{min:-85,max:85,unit:'°',start:'左侧',end:'右侧'})}
 <div class="callouts">${btn('demo:surface','材质前后','soft')}${btn('demo:light','转灯对照','soft')}</div>
 <div class="separator"></div>
 ${s.mark?'':hasEffect(s)?`<h4>特效件</h4>${pickSet('effects',s.effects,{auto:'安装',spread:'分离',hide:'隐藏'})}`:`<h4>透明件特写</h4><div class="callouts">${btn('demo:blade','粉红剑刃','soft')}${btn('demo:spear','透明标枪','soft')}</div>`}
 ${toggle(s,'grid','工作台网格')}
 <div class="bottom-space"></div>${btn('finish-default','恢复默认外观','soft wide')}`
}
function cameraBox(s){
 return `<h4>正交视角</h4>${pickSet('angle','',{front:'正面',rear:'背面',left:'左侧',right:'右侧',top:'俯视',bottom:'仰视'},'two')}
 <div class="callouts">${btn('fit',icon('fit',16)+'居中','soft')}${btn('base-angle','默认视角','soft')}</div>
 <div class="separator"></div>
 ${!s.step&&!groupMap[s.view]&&!s.only?toggle(s,'measure','高度参考线（估算）'):''}
 ${s.measure?'<p class="tip">参考线按整机站姿绘制。合拢外甲、切至正面可读出估算高度。</p>':''}
 <div class="callouts">${btn('modal:ortho','三视图对照','soft wide')}</div>
 <div class="separator"></div>
 ${btn('copy',icon('link',16)+'复制当前视图链接','soft wide')}`
}
export function toolbox(s){
 const meta=tools.find(t=>t[0]===s.tool);if(!meta)return '';
 const render={camera:cameraBox,gear:gearBox,motion:motionBox,finish:finishBox}[s.tool];
 return `<div class="tool-head">${icon(meta[1],19)}<h3>${meta[2]}设置</h3>${ico('close-tool','x','关闭面板','',18)}</div><div class="tool-body scroll">${render(s)}</div>`
}
