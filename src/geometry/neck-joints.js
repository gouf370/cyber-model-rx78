// Two spherical seats on H14 and the transverse pin on H12, manual 3-1 / 3-3.
// Coordinates are relative to the assembled head. Travel is an estimate.
import {clamp,motion} from './tools.js';
import {hgt} from './foil.js';
export {hgt};
export const lift=.804,upperCentre=-4.511,lowerCentre=-13.417;
export const forkSeat=[0,-5.986,5.131];
export const forkPin=[0,lift+hgt*forkSeat[1],forkSeat[2]];
export const looseAngle=-45.5;
const turn=29;
// Conservative A5 clearance measured against the chin and helmet skirts
// at successive yaw angles. Interpolate both limits, keeping level at 50%.
const limits=[
 // |yaw|, up, down
 [0,14.45,6.65],[2,12.82,6.65],[5,10.56,6.65],[8,8.83,6.65],
 [12,6.93,6.65],[16,5.42,6.65],[18,4.94,6.65],[19,4.68,6.5],
 [20,4.52,6.08],[21,4.36,4.65],[22,4.22,3.25],[23,4.11,2.51],
 [24,3.93,1.89],[25,3.79,1.63],[29,3.31,1.59]
];
export function neckAngle({head=0,headPitch=50}={}){
 const yaw=turn*clamp(Math.abs(head)/100);
 const f=1-clamp(headPitch/100)*2, k=f>0?2:1;
 const i=limits.findIndex((v,i)=>i&&yaw<=v[0]);
 const a=limits[i-1],b=limits[i];
 return f*(a[k]+(b[k]-a[k])*(yaw-a[0])/(b[0]-a[0]))
}
const share=.861;
export const neckTrack=joint=>(t,v)=>{
 const pitch=neckAngle(v);
 if(joint==='fork')return v.releaseFork?looseAngle:-.59*share*pitch;
 return (joint==='lower'?1-share:share)*pitch
};
function pitch(joint,pivot){
 return {...motion('headPitch',pivot,'x',0),solver:['neck',joint],track:neckTrack(joint)}
}
export function neckChain(part='helmet'){
 const yaw={...motion('head',[0,lowerCentre,0],'y',turn*2,[0,0,0],-100,100),base:-turn};
 const chain=[pitch('lower',[0,lowerCentre,0]),yaw];
 if(part!=='post')chain.unshift(pitch('upper',[0,upperCentre,0]));
 if(part==='fork')chain.unshift(pitch('fork',forkPin));
 return chain
}
