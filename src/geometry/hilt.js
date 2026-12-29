// D3. Keep the mating plane at y=26.16 for the interchangeable SB1 / D23.
// The compact end and band spacing are read only from the right-hand handle
// of m111_291, checked against the bare front and rear in gundam_57.
import {box} from './tools.js';
export const handleStation=11.316;
import {turn} from './panels.js';
import {stamp} from './marks.js';
import {pocket} from './pocket.js';
export function hilt(p){
  const revolve=(color,profile)=>turn(p,color,[0,0,0],[0,1,0],profile,48);
  // Grip station and groove spacing follow m111_45. Total length is an
  // estimate checked against the centimetre grid in _DSC1583.
  const cuts=[-5.422,-.982,1.021,3.027];
  let rim=[[0,-6.585],[1.268,-6.585],[1.432,-6.565],[1.546,-6.487],[1.628,-6.37],[1.658,-6.17],[1.666,-5.719],[1.711,-5.63],[1.899,-5.558]];
  for(let c of cuts){
    const r=c===cuts[0]?1.905:1.924;
    rim.push([r,c-.087],[r-.034,c-.051],[r-.093,c-.045]);
    revolve('white',rim);
    revolve('off',[[r-.093,c-.045],[r-.126,c-.034],[r-.126,c+.036],[r-.093,c+.045]]);
    rim=[[r-.093,c+.045],[r-.021,c+.053],[1.918,c+.087]]
  }
  const body=revolve('white',[...rim,[1.934,17.952],[1.912,17.985],[1.871,18.016]]);
  // The hand's locating tab seats on the recessed side, facing aft on the rack.
  pocket(body,[0,handleStation,1.927],[0,0,0],1.066,3.947,.882,{radius:.152,wall:'ceramic',floor:'off',
    stations:[[.898,.968,.066],[.863,.949,.934],[.772,.911,1]]});
  // Shallow rectangular moulding toward the emitter, visible on the other side.
  box(p,'white',0,16.253,-1.919,1.231,3.351,.182,.083);
  revolve('off',[[1.871,18.016],[1.854,18.051],[1.86,18.132],[1.925,18.162]]);
  revolve('white',[[1.925,18.162],[2.46,18.163],[2.573,18.204],[2.634,18.388],[2.637,21.126],
    [2.601,21.294],[2.489,21.396],[2.135,21.436],[2.063,21.508],[2.054,22.806],[2.018,22.934],[1.97,22.983],
    [1.569,22.998],[1.53,23.084],[1.508,26.025],[1.465,26.117],[1.393,26.16],[1.116,26.16]]);
  revolve('ceramic',[[1.116,26.16],[1.065,26.128],[1.049,26.017],[1.047,22.314],[.984,22.241],[0,22.24]]);
  stamp(p,'お','收纳时朝前的剑柄末端',[0,-3.098,-1.919],[0,180,180],{wrapX:1.918});
}
