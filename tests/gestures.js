// Run the production hosted or standalone script and the production model canvas in a simulated DOM.
// This test has no layout engine. Screen sizes are explicitly supplied to its viewport.
import assert from 'node:assert/strict';
import {markPairs} from '../src/mark-panel.js';
import {parseHTML} from 'linkedom';
import {createCanvas,ImageData} from '@napi-rs/canvas';
import fs from 'node:fs';
import vm from 'node:vm';
const hosted=process.argv.includes('--hosted');
const standalone=fs.readFileSync(hosted?'dist/index.html':'artifacts/viewer.html','utf8');
const {window,document}=parseHTML(standalone);
const lookup=s=>document.getElementById(s),btn=id=>document.querySelector('[data-action="'+id+'"]');
lookup('modal').showModal=()=>lookup('modal').open=true;
lookup('modal').close=()=>lookup('modal').open=false;
const hit=lookup('hit'),stage=lookup('stage'),studio=lookup('studio'),kit=lookup('kit');
let animations=[],observers=[],pending=[],href=new URL('https://example.invalid/?engine=software');
Object.assign(window,{innerWidth:1415,innerHeight:879,devicePixelRatio:1});
function useNative(el){
 const canvas=createCanvas(2,2);
 for(let key of ['width','height'])Object.defineProperty(el,key,{get:()=>canvas[key],set:v=>canvas[key]=v});
 el.getContext=kind=>kind==='2d'?canvas.getContext('2d'):null;return canvas
}
const base=useNative(studio),art=useNative(kit);
function size(w,h,x,y){
 window.innerWidth=x;window.innerHeight=y;
 Object.defineProperty(stage,'clientWidth',{configurable:true,value:w});
 Object.defineProperty(stage,'clientHeight',{configurable:true,value:h});
 window.dispatchEvent(new window.Event('resize'));
 observers.forEach(cb=>cb())
}
size(1102,811,1415,879);
const context={document,window,ImageData,
 location:href,history:{replaceState(a,b,p){href=new URL(p,href);globalThis.location=href}},
 ResizeObserver:class{constructor(cb){observers.push(cb)} observe(el){}},
 requestAnimationFrame(fn){animations.push(fn);return animations.length},
 setTimeout(fn){pending.push(fn);return pending.length},clearTimeout(id){pending[id-1]=null}
};
const paint=()=>{let turns=0;while(animations.length){animations.shift()(performance.now());assert(++turns<8)}};
function validImage(el){
 const src=el.getAttribute('src');
 if(hosted){
   assert(/^(review|compare|assets)\/[-_a-z0-9]+\.png$/i.test(src),src);
   assert(fs.existsSync('dist/'+src),src)
 }else assert(src.startsWith('data:image/png;base64,'))
}
for(let el of document.querySelectorAll('img'))validImage(el);
let js,blobs=0,decoded=0;
const Decoder=globalThis.DecompressionStream;
globalThis.DecompressionStream=class extends Decoder{
 constructor(format){super(format);decoded++}
};
if(hosted){
 assert.equal(document.querySelector('script[src]').getAttribute('src'),'viewer.js');
 js=fs.readFileSync('dist/viewer.js','utf8');
 globalThis.fetch=async (path,config)=>{
   assert.match(path,/^mesh\/part-\d+\.bin\?v=[a-f0-9]{16}$/);
   assert(!config.signal.aborted);blobs++;
   return new Response(fs.readFileSync('dist/'+path.split('?')[0]))
 }
}else{
 globalThis.fetch=async ()=>{blobs++;throw Error('No network in standalone edition')};
 js=document.querySelector('script').textContent;
 assert(js.length>1500000);
 assert(!document.querySelector('script[src]'))
}
Object.assign(globalThis,context);
vm.runInThisContext(js,{timeout:90000});
{
 const deadline=performance.now()+90000;
 while(!animations.length&&!lookup('startup').hidden&&performance.now()<deadline)
   await new Promise(resolve=>setImmediate(resolve));
 assert.equal(blobs,hosted?8:0);assert.equal(decoded,1);assert.equal(globalThis.__kitMesh,undefined);
}
paint();
assert(lookup('startup').hidden,'boot did not finish in the simulated DOM');
assert.equal(stage.dataset.engine,'software');
assert.equal(lookup('kit').width,Math.round(1102*1.44));
const artHash=()=>{let c=art.getContext('2d');let d=c.getImageData(0,0,art.width,art.height).data;let h=0;for(let k=0;k<d.length;k+=131)h=(h*31+d[k])>>>0;return h};
const orig=artHash();
function pointer(type,x,y,id=1,kind='mouse',button=0){
 let e=new window.Event(type,{bubbles:true,cancelable:true});
 Object.assign(e,{clientX:x,clientY:y,pointerType:kind,pointerId:id,button});hit.dispatchEvent(e)
}
function press(type,x,y){
 pointer('pointerdown',x,y,1,type);pointer('pointerup',x,y,1,type);paint()
}
function drag(type='touch'){
 pointer('pointerdown',332,289,1,type);
 pointer('pointermove',410,325,1,type);pointer('pointerup',410,325,1,type);paint()
}
function wheel(x,y,dy){
 let e=new window.Event('wheel',{bubbles:true,cancelable:true});
 Object.assign(e,{clientX:x,clientY:y,deltaMode:0,deltaY:dy});hit.dispatchEvent(e);paint();
 pending.filter(Boolean).forEach(f=>f());paint()
}
function pinch(){
 pointer('pointerdown',130,350,1,'touch');
 pointer('pointerdown',220,350,2,'touch');
 pointer('pointermove',240,360,2,'touch');
 pointer('pointermove',120,360,1,'touch');
 pointer('pointerup',240,360,2,'touch');pointer('pointerup',120,360,1,'touch');paint()
}
function reset(){btn('reset').click();paint()}
fs.mkdirSync('artifacts/viewport',{recursive:true});
let results=[];
function save(id,closeup=false){
 // These exports contain the actual two canvases with a neutral gradient instead of HTML controls.
 const w=stage.clientWidth,h=stage.clientHeight;
 let out=createCanvas(w,h),ctx=out.getContext('2d');
 let grad=ctx.createRadialGradient(w*.49,h*.43,0,w*.49,h*.43,h*.78);
 grad.addColorStop(0,'#404a57');grad.addColorStop(.39,'#303844');grad.addColorStop(.74,'#222932');grad.addColorStop(1,'#1b2129');
 ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);ctx.drawImage(base,0,0,w,h);ctx.drawImage(art,0,0,w,h);
 fs.writeFileSync('artifacts/viewport/'+id+'.png',out.toBuffer('image/png'));
 let c=art.getContext('2d'),pixels=c.getImageData(0,0,art.width,art.height).data;
 let minX=w,maxX=0,minY=h,maxY=0,count=0;
 for(let i=3;i<pixels.length;i+=4)if(pixels[i]){
   let u=(i>>2)%art.width*w/art.width,v=Math.floor((i>>2)/art.width)*h/art.height;
   minX=Math.min(minX,u);maxX=Math.max(maxX,u);minY=Math.min(minY,v);maxY=Math.max(maxY,v);count++
 }
 const margin=[minX,minY,w-maxX,h-maxY].map(n=>Math.round(n));
 console.log(id,w,h,margin.join('/'));
 assert(count>30&&(closeup||margin.every(n=>n>0)),id+' clipped');
 results.push({id,w,h,margin,pixels:count,closeup});
}
save('desktop');
drag('mouse');assert.notEqual(orig,artHash());assert(href.searchParams.has('angle'));
reset();assert.equal(orig,artHash());
wheel(500,330,-205);assert.notEqual(orig,artHash());
reset();assert.equal(orig,artHash());
press('mouse',536,242);assert(href.searchParams.has('part'),'viewport click on desktop');
console.log('Desktop pick',href.searchParams.get('part'));reset();
for(let k of ['gear','motion','camera','finish']){
 btn('tool:'+k).click();paint();assert(!lookup('toolbox').hidden);if(k==='gear')save('open-gear');
 btn('close-tool').click();paint();assert(lookup('toolbox').hidden);
}
for(let [id,w,h,outerW,outerH] of [['medium',722,689,994,749],['small-laptop',557,646,819,709],['phone',390,790,390,844],['phone-compact',320,514,320,568],['landscape',744,348,744,393],['wide-landscape',571,345,815,390],['tablet',577,965,839,1025]]){
 size(w,h,outerW,outerH);paint();save(id);
 if(id==='phone'){
   const before=artHash();drag();assert.notEqual(before,artHash());reset();assert.equal(before,artHash());pinch();assert.notEqual(before,artHash());reset();
   press('touch',194,254);assert(href.searchParams.has('part'),'touch selected item');console.log('Phone pick',href.searchParams.get('part'));
   reset();btn('expand').click();btn('group:head').click();paint();
   let input=lookup('explode');input.value=100;input.dispatchEvent(new window.Event('input',{bubbles:true}));input.dispatchEvent(new window.Event('change',{bubbles:true}));paint();save('phone-head');
   btn('home').click();paint()
 }
}
size(1102,811,1415,879);paint();
btn('tab:flow').click();btn('visit:3').click();paint();save('study');
btn('visit:7').click();paint();save('fighter');
btn('visit:6').click();btn('demo:compare').click();
for(let el of document.querySelectorAll('.paired img'))validImage(el);
for(const [name,angles] of [['head',4],['body',4],['shin',8],['surface',4],['light',8],['leg',4],['foot',5],['chest',4]]){
  btn('compare-part:'+name).click();
  for(let i=0;i<angles;i++){
    btn('compare-angle:'+i).click();
    const imgs=document.querySelectorAll('.paired img');
    assert.equal(imgs.length,2);for(const image of imgs)validImage(image);
    assert.equal(href.searchParams.get('zone')||'head',name);
    assert.equal(+(href.searchParams.get('shot')||0),i)
  }
}
btn('comparison:1').click();
for(const el of document.querySelectorAll('#wipe-box img'))validImage(el);
assert(lookup('wipe-range'));btn('comparison:0').click();
const click=id=>{let el=btn(id);assert(el,id+' missing');el.click();paint()};
click('close-modal');click('home');click('tab:marks');
assert.equal(href.searchParams.get('mark'),'left-arm-f13-h');
const spot=lookup('mark-spot');
save('check-shoulder',true);
const dyed=artHash();
click('ink-toggle:peel');assert.notEqual(dyed,artHash());assert.equal(href.searchParams.get('peel'),'1');
click('ink-toggle:peel');assert.equal(dyed,artHash());
click('ink-toggle:context');assert(!spot.hidden&&spot.textContent==='H');assert.equal(href.searchParams.get('context'),'1');
save('spot-shoulder');
click('ink-toggle:macro');assert(spot.hidden);assert(!href.searchParams.has('context'));save('macro-shoulder',true);
click('ink-step:next');assert.equal(href.searchParams.get('mark'),'left-arm-f13-i');
click('modal:recheck');assert(lookup('modal').open);let choices=document.querySelectorAll('.pair-index button[data-action^="ink-pair:"]');
assert.equal(choices.length,markPairs.length);
for(let i=0;i<choices.length;i++){
 click('ink-pair:'+i);let imgs=document.querySelectorAll('.pair-images img');assert.equal(imgs.length,2);
 assert(imgs[0].src!==imgs[1].src,'identical pair '+i);
 for(let img of imgs)validImage(img);
}
click('close-modal');click('home');
size(390,790,390,844);paint();click('tab:marks');click('mark:rifle-k20-f');save('phone-lettering',true);
assert(lookup('workbench').classList.contains('closed'));
let ink=artHash();
click('modal:prints');assert.equal(href.searchParams.get('print'),'F');
assert.equal(document.querySelectorAll('.sheet-keys button').length,46);
click('proof-zoom:4');assert.equal(href.searchParams.get('inkZoom'),'4');
click('proof:J');assert.equal(document.querySelectorAll('.proof-sites button').length,0);
click('proof:う');assert(document.querySelector('.proof-film'));
click('proof-step:prev');assert.equal(href.searchParams.get('print'),'い');
click('close-modal');assert.equal(ink,artHash());
click('ink-toggle:peel');assert.notEqual(ink,artHash());click('ink-toggle:peel');assert.equal(artHash(),ink);
pinch();assert.notEqual(ink,artHash());reset();assert.equal(ink,artHash());
click('ink-toggle:context');assert(!spot.hidden);save('phone-rifle');
const beforeDrag=artHash();drag();assert.notEqual(beforeDrag,artHash());reset();
size(320,514,320,568);paint();
const entries=[...document.querySelectorAll('.mark-row')].map(btn=>btn.dataset.action);
assert.equal(entries.length,92);click('ink-toggle:context');
for(const entry of entries){
 click(entry);assert(!spot.hidden,'occluded locator '+entry);
 assert.equal(href.searchParams.get('mark'),entry.slice(5));
 const x=Number.parseFloat(spot.style.left),y=Number.parseFloat(spot.style.top);
 assert(x>0&&x<320&&y>0&&y<514,entry+' locator outside view');
}
click('mark:shield-d22-ち');save('compact-shield');
click('ink-toggle:macro');assert(spot.hidden);save('compact-window',true);
click('home');assert(spot.hidden);
console.log(hosted?'Hosted markings':'Offline markings',entries.length,'locators,',choices.length,'comparisons, mouse and phone peel, macro and restore passed.');
fs.writeFileSync('artifacts/viewports.json',JSON.stringify(results,null,2)+'\n');
console.log((hosted?'Hosted':'Offline')+' bundle boot, wheel, mouse rotation, click, touch rotation, pinch, tap, reset and viewport renders passed.')
