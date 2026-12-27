import {filteredMarks,markPairs} from '../src/mark-panel.js';
import {placements} from '../src/geometry/marks.js';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {parseHTML} from 'linkedom';
import {shell} from '../src/shell.js';
import {initApp} from '../src/app.js';
import {parts,groups,byKey,groupMap,match} from '../src/inventory.js';
import {weapons,shields,steps,plans} from '../src/steps.js';
import {stage,shown,apply,actions} from '../src/rig.js';
import {parseQuery,serialize,visitGroup,visitFlow,visitStep,empty} from '../src/state.js';
import {flow,ledger,comparisons} from '../src/flow.js';
import {fit,interact,projectPoint} from '../src/view.js';
import {createDisplay} from '../src/display.js';

const {window,document}=parseHTML('<html><body><div id="app">'+shell()+'</div></body></html>');
const base='https://example.invalid/';
Object.assign(globalThis,{document,window,location:new URL(base),history:{replaceState(a,b,s){globalThis.location=new URL(s,base)}}});
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));
const modal=$('#modal');modal.showModal=()=>modal.open=true;modal.close=()=>modal.open=false;
window.innerWidth=1280;window.innerHeight=840;
Object.assign(window.HTMLInputElement.prototype,{select(){}});
let root,study,sc=0,realView,real;
function fake(m,b,s,ui,hooks){
 root=m;study=b;
 let cam=fit(root,768,730,s.angle,.88,[12,60,55,130],null,false);
 hooks.onReady('test');
 return {cam,update(renew,pos){
    if(renew&&pos){cam.yaw=pos[0];cam.pitch=pos[1]}
    sc++;
 },look(pos){cam.yaw=pos[0];cam.pitch=pos[1];hooks.onCamera(cam)},center(){},zoom(v){cam.scale*=v},resize(){},engine:'test'}
}
const app=initApp({makeDisplay:fake}),{s,act,display,ui}=app;
const snapshot=()=>new URL(app.shareURL()).search;
function click(id,scope=document){
  const item=scope.querySelector('[data-action="'+id+'"]');
  assert(item,'button '+id);assert(!item.disabled,'enabled '+id);
  item.click()
}
function input(element,value,type='input'){
  assert(element,'input field');element.value=String(value);element.dispatchEvent(new window.Event(type,{bubbles:true}))
}
const q=v=>input($('#query'),v);
const slider=(field,value)=>{let bar=$('[data-range="'+field+'"]');input(bar,value);input(bar,value,'change')};
assert.equal($$('.group').length,19);assert.equal(s.tab,'parts');
assert.equal(s.explode,0);assert.equal(s.gear,true);
for(let [name,expected] of [['D15',1],['d 015',1],['PC-1',2],['SB1-1',2],['HM-1-1',9],['I10',4],['A99',0],['D3',2],['PC',8],['POM',3],['天线',1]]){
  q(name);assert.equal($$('.part-row').length,expected,'search '+name)
}
q('D15');click('part:head-d15');
assert(s.part==='head-d15'&&s.view==='head');assert.equal($('#selection .code').textContent,'D15');
click('only',$('#selection'));assert(s.only);assert.deepEqual(parts.filter(shown).map(p=>p.key),['head-d15']);
let pinned=snapshot();assert.deepEqual(parseQuery(pinned).part,s.part);assert(parseQuery(pinned).only);
click('only',$('#selection'));click('detach:head-d15',$('#selection'));assert(s.detach.has(s.part));
click('detach:head-d15',$('#selection'));assert(!s.detach.has(s.part));
click('hide:head-d15',$('#selection'));assert(!shown(byKey['head-d15']));
click('restore-hidden');assert(shown(byKey['head-d15']));
click('clear');assert.equal(s.query,'');assert.equal($$('.group').length,19);
click('home');
for(let [label,n] of ledger){
  click('modal:ledger');assert(modal.open);
  click('search:'+label);assert.equal($$('.part-row').length,n,label);click('clear');
}
for(let g of groups){
 const k=g.key;
 click('group:'+k);
 assert(s.view===k&&s.expanded===k);
 assert.equal($$('.children .part-row').length,g.parts.length);
 click('spread:'+k);assert(s.spread.has(k));
 click('spread:'+k);assert(!s.spread.has(k));
 for(let value of [0,50,100,0]){slider('explode',value);assert.equal(s.explode,value)}
 click('eye-group:'+k);assert(g.parts.every(p=>!shown(p)));click('eye-group:'+k);assert(g.parts.every(shown));
 click('part:'+g.parts[0].key);assert.equal(s.part,g.parts[0].key);
 click('part-info:'+s.part);assert(modal.open);click('close-modal');assert(!modal.open);
 click('deselect');assert(!s.part);
 click('full');assert.equal(s.view,'full')
}
click('home');click('mode:frame');assert(parts.filter(shown).every(p=>p.inside&&!groupMap[p.group].gear));
click('mode:wire');assert.equal(s.mode,'wire');click('mode:solid');
click('tool:gear');
for(let k of Object.keys(weapons)){
 click('weapon:'+k);assert.equal(s.weapon,k);
 if(k==='dual')assert(s.shield!=='arm');
}
click('weapon:rifle');click('shield:arm');click('carry:shield');assert(stage(s).onShield);
click('shield:none');assert.equal(s.carry,'hand');
click('weapon:bazooka');click('carry:hip');assert(stage(s).hipCarry);
click('toggle:gear');assert(!s.gear);click('toggle:gear');assert(s.gear);
click('close-tool');click('reset');assert.equal(s.weapon,'rifle');assert.equal(s.shield,'arm');
click('tool:finish');click('toggle:metal');assert(s.metal);slider('light',-45);assert.equal(s.light,-45);
for(let k of ['plain','foil','sticker','transfer','guide']){click('decals:'+k);assert.equal(s.decals,k)}
click('demo:blade');click('tool:finish');click('effects:hide');assert(!parts.some(p=>shown(p)&&p.effect));click('effects:spread');
assert.equal(parts.filter(p=>p.effect&&shown(p)).length,2);click('close-tool');
click('group:core');click('tool:motion');
slider('motion:canopy',100);slider('motion:fold',60);
assert.equal(s.motions.canopy,0);assert($('[data-range="motion:canopy"]').disabled);assert(!shown(byKey['core-c2']));
slider('motion:fold',0);assert(shown(byKey['core-c2']));
click('close-tool');click('tool:camera');click('angle:rear');assert.equal(display.cam.yaw,180);click('close-tool');
click('tab:steps');
for(let n=1;n<=steps.length;n++){
 click('visit:'+n);assert(s.step===n);
 const info=steps[n-1];
 assert($('.guide-item.current').textContent.includes(info.name));
 if(info.driver){slider('motion:'+info.driver,50);assert.equal(s.motions[info.driver],50)}
 click('step-list:'+n);assert(modal.open);click('close-modal');
 assert.equal(parseQuery(snapshot()).step,n);
}
click('next');assert.equal(s.view,'full');assert.equal(s.tab,'parts');click('tab:flow');
for(let n=1;n<=flow.length;n++){
 click('visit:'+n);assert(s.flow===n);
 const info=flow[n-1];assert($('.guide-item.current').textContent.includes(info.name));
 if(info.driver)slider('motion:'+info.driver,50);
 assert.equal(parseQuery(snapshot()).flow,n)
}
click('visit:6');click('demo:compare');
for(let choice of comparisons){
 click('compare-part:'+choice.key);
 for(let i=0;i<choice.views.length;i++){
   click('compare-angle:'+i);assert.equal($$('#modal img').length,2);
   for(let img of $$('#modal img'))assert(img.getAttribute('src').endsWith(choice.paths[i]+'.png'));
 }
}
click('close-modal');click('demo:ortho');
for(let yaw of [0,90,180,24]){
 click('ortho:'+yaw);assert.equal($$('#modal img').length,3);
 for(let img of $$('#modal img'))assert(img.getAttribute('src').endsWith('-'+yaw+'.png'))
}
click('close-modal');click('home');
for(let id of ['guide','refs','ledger','report','help']){act('modal:'+id);assert(modal.open&&modal.textContent.length>30,id);click('close-modal')}
click('tab:marks');
assert.equal(s.tab,'marks');assert.equal(s.mark,'left-arm-f13-h');
assert.equal($$('.mark-row').length,91);
const activeMark=()=>byKey[placements.find(m=>m.key===s.mark).part].node.children.filter(m=>m.userData.placement===s.mark);
for(const [filter,n] of [['1',3],['2',71],['3',17],['all',91]]){
  click('ink-filter:'+filter);
  assert.equal($$('.mark-row').length,n);assert($('.mark-row[aria-pressed="true"]'));
}
for(const [txt,n] of [['J',0],['#36',1],['＃０１',1],['#89 D',1],['#92',0],['#00',0],['Ｈ',2],['H F13',2],['左肩',5],['HYPER',1],['F13',7],['し',3],['102',2],['D1',2],['D22',4],['A15',4],['NO STEP',2],['F',1],['B',2],['',91]]){
 q(txt);assert.equal($$('.mark-row').length,n,'mark search '+txt)
}
for(const [i,m] of placements.entries()){
 const query='#'+String(i+1).padStart(2,'0');
 assert.deepEqual(filteredMarks({...s,query}).map(p=>p.key),[m.key]);
}
q('102');click('mark:left-arm-f13-h');click('ink-step:next');assert.equal(s.mark,'right-arm-f13-h');
click('ink-toggle:peel');assert(s.peel&&activeMark().length&&activeMark().every(m=>!m.visible));
assert(byKey['right-arm-f13'].node.children.filter(m=>m.userData.placement!==s.mark).every(m=>m.visible));
click('ink-toggle:macro');assert(s.macro);
let reopened=parseQuery(snapshot());assert(reopened.macro&&reopened.peel&&reopened.mark===s.mark&&reopened.query==='102');
click('ink-step:next');assert.equal(s.mark,'left-arm-f13-h');assert(s.macro&&!s.peel);
click('ink-step:prev');assert.equal(s.mark,'right-arm-f13-h');
click('reset');assert(!s.macro&&!s.peel&&s.mark==='right-arm-f13-h');
click('ink-clear');click('modal:recheck');
for(let i=0;i<markPairs.length;i++){
 click('ink-pair:'+i);assert.equal($$('#modal img').length,2);
 assert.equal(parseQuery(snapshot()).recheck,i);assert($('#modal').textContent.includes(markPairs[i][3]));
 for(let img of $$('#modal img'))assert(img.getAttribute('src').endsWith(markPairs[i][0]+'.png'));
}
// Browsers lacking clipboard permission still get the selected comparison.
const beforeCopy=app.shareURL();
click('copy',modal);
assert.equal($('#copy-url').value,beforeCopy);
const deepPair=parseQuery(new URL(beforeCopy).search);
assert.equal(deepPair.modal,'recheck');assert.equal(deepPair.recheck,markPairs.length-1);
click('close-modal',modal);click('modal:recheck');click('ink-pair:'+(markPairs.length-1));
click('mark:'+markPairs.at(-1)[2],modal);assert(!modal.open);assert.equal(s.mark,markPairs.at(-1)[2]);
for(const m of placements){
 const state=parseQuery('?mark='+encodeURIComponent(m.key));
 assert.equal(state.mark,m.key);assert.equal(state.view,m.group);assert.deepEqual(state.angle,m.readingAngle);
 assert.equal(parseQuery(serialize(state)).mark,m.key);assert.deepEqual(parseQuery(serialize(state)).angle,state.angle);
}
// A comparison can now end on any group, including the stowed D3.
assert.equal(s.mark,'sabers-d3-2-お');assert(shown(byKey['sabers-d3-2']));
app.onPart(byKey['right-arm-f13'].idx,false);assert(!modal.open);
click('mark:right-arm-f13-h');assert(shown(byKey['right-arm-f13']));
app.onPart(byKey['right-arm-f13'].idx,false);assert(modal.open);assert.equal($$('.part-marks button').length,3);
click('mark:right-arm-f13-i',modal);
click('locate:right-arm-f13');assert.equal(s.tab,'parts');assert.equal(s.part,'right-arm-f13');
click('tab:marks');assert.equal(s.mark,'right-arm-f13-i');click('home');
assert.deepEqual(parseQuery('?view=rear').angle,[180,0]);
let head=parseQuery('?view=head&angle=side&motion=50');
assert.equal(head.view,'head');assert.equal(head.motions.head,50);assert.deepEqual(head.angle,[90,0]);
assert.equal(parseQuery('?part=head-d15&only=1').only,true);
assert.equal(parseQuery('?decals=plain').decals,'plain');
assert.equal(parseQuery('?effects=spread').view,'sabers');
assert.equal(parseQuery('?engine=software').engine,'software');
assert.equal(parseQuery('?step=14').view,'full');
assert.equal(parseQuery('?view=__proto__&step=not-a-step&motion=%3Cfoo%3E&part=invalid&mode=bad').view,'full');
for(let [w,h] of [[390,844],[320,568],[740,395],[781,399],[1365,840]]){
 window.innerWidth=w;window.innerHeight=h;window.dispatchEvent(new window.Event('resize'));click('home');
 if(w<=780){
   assert(ui.workbench.classList.contains('closed'));
   click('expand');assert(!ui.workbench.classList.contains('closed'))
 }
 click('group:head');
 if(w<=780)assert(ui.workbench.classList.contains('closed'));
 app.onPart(byKey['head-d15'].idx,false);assert(s.part==='head-d15');
 app.onPart(0);assert(!s.part);
 click('tab:steps');assert(s.step===1);click('next');assert(s.step===2);
 click('tab:flow');assert(s.flow===1);click('next');assert(s.flow===2);
 click('tab:marks');assert.equal(s.tab,'marks');
 click('mark:rifle-k20-f');assert(s.mark==='rifle-k20-f');
 if(w<=780)assert(ui.workbench.classList.contains('closed'));
 click('ink-toggle:peel');assert(s.peel);click('ink-toggle:peel');
 click('ink-toggle:context');assert(s.context&&!s.macro);assert(parseQuery(snapshot()).context);
 click('ink-step:prev');assert.equal(s.mark,'rifle-k20-a');assert(s.context);
 click('ink-toggle:macro');assert(!s.context&&s.macro);click('reset');assert(!s.macro&&!s.context);
 click('home')
}
console.log('Simulated DOM events:',sc,'renders, 19 groups, 19 steps, 9 process stages, comparison selectors, equipment and visibility checks passed.');
