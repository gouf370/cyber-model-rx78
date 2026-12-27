// Orthographic cameras are deliberately independent of the edition's outer bounds.
import {build} from '../src/kit.js';
import {defaults,apply} from '../src/rig.js';
import {capture} from './image.js';
import {V} from '../src/geometry/tools.js';
import fs from 'node:fs';
const {root}=build();
const cameras=[
  ['front','full',0,0,[0,90,0],99,526,1040],['back','full',180,0,[0,90,0],99,526,1040],
  ['left','full',90,0,[0,90,0],99,526,1040],['right','full',-90,0,[0,90,0],99,526,1040],
  ['shoulders','full',0,5,[0,147,4],77],['reverse','full',180,5,[0,144,-2],77],
  ['left-armor','left-arm',7,10,[27,151,1],23],['right-armor','right-arm',-7,10,[-27,151,1],23],
  ['upper-left','left-arm',90,6,[30,137,0],43],
  ['face','head',16,3,[0,167,1],33,660,576],['helmet','head',128,6,[0,169,1],31,640,540],
  ['chest','chest',-36,8,[0,139,4],59,720,550],['cockpit','chest',27,-2,[0,135,10],48,720,520],
  ['rear','full',169,2,[0,130,-16],47,618,745],['pack','backpack',149,-20,[0,142,-16],43,640,550],
  ['leg','right-leg',-23,2,[-20,51,0],52,550,840],['calf','left-leg',145,-2,[20,44,0],43,505,800],
  ['foot','right-foot',-65,7,[-28,11,6],51],['cuff','left-foot',174,5,[27,11,0],37],
  ['mark','left-arm',184,6,[27,151,1],24],
  ['rifle','rifle',90,3,[0,11,-5],47],['reverse-gun','rifle',-90,3,[0,11,-5],47],
  ['payload','napalm',72,10,[0,0,35],40],['bazooka','bazooka',90,2,[0,4,-24],81,820,430],
  ['tube','bazooka',-90,4,[0,8,-20],77,820,416],['shield','shield',180,3,[0,24,0],51,540,730],
  ['guard','shield',11,6,[0,0,-3],69,539,913],['fighter','core',16,66,[0,0,9],64,698,566],
  ['rudder','core',85,11,[0,5,5],42],['seat','core',-67,19,[0,4,16],38],
  ['swords','sabers',0,0,[0,21,0],31,559,517],['hand','right-arm',-132,9,[-32,100,7],31,540,535],
  ['hanging','napalm',36,18,[0,.85,36],51,728,486],
  ['shell-open','napalm',-51,27,[0,1,39],72,726,486,69],
  ['scope','rifle',29,22,[0,14.5,25],42,646,448],
  ['barrel','rifle',51,19,[0,11,49],34,646,426],
  ['baz-cap','bazooka',146,24,[0,9,-47],48,667,448],
  ['magazine','bazooka',94,2,[0,-8,-47.5],23,636,462],
  ['right-rear','right-arm',176,6,[-27,151,1],24],
  ['back-knees','full',180,-3,[0,61,-11],73,812,334],
  ['left-vent','chest',63,2,[17,142,12],18,645,470],
  ['head-curve','head',-39,-14,[0,168,5],28,628,486],
  ['glass','head',1,-8,[0,166,9],19.4,715,518],
  ['window','shield',180,3,[0,33,0],25,676,487],
  ['waist','waist',-18,8,[0,106,3],59],['shin','full',78,4,[24,28,0],51,540,647],
  ['shoulder-top','left-arm',82,67,[29.62,158.90,1.15],21.42,692,487],
  ['saber-print','full',6,5,[21.1,177.94,-13.72],11,669,483],
];
const [output='artifacts/review',factor='2',...choose]=process.argv.slice(2);
fs.mkdirSync(output,{recursive:true});
for(const [key,view,yaw,pitch,center,span,w=684,h=414,explode=0] of cameras){
 if(choose.length&&!choose.includes(key))continue;
 apply({...defaults(),view,explode,gear:key==='saber-print',stand:false,effects:'hide'});
 let cam={center:V(...center),x:0,y:0,scale:w/span,yaw,pitch};
 capture(root,output+'/'+key+'.png',{w,h,cam,factor:+factor,quality:2});
}
if(!choose.length)fs.writeFileSync(output+'/camera.json',JSON.stringify(cameras,null,1)+'\n');
