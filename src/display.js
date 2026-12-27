import {findMark,markCamera,poseForMark} from './mark-view.js';
import {webgl} from './gpu.js';
import {raster} from './raster.js';
import {fit,interact,projectPoint} from './view.js';
import {byKey,parts,groupMap} from './inventory.js';
import {shown,apply} from './rig.js';
import {drawStudio,triad,hasFloor} from './studio.js';

// Render on demand. No background simulation or time-dependent poses.
export function createDisplay(model,study,s,ui,{onPart,onHover,onCamera,onReady}){
 const {canvas,stage,axes,studio}=ui;
 let gl,cpu,scene,cam,buffer;
 let w=0,h=0,r=1,dirty=0,later=0,quality=true,submitted=false;
 let interactive=false,zoomed=false,waiting=false;
 let surface=canvas;
 const size=()=>{w=Math.max(2,stage.clientWidth);h=Math.max(2,stage.clientHeight)};
 function useCPU(){
   gl=null;
   cpu=surface.getContext('2d',{alpha:true});
   if(!cpu){
     surface=canvas.cloneNode(false);canvas.replaceWith(surface);
     cpu=surface.getContext('2d',{alpha:true});
   }
   stage.dataset.engine='software'
 }
 if(s.engine!=='software'){
   try{gl=webgl(surface)}catch(e){console.warn('WebGL unavailable',e)}
 }
 if(!gl)useCPU();
 else{
   stage.dataset.engine='webgl2';
   surface.addEventListener('webglcontextlost',event=>{
     event.preventDefault();if(gl){useCPU();render()}
   })
 }
 const angle=()=>cam?[cam.yaw,cam.pitch]:s.angle;
 const pad=()=>{
    const narrow=w<680,mini=h<480,tiny=h<348;
    const phone=window.innerWidth<=780,flat=window.innerWidth>window.innerHeight&&window.innerHeight<=540;
    const sheet=stage.classList.contains('opened');
    const docked=sheet&&(!phone||flat)?Math.min(w*.47,298):0;
    let top=mini?(tiny?14:40):narrow?66:24;
    let bottom=mini?110:narrow?133:139;
    if(flat){
       top=w>540?14:42;bottom=w<689?81:51;
    }
    if(phone&&!flat){
       top=Math.max(top,72);bottom=(w<=445?162:148)+Math.max(0,(ui.stage.clientHeight-(ui.bottom?.offsetTop||h))-155);
       if(s.part)bottom+=90;
       else if(s.tab!=='parts'&&!s.mark)bottom+=53;
       if(sheet)bottom=Math.max(bottom,Math.min(h-146,169+(ui.toolbox?.offsetHeight||0)));
    }
    // Reserve space for the toolbar and the catalog only where they can touch the silhouette.
    let right=narrow?48:66,left=narrow?13:40;
    if(w<520){
      right=window.innerWidth<=780?22:44;left=12;
      if(window.innerWidth<=780){right=14;left=14}
    }
    if(!narrow&&h>560&&w/h<1.06&&hasFloor(s))top=76;
    if(w<645&&h>695&&hasFloor(s)&&!phone)top=89;
    if(!hasFloor(s)&&!mini){top=narrow?96:91;right+=12;left+=12}
    if(s.measure)left+=narrow?30:90;
    if(mini&&w>570&&!docked)left=55;
    if(flat&&w<710&&s.tab!=='parts')bottom+=28;
    if(s.only&&!mini)top+=8;
    return [left,top,right+docked,Math.min(h*(phone&&!flat?.69:.38),bottom)]
 };
 function frame(pos=angle(),which=null,exact=true){
    size();
    if(s.mark&&!s.context&&!which)return markCamera(findMark(s.mark),w,h,pad(),pos,s.macro);
    const target=which||null;
    const fill=target?.63:hasFloor(s)?.951:s.only?.79:.885;
    const c=fit(scene,w,h,pos,fill,pad(),target,exact);
    if(c.box.isEmpty()&&which)return frame(pos);
    if(c.box.isEmpty()){c.scale=2;c.center.set(0,90,0)}
    return c;
 }
 function render(){
   if(!cam||!scene)return;
   const fast=!quality;
   const density=window.devicePixelRatio||1;
   const ss=gl?(fast?Math.min(density,1.15):Math.max(1.75,density)):(fast?Math.min(.65,400/h):Math.max(1.44,density));
   let limit=gl?(fast?1350000:3900000):(fast?330000:2000000);
   r=Math.max(.18,Math.min(ss,Math.sqrt(limit/(w*h)),(gl?.limit||6000)/Math.max(w,h)));
   const W=Math.round(w*r),H=Math.round(h*r),c={...cam,x:cam.x*r,y:cam.y*r,scale:cam.scale*r};
   const active=byKey[s.part];
   const settings={metal:s.metal,fast,wire:s.mode==='wire',light:s.light,select:active&&!s.only?active.idx:0};
   try{
     if(gl)gl.frame(scene,c,W,H,settings)
   }catch(e){console.warn('Software fallback',e);useCPU()}
   if(cpu){
      if(surface.width!==W||surface.height!==H){surface.width=W;surface.height=H}
      buffer=raster(scene,c,W,H,settings);
      cpu.putImageData(new ImageData(buffer.data,W,H),0,0)
   }
   drawStudio(studio,cam,w,h,s);
   updateSpot();
   axes.innerHTML=triad(cam);
   if(!submitted){submitted=true;onReady?.(gl?'webgl2':'software')}
   if(!fast)onCamera?.(cam)
 }
 // The locator is a UI overlay. It follows the actual projection on a
 // resize, drag or pinch and never contributes to the model pick buffer.
 function updateSpot(){
   const spot=ui['mark-spot'],m=findMark(s.mark);
   spot.hidden=true;
   if(!m||!s.context||!shown(byKey[m.part]))return;
   const pose=poseForMark(m);
   const [x,y]=projectPoint(cam,pose.center,w,h);
   const rad=Math.PI/180;
   const facing=Math.cos((cam.yaw-pose.yaw)*rad)*Math.cos(cam.pitch*rad)*Math.cos(pose.pitch*rad)
                +Math.sin(cam.pitch*rad)*Math.sin(pose.pitch*rad);
   if(facing<.24||x<0||y<0||x>w||y>h)return;
   if(facing<.995&&pick(x,y)!==byKey[m.part].idx)return;
   const span=Math.min(Math.min(w,h)*.57,Math.max(29,cam.scale*Math.max(m.width,m.height||0)*1.12+12));
   spot.style.width=spot.style.height=span+'px';
   spot.style.left=x+'px';spot.style.top=y+'px';
   spot.dataset.side=x+span*.5>w*.73?'left':'right';
   spot.firstElementChild.textContent=m.id;
   spot.hidden=false
 }
 function request(fast=false){
   quality=!fast;
   clearTimeout(later);
   if(fast)later=setTimeout(()=>{if(!interactive)request()},132);
   if(!dirty)dirty=requestAnimationFrame(()=>{dirty=0;render()})
 }
 function update(reframe=true,coords=null,fast=false){
   scene=s.study?study:model;
   if(reframe||!cam){
     cam=frame(coords||angle(),null,!fast);
     zoomed=false
   }
   request(fast);
 }
 function look(pos){update(true,pos)}
 function center(){
   if(s.part&&shown(byKey[s.part])&&!s.only){
     cam=frame(angle(),p=>p.key===s.part);zoomed=true;request();
   }else update();
 }
 function zoom(amount,x=0,y=0,fast=false){
   interact(cam,0,0,'zoom',amount,[x,y]);zoomed=true;request(fast)
 }
 function pick(x,y){
    if(!cam||!submitted||x<0||y<0||x>=w||y>=h)return 0;
    const a=Math.floor(x*r),b=Math.floor(y*r);
    if(gl)return gl.pick(a,b);
    return buffer?.pick[b*buffer.width+a]||0;
 }
 const fingers=new Map();
 const point=e=>{let box=stage.getBoundingClientRect();return [e.clientX-box.left,e.clientY-box.top]};
 let initial,startAt,moved=false,pan=false,hoverTimer,lastTouch=0,lastTarget=0;
 function hover(e){
    clearTimeout(hoverTimer);
    if(e.pointerType==='touch'||interactive||!cam||dirty)return;
    const [x,y]=point(e);
    hoverTimer=setTimeout(()=>{
      if(!interactive)onHover?.(pick(x,y),x,y)
    },82)
 }
 function stopHover(){clearTimeout(hoverTimer);onHover?.(0)}
 function drag(e){
    if(!fingers.has(e.pointerId)){hover(e);return}
    let id=e.pointerId,old=fingers.get(id),pos=point(e),dx=pos[0]-old[0],dy=pos[1]-old[1];
    if(!moved&&Math.hypot(pos[0]-initial[0],pos[1]-initial[1])<4)return;
    moved=true;fingers.set(id,pos);
    if(fingers.size>=2){
       let other=Array.from(fingers).find(([j,p])=>j!==id)[1];
       const d0=Math.hypot(other[0]-old[0],other[1]-old[1]);
       const d1=Math.hypot(other[0]-pos[0],other[1]-pos[1]);
       interact(cam,dx*.5,dy*.5,'pan');
       if(d1>0&&d0>0)interact(cam,0,0,'zoom',d1/d0,[(pos[0]+other[0]-w)/2,(pos[1]+other[1]-h)/2]);
       zoomed=true;
    }else{
       interact(cam,dx,dy,pan||e.shiftKey?'pan':'rotate');
       if(pan||e.shiftKey)zoomed=true
    }
    request(true)
 }
 function begin(e){
    if(!cam||e.button>2)return;
    e.preventDefault();stopHover();
    const pos=point(e);fingers.set(e.pointerId,pos);
    if(fingers.size===1){
       pan=e.button===2||e.button===1||e.shiftKey;initial=pos;startAt=performance.now();moved=false;
    }else moved=true;
    interactive=true;stage.classList.add('drag');
    try{ui.hit.setPointerCapture(e.pointerId)}catch{}
 }
 function end(e){
    if(!fingers.has(e.pointerId))return;
    fingers.delete(e.pointerId);
    if(!fingers.size){
      interactive=false;stage.classList.remove('drag');
      if(moved)request();
      else if(!pan&&e.type==='pointerup'&&performance.now()-startAt<760){
        const [x,y]=point(e),id=pick(x,y),now=performance.now();
        let double=now-lastTouch<325&&id===lastTarget;
        lastTouch=now;lastTarget=id;
        onPart?.(id,double)
      }
    }
 }
 const hit=ui.hit;
 hit.addEventListener('pointerdown',begin);
 hit.addEventListener('pointermove',drag);
 for(let name of ['pointerup','pointercancel','lostpointercapture'])hit.addEventListener(name,end);
 hit.addEventListener('pointerleave',stopHover);
 hit.addEventListener('contextmenu',e=>e.preventDefault());
 hit.addEventListener('wheel',e=>{
   if(!cam)return;
   e.preventDefault();stopHover();let [x,y]=point(e);
   let d=e.deltaY*(e.deltaMode===1?18:e.deltaMode===2?250:1);
   zoom(Math.exp(Math.min(.5,Math.max(-.5,-d*(e.ctrlKey?.007:.00135)))),x-w/2,y-h/2,true)
 },{passive:false});
 function resize(){
   if(!cam)return;
   let oldW=w,oldH=h;
   size();if(oldW!==w||oldH!==h)update(true)
 }
 new ResizeObserver(resize).observe(stage);
 return {angle,update,zoom,look,center,request,resize,pick,get cam(){return cam},get zoomed(){return zoomed},get engine(){return gl?'webgl2':'software'}};
}
