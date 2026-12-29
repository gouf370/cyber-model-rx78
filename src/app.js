import {adhesive} from './geometry/stock.js';
import {proofIDs,sheets} from './geometry/proof.js';
import {cyclePrint} from './proof-panel.js';
import {findMark,prepareMarkViews,openingMark} from './mark-view.js';
import {markTop,markList,markFilters,markControls,markFoot,markTitle,filteredMarks,markPairs,pairForMark,overviewFor} from './mark-panel.js';
import {build} from './kit.js';
import {buildStudy} from './geometry/study.js';
import {groupMap,groups,byKey,parts,manual,match} from './inventory.js';
import {defaults,apply,stage,shown,actions} from './rig.js';
import {stepFor,steps,weapons,shields,plans} from './steps.js';
import {flow} from './flow.js';
import {angles} from './view.js';
import {homeAngle,parseQuery,serialize,changeMotion,normalizeEquipment,resetObject,visitGroup,visitStep,visitFlow,visitMark,hideGroup,present,fitAngle,number} from './state.js';
import {partsTop,partsList,allRow,hiddenInfo,selection,titleBox,studyNav,miniGuide,toolbox} from './panels.js';
import {icon} from './icons.js';
import {asset,btn,ico,attr} from './shell.js';
import {dialog} from './dialogs.js';
import {createDisplay} from './display.js';

const $=id=>document.getElementById(id);
const all=(q,where=document)=>Array.from(where.querySelectorAll(q));
const show=(el,str)=>{el.hidden=!str;el.innerHTML=str||''};
const check=(el,flag)=>{el.classList.toggle('on',!!flag);el.setAttribute('aria-pressed',String(!!flag))};
const mobile=()=>window.innerWidth<=780;
const code=p=>(p.code||'POM')+' · '+p.name;
const fieldName=field=>field.split(':')[1];
function within(parent,node,header=false){
 if(!node)return;
 let r=node.getBoundingClientRect(),outer=parent.getBoundingClientRect();
 if(header||r.top<outer.top||r.bottom>outer.bottom)
   parent.scrollTop+=r.top-outer.top-6
}
function setSlider(el,val){
 const min=Number(el.min||0),max=Number(el.max||100);
 el.value=val;el.style.setProperty('--level',((val-min)/(max-min)*100)+'%');
}
function syncSlider(field,val){
 all('[data-range="'+field+'"]').forEach(el=>setSlider(el,val));
 all('[data-out="'+field+'"]').forEach(el=>el.textContent=val+(field==='light'?'°':'%'))
}
export function initApp({makeDisplay=createDisplay,model=null,study=null}={}){
 const kit=model||build().root,block=study||buildStudy();
 prepareMarkViews((key,mark)=>apply({...defaults(),view:key,mark,stand:false,effects:'hide'}));
 const s=parseQuery(location.search);
 apply(s);
 const ui=Object.fromEntries(['stage','studio','kit','hit','mark-spot','bottom','catalog','pane-top','pane-list','pane-middle','pane-bottom','selection','toolbox','legal','guidebar','modal','pick-desc','exploder','empty','toast','hover','header','workbench','aria'].map(id=>[id,$(id)]));
 ui.axes=$('axis');ui.canvas=ui.kit;
 const {stage:stageEl,catalog,modal}=ui;
 const list=ui['pane-list'],paneTop=ui['pane-top'],paneMid=ui['pane-middle'],bottom=ui['pane-bottom'];
 let lastTab='',lastView='',lastFull='',lastWidth=window.innerWidth,toastId,activeItem,focusTarget=null;
 let display;
 function toast(message){
    ui.toast.textContent=message;ui.toast.hidden=false;
    clearTimeout(toastId);toastId=setTimeout(()=>ui.toast.hidden=true,2400);
 }
 function hideToast(){ui.toast.hidden=true;ui.hover.hidden=true}
 function url(path=location.pathname){
    return path+serialize(s,display?.cam)
 }
 function commit(){
    try{
      const next=url();
      if(location.protocol!=='file:'&&next!==location.pathname+location.search)history.replaceState(null,'',next)
    }catch{}
 }
 function setSidebar(open){
    ui.workbench.classList.toggle('closed',!open);
    ui.workbench.classList.toggle('sidebar',open);
    catalog.setAttribute('aria-hidden',String(!open));
    catalog.inert=!open;
    if(open&&mobile())closeTool(false);
 }
 function closePhone(){if(mobile())setSidebar(false)}
 function fitInPane(){
    const small=mobile()||ui.workbench.classList.contains('closed');
    ui['pick-desc'].hidden=!s.part||!small;
    ui.guidebar.hidden=!!s.mark||s.tab==='parts'||!!s.part||!small;
 }
 function openDialog(name,copyText=''){
    if(!modal.open)focusTarget=document.activeElement;
    s.modal=name;
    modal.dataset.panel=name.split(':')[0];modal.innerHTML=dialog(s,display?.engine);
    if(!modal.open)modal.showModal();
    if(name==='prints')centerProof();
    if(name==='copy'){
       $('copy-url').value=copyText||shareURL();$('copy-url').focus();$('copy-url').select();
    }
 }
 function centerProof(){
    const window=$('proof-window');
    if(!window)return;
    const target=window.querySelector('.paper-cell.picked');
    if(target&&s.inkZoom>1&&target.getBoundingClientRect){
      const item=target.getBoundingClientRect(),area=window.getBoundingClientRect();
      window.scrollLeft=item.left-area.left+(item.width-window.clientWidth)*.5;
      window.scrollTop=item.top-area.top+(item.height-window.clientHeight)*.5;
      return
    }
    window.scrollLeft=(window.scrollWidth-window.clientWidth)*.5;
    window.scrollTop=(window.scrollHeight-window.clientHeight)*.5;
 }
 function openProof(id,zoom=1,mode=modal.open?s.proofMode:'ink'){
    if(!proofIDs.includes(id)||![1,2,4].includes(zoom))return;
    if(id!==s.proof)s.imprint='';
    s.proofMode=mode==='trim'&&!adhesive[id]?'ink':mode;
    s.proof=id;s.inkZoom=zoom;
    openDialog('prints');
    $('proof-window').focus({preventScroll:true});
    commit()
 }
 function closeDialog(returnFocus=true){
    if(modal.open)modal.close();
    s.modal='';if(returnFocus&&focusTarget?.isConnected)focusTarget.focus({preventScroll:true});focusTarget=null;
    commit()
 }
 function shareURL(){
   let current={...s};
   if(!['prints','recheck','refs','compare','ortho','guide','ledger','report'].includes(current.modal))current.modal='';
   return location.href.split(/[?#]/)[0]+serialize(current,display?.cam)
 }
 async function copyURL(){
   let text=shareURL();
   try{
     if(!navigator.clipboard)throw Error('clipboard unavailable');
     await navigator.clipboard.writeText(text);
     if(modal.open)closeDialog();
     toast('当前视图链接已复制')
   }catch{openDialog('copy',text)}
 }
 function renderTools(){
    let prev=ui.toolbox.querySelector('.tool-body')?.scrollTop||0;
    let changed=lastView!==s.tool;
    show(ui.toolbox,toolbox(s));
    if(!changed&&s.tool)ui.toolbox.querySelector('.tool-body').scrollTop=prev;
    lastView=s.tool;
    stageEl.classList.toggle('opened',!!s.tool);
    all('[data-action^="tool:"]').forEach(el=>check(el,fieldName(el.dataset.action)===s.tool))
 }
 function closeTool(reframe=true){
    if(!s.tool)return;
    s.tool='';renderTools();if(reframe)display.update(true)
 }
 function renderCatalog({scroll='',preserveInput=true}={}){
   const prev=list.scrollTop;
   let tabChanged=lastTab!==s.tab;
   let input=$('query');
   if(s.mark){
      if(!input||tabChanged||!preserveInput)paneTop.innerHTML=markTop(s);
      else if(input.value!==s.query)input.value=s.query;
      paneTop.classList.toggle('searching',!!s.query);
      paneMid.innerHTML=markFilters(s);list.innerHTML=markList(s);bottom.innerHTML=markFoot(s);
   }else if(s.tab==='parts'){
      if(!input||tabChanged||!preserveInput)paneTop.innerHTML=partsTop(s);
      else if(input.value!==s.query)input.value=s.query;
      paneTop.classList.toggle('searching',!!s.query);
      paneMid.innerHTML=allRow(s);list.innerHTML=partsList(s);bottom.innerHTML=hiddenInfo(s);
   }else{
      let study=studyNav(s);paneTop.innerHTML=study.top;paneMid.innerHTML='';list.innerHTML=study.body;bottom.innerHTML=study.bottom
   }
   catalog.dataset.view=s.tab;
   ui.selection.innerHTML=selection(s);
   if(s.part)ui['pick-desc'].innerHTML=selection(s);
   show(ui.guidebar,miniGuide(s));fitInPane();
   $('mobile-open').textContent={parts:'零件',steps:'步骤',flow:'流程',marks:'清单'}[s.tab];
   lastTab=s.tab;
   list.scrollTop=tabChanged||scroll==='top'?0:prev;
   if(s.tab==='parts'&&scroll==='part')within(list,list.querySelector('[data-part="'+s.part+'"]'));
   if(s.tab==='parts'&&scroll==='group')within(list,list.querySelector('[data-group="'+s.expanded+'"]'),true);
   if(s.mark&&(tabChanged||scroll==='step'||scroll==='mark'))within(list,list.querySelector('.mark-row[aria-pressed="true"]'));
   if(!s.mark&&s.tab!=='parts'&&(tabChanged||scroll==='step'))within(list,list.querySelector('.guide-item.current'),true)
 }
 function header(){
   all('#navigation [data-action]').forEach(el=>el.setAttribute('aria-current',fieldName(el.dataset.action)===s.tab?'page':'false'));
   $('model-title').innerHTML=s.mark?markTitle(s):titleBox(s);
   stageEl.classList.toggle('checking',!!s.mark);
   show($('mark-controls'),s.mark?markControls(s):'');
   all('.mode').forEach(el=>{
       const mode=fieldName(el.dataset.action);
       check(el,mode===s.mode);el.disabled=mode==='frame'&&(s.mark||s.only||s.study||!!(groupMap[s.view]&&!groupMap[s.view].parts.some(p=>p.inside)))
   });
   const disable=!!s.mark||s.only||s.study;
   $('explode').disabled=disable;ui.exploder.classList.toggle('muted',disable);syncSlider('explode',s.explode);
   stageEl.classList.toggle('guide-mode',s.tab!=='parts');
   stageEl.classList.toggle('has-selection',!!s.part);
   stageEl.classList.toggle('solo',!!s.only);
   const visible=s.study||parts.some(shown);
   show(ui.empty,visible?'':`<div>${icon('blind',28)}<p>当前范围内没有可见零件</p>${btn('restore-hidden','恢复显示','soft')}</div>`);
   const actual=document.fullscreenElement||document.documentElement.classList.contains('focus-screen');
   const label=actual?'退出全屏':'全屏查看';
   const f=document.querySelector('.full-button');
   f.innerHTML=icon(actual?'restore':'maximize',19);f.title=label;f.setAttribute('aria-label',label);
 }
 function draw({fit=true,pose=false,scroll='',renderList=true}={}){
    hideToast();contact(apply(s));header();
    if(renderList)renderCatalog({scroll});
    renderTools();
    display.update(fit,pose?s.angle:null);commit()
 }
 function group(key,keep=false,stay=false){
    if(!groupMap[key]&&key!=='full')return;
    visitGroup(s,key,keep);
    if(s.mode==='frame'&&key!=='full'&&!groupMap[key].parts.some(p=>p.inside))s.mode='solid';
    if(key!=='full'&&groupMap[key].parts.every(p=>s.hidden.has(p.key)))hideGroup(s,groupMap[key],true);
    if(!stay)closePhone();
    draw({pose:true,scroll:key==='full'?'top':'group'})
 }
 function showAtStep(n){
    visitStep(s,n);draw({pose:true,scroll:'step'})
 }
 function visit(n){
    if(s.tab==='steps')visitStep(s,n);else visitFlow(s,n);
    draw({pose:true,scroll:'step'})
 }
 function jump(n){
    if(n<1)return;
    const count=s.tab==='steps'?steps.length:flow.length;
    if(n>count){goHome();return}
    visit(n)
 }
 function showMark(key,retain=true,keepPane=false){
    const m=findMark(key);if(!m)return;
    visitMark(s,key,retain);
    if(!keepPane)closePhone();
    draw({pose:true,scroll:'mark'});ui.aria.textContent=m.id+' · '+m.name+' · '+m.location;
 }
 function nextMark(direction){
    const list=filteredMarks(s),i=list.findIndex(m=>m.key===s.mark);
    if(!list.length){toast('请先清除筛选');return}
    const target=i<0?(direction<0?list.length-1:0):(i+list.length+direction)%list.length;
    showMark(list[target].key)
 }
 function filterMarks(filter,clear=false){
    if(clear)s.query='';
    s.filter=filter;
    const list=filteredMarks(s);
    if(list.length&&!list.some(m=>m.key===s.mark))showMark(list[0].key,true,true);
    else{renderCatalog({scroll:'mark'});header();commit()}
 }
 function jumpTab(tab){
    if(tab===s.tab&&mobile()&&ui.workbench.classList.contains('closed')){
       setSidebar(true);fitInPane();return
    }
    setSidebar(true);
    if(tab==='marks'){
       const key=s.mark||byKey[s.part]?.markings?.[0]?.key||groupMap[s.view]?.parts.find(p=>p.markings?.length)?.markings[0].key||openingMark;
       return showMark(key,true,true);
    }
    if(tab==='parts')visitGroup(s,'full');
    if(tab==='steps')visitStep(s,s.step||1);
    if(tab==='flow')visitFlow(s,s.flow||1);
    draw({pose:true,scroll:tab==='parts'?'top':'step'})
 }
 function goHome(){
    resetObject(s,{grid:true});
    setSidebar(!mobile());
    draw({pose:true,scroll:'top'})
 }
 function reset(){
    if(s.mark){s.context=s.macro=false;visitMark(s,s.mark);s.light=0;s.metal=false}
    else if(s.flow)visitFlow(s,s.flow);
    else if(s.step)visitStep(s,s.step);
    else{
       const key=s.view;
       resetObject(s,{view:key,expanded:groupMap[key]?key:'',angle:groupMap[key]?.angle||homeAngle,grid:true})
    }
    draw({pose:true,scroll:s.tab==='parts'?'group':'step'});
    toast('已恢复当前视图')
 }
 function unselect(){
    const reframe=s.only||display.zoomed||mobile();
    s.part='';s.only=false;
    draw({fit:reframe})
 }
 function selectPart(key,fromViewport=false,forceGroup=false){
   const p=byKey[key];if(!p)return;
   const exOnly=s.only,hidden=!shown(p),query=s.query;
   const toGroup=forceGroup||(!fromViewport&&(hidden||s.view!==p.group&&!s.query&&s.view!=='full'||!!query));
   if(toGroup){
     visitGroup(s,p.group,true);s.query=forceGroup?'':query;
     if(!p.inside&&s.mode==='frame')s.mode='solid';
     if(p.effect&&s.effects==='hide')s.effects='auto';
     if(p.support){s.stand=true;s.motions={...s.motions,fold:0}}
   }
   s.only=false;s.part=key;s.hidden.delete(key);s.expanded=p.group;
   if(s.query&&!match(p,s.query))s.query='';
   closePhone();
   if(!mobile()&&ui.workbench.classList.contains('closed')&&s.tab==='parts'&&!fromViewport)setSidebar(true);
   draw({fit:toGroup||exOnly||mobile()&&!display.zoomed,pose:toGroup,scroll:'part'});
   ui.aria.textContent='已选中 '+code(p);
 }
 function onPart(id,double){
    hideToast();
    if(s.tool&&stageEl.clientWidth<775){closeTool();return}
    if(s.study){
       const tag=block.children[id-1000]?.name;
       if(groupMap[tag])toast(groupMap[tag].name+' · 比例草模');
       return;
    }
    if(s.mark){
       const carrier=parts[id-1];
       if(carrier&&shown(carrier))openDialog('part-info:'+carrier.key);
       else if(double)display.update(true);
       return
    }
    if(!id){if(s.part)unselect();else if(s.tool)closeTool();else if(double)display.update(true);return}
    const p=parts[id-1];if(!p||!shown(p))return;
    if(double&&s.part===p.key){display.center();return}
    if(s.only&&s.part===p.key)return;
    selectPart(p.key,true)
 }
 function onHover(id,x,y){
    let p=parts[id-1];
    if(!p||!shown(p)||s.study){ui.hover.hidden=true;return}
    ui.hover.textContent=code(p);ui.hover.hidden=false;
    const box=ui.hover;box.style.left=Math.max(8,Math.min(x+14,stageEl.clientWidth-box.offsetWidth-8))+'px';box.style.top=Math.max(6,y<46?y+15:y-box.offsetHeight-11)+'px'
 }
 function onReady(engine){
    $('startup').hidden=true;$('cover').hidden=true;
    document.documentElement.dataset.engine=engine;
    stageEl.classList.add('ready')
 }

 function contact(st,slider){
    if(!st.limit)return;
    const {pair,changed,moves}=st.limit;
    // Commit the pose that is on screen. An overrun should not leave an
    // invisible target that reappears later when a second slider moves.
    s.motions={...moves};
    if(slider){
      for(const k of new Set([...changed,slider])){
         syncSlider('motion:'+k,Math.round(st.values[k]||0))
      }
    }
    const k=changed.includes(slider)?slider:changed[0];
    const position=k&&plans[k]?plans[k][0]+' '+Math.round(st.values[k]||0)+'%':'装备限位';
    toast(position+' · '+pair.map(p=>p.code||'POM').join(' 靠近 '));
 }
 function changeRange(field,value,finished=false){
    const key=fieldName(field);
    if(field==='explode')s.explode=number(value);
    else if(field==='light')s.light=number(value,-85,85);
    else if(field.startsWith('motion:'))changeMotion(s,key,value);
    else return;
    syncSlider(field,value);
    if(key==='rail'||key==='leftShoulder'){
       syncSlider('motion:leftShoulder',Math.round(stage(s).values.leftShoulder||0))
    }
    if(key==='hatch'||key==='blockDoor'){
      for(const m of ['hatch','blockDoor'])syncSlider('motion:'+m,s.motions[m]||0)
    }
    if(key==='fold'){
       for(let k of ['canopy','missiles','blockDoor']){
          syncSlider('motion:'+k,s.motions[k]||0);
          all('[data-range="motion:'+k+'"]').forEach(e=>{
             e.disabled=k==='blockDoor'?s.motions.fold!==100:s.motions.fold>0;e.closest('.range-row')?.classList.toggle('dim',e.disabled)
          })
       }
    }
    const posed=apply(s);
    if(key)contact(posed,key);
    let fit=field==='explode'||field!=='light'&&!display.zoomed;
    if(finished){header();commit()}
    display.update(fit,null,!finished)
 }
 function toggleOnly(){
    if(!s.part)return;
    s.only=!s.only;s.hidden.delete(s.part);
    if(s.only){
       s.tool='';s.angle=groupMap[byKey[s.part].group].angle;
    }else s.angle=fitAngle(s);
    closePhone();draw({pose:true,scroll:'part'})
 }
 function groupVisibility(key){
   const g=groupMap[key];
   if(!g)return;
   if(!g.node.visible){
      hideGroup(s,g,true);group(key,true);return
   }
   const reveal=g.parts.every(p=>s.hidden.has(p.key));
   hideGroup(s,g,reveal);draw();
 }
 function showTool(key){
   closePhone();s.tool=s.tool===key?'':key;
   if(s.tool&&s.part&&mobile()){s.part='';s.only=false}
   draw()
 }
 function setMode(key){
   if(key==='frame'&&(s.study||s.mark))return;
   if(key==='frame'&&s.part&&!byKey[s.part].inside)s.part='';
   s.mode=key;draw()
 }
 function gearProp(key,value){
   // Keep a hand-set camera, including bookmarked views.
   const prev=fitAngle(s),standard=display.angle().every((a,i)=>Math.abs(a-prev[i])<.01);
   s[key]=value;
   normalizeEquipment(s);s.motions={};s.part='';s.only=false;s.gear=true;
   if(standard)s.angle=fitAngle(s);
   draw({pose:standard})
 }
 function demo(key){
   if(key==='light'||key==='surface'){
     s.compare=key;s.compareAngle=0;s.wipe=true;s.divider=50;
     openDialog('compare');commit();return
   }
   if(key==='marks')return showMark(openingMark,false);
   if(['recheck','refs','guide','ledger','ortho','compare','report'].includes(key)){openDialog(key);commit();return}
   if(key==='antenna'){selectPart('head-d15');if(!s.only)toggleOnly();return}
   if(key==='side'||key==='back'){display.look(angles[key==='back'?'rear':'side']);closePhone();return}
   if(key==='mechanism'||key==='finish'){showTool(key==='mechanism'?'motion':'finish');return}
   if(key==='mesh'){setMode(s.mode==='wire'?'solid':'wire');closePhone();return}
   if(key==='burst'||key==='assembled'){s.explode=key==='assembled'?0:s.explode?0:92;closePhone();draw();return}
   if(key==='blade'||key==='spear'||key==='core'){
      let view=key==='blade'?'sabers':key==='spear'?'javelin':'core';
      if(s.flow===8&&key!=='core'){
         s.view=view;s.angle=groupMap[view].angle;s.part='';s.only=false;s.effects='auto';s.mode='solid';s.explode=0;
      }else visitGroup(s,view);
      closePhone();draw({pose:true})
   }
 }
 function search(query){
   if(s.mark){
     s.query=query;
     renderCatalog({scroll:'top'});show($('mark-controls'),markControls(s));commit();return
   }
   if(s.tab!=='parts'){visitGroup(s,'full');setSidebar(true)}
   s.query=query;s.expanded='';
   renderCatalog({scroll:'top'});commit()
 }
 function focusSearch(){
    if(!s.mark&&s.tab!=='parts'){visitGroup(s,'full');draw({pose:true,scroll:'top'})}
    setSidebar(true);fitInPane();$('query').focus();$('query').select()
 }
 async function fullScreen(){
    let el=document.documentElement;
    try{
       if(document.fullscreenElement)await document.exitFullscreen();
       else if(el.classList.contains('focus-screen'))el.classList.remove('focus-screen');
       else if(el.requestFullscreen)await el.requestFullscreen();
       else el.classList.add('focus-screen')
    }catch{el.classList.toggle('focus-screen')}
    header();display.resize()
 }
 function act(action){
    if(!action)return;
    const [id,k]=action.split(':');
    const dialogs=['proof','proof-mode','proof-site','proof-pick','proof-stock','proof-tint','proof-step','proof-zoom','ink-pair','ink-scene','modal','part-info','step-list','source','compare-part','compare-angle','comparison','ortho','copy','close-modal'];
    if(modal.open&&!dialogs.includes(id))closeDialog(false);
    switch(id){
     case 'home':return goHome();
     case 'mark':{
        const keep=s.mark&&filteredMarks(s).some(m=>m.key===k);
        return showMark(k,!!keep);
     }
     case 'proof':return openProof(k);
     case 'proof-step':return openProof(cyclePrint(s.proof,k==='prev'?-1:1));
     case 'proof-zoom':return openProof(s.proof,+k);
     case 'proof-mode':if(['sheet','trim','ink'].includes(k))return openProof(s.proof,1,k);return;
     case 'proof-site':
       if(findMark(k)?.id!==s.proof)return;
       s.imprint=k;return openProof(s.proof,s.inkZoom,'trim');
     case 'proof-pick':return openProof(k,1,'ink');
     case 'proof-stock':{
       const paper=sheets.find(g=>g.layer===+k);
       if(paper)return openProof(paper.ids.includes(s.proof)?s.proof:paper.ids[0],1,'sheet');
       return
     }
     case 'proof-tint':s.paperTone=!s.paperTone;return openProof(s.proof,s.inkZoom,'sheet');
     case 'proof-mark':{
        if(!findMark(k))return;
        visitMark(s,k,false);s.macro=true;closePhone();
        draw({pose:true,scroll:'mark'});ui.hit.focus();return
     }
     case 'ink-filter':return filterMarks(k);
     case 'ink-clear':return filterMarks('all',true);
     case 'ink-step':return nextMark(k==='prev'?-1:1);
     case 'ink-toggle':{
        if(!s.mark||!['peel','macro','context'].includes(k))return;
        s[k]=!s[k];
        if(k==='context')s.macro=false;
        if(k==='macro')s.context=false;
        if(k==='peel')return draw({renderList:false,fit:false});
        s.angle=findMark(s.mark).readingAngle;
        return draw({pose:true,renderList:false})
     }
     case 'ink-scene':{
       const idx=overviewFor(+k);
       if(idx<0)return;
       s.fromPrint=+k;s.recheck=idx;openDialog('recheck');commit();return
     }
     case 'ink-pair':s.fromPrint=0;s.recheck=markPairs[+k]?+k:0;openDialog('recheck');commit();return;
     case 'tab':return jumpTab(k);
     case 'collapse':setSidebar(false);fitInPane();return;
     case 'expand':setSidebar(true);fitInPane();return;
     case 'clear':search('');$('query').focus();return;
     case 'search':{
       if(s.tab!=='parts')visitGroup(s,'full');
       setSidebar(true);search(k);draw({pose:true,scroll:'top'});return
     }
     case 'restore-hidden':s.hidden.clear();if(s.mode==='frame')s.mode='solid';s.effects='auto';s.stand=true;return draw();
     case 'full':return group('full',true);
     case 'group':return group(k,true);
     case 'expand-group':
       s.expanded=s.expanded===k?'':k;renderCatalog({scroll:s.expanded?'group':''});return;
     case 'eye-group':return groupVisibility(k);
     case 'spread':{
        let set=s.spread;
        if(!groupMap[k].node.visible){visitGroup(s,k,true);hideGroup(s,groupMap[k],true);s.expanded=k}
        if(set.has(k)){set.delete(k);if(s.explode&&s.view===k)s.explode=0}
        else{set.add(k);s.part='';s.only=false}
        closePhone();draw({scroll:'group'});return;
     }
     case 'part':return selectPart(k);
     case 'locate':return selectPart(k,false,true);
     case 'deselect':return unselect();
     case 'only':return toggleOnly();
     case 'hide':{
        if(s.hidden.has(k))s.hidden.delete(k);
        else{s.hidden.add(k);if(k===s.part){s.part='';s.only=false}}
        draw();return;
     }
     case 'detach':{
        const loose=s.detach.has(k);s.only=false;s.hidden.delete(k);
        if(loose)s.detach.delete(k);else s.detach.add(k);
        closePhone();draw();toast(loose?'已装回 '+code(byKey[k]):'已拆下 '+code(byKey[k]));return
     }
     case 'close-tool':return closeTool();
     case 'tool':return showTool(k);
     case 'toggle':{
        s[k]=!s[k];
        if((k==='stand'||k==='gear')&&s.part){s.part='';s.only=false}
        return draw({fit:k!=='grid'&&k!=='metal'})
     }
     case 'mode':return setMode(k);
     case 'weapon':case 'shield':case 'carry':return gearProp(id,k);
     case 'decals':s.decals=k;return draw({fit:false});
     case 'effects':s.effects=k;if(k==='hide'&&byKey[s.part]?.effect)s.part='';return draw();
     case 'neutral':s.motions={};return draw();
     case 'gear-ready':visitGroup(s,'full');s.mode='solid';s.tool='gear';s.gear=true;return draw({pose:true,scroll:'top'});
     case 'finish-default':s.light=0;s.metal=false;s.decals='guide';s.grid=true;s.effects=s.mark?'hide':'auto';s.peel=false;return draw();
     case 'angle':if(angles[k])display.look(angles[k]);return;
     case 'base-angle':display.look(fitAngle(s));return;
     case 'zoom':return display.zoom(k==='in'?1.22:1/1.22);
     case 'fit':return display.update(true);
     case 'fullscreen':return fullScreen();
     case 'visit':visit(+k);return;
     case 'step':setSidebar(true);showAtStep(+k);return;
     case 'previous':return jump((s.step||s.flow)-1);
     case 'next':return jump((s.step||s.flow)+1);
     case 'demo':return demo(k);
     case 'reset':return reset();
     case 'modal':{
       if(k==='prints'){s.imprint='';return openProof(findMark(s.mark)?.id||'H',1,'ink')}
       if(k==='recheck'){s.fromPrint=0;s.recheck=pairForMark(s.mark)}
       openDialog(k);commit();return
     }
     case 'source':case 'part-info':case 'step-list':return openDialog(action);
     case 'close-modal':return closeDialog();
     case 'comparison':{
       if(s.modal!=='recheck'&&s.modal!=='compare')return;
       s.wipe=k==='1';openDialog(s.modal);commit();
       const el=$('wipe-range')||modal.querySelector('[data-action="comparison:0"]');
       el?.focus({preventScroll:true});return
     }
     case 'compare-part':s.compare=k;s.compareAngle=0;openDialog('compare');commit();return;
     case 'compare-angle':s.compareAngle=+k;openDialog('compare');commit();return;
     case 'ortho':s.ortho=+k;openDialog('ortho');commit();return;
     case 'copy':return copyURL();
    }
 }
 document.addEventListener('click',event=>{
   const target=event.target.closest('[data-action]');
   if(target&&!target.disabled){act(target.dataset.action);return}
   if(event.target===modal){
      let r=modal.getBoundingClientRect();
      if(event.clientX<=r.left||event.clientX>=r.right||event.clientY<=r.top||event.clientY>=r.bottom)closeDialog()
   }
 });
 document.addEventListener('input',e=>{
   if(e.target.id==='wipe-range'){
     s.divider=Math.round(Math.max(0,Math.min(100,+e.target.value)));
     $('wipe-box').style.setProperty('--divider',s.divider+'%');
     e.target.setAttribute('aria-valuetext',s.divider+'% 位置');
   }else if(e.target.id==='query')search(e.target.value);
   else if(e.target.dataset.range)changeRange(e.target.dataset.range,+e.target.value,false)
 });
 document.addEventListener('change',e=>{
   if(e.target.id==='wipe-range')commit();
   else if(e.target.dataset.range)changeRange(e.target.dataset.range,+e.target.value,true)
 });
 // Touch and pen use native scrolling. Grab with a mouse after magnifying.
 let pan;
 modal.addEventListener('pointerdown',event=>{
    const el=event.target.closest('#proof-window');
    if(!el||s.inkZoom===1||event.pointerType!=='mouse'||event.button!==0)return;
    if(event.clientX-el.getBoundingClientRect().left>=el.clientWidth||event.clientY-el.getBoundingClientRect().top>=el.clientHeight)return;
    pan={el,x:event.clientX+el.scrollLeft,y:event.clientY+el.scrollTop,id:event.pointerId,drag:false};
    event.preventDefault()
 });
 modal.addEventListener('pointermove',event=>{
    if(pan?.id!==event.pointerId||!pan)return;
    if(!pan.drag){
      const dx=pan.x-event.clientX-pan.el.scrollLeft,dy=pan.y-event.clientY-pan.el.scrollTop;
      if(Math.hypot(dx,dy)<3)return;
      pan.el.setPointerCapture(event.pointerId);pan.drag=true
    }
    pan.el.scrollLeft=pan.x-event.clientX;pan.el.scrollTop=pan.y-event.clientY
 });
 modal.addEventListener('pointerleave',()=>{if(!pan?.drag)pan=null});
 for(let type of ['pointerup','pointercancel','lostpointercapture']){
    modal.addEventListener(type,event=>{if(pan?.id===event.pointerId)pan=null})
 }
 modal.addEventListener('cancel',e=>{e.preventDefault();closeDialog()});
 document.addEventListener('keydown',e=>{
    if(modal.open){
       if(s.modal==='prints'&&!e.ctrlKey&&!e.altKey&&!e.metaKey){
          if(e.key==='['||e.key===']'){e.preventDefault();openProof(cyclePrint(s.proof,e.key==='['?-1:1))}
          if(['=','+','-','0'].includes(e.key)){
             e.preventDefault();openProof(s.proof,e.key==='0'?1:Math.max(1,Math.min(4,s.inkZoom*(e.key==='-'?.5:2))))
          }
       }
       return
    }
    if(e.key==='Escape'){
       if(document.documentElement.classList.contains('focus-screen')){document.documentElement.classList.remove('focus-screen');header()}
       else if(document.activeElement===$('query')&&s.query){search('')}
       else if(s.tool)closeTool();
       else if(s.only)toggleOnly();
       else if(s.part)unselect();
       else if(mobile())setSidebar(false);
       else if(s.view!=='full')goHome();
       return
    }
    if(e.key==='Enter'&&e.target.id==='query'){
       if(e.isComposing)return;
       if(s.mark&&s.query.trim().normalize('NFKC').toUpperCase()==='J'){openProof('J');return}
       if(s.mark){let first=filteredMarks(s)[0];if(first){showMark(first.key);if(mobile())ui.hit.focus()}return}
       let first=parts.find(p=>match(p,s.query));if(first&&s.query.trim())selectPart(first.key);
       return
    }
    if(e.ctrlKey||e.altKey||e.metaKey||e.target.tagName==='INPUT')return;
    const k=e.key.toLowerCase();
    if(k==='/'){e.preventDefault();focusSearch()}
    else if(s.mark&&(k==='['||k===']')){e.preventDefault();nextMark(k==='['?-1:1)}
    else if(k==='f')display.update(true);
    else if(k==='r')reset();
    else if(k==='+'||k==='=')display.zoom(1.2);
    else if(k==='-')display.zoom(1/1.2);
    else if(e.target===ui.hit&&k.startsWith('arrow')){
       e.preventDefault();
       let [x,y]=display.angle();
       x+=k==='arrowleft'?-15:k==='arrowright'?15:0;
       y+=k==='arrowup'?10:k==='arrowdown'?-10:0;
       display.look([(x+540)%360-180,number(y,-89,89)])
    }
 });
 document.addEventListener('fullscreenchange',header);
 window.addEventListener('resize',()=>{
   if((lastWidth<=780)!==mobile()){
     setSidebar(!mobile());fitInPane()
   }
   lastWidth=window.innerWidth;
   display.resize()
 });
 window.addEventListener('popstate',()=>{
    Object.assign(s,parseQuery(location.search));
    draw({pose:true,scroll:'step'});
    if(s.modal)openDialog(s.modal);else if(modal.open)closeDialog()
 });
 ui.workbench.classList.remove('initial');
 setSidebar(!mobile());
 display=makeDisplay(kit,block,s,ui,{onReady,onPart,onCamera:commit,onHover});
 draw({pose:true,scroll:s.part?'part':s.expanded?'group':'step'});
 if(s.modal)openDialog(s.modal);
 return {s,ui,display,draw,act,changeRange,selectPart,onPart,search,shareURL}
}
