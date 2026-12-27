import {stamp} from './marks.js';
import {factory,sub,box,loft,shape,side,flat,rings,rod,cyl,tube,disk,ball,strut,sides,motion,slide,polyhedron} from './tools.js';
// p.20. Rear handle frame is part of this shield, independent from both arms.
// The white frame has a through-window and guide track, visible from both sides.
export function shield(){
  const P=factory('shield'),w=54.7,y=43.37;
  const hole=(a,b,y)=>[[-a,y-b],[a,y-b],[a,y+b],[-a,y+b]];
  const hex=[[-13.14,-w],[13.14,-w],[22.03,6.37],[13.32,w],[-13.32,w],[-22.03,6.37]];
  let p=P('D22',[0,0,-8],{joint:'盾牌白色底板，前方嵌入 A17，背面有贯通长槽'});
  const slot=hole(2.41,16.08,-13.51),runner=hole(1.55,5.56,25.46);
  // Thin front/rear skins sandwich the sliding shutter, leaving the glass open.
  shape(p,'white',hex,-.925,.62,.12,[hole(7.12,2.87,y),slot,runner]);
  shape(p,'white',hex,.947,.576,.10,[hole(7.12,2.87,y),slot,runner]);
  shape(p,'white',hex,0,1.33,.097,[hole(7.83,8.07,39.51),slot,hole(2.27,7.56,24.4)]);
  // Raised, open rectangular viewport surround.
  shape(p,'white',hole(8.66,4.34,y),3.3,4.83,.18,[hole(7.12,2.89,y)]);
  for(let s of sides){
    // Tapered strips follow the rear edge. Fine ribs are moulded into the backing plate.
    for(let j=0;j<2;j++){
      let a=j?54.45:-54.45,b=6.37;
      strut(p,'white',[s*12.91,a,-1.57],[s*21.67,b,-1.57],1.19,2.04,.21);
      strut(p,'ceramic',[s*10.89,a*.81,-1.29],[s*19.02,b,-1.29],.43,.64,.1);
    }
    box(p,'white',s*3.47,-13.3,-1.87,1.06,34.48,1.72,.19);
    box(p,'off',s*3.1,25.37,-1.56,.81,14.13,1.21,.14);
    box(p,'white',s*10.54,31.83,-1.68,6.53,5.52,2.55,.27);
    box(p,'white',s*9.48,42.58,-1.47,.87,18.22,1.37,.21);
    for(let j=0;j<18;j++)box(p,'off',s*3.08,-28.44+j*1.72,-2.08,1.58,.47,.87,.08);
    // Rear stiffener lattice and the recessed service panels visible on D22.
    function bead(points,t=.47,depth=.61,c='ceramic'){
      for(let i=1;i<points.length;i++){
        const A=points[i-1],B=points[i];
        strut(p,c,[s*A[0],A[1],-1.235-.36*depth],[s*B[0],B[1],-1.235-.36*depth],t,depth,.075)
      }
    }
    bead([[5.71,54.08],[4.23,49.84],[4.23,47.34]]);
    bead([[13.65,49.81],[10.93,49.81],[9.89,48.72],[9.89,39.45],[11.14,38.12],[14.42,38.12]]);
    bead([[4.81,36.05],[12.56,36.05],[14.61,36.91]],.55,.84);
    bead([[5.19,26.17],[14.84,26.17],[16.37,27.32]],.52,.78);
    bead([[16.84,24.3],[9.78,24.3],[8.71,23.16],[8.71,13.73],[9.93,12.5],[18.74,12.5]]);
    bead([[8.64,10.18],[19.47,10.18]],.71,.84,'white');
    bead([[3.28,19.58],[3.28,4.63],[4.86,3.16]],.59,.81,'white');
    bead([[4.59,.68],[19.38,.68]],.62,.82,'white');
    bead([[18.55,-1.61],[9.52,-1.61],[8.37,-2.72],[8.37,-14.3],[9.52,-15.46],[16.93,-15.46]]);
    bead([[8.34,-18.2],[16.42,-18.2]],.54,.81,'white');
    bead([[15.94,-21.39],[9.64,-21.39],[8.84,-22.26],[8.84,-42.46],[9.82,-43.49],[12.54,-43.49]]);
    bead([[4.69,-31.35],[4.69,-42.68],[3.52,-43.61],[3.52,-49.35]]);
    bead([[11.82,-50.02],[4.47,-50.02],[3.34,-53.51]]);
    for(let j of [-46.81,5.29]){
      let x=(j>0?9.57:6.8)*s;
      tube(p,'ceramic',x,j,-1.52,j>0?2.38:1.3,j>0?2.03:1.01,.64,'z',24);
      cyl(p,'white',x,j,-1.51,j>0?2.03:1.01,.38,'z');
    }
    for(let y0 of [-39,-34,-29,-11.71,-6.1,17.69,43.56]){
      const x=(y0<-15||y0>30?11.03:14.11);
      box(p,'white',s*x,y0,-1.77,.89,1.22,1.41,.124);
    }
    for(let f of sides){
      // Four moulded little keys on the face, retained with all decals off.
      if(s>0)box(p,'white',0,f*53.86,-1.64,25.31,1.59,2.04,.19);
      const tab=sub(p,[s*6.21,51.76*f,1.231]);
      shape(tab,'whiteEdge',hole(.405,1.825,0),.026,.08,.02,[hole(.26,1.59,0)]);
      for(const n of sides)box(tab,'ceramic',0,.86*n,.1,.45,1.22,.28,.084)
    }
    stamp(p,s>0?'ひ':'ふ',s>0?'从盾背看左挂钩下方':'从盾背看右挂钩下方',[s*6.27,28.09,-1.235],2.43,[0,180,0]);
  }
  for(let f of sides)box(p,'ceramic',0,f*49.83,-1.49,23.46,.56,.76,.11);
  shape(p,'white',hole(8.22,3.83,43.37),-1.56,.79,.18,[hole(7.18,2.91,43.37)]);
  shape(p,'ceramic',hole(2.49,6.52,25.46),-1.43,.45,.083,[hole(1.86,5.94,25.46)]);
  box(p,'white',0,3.53,-1.93,7.82,1.14,2.08,.18);
  box(p,'ceramic',0,-32.05,-1.48,8.19,.87,1.23,.11);
  stamp(p,'ち','盾背观察窗下方',[0,37.82,-1.235],4.36,[0,180,0]);
  stamp(p,'て','从盾背看滑轨右侧，仅一处',[-5.94,6.09,-1.235],2.24,[0,180,0]);
  p=P('D21',[0,-8,-16],{motion:[slide('visor',[0,7.41,0])],joint:'沿 D22 背面的导向槽推上，遮住观察窗'});
  box(p,'white',0,y-7.4,-.02,15.02,6.67,1.04,.11);
  box(p,'white',0,28.09,-.02,3.16,13.28,.91,.104);
  box(p,'off',0,21.98,-.84,2.47,2.49,2.06,.15);
  box(p,'white',0,21.98,-1.94,2.37,1.92,.71,.14);
  box(p,'whiteEdge',0,21.98,-2.31,2.16,.23,.12,.046);
  for(let n of sides)box(p,'whiteEdge',0,y-7.4,n*.559,10.24,.33,.09,.035);
  // Red face, visibly folded from the flat field to the thinner perimeter.
  p=P('A17',[0,0,9],{joint:'红色正面沿白色外框定位，中央纵脊插 A21'});
  const rect=[[-9.63,-49.01],[9.63,-49.01],[11.05,6.37],[9.91,49.04],[-9.91,49.04],[-11.05,6.37]];
  shape(p,'red',rect,2.76,3.02,.15,[hole(8.72,4.41,y),hole(.54,3.41,-11.94),hole(.54,3.41,-35.91)]);
  for(let s of sides){
    rings(p,'red',[[-49.13,9.54,11.27],[-30.92,10.02,13.91],[6.4,10.96,19.71],[31.37,10.28,15.19],[49.17,9.86,12.07]].map(([y,a,b])=>{
      let t=[[a,1.27],[b-.15,1.28],[b,1.99],[a+.38,4.29],[a,4.29]].map(([x,z])=>[x*s,y,z]);
      return s===1?t:t.reverse()
    }),4);
    const q=sub(p,[s*12.9,31.68,3.12],[0,s*22,0]);
    cyl(q,'red',0,0,0,2.83,2.62,'z',2.52,26);
    tube(q,'crimson',0,0,1.17,2.19,1.71,.71,'z');
  }
  p=P('A21',[0,-5,18],{joint:'四尖徽章插入 A17 正面两个槽位'});
  const points=[[0,5.1],[2.24,-14.92],[12.84,-16.76],[2.31,-19.03],[0,-48.08],[-2.27,-19.03],[-12.83,-16.76],[-2.22,-14.92]];
  let a=points.map(([x,y])=>[x,y,4.81]),b=points.map(([x,y])=>[x,y,4.14]),f=[];
  for(let i=0;i<8;i++){let j=(i+1)%8;f.push([j,i,16],[i,j,j+8,i+8],[8+i,8+j,17])}
  polyhedron(p,'gold',[...a,...b,[0,-16.8,6.91],[0,-16.8,4.14]],f);
  for(let y of [-11.94,-35.91])box(p,'yellow',0,y,3,.88,5.14,3.01,.087);
  for(let s of sides){
    p=P(s>0?'I26':'I27',[s*12,7,-12],{side:s>0?'左':'右',joint:'从背面穿过盾面上方的圆孔',motion:[motion('hooks',[s*12.9,31.68,0],'z',s*65)]});
    cyl(p,'graphite',s*12.9,31.68,.51,1.55,7.29,'z');
    const q=sub(p,[s*12.9,31.68,4.47],[0,s*22,0]);
    cyl(q,'carbon',0,0,0,1.73,.36,'z',1.76,24);
    box(q,'slot',0,0,.19,3.1,.41,.08,.028,[0,0,51*s]);
    box(p,'iron',s*10.89,31.68,-3.68,6.13,3.35,3.24,.43);
    cyl(p,'gun',s*7.42,31.68,-3.54,1.21,4.51,'x');
    box(p,'graphite',s*5.44,31.68,-4.76,1.48,3.27,3.61,.21);
  }
  const ride=slide('rail',[0,-16.39,0]);
  p=P('I30',[0,-4,-19],{inside:false,motion:[ride],joint:'沿 D22 长槽上下滑动，连接握把和腕架'});
  box(p,'graphite',0,-6.96,-4.72,9.36,20.69,4.65,.42);
  box(p,'carbon',0,-8.89,-2.28,4.67,15.23,2.37,.28);
  for(let s of sides){
    box(p,'iron',s*4.62,-9.62,-5.14,1.37,15.78,3.78,.21);
    tube(p,'alloy',s*5.79,-14.14,-6.69,1.85,.97,2.94,'x');
  }
  box(p,'black',0,-12.28,-6.92,6.23,6.29,.69,.32);
  tube(p,'iron',0,0,-6.11,4.98,2.1,2.14,'z');
  p=P('I29',[0,-12,-26],{inside:false,motion:[motion('shieldGrip',[0,-14.22,-6.94],'x',-71),ride],joint:'沿 I30 下方的横轴转动'});
  for(let s of sides){
    side(p,'graphite',[[-6.77,-12.82],[-11.41,-12.93],[-23.56,-17.62],[-23.67,-20.52],[-20.72,-21.31],[-10.82,-16.29],[-5.49,-15.11]],s*7.01,2.11,.26);
    cyl(p,'alloy',s*6.19,-14.22,-6.94,1.19,4.3,'x');
    cyl(p,'iron',s*6.08,-19.19,-22.24,1.81,2.88,'x');
  }
  cyl(p,'gun',0,-19.19,-22.24,1.76,13.05,'x');
  p=P('I31',[0,3,-25],{inside:false,motion:[ride],joint:'嵌在 I30 上的圆形转座'});
  disk(p,'graphite',0,0,-8.74,4.73,3.86,[0,0,-1],'gun',true);
  box(p,'gun',0,3.89,-9.71,5.44,5.09,3.65,.4);
  p=P('I28',[0,9,-31],{inside:false,motion:[motion('brace',[0,3.82,-10.23],'x',-78),ride],joint:'翻起后接前臂 E2 方槽或背包中央插口'});
  side(p,'graphite',[[-9.63,5.13],[-15.8,5.39],[-16.61,2.51],[-16.61,-1.66],[-14.37,-2.36],[-13.47,1.91],[-10.31,2.16]],0,4.25,.29);
  cyl(p,'alloy',0,3.82,-10.23,1.43,6.89,'x');
  box(p,'iron',0,.03,-17.26,3.09,2.91,3.97,.23);
  box(p,'carbon',0,.03,-18.96,2.76,2.48,1.44,.14);
}
