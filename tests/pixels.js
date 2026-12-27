import assert from 'node:assert/strict';
import {groupMap,parts,groups,byKey} from '../src/inventory.js';
import {apply,defaults,shown} from '../src/rig.js';
import {raster} from '../src/raster.js';
import {fit,projectPoint} from '../src/view.js';
import {Vector3} from 'three';
const sig=a=>Array.from(a).reduce((sum,n)=>(sum+Math.imul(31,n))>>>0,0);
const count=(a,k)=>a.reduce((n,j)=>n+(j===k),0);
export function runPixelChecks(root){
 let isolated=0,minimum=Infinity,groupViews=0;
 function render(s,angle,w=225,h=245,options={}){
   apply({...defaults(),...s});
   let cam=fit(root,w,h,angle,.9);
   const check=raster(root,cam,w,h,{fast:true,...options});return {...check,cam}
 }
 for(let p of parts){
   const pixels=render({part:p.key,only:true},groupMap[p.group].angle,112,112);
   const ids=new Set(pixels.pick);ids.delete(0);
   assert.deepEqual([...ids],[p.idx],p.key+' isolated hit');
   let n=count(pixels.pick,p.idx);
   minimum=Math.min(n,minimum);assert(n>=5,p.key+' screen coverage');isolated++;
 }
 let reachable=new Set(),tables=[];
 for(let g of groups){
   let unique=new Set();
   for(let explode of [0,50,100]){
     for(let angle of [g.angle,[-57,26],[133,-18],[174,6]]){
        let img=render({view:g.key,explode},angle);
        const ids=new Set(img.pick);ids.delete(0);
        assert(ids.size);
        for(let id of ids){
           let p=parts[id-1];assert(shown(p),'hidden ID '+id);
           if(p.group===g.key){reachable.add(id);unique.add(id)}
        }
        groupViews++;
     }
   }
   let masked=g.parts.filter(p=>!unique.has(p.idx)).map(p=>p.key);
   tables.push({group:g.key,reachable:unique.size,instances:g.parts.length,masked});
 }
 let {pick,cam}=render({view:'head'},[0,0],401,375);
 const front=['D15','A18','D17','C4','C5','D19','D20'];
 for(let code of front)assert(count(pick,byKey['head-'+code.toLowerCase()].idx)>0,code+' visible front');
 const left=byKey['head-d19'].idx,right=byKey['head-d20'].idx;
 const meanX=id=>{
   let x=0,n=0;for(let i=0;i<pick.length;i++)if(pick[i]===id){x+=i%401;n++}
   return x/n
 };
 assert(meanX(left)>meanX(right),'machine left faces viewer right');
 const before=render({view:'head'},[180,0],401,375);pick=before.pick;
 assert(meanX(left)<meanX(right),'machine left at rear');
 const glass=byKey['core-c1'];
 const close=render({view:'core',stand:false},[35,33],431,313);
 const noCanopy=render({view:'core',stand:false,hidden:new Set([glass.key])},[35,33],431,313);
 let behind=0,near=0;
 for(let i=0;i<close.pick.length;i++){
    if(close.pick[i]!==glass.idx)continue;
    near++;
    if(noCanopy.pick[i]){assert(close.depth[i]>noCanopy.depth[i]-.0001);behind++}
 }
 assert(near>35&&behind>25&&noCanopy.pick.every(p=>p!==glass.idx));
 let phases=[];
 for(let mode of ['plain','foil','sticker','transfer','guide']){
   let head=render({view:'head',decals:mode},[18,6],305,301);
   let arm=render({view:'left-arm',decals:mode},[15,7],245,408);
   phases.push(sig(head.data)+sig(arm.data))
 }
 assert.equal(new Set(phases).size,5,'markings');
 const modes=[{},{wire:true},{metal:true},{light:-55},{light:55},{select:byKey['head-d17'].idx}].map(option=>sig(render({view:'head'},[22,7],220,230,option).data));
 assert.equal(new Set(modes).size,modes.length);
 let x=render({view:'shield'},[178,6]),y=render({view:'shield'},[0,5]);
 assert(count(x.pick,byKey['shield-i29'].idx)>0);
 assert(count(y.pick,byKey['shield-a21'].idx)>0);
 const results={isolated,minimumPixels:minimum,groupViews,reachable:reachable.size,transparentCover:near,behindCanopy:behind,tables};
 console.log('Pixel checks:',isolated,'isolated hits, min.',minimum,'pixels.',groupViews,'group views,',reachable.size,'reachable across group views.',behind,'under glass.');
 console.log('Not exposed in this sample:',tables.flatMap(t=>t.masked).join(', ')||'none');
 return results
}
