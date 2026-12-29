// Material responses for the two renderers and static interchange. Values are
// visual estimates from same-kit photos, not measured gloss or absolute colours.
import {frameTest} from './view.js';
import {palette} from './geometry/tools.js';
// Surface coverage and apparent absorption per millimetre. Keep the clear
// ball and its vanes colourless. Only the injection in SB1 is tinted pink.
export const optics={crystal:.104,facet:.095,glass:.143,frost:.32,beam:.232,beamcore:.52,window:.62,clearEye:.226};
export const density={crystal:.024,facet:.027,glass:.092,frost:.131,beam:.203,beamcore:.236,window:.151,clearEye:.109};
export const metalNames=new Set(['graphite','steel','alloy','iron','gun','nickel','carbon']);
const foil=new Set(['eye','lens','ruby','foilEdge']);
const recessed=new Set(['rubber','black','slot','void','seam','whiteEdge']);
const printing=new Set(['ink','snowInk','goldInk','greyInk','paint']);
const bright=new Set(['red','blue','yellow','gold','vermilion','sky']);
export function theme(color,config={},layer=0){
  const pigment=printing.has(color),film=color==='film',foilFace=foil.has(color);
  const optic=optics[color]!==undefined,frame=metalNames.has(color);
  const allow=!layer&&!pigment&&!film&&!foilFace&&!optic&&!recessed.has(color);
  const coated=!!config.metal&&allow;
  const opacity=optics[color]??1;
  const v=palette[color],rgb=[v>>16,(v>>8)&255,v&255];
  if(config.clay)return {rgb:[205,208,211],opacity:1,metal:0,glow:0,spec:0,rough:.85};
  const metal=coated?(frame?.9:.79):foilFace?.84:0;
  const glow=color==='beamcore'?.20:color==='beam'?.10:0;
  const spec=film?.84:foilFace?1.27:optic?1.35:pigment?.124:coated?1.24:recessed.has(color)?.19:frame?.79:bright.has(color)?.73:.63;
  const rough=film?.22:foilFace?.124:optic?.14:pigment?.56:coated?.211:recessed.has(color)?.62:frame?.365:bright.has(color)?.322:.38;
  const grain=film||pigment||optic||recessed.has(color)?0:color==='lens'?5.1:foilFace?6.66:coated?3.8:frame?2.5:bright.has(color)?3.58:2.9;
  const mirror=color==='eye'?3:color==='lens'?4:0;
  return {rgb,metal,opacity,glow,spec,rough,grain,mirror,absorption:density[color]||0};
}
// Four passes share the plastic's depth. Printing and transparent carrier are
// evaluated after the opaque shell and before the actual transparent parts.
export function passes(scene,paint,camera,{wire=false,clay=false,cull=true}={}){
  const {matrix,w,h,dx,dy,scale}=camera;
  const visible=cull&&frameTest(matrix,(-dx-1)/scale,(w-dx+1)/scale,(dy-h-1)/scale,(dy+1)/scale);
  const queues=[[],[],[],[]],opaque=[];
  scene.traverseVisible(obj=>{
    if(!obj.isMesh)return;
    const {color,layer}=obj.userData;
    if(!paint[color]||color==='film'&&(wire||clay))return;
    const pass=color==='film'?1:paint[color].opacity<1?3:layer>1?2:0;
    if(pass===0&&!layer)opaque.push(obj);
    if(!visible||visible(obj))queues[pass].push(obj)
  });
  return {queues,opaque}
}
