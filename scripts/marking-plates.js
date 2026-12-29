// Individual renders for a searchable / printable checklist. The interactive
// viewer keeps every neighbouring mark. The print version only shows the active
// film on the same assembly so an adjacent transfer is never cut in half.
import fs from 'node:fs';
import {build} from '../src/kit.js';
import {apply,defaults} from '../src/rig.js';
import {byKey,parts,groupMap} from '../src/inventory.js';
import {placements} from '../src/geometry/marks.js';
import {markCamera} from '../src/mark-view.js';
import {capture} from './image.js';
const dir=process.argv[2]||'artifacts/print';
fs.mkdirSync(dir,{recursive:true});
const {root}=build(),w=520,h=302;
const order=[],selected=new Set(process.argv.slice(3).map(Number));
if([...selected].some(n=>!placements[n-1]))throw Error('Unknown position number');
for(const [i,m] of placements.entries()){
 const n=String(i+1).padStart(2,'0');
 apply({...defaults(),view:m.group,decals:m.example?'example':'guide',mark:m.key,stand:false,effects:'hide'});
 for(const p of parts)for(const a of p.node.children){
   if(a.userData.layer&&a.userData.placement!==m.key)a.visible=false;
 }
 const cam=markCamera(m,w,h,[0,0,0,0],null,true);
 if(m.id==='イ'||m.id==='ウ')cam.scale=w/7.7;
 if(m.id==='ア')cam.scale=w/16.3;
 const file=dir+'/'+n+'.png';
 if(!selected.size||selected.has(i+1)||!fs.existsSync(file))capture(root,file,{w,h,cam,factor:2,quality:2});
 order.push({order:n,key:m.key,id:m.id,part:m.part,code:byKey[m.part].code,group:groupMap[m.group].name,layer:m.layer,location:m.location,title:m.name});
 if((i+1)%10===0)console.log(i+1,'of',placements.length);
}
fs.writeFileSync(dir+'/index.json',JSON.stringify(order,null,1)+'\n');
