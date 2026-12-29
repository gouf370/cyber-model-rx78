// 7(1–6). The arch and the short toe fold about separate axes. Both
// rods at the front share a ball, and the other pair is behind the ankle.
import {factory,sides,motion} from './tools.js';
import {footHome,which} from './joints.js';
import {ankle,ankleHome,bootBall,ankleTravel,cuffAxis} from './ankle.js';
import {skeleton,frontPin,rearPin,lastPin} from './sole.js';
import {redShoe,uppers} from './shoes.js';
import {guards} from './cuffs.js';

export const arches={arch:21.085,toe:-24.817,heel:21.173,cuff:-16.892,lift:-10.908,rearPitch:10.852,rearHeel:11.346};
export function feet(){
 for(let s of sides){
   const key=which(s),rest=footHome(s),name=key+'-foot';
   const ankleTurn=motion(key+'Ankle',bootBall,'x',ankleTravel);
   const ankleBase=[ankleTurn];
   const guard={...motion(key+'Cuff',cuffAxis,'x',arches.cuff),base:arches.lift};
   const arch=motion(key+'Arch',frontPin,'x',arches.arch);
   const heel=motion(key+'Heel',rearPin,'x',arches.heel);
   const toe=motion(key+'Toe',lastPin,'x',arches.toe);
   const P=factory(name,ankleHome(s)),S=factory(name,rest,ankleBase);
   const H=factory(name,rest,[heel,...ankleBase]),F=factory(name,rest,[arch,...ankleBase]);
   const T=factory(name,rest,[toe,arch,...ankleBase]);
   const G=factory(name,ankleHome(s),[guard]);
   skeleton(S,H,F,T);
   redShoe(s,H,F,T);
   uppers(H,F);
   ankle(s,P,S,ankleTurn);
   // The rear clip and the front hoop seat on the same axle. The
   // clearance under the shin is shared by the two movements of the
   // sole. Estimate F2's follow-through, without distorting the clip.
   const R=factory(name,ankleHome(s),[
      motion(key+'Ankle',cuffAxis,'x',arches.rearPitch),
      motion(key+'Heel',cuffAxis,'x',arches.rearHeel)
   ]);
   guards(s,G,R);
 }
}
