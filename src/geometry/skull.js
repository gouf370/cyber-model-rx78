// Head frame. Photographs of the two halves laid out on a grid, the separate
// H12 fork and the rear of A19 give the width and spacing. Hidden seat depths,
// bearing openings and the division of unseen interior walls are inferred.
import {loft,shape,side,box,ball,oval,sides,sub,clamp,D} from './tools.js';
import {panel,mix,turn,spline,span} from './panels.js';
import {dowel,mountY} from './face.js';
import {liners} from './helmet.js';

import {hgt,lift,upperCentre,lowerCentre,forkSeat,neckChain} from './neck-joints.js';
export {hgt,lift,upperCentre,lowerCentre};
export const pivotY=168+upperCentre;
export const topRadius=2.166,baseRadius=2.48;
export function neck(P){
 const post=neckChain('post');
 let p=P('H14',[0,-12,0],{motion:post,joint:'上球接 H15 / H16，下球接 PC3。横台两端滑入 G6 内侧的窄槽'});
 ball(p,'graphite',0,upperCentre,0,topRadius,topRadius,topRadius,36);
 // The large lower ball has a circular recess (rw34). The far end
 // is hidden. Keep the outer bearing radius unchanged at the opening.
 const cap=span(27).slice(1).map(t=>{
    const a=(-90+151.9*t)*D;
    return [baseRadius*Math.cos(a),baseRadius*Math.sin(a)]
 });
 turn(p,'graphite',[0,lowerCentre,0],[0,0,-1],[[0,-baseRadius],...cap,
   [1.093,2.199],[1.029,2.192],[.971,2.148],[.917,2.062],[.873,.203],[.796,.106],[0,.106]],44);
 turn(p,'graphite',[0,0,0],[0,1,0],[[0,-11.917],[1.109,-11.917],[1.115,-10.912],[1.246,-10.711],
   [1.85,-10.622],[1.973,-10.471],[1.966,-7.774],[1.719,-7.633],[1.115,-7.584],
   [1.072,-5.949],[0,-5.949]],32);
 // Broad transverse bar with the open cheeks and two narrower
 // stepped keys visible in the view from below (ks3683).
 const frame=[[-3.902,-10.946],[3.902,-10.946],[4.082,-10.738],[4.031,-8.018],
   [3.744,-7.687],[0,-7.496],[-3.744,-7.687],[-4.031,-8.018],[-4.082,-10.738]];
 const windows=sides.map(s=>[[.867,-10.434],[3.526,-10.434],[3.443,-8.443],
   [3.309,-8.271],[.872,-8.128]].map(([x,y])=>[s*x,y]));
 shape(p,'graphite',frame,0,3.194,.071,windows);
 box(p,'graphite',0,-9.269,0,7.775,.661,3.282,.057);
 for(let s of sides){
    box(p,'graphite',s*4.191,-9.388,0,.702,3.158,1.006,.067);
    box(p,'graphite',s*3.835,-9.33,0,.492,3.219,2.298,.082)
 }
 p=P('G6',[0,-7,-5],{inside:true,motion:post,joint:'较高的开口朝前，上缘中央有缺口，双杆从上方穿入'});
 // Lower lip, waist, shoulders. G6 is deepest in front of H14.
 // The top edge comes up to the back of the chin, with a central dip.
 const bands=[
   // y, half width, rear and front z, clipped corners
   [-11.534,5.234,-4.082,4.974,1.927],
   [-11.434,5.278,-4.16,5.024,1.941],
   [-10.596,5.407,-4.291,5.161,2.051],
   [-10.293,5.456,-4.389,5.287,2.082],
   [-10.063,5.513,-4.444,5.575,2.09],
   [-9.711,5.617,-4.518,5.956,2.054],
   [-9.56,5.681,-4.528,6.055,2.066],
   [-8.726,5.645,-4.486,6.099,1.991],
   [-7.522,5.443,-4.371,6.187,1.828],
   [-7.302,5.372,-4.349,6.211,1.826],
   [-7.229,5.299,-4.263,6.153,1.792]
 ];
 function ring([y,w,r,f,c],wall=0){
    const a=clamp((y+8.738)/1.509),b=clamp((y+9.56)/2.331);
    const u=w-wall,v=r+wall,z=f-wall,k=c-wall*.55;
    const half=[[0,v],[u-k-.1,v],[u-k+.038,v+.041],[u-.036,v+k-.042],[u,v+k+.069],
      [u,-.345],[u-.018,-.262],[u-.018,-.196],[u,-.115],[u,z-k-.078],[u-.044,z-k+.044],
      [u-k+.049,z-.04],[u-k-.083,z],[1.591,z],[1.463,z],[1.29,z],[1.168,z],[0,z]];
    const outer=half.map(([x,t],j)=>{
       const rise=.549*a*clamp((t-3.217)/3.013);
       const cut=j>=16?1.297:j===15?1.2:j===14?.064:0;
       return [x,y+rise-cut*b,t]
    });
    return outer.concat(outer.slice(0,-1).reverse().map(([x,y,z])=>[-x,y,z]))
 }
 const outer=bands.map(line=>ring(line));
 panel(p,'graphite',outer,{back:bands.map(line=>ring(line,.662)),flat:true});
 for(let s of sides){
   for(let z of [-.949,.949]){
     box(p,'graphite',s*4.511,-9.599,z,.626,4.026,.728,.061)
   }
   box(p,'graphite',s*4.48,-7.594,0,.704,.35,2.017,.054)
 }
}
// Both halves clasp the smaller ball. Cancel the assembly's y datum on the
// socket itself, so it stays circular even in an exploded close-up.
function bearing(p,f){
 const pose=sub(p,[0,(upperCentre-lift)/hgt,0]);pose.scale.y=1/hgt;
 const capAndLip=[[0,3.079],[1.504,3.079],[2.327,2.713],[2.947,1.958],[3.205,.736],
   [3.208,-.897],[2.964,-1.543],[2.607,-1.997],[1.654,-1.997],[1.581,-1.762],
   ...span(17).map(t=>{let a=(-44.23+130.83*t)*D;return [2.213*Math.cos(a),2.213*Math.sin(a)]}),
   [0,2.213]];
 const g=capAndLip.map(([r,y])=>span(24).map(t=>[r*Math.cos(t*Math.PI),y,f*(.032+r*Math.sin(t*Math.PI))]));
 panel(pose,'carbon',g,{flip:f>0});
 for(let i of [0,24]){
   const a=g.map(row=>row[i]),outline=a.map(([x,y])=>[x,y]);
   shape(pose,'carbon',outline,f*.069,.06)
 }
}
function fore(p){
 bearing(p,1);
 const eye=s=>oval(1.892,1.945,2,29).map(([x,y])=>[s*dowel+x,mountY+y]);
 const face=[[-4.117,-4.295],[-3.808,-4.749],[3.808,-4.749],[4.117,-4.295],
    [4.117,2.656],[3.647,3.053],[-3.647,3.053],[-4.117,2.656]];
 shape(p,'graphite',face,4.656,2.47,.045,sides.map(eye));
 box(p,'carbon',0,-2.784,3.084,7.39,2.424,.61,.087);
 box(p,'graphite',0,.296,1.762,8.462,6.074,3.249,.132);
 // Central hook and the two seats behind the horizontal bar of H12.
 // Their unseen shoulders are estimated from the ends in the loose-part view.
 side(p,'graphite',[[3.597,-7.884],[5.466,-7.831],[5.873,-7.521],
    [5.932,-6.976],[5.616,-7.101],[5.222,-7.212],[3.513,-7.186]],0,1.942,.061);
 // The two broad rails arch around a lower centre channel under C5.
 const rail=spline([[.288,5.664],[1.052,6.138],[2.426,6.292],
   [3.493,5.996],[4.521,5.493],[5.465,4.71],[6.385,3.64],[7.01,2.725],
   [7.47,1.882],[7.838,.971]],3);
 const crown=rail.map(([z,y],i)=>{
   const x=2.572+.362*clamp((z-.276)/1.995)-.43*clamp((z-5.985)/1.833);
   const row=[[0,y-.631],[.891,y-.61],[1.227,y-.511],[1.368,y-.438],
     [1.445,y-.092],[1.501,y+.013],[1.651,y+.059],
     [2.109,y+.036],[2.291,y-.051],[2.33,y-.174],
     [2.433,y-.241],[x-.066,y-.538],[x,y-.81]];
   return row.slice(1).reverse().map(([x,h])=>[-x,h,z]).concat(row.map(([x,h])=>[x,h,z]))
 });
 panel(p,'graphite',crown,{flip:false,back:([x,y,z])=>{
    const q=clamp((z-3.275)/4.51);
    return [x*.936,2.965-2.244*q-.184*Math.abs(x),z-.047-.633*q]
 }});
 // Narrow land under the clear optic, with an exposed central tongue.
 side(p,'carbon',[[.389,3.157],[.364,5.864],[.907,6.211],[3.08,6.181],
    [4.378,5.689],[5.574,4.474],[6.51,3.391],[6.889,2.681],[6.774,2.509],
    [6.151,2.96],[4.439,4.337],[2.879,3.122]],0,.947,.073);
 box(p,'graphite',0,5.689,1.737,1.242,3.239,1.238,.076);
 side(p,'graphite',[[1.877,5.592],[1.934,6.863],[2.713,7.073],[4.179,7.081],
   [5.68,6.975],[6.824,6.942],[7.055,6.855],[7.046,6.167],[6.479,4.844],
   [5.293,4.235],[4.501,4.561],[3.403,5.616]],0,1.257,.073);
 for(let s of sides){
   const pocket=span(22).map(t=>{
     const a=mix(.061,Math.PI,t),r=1.158;
     return [forkSeat[2]-r*Math.sin(a),forkSeat[1]+r*Math.cos(a)/hgt]
   });
   side(p,'graphite',[[2.791,-7.823],[2.817,-4.306],[5.251,-4.306],...pocket,
      [5.237,-7.661],[4.786,-7.901]],s*1.259,.837,.054);
   side(p,'graphite',[[.108,-5.356],[2.264,-7.731],[2.603,-8.056],[2.678,-7.898],
     [2.671,-4.592],[2.46,1.789],[2.265,3.182],[.12,3.135]],s*4.727,3.611,.061);
   side(p,'graphite',[[.109,2.444],[.112,3.314],[.364,3.247],[3.689,3.335],
      [5.284,3.129],[5.866,2.986],[6.241,2.322],[6.244,1.977],
      [5.865,1.633],[2.156,2.321]],s*4.294,2.418,.048);
   side(p,'graphite',[[.109,-4.245],[.108,1.709],[1.933,1.798],[2.661,1.849],
      [3.114,.978],[3.124,.256],[3.06,-.497],[2.639,-.955],
      [2.487,-6.579],[2.257,-6.701]],s*5.936,1.146,.074);
   box(p,'graphite',s*3.746,-4.13,4.827,.662,1.024,1.841,.087);
   // Thin uprights beside the pins continue past the transverse rod.
   const cheek=[[2.125,2.224],[3.112,2.519],[5.552,2.158],[6.116,1.329],
      [6.158,-1.502],[6.566,-2.541],[6.651,-2.833],[6.155,-6.726],
      [6.014,-6.995],[5.433,-7.031],[3.625,-7.286],[2.157,-6.423]];
   side(p,'graphite',cheek,s*4.517,.872,.051);
   side(p,'graphite',[[2.198,1.891],[4.296,1.984],[4.557,1.402],[4.649,-1.488],
      [4.824,-2.643],[5.094,-6.823],[4.986,-7.059],[3.906,-7.024],
      [2.539,-5.986]],s*5.233,.634,.065);
   side(p,'graphite',[[.184,2.679],[.183,1.083],[.703,.836],[2.522,.859],
      [2.401,1.125],[2.104,2.209],[1.915,2.7]],s*6.289,1.133,.044);
   liners(p,s);
   side(p,'graphite',[[.374,-6.579],[.238,.417],[.568,.877],[1.679,.85],
      [1.884,-2.004],[2.367,-3.751],[2.438,-6.469],[1.781,-6.872],
      [.648,-6.841]],s*8.054,.391,.064);
   side(p,'alloy',[[.67,-6.098],[.66,-.209],[.919,.073],[1.2,.048],
      [1.423,-2.01],[1.976,-3.999],[1.912,-5.585],[1.555,-6.227],
      [.967,-6.251]],s*8.243,.109,.019);
 }
}
function rear(p){
 bearing(p,-1);
 // H16, seen from the rear and from below (gun25, rw34, kg7).
 // The two banks of steps are recessed in the round back. Each ring
 // continues over the centre island and terminates on the split plane.
 const stations=[
  [-7.061,0],[-6.996,0],[-6.862,0],[-6.092,0],[-6.055,-.045],[-5.987,-.324],
  [-5.818,-.465],[-5.641,-.474],[-5.588,-.218],[-5.527,-.153],
  [-5.292,-.153],[-5.211,-.443],[-4.955,-.461],[-4.884,-.181],
  [-4.832,-.123],[-4.579,-.123],[-4.491,-.464],[-4.204,-.466],
  [-4.071,-.14],[-3.885,-.072],[-3.563,-.068],[-3.345,-.089],
  [-2.466,-.65],[-2.189,-.717],[-1.993,-.428],[-1.843,-.182],
  [-1.433,-.181],[-1.36,-.454],[-1.107,-.455],[-1.037,-.156],
  [-.778,-.149],[-.696,-.443],[-.488,-.417],[-.374,-.146],
  [-.113,-.121],[-.045,-.394],[.224,-.404],[.376,-.309],
  [.465,-.041],[.512,0],[.939,0],[1.524,0],[1.715,0],[1.823,0],[1.882,0]
 ];
 const arc=[[0,0],[.009,0],[.017,-.018],[.027,0],[.169,0],[.302,0],
    [.379,0],[.396,.04],[.401,.18],[.416,.92],[.444,1],
    ...span(12).slice(1).map(t=>[mix(.444,1.146,t),1]),
    [1.187,.96],[1.211,.56],[1.239,.15],[1.294,0],[1.421,0],[1.542,0],[Math.PI*.5,0]];
 const section=arc.slice(1).reverse().map(([a,d])=>[-a,d]).concat(arc);
 const polar=(a,y,r=0)=>{
    const d=Math.min(1,Math.abs(y+2.638)/4.514);
    const curve=clamp((y-.712)/1.16),edge=clamp((-6.92-y)/.141)+clamp((y-1.717)/.165);
    const w=8.23-.304*d*d-.324*curve*curve-.089*edge;
    const h=7.017-.458*d*d-.936*curve*curve-.11*edge;
    return [(w+r)*Math.sin(a),y,-.114-(h+r)*Math.cos(a)]
 };
 const outer=stations.map(([y,t])=>section.map(([a,b])=>{
   const radial=b<0?b:b*t;
   const limit=clamp((Math.abs(y+2.753)-2.737)/.714);
   const f=clamp((1.468-Math.abs(a))/.26);
   return polar(Math.sign(a)*(Math.abs(a)+limit*f*.021*Math.max(0,b)),y,radial)
 }));
 const inside=stations.map(([y])=>section.map(([a])=>polar(a,y,-1.523)));
 // Three waist openings on either side of the rear bowl. The
 // centre one is offset aft. The same loops cut the inner wall.
 const hole=(i,j)=>{
    const angle=Math.abs((section[j][0]+section[j+1][0])/2);
    const y=(stations[i][0]+stations[i+1][0])/2;
    return angle>.775&&angle<1.421&&(y> -5.987&&y< -4.579||y> -1.433&&y< -.113)
        ||angle>.424&&angle<.799&&y> -3.563&&y< -2.189
 };
 panel(p,'graphite',outer,{back:inside,hole});
 // Bottom web round the socket, and a closed upper return below D16.
 for(let i of [0,outer.length-1]){
    const back=inside[i];
    const floor=back.map(([x,y,z],j)=>{
       const b=section[j][0],r=i?.128:2.584;
       return [r*Math.sin(b),y+(i?-.033:.024),-.115-r*Math.cos(b)]
    });
    panel(p,'graphite',[back,floor],{flip:!i,back:([x,y,z])=>[x,y+(i?-.464:.554),z]})
 }
 for(let s of sides){
   box(p,'graphite',s*4.589,-1.903,-1.868,1.947,7.152,3.486,.082);
   const u=sub(p,[s*3.783,1.633,-5.058],[0,-s*24,0]);
   shape(u,'graphite',[[-.849,-.743],[-.777,.198],[-.446,.814],[.427,.834],
     [.739,.232],[.821,-.747]],0,.849,.054);
   turn(u,'graphite',[0,.041,0],[0,0,-1],[[0,.351],[.412,.351],[.416,.462],[.371,.576],[.32,.602],[0,.602]],20)
 }
 // Raised central tongue with five sides and a short recessed lip.
 const panelBack=[
   [-4.753,.941,-6.497],[-4.654,1.169,-6.598],[-4.491,1.233,-6.683],
   [-2.336,1.242,-6.777],[-.952,1.211,-6.702],[-.105,.785,-6.536],[.045,.688,-6.423]
 ].map(([y,x,z])=>[[-x,y,z-.467],[-x+.085,y,z-.571],[x-.085,y,z-.571],[x,y,z-.467]]);
 panel(p,'graphite',panelBack,{back:([x,y,z])=>[x,y,z+.525]});
 box(p,'graphite',0,-6.438,-6.63,3.071,1.013,.518,.107);
 box(p,'carbon',0,-6.453,-6.867,2.773,.58,.144,.053);
 // The upper saddle runs round the back of the white fork.
 loft(p,'graphite',[[1.432,12.367,4.878,-2.926,0,.363],
    [1.884,12.289,4.68,-2.979,0,.345],[2.301,11.88,4.451,-3.035,0,.398],
    [2.569,10.798,4.13,-3.173,0,.393],[2.655,10.573,3.977,-3.126,0,.406]]);
 loft(p,'graphite',[[2.518,10.342,4.075,-2.819,0,.276],
    [2.878,10.061,3.749,-2.76,0,.272],[3.294,9.613,3.452,-2.685,0,.247],
    [3.427,9.416,3.296,-2.682,0,.273]]);
 loft(p,'graphite',[[3.24,8.194,1.707,-3.838,0,.219],
   [3.657,7.697,1.594,-3.761,0,.23],[4.926,6.81,1.27,-3.616,0,.218],
   [5.156,6.672,1.279,-3.569,0,.281]]);
 loft(p,'graphite',[[4.981,7.488,3.605,-1.955,0,.274],
   [5.223,7.373,3.719,-1.993,0,.252],[5.863,6.15,3.607,-2.034,0,.216],
   [6.269,4.519,3.392,-1.887,0,.231],[6.478,3.248,3.143,-1.816,0,.187]]);
 for(let y of [2.241,2.953,3.653])box(p,'graphite',0,y,-5.204+(y-2.241)*.444,2.737,.547,.487,.069);
 box(p,'carbon',0,6.486,-2.282,1.506,1.107,1.723,.114)
}
export function skull(P){
 const fork=P('H12',[0,-6,5],{motion:neckChain('fork'),joint:'双杆朝下，横轴卡在 H15 正面下缘，贴近下巴背面'});
 const axle=sub(fork,forkSeat);axle.scale.y=1/hgt;
 turn(axle,'graphite',[0,0,0],[1,0,0],[[0,-3.973],[.749,-3.973],[.999,-3.776],[1.041,-3.088],[1.041,3.088],[.993,3.801],[.743,3.973],[0,3.973]],32);
 for(let s of sides){
   turn(fork,'graphite',[s*2.77,-5.99,5.128],[0,-.946,-.324],[[0,0],[1.018,0],[1.058,.538],[1.047,.901],
     [.926,1.184],[.925,5.54],[.916,5.743],[.858,5.931],[.795,6.056],[.719,6.109],[0,6.109]],32)
 }
 fore(P('H15',[0,0,6],{joint:'双孔接 A19 的红色销柱，头顶两条窄肋分在 C5 两侧'}));
 rear(P('H16',[0,1,-9],{joint:'与 H15 前后夹合，中央半圆缺口夹紧上球头'}))
}
