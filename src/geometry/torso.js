import {slider,bridge} from './slider.js';
import {crease,turn,span,panel} from './panels.js';
import {hatch,pivot} from './hatch.js';
import {collar} from './collar.js';
import {intake} from './intake.js';
import {pocket} from './pocket.js';
import {stamp} from './marks.js';
import {oval,factory,sub,box,loft,shape,side,flat,rings,rod,cyl,tube,disk,ball,strut,sides,motion,slide,D} from './tools.js';

// pp.8–9. All measurements here are in model millimetres, estimated from the orthographic views.
// The centre tunnel remains open for the folded core fighter.
export function torso(){
  const P=factory('chest');
  let p=P('H9',[0,3,-10],{joint:'胸腔上层，双侧滑槽接 H30'});
  bridge(p);
  // Rear socket visible in m111_160 with the backpack removed.
  shape(p,'carbon',[[-4.948,144.507],[4.948,144.507],[4.948,149.739],[-4.948,149.739]],-11.226,2.817,.097,
    [[[-2.594,145.587],[2.594,145.587],[2.594,148.494],[-2.594,148.494]]]);
  box(p,'rubber',0,147.05,-10.028,4.936,2.75,.226,.049);
  for(let s of sides)slider(P,s);
  p=P('H7',[0,1,9],{joint:'卡在 H9 前面，支承风道和舱门横轴'});
  // An open bay for the rear of the folded B1, with the hinge lug seated
  // in a narrow cheek at either end. Guides terminate below the A5 return.
  box(p,'carbon',0,149.522,8.319,28.35,3.164,3.781,.223);
  for(const s of sides) {
    side(p,'graphite',[[7.051,150.471],[7.051,146.865],[9.453,145.945],[9.453,138.71],
       [11.674,138.71],[12.397,143.984],[12.397,146.325],[10.029,148.822],[9.163,150.471]],
       s*5.169,1.241,.094);
    box(p,'carbon',s*10.936,147.439,8.553,6.332,1.263,3.469,.123);
    side(p,'iron',[[10.471,145.06],[13.191,145.06],[15.716,145.596],[16.891,145.596],
       [16.891,146.674],[12.083,146.674],[10.473,146.574]],s*5.932,.166,0,
       [oval(.837,.837,2,24).map(([z,y])=>[z+pivot[2],y+pivot[1]])]);
    tube(p,'iron',s*5.932,pivot[1],pivot[2],.584,.403,.197,'x',28);
    box(p,'graphite',s*5.752,145.957,11.091,.382,1.238,1.226,.068);
    for(let j=0;j<4;j++)box(p,'alloy',s*(1.02+j*1.29),148.682,10.34,.635,1.057,.703,.093);
  }
  for(const s of sides)intake(P,s);
  p=P('H10',[0,10,-3],{joint:'覆盖 H9 并锁住 PC3'});
  const neckY=154.583;
  const cap=[[-8.358,-6.217],[-7.473,-7.005],[-6.247,-7.005],[6.247,-7.005],[7.473,-7.005],
    [8.358,-6.217],[8.358,3.265],[7.072,4.588],[4.443,4.588],[3.589,5.227],
    [-3.589,5.227],[-4.443,4.588],[-7.072,4.588],[-8.358,3.265]];
  flat(p,'iron',cap,155.314,1.067,.078,[oval(7.152,7.152,2,48).map(([x,z])=>[x,z-.5])]);
  tube(p,'steel',0,155.923,-.5,4.249,3.498,.255,'y',48);
  for(let s of sides){
    cyl(p,'graphite',s*7.569,153.215,2.86,.691,3.29,'y',.715,24);
  }
  p=P('PC3',[0,16,0],{joint:'下托 H14 的球头，窝口收窄，外缘嵌入 H10'});
  const seat=span(17).map(t=>{
     const a=(54.33-144.33*t)*D;
     return [t===1?0:Math.cos(a)*2.577,Math.sin(a)*2.577]
  });
  turn(p,'rubber',[0,neckY,-.5],[0,1,0],[[0,-3.133],[2.965,-3.133],[3.149,-3.117],
    [3.309,-2.928],[3.309,1.302],[3.08,1.442],[3.07,1.49],[3.07,1.926],[3.012,2.032],[2.89,2.095],
    [1.741,2.095],[1.608,2.095],...seat],48);
  // Front-open red bands. The opening fits the cockpit of the folded fighter.
  function band(code,rr,dir){
    const g=P(code,dir,{joint:'红色腹甲从后向前套在核心块两侧'});
    const loops=rr.map(([y,w,back,front,gap,t])=>{
      let sec=[[-w+3,-back],[w-3,-back],[w,-back+3],[w,front-3],[w-3,front],[gap,front],[gap,front-t],[w-3.75,front-t],[w-t,front-3.65],[w-t,-back+3.65],[w-3.74,t-back],[-w+3.74,t-back],[-w+t,-back+3.65],[-w+t,front-3.65],[-w+3.75,front-t],[-gap,front-t],[-gap,front],[-w+3,front],[-w,front-3],[-w,-back+3]];
      return sec.map(([x,z])=>[x,y,z]);
    });
    rings(g,'red',loops,24);
    for(let s of sides)box(g,'crimson',s*11.67,rr[1][0]+2.341,-5.81,.97,3.29,2.25,.11);
    return g
  }
  p=band('A13',[[129.14,14.04,9.8,10.74,4.57,1.03],[129.6,14.51,10.15,11.12,4.57,1.18],[136.631,16.07,10.63,12.19,4.57,1.44],[136.886,15.97,10.49,12.07,4.57,1.44]],[0,-3,-12]);
  stamp(p,'こ','左上腹救援标',[8.1,131.05,11.31],[7,0,0]);
  p=band('A20',[[120.54,14.04,10.14,10.82,4.73,1.2],[121.01,14.49,10.4,11.21,4.73,1.16],[122,14.57,10.43,11.22,4.73,1.2],[128.46,13.58,9.73,10.43,4.73,1.1],[129,13.62,9.8,10.54,4.73,1.1]],[0,-13,-13]);
  stamp(p,'か','左下腹上缘',[7.44,126.77,10.61],[-7,0,0]);
  stamp(p,'す','右下腹下缘',[-8.23,122.63,11.12],[-7,0,0]);
  stamp(p,'ぬ','后腰右侧内标',[-6.37,122.42,-10.4],[5,180,0]);
  stamp(p,'な','后腰右侧外标',[-9.31,122.42,-10.4],[5,180,0]);
  p=P('H8',[0,-12,-2],{joint:'套合 A20 下缘，导向核心块'});
  flat(p,'graphite',[[-12,-6.4],[-10.1,-8.41],[10.1,-8.41],[12,-6.4],[12,6.7],[9.72,8.82],[5.16,8.82],[5.16,7.44],[9.83,7.44],[11.516,6.3],[11.516,-6.16],[9.49,-7.22],[-9.49,-7.22],[-11.516,-6.16],[-11.516,6.3],[-9.83,7.44],[-5.16,7.44],[-5.16,8.82],[-9.72,8.82],[-12,6.7]],120.43,2.2,.055);
  for(const s of sides)box(p,'iron',s*12.027,124.24,0,.728,7.41,7.47,.112);

  // B8 is a single front moulding with two through openings.
  p=P('B8',[0,7,21],{joint:'两窗框抱合左右进气道，顶部衔接 B7'});
  // Front moulding: a single skin folds over the three edges of
  // each duct. Open cells run right through to the moving slats.
  const lip=[];
  const brow=(y,z,x,edge,inset=0,drop=0)=>{
    const f=inset;
    const r=[[x,z],[x+.926-f*.062,z-.03],[16.218+.126*f,z-edge+.062],
      [17.808,z-edge-.017],[18.036,z-edge-.093],[18.173,z-edge-.212],[18.224,z-edge-.366]];
    const side=r.map(([x,v],i)=>[x,y-drop*Math.max(0,x-7.12)/10.46,v]);
    lip.push([...side.slice().reverse().map(([x,y,z])=>[-x,y,z]),[0,y,z],...side])
  };
  brow(137.391,15.461,6.245,.684,0,.38);
  brow(137.526,15.617,6.172,.684,0,.384);
  brow(137.675,15.69,6.152,.676,0,.387);
  brow(138.519,15.768,6.152,.658,.47,.367);
  brow(138.663,15.781,6.152,.66,0,.362);
  brow(145.269,16.312,6.152,.629,0,.271);
  brow(145.398,16.321,6.152,.63,.47,.261);
  brow(146.87,16.441,6.152,.629,1,.209);
  brow(147.003,16.445,6.083,.631,1,.204);
  brow(147.119,16.413,5.947,.631,1,.197);
  brow(147.236,16.334,5.762,.628,1,.187);
  // Top break line runs towards the neck; left and right cheeks stop either side of the shoulder bearing.
  for(let s of sides){
    let cheek=side(p,'blue',[[.25,137.04],[12.22,137.04],[14.394,138.1],[15.077,146.88],[6.31,156.82],[.195,156.82],[.195,155.34],[3.7,155.34],[5.65,153.51],[5.65,147.32],[3.65,145.28],[.29,145.28]],s*18.534,1.322,.11);
    crease(cheek,[v=>v.x+8],v=>{v.z-=s*Math.max(0,-v.x-8)*.125;return v});
    // Small moulded return just inside each K / L corner.
    const notch=[[-.723,-.73],[.628,-.276],[.602,.275],[-.677,.786]];
    pocket(cheek,[18.596*s,140.854,12.84],[0,s*83,0],1.35,1.52,.208,{
      profile:s>0?notch:notch.map(([x,y])=>[-x,y]).reverse(),wall:'blueEdge',floor:'navy',
      stations:[[.883,.89,.32],[.794,.822,1]]});
    const rr=[[137.01,18.53,14.28],[137.581,19.25,14.41],[137.772,19.25,14.6]];
    rings(p,'blue',rr.map(([y,w,z])=>[[6.226,y,10.17],[w-1,y,.29],[w,y,1.1],[w-1.227,y,z],[6.234,y,z+.645]].map(([x,h,d])=>[x*s,h,d])),26);
    box(p,'blue',s*14.605,156.24,3.648,9.063,1.39,7.09,.15);
  }
  // U-shaped opening follows the taper of A5. It runs right through
  // the upper skin, including the ledge behind it.
  const roof=[[147.395,18.329,16.238,5.811,.163],[150.191,18.731,13.811,6.168,.075],
   [150.552,18.774,13.466,6.566,.025],[151.802,18.894,12.292,6.848,0],[154.411,19.076,9.821,9.042,0],
   [155.061,19.13,9.194,10.043,0],[155.86,19.19,8.43,10.071,0],
   [156.812,19.121,7.256,10.071,0],[156.934,19.094,7.034,10.071,0]];
  const courses=roof.map(([y,x,z,u,d])=>{
    const r=[[u,z+.493*(6.07-u)/(x-7.11)],[u+.826,z+.493*(5.24-u)/(x-7.11)],[x-2.071,z-.496],
       [x-.492,z-.639],[x-.212,z-.708],[x-.067,z-.824],[x,z-.991]];
    const row=r.map(([a,v])=>[a,y-d*Math.max(0,a-7.12)/10.46,v]);
    return row.slice().reverse().map(([x,y,v])=>[-x,y,v]).concat([[0,y,z+.07]],row)
  });
  const upper=lip.concat(courses);
  panel(p,'blue',upper,{flip:true,
     hole:(i,j)=>((i<9||i>=13)&&(j===6||j===7))||((j===4||j===9)&&i>=3&&i<6),
     back:([x,y,z],i,j)=>{
       const u=Math.abs(j-7),outer=u>=5;
       let v=outer?1.542:u===4?1.451:1.367;
       if(i>9)v+=.114;
       if(i>=3&&i<=6){
         if(u===3){x+=Math.sign(x)*(i===4||i===5?.859:.788);v=1.044}
         if(u===2){x-=Math.sign(x)*(i===4||i===5?.365:.094)}
         if(u===2||u===3)y+=i===3||i===4?-.187:.277
       }
       return [x,y,z-v]
     },inner:'navy',flat:true});


  for(const s of sides){
    stamp(p,'か',s>0?'左胸斜面上缘':'右胸斜面上缘',[14.52*s,154.34,9.52],[-43,s*2,0]);
    stamp(p,s>0?'L':'K',s>0?'左胸进气口外侧':'右胸进气口外侧',[s*18.745,140.803,11.416],[0,83*s,0],{depth:.394});
  }
  stamp(p,'O','左进气口上方',[12.65,148.22,15.43],[-42,2,0]);
  p=P('B7',[0,5,-20],{joint:'从背部闭合，背包插头穿过中央方孔'});
  shape(p,'blue',[[-18.47,137.13],[18.47,137.13],[19.09,138.01],[19.09,155.65],[18.27,156.88],[-18.27,156.88],[-19.09,155.65],[-19.09,138.01]],-9.95,1.49,.16,[[[-5.33,144.13],[5.33,144.13],[5.33,150.22],[-5.33,150.22]]]);
  for(let s of sides){
    side(p,'blue',[[-9.92,137.19],[-.141,137.13],[-.141,145.15],[-3.95,145.14],[-5.3,146.54],[-5.3,153.39],[-3.88,155.41],[-.145,155.41],[-.145,156.85],[-9.91,156.85]],s*18.44,1.61,.1);
    box(p,'blue',s*14.605,156.15,-4.499,9.063,1.55,8.822,.14);
    box(p,'blue',s*15.329,137.92,-4.485,7.486,1.55,8.795,.12);
  }
  for(let s of sides)stamp(p,'は',s>0?'左肩轴后方':'右肩轴后方',[19.245*s,151.86,-7.32],[0,90*s,0]);
  box(p,'blue',0,156.02,-8.901,20.744,1.77,2.728,.17);
  hatch(P);
  p=P('A5',[0,17,6],{joint:'围绕 H10 嵌入胸甲的上方凹位'});
  collar(p);
}

export {backpack,rack} from './backpack.js';
