import {icon,mark} from './icons.js';
import {manual} from './inventory.js';
export const asset=(id,path='assets')=>globalThis.__kitFiles?.[path+'/'+id+'.png']||path+'/'+id+'.png';
export const attr=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
export const ico=(id,name,tip,extra='',size=20)=>`<button type="button" class="icon-btn ${extra}" data-action="${id}" aria-label="${tip}" title="${tip}">${icon(name,size)}</button>`;
export const link=(href,text,extra='')=>`<a class="${extra}" href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;
export const nav=[['parts','cube','三维拆解'],['steps','layers','装配步骤'],['flow','flow','建模流程'],['marks','finish','贴纸核对']];
export const modes=[['solid','cube','实体'],['frame','frame','内架'],['wire','wire','线框']];
export const tools=[['gear','gear','装备'],['motion','joint','关节'],['finish','finish','外观'],['camera','camera','视角']];
export const btn=(action,text,extra='',label='')=>`<button type="button" data-action="${action}" class="${extra}"${label?' aria-label="'+attr(label)+'" title="'+attr(label)+'"':''}>${text}</button>`;
export const pct=n=>String(Math.round(n))+'%';
export function slider(field,label,n,opts={}){
 const {start,end,min=0,max=100,off=false,unit='%',mini=false}=opts;
 const id=(mini?'inline-':'range-')+field.replace(/[^a-zA-Z0-9-]/g,'-');
 return `<div class="range-row ${off?'dim':''} ${mini?'mini':''}"><label for="${id}">${label}<output data-out="${field}">${n}${unit}</output></label>
 <input type="range" id="${id}" data-range="${field}" style="--level:${(n-min)/(max-min)*100}%" min="${min}" max="${max}" step="1" value="${n}" ${off?'disabled':''} aria-label="${label}"/>
 ${start?`<div class="range-stops"><span>${start}</span><span>${end}</span></div>`:''}</div>`
}
export function shell(){
 return `<header id="header">
  <div class="brand">${btn('home',mark+'<span class="wordmark">KIT<span>LAB</span></span>','brand-lock','回到整机总览')}<i></i><span class="brand-cn">模型拆解台</span></div>
  <nav id="navigation" aria-label="工作区">${nav.map(([key,svg,name])=>`<button data-action="tab:${key}" aria-label="${name}" aria-current="${key==='parts'?'page':'false'}">${icon(svg,19)}<span>${name}</span><span class="brief">${key==='marks'?'贴纸':name.slice(-2)}</span></button>`).join('')}</nav>
  <div class="help-area">${btn('modal:guide',icon('book',18)+'<span>说明书</span>','manual-btn','查看原版说明书')}<i></i>${ico('modal:help','help','操作指南', 'help',21)}</div>
 </header>
 <main id="workbench">
  <aside id="catalog" aria-label="模型工作区" class="catalog">
    <div class="handle"></div>
    <div id="pane-top"></div>
    <div id="pane-middle"></div>
    <div id="pane-list" class="scroll"></div>
    <div id="pane-bottom"></div>
    <div id="selection"></div>
  </aside>
  <div id="shade" data-action="collapse"></div>
  <section id="stage" aria-label="三维模型视窗">
    <canvas id="studio" aria-hidden="true"></canvas>
    <img class="cover" id="cover" src="${asset('cover')}" alt="RX-78-2 高达 Ver.2.0 三维模型"/>
    <canvas id="kit" aria-hidden="true"></canvas>
    <div id="hit" tabindex="0" role="application" aria-label="三维模型，拖动旋转、滚轮缩放，按 F 键居中"></div>
    <div id="mark-spot" aria-hidden="true" hidden><span></span></div>
    <div class="view-heading">
      ${ico('expand','collapse','打开零件目录','reopen')}
      <div id="model-title"></div>
    </div>
    <div id="display-controls">
      <div class="seg modes" aria-label="显示方式">${modes.map(([key,ic,n])=>btn('mode:'+key,icon(ic,17)+'<span>'+n+'</span>','mode','显示'+n)).join('')}</div>
      ${ico('fullscreen','maximize','全屏查看','full-button')}
    </div>
    <div id="axis" title="选择坐标轴切换视角"></div>
    <div class="dock" id="dock">
      <div class="tool-group">${tools.map(([key,ic,n])=>btn('tool:'+key,icon(ic,21)+'<span>'+n+'</span>','tool-btn',n+'设置')).join('')}</div>
      <div class="tool-group util">${ico('zoom:in','plus','放大','',21)}${ico('zoom:out','minus','缩小','',21)}${ico('fit','fit','模型居中（F）','',19)}</div>
    </div>
    <div id="toolbox" hidden></div>
    <div id="guidebar" hidden></div>
    <div id="pick-desc" hidden></div>
    <div id="empty" hidden></div>
    <div id="bottom">
      <div id="mark-controls" hidden></div>
      <div class="exploder" id="exploder">
       <label for="explode">${icon('explode',21)}<span>拆解程度</span></label>
       <input type="range" id="explode" aria-label="拆解程度" data-range="explode" min="0" max="100" step="1" value="0" style="--level:0%"/>
       <output for="explode" data-out="explode">0%</output>
       <i></i>${btn('reset',icon('reset',18)+'<span>复位</span>','reset','恢复当前视图的初始状态（R）')}
      </div>
      <div class="mobile-actions">
       ${btn('expand',icon('menu',18)+'<span id="mobile-open">零件</span>','open-list')}
       ${tools.map(([key,ic,n])=>btn('tool:'+key,icon(ic,18)+'<span>'+n+'</span>','mobile-tool',n+'设置')).join('')}
       ${ico('fit','fit','模型居中','',19)}
      </div>
    </div>
    <footer id="hints"><span>${icon('rotate',17)} 拖动旋转</span><span>${icon('mouse',16)} 滚轮缩放</span><span class="part-tip">${icon('pointer',15)} 点击选件</span><span class="mark-tip">${icon('pointer',15)} 点击标记所在的零件可查看详情</span></footer>
    <div id="legal"><span>说明书版权归万代所有，如有侵权请联系本站删除。</span><span>模型样例仅供参考，非精准 CAD 建模结果，不可直接用于 3D 打印。</span></div>
    <div id="hover" hidden></div>
    <div id="toast" role="status" aria-live="polite" hidden></div>
    <div id="startup" role="status">正在载入三维模型…</div>
  </section>
 </main>
 <dialog id="modal" aria-labelledby="dialog-heading"></dialog>
 <div id="aria" class="sr" aria-live="polite"></div>`
}
