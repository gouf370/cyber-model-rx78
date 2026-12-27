import {build} from '../src/kit.js';
import {apply,defaults} from '../src/rig.js';
import {capture} from './image.js';
import {groups} from '../src/inventory.js';
import {fit} from '../src/view.js';
import {V} from '../src/geometry/tools.js';
const {root}=build();
let poses={
 head:[21,7],chest:[26,9],core:[39,22],backpack:[151,15],waist:[25,12],
 shield:[28,15,-34],rifle:[68,15,33],bazooka:[70,10,31],napalm:[57,16,15],
 javelin:[20,10,45],sabers:[10,4,-39],hammer:[24,25,38]
};
for(const g of groups){
  let [yaw,pitch,z]=poses[g.key]||g.angle;
  if(g.key.endsWith('leg'))z=g.side==='右'?-23:23;
  if(g.key.endsWith('arm'))z=g.side==='右'?-16:16;
  root.rotation.z=(z||0)*Math.PI/180;
  apply({...defaults(),view:g.key,stand:false});
  capture(root,'static/assets/'+g.key+'.png',{w:152,h:120,bg:null,angle:[yaw,pitch],fill:.94,factor:3,quality:2});
}
root.rotation.z=0;
apply(defaults());
capture(root,'static/assets/cover.png',{w:690,h:910,bg:null,angle:[19,6],fill:.94,factor:2,quality:2});
console.log('Rendered '+groups.length+' previews and transparent cover from the kit geometry.')

