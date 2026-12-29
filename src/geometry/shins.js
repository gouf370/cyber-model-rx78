import {toCreasedNormals} from 'three/addons/utils/BufferGeometryUtils.js';
import {pocket} from './pocket.js';
import {box,side,sub,shape,flat,cyl,sides,oval,tube,clamp} from './tools.js';
import {bladeZ,tongueX} from './ankle.js';
import {kneePins} from './joints.js';
import {panel,spline,mix,crease,turn} from './panels.js';
import {lowerGuide,journal} from './knee.js';
// J10. Keep the centre-to-centre pitch measured on both copies
// of the J runner. The z offset is constrained by m111_162.
const pegs=[[-15.446,.875],[-22.936,-2.208]];
export function tibia(s,L){
 let p=L('J10',[0,-10,0],{joint:'上端后孔配膝框，横杆配 J11。两侧圆销接 G1、G2。下端中央扁榫和两排横格分别插进 J6 的中间方口和两侧窗口'});
 const [,y,z]=kneePins[1];
 cyl(p,'iron',0,y,z,1.813,8.99,'x',1.814,40);
 journal(p,kneePins[1],3.079);
 // In rear view (m111_156, m111_162), two jaws lead from the
 // bottom pivot into the calf. The narrow vertical channel stops
 // short of the white shells and belongs to the moving lower member.
 const jaw=[[-7.564,-4.268],[-7.638,-6.659],[-7.702,-8.079],[-7.914,-8.711],
   [-9.598,-9.815],[-10.134,-10.112],[-10.084,-10.801],[-8.263,-10.889],
   [-7.271,-11.736],[-6.639,-11.916],[-5.368,-7.134],[-5.611,-5.18],[-6.846,-4.291]];
 for(let e of sides)side(p,'graphite',jaw,1.654*e,1.768,.102);
 side(p,'graphite',jaw.slice(2,10).concat([[-6.281,-7.657],[-7.365,-7.579]]),0,1.792,.102);
 side(p,'iron',[[-7.057,-5.019],[-7.209,-8.24],[-6.298,-8.357],[-5.648,-6.216]],0,1.98,.062);
 cyl(p,'iron',...lowerGuide,.739,8.265,'x',.743,32);
 for(let e of sides){
   const cheek=side(p,'graphite',[[-7.338,-4.176],[-6.067,-12.678],[-5.542,-19.215],[-4.047,-24.12],
       [3.729,-24.12],[3.729,-20.427],[.21,-13.762],[-1.865,-5.823]],3.111*e,.624,.125);
   // Step around the rear rails while keeping both J11 seats at full span.
   crease(cheek,[q=>q.y+10.143,q=>q.y+11.894],q=>{
     q.z-=e*.918*Math.max(0,Math.min(1,(q.y+11.894)/1.751));return q
   });
   // The larger plate carries both studs. Its back edge starts
   // parallel to the guide then converges towards the narrow beam.
   // pt18 and m111_162 show two short marks at the front edge, a
   // trapezoidal recess at the back and a shallow recessed chevron.
   const shield=side(p,'graphite',[[-6.194,-12.536],[-6.874,-13.936],[-6.968,-15.293],
      [-6.998,-17.359],[-6.689,-18.496],[-5.614,-20.941],[-4.472,-24.871],
      [-4.852,-25.864],[-4.574,-26.971],[-4.13,-27.247],
      [3.691,-27.247],[4.368,-26.571],[4.721,-24.822],[4.775,-18.01],[4.747,-15.413],
      [4.321,-14.076],[3.535,-13.674],[3.398,-13.132],[3.122,-12.601],[1.741,-12.363],[-1.421,-12.288],
      [-2.134,-13.531],[-3.581,-13.661],[-4.033,-12.391]],3.406*e,.903,.124);
   // Roll the trailing edge away from the side wall.
   crease(shield,[q=>q.x-4.94,q=>q.x-6.63],q=>{
     q.z-=e*.489*clamp((q.x-4.94)/1.69)*clamp(.5+e*q.z/.903);return q
   });
   const outer=3.858*e;
   const trap=(y,z,w,h,bias,depth)=>{
     const a=(1-bias)*h*.5,b=(1+bias)*h*.5;
     const profile=[[-w/2,-a],[w/2,-b],[w/2,b],[-w/2,a]];
     pocket(shield,[outer,y,z],[0,e*90,0],w,h,depth,{profile,reach:.558,
       wall:'gun',floor:'iron',stations:[[.923,.81,.227],[.902,.781,1]]})
   };
   for(let y of [-18.188,-23.888])trap(y,3.965,1.115,1.494,-e*.174,.146);
   trap(-16.274,-5.067,3.196,1.398,e*.376,.565);
   for(let k of sides)pocket(shield,[outer,-20.809+.635*k,1.636],[0,e*90,-k*e*16.7],2.253,.217,.109,
     {floor:'iron',wall:'gun',radius:.036,reach:.159});
   // The distal edge is chamfered, inclining away from the skin.
   for(const [y,z] of pegs){
     turn(p,'gun',[0,y,z],[e,0,0],[[0,3.523],[1.234,3.523],[1.219,3.914],[1.128,4.032],[.999,4.032],[.996,5.405],[.969,5.512],[.821,5.673],[0,5.673]],36)
   }
 }
 box(p,'iron',0,-23.069,-2.876,7.511,3.124,4.346,.536);
 // 8<4> / 9<4>: G8 goes on before the side covers. The blade and
 // matching recessed seat behind the lower boss are inferred.
 const seat=box(p,'graphite',0,-24.736,1.013,7.544,5.658,4.118,.345);
 pocket(seat,[0,-23.654,3.072],[0,0,0],2.485,2.158,1.521,
   {floor:'iron',wall:'gun',radius:.237,reach:.27,stations:[[.929,.918,.069],[.915,.907,1]]});
 // Two exposed webs, vertical risers and twin thin collars, visible
 // above the ankle. Both ladder ends are on the X sides (pt18, d158).
 const core=sub(p,[0,0,bladeZ]);
 for(let n of sides){
   // Narrow vertical slot at the rear alongside G7's fork.
   box(core,'iron',n*2.938,-29.887,-.973,1.051,8.208,4.879,.116);
   box(core,'gun',n*2.771,-30.113,-2.83,1.183,8.649,1.472,.146);
   for(let h of [-26.373,-32.713])box(core,'graphite',n*3.352,h,-.213,2.116,.973,5.051,.126);
   // Taper at both ends of the shallow rectangular cheek, with the
   // vertical polished rod recessed under its lower lip.
   side(core,'gun',[[-2.319,-26.052],[-2.257,-32.121],[-2.041,-32.598],[1.934,-32.598],
     [2.248,-32.435],[2.356,-26.056],[1.908,-25.227],[-1.711,-25.227]],
     n*4.041,.894,.172);
   cyl(core,'alloy',n*4.173,-35.948,0,.894,7.267,'y',.881,28);
   for(let h of [-27.642,-29.767,-31.967]){
     box(core,'graphite',n*2.902,h,2.142,1.518,2.087,3.697,.139);
   }
   // The last two annular ribs are stepped on the front and rear edges.
   for(let y of [-34.799,-36.993]){
     flat(core,'gun',[[2.357,-5.116],[4.866,-5.121],[5.311,-4.557],[5.341,3.546],[4.832,4.138],
       [3.617,4.879],[2.982,5.121],[2.417,5.072]].map(([x,z])=>[x*n,z]),y,.817,.129);
   }
   // Side web on the lower shoulder. Keep the aft corner clear of G7.
   side(core,'graphite',[[-3.156,-32.634],[-3.352,-34.619],[-3.408,-35.791],[-5.309,-36.901],[-5.624,-38.937],[-5.123,-39.608],
     [5.011,-39.608],[5.695,-39.131],[5.451,-36.213],[3.784,-32.513]],
     n*2.528,1.215,.134);
 }
 // Two narrow posts flank the sunk centre. They sit ahead of the
 // segmented shoulders, which remain visible through the open sides.
 for(let n of sides){
   box(core,'gun',n*1.874,-30.055,3.721,.936,7.499,2.996,.112);
 }
 box(core,'iron',0,-33.863,3.562,4.474,1.963,2.313,.143);
 box(core,'gun',0,-26.473,3.919,4.512,1.147,3.367,.103);
 // Shallow U open at the top on the front face. Fold the upper lip
 // back into the two posts; do not bridge this recess with the ribs.
 const toe=shape(core,'graphite',[[-2.626,-33.756],[-1.686,-33.756],[-1.686,-37.582],
   [-1.473,-37.858],[1.427,-37.858],[1.741,-37.577],[1.741,-33.756],[2.631,-33.756],
   [2.632,-39.526],[-2.631,-39.526]],4.531,2.348,.11);
 const web=box(core,'gun',0,-36.477,4.181,3.839,4.886,2.472,.326);
 for(const m of [toe,web])crease(m,[v=>v.y+m.position.y+36.978],v=>{
    v.z-=.343*clamp((v.y+m.position.y+36.978)/3.222)*3.222;
    return v
 });
 box(core,'graphite',0,-32.677,.316,6.637,13.802,5.545,.512);
 box(core,'iron',0,-37.228,.144,6.367,5.141,7.017,.169);
 box(core,'gun',0,-38.361,0,6.311,2.809,10.847,.316);
 // The central tenon and the two slotted outer tongues have separate
 // clearances. The hollow centre is visible when J6 is removed.
 for(let n of sides){
   box(core,'gun',n*2.534,-42.373,0,1.036,5.98,3.773,.149);
   box(core,'graphite',n*3.925,-38.846,0,3.619,1.665,4.046,.216);
   box(core,'gun',n*tongueX,-38.632,0,1.376,2.013,4.026,.154);
   // Retain real windows between the rungs. The strip in the middle
   // continues from the root to the last rung.
   const x=n*tongueX;
   box(core,'graphite',x,-42.745,0,1.033,7.176,1.012,.152);
   for(let i=0;i<4;i++){
     const y=-39.698-i*2.062;
     box(core,'gun',x+n*.099,y,0,1.192,1.128,3.817,.136)
   }
 }
 box(core,'gun',0,-42.365,0,.987,6.031,3.779,.121);
 box(core,'graphite',0,-45.029,0,5.973,.899,3.584,.145);
 rearBeam(L);flanks(L);shinFront(L);
}

// G8 seen from the front on the G runner and in m111_155. The long
// middle window opens into a hollow channel. Both sidewalls have two
// transverse slots. Neither the ring nor the dimples are white E12.
function shinFront(L){
 const p=L('G8',[0,-9,14],{inside:true,joint:'中央长窗朝前，两侧托臂插向胫梁。下方一对斜筋从白色 E12 与 F12 之间露出'});
 // Height, half-width, crown depth, return. The mounting pads sit
 // outside these sections. The centre follows the inside of E12.
 const stops=spline([
  [-25.05,1.102,8.527,1.228],[-24.67,1.381,8.681,1.513],[-23.946,1.515,8.932,1.71],[-23.46,1.932,9.163,1.931],[-21.221,2.253,10.338,2.58],
  [-19.256,2.591,11.213,3.123],[-17.765,2.981,11.668,3.592],
  [-15.557,3.355,12.311,3.887],[-13.461,3.558,12.726,4.231],
  [-10.089,3.759,13.062,4.716],[-8.033,3.834,13.158,4.835],
  [-6.261,3.734,13.101,3.987],[-4.129,3.447,12.667,2.273],
  [-3.239,3.328,12.062,1.629],[-3.012,3.159,11.557,1.111]
 ],3,.422);
 const at=y=>{
   const i=stops.findIndex(a=>a[0]>=y);
   if(i<=0)return stops[i===0?0:stops.length-1];
   const a=stops[i-1],b=stops[i];return a.map((q,j)=>mix(q,b[j],(y-a[0])/(b[0]-a[0])))
 };
 const heights=[...new Set([...stops.filter((_,i)=>i%3===0).map(r=>r[0]),-23.799,-22.67,-22.018,-20.33,-19.32,-19.166,-18.979,
   -16.464,-16.367,-16.205,-16.161,-16.094,-15.01,-14.946,-14.381,-14.181,-13.987,-13.916,-13.168,
   -13.026,-12.975,-12.78,-12.693,-11.282,-10.929,-9.048,-8.303,-7.998,-7.89,-7.418,-7.364,
   -6.192,-6.102,-5.591,-4.876,-3.552])];
 for(const [y] of stops)if(!heights.some(v=>Math.abs(v-y)<.091))heights.push(y);
 heights.sort((a,b)=>a-b);
 const corner=12;
 const hull=inner=>heights.map(y=>{
   const [,w,z,d]=at(y);
   const t=Math.min(w/3.4,1);
   const slit=y>=-13.916&&y<=-7.998;
   const seam=y<-19.166||y>=-16.367&&y<-13.916||y>-7.998;
   const score=seam?.089:0;
   const crown=inner?Math.min(.704,d*.314):0,flank=inner?.535*clamp(w/2.444):0;
   const top=z-crown;
   const fillet=(x,k)=>[x,y,top-k];
   const groove=y>=-13.026&&y<=-12.78?.13:0;
   const h=[
     fillet(0,score),fillet(.049,score),fillet(.121,0),fillet(.561*(slit?1:t),.017),
     fillet(.692*t,.013),fillet(1.094*t,.017),fillet(1.326*t,.119+groove),
     fillet(w*.642-flank*.427,.157+groove),fillet(w*.815-flank*.726,.214+groove),
     fillet(w*.889-flank*.888,.393*clamp(d/2.412)),
     [w-flank,y,z-d*.473-crown*.294],[w+.121-flank,y,z-d*.786-crown*.071],
     [w+.117-flank,y,z-d]
   ];
   return h.slice(1).reverse().map(([x,y,z])=>[-x,y,z]).concat(h)
 });
 const holes=(i,j)=>{
   const y=heights[i],u=j<corner?corner-j-1:j-corner;
   return (u<3&&y>=-13.916&&y< -7.998)||
      u===10&&((y>=-16.094&&y< -15.01)||(y>=-7.364&&y< -6.192))
 };
 const front=panel(p,'graphite',hull(false),{back:hull(true),flip:true,inner:'iron',hole:holes,wall:'iron'});
 front.geometry=toCreasedNormals(front.geometry,.713);
 for(const n of sides){
   const c=[n*2.136,-10.136,12.903];
   pocket(front,c,[4,n*3,0],1.182,1.182,.286,{profile:oval(1.182,1.182,2,24),reach:.345,
     floor:'iron',wall:'graphite',softWall:true,stations:[[.918,.918,.19],[.621,.621,.874],[.413,.413,1]]});
 }
 const y=-17.764,z=11.627;
 pocket(front,[0,y,z],[16.46,0,0],2.326,2.326,.293,
  {profile:oval(2.326,2.326,2,40),wall:'iron',floor:'iron',reach:.407,softWall:true});
 turn(p,'gun',[0,y,z],[0,-.2834,.959],[[0,-.384],[1.018,-.384],[1.042,-.062],[.991,.018],
   [.913,.053],[0,.053]],40);
 for(let n of sides){
   // The two external shoes are stepped and taper toward the point.
   const cheek=side(p,'gun',[[3.769,-12.908],[3.789,-11.03],[4.296,-10.351],
     [5.777,-9.682],[7.191,-8.75],[8.791,-8.436],
     [11.286,-9.746],[11.302,-12.394],[7.142,-12.624]],n*4.663,2.856,.154);
   pocket(cheek,[n*6.091,-10.747,8.771],[0,90*n,0],2.441,.495,.202,
     {floor:'graphite',wall:'gun',radius:.076,reach:.15});
   side(p,'carbon',[[5.362,-18.966],[6.34,-16.714],[8.317,-16.584],[11.076,-16.977],
      [10.271,-19.344],[9.579,-20.673],[7.492,-20.679]],n*3.113,.758,.131);
   const row=[[1.318,-25.248,8.169,8.531],[1.685,-24.606,7.837,8.799],[3.099,-21.183,7.17,10.178],[3.656,-18.762,6.688,10.922],[3.804,-17.676,6.293,11.313],[3.869,-17.236,5.911,11.274]];
   const grid=row.map(([x,y,z,w])=>[[n*x,y,z],[n*(x+.154),y,w]]);
   panel(p,'carbon',grid,{flip:n<0,back:([x,y,z])=>[x-n*.824,y,z]});
 }
 // Key plate on the inside of the V. The lower linkage retracts
 // behind the upper window rather than translating the knee armour.
 side(p,'iron',[[4.269,-21.827],[4.092,-20.952],[5.464,-18.913],[8.411,-18.408],
   [9.228,-21.298],[8.29,-23.87],[7.323,-24.54],[5.111,-24.371]],0,2.889,.126);
 box(p,'gun',0,-23.654,4.306,1.967,1.677,4.906,.152);
}

// Step 8<4> / 9<4>. The two ribbed flank covers key onto G7. The
// central plate, three pairs of lugs, and its fork are one moulding.
// Reference: m111_154–156, m111_162, eq11 and the G runner.
const seams=[-21.906,-17.101,-12.427];
const sections=spline([
 [-29.446,5.494,6.482,-1.216,.379],[-27.25,6.21,7.029,-1.38,.529],
 [-24.742,6.933,7.562,-1.673,.921],[-19.533,8.491,9.051,-2.08,1.128],
 [-14.351,9.103,9.56,-1.985,1.066],[-11.182,8.731,9.022,-1.939,1.022],
 [-9.037,8.127,8.586,-1.852,.985],[-6.286,7.845,7.825,-1.772,.921]],8,.417);
function section(y){
 const i=sections.findIndex(r=>r[0]>=y);
 if(i<1)return sections[i<0?sections.length-1:0];
 const a=sections[i-1],b=sections[i];
 return a.map((v,k)=>mix(v,b[k],(y-a[0])/(b[0]-a[0])))
}
function rearZ(x,y){
 const [,w,d,z]=section(y);
 return z-d*Math.sqrt(Math.max(.053,1-(x/w)**2))
}
function rearBeam(L){
 const p=L('G7',[0,-10,-12],{inside:true,joint:'长叉向下插在胫梁背面，上方两排共六个卡耳留给 G1、G2 的分段凹口'});
 const grid=back=>[-28.326,-28.204,-28.01,-27.58,-26.821,-26.018,-25.215,-24.771,
   -23.721,-22.921,-21.133,-19.533,-18.243,-16.84,-15.423,-13.531,-12.67,-11.131,-11.027].map(y=>{
   const r=clamp((-27.827-y)/.49)+clamp((y+11.194)/.167);
   const w=3.102-.165*r-.192*clamp((-24.842-y)/2.971);
   return [-1,-.963,-.871,-.61,-.31,0,.31,.61,.871,.963,1].map(a=>{
     const x=w*a;
     return [x,y,rearZ(x,y)+(back?1.252:.049+.116*r+.093*clamp((Math.abs(a)-.949)/.051))]
   })
 });
 const m=panel(p,'graphite',grid(false),{back:grid(true),inner:'iron'});
 pocket(m,[0,-25.673,-8.998],[-17,180,0],2.529,2.454,.225,
    {floor:'iron',wall:'gun',radius:.16,reach:.761,stations:[[.917,.916,.38],[.888,.889,1]]});
 for(let n of sides)for(let y of seams){
    const bar=back=>[-1,-.841,0,.841,1].map(v=>
      [[2.051,.466],[2.13,.57],[3.058,.915],[3.317,.915],[4.618,.496],[4.75,.351]].map(([u,r])=>{
        const x=u*n,h=y+v*r,d=back?1.368:-.128+.087*Math.max(0,(Math.abs(v)-.841)/.159)+.09*clamp((u-4.571)/.179);
        return [x,h,rearZ(x,h)+d]
      }));
    panel(p,'gun',bar(false),{back:bar(true),flip:n<0,inner:'iron'})
 }
 // Carrier behind the long lower fork.
 side(p,'graphite',[[-9.814,-12.528],[-9.411,-19.784],[-8.056,-26.717],[-6.089,-26.964],
    [-5.955,-19.743],[-6.926,-12.655]],0,3.716,.191);
 const fork=[[-8.57,-27.164],[-7.557,-30.565],[-6.542,-32.658],[-6.391,-34.375],
   [-4.576,-34.375],[-4.405,-32.615],[-4.238,-26.935]];
 for(let n of sides)side(p,'graphite',fork,n*1.334,1.286,.142);
 box(p,'iron',0,-27.671,-6.133,4.21,1.744,3.06,.127);
 box(p,'gun',0,-33.433,-5.472,3.924,2.166,2.347,.224);
 box(p,'graphite',0,-31.168,-4.129,4.491,6.383,1.378,.137)
}

const across=[0,.018,.06,.121,.173,.226,.28,.34,.4,.455,.514,.57,.61,.646,.686,.725,.767,.802,.84,.883,.925,.97,.986,1];
function flanks(L){
 // The long steps change height part-way around the section. Open a
 // window through the two outer seams; retain a floor on the middle one.
 const ribs=[[-28.529,.163],[-28.316,.018],[-27.512],[-26.979,.016],[-26.874,.281],[-26.558,.284],[-26.422],[-25.421]];
 for(let [i,y] of seams.entries()){
   for(let [h,cut=0] of [[-1.679],[-1.024],[-.638],[-.519],[-.421,.092],[-.35,.481],
       [.35,.481],[.421,.092],[.519],[.638],[1.024],[1.681]]){
     ribs.push([y+h,cut,i])
   }
   if(i<2)ribs.push([(y+seams[i+1])/2,0,i])
 }
 ribs.push([-10.434,0,2],[-9.998,0,2],[-9.612,.041,2],[-9.532,.191,2]);
 for(let n of sides){
   const p=L(n>0?'G2':'G1',[n*11,-1,-6],{inside:true,joint:'压入 J10 的两个侧销。后缘三个凹口避开 G7 上的卡耳，侧面两条缝贯通，四个短槽有底'});
   const cover=inside=>ribs.map(([r,cut=0,j=1])=>across.map(u=>{
     const drop=[.57,.64,.725][j];
     const step=clamp((u-drop+.042)/.083)*clamp((r+28.47)/2.12);
     const t=clamp((r+10.741)/1.209);
     const k=clamp((u-.034)/.3);
     const bank=.803*clamp((r+27.533)/15.1)*clamp((u-.354)/.176);
     const y=r+bank-.775*step+t*(2.112*k*k*(3-2*k)-.223);
     const [,w,d,z,v]=section(y);
     const offset=inside?1.322-.354*clamp((-r-26.76)/1.652):cut+.136*(clamp((.021-u)/.021)+clamp((u-.984)/.016));
     const radius=w-offset;
     const base=3.294-.147*clamp((-24.64-y)/3.26);
     const gap=Math.min(...seams.map(s=>Math.abs(s-r)));
     const lug=clamp((1.153-gap)/.54)*1.846;
     const a=Math.asin(base/radius),b=Math.asin((base+lug)/radius);
     const angle=mix(a,Math.PI*.5+v*.593,u)+(b-a)*clamp(1-u/.385);
     return [n*radius*Math.sin(angle),y,z-(d-offset)*Math.cos(angle)]
   }));
   const window=(i,j)=>{
     const [y]=ribs[i],u=across[j];
     return (Math.abs(y-seams[0]+.35)<.001&&u>=.61&&u<.84)||
       (Math.abs(y-seams[2]+.35)<.001&&u>=.28&&u<.514)
   };
   const mesh=panel(p,'gun',cover(false),{back:cover(true),flip:n<0,inner:'iron',hole:window});
   mesh.geometry=toCreasedNormals(mesh.geometry,.738);
   for(let [y,w] of [[-9.591,2.39],[-14.347,2.71],[-19.249,2.388],[-23.999,1.751]]){
     const [,x,d,z]=section(y),a=1.062,delta=.429;
     const middle=[n*x*Math.sin(a),y,z-d*Math.cos(a)];
     const pitch=(section(y+delta)[1]-section(y-delta)[1])/(2*delta);
     pocket(mesh,middle,[Math.atan(pitch)*180/Math.PI,n*(180-a*180/Math.PI),0,'YXZ'],w,.467,.204,
       {wall:'gun',floor:'iron',radius:.097,reach:.452,stations:[[.985,.781,.31],[.97,.71,1]]});
   }
   // Both ears sit below E4. The sockets grip the projecting J10 pins.
   side(p,'graphite',[[-5.938,-11.661],[-5.747,-8.711],[-4.91,-5.376],[-4.311,-4.431],[-3.227,-3.861],
     [-2.011,-4.411],[-.907,-4.716],[.421,-4.785],[1.794,-4.459],[2.701,-4.192],
     [3.086,-5.113],[3.343,-9.461],[2.797,-11.762]],n*6.371,1.435,.158);
   side(p,'graphite',[[-5.726,-10.931],[-5.262,-8.652],[-4.153,-6.989],[-3.297,-6.18],
     [-1.778,-6.86],[-.157,-7.09],[.873,-6.932],[1.738,-6.658],[2.694,-6.291],
     [2.908,-9.881],[2.957,-10.966]],n*6.917,.995,.099);
   for(const [y,z] of pegs){
     const socket=tube(p,'graphite',n*5.446,y,z,1.546,1.127,2.746,'x',36);
     // Grip the upper pin behind the shell. On the lower annulus
     // stop short of the open seam, following the oblique return.
     const v=socket.geometry.attributes.position;
     for(let j=0;j<v.count;j++)if(n*v.getY(j)>0){
       const [,w,d,c]=section(y-v.getX(j));
       const zeta=(z+v.getZ(j)-c)/d;
       v.setY(j,n*(Math.max(5.867,w*Math.sqrt(1-zeta*zeta)-.814)-5.446))
     }
     socket.geometry=toCreasedNormals(socket.geometry,.61)
   }
 }
}
