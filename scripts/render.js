import {build} from '../src/kit.js';import {defaults,apply} from '../src/rig.js';
import {capture} from './image.js';import {groups,parts} from '../src/inventory.js';
const [view='full',angles='0,26,90,180',opts='{}',w=520,h=530,folder='artifacts'] = process.argv.slice(2);
console.time('build');const {root,stats}=build();console.timeEnd('build');console.log(stats,parts.filter(p=>p.node).length);
let o=JSON.parse(opts);const state={...defaults(),view,...o};apply(state);
if(o.show)for(let g of groups)g.node.visible=o.show.includes(g.key);
if(o.hide)for(let p of parts)if(o.hide.includes(p.key))p.node.visible=false;
for(let i of angles.split(',')){
 let [yaw,pitch=3]=i.split(':').map(Number);
 console.time(i);capture(root,folder+'/'+view+'-'+i.replace(':','_')+'.png',{w:+w,h:+h,angle:[yaw,pitch],...o});console.timeEnd(i);
}
