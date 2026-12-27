import {triangulate,word} from './lettering.js';
// A plate uses a 100-unit width, positive Y up. Abbreviated rows indicate
// printing too small to transcribe confidently. See docs/markings.md.
export const foil={ア:'双眼与黑色眼框',イ:'前摄影机红片',ウ:'后摄影机红片'};
export const dry={
 A:'白色 E.F.S.F.',B:'深色 E.F.S.F.',C:'白色锚徽',D:'弹仓 X4',E:'锚徽与 SUPER NAPALM X4',
 F:'BEAM RIFLE 与框线',G:'HYPER BAZOOKA 与下标',H:'锚徽 · WHITE BASE 102',I:'RX-78-2 GUNDAM',
 K:'右胸折角',L:'左胸折角',M:'垂尾锚徽居左 · WB',N:'垂尾锚徽居右 · WB',O:'左胸白色短标'
};
export const seals={
 あ:'右钩微标',い:'左钩微标',う:'黄色横警示',え:'灰色双行',お:'红色双行',か:'白色双行',
 き:'上指框标',く:'下指框标',け:'左侧成对边标',こ:'斜黄条',さ:'右侧成对边标',し:'灰色三行',す:'白色 CAUTION 三行',
 せ:'CAUTION · 圆点在右',そ:'CAUTION · 圆点在左',た:'NO STEP',ち:'WINDOW 与上下箭头',つ:'白色横标',て:'深色上下箭头',
 と:'白色上下箭头',な:'黄色箭头',に:'红色方框',ぬ:'黄色 E 形标',ね:'后腰环徽',の:'背包铭牌',は:'肩后交叉纹',ひ:'红箭头朝左上',ふ:'红箭头朝右上'
};
export const kindNames=['成型色','箔贴','标记贴','干转印'];
export const describe=id=>foil[id]||dry[id]||seals[id];
export const groupFor=id=>foil[id]?1:seals[id]?2:dry[id]?3:0;
export function artwork(id){
 const ink=[],white='snowInk',dark='ink',gray='greyInk',red='paint',yellow='goldInk';
 const inkDefault=('ACDEFKLMNO'.includes(id)?white:dark);
 const fill=(list,color=inkDefault)=>{for(let t of list)ink.push({t,color})};
 const poly=(loop,color,holes)=>fill(triangulate(loop,holes),color);
 const quad=(x,y,w,h)=>[[x-w/2,y-h/2],[x+w/2,y-h/2],[x+w/2,y+h/2],[x-w/2,y+h/2]];
 const bar=(x,y,w,h,c)=>{const [a,b,d,e]=quad(x,y,w,h);fill([[a,b,d],[a,d,e]],c)};
 const label=(txt,x,y,w,h,c=inkDefault,slant=.18,gap=1.5)=>fill(word(txt,x,y,w,h,slant,gap),c);
 const stroke=(x,y,u,v,w,c)=>{
   let h=w/(2*Math.hypot(u-x,v-y)),a=(v-y)*h,b=(x-u)*h;
   poly([[x-a,y-b],[u-a,v-b],[u+a,v+b],[x+a,y+b]],c);
 };
 const frame=(x,y,w,h,b,c)=>poly(quad(x,y,w,h),c,[quad(x,y,w-2*b,h-2*b)]);
 function beacon(x,y){
    // Broken circular outline with a central dot, as enlarged at the ankle.
    const pos=(r,a)=>[x+Math.cos(a)*r,y+Math.sin(a)*r];
    for(let s of [0,Math.PI]){
      let a=Array.from({length:12},(_,i)=>.149+s+i*(Math.PI-.298)/11);
      poly([...a.map(v=>pos(11.49,v)),...a.reverse().map(v=>pos(8.97,v))]);
    }
    poly(Array.from({length:12},(_,i)=>pos(3.18,Math.PI*i/6)))
 }
 const anchor=(x,y,h,c)=>poly([[0,53],[5,11],[44,5],[5,1],[3,-38],[43,-29],[0,-50],[-43,-29],[-3,-38],[-5,1],[-44,5],[-5,11]].map(([u,v])=>[x+u*h/100,y+v*h/100]),c);
 // Short alternating stems and counters retain the weight of the tiny type
 // without inventing safety text. The printed word breaks follow the photos.
 function row(x,y,w,h,c,pattern=[21,14,8,19,6,15]){
  let l=pattern.reduce((sum,k)=>sum+k,0)+(pattern.length-1)*3,start=x-w/2,seed=Math.round(w*11+y*17+h*31);
  for(const k of pattern){
    const a=w*k/l,count=Math.max(1,Math.min(9,Math.round(a/(h*.91)))),em=a/count;
    for(let i=0;i<count;i++){
      seed=(Math.imul(1664525,seed)+1013904223)>>>0;
      let q=(seed>>19)&15,mid=start+em*(i+.5),ht=h*(q%3===0?.67:.78);
      // Two strokes per unit. A small notch keeps the runs open at inspection scale.
      const sign=q&1?1:-1;
      if(em<.51*h||q===9||q===14)bar(mid,y,em*.77,ht,c);
      else{
        let side=q&4?1:-1;
        bar(mid+side*em*.283,y,em*.195,ht,c);
        bar(mid-side*em*.021,y+sign*ht*(q&2?.13:.34),em*.411,ht*(q&2?.59:.307),c);
        bar(mid-side*em*.299,y+sign*ht*.05,em*.177,ht*(q&8?.91:.66),c)
      }
    }
    start+=a+3*w/l;
  }
 }
 function arrowPair(x,y,w,h,c){
    poly([[-.5,.16],[0,.5],[.5,.16],[.36,.053],[.095,.235],[.095,-.235],[.36,-.053],[.5,-.16],[0,-.5],[-.5,-.16],[-.36,-.053],[-.095,-.235],[-.095,.235],[-.36,.053]].map(([u,v])=>[x+w*u,y+h*v]),c);
 }
 switch(id){
 case 'A':case 'B':label('E.F.S.F.',0,0,100,16.2,inkDefault,.188,1.84);break;
 case 'C':anchor(0,0,111);break;
 case 'D':
  label('X4',31,-.45,37,15.6);row(-19,3.7,23,1.84);row(-19,.12,46,2.12);row(-19,-3.8,59,2.3);break;
 case 'E':
  anchor(-38,0,27);label('SUPER',-3.8,6.1,44,8.9);bar(33,7.8,25,1.66);bar(33,4.27,14,1.4);
  label('NAPALM',.44,-6.42,53.2,8.85);label('X4',39.8,-6.42,20.4,8.85);break;
 case 'F':
  label('BEAM RIFLE',-14.45,0,71.1,6.84);
  frame(37,-.24,25.3,5.78,.72);bar(28.68,-.24,8.12,4.63);
  bar(40.85,.71,13.5,.98);bar(38.38,-1.18,8.56,1);bar(45.67,-1.18,4.1,1);break;
 case 'G':
  label('HYPER BAZOOKA',0,4.5,100,6.54);row(0,-.86,19,1.08);row(0,-2.4,37,1.08);bar(-30,-4.7,8.4,2.74);
  frame(3.84,-4.7,59.66,2.74,.49);row(4.24,-4.7,56.62,1.38,undefined,[4,14,7,8,4,8,12,11,8]);break;
 case 'H':
  anchor(-33.54,-.62,36.2);label('WHITE BASE',16,13.19,64,5.54,dark,.135,2.1);
  label('102',16.62,-6.12,66,19.95,dark,.208,1.77);break;
 case 'I':
  label('RX-78-2',0,19.12,89.1,14.16,dark,.16,1.35);label('GUNDAM',0,2.79,99.7,14.22,dark,.16,1.09);
  row(0,-15.15,36,2.85);row(0,-19.33,68,2.52,dark,[14,8,9,12,5,4,15,5,11]);break;
 case 'K':case 'L':{
  const s=id==='K'?-1:1;
  poly([[-27,35],[46,9],[-8,-38],[-16,-35],[28,6],[-30,28]].map(([x,y])=>[s*x,y]));
  row(s*33,-20.4,26,4.9,white,[7,11,8]);row(s*30,-26.7,36,4.15,white);
  row(s*29,-32.2,40,3.95,white);row(s*27,-37.5,35,3.78,white);break;
 }
 case 'M':case 'N':{
  const s=id==='M'?-1:1;
  anchor(24*s,27,47);row(-21*s,10,42,4,white,[6,5,8,6,9]);label('WB',0,-18,99,31.4,white,.217,1.98);break;
 }
 case 'O':row(0,0,98,8.9,white,[9,4,2,6,6,4,8,6]);break;
 case 'あ':case 'い':{
  const s=id==='あ'?1:-1;
  bar(s*45,9,7.2,28);bar(s*40,-3.4,13,5);bar(s*41.4,21,10,5);
  row(-12*s,9,73,6);row(-8*s,-5,67,4,gray);row(-3*s,-14,76,5);break;
 }
 case 'う':
  bar(0,3.3,95,12.5,yellow);row(0,-7.77,76,4.2,yellow);break;
 case 'え':case 'お':case 'か':{
  const c=({え:gray,お:red,か:white})[id];
  row(0,5.87,79.4,6,c,[13,27,33,20]);row(0,-5.8,99,6.8,c);break;
 }
 case 'き':case 'く':{
  const s=id==='き'?1:-1;
  poly([[-10,s*11],[0,s*22],[10,s*11]]);
  for(const a of [-1,1]){bar(0,a*11-4*s,91,3.25);bar(a*45,-4*s,3.5,22)}
  row(0,-4*s,66,5.1,dark,[19,23,15,13]);break;
 }
 case 'け':case 'さ':{
  let s=id==='け'?-1:1;
  bar(s*48,0,3.8,25,white);bar(s*43,10,11,4,white);bar(s*43,-10,11,4,white);
  row(-4*s,5,82,4.3,white);row(-10*s,-5.5,70,4.4,white);break;
 }
 case 'こ':
  frame(-31,-8,29,14,3,white);stroke(-7,-4,40,18,10,yellow);stroke(-9,-13,39,9,3,white);bar(46,21,6,7,white);break;
 case 'し':case 'す':case 'た':{
  const c=id==='し'?gray:white;
  if(id==='た')label('NO STEP',0,10,59,8.8,white,0,1.95);
  else if(id==='す')label('CAUTION',0,8.21,55.1,7.99,white,0,1.34);
  else row(0,8,51,4.36,c);
  row(0,-1,99,4.23,c,[10,15,10,6,17,9,20]);row(0,-9,70,4.26,c);break;
 }
 case 'せ':case 'そ':{
  let s=id==='せ'?1:-1;
  label('CAUTION',-13*s,7.6,50,7.17,dark,0,1.04);
  beacon(s*37,0);
  row(-9*s,-1.3,62,3.1,dark);row(-11*s,-8.17,74,3.18,gray);break;
 }
 case 'ち':
  arrowPair(-39,1,21.6,27,dark);
  label('WINDOW',4.3,3,56.1,8.4,dark,0,1.32);row(21.5,-9,56,3.8,gray);break;
 case 'つ':row(0,3.9,98,6.6,white,[18,17,7,12]);row(0,-5.92,76,4.07,white);break;
 case 'て':case 'と':{
  const c=id==='て'?dark:white;
  arrowPair(0,15,44,56,c);row(0,-23.4,89,8.4,c);row(0,-35.7,65,5.1,c);break;
 }
 case 'な':
  poly([[-9,45],[9,45],[9,5],[37,16],[0,-29],[-37,16],[-9,5]],yellow);
  row(0,-39,95,7.9,white);row(0,-49,37,5.1,white);break;
 case 'に':
  frame(0,10,80,40,11,red);row(0,-21,97,7.5,red);row(0,-33,65,5.2,red);break;
 case 'ぬ':
  label('E',0,10,50,50,yellow,0);row(0,-28,94,8,white);row(0,-40,69,5,white);break;
 case 'ね':{
  for(let s of [-1,1])poly([[-38,-11],[-38,19],[-19,34],[0,34],[14,20],[14,-9],[2,-9],[2,15],[-3,21],[-14,21],[-25,13],[-25,-11]].map(([x,y])=>[s*(x-18)*.728,s*(y+3)*.92+15]),gray);
  row(0,-30,70,5.6,gray);row(0,-41,96,5.92,gray);break;
 }
 case 'の':
  frame(0,0,98,59,2.68,white);
  for(let i=0;i<4;i++){row(-20,17.8-11.37*i,i===0?36:42,3.16,white,[5,11,9]);row(24,17.8-11.37*i,22,3.65,white,[6,4])}break;
 case 'は':
  for(let s of [-1,1])stroke(-39,s*17,39,-s*10,5.2,white);
  row(0,-24,98,6,white);break;
 case 'ひ':case 'ふ':{
  const s=id==='ひ'?-1:1;
  poly([[47,31],[8,31],[16,22],[4,10],[25,-11],[37,1],[47,-8]].map(([x,y])=>[s*x,y]),red);
  row(-s*22,15,32,8,dark,[8,7,11]);row(-s*20,-1,28,4.4,gray,[8,6,5]);
  row(-s*23,-12,34,4.61,gray);row(-s*25,-24,43,4.69,gray);break;
 }
 default:throw Error('Not on the guide '+id);
 }
 return ink
}
