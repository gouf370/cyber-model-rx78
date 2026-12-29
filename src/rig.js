import layout from './parts-layout.json' with {type:'json'};
import {probe,resolve} from './clearance.js';
import {handleStation} from './geometry/hilt.js';
import {pegBase} from './geometry/shield.js';
import {clipEnd,bolt} from './geometry/rifle.js';
import {bazArm,latch} from './geometry/launcher.js';
import {coreMount} from './geometry/core.js';
import {compose,followKnee,cuffMount,handMount} from './geometry/joints.js';
import {rearDock} from './geometry/waist.js';
import {rack} from './geometry/torso.js';
import {parts,groups,byKey,groupMap} from './inventory.js';
import {upper,lower,stepFor,drivers} from './steps.js';
import {V,at,rot,trans,hinge,clamp} from './geometry/tools.js';

export const decalLayers={plain:[0],foil:[0,1],sticker:[0,1,2],transfer:[0,1,3],guide:[0,1,2,3],example:[0,1,2,3,4]};
export function defaults(){
 return {view:'full',part:'',only:false,hidden:new Set(),detach:new Set(),spread:new Set(),motions:{},explode:0,mode:'solid',gear:true,weapon:'rifle',carry:'hand',shield:'arm',decals:'guide',effects:'auto',light:0,metal:false,stand:true,step:0};
}
export function stage(state){
 const raw=prepare(state);
 return resolve(state,raw,motions=>prepare({...state,motions}),st=>probeFrame(state,st))
}
function prepare(st){
 const active=byKey[st.part],only=!!(st.only&&active),focus=only?groupMap[active.group]:groupMap[st.view],step=only?0:+st.step||0;
 const list=stepFor(step)?.groups;
 const free=!!(focus||list&&step!==12&&step!==6&&step!==11);
 const values={headPitch:50,...st.motions};
 // With the neck removed, the fork can swing forward from H15 (step 3-1).
 if(!only&&(focus?.key==='head'||step===3)&&st.hidden.has('head-g6'))values.releaseFork=true;
 const openCore=focus?.key==='core'||step===1;
 if(!openCore)values.fold=100;
 if(values.fold>0){values.canopy=0;values.missiles=0}
 if(values.fold!==100)values.blockDoor=0;
 if(openCore)values.shutter=0;
 if(values.blockDoor&&!openCore)values.hatch=100;
 const weapon=step===16?'javelin':st.weapon;
 const noArm=!!(focus||list||!st.gear||st.mode==='frame');
 const armShield=!noArm&&st.shield==='arm'&&weapon!=='dual';
 const backShield=!noArm&&st.shield==='back';
 const carry=weapon==='rifle'||weapon==='bazooka'?st.carry:'hand';
 const hipCarry=!noArm&&carry==='hip',onShield=!noArm&&carry==='shield'&&weapon==='rifle'&&(armShield||backShield);
 if(armShield){values.leftTwist=0;values.leftArm??=onShield?15:7;values.brace=0;values.bracket=onShield?32.5/1.8:0;values.shieldGrip=onShield?100:0}
 // A high wrist-mounted shield sweeps I27 across the rim of F13.
 // Lead the plate with the independent shoulder flap. The peg, I29
 // and the closed fingers keep their relative poses. With K12 stowed
 // the angled bracket already clears the rim.
 if(armShield&&!onShield){
   const t=clamp(((values.rail||0)-24)/32);
   if(t)values.leftShoulder=Math.max(values.leftShoulder||0,43*t*t*(3-2*t))
 }
 if(backShield){values.shieldGrip=values.brace=100;values.bracket=(onShield?175.5:hipCarry?76:weapon==='bazooka'?82.5:105.5)/1.8}
 if(onShield){values.hooks=armShield?29.5/.65:0;values.scope=values.grip=0}
 if(hipCarry||onShield){values.rackClip=100;values.bazClip=100}
 if(!noArm&&carry==='hand'){
   const poses={rifle:[6,16],napalm:[6,16],bazooka:[0,49],saber:[10,12],dual:[10,12],javelin:[18,24],hammer:[6,0]};
   const pp=poses[weapon];
   if(pp){values.rightArm??=pp[0];values.rightElbow??=pp[1]}
   if(weapon==='dual'){values.leftArm??=10;values.leftElbow??=12;values.leftIndex??=15}
   // Key the different grip profiles into the palm. Only the index finger
   // passes through the rifle guard. The three rear roots stay connected.
   if(weapon==='saber'||weapon==='dual')values.rightIndex??=15;
   if(weapon==='rifle'||weapon==='napalm'){values.rightIndex??=88;values.rightGrip??=35;values.rightTilt??=97}
   if(weapon==='hammer')values.rightWrist??=14;
   if(weapon==='bazooka'){values.rightIndex??=78;values.rightGrip??=54;values.bazGrip??=82;values.rightPitch??=59;values.rightOut??=77;values.rightLean??=98;values.rightTilt??=23}
 }
 // Make space for E20 at the side of the waist. When the skirt opens
 // further the shoulder slides out. Keep isolated subassemblies independent.
 if(!focus&&(!list||step===12)){
   if(hipCarry)values.rearSkirt=0;
   for(const side of ['left','right']){
     const key=side+'Arm';
     if(weapon==='bazooka'&&carry==='hand'&&!noArm&&side==='right')continue;
     values[key]=Math.max(values[key]??6,5.6+.125*(values.sideSkirt||0))
   }
 }
 for(const side of ['left','right']){
   const open=(values[side+'Hand']||0)*.01;
   // I20 limits simultaneous extension and tilt of the I9 wrist fork.
   const extension=values[side+'Wrist']||0;
   if(extension>25&&values[side+'Tilt'])values[side+'Tilt']*=clamp((90-extension)/65)**2;
   if(open)for(const k of ['Index','Grip'])values[side+k]=(values[side+k]||0)*(1-open)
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
 if(st.step===2)return [...drivers.chest,...drivers.backpack];
 if(st.step===7)return [...drivers['right-foot'],...drivers['left-foot']];
 if(st.step===14)return ['scope','grip'];
 let ans=[];
 if(st.step===12||!st.list)ans.push('combine');
 if(st.step!==11)ans.push(...drivers.head,'hatch','shutter','blockDoor','vents','rightElbow','leftElbow','rightArm','leftArm','rightPitch','leftPitch','rightShoulder','leftShoulder');
 if(st.step!==6)ans.push('skirt','heat','rightKnee','leftKnee','sideSkirt',...(st.hipCarry?[]:['rearSkirt']),...drivers['right-foot'],...drivers['left-foot']);
 if(st.step!==11)ans.push('rightHand','leftHand','rightWrist','leftWrist','rightTilt','leftTilt',...drivers.backpack);
 if(!st.noArm){
   if(st.armShield||st.backShield)ans.push('visor','rail');
   if(!st.onShield&&(st.weapon==='rifle'||st.weapon==='napalm'))ans.push('scope','grip');
   if(st.weapon==='bazooka')ans.push('sight','bazGrip');
 }
 return ans
}
const gunKeys=['rifle','napalm','bazooka','hammer','javelin'];
function equipment(st){
 const {values,weapon,armShield,backShield,onShield,hipCarry,free}=st;
 // Dock the same square spigot after both hinge rotations. The plate may
 // slide along its own track, while the peg remains fixed in its receiver.
 const seat=V(...pegBase).applyMatrix4(compose(trans(0,0,0),byKey['shield-i28'].motion,values));
 const guard=backShield?at(0,148.949,-21.987,0,180,onShield?4.5:hipCarry?-76:weapon==='bazooka'?7.5:-15.5):cuffMount(1,values).multiply(at(0,0,-.261,0,90,onShield?-32.5:0));
 guard.multiply(trans(-seat.x,-seat.y,-seat.z));
 if(free)return {shield:trans(0,0,0)};
 const hand=handMount(-1,values),other=handMount(1,values);
 const hilt=(hand,s)=>hand.clone().multiply(at(-s*.39,.149,-.098,98.45,s*90,0)).multiply(trans(0,-handleStation,0));
 let rifle=hand.clone().multiply(at(.421,-.849,-.028,86,0,0));
 // Hold K2 / K3 in the hand while the barrel swings about their actual pin.
 let bazooka=hand.clone().multiply(at(.45,-1.381,2.725,86,0,0))
     .multiply(trans(...bazArm.map(n=>-n)))
     .multiply(compose(trans(0,0,0),byKey['bazooka-k2'].motion,values).invert());
 const hammer=hand.clone().multiply(at(.53,.112,-.07,2,0,-21));
 const javelin=hand.clone().multiply(at(.525,.111,-.09,95,0,0)).multiply(trans(0,-61,0));
 if(hipCarry){
   // The folded clips have different spans. Match the tips, not the origins.
   rifle=at(-bolt[2],rearDock[1]-bolt[1],rearDock[2]+bolt[0]+clipEnd[2]-bolt[2],0,90,0);
   bazooka=at(-latch[2],rearDock[1]-latch[1],rearDock[2]+latch[0]-6.229,0,90,0);
 }
 if(onShield)rifle=guard.clone().multiply(compose(trans(0,0,0),byKey['shield-i26'].motion,values)).multiply(at(12.047-bolt[1],31.69+bolt[2],-3.766+bolt[0]+clipEnd[2]-bolt[2],90,0,-90,'XYZ'));
 const R=hilt(hand,-1),L=hilt(other,1);
 return {rifle,napalm:rifle,bazooka,hammer,javelin,shield:guard,R,L}
}
const bladeWeapon=w=>w==='saber'||w==='dual';
// Main explosion spreads whole assemblies first. The last third separates their individual parts.
const paths={
  head:[0,79,6],chest:[0,25,3],core:[49,0,50],backpack:[-52,36,-37],
  'left-arm':[65,13,-5],'right-arm':[-62,9,-8],waist:[0,-14,6],
  'right-leg':[-27,-61,2],'left-leg':[27,-61,2],
  'right-foot':[-32,-109,8],'left-foot':[32,-109,8],
  shield:[134,-11,10],rifle:[-128,6,19],napalm:[-111,-20,12],bazooka:[-133,2,-3],
  javelin:[-130,12,14],hammer:[-130,-17,15],sabers:[-52,48,-38]
};
// P.19 and p.22 (19-4) show two different operations. First withdraw
// K1 WITH the accessory, taking the eye off the K17 journal and the
// lower slot off K4. Only then lift K1 clear of the fork. Travel beyond
// the contacts is spacing for the exploded illustration.
function hanging(st){
 return !st.focus&&(st.step===14||!st.list&&st.currentArms.includes('napalm'));
}
const phase=(t,a,b)=>clamp((t-a)/(b-a));
const exitPost=t=>10.62*phase(t,0,.187);
// A single picked part must be off to the side even when its neighbours
// remain installed. This is a display location, not a removal trajectory.
const inspectionLane={'napalm-g14':-24.21,'napalm-g13':-22.51,'rifle-k4':-16.95,
                      'rifle-k1':-10.88,'rifle-k13':-12.39};
// Split a drawing into an assembly pass and a parts pass. The latter
// spends more of the slider travel with the small inserts visible.
// 0, .50 and 1 correspond to 0, .71 and 1 in the calibration script.
function drawingDistance(t){return t*(1+.84*(1-t))}
export function plateVector(p,fold=0){
 const a=layout.offsets[p.key]||p.dir;
 if(p.group!=='core'||!fold)return a;
 // The nose and pilot face different directions inside the chest.
 const b=layout.folded[p.key]||p.dir;
 return fold===100?b:a.map((x,i)=>x+(b[i]-x)*fold*.01)
}
function casePath(p,t){
 const [x,y,z]=p.dir;
 if(t>=1)return trans(x*t,y*t,z*t);
 // G15, then G13, then slide the two inserts out before separating
 // them laterally. All transforms stay in the component's rest frame.
 if(p.code==='G15')return trans(0,0,z*phase(t,0,.57));
 if(p.code==='G13')return trans(0,y*phase(t,.119,.603),0);
 const draw=phase(t,.341,.837);
 return trans(x*phase(t,.742,1),0,z*draw);
}
function groupPose(g,state,st,mount){
 const {focus,only,values,openCore,step,free}=st, single=!!focus||only;
 const u=state.explode/100;
 let dir=single?[0,0,0]:(paths[g.key]||g.dir);
 // The face of a back-mounted shield lies across the shoulders. Draw
 // it away from the backpack, clear of the left elbow and spare hilt.
 if(st.backShield&&g.key==='shield'&&!single)dir=[92,-21,-92];
 if(st.hipCarry&&(g.key==='rifle'||g.key==='bazooka')&&!single)dir=[-28,-32,-89];
 if(st.onShield&&g.key==='rifle'&&!single)dir=st.backShield?[10,-91,-77]:[115,-28,-96];
 if(step===2&&g.key==='chest')dir=[0,0,19];
 if(step===14)dir=[0,9,0];
 else if(g.key==='napalm'&&hanging(st))dir=paths.rifle;
 if(step===16)dir=[0,0,0];
 let combine=single?0:(values.combine||0)*.01;
 const dy=upper.includes(g.key)||g.gear?41*combine:lower.includes(g.key)?-12*combine:0;
 const m=g.node.matrix.copy(trans(dir[0]*u,dir[1]*u+dy,dir[2]*u));
 if(g.key.endsWith('-foot')&&!single&&step!==7)m.multiply(followKnee(g.key==='right-foot'?-1:1,values));
 if(!openCore&&g.key==='core')m.multiply(coreMount());
 if(!single&&mount[g.key])m.multiply(mount[g.key]);
 if(!single&&g.key==='napalm'&&step!==14&&mount.napalm==null&&mount.rifle)m.multiply(mount.rifle);
 if(g.key==='napalm'&&hanging(st)){
   const all=state.spread.has('rifle'),loose=all||state.spread.has('napalm');
   const aside=all&&step!==14?-23.38*(1-phase(u,0,.53)):0;
   // Step 14 leaves the rifle together. In a full kit, clear the
   // secondary handle before K13 descends into its drawing position.
   const gap=all?47.16:32.61+(step===14?0:14.55*phase(u,.465,.61));
   m.multiply(trans(aside,-gap*phase(loose?1:u,.187,.465),exitPost(loose?1:u)));
 }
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
     if(p.effect||st.values[s<0?'rightRack':'leftRack']>0)show=false;
     m=trans(...paths.sabers.map(a=>a*t)).multiply(at(...rack(s),4,0,-15*s,'ZXY')).multiply(trans(0,26.44,0)).multiply(rot(180,0,0));
   }
 }
 return {show,m};
}
// The guard checks the complete assembled kit. Exploded offsets and
// temporarily hidden components never change the grip.
function probeFrame(state,st){
 const mount=equipment(st),{values}=st;
 const clean={...state,explode:0};
 const anchors={core:coreMount(),...mount};
 for(const key of ['left-foot','right-foot'])anchors[key]=followKnee(key==='right-foot'?-1:1,values);
 return {arms:st.currentArms,place(m,p){
    let rest=p.rest;
    if(p.group==='sabers'){
      const f=saberPose(p,clean,st,mount);
      if(!f.show)return false;
      rest=f.m;
    }
    compose(m.identity(),p.motion,values).premultiply(rest);
    const base=anchors[p.group];
    if(base)m.premultiply(base);
    return true
 }}
}
export const probeState=state=>probe(probeFrame(state,prepare(state)));
export function apply(state){
 const st=stage(state),mount=equipment(st),{only,focus,active,step,values,free}=st;
 const {mode,hidden,detach,spread,decals}=state;
 const anyInside=g=>g.parts.some(p=>p.inside);
 const split=state.explode/100,kit=hanging(st);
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
     const turn=focus||step===16?split:phase(split,.61,1);
     let d=only?0:loose?1:g.key==='napalm'||g.key==='backpack'||g.key==='sabers'||g.key==='javelin'||g.key==='hammer'?turn:drawingDistance(turn);
     if(kit&&!loose&&g.key==='napalm')d=phase(split,.465,1);
     if(kit&&!loose&&g.key==='rifle'&&step===14)d=0;
     if(!only&&detach.has(p.key))d=Math.max(1.16,d+.72);
     if(p.key==='rifle-k1'&&kit){
       const lead=exitPost(split)+9.38*phase(split,.473,1);
       local.premultiply(trans(0,0,Math.max(lead,d*p.dir[2])));
     }else if(d)local.premultiply(g.key==='napalm'?casePath(p,d):trans(...plateVector(p,values.fold).map(n=>n*d)));
     if(kit&&detach.has(p.key)&&inspectionLane[p.key])local.premultiply(trans(inspectionLane[p.key],0,0));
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
