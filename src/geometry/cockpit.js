// Seat cassette. P.7 1(3), 0V7A-series and gundam_11 / 12.
// D11 rotates with the seat. Either the white back plate or the base fills
// the opening in D10. During the quarter turn the opening is exposed.
import {side,sub,box,flat,shape,loft,cyl,tube,rod,ball,oval,sides,motion} from './tools.js';
import {span,turn,panel} from './panels.js';
import {lowerPin} from './canopy.js';
import {pocket} from './pocket.js';
export const seatPin=[0,-.137,25.143];
export const spin=motion('fold',seatPin,'x',-90,[0,0,0],11,30);
function pilot(p){
 // Short seated moulding with raised helmet rim and recessed visor.
 // The feet are absent from D7. Do not scale down a complete standing pose.
 const frame=sub(p,[0,-.468,24.766]);
 loft(frame,'white',[[-.447,1.467,1.414,.167,0,.231],[-.168,1.837,1.49,.04,0,.294],
  [.688,1.634,1.113,-.011,0,.189],[1.747,1.984,1.221,.069,0,.273],
  [2.23,1.742,1.191,.088,0,.3],[2.441,1.238,.994,.133,0,.295]],{n:16});
 cyl(frame,'white',0,2.555,.121,.423,.373,'y',.449,20);
 ball(frame,'white',0,3.131,.171,.771,.756,.72,27);
 const rim=span(13).map(t=>{
   const h=(2*t-1)*1.161;
   return [[.799*Math.sin(h),3.209,.218+.739*Math.cos(h)],
      [.791*Math.sin(h),3.358,.224+.716*Math.cos(h)]]
 });
 panel(frame,'white',rim,{flip:false,back:([x,y,z])=>[x*.936,y-.052,z-.096]});
 ball(frame,'ceramic',0,3.075,.769,.622,.31,.199,18);
 box(frame,'white',0,2.784,.773,.947,.211,.272,.077);
 for(let s of sides){
    cyl(frame,'white',s*.734,3.022,.133,.218,.187,'x',.202,14);
    box(frame,'white',s*.693,1.888,.492,.221,.721,.361,.057,[-17,0,s*17]);
    const shoulder=[s*.979,2.007,.211],elbow=[s*1.228,.783,.833],hand=[s*.919,1.046,1.921];
    rod(frame,'white',shoulder,elbow,.396,.328,14);
    rod(frame,'white',elbow,hand,.339,.226,14);
    ball(frame,'white',...shoulder,.388,.39,.399,14);
    ball(frame,'ceramic',...hand,.297,.322,.299,14);
    const thigh=[s*.507,-.089,.172],knee=[s*.703,.254,1.478];
    rod(frame,'white',thigh,knee,.483,.456,14);
    ball(frame,'white',...knee,.428,.428,.407,16);
    rod(frame,'white',knee,[s*.674,-.41,1.739],.404,.333,14)
 }
 box(frame,'ceramic',0,1.598,.661,.766,.572,.262,.079);
 for(let x of [-.211,.211])box(frame,'white',x,1.616,.798,.166,.371,.061,.024)
}
function occupant(P,driver){
  const [,y,z]=seatPin;
  let p=P('D11',[0,3,15],{motion:driver,joint:'两侧白销卡进 D10，底板和靠背随座椅转动，交替封住舱底方孔'});
  const pan=[[22.156,-3.133],[27.217,-3.133],[27.217,-2.686],[22.624,-2.686],
     [22.624,2.007],[22.156,2.007]];
  side(p,'white',pan,0,4.436,.044);
  for(let s of sides){
    side(p,'white',[[22.231,-2.989],[26.211,-2.989],[26.211,-1.902],
      [26.379,-1.832],[26.379,.426],[26.078,1.138],[24.695,1.139],[24.117,.671],[22.208,.67]],
      s*2.031,.399,.043);
    cyl(p,'white',s*2.437,y,z,.587,.938,'x',.581,28);
    cyl(p,'white',s*2.891,y,z,.527,.098,'x',.53,28);
  }
  p=P('H35',[0,6,17],{motion:driver,inside:true,joint:'座椅嵌进 D11，背靠和下部仪表随白色框架同步转向'});
  box(p,'graphite',0,-1.792,24.856,3.521,1.461,4.277,.186);
  side(p,'graphite',[[22.764,-1.878],[23.642,-1.878],[23.777,.229],
       [23.661,1.962],[23.414,2.363],[22.791,2.363]],0,3.377,.078);
  box(p,'graphite',0,2.496,23.098,1.883,1.33,.626,.149);
  box(p,'iron',0,2.732,23.427,1.529,.742,.218,.069);
  for(let s of sides){
    box(p,'carbon',s*1.431,1.714,23.553,.523,1.324,.753,.116);
    box(p,'iron',s*1.514,-.47,24.391,.491,1.314,1.137,.103);
    box(p,'iron',s*1.489,-.652,25.583,.489,.993,1.094,.093);
    box(p,'carbon',s*1.379,-1.116,26.591,.603,.812,1.433,.13)
  }
  side(p,'graphite',[[26.861,-2.481],[27.367,-2.357],[27.767,.374],[27.472,.498],[27.051,.41],[27.28,-1.122]],
    0,2.317,.079);
  box(p,'iron',0,.281,27.372,1.444,.249,.496,.053);
  p=P('D7',[0,11,19],{motion:driver,joint:'座姿驾驶员放入 H35。模型只到小腿上段，头盔与手套同为白色'});
  pilot(p)
}
export function carriage(P,cockpit){
  const driver=[spin,...cockpit];
  const [,y,z]=seatPin;
  const p=P('D10',[0,-4,13],{motion:cockpit,joint:'两侧孔座扣住 D11，经方孔翻转。后方短柱连接 H40 下轴'});
  const profile=[[19.413,-3.316],[28.179,-3.316],[29.961,1.13],[29.493,1.201],[25.04,1.211],
    [23.53,1.567],[22.23,1.613],[21.58,1.313],[20.16,.91]];
  const aperture=oval(1.503,1.503,2,28).map(([u,v])=>[z+u,y+v]);
  for(let s of sides){
    side(p,'white',profile,2.672*s,.636,.053,[aperture]);
    tube(p,'white',2.674*s,y,z,1.007,.668,.611,'x',28);
    // The bearing is blind from the outer face, a narrow parting line is
    // visible between the sliding return and the white forward cheek.
    side(p,'white',[[19.628,-3.243],[25.154,-3.243],[25.064,1.183],[23.472,1.504],[22.20,1.516],[20.204,.86]],
       s*3.038,.12,.027);
    side(p,'white',[[25.292,-3.243],[28.151,-3.243],[29.918,1.092],[25.171,1.178]],
       s*3.038,.12,.028);
    tube(p,'white',s*1.948,lowerPin[1],lowerPin[2],.829,.44,.81,'x',26);
    box(p,'white',s*2.237,-1.503,20.392,.285,.736,.745,.057);
    box(p,'ceramic',s*2.293,-2.352,20.621,.337,1.516,1.33,.087);
  }
  // Frame behind the opening and the long lateral sills. Neither passes
  // through the middle of the seat or the console when the frame turns.
  box(p,'white',0,-3.067,20.644,5.448,.571,2.443,.119);
  for(let s of sides)box(p,'white',s*2.489,-3.083,24.724,.37,.501,6.437,.043);
  occupant(P,driver);
}
