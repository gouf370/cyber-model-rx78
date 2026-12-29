// Orthographic cameras are deliberately independent of the edition's outer bounds.
import {capture} from './image.js';
import {printCameras} from './print-cameras.js';
import {sceneForPrint} from '../src/related.js';
import {raster} from '../src/raster.js';
import {project} from '../src/view.js';
import {checklist,oldPrintKey} from '../src/geometry/marks.js';
import {V,rot,trans} from '../src/geometry/tools.js';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

// BASE points at the previous (v2) checkout. Both take the same shader,
// studio, exposure, palette and projection from this revision.
const source=process.env.BASE||'.';
const get=id=>import(pathToFileURL(path.resolve(source,'src/'+id+'.js')));
const {build}=await get('kit'),{apply,defaults}=await get('rig');
const {byKey,parts}=await get('inventory');
const {placements}=await get('geometry/marks');
const {root}=build();
const previous=!placements.some(p=>p.example);
if(placements.length!==(previous?91:92))throw Error('Unexpected revision');
root.matrixAutoUpdate=false;
const inEdition=key=>previous?(oldPrintKey.get(key)||key):key;
const cameras=[
  ['front','full',0,0,[0,90,0],112,594,1040],['back','full',180,0,[0,90,0],112,594,1040],
  ['left','full',90,0,[0,90,0],112,594,1040],['right','full',-90,0,[0,90,0],112,594,1040],
  ['shoulders','full',0,5,[0,147,4],77],['reverse','full',180,5,[0,144,-2],77],
  ['left-armor','left-arm',7,10,[27,152,1],24],['right-armor','right-arm',-7,10,[-27,152,1],24],
  ['upper-left','left-arm',57,6,[31.17,129.2,1.4],39.67,661,526],
  ['face','head',16,3,[0,167,1],33,660,576],['helmet','head',128,6,[0,169,1],31,640,540],
  ['chest','chest',-36,8,[0,139,4],59,720,550],['cockpit','chest',27,-2,[0,135,10],48,720,520],
  ['rear','full',169,2,[0,130,-16],47,618,745],['pack','backpack',149,-20,[0,142,-16],43,640,550],
  ['leg','right-leg',-61,6,[-22,52,1],47.1,550,872],['calf','left-leg',170,0,[20,42,-4],41,557,794],
  ['foot','right-foot',-65,7,[-33,10,1],52],['cuff','left-foot',174,5,[27,11,-5],38],
  ['mark','left-arm',184,6,[27,151,1],24],
  ['rifle','rifle',90,3,[0,11,-2],47],['reverse-gun','rifle',-90,3,[0,11,-2],47],
  ['payload','napalm',72,10,[0,4.831,39.753],52,684,426],['bazooka','bazooka',90,2,[0,1,-35],121,820,430],
  ['tube','bazooka',-90,4,[0,1,-35],121,820,416],['shield','shield',180,3,[0,24,0],55,540,730],
  ['guard','shield',11,6,[0,0,-3],69,539,913],['fighter','core',16,66,[0,0,8],69,698,566],
  ['rudder','core',85,11,[0,6,-3],28],['seat','core',67,19,[0,4,16],35],
  ['swords','sabers',0,0,[0,21,0],31,559,517],['hand','right-arm',-132,9,[-32,100,7],31,540,535],
  ['hanging','napalm',36,18,[0,4.93,39.432],53.3,728,486],
  ['shell-open','napalm',-51,27,[0,4.23,41.75],82.73,726,486,89],
  ['scope','rifle',29,22,[0,14.5,25],42,646,448],
  ['barrel','rifle',51,19,[0,11,49],43,646,426],
  ['baz-cap','bazooka',146,24,[0,3,-69],75,667,448],
  ['magazine','bazooka',94,2,[0,-2,-60.81],61,676,462],
  ['right-rear','right-arm',176,6,[-27,151,1],24],
  ['back-knees','full',180,-3,[0,61,-11],73,812,334],
  ['left-vent','chest',63,2,[17,142,12],18,645,470],
  ['head-curve','head',-39,-14,[0,168,5],28,628,486],
  ['glass','head',1,-8,[0,166,9],19.4,715,518],
  ['window','shield',180,3,[0,33,0],25,676,487],
  ['waist','waist',35,5,[0,106,12],52],['shin','full',78,4,[24,28,0],51,540,647],
  ['shoulder-top','left-arm',82,67,[29.62,158.90,1.15],21.42,692,487],
  ['saber-print','full',6,5,[21.72,179.63,-13.72],11.51,669,483],
  ['helmet-right','head',-124,8,[0,169,0],31,640,540],
  ['chest-high','chest',5,49,[0,151,8],45.6,717,387],
  ['right-vent','chest',-70,2,[-15,143,4.5],43.6,656,558],
  ['bearing','chest',77,10,[14,148,-.75],39.91,661,502],
  ['hatch-side','chest',-33,5,[.22,130,10],39.2,699,542],
  ['pack-right','backpack',-118,-12,[-8,142,-17],33.8,606,568],
  ['pack-left','backpack',119,-12,[8,142,-17],33.8,606,568],
  ['right-top','right-arm',-82,67,[-29.62,158.9,1.15],21.42,692,487],
  ['upper-right','right-arm',-57,6,[-31.17,129.2,1.4],39.67,661,526],
  ['hand-left','left-arm',132,9,[32,100,7],31,540,535],
  ['thighs','full',180,2,[0,82,-4],62,713,452],
  ['leg-left','left-leg',61,6,[22,52,1],47.1,550,872],
  ['calf-right','right-leg',-170,0,[-20,42,-4],41,557,794],
  ['arch','right-foot',62,6,[-24,7,3],46.68,692,471],
  ['heel','right-foot',-174,5,[-27,11,-5],38],
  ['foot-left','left-foot',65,7,[33,10,1],52],
  ['rudder-other','core',-85,11,[0,6,-3],28],
  ['saber-right','full',-6,5,[-21.72,179.63,-13.72],11.51,669,483],
];
// Local registration corrects for the stance change without stretching the print.
// Retain the hardware and blank surface, hide only other layers of lettering.
for(const [ord,yaw,pitch,target,span] of printCameras){
 const {part,key}=checklist[ord-1],p=byKey[part];
 const file='print-'+String(ord).padStart(2,'0');
 cameras.push([file,p.group,yaw,pitch,target,span,576,344,0,{ord,part,key:inEdition(key)}])
}
const [output='artifacts/review',factor='2',...choose]=process.argv.slice(2);
fs.mkdirSync(output,{recursive:true});
const borders=[],spots={};
const repaint=process.env.REPAINT?new Set(process.env.REPAINT.trim().split(/\s+/)):null;
const stampIDs=new Map(checklist.map(({key},i)=>[inEdition(key),i+1]));
for(const [key,view,yaw,pitch,center,span,w=684,h=414,explode=0,slot] of cameras){
 if(choose.length&&!choose.includes(key)&&!(choose.includes(slot?'macro':'overview')))continue;
 root.matrix.identity();root.updateMatrixWorld(true);
 apply({...defaults(),view,explode,gear:key.startsWith('saber-'),stand:false,effects:'hide',decals:(slot?.ord===92||key==='guard')&&!previous?'example':'guide'});
 root.updateMatrixWorld(true);
 const cam={center:V(...center),x:0,y:0,scale:w/span,yaw,pitch};
 if(slot){
   const {ord,part,key:placement}=slot;
   const p=byKey[part];
   const m=p.node.matrixWorld.clone().invert();
   // G14's centre rises by 1.63 mm. Register the axis, not the legend.
   if(ord===85&&!previous)m.premultiply(trans(0,-1.63,0));
   // K8 is offset along the longer tube. Register it at its lower front corner.
   if(ord===89)m.premultiply(previous?trans(0,14.21,41.68):trans(0,17.84,67.469));
   // The two narrow ends are at y=0 (v2) and -6.585 (v3), respectively.
   if(ord===90||ord===91)m.premultiply(trans(0,previous?0:6.585,0)).premultiply(rot(180,0,0));
   root.matrix.copy(m);root.updateMatrixWorld(true);
   for(const a of parts)for(const b of a.node.children){
     if(b.userData.layer&&b.userData.placement!==placement)b.visible=false
   }
   const {matrix,scale,dx,dy}=project(cam,w,h);
   const u=V();
   let margin=Infinity,n=0;
   const bordersXY=[w,w,h,h];
   p.node.traverseVisible(b=>{
     if(!b.isMesh||b.userData.placement!==placement)return;
     const g=b.geometry.attributes.position,view=matrix.clone().multiply(b.matrixWorld);
     for(let k=0;k<g.count;k++){
       u.fromBufferAttribute(g,k).applyMatrix4(view);
       const x=dx+scale*u.x,y=dy-scale*u.y;
       margin=Math.min(margin,x,w-x,y,h-y);n++;
       for(const [j,d] of [x,w-x,y,h-y].entries())bordersXY[j]=Math.min(bordersXY[j],d);
     }
   });
   if(!n&&!(previous&&ord===92))throw Error('Missing transfer '+placement);
   borders.push({ord,placement,n,margin:n?+margin.toFixed(3):null});
   if(n&&process.env.FIT_SHEET)borders.at(-1).xy=bordersXY;
   if(margin<9)console.warn('Check print framing',ord,placement,margin);
 }
 if(!slot&&sceneForPrint.includes(key)){
   // Localise from visible pigment in the same scene that produces
   // the comparison, so orthographic fitting and hidden faces agree.
   const mask=new Uint8Array(w*h);
   raster(root,cam,w,h,{stampIDs,mask,pickOnly:true,fast:true});
   for(let [i,scene] of sceneForPrint.entries()){
     if(scene!==key)continue;
     let x0=w,x1=0,y0=h,y1=0,count=0;
     for(let j=0;j<mask.length;j++)if(mask[j]===i+1){
       let x=j%w,y=Math.floor(j/w);
       x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x+1);y1=Math.max(y1,y+1);count++
     }
     if(count<10||x0<3||y0<3||x1>w-3||y1>h-3){
       if(!(previous&&i===91))console.warn('Context',key,i+1,count,x0,x1,y0,y1);
     }
     if(count)spots[i+1]=[w,h,x0,y0,x1,y1,count]
   }
 }
 if(!process.env.FRAME_ONLY&&(!repaint||repaint.has(key)))capture(root,output+'/'+key+'.png',{w,h,cam,factor:+factor,quality:2});
 if(slot?.ord%20===0)console.log('Rendered through',key);
}
if(!choose.length||process.env.FRAME_ONLY||choose.includes('macro')){
 if(Object.keys(spots).length)fs.writeFileSync(output+'/spots.json',JSON.stringify(spots,null,1)+'\n');
 fs.writeFileSync(output+'/camera.json',JSON.stringify(cameras,null,1)+'\n');
 fs.writeFileSync(output+'/margins.json',JSON.stringify(borders,null,1)+'\n');
}
