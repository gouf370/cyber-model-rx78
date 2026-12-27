import {at,hinge,motion,clamp,trans} from './tools.js';
// Hierarchies are stored from the nearest joint toward the root.
// Never integrate incremental rotations. Every pose is evaluated against the same bind transform.
export function compose(m,moves,values){
  for(const q of moves){
    let t=clamp(((values[q.key]??0)-q.from)/(q.to-q.from));
    if(t||q.base)m.premultiply(hinge(q.pivot,q.axis,(q.base||0)+q.angle*t,q.shift.map(n=>n*t)));
  }
  return m;
}
export const which=s=>s===1?'left':'right';
export const armHome=s=>at(s*26.19,151.31,1.13,0,0,s*7.89);
export const armChain=(s,section=2)=>{
 const tag=which(s),upper=motion(tag+'Arm',[0,0,0],'z',s*47);
 const elbow1=motion(tag+'Elbow',[0,-22.68,0],'x',-61);
 const elbow2={...motion(tag+'Elbow',[0,-25.34,0],'x',-57),base:-11.2};
 const list=[elbow2,elbow1,upper].slice(2-section);
 if(section===2)list.unshift(motion(tag+'Twist',[0,0,0],'y',-127*s));
 return list;
};
export const gripPoint=s=>[-s*1.21,-56.5,.13];
export const handMount=(s,values)=>armHome(s).multiply(compose(at(...gripPoint(s)),armChain(s),values));
export const cuffMount=(s,values)=>armHome(s).multiply(compose(at(0,-37.34,-6.76),armChain(s),values));


export const legHome=s=>at(18.37*s,70.24,-1.57,3,s*6,s*9.5,'ZXY');
export const legChain=(s,section=2)=>{
 const tag=which(s);
 const first=motion(tag+'Knee',[0,2.3,0],'x',39);
 const second=motion(tag+'Knee',[0,-2.41,0],'x',54);
 return [second,first].slice(2-section);
};
export const ankle=s=>[s*27.28,16.62,-4.42];
export const footHome=s=>at(27.28*s,0,-4.42,0,8.2*s,0);
export function followKnee(s,values){
 const home=legHome(s);
 return home.clone().multiply(compose(at(0,0,0),legChain(s),values)).multiply(home.invert());
}
