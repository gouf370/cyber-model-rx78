import {density,intervals} from './density.js';
import {hgt,eyeBottom,eyeTop,goldFacet,returnEdge,unfoldEye,redFacet} from './foil.js';
import {triangulate,word,inscribed,lettering} from './lettering.js';
// A plate uses a 100-unit width, positive Y up. Abbreviated rows indicate
// printing too small to transcribe confidently. See docs/markings.md.
export const foil={ア:'双眼与黑色眼框',イ:'前摄影机红片',ウ:'后摄影机红片'};
export const dry={
 A:'白色 E.F.S.F.',B:'深色 E.F.S.F.',C:'白色锚徽',D:'弹仓 X4',E:'锚徽与 SUPER NAPALM X4',
 F:'BEAM RIFLE 与框线',G:'HYPER BAZOOKA 与下标',H:'锚徽 · WHITE BASE 102',I:'RX-78-2 GUNDAM',
 K:'右胸折角 · DANGER',L:'左胸折角 · DANGER',M:'垂尾左锚 · E.F.S.F. / WB',N:'垂尾右锚 · E.F.S.F. / WB',O:'左胸白色短标 · A.RAY'
};
export const seals={
 あ:'右侧上指箭头 · CAUTION',い:'左侧上指箭头 · CAUTION',う:'黄色菱标 · DANGER',え:'灰色双行',お:'红色双行',か:'白色双行',
 き:'上指框标',く:'下指框标',け:'左侧成对边标',こ:'救援箭头 · PULL HANDLE',さ:'右侧成对边标',し:'灰色 CAUTION 三行',す:'白色 CAUTION 三行',
 せ:'CAUTION · 圆点在右',そ:'CAUTION · 圆点在左',た:'NO STEP',ち:'WINDOW 与上下箭头',つ:'白色横标',て:'深色上下箭头 · CAUTION',
 と:'白色上下箭头 · CAUTION',な:'黄色接地符号',に:'红色方框',ぬ:'黄色 E 形标',ね:'后腰双环 · CAUTION',の:'背包铭牌',は:'肩轴后方内向箭头',ひ:'红箭头朝左上',ふ:'红箭头朝右上'
};
export const kindNames=['成型色','箔贴','标记贴','干转印','作例加贴'];
// J appears on the supplied sheet but has no callout on P.23.
// It is deliberately absent from the assignable designs in groupFor().
export const spare={J:'E.F.S.F. · RX-78-2 · WHITE BASE'};
export const describe=id=>foil[id]||dry[id]||seals[id]||spare[id];
export const groupFor=id=>foil[id]?1:seals[id]?2:dry[id]?3:0;
// Die line in the same 100-unit coordinate system as the ink.
const eyePanel=unfoldEye(1)(eyeBottom);
const eyeUnit=50/eyePanel.at(-1)[0];
const eyePrint=ring=>ring.map(([x,y])=>[x*eyeUnit,(y+.365)*hgt*eyeUnit]);
export function foilOutline(id){
 if(id==='ア')return eyePrint(eyePanel.concat(unfoldEye(1)(eyeBottom.map(([x])=>[x,eyeTop(x)])).reverse()));
 const corners=redFacet(id==='イ'),unit=50/corners[1][0];
 return corners.map(([x,y])=>[x*unit,y*hgt*unit])
}
export function artwork(id){
 const ink=[],white='snowInk',dark='ink',gray='greyInk',red='paint',yellow='goldInk';
 const inkDefault=('ACDEFJKLMNO'.includes(id)?white:dark);
 const fill=(list,color=inkDefault)=>{for(let t of list)ink.push({t,color})};
 const poly=(loop,color,holes)=>fill(triangulate(loop,holes),color);
 const quad=(x,y,w,h)=>[[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2]];
 const bar=(x,y,w,h,c)=>{const [a,b,d,e]=quad(x,y,w,h);fill([[a,b,d],[a,d,e]],c)};
 const label=(txt,x,y,w,h,c=inkDefault,slant=.18,gap=1.5)=>fill(word(txt,x,y,w,h,slant,gap),c);
 const fitted=(txt,x,y,w,h,c,slant,slots)=>fill(inscribed(txt,x,y,w,h,slant,slots),c);
 const frame=(x,y,w,h,b,c)=>poly(quad(x,y,w,h),c,[quad(x,y,w-2*b,h-2*b)]);
 function beacon(sign){
    // The diagonal breaks switch quadrants on the companion design.
    const pos=(r,a)=>[sign*(38.8+Math.cos(a)*r),.08+Math.sin(a)*r];
    for(let phase of [0,Math.PI]){
      const a=Array.from({length:20},(_,i)=>.846+phase+i*(Math.PI-.28)/19);
      poly([...a.map(v=>pos(11.2,v)),...a.reverse().map(v=>pos(7.03,v))]);
    }
    poly(Array.from({length:24},(_,i)=>pos(3.34,Math.PI*i/12)));
 }
 // Top and bottom strokes converge to tips. Leave the field between the
 // flukes and upper arm open, including the two narrow inside corners.
 const anchor=(x,y,h,c,ratio=1)=>poly([[0,51],[5.36,9],[44,4],[5.65,.1],[2.08,-42],[42,-30],[0,-50],[-42,-30],[-2.08,-42],[-5.65,.1],[-44,4],[-5.36,9]].map(([u,v])=>[x+u*h*ratio/100,y+v*h/100]),c);
 // Each interval was measured in the original image, before fitting to
 // the placement. A pair of edge profiles represents one unreadable group.
 function copy(name,x,y,w,h,color){
   ribbons(density[name],0,color,x,y,w,h,100,intervals[name]);
 }

 // Microcopy grouped from film and transfer macros. Read low-contrast
 // samples as small nicks along the original line edge, not as letters.
 function ribbons(source,index,c,x,y,w,h,span,groups){
   for(const [left,right] of groups){
     const rows=source[index++],n=rows[0].length;
     const x0=x+w*(left/span-.5),pitch=w*(right-left)/(span*n);
     const elbow=source===density.elbow,shoulder=source===density.I;
     const heavy=source===density.G||source===density.KL;
     // Effective white line width in the photos differs considerably
     // from the elbow's dark rows. Allow for the light visible within
     // each word while retaining one connected shape per group.
     const edge=heavy ? .486 : elbow ? .386 : shoulder ? (index<=2 ? .429 : .406) : .449;
     const outline=(s,side)=>{
       const point=(u,d=0)=>[x0+u*pitch,y+side*h*(edge-d)];
       const rim=u=>Math.max(0,3-Number(s[u]))*.039;
       const bevel=Math.min(.29,h*.064/pitch);
       const path=[point(0,rim(0))];
       if(rim(0))path.push(point(bevel));
       for(let j=1;j<n-1;j++){
         const low=+s[j];
         if(low>=6||s[j-1]<low||s[j+1]<=low)continue;
         let a=j;
         while(a>1&&+s[a-1]===low)a--;
         const rise=+s[j+1]-low,fall=+s[a-1]-low;
         if(fall<=0)continue;
         const slope=(fall+rise)/2;
         const depth=Math.min(edge*.865,(heavy ? .68 : 1)*(.102+.032*(5-low)+.024*slope));
         const half=.5*(j-a)+Math.min(.705,h*((elbow ? .119 : .095)+.012*slope+.005*(5-low))/pitch);
         const u=(j+a+1)*.5,r=Math.min(.894,.51+.081*rise),l=Math.min(.894,.51+.081*fall);
         path.push(point(u-half),point(u-half*l,depth),point(u+half*r,depth),point(u+half));
       }
       if(rim(n-1))path.push(point(n-bevel));
       path.push(point(n,rim(n-1)));
       return path;
     };
     poly(outline(rows[1],-1).concat(outline(rows[0],1).reverse()),c);
   }
 }
 function arrowPair(x,y,w,h,c){
    poly([[-.5,.168],[0,.5],[.5,.168],[.345,.05],[.128,.203],[.128,-.203],[.345,-.05],[.5,-.168],[0,-.5],[-.5,-.168],[-.345,-.05],[-.128,-.203],[-.128,.203],[-.345,.05]].map(([u,v])=>[x+w*u,y+h*v]),c);
 }
 const efsf=[[0,90],[101,126],[143,232],[237,262],[276,381],[400,425],[441,530],[534,559]];
 const hullNumber=[[0,9.97],[12.63,32.56],[35.77,55.41]];
 const modelNumber=[[0,9.56],[10.87,22.04],[21.95,26.55],[25.39,35.27],[37.06,46.79],[48.39,53.12],[54.17,63.12]];
 switch(id){
 case 'ア':{
   poly(foilOutline(id),'black');
   for(let sign of [-1,1]){
     const unfold=unfoldEye(sign);
     poly(eyePrint(unfold(goldFacet)),'eye');poly(eyePrint(unfold(returnEdge)),'foilEdge');
   }
   break;
 }
 case 'イ':case 'ウ':poly(foilOutline(id),'lens');break;
 case 'A':case 'B':
  // Four full stops. The white variant is also visible on a custom shield.
  fitted('E.F.S.F.',0,0,100,16.32,inkDefault,.174,efsf);break;
 case 'C':anchor(0,0,111);break;
 case 'D':
  // Three lines of very different lengths, all centred on the same axis.
  fitted('X4',32.42,0,35.16,13.05,white,.226,[[0,20.4],[22.94,41.04]]);
  copy('podTitle',-21.37,5.76,9.94,2.45,white);
  copy('podLong',-21.37,-1.45,57.26,2.92,white);
  copy('podShort',-21.37,-5.33,48.69,2.87,white);break;

 case 'E':
  anchor(-41.51,0,22.9,white,.842);
  label('SUPER',-1.68,6.57,39.39,6.72,white,.178,1.18);
  bar(38.52,7.19,21.19,1.27);bar(38.52,3.96,10.52,1.3);
  label('NAPALM',4.49,-5.75,51.9,6.88,white,.178,1.15);
  fitted('X4',40.95,-5.75,18.1,6.93,white,.218,[[0,20.4],[22.94,41.04]]);break;
 case 'F':
  // Dalong m111_20. White field, narrow reverse title panel and two rules.
  // Estimate after removing the photographed roll (25.37 degrees).
  // Coordinates below are widths on that same line, not font advances.
  fitted('BEAMRIFLE',-15.665,0,68.67,6.414,white,.172,
    [[0,19.31],[21.044,39.08],[40.42,62.897],[64.24,92.925],
     [109.08,129.48],[131.86,137.142],[140.635,159.864],[161.1,177.47],[179.47,199.273]]);
  {
    const lean=path=>path.map(([x,y])=>[x+.153*y+.061,y]);
    poly(lean(quad(37.07,-.363,25.039,5.36)),white,[lean(quad(41.09,-.363,15.715,4.17))]);
    for(const [x,y,w,h] of [[41.03,.516,13.443,1.014],[37.443,-1.232,6.273,.897],[44.46,-1.232,6.245,.897]]){
      poly(lean(quad(x,y,w,h)),white)
    }
  }break;
 case 'G':{
  // The narrow A/Z and K/A spaces and the filled left tab on the
  // sloping strip survive in both the dry sheet and the applied mark.
  fitted('HYPERBAZOOKA',0,4.68,100,6.28,dark,.214,[
   [0,17.84],[19.49,37.91],[40.07,58.15],[60.1,76.77],[78.48,96.7],
   [111.61,130.14],[130.98,152.11],[152.94,170.56],[172.32,192.29],
   [193.45,213.66],[215.89,234.17],[235.09,256.41]]);
  ribbons(density.G,0,dark,2.23,-.82,20.21,1.06,51.45,[[0,35.77],[37.62,51.45]]);
  ribbons(density.G,2,dark,1.99,-2.58,36.19,1.075,93.16,[[0,15.69],[17.5,82.05],[83.97,93.16]]);
  const lean=loop=>loop.map(([x,y])=>[x+.19*(y+5.73),y]);
  poly(lean(quad(.26,-5.73,68.14,3.8)),dark,[lean(quad(3.81,-5.73,59.36,2.46))]);
  ribbons(density.G,5,dark,3.81,-5.73,56.78,.917,146.75,
    [[0,35.84],[37.92,50.96],[52.83,68.9],[70.5,134.59],[136.21,146.75]]);break;
 }
 case 'H':
  anchor(-36.11,.3,33.9,dark,.932);
  label('WHITE BASE',17.6,10.92,61.7,5.37,dark,.146,1.43);
  fitted('102',17.49,-7.07,64.38,19.45,dark,.151,hullNumber);break;
 case 'I':
  // Same-kit photo m111_08, top 64 px vs bottom 74. Optical tuck of X-7.
  fitted('RX-78-2',0,14.69,86.62,12.19,dark,.169,modelNumber);
  label('GUNDAM',0,.81,99.76,12.22,dark,.169,1.27);
  // The lower row splits into four groups, the upper into two.
  // Projected widths in gudam_n_GFighter_021, measured against a 209 px footer.
  ribbons(density.I,0,dark,0,-14.86,69,1.77,209,[[47.5,129.6],[131.4,163.2]]);
  ribbons(density.I,2,dark,0,-18.33,69,1.765,209,[[0,36],[39,81.5],[84.6,185.3],[188.4,209]]);break;
 case 'J':
  // Gunmod _DSC sheet and Robot Watch gundam_47. The type and the
  // boxed legend are separate from the large 102 and the small hull code.
  fitted('E.F.S.F.',-1.34,19.43,70.47,11.04,white,.174,efsf);
  fitted('RX-78-2',-28.26,3.53,23.06,3.19,white,.169,modelNumber);
  label('GUNDAM',-28.26,-1.41,26.68,3.21,white,.169,1.27);
  fitted('102',18.67,.62,49.05,14.73,white,.151,hullNumber);
  frame(0,-19.37,100,10.44,.697,white);
  label('WHITE BASE',-.09,-19.38,76.32,6.26,white,.152,1.49);
  break;
 case 'K':case 'L':{
  const s=id==='K'?-1:1;
  // The hook is only mirrored horizontally. The plate below the hook
  // has the same reading order and line breaks on either side.
  poly([[-50,32.8],[21.87,9.76],[-19.38,-26.26],[-22.78,-20.2],
    [7.04,6.7],[-46.46,25.45]].map(([x,y])=>[s*x,y]));
  const tx=s*21.88;
  label('DANGER',tx,-13.99,35.09,5.73,white,.064,1.14);
  ribbons(density.KL,0,white,tx,-20.48,56.24,3.03,78.12,[[7.5,25.4],[28.35,40.58],[43.17,56.58],[59.27,73.45]]);
  ribbons(density.KL,4,white,tx,-25.4,56.24,3.15,78.12,[[0,13.08],[16.11,37.57],[39.99,64.51],[67.05,78.12]]);
  ribbons(density.KL,8,white,tx,-30.34,56.24,3.07,78.12,[[5.83,32.47],[35.81,43.8],[46.04,53.77],[56.89,71.22]]);break;
 }
 case 'M':case 'N':{
  const s=id==='M'?-1:1;
  anchor(25.26*s,22.64,54.1,white,.918);
  fitted('E.F.S.F.',-24.18*s,-1.15,48.04,8.63,white,.171,efsf);
  fitted('WB',0,-29.53,100,31.45,white,.182,[[0,28.72],[33.83,50.98]]);break;
 }
 case 'O':{
  // The enlarged left breast in ptmask photographs _015 and _021
  // separates the A and Y at the end. Keep the dot on the baseline.
  // The two smaller bowls on the left are traced, not transcribed.
  const lean=ring=>ring.map(([x,y])=>[x+.195*(y+4.96),y]);
  const bowl=[[0,3.77],[.94,4.42],[2.48,4.8],[9.04,4.8],[10.65,4.35],[11.52,3.31],
   [11.84,1.78],[11.84,-1.74],[11.38,-3.42],[10.35,-4.4],[8.86,-4.8],
   [2.67,-4.8],[1.28,-4.43],[.08,-3.36],[-.34,-1.79],[-.34,1.88]];
  const hole=[[2.89,1.14],[3.29,1.82],[4.1,2.01],[7.6,2.01],[8.45,1.75],[8.75,.99],
   [8.75,-1.04],[8.41,-1.77],[7.72,-1.99],[4.09,-1.99],[3.16,-1.69],[2.89,-.87]];
  const offset=(x,ring)=>lean(ring.map(([u,v])=>[u+x,v-.16]));
  poly(offset(-50.2,bowl),white,[offset(-50.2,hole)]);
  poly(offset(-36.35,[[0,4.8],...bowl.slice(2,11),[3.12,-4.8],[3.12,-8.64],[0,-8.64]]),
    white,[offset(-36.35,hole)]);
  fitted('A.RAY',17.98,1.35,64.04,12.82,white,.194,
   [[0,10.47],[11.54,13.87],[15.42,25.67],[26.92,37.52],[36.1,46.36]]);break;
 }
 case 'あ':case 'い':{
  const s=id==='あ'?1:-1;
  // Arrow on the outside, type is always upright. The shaft leans
  // towards the title and returns only below the baseline.
  poly([[30.6,-2.9],[45.42,-2.9],[41.4,14.96],[36.86,14.96],
        [40.44,29.06],[48.49,14.96],[45.04,14.96],[50,-6.95],[30.6,-6.95]].map(([x,y])=>[s*x,y]));
  label('CAUTION',-10.45*s,8.68,79.1,11.29,dark,0,1.23);
  ribbons(density.elbow,0,dark,-17.45*s,-11.97,65.1,5.34,34.44,[[0,18.42],[20.49,34.44]]);
  ribbons(density.elbow,2,dark,-9.45*s,-23.48,81.1,5.13,1,[[0,1]]);break;
 }
 case 'う':{
  // DANGER occupies just under four fifths of the yellow patch. Keep
  // the tiny leading lozenge and the D, A and R counters clear (m111_161).
  const edge=[[-50,2.5],[-49.3,7.52],[-46,11.24],[-41.6,12.14],[43.9,12.14],[48.26,10.66],[50,7.8],
   [50,-5.8],[48.54,-9.3],[44,-11.07],[-41.7,-11.07],[-47,-9.6],[-49.34,-5.9]];
  const diamond=[[-44.63,1.17],[-39.57,7.33],[-34.45,1.17],[-39.57,-4.99]];
  const text=lettering('DANGER',7.81,.87,76.78,12.4,0,1.47);
  poly(edge,yellow,[diamond,...text.map(g=>g.edge)]);
  poly(diamond,dark);
  for(const letter of text){
    for(const h of letter.holes)poly(h,yellow);
    fill(letter.tri,dark)
  }
  copy('warning',0,-21.83,82.78,7.9,yellow);
  break;
 }
 case 'え':case 'お':case 'か':{
  const c=({え:gray,お:red,か:white})[id];
  // The same five groups repeat on the rear of the head, the forearm
  // and blue torso. The upper line has just one clear word gap.
  ribbons(density.dual,0,c,.17,6.74,100,6.42,100,[[7.135,71.18],[75.54,92.865]]);
  ribbons(density.dual,2,c,0,-6.43,100,6.61,100,[[0,21.83],[26.12,84.46],[88.57,100]]);break;
 }
 case 'き':case 'く':{
  const s=id==='き'?1:-1;
  poly([[-13.45,s*13.48],[0,s*27.22],[13.45,s*13.48]]);
  const bracket=[[-50,6.33],[-47.8,9.44],[47.82,9.44],[50,6.33],[50,-3.98],[37.42,-3.98],
    [33.74,4.52],[-33.34,4.52],[-37.4,-3.98],[-50,-3.98]];
  for(const face of [1,-1])poly(bracket.map(([x,y])=>[x,s*(-8.44+face*(y+8.44))]));
  copy('bracket',-.48,-8.37*s,66.91,6.87,dark);break;
 }
 case 'け':case 'さ':{
  const s=id==='け'?-1:1;
  poly([[50,-10.55],[44.9,10.77],[37.8,10.77],[42.87,-10.55]].map(([x,y])=>[x*s,y]),white);
  poly([[36.7,-2.66],[29.65,1.49],[29.65,-6.73]].map(([x,y])=>[x*s,y]),white);
  copy('edgeTop',-7.37*s,.85,66.66,5.96,white);
  copy('edgeBase',-17.62*s,-7.66,64.76,6.09,white);break;

 }
 case 'こ':{
  // Rectified from the in-box adhesive in ptmask's _020 macro.
  // The untrimmed carriers in m111_78 and _110 cover four corners.
  label('PULL HANDLE',-28.65,15.74,42.37,5.19,white,0,1.53);
  label('TO JETTISON',-28.65,7.64,38.07,5.09,white,0,1.59);
  label('CANOPIES',-28.65,-.46,30.53,5.13,white,0,1.41);
  const opening=quad(-28.65,-12.58,20.21,9.68);
  poly(quad(-28.65,-12.58,23.94,13.28),dark,[opening]);
  poly(opening,white);
  const a=25.29*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a);
  const xy=([x,y])=>[23.53+x*ca-y*sa,.45+x*sa+y*ca];
  poly([[-28.65,0],[-15.44,7.57],[-15.44,-7.57]].map(xy),yellow);
  const strip=[[-15.44,3.94],[27.39,3.94],[27.39,-3.94],[-15.44,-3.94]];
  // Knockouts keep both colours coplanar in GLB as well as the web view.
  const legend=lettering('RESCUE',7.03,.03,32.33,5.71,0,1.12);
  // Triangulate on the type baseline before rotating. The long collinear
  // runs between letters otherwise create degenerate needle triangles.
  fill(triangulate(strip,legend.map(g=>g.edge)).map(t=>t.map(xy)),yellow);
  for(const letter of legend){
    for(const h of letter.holes)poly(h.map(xy),yellow);
    fill(letter.tri.map(t=>t.map(xy)),dark);
  }
  break;
 }
 case 'し':case 'す':case 'た':{
  const c=id==='し'?gray:white;
  if(id==='た')label('NO STEP',0,10,59,8.8,white,0,1.95);
  else label('CAUTION',0,8.21,id==='し'?56.5:55.1,7.99,c,0,1.34);
  if(id==='た'){
    copy('stepLong',0,-2.19,100,4.84,c);
    copy('stepShort',0,-10.93,72.3,4.68,c);

  }else{
    copy('cautionUpper',0,-1.97,100,5.38,c);
    copy('cautionLower',0,-10.53,71.98,5.16,c);

  }
  break;
 }
 case 'せ':case 'そ':{
  const s=id==='せ'?1:-1;
  label('CAUTION',-15.38*s,7.54,50.1,7.33,dark,0,1.04);
  beacon(s);
  copy('ringLong',-13.39*s,-1.24,73.22,4.43,dark);
  copy('ringShort',-15.42*s,-8.44,61.78,4.67,dark);break;

 }
 case 'ち':
  arrowPair(-39.31,.02,21.38,29.11,dark);
  label('WINDOW',4.42,.53,53.76,7.55,dark,0,1.32);
  copy('window',23.56,-12.52,52.88,5.53,dark);break;
 case 'つ':
  copy('whiteLong',0,4.48,100,5.57,white);
  copy('whiteShort',0,-4.71,79.18,5.4,white);break;

 case 'て':case 'と':{
  const c=id==='て'?dark:white;
  arrowPair(0,13.22,39.36,53.83,c);
  label('CAUTION',0,-32.68,100,15.53,c,0,1.16);break;
 }
 case 'な':
  // Protective earth symbol, not a filled arrow (Ameblo rear close-up).
  poly([[-5.17,46.54],[5.17,46.54],[5.17,22.4],[30.38,22.4],[30.38,14.11],[-30.38,14.11],[-30.38,22.4],[-5.17,22.4]],yellow);
  bar(0,2.88,43.58,8.06,yellow);bar(0,-10.56,28.27,7.87,yellow);
  copy('groundLong',0,-27,95,9.15,white);copy('groundShort',0,-40,30.34,9.18,white);break;

 case 'に':
  poly(quad(0,15.66,81.83,40.2),red,[quad(0,15.66,47.46,21.71)]);
  copy('redLong',0,-17.83,100,11.06,red);
  copy('redShort',0,-33.97,68.6,10.51,red);break;
 case 'ぬ':
  // The two upper strokes reach the same edge on zv20 and pto17.
  // The lowest one reaches only ~76% of that width.
  poly([[-27.27,46],[27.27,46],[27.27,38.21],[-3.81,38.21],[-3.81,20.63],[27.27,20.63],[27.27,12.37],
    [-3.81,12.37],[-3.81,-5.03],[14.08,-5.03],[14.08,-12.72],[-27.27,-12.72]],yellow);
  copy('rearFirst',0,-23,68.3,7.77,white);
  copy('rearMiddle',0,-33.9,96,8.46,white);
  copy('rearLast',0,-44.6,61.45,7.38,white);break;

 case 'ね':{
  // Interlocked, interrupted hexagonal links. Keep an air gap on the overlap.
  const link=[[-36,3],[-36,24],[-21,38],[-5,38],[10,24],[10,1],[1,-7],[1,18],[-7,26],[-18,26],[-25,18],[-25,-6]];
  for(const sign of [-1,1])poly(link.map(([x,y])=>[x*sign+sign*1.7,sign*y+17.4]),dark);
  label('CAUTION',0,-36,80,11.12,dark,0,1.3);
  copy('links',0,-51.1,98,7.2,dark);break;
 }
 case 'の':
  // Rear photo pto17. The inner columns are ragged, the outer
  // margins line up. Only the third left row has a clear word break.
  frame(0,0,98,55.17,3.78,white);
  for(let i=0;i<4;i++)
    copy('plate'+i,0,[15.49,5.08,-5.89,-16.28][i],76.12,5.89,white);
  break;

 case 'は':
  for(const s of [-1,1]){
   poly([[26.15,26.67],[3.36,21.65],[3.36,.42],[26.15,-4.83],[26.15,.71],
     [9.06,4.48],[9.06,17.58],[26.15,21.46]].map(([x,y])=>[s*x,y]),white);
   poly([[21.54,11.35],[32.18,19.83],[32.18,14.03],[43.48,14.03],
     [43.48,8.46],[32.18,8.46],[32.18,2.97]].map(([x,y])=>[s*x,y]),white);
  }
  copy('shoulderLong',0,-15.58,100,8.8,white);
  copy('shoulderShort',0,-26.93,79.1,8.03,white);break;
 case 'ひ':case 'ふ':{
  const s=id==='ひ'?-1:1;
  poly([[50,46.4],[-.65,46.4],[11.21,34.35],[-1.6,21.68],
    [25.2,-5.23],[38.46,7.47],[50,-4.65]].map(([x,y])=>[s*x,y]),red);
  copy('hook0',-s*30.91,20.05,38.18,15.24,dark);
  copy('hook1',-s*21.89,-4.26,33.07,12.83,dark);
  copy('hook2',-s*21.62,-23.45,46.04,12.78,dark);
  copy('hook3',-s*17.19,-42.26,57.61,12.34,dark);break;

 }
 default:throw Error('Not on the guide '+id);
 }
 return ink
}
