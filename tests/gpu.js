import {placements} from '../src/geometry/marks.js';
import {markCamera,findMark} from '../src/mark-view.js';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {webgl} from '../src/gpu.js';
import {build} from '../src/kit.js';
import {buildStudy} from '../src/geometry/study.js';
import {defaults,apply,shown} from '../src/rig.js';
import {groupMap,byKey,parts} from '../src/inventory.js';
import {raster} from '../src/raster.js';
import {fit} from '../src/view.js';
import {PNG} from 'pngjs';
import {eglCanvas} from './egl.js';
const {root}=build(),study=buildStudy();
const W=540,H=680;
let c=eglCanvas(W,H),gl=c.api,gpu=webgl(c);
fs.mkdirSync('artifacts/gpu',{recursive:true});
const report=[];
for(let [i,item] of [
  {},{view:'head',explode:68},{view:'core',stand:false},{view:'core',motions:{fold:100}},
  {view:'left-leg',angle:[86,2],motions:{leftKnee:70}},{view:'sabers',metal:true,light:55},
  {view:'javelin',explode:50},{view:'shield',angle:[179,6]},{mode:'wire',view:'head'},
  {mode:'frame'},{angle:[180,0],gear:false},{study:true},{explode:100},{part:'chest-b8',mode:'solid'},
  {view:'head',part:'head-d15',only:true},{view:'core',motions:{canopy:100}},{weapon:'hammer',light:-52},
  {view:'waist',motions:{skirt:83,sideSkirt:68,rearSkirt:47,heat:100},angle:[-27,47]},
  {view:'left-arm',motions:{leftElbow:85,leftGrip:66,leftIndex:30,leftShoulder:40},metal:true,light:73},
  {view:'backpack',motions:{rightRack:87,leftBell:45},light:-41},
  {view:'javelin',angle:[35,17],light:85},
  {view:'left-foot',motions:{leftAnkle:100,leftCuff:74,leftToe:92,leftArch:76,leftHeel:90},angle:[59,12]},
  {view:'chest',motions:{hatch:86,vents:63,shutter:97},part:'chest-a13',metal:true,angle:[-31,13]},
  {view:'head',angle:[23,-7],decals:'plain',light:52},
  {view:'core',motions:{fold:54},angle:[147,24],metal:true,light:-69},
  {weapon:'bazooka',shield:'none',angle:[-37,11],metal:true,light:56},
  {weapon:'rifle',carry:'shield',shield:'back',angle:[177,22]},
  {weapon:'dual',angle:[-23,4],light:-53},
  ...[-53,-29,0,26,55].map((light,i)=>({
    view:'head',angle:[-14+i*7,-5],motions:{head:-100+50*i,headPitch:i%2?0:100},light
  })),
  {view:'head',angle:[-85,-29],motions:{head:-74,headPitch:0},hidden:new Set(['head-g6'])},
  {view:'head',part:'head-c4',only:true,decals:'plain',angle:[-33,17],light:-51},
  ...['head-c4-ア','left-arm-f13-b','left-arm-f13-h','right-arm-f13-i','chest-a13-こ',
      'waist-e14-ね','shield-a17-a','rifle-k20-f','bazooka-d1-g','core-a8-n','sabers-d3-1-お']
    .map((mark,i)=>{const m=findMark(mark);return {mark,part:m.part,view:m.group,decals:m.example?'example':'guide',
         stand:false,effects:'hide',metal:true,light:i%2?-43:62}}),
  ...placements.map(m=>({mark:m.key,view:m.group,decals:m.example?'example':'guide',stand:false,effects:'hide'}))
].entries()){
  let scene=item.study?study:root,state={...defaults(),...item};
  apply(state);
  let w=i===0?W:320,h=i===0?H:340;
  let camera=item.mark?markCamera(findMark(item.mark),w,h,undefined,null,true):fit(scene,w,h,item.angle||groupMap[state.view]?.angle||[19,6],.92);
  let options={wire:state.mode==='wire',select:!state.only&&byKey[state.part]?.idx||0,light:state.light,metal:state.metal};
  gpu.frame(scene,camera,w,h,options);
  assert.equal(gl.getError(),0,'OpenGL ES draw');
  let colors=Buffer.alloc(w*h*4),info=Buffer.alloc(w*h*4);
  gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,colors);assert.equal(gl.getError(),0,'Read target');
  const cpu=raster(scene,camera,w,h,options);
  const png=new PNG({width:w,height:h});
  let diff=0,total=0,overlap=0,same=0,correct=0,picks=0;
  const bg=[29,35,45];let max=0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    let src=(x+(h-1-y)*w)*4,j=x+y*w,dst=j*4;
    let check=colors[src+3],reference=cpu.data[dst+3];
    if(check||reference)total++;
    if(check&&reference)overlap++;
    for(let b=0;b<3;b++){
      let rgb=colors[src+b]+bg[b]*(1-check/255);
      png.data[dst+b]=Math.min(255,Math.round(rgb));
      diff+=Math.abs(rgb-(cpu.data[dst+b]*reference/255+bg[b]*(1-reference/255)))
    }
    png.data[dst+3]=255;
    if(x%13===3&&y%17===6&&(check||reference)){
      picks++;
      const id=gpu.pick(x,y);if(id===cpu.pick[j])correct++;else{
        let neighborhood=Array.from({length:3},(_,r)=>Array.from({length:3},(_,c)=>cpu.pick[j+(r-1)*w+c-1]));
        console.log('Pick difference',i,x,y,id,parts[id-1]?.key,cpu.pick[j],parts[cpu.pick[j]-1]?.key,neighborhood);
        assert(neighborhood.flat().includes(id),'Disagreement away from an edge');
      }
    }
  }
  assert.equal(gl.getError(),0,'read pick target');
  fs.writeFileSync('artifacts/gpu/'+i+'.png',PNG.sync.write(png));
  let change;
  if(item.mark){
    // A genuine isolated removal must change both the GPU and software image.
    // Count both the normal lit output (including shadow differences) and
    // the footprint without the screen-space ambient-occlusion postpass.
    function view(peel,fast,out){
      state.peel=peel;apply(state);const opts={...options,fast};
      gpu.frame(scene,camera,w,h,opts);
      gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,out);
      assert.equal(gl.getError(),0,'Read marking pass');
      return raster(scene,camera,w,h,opts)
    }
    function difference(a,b){
      let native=0,software=0,both=0;
      for(let y=0;y<h;y++)for(let x=0;x<w;x++){
        let k=4*(x+(h-1-y)*w),j=4*(x+y*w),g=false,cpu=false;
        for(let d=0;d<4;d++){
          if(Math.abs(colors[k+d]-info[k+d])>1)g=true;
          if(Math.abs(a.data[j+d]-b.data[j+d])>1)cpu=true;
        }
        if(g)native++;if(cpu)software++;if(g&&cpu)both++;
      }
      return {native,software,both,matching:both/Math.max(native,software,1)}
    }
    const lit=difference(cpu,view(true,false,info));
    change={...difference(view(false,true,colors),view(true,true,info)),lit};
    assert(lit.native>0&&lit.software>0&&change.matching>.955&&lit.matching>.955,'Decal visibility mismatch '+item.mark+' '+JSON.stringify(change));
  }
  let row={i,item,change,filled:total,occupiedAgreement:overlap/total,picks,pickMatches:correct,channelError:diff/(3*total)};
  console.log(i,row.filled,row.occupiedAgreement.toFixed(4),correct+'/'+picks,row.channelError.toFixed(2));report.push(row);
  assert(total>250&&row.occupiedAgreement>.975);
  assert(correct>=picks*.9&&picks>0,'pick mismatch '+i);
  if(!options.wire)assert(row.channelError<8,'color shading mismatch '+i)
}
c.close();fs.writeFileSync('artifacts/gl-report.json',JSON.stringify(report,null,2)+'\n')
