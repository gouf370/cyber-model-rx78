import {adhesive} from './geometry/stock.js';
import {oldPrintKey} from './geometry/marks.js';
import {proofIDs} from './geometry/proof.js';
import {pairForMark,markPairs,overviewFor} from './mark-panel.js';
import {findMark,openingMark} from './mark-view.js';
import {groupMap,parts,byKey} from './inventory.js';
import {stepFor,plans,motionMin,weapons,shields,stepView} from './steps.js';
import {defaults,actions,stage,decalLayers} from './rig.js';
import {flow,comparisons} from './flow.js';
import {angles} from './view.js';
import {clamp} from './geometry/tools.js';

export const homeAngle=[19,6];
export const number=(v,min=0,max=100)=>clamp(Number(v)||0,min,max);
export const empty=()=>({...defaults(),tab:'parts',mark:'',filter:'all',context:false,macro:false,peel:false,recheck:0,fromPrint:0,proof:'H',inkZoom:1,proofMode:'ink',imprint:'',paperTone:false,flow:0,study:false,query:'',expanded:'',angle:homeAngle,engine:'auto',grid:true,measure:false,modal:'',tool:'',compare:'head',compareAngle:0,ortho:0,wipe:false,divider:50});
export const present=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
export function resetObject(s,obj){
 const saved={engine:s.engine,grid:s.grid};
 Object.assign(s,empty(),saved,obj)
}
export function visitGroup(s,key,keep=false){
 const g=groupMap[key],decor={metal:s.metal,decals:s.decals,light:s.light,weapon:s.weapon,shield:s.shield,carry:s.carry,gear:s.gear,stand:s.stand};
 const rest=keep?{hidden:s.hidden,spread:s.spread,detach:s.detach,motions:s.motions,mode:s.mode,effects:s.effects}:{};
 resetObject(s,{...decor,...rest,view:g?key:'full',expanded:g?key:'',angle:g?.angle||kitAngle(s)})
}
export function visitMark(s,key=openingMark,retain=true){
 const m=findMark(key);
 if(!m)return;
 const keep=retain&&s.mark?{filter:s.filter,query:s.query,context:s.context,macro:s.macro}:{};
 resetObject(s,{...keep,tab:'marks',decals:m.example?'example':'guide',mark:m.key,view:m.group,stand:false,effects:'hide',angle:m.readingAngle||[0,0],metal:s.metal,light:s.light});
}
export function visitStep(s,n){
 const info=stepFor(n);if(!info)return;
 resetObject(s,{tab:'steps',step:n,view:stepView(n),angle:info.angle,decals:s.decals,metal:s.metal,light:s.light,weapon:s.weapon,shield:s.shield,carry:s.carry});
}
export function visitFlow(s,n){
 const info=flow[n-1];if(!info)return;
 resetObject(s,{tab:'flow',flow:n,study:!!info.study,measure:!!info.study,angle:info.angle,...info.preset});
}
export function normalizeEquipment(s){
 if(s.weapon==='dual'&&s.shield==='arm')s.shield='back';
 if(s.carry==='shield'&&(s.weapon!=='rifle'||s.shield==='none')||s.carry==='hip'&&!['rifle','bazooka'].includes(s.weapon))s.carry='hand';
}
const kitAngle=s=>s.gear&&s.mode!=='frame'&&s.carry==='hand'&&s.weapon==='bazooka'?[27,-3]:homeAngle;
export function fitAngle(s){
 return findMark(s.mark)?.readingAngle||groupMap[s.view]?.angle||stepFor(s.step)?.angle||flow[s.flow-1]?.angle||kitAngle(s);
}
const select=(k,values,fallback)=>values.includes(k)?k:fallback;
const lightValue=v=>number(v,-85,85);
function urlAngle(q,k){
 let a=q.get(k)||'';
 if(present(angles,a))return angles[a];
 if(/^-?[0-9.]+,-?[0-9.]+$/.test(a)){
   let [x,y]=a.split(',');return [number(x,-180,180),number(y,-89.9,89.9)]
 }
}
const renamedPrints=new Map(Array.from(oldPrintKey,([current,old])=>[old,current]));
export function parseQuery(string){
 const q=new URLSearchParams(string),s=empty();
 const key=q.get('view'),pk=q.get('part');
 if(q.has('flow')&&flow[+q.get('flow')-1])visitFlow(s,+q.get('flow'));
 else if(q.has('step')&&stepFor(+q.get('step')))visitStep(s,+q.get('step'));
 if(present(groupMap,key)){
    s.view=key;s.angle=groupMap[key].angle;
    if(!s.flow&&!s.step)s.expanded=key;
 }
 else if(key==='frame')s.mode='frame';
 else if(q.has('effects')&&!q.has('weapon')&&!q.has('step')&&!q.has('flow')&&!pk&&!q.has('view')&&q.get('effects')==='spread')visitGroup(s,'sabers');
 if(pk&&present(byKey,pk)){
    let p=byKey[pk];
    if(!key&&!s.step&&!s.flow)visitGroup(s,p.group);
    s.part=pk;s.only=q.get('only')==='1';
    if(s.only&&!key)s.angle=groupMap[p.group].angle;
 }
 for(let field of ['gear','metal','stand','grid','measure'])if(q.has(field))s[field]=!['0','false','off','hide'].includes(q.get(field));
 s.mode=select(q.get('mode'),['frame','wire','solid'],s.mode);
 s.weapon=select(q.get('weapon'),Object.keys(weapons),s.weapon);
 s.shield=select(q.get('shield'),Object.keys(shields),s.shield);
 s.carry=select(q.get('carry'),['hand','hip','shield'],s.carry);
 normalizeEquipment(s);
 s.decals=select(q.get('decals'),Object.keys(decalLayers),s.decals);
 s.effects=select(q.get('effects'),['auto','hide','spread'],s.effects);
 s.engine=q.get('engine')==='software'?'software':'auto';
 s.light=lightValue(q.get('light'));
 if(q.has('explode'))s.explode=number(q.get('explode'));
 s.angle=urlAngle(q,'angle')||urlAngle(q,'view')||(s.view==='full'&&!s.flow&&!s.step&&!s.part?kitAngle(s):s.angle);
 const driver=q.get('driver')||stepFor(s.step)?.driver||flow[s.flow-1]?.driver||actions(s)[0];
 if(q.has('motion')&&present(plans,driver))s.motions[driver]=number(q.get('motion'),motionMin(driver));
 for(const k of Object.keys(plans))if(q.has(k))s.motions[k]=number(q.get(k),motionMin(k));
 for(let field of ['detach','hidden','spread'])for(let k of (q.get(field)||'').split(',')){
   if(present(field==='spread'?groupMap:byKey,k))s[field].add(k);
 }
 if(s.part&&s.only)s.hidden.delete(s.part);
 if(q.has('search')){s.query=q.get('search').slice(0,64)}
 const mark=renamedPrints.get(q.get('mark'))||q.get('mark');
 if(findMark(mark)){
   const query=s.query;visitMark(s,mark);
   s.macro=q.get('macro')==='1';s.context=!s.macro&&q.get('context')==='1';s.peel=q.get('peel')==='1';
   s.angle=urlAngle(q,'angle')||s.angle;s.query=query;
   s.mode=q.get('mode')==='wire'?'wire':'solid';
   s.filter=select(q.get('filter'),['all','1','2','3','4'],'all');
 }
 s.tool=select(q.get('tool'),['gear','motion','finish','camera'],'');
 if(s.mark&&!['camera','finish'].includes(s.tool))s.tool='';
 s.recheck=q.has('pair')?Math.round(number(q.get('pair'),0,markPairs.length-1)):pairForMark(s.mark);
 s.modal=select(q.get('panel'),['prints','recheck','help','refs','ledger','compare','ortho','report','guide'],'');
 if(s.modal==='compare'||s.modal==='recheck'){
   s.wipe=q.has('split');
   if(s.wipe)s.divider=Math.round(number(q.get('split')));
 }
 if(s.modal==='compare'){
   const set=comparisons.find(c=>c.key===q.get('zone'))||comparisons[0];
   s.compare=set.key;
   s.compareAngle=Math.round(number(q.get('shot'),0,set.paths.length-1));
 }
 if(s.modal==='ortho')s.ortho=select(+q.get('ortho'),[0,90,180,24],0);
 if(s.modal==='recheck'){
   const origin=Number(q.get('item'));
   if(Number.isInteger(origin)&&overviewFor(origin)===s.recheck)s.fromPrint=origin;
 }
 if(s.modal==='prints'){
   s.proof=select(q.get('print'),proofIDs,findMark(s.mark)?.id||'H');
   s.inkZoom=select(+q.get('inkZoom'),[1,2,4],1);
   s.proofMode=select(q.get('layout'),adhesive[s.proof]?['ink','trim','sheet']:['ink','sheet'],'ink');
   const m=findMark(q.get('imprint'));
   if(m?.id===s.proof&&m.film)s.imprint=m.key;
   s.paperTone=q.get('tint')==='paper';
 }
 return s;
}
export function serialize(s,cam=null){
 let p=new URLSearchParams(),d=empty();
 if(s.mark){
   p.set('mark',s.mark);visitMark(d,s.mark);
   if(s.macro)p.set('macro','1');
   if(s.context)p.set('context','1');
   if(s.peel)p.set('peel','1');
   if(s.filter!=='all')p.set('filter',s.filter);
 }
 if(s.flow){p.set('flow',s.flow);visitFlow(d,s.flow)}
 if(s.step){p.set('step',s.step);visitStep(d,s.step)}
 if(s.view!==d.view||s.part&&s.view==='full')p.set('view',s.view);
 if(s.part)p.set('part',s.part);
 if(s.only&&s.part)p.set('only','1');
 for(let field of ['gear','metal','stand','grid','measure','decals','weapon','carry','shield','effects','explode','mode','light','engine']){
    if(s[field]!==d[field])p.set(field,typeof s[field]==='boolean'?+s[field]:s[field]);
 }
 const [yaw,pitch]=cam?[cam.yaw,cam.pitch]:s.angle;
 let a=[yaw,pitch].map(n=>Math.round(n*10)/10).join(',');
 const base=s.mark?d.angle:groupMap[s.view]?.angle||d.angle;
 if(a!==base.join(','))p.set('angle',Object.keys(angles).find(k=>angles[k].join(',')===a)||a);
 for(let [k,v] of Object.entries(s.motions))p.set(k,v);
 for(let k of ['detach','spread','hidden'])if(s[k].size)p.set(k,[...s[k]].join(','));
 if(s.query)p.set('search',s.query);
 if(s.tool)p.set('tool',s.tool);
 if(s.modal)p.set('panel',s.modal);
 if(['compare','recheck'].includes(s.modal)&&s.wipe)p.set('split',s.divider);
 if(s.modal==='compare'){
   if(s.compare!=='head')p.set('zone',s.compare);
   if(s.compareAngle)p.set('shot',s.compareAngle)
 }
 if(s.modal==='ortho'&&s.ortho)p.set('ortho',s.ortho);
 if(s.modal==='recheck'){
   p.set('pair',s.recheck);
   if(s.fromPrint&&overviewFor(s.fromPrint)===s.recheck)p.set('item',s.fromPrint);
 }
 if(s.modal==='prints'){
    p.set('print',s.proof);
    if(s.inkZoom!==1)p.set('inkZoom',s.inkZoom);
    if(s.proofMode!=='ink')p.set('layout',s.proofMode);
    if(s.imprint)p.set('imprint',s.imprint);
    if(s.paperTone&&s.proofMode==='sheet')p.set('tint','paper')
 }
 return p.size?'?'+p:''
}
export function changeMotion(s,key,value){
 if(!present(plans,key))return;
 s.motions={...s.motions,[key]:number(value,motionMin(key))};
 if(s.motions.fold>0){s.motions.canopy=0;s.motions.missiles=0}
 if(key==='fold'&&s.motions.fold<100||key==='hatch'&&s.motions.hatch<100)s.motions.blockDoor=0;
 if(key==='blockDoor'&&s.motions.blockDoor>0&&!stage(s).openCore)s.motions.hatch=100;
}
export function hideGroup(s,g,reveal){
 for(let p of g.parts){
   if(reveal)s.hidden.delete(p.key);
   else s.hidden.add(p.key);
 }
 if(s.part&&byKey[s.part].group===g.key&&!reveal){s.only=false;s.part=''}
}
export function inGroup(s,g){
 if(s.only)return byKey[s.part].group===g.key;
 return g.node.visible;
}
export function hasEffect(s){
 const st=stage(s);
 return !st.only&&(st.focus?['sabers','javelin'].includes(st.focus.key):st.step===16||!st.noArm&&['saber','dual','javelin'].includes(st.weapon))
}
