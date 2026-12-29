// Rebuild single-slider end stops from the actual assembled surfaces
// including every optional marking. Step size is the UI increment.
import {build} from '../src/kit.js';
import {actions,defaults,probeState,stage} from '../src/rig.js';
import {weapons,shields,motionMin} from '../src/steps.js';
import {mkdirSync,writeFileSync} from 'node:fs';

const {root}=build();
const base=defaults(),result={},log={};
let count=0,hits=0;
const selected=new RegExp(process.argv[2]||'.');
for(const weapon in weapons)for(const shield in shields)for(const carry of ['hand','hip','shield']){
 if(weapon==='dual'&&shield==='arm'||carry==='hip'&&!['rifle','bazooka'].includes(weapon)||carry==='shield'&&(weapon!=='rifle'||shield==='none'))continue;
 const config=[weapon,carry,shield].join('/');
 if(!selected.test(config))continue;
 const s={...base,weapon,shield,carry};
 const origin=stage(s).values;
 const obstacle=probeState(s);
 if(obstacle)throw Error('Neutral contact '+config+' '+obstacle.map(p=>p.key));
 const stops={},audit={};
 for(const key of new Set(actions(s))){
   const low=motionMin(key),centre=origin[key]??0;
   let left=low,right=100,before,after,contacts=0;
   for(let i=low;i<=100;i++){
     const cross=probeState({...s,motions:{[key]:i}});
     count++;
     if(!cross)continue;
     contacts++;hits++;
     if(i<centre&&i>=left){left=i+1;before=cross.map(p=>p.key)}
     if(i>centre&&i<=right){right=i-1;after=cross.map(p=>p.key)}
     if(i===centre)throw Error('Contact at origin '+config+' '+key+' '+cross.map(p=>p.key));
   }
   if(contacts)stops[key]=[left,right,before,after];
   audit[key]=[101-low,contacts]
 }
 console.log(config,count,hits,Object.entries(stops).map(([k,[a,b]])=>k+'@'+a+'-'+b).join(' '));
 result[config]=stops;log[config]=audit;
}
mkdirSync('artifacts',{recursive:true});
writeFileSync('artifacts/'+(process.argv[3]||'strokes')+'.json',JSON.stringify({count,hits,result,log},null,1)+'\n')
