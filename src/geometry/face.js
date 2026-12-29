import {formed} from './lens-pad.js';
// p.10, steps 3(1)–(3). The red part has two dowels on its back.
// Its upper edge sits below the two eye facets. Use the actual top row of
// D17 for the lower edge so the central facet and its two recesses remain.
import {rings,loft,sub,shape,mark,side,box,sides,D,clamp} from './tools.js';
import {panel,between,mix,span,turn} from './panels.js';
import {pocket} from './pocket.js';
import {facet} from './facet.js';
import {brim} from './helmet-profile.js';
import {burnish} from './marks.js';
export const dowel=2.257,mountY=-2.79;
// The foil die line, measured independently of the black waste on the
// sheet. The two gold pentagons are set within it, folded at the bridge.
import {sill,slope,eyeWidth,eyeBottom,eyeTop,goldFacet,returnEdge,unfoldEye} from './foil.js';
const yOf=x=>{
 const end=sill.findIndex(([u])=>u>=x);
 if(end<1)return x===0?sill[0][1]:sill.at(-1)[1];
 const [a,b]=sill[end-1],[c,d]=sill[end];
 return mix(b,d,(x-a)/(c-a))
};
const depth=x=>10.972-Math.tan(slope*D)*Math.abs(x);

export function jaw(p){
 const edge=maskRows().at(-1);
 const lower=edge.map(([x,y,z])=>[x,y+.064,z-.062]);
 const upper=lower.map(([x])=>[x,yOf(Math.abs(x))-.072,depth(x)-.022]);
 // Keep a crease at the bridge and each eye corner, while sharing
 // normals inside each red facet. The foil crease stays independent.
 const mid=(upper.length-1)/2;
 const folds=[0,mid-4,mid-1,mid,mid+1,mid+4,upper.length-1];
 for(let j=1;j<folds.length;j++){
   const rows=[lower,lower.map((a,i)=>between(a,upper[i],.14)),upper]
     .map(line=>line.slice(folds[j-1],folds[j]+1));
   panel(p,'red',rows,{flip:true,back:([x,y,z])=>[x*.985,y,z-.536]})
 }
 // A raised frame, three internal lands and a chevron under the
 // bridge (ks3680, ks3682). Return the entire relief into A19, with
 // the red backing just in front of the clear tongue of C4.
 const bands=[[-5.829,.02],[-5.72,.139],[-5.494,.139],[-5.417,.014],
    ...[-5.077,-4.627,-4.164,-3.702].flatMap(y=>[[y-.152,0],[y-.082,.072],[y+.059,.074],[y+.135,0]]),
    [-3.374,0],[-3.293,.094],[-3.146,.096],[-3.07,.055]];
 const web=bands.map(([y,r])=>{
   const t=clamp((y+5.773)/.938);
   const height=clamp((y+3.718)/.588);
   const section=[[0,r],[1.116,r],[1.202,r+.007],[1.243,.067+.339*r],[1.286,.122+.18*r],[1.515,.109],
     [1.589,.055],[1.618,-.063]].map(([a,v])=>{
      const x=a*(.891+.109*t),ridge=height*(.43-.269*x);
      const z=10.237+(y+2.753)*.187-.142*x;
      return [x,y+ridge,z+v+.103*ridge]
   });
   return section.slice(1).reverse().map(([x,y,z])=>[-x,y,z]).concat(section)
 });
 const seat=web.at(-1).map(([x])=>{
   const t=Math.abs(x);
   const [a,b,c]=t<=1.146?between(lower[mid],lower[mid+1],t/1.146)
      :between(lower[mid+1],lower[mid+2],(t-1.146)/(lower[mid+2][0]-1.146));
   return [x,b+.083,c-.409]
 });
 web.push(web.at(-1).map((v,i)=>{
    const [x,y,z]=between(v,seat[i],.673);
    return [x,y,z-.139]
 }),seat);
 panel(p,'red',web,{flip:true,back:([x,y,z],i)=>{
   const t=clamp((i-(web.length-4))/3);
   return [x*.975,y,z-mix(.201,.333,t)]
 }});
 // Open-backed chin with relief behind the clear eye key. The two holes
 // that locate these pins are moulded in H15. Distances are estimates from
 // the grid in the photo and the disassembled face in the build article.
 for(let s of sides){
   turn(p,'red',[s*dowel,mountY,0],[0,0,1],[[0,3.956],[.676,3.956],[.787,4.058],
      [.839,4.133],[.853,6.34],[.969,6.452],[0,6.452]],28);
   const strut=sub(p,[s*1.563,0,0]);
   side(strut,'red',[[6.116,-2.516],[6.116,-4.2],[6.67,-5.52],[8.301,-5.986],
     [9.561,-3.43],[9.27,-2.781],[9.052,-2.382]],0,1.889,.054);
   side(p,'red',[[6.132,-2.567],[6.132,-4.325],[6.488,-4.734],[6.695,-3.378],
     [7.736,-2.685],[7.883,-2.454]],s*2.851,1.321,.04);
   for(let [y,end] of [[-3.876,7.522],[-5.267,7.059]]){
     const bar=span(5).map(t=>{
       const x=s*mix(1.457,3.445,t);
       const z=mix(y< -5?9.316:9.625,end,t);
       const v=y-.158*Math.sin(t*3.14)+.066*t;
       return [[x,v-.273,z],[x,v-.223,z+.036],[x,v+.213,z+.046],[x,v+.273,z]]
     });
     panel(p,'red',bar,{flip:s<0,back:([x,y,z])=>[x,y,z-.487]})
   }
   box(p,'red',s*1.01,-3.614,9.537,.342,.525,.376,.039);
   box(p,'red',s*.913,-4.689,8.599,.72,2.669,.726,.099)
 }
 box(p,'red',0,-5.365,8.565,2.878,1.067,1.585,.129);
 // Short split at the rear of the chin. The two narrow edges continue back
 // past the white mask but the top clears both sides of the centre notch.
 for(let s of sides)side(p,'red',[[7.869,-9.855],[7.853,-6.19],[7.119,-5.397],[7.583,-4.631],
   [8.755,-4.581],[9.345,-6.706],[9.432,-9.934]],s*.545,.621,.057);
 // The chin projects furthest near mid-height (kg5), well behind
 // the tip of the brow. The lowest flat returns towards the H12 fork.
 const lowerChin=[
  [-10.729,1.604,1.358,8.72,0,3.8],[-10.664,2.062,1.683,8.799,0,3.86],
  [-10.495,2.427,2.089,8.891,0,4.04],[-10.231,2.594,2.492,9.06,0,4.19],
  [-9.715,2.727,2.934,9.238,0,4.33],[-9.136,2.784,3.184,9.337,0,4.52],
  [-8.912,2.753,3.284,9.371,0,4.69],[-8.753,2.706,3.309,9.376,0,4.73],
  [-8.596,2.658,3.319,9.358,0,4.8],[-8.483,2.603,3.289,9.326,0,4.81],
  [-7.12,1.963,2.803,9.001,0,4.64],[-6.853,1.825,2.716,8.901,0,4.32],
  [-6.762,1.718,2.671,8.845,0,4.26],[-6.67,1.593,2.519,8.746,0,4.14],
  [-6.621,1.413,2.469,8.731,0,4.07],[-6.578,1.063,2.325,8.608,0,3.91],
  [-6.512,.915,2.089,8.409,0,3.77]];
 loft(p,'red',lowerChin,{n:40})
}
function maskRows(){
 // Centre, edge of slot or chin, curved reveal and fold towards the ear.
 // Rows along the front of D17. The fine recess follows the curve on
 // either side of the chin, fading before both ends. It is moulded into
 // the part, regardless of whether it is panel-lined in a photograph.
 const guides=[
  [-9.184,1.502,8.804,1.858,8.554,1.982,8.293,-9.163],
  [-9.031,1.466,9.018,1.989,8.757,2.264,8.167,-8.99],
  [-8.146,1.342,9.49,2.317,9.122,3.236,7.898,-8.133],
  [-7.189,1.095,9.997,2.541,9.557,3.782,7.85,-7.252],
  [-6.878,1.052,10.147,2.581,9.66,3.86,7.863,-6.892],
  [-6.67,.985,10.266,2.63,9.733,3.88,7.885,-6.655],
  [-6.516,.77,10.415,2.648,9.799,3.907,7.9,-6.508],
  [-6.042,1.105,10.65,2.768,10.022,3.978,7.946,-6.077],
  [-5.081,1.127,10.94,2.862,10.293,4.034,7.98,-5.218],
  [-4.663,1.129,11.055,2.891,10.37,4.059,7.988,-4.599],
  [-3.913,1.132,11.142,2.917,10.44,4.076,8.017,-3.831],
  [-3.489,1.135,11.174,2.934,10.464,4.081,8.044,-3.415],
  [-2.738,1.146,11.161,2.955,10.397,4.09,8.06,-2.761],
  [-2.534,1.146,11.139,2.957,10.346,4.092,8.056,-2.442]];
 return guides.map(([y,x,z,a,b,u,v,k],i)=>{
   const d=i<=4?.02:i<8?.063:i<12?.364:.323;
   const h=[.035,-.007,-.216,-.298,-.314,-.328,-.343,-.388,-.476,-.483,-.491,-.51,-.614,-.663][i];
   const t=[0,y,z],e=[x,y-d,z-x*.241],m=[a,y+h,b],q=[u,k,v];
   const r=i===0||i===13?.018:i===1?.031:.05;
   const depth=i===0||i===13?0:i===1?.011:i===2?.041:.058;
   const line=[e,between(e,m,.47),between(e,m,.77)];
   // Two short bevels and a narrow bed. Keep the reveal tangent to
   // the cheek and distinct from the larger break around the mask.
   for(let [u,w] of [[-1.4,0],[-1,0],[-.56,1],[.51,1],[1,0],[1.35,0]]){
      line.push([a+r*u-depth*.48*w,y+h,b-.522*r*u-depth*w])
   }
   for(const f of [.17,.34,.53,.71,.848,.942,1]){
     const g=between(m,q,f);
     g[0]=mix(a,u,f*(1.78-.78*f));
     g[2]+=(u-a)*.19*Math.sin(f*Math.PI);
     line.push(g)
   }
   return [...line.slice().reverse().map(([x,y,z])=>[-x,y,z]),t,...line]
 })
}
export function mask(p){
 const rows=maskRows(),mid=(rows[0].length-1)/2;
 panel(p,'white',rows,{flip:true,back:([x,y,z])=>[x*.976,y,z-.646+.312*clamp((-y-7)/1.03)*clamp((Math.abs(x)-1.55)/.994)],
   hole:(i,j)=>(j===mid-1||j===mid)&&(i<6||i===8||i===10),wall:'ceramic'});
}
export function eyes(p){
  // C4. The clear centre tongue sits in the open channel of A19, visible
  // with the mask detached. One burnished foil is folded at the bridge.
  side(p,'glass',[[8.724,-4.105],[8.68,-.011],[9.212,.33],[10.487,.362],
   [10.216,-.189],[9.512,-.63],[9.442,-4.102]],0,.923,.067);
  box(p,'glass',0,-3.926,9.177,.967,.664,.841,.063);
  const front=eyeBottom.map(([x,y])=>[x,y,depth(x)]);
  const top=front.map(([x,,z])=>[x,eyeTop(x),z]);
  const cover=[front,top];
  panel(p,'clearEye',cover,{flip:true,back:([x,y,z])=>[x*.972,y,z-.843+.082*Math.abs(x)/4.688],flat:true});
  burnish(p,'ア','双眼与中央折线',[0,-.436,10.976],eyeWidth,[0,0,0],()=>{
    panel(p,'black',cover.map(r=>r.map(([x,y,z])=>[x,y,z+.023])),{flip:true,flat:true});
    for(let s of sides){
      const g=sub(p,[0,0,depth(0)],[0,s*slope,0]);
      const sym=unfoldEye(s);
      const lens=sym(goldFacet);
      mark(()=>formed(g,'glass',lens,.071,.139,.016),0);
      // The black film covers the short returns around the raised
      // lens. Leave the transparent relief on the bare carrier.
      formed(g,'black',lens,.089,.144,.032);
      formed(g,'eye',lens,.178,.027,.007);
      formed(g,'foilEdge',sym(returnEdge),.197,.01)
    }
  })
}
export function brow(p){
 const section=[
  [0,3.254,10.001],[.92,3.148,9.908],[1.468,2.964,9.754],[1.816,2.752,9.613],
  ...brim
 ];
 const list=section.map(([x,y,z])=>{
   const t=x/brim.at(-1)[0];
   const top=[x,y-.018,z+.064];
   const lip=[x,-.158+.575*t*t+.139*t**4,12.768-3.801*t*t-1.618*t**6];
   return [lip,top]
 });
 const fractions=[0,.026,.078,.251,.514,.736,.917,.978,1];
 const rows=fractions.map((t,k)=>{
   const line=list.map(([low,hi])=>{
     const a=between(low,hi,t),w=clamp((hi[1]-low[1])*.901);
     a[2]+=(.198*Math.sin(Math.PI*t)-(k===0?.041:k===8?.014:0))*w;
     return a
   });
   return [...line.slice(1).reverse().map(([x,y,z])=>[-x,y,z]),...line]
 });
 panel(p,'snow',rows,{flip:true,back:([x,y,z],i)=>{
   const t=clamp((Math.abs(x)-3.12)/2.15);
   return [x,y-mix(.049,.157,clamp(fractions[i]/.514))*(1-.716*t)+.031*t,z-(.453-.37*t)]
 }});
 // Square recess in the V-fin base with the two front pieces removed
 // (gundam_37). A18 keys through the separate bridge on D15.
 const seat=side(p,'white',[[7.342,2.5],[9.881,2.49],[9.881,5.677],[9.73,6.782],
   [8.529,6.895],[7.476,6.867],[7.201,5.63]],0,2.646,.103);
 for(let s of sides)side(p,'white',[[7.951,1.937],[9.516,2.312],[9.792,3.208],[9.792,4.643],
    [9.416,6.92],[8.379,6.905],[7.209,6.949],[5.75,7.069],[5.751,5.22],[6.867,3.784]],
    s*1.724,.777,.064);
 pocket(seat,[0,4.494,9.984],[0,0,0],1.267,1.871,1.744,
   {radius:.113,reach:.2,wall:'ceramic',floor:'off',stations:[[.923,.959,.037],[.912,.952,.945],[.842,.902,1]]})
}
export function antenna(p){
 for(let s of sides){
    const base=[[.874,5.26,10.145],[.913,5.417,10.358],[1.134,4.725,10.418],[1.336,3.57,10.519],[1.359,3.402,10.116]];
    const tip=[[13.237,13.577,4.446],[13.281,13.601,4.672],[13.433,13.501,4.732],
       [13.619,13.304,4.747],[13.581,13.124,4.363]];
    const stations=[[0,0],[.048,.239],[.083,.329],[.171,.307],[.847,.096],[.992,.003],[1,0]];
    const cuts=stations.map(([t,offset])=>{
      let a=base.map((v,j)=>between(v,tip[j],t));
      a=a.map(([x,y,z],j)=>[x,y,z+offset*(j<1||j===4?.786:1.13)]);
      if(t===1)a=a.map(x=>between(x,[13.466,13.379,4.577],.442));
      let line=a.map(([x,y,z])=>[x*s,y,z]);
      return s>0?line:line.reverse()
    });
    rings(p,'snow',cuts,21)
 }
 shape(p,'white',[[-1.123,3.595],[-.967,3.49],[.967,3.49],[1.123,3.595],[1.17,5.382],[1.012,5.596],[-1.012,5.596],[-1.17,5.382]],
    10.273,.294,.043,[[[-.623,3.62],[.623,3.62],[.623,5.37],[-.623,5.37]]])
}
export function crestKey(p){
 // One uninterrupted upper plane and two lower facets. The shallow
 // horizontal ridge comes down towards the middle, above the point.
 facet(p,'red',.102,[
   [0,1,0,7.194],[0,0.616,1,15.236],[0,-.858,-1,-13.119],[0,-.094,-1,-11.153],
   ...sides.flatMap(s=>[[.665*s,-.387,1,12.253],[s,.271,0,3.021],[.814*s,-1,0,-1.12]])
 ]);
 box(p,'red',0,4.494,9.674,.994,1.454,2.711,.128)
}
