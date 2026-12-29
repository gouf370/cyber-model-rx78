import {at,hinge,motion,clamp,trans,D,vec} from './tools.js';
// Hierarchies are stored from the nearest joint toward the root.
// Never integrate incremental rotations. Every pose is evaluated against the same bind transform.
// Linked motions take up slack without adding travel twice.
export function travelOf(q,values){
 const t=clamp(((values[q.key]??0)-q.from)/(q.to-q.from));
 if(!q.follow)return t;
 const a=q.followFrom||0,b=q.followTo||100;
 return Math.max(t,clamp(((values[q.follow]||0)-a)/(b-a))*(q.followRate??1))
}
export function compose(m,moves,values){
  for(const q of moves){
    const t=travelOf(q,values);
    const angle=q.track?q.track(t,values):(q.base||0)+q.angle*t;
    if(t||angle)m.premultiply(hinge(q.pivot,q.axis,angle,q.shift.map(n=>n*t)));
  }
  return m;
}
export const which=s=>s===1?'left':'right';
export const armHome=s=>at(s*26.19,151.31,1.13,0,0,s*7.89);
// H29 is on the movable H30 rail, not on the white cover. Local X of
// the arm is tilted, so the translation is transformed back into its basis.
export const crossPin=s=>[17.404*s,150.64,1.13];
export const shoulderAxis=s=>vec(crossPin(s)).applyMatrix4(armHome(s).invert()).toArray();
export const shoulderDraw=6.051, coverDraw=.752;
// The inside edge of F13 sweeps toward B8 on forward lift. Start
// pulling the same H30 slide before it reaches the blue shoulder seam.
export const pitchClearance=s=>({follow:which(s)+'Pitch',followFrom:10,followRate:.284});
// Let the white cover rise with the shoulder for the first few degrees.
export const coverDriver=s=>({key:which(s)+'Shoulder',from:0,to:100,
  follow:which(s)+'Arm',followTo:15,followRate:.184});
export const shoulderShifts=(s,local=false)=>[[which(s)+'Arm',shoulderDraw],[which(s)+'Shoulder',coverDraw]]
 .map(([key,d],i)=>({...motion(key,[0,0,0],'x',0,local?[d*s*Math.cos(7.89*D),-d*Math.sin(7.89*D),0]:[s*d,0,0]),
   ...(!i?pitchClearance(s):coverDriver(s))}));
export const abduction=s=>[motion(which(s)+'Arm',shoulderAxis(s),'z',s*47),...shoulderShifts(s,true)];
export const shoulderSwing=s=>[motion(which(s)+'Pitch',[0,0,0],'x',-68),...abduction(s)];
export const trussLift=2.259;
export const armourAxis=s=>[-4.943*s,4.179+trussLift,0];
export const armourChain=s=>[
  // The independent I18/I19 hinge lets the top stay close to level as
  // the arm settles outwards. Take up this play only as the rail draws.
  motion(which(s)+'Arm',armourAxis(s),'z',-4.03*s,[0,0,0],0,6),
  {...motion(which(s)+'Shoulder',armourAxis(s),'z',s*25.92),...coverDriver(s),base:-7.89*s},
  ...shoulderSwing(s)
];
export const elbowPins=[[0,-20.741,3.755],[0,-27.426,3.755]];
export const armChain=(s,section=2)=>{
 const tag=which(s),upper=shoulderSwing(s);
 const elbow1=motion(tag+'Elbow',elbowPins[0],'x',-85.038);
 const elbow2={...motion(tag+'Elbow',elbowPins[1],'x',-73.228),base:-11.2};
 const yaw=motion(tag+'Twist',[0,-7.742,0],'y',-93*s);
 const counter=motion(tag+'Out',yaw.pivot,'y',32*s);
 const list=[elbow2,elbow1,yaw,counter,...upper].slice(2-section);
 return list;
};
export const wristAxis=s=>[s*2.398,-52.857,0];
export const wristBall=[0,-48.161,0];
export const ballChain=s=>[motion(which(s)+'Tilt',wristBall,'x',17.5),motion(which(s)+'Lean',wristBall,'z',-s*18),...armChain(s)];
export const wristChain=s=>[motion(which(s)+'Wrist',wristAxis(s),'z',s*72),...ballChain(s)];
export const gripPoint=s=>[-s*1.53,-56.531,.21];
export const handMount=(s,values)=>armHome(s).multiply(compose(at(...gripPoint(s)),wristChain(s),values));
export const cuffMount=(s,values)=>armHome(s).multiply(compose(at(0,-37.34,-6.76),armChain(s),values));


// Neutral stance. J3 / J4 stay on PC2. Turn the lower chain on the
// actual vertical peg, not on the world Y axis through the knee.
export const hipHome=s=>at(18.37*s,70.24,-1.57,3,s*6,s*9.5,'ZXY');
export const thighAxis=[0,26.658,-.536],toeOut=20.8;
export const legHome=s=>hipHome(s).multiply(hinge(thighAxis,'y',s*toeOut));
export const kneePins=[[0,4.047,-4.76],[0,-4.07,-4.76]];
export const kneeAngles=[72.5,78];
export const legChain=(s,section=2)=>{
 const tag=which(s);
 const first=motion(tag+'Knee',kneePins[0],'x',kneeAngles[0]);
 const second=motion(tag+'Knee',kneePins[1],'x',kneeAngles[1]);
 // Return the splayed display pose to parallel before the shins pass
 // behind the hips. The second adjustment acts near the full double bend.
 const align=motion(tag+'Knee',thighAxis,'y',-s*toeOut,[0,0,0],0,31);
 const swivel=motion(tag+'Knee',thighAxis,'y',-s*15.987,[0,0,0],38,94);
 return [second,first,align,swivel].slice(2-section);
};
export const ankle=s=>[s*27.28,16.62,-4.42];
export const footHome=s=>at(28.719*s,0,-5.166,0,28.674*s,0);
export function followKnee(s,values){
 const home=legHome(s);
 return home.clone().multiply(compose(at(0,0,0),legChain(s),values)).multiply(home.invert());
}
