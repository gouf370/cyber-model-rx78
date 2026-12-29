// Read the image left-to-right exactly like the printed diagrams. Keep
// these checks independent of which F13, E5, E6, etc. owns each design.
import assert from 'node:assert/strict';
import {placements} from '../src/geometry/marks.js';
import {defaults,apply} from '../src/rig.js';
import {raster} from '../src/raster.js';
import {fit} from '../src/view.js';

export function compareLayout(root){
 const stampIDs=new Map(placements.map((m,i)=>[m.key,i+1])),views=[];
 function take(view,yaw,pitch=0){
   const w=view==='full'?976:1040,h=view==='full'?1840:view==='shield'?1380:666;
   apply({...defaults(),view,gear:false,stand:false,effects:'hide'});
   const cam=fit(root,w,h,[yaw,pitch],.94),mask=new Uint8Array(w*h);
   raster(root,cam,w,h,{fast:true,pickOnly:true,mask,stampIDs});
   const sample=placements.map(({key,group,id})=>({key,group,id,x:0,y:0,n:0}));
   for(let i=0;i<mask.length;i++)if(mask[i]){
     const v=sample[mask[i]-1];v.x+=i%w;v.y+=Math.floor(i/w);v.n++;
   }
   const centers=sample.filter(v=>v.n>0);
   for(let v of centers){v.x=+(v.x/v.n/w).toFixed(5);v.y=+(v.y/v.n/h).toFixed(5)}
   const checks=[];
   views.push({view,yaw,pitch,w,h,centers,checks});
   function get(family,id){
      const result=centers.filter(q=>q.id===id&&q.group.endsWith(family));
      assert.equal(result.length,1,`${view} ${yaw}° / ${family} / ${id}`);
      return result[0]
   }
   function sequence(family,ids,axis='x'){
     const a=Array.from(ids,id=>get(family,id));
     for(let i=1;i<a.length;i++)assert(a[i-1][axis]<a[i][axis],`${view} ${yaw}° ${family} ${ids} order on ${axis}`);
     checks.push({family,axis,ids});return a
   }
   const absent=id=>{assert(!centers.some(m=>m.id===id),`${view} ${yaw}° should hide ${id}`);checks.push({absent:id})};
   return {get,sequence,absent,checks};
 }
 const front=take('full',0),back=take('full',180);
 for(let image of [front,back]){
    const [i,h]=image.sequence('arm','IH');
    assert(i.x<.4&&h.x>.6,'P.23 shoulders across centreline');
 }
 front.sequence('arm','BH','y');back.absent('B');
 front.sequence('chest','すこ');
 // The paired callouts change sides below the ankle, P.23 rear view.
 const calves=back.sequence('leg','あい'),ankles=back.sequence('foot','いあ');
 for(let i=0;i<2;i++){
   const outer=(i?1:-1);
   assert((calves[i].x-.5)*outer>0&&calves[i].y<ankles[i].y);
   assert((ankles[i].x-calves[i].x)*outer>0,'F2 should lie outboard of the upper calf marking')
 }
 back.sequence('chest','ぬな');
 const sh=take('shield',180);
 sh.sequence('shield','ひふ');sh.sequence('shield','ちふて','y');
 assert(sh.get('shield','て').x>.5);
 const gun=take('rifle',90),revGun=take('rifle',-90);
 gun.get('rifle','F');gun.absent('A');revGun.get('rifle','A');revGun.absent('F');
 const tube=take('bazooka',90),revTube=take('bazooka',-90);
 tube.sequence('bazooka','CGD');tube.absent('B');revTube.get('bazooka','B');
 for(const id of 'CGD')revTube.absent(id);
 const canister=take('napalm',90),revCanister=take('napalm',-90);
 canister.get('napalm','E');revCanister.absent('E');
 const left=take('core',90),right=take('core',-90);
 left.sequence('core','こN');left.absent('M');right.get('core','M');right.absent('N');right.absent('こ');
 const wing=take('core',0,87);
 const wingCodes=views.at(-1).centers.filter(m=>m.id==='た'||m.id==='く').sort((a,b)=>a.x-b.x).map(m=>m.id).join('');
 assert.equal(wingCodes,'たくくた');wing.checks.push({family:'core',axis:'x',ids:wingCodes});
 return views
}
