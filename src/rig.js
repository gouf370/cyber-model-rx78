import {coreMount} from './geometry/core.js';
import {compose,followKnee,cuffMount,handMount} from './geometry/joints.js';
import {rack} from './geometry/torso.js';
import {parts,groups,byKey,groupMap} from './inventory.js';
import {upper,lower,stepFor,drivers} from './steps.js';
import {D,V,at,rot,trans,hinge,clamp} from './geometry/tools.js';

export const decalLayers={plain:[0],foil:[0,1],sticker:[0,1,2],transfer:[0,1,3],guide:[0,1,2,3]};
export function defaults(){
 return {view:'full',part:'',only:false,hidden:new Set(),detach:new Set(),spread:new Set(),motions:{},explode:0,mode:'solid',gear:true,weapon:'rifle',carry:'hand',shield:'arm',decals:'guide',effects:'auto',light:0,metal:false,stand:true,step:0};
}
export function stage(st){
 const active=byKey[st.part],only=!!(st.only&&active),focus=only?groupMap[active.group]:groupMap[st.view],step=only?0:+st.step||0;
 const list=stepFor(step)?.groups;
 const free=!!(focus||list&&step!==12&&step!==6&&step!==11);
 const values={...st.motions};
 const openCore=focus?.key==='core'||step===1;
 if(!openCore)values.fold=100;
 if(values.fold>0){values.canopy=0;values.missiles=0}
 const weapon=step===16?'javelin':st.weapon;
 const noArm=!!(focus||list||!st.gear||st.mode==='frame');
 const armShield=!noArm&&st.shield==='arm'&&weapon!=='dual';
 const backShield=!noArm&&st.shield==='back';
 const carry=weapon==='rifle'||weapon==='bazooka'?st.carry:'hand';
 const hipCarry=!noArm&&carry==='hip',onShield=!noArm&&carry==='shield'&&weapon==='rifle'&&(armShield||backShield);
 if(armShield){values.leftTwist=100;values.leftArm??=7;values.brace=values.shieldGrip=0}
 if(backShield){values.shieldGrip=100;values.brace=0}
 if(hipCarry||onShield){values.rackClip=onShield?0:100;values.bazClip=100}
 if(!noArm&&carry==='hand'){
   const poses={rifle:[6,16],napalm:[6,16],bazooka:[22,25],saber:[10,12],dual:[10,12],javelin:[18,24],hammer:[6,0]};
   const pp=poses[weapon];
   if(pp){values.rightArm??=pp[0];values.rightElbow??=pp[1]}
   if(weapon==='dual'){values.leftArm??=10;values.leftElbow??=12}
 }
 const currentArms=focus?null:(list||!st.gear?[]:[
   ...(armShield||backShield?['shield']:[]),'sabers',
   ...(weapon==='napalm'?['rifle','napalm']:[weapon])
 ]);
 return {active,only,focus,step,list,free,values,openCore,weapon,noArm,armShield,backShield,hipCarry,onShield,carry,currentArms};
}
export function actions(state){
 const st=stage(state);
 if(st.only)return [];
 if(st.focus)return drivers[st.focus.key]||[];
 if(st.step===2)return drivers.chest;
 if(st.step===7)return ['rightCuff','leftCuff','rightHeel','leftHeel','rightToe','leftToe'];
 if(st.step===14)return ['scope','grip'];
 let ans=[];
 if(st.step===12||!st.list)ans.push('combine');
 if(st.step!==11)ans.push('head','hatch','shutter','vents','rightElbow','leftElbow','rightArm','leftArm');
 if(st.step!==6)ans.push('skirt','heat','rightKnee','leftKnee','sideSkirt','rearSkirt','rightCuff','leftCuff','rightToe','leftToe','rightHeel','leftHeel');
 if(st.step!==11)ans.push('rightHand','leftHand');
 if(!st.noArm){
   if(st.armShield||st.backShield)ans.push('visor','rail');
   if(st.weapon==='rifle'||st.weapon==='napalm')ans.push('scope','grip');
   if(st.weapon==='bazooka')ans.push('sight');
 }
 return ans
}
const gunKeys=['rifle','napalm','bazooka','hammer','javelin'];
function equipment(st){
 const {values,weapon,armShield,backShield,onShield,hipCarry,free}=st;
 const slide=(values.rail||0)*.1639;
 const guard=backShield?at(0,148.91,-39.2,0,180,-35.82).multiply(trans(0,slide,0)):cuffMount(1,values).multiply(at(0,slide,-15.74,0,180,0));
 if(free)return {shield:trans(0,0,0)};
 const hand=handMount(-1,values),other=handMount(1,values);
 const hilt=(hand,s)=>hand.clone().multiply(rot(84.6,-s*12,0,'XYZ')).multiply(trans(0,-13.48,0));
 let rifle=hand.clone().multiply(rot(97.5,-11,0,'XYZ'));
 let bazooka=hand.clone().multiply(rot(104,32,0,'XYZ'));
 const hammer=hand.clone().multiply(rot(-5.23,0,-21));
 const javelin=hand.clone().multiply(rot(77.1,0,4.8,'XYZ')).multiply(trans(0,-60.81,0));
 if(hipCarry){
   rifle=at(8.61,103.14,-25.53,0,90,0);
   bazooka=at(13.03,100.26,-26.53,0,90,0);
 }
 if(onShield)rifle=guard.clone().multiply(at(6.7,30.42,-7.28,90,0,-90,'XYZ'));
 const R=hilt(hand,-1),L=hilt(other,1);
 return {rifle,napalm:rifle,bazooka,hammer,javelin,shield:guard,R,L}
}
const bladeWeapon=w=>w==='saber'||w==='dual';
// Main explosion spreads whole assemblies first. The last third separates their individual parts.
const paths={
  head:[0,64,6],chest:[0,25,3],core:[49,0,40],backpack:[-52,36,-33],
  'left-arm':[57,13,-5],'right-arm':[-51,9,-8],waist:[0,-14,6],
  'right-leg':[-23,-53,2],'left-leg':[23,-53,2],
  'right-foot':[-27,-80,8],'left-foot':[27,-80,8],
  shield:[101,-11,10],rifle:[-106,6,19],napalm:[-111,-20,12],bazooka:[-113,2,-3],
  javelin:[-108,12,14],hammer:[-108,-17,15],sabers:[-52,48,-34]
};
function groupPose(g,state,st,mount){
 const {focus,only,values,openCore,step,free}=st, single=!!focus||only;
 const u=state.explode/100;
 let dir=single?[0,0,0]:(paths[g.key]||g.dir);
 if(step===2&&g.key==='chest')dir=[0,0,19];
 if(step===14)dir=[0,g.key==='rifle'?9:-14,0];
 if(step===16)dir=[0,0,0];
 let combine=single?0:(values.combine||0)*.01;
 const dy=upper.includes(g.key)||g.gear?41*combine:lower.includes(g.key)?-12*combine:0;
 const m=g.node.matrix.copy(trans(dir[0]*u,dir[1]*u+dy,dir[2]*u));
 if(g.key.endsWith('-foot')&&!single&&step!==7)m.multiply(followKnee(g.key==='right-foot'?-1:1,values));
 if(!openCore&&g.key==='core')m.multiply(coreMount());
 if(!single&&mount[g.key])m.multiply(mount[g.key]);
 if(!single&&g.key==='napalm'&&step!==14&&mount.napalm==null&&mount.rifle)m.multiply(mount.rifle);
 if(g.key==='sabers')m.copy(trans(0,dy,0));
 g.node.matrixWorldNeedsUpdate=true;
 let yes=only?st.active.group===g.key:focus?focus===g:st.list?st.list.includes(g.key):g.gear?st.currentArms.includes(g.key):!g.extra;
 if(g.key==='sabers'&&focus?.key==='javelin'&&!only)yes=true;
 if(!free&&g.gear&&state.mode==='frame')yes=false;
 g.node.visible=!!yes;
}
function saberPose(p,state,st,mount){
 const s=p.index===1?-1:1,t=state.explode/100;
 let m=trans(0,0,0),show=true;
 if(st.only)return {show,m};
 if(st.focus?.key==='sabers'){
   // Read the red print in its stowed direction. The normal saber view
   // keeps the blade end up for attachment and disassembly.
   m=at(s*8.21,0,0,0,0,-s*3);
   if(state.mark)m.multiply(trans(0,26.44,0)).multiply(rot(180,0,0));
 }else if(st.step===16||st.focus?.key==='javelin'){
   show=s===-1&&!p.effect;
   m=trans(0,-13*t,0);
 }else{
   let carried=!st.noArm&&(s<0?bladeWeapon(st.weapon)||st.weapon==='javelin':st.weapon==='dual');
   if(carried){
     const spear=st.weapon==='javelin';
     if(spear&&p.effect)show=false;
     m=trans(...(spear?paths.javelin:[s*104,8,12]).map(a=>a*t)).multiply(spear?mount.javelin:s<0?mount.R:mount.L);
   }else{
     if(p.effect)show=false;
     m=trans(...paths.sabers.map(a=>a*t)).multiply(at(...rack(s),4,0,-15*s,'ZXY')).multiply(trans(0,26.44,0)).multiply(rot(180,0,0));
   }
 }
 return {show,m};
}
export function apply(state){
 const st=stage(state),mount=equipment(st),{only,focus,active,step,values,free}=st;
 const {mode,hidden,detach,spread,decals}=state;
 const anyInside=g=>g.parts.some(p=>p.inside);
 const split=state.explode/100;
 for(const g of groups){
   groupPose(g,state,st,mount);
   const subset=mode==='frame'&&(anyInside(g)||!free);
   for(const p of g.parts){
     if(!p.node)continue;
     let v=!subset||p.inside;
     if(p.support)v=st.openCore&&state.stand&&!values.fold&&mode!=='frame';
     if(step===4||step===5)v=v&&p.step<=step;
     if(p.effect&&state.effects==='hide')v=false;
     let anchor=p.rest;
     if(g.key==='sabers'){
       const form=saberPose(p,state,st,mount);anchor=form.m;v=v&&form.show;
     }
     if(hidden.has(p.key))v=false;
     if(only)v=active===p;
     p.node.visible=!!v;
     for(const m of p.node.children){
       const {layer,placement}=m.userData;
       m.visible=(decalLayers[decals]||decalLayers.guide).includes(layer)&&!(state.peel&&placement&&placement===state.mark);
     }
     const local=p.node.matrix.identity();
     compose(local,p.motion,values);
     const loose=spread.has(g.key)||p.effect&&state.effects==='spread';
     let d=only?0:Math.max(loose?1:0,focus||step===16?split:.46*Math.max(0,split*2.55-1.55));
     if(!only&&detach.has(p.key))d=Math.max(1.16,d+.72);
     if(d)local.premultiply(trans(...p.dir.map(n=>n*d)));
     local.premultiply(anchor);
     p.node.matrixWorldNeedsUpdate=true;
   }
 }
 return st;
}
export const shown=p=>!!(p?.node?.visible&&groupMap[p.group].node.visible);
export function resetPose(state){
 state.motions={};state.explode=0;state.hidden.clear();state.detach.clear();state.spread.clear();state.effects='auto';state.only=false;state.part=''
}
