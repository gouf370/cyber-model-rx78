import {pocket} from './pocket.js';
import {stamp,burnish} from './marks.js';
import {groupMap} from '../inventory.js';
import {mark,factory,rings,at,sub,loft,box,side,shape,ball,tube,rod,cyl,shell,polyhedron,sides,motion,flat,torus,D} from './tools.js';
// p.10, PDF 6. Rear skirt line, eye masks and 5 openings on each cheek from 0V7A0073 / 74.
// The front of the helmet follows the lens line, not the end of the V-fin.
export function head(){
  let piv=motion('head',[0,-8.55,0],'y',29);
  const P=factory('head',at(0,168,-.5),[piv]);
  let p=P('H14',[0,-10,0],{motion:[],joint:'下球头接 PC3，上球头接头框'});
  ball(p,'graphite',0,-13.4,0,2.6);ball(p,'alloy',0,-9.1,0,2.9);cyl(p,'steel',0,-11.4,0,1.7,4.2);
  p=P('G6',[0,-6,-4],{inside:true,motion:[],joint:'套在 H14 中段'});
  loft(p,'graphite',[[-14,10,9.3,.05,0,.2],[-13.2,10.8,10,.05,0,.19],[-8.45,10.4,9.4,.05,0,.19],[-8.05,9.2,8.1,0,0,.2]],{wall:1.05});
  for(const s of sides)box(p,'alloy',s*3.65,-11.4,4.2,1.1,4.3,.74,.2);
  p=P('H12',[0,-6,4.5],{joint:'插入头部框架下缘'});
  for(const s of sides){cyl(p,'steel',s*1.28,-10,4.2,.68,4.1);cyl(p,'graphite',s*1.28,-8.8,4.2,.85,2.1)}
  cyl(p,'graphite',0,-7.6,4.2,.84,4,'x');
  p=P('H16',[0,1,-8],{joint:'与 H15 前后夹合'});
  shell(p,'graphite',[[-9,13,13,0],[-7,15,15,-.5],[1.7,15.2,15,-.5],[6,10,10,0],[7,5,6,0]],180,360,1.8,20);
  for(let i=-2;i<=1;i++)box(p,'iron',0,-2+i*1.7,-7.8,7,1.18,.74,.16);
  for(const s of sides){rod(p,'alloy',[s*4,1,-6],[s*4,1,1],.73);cyl(p,'carbon',s*5,-4,-1,2.3,3.4,'x')}
  p=P('H15',[0,0,-1],{joint:'扣入 H16，前缘承托 A19、C4'});
  loft(p,'graphite',[[-8.9,10,6,2.4,0,.26],[-7,14.6,7.6,2.9,0,.18],[1.4,15,7.9,3,0,.18],[5,12,6,2.6,0,.29],[7.8,6,4,2.3,0,.3]]);
  for(const s of sides){
    for(let j=0;j<5;j++){
      const a=-6.6+j*1.69;
      box(p,'rubber',s*7.19,a,4.93-.26*Math.max(0,a+2.1),2.33,1.64,2.26,.096);
      box(p,'iron',s*7.24,a+.44,5.75-.26*Math.max(0,a+2.1),1.61,.34,.44,.1)
    }
    strutEdge(p,s);
  }
  tube(p,'steel',0,-8.35,0,3.4,2.85,1.2,'y');
  function strutEdge(g,s){
    side(g,'carbon',[[.4,1],[7.5,.5],[6.5,4.9],[3.1,6.7],[.4,7.8]],s*2.28,.85,.16);
    side(g,'iron',[[.3,3],[6,2],[5.5,5],[.4,7.8]],s*.7,.66,.12);
  }
  p=P('D16',[0,7,2],{inside:true,joint:'一体成型的双炮，从头框上侧装入'});
  box(p,'off',0,4.4,1.8,10,1.4,1.2,.34);
  for(const s of sides){
    rod(p,'off',[s*4.55,4.4,1.8],[s*4.91,4.55,7.85],.75,.68,18);
    // D16 is moulded white. Same-kit unpainted builds show a pale closed end
    // and a shadow in the surrounding socket.
    cyl(p,'white',s*4.91,4.55,8.023,.735,.74,'z',.728,32);
    cyl(p,'ceramic',s*4.91,4.55,8.426,.727,.114,'z',.636,32);
    ball(p,'white',s*4.91,4.55,8.473,.642,.642,.105,24);
  }
  p=P('A19',[0,-1,5],{inside:true,joint:'C4 与 D17 之间的红色基体'});
  loft(p,'red',[[-7.8,3.4,3.15,8,0,.28],[-5,6.3,3.1,7.58,0,.26],[-3.3,7.45,3.25,7.18,0,.25],[-2.68,8.52,3.4,6.94,0,.25],[-.35,9.85,3.8,6.4,0,.22]]);
  const bridge=[[0,-.78,11.05],[1.52,-1.39,10.32],[3.39,-1.45,9.68],[4.75,-.81,8.28],[4.49,-2.52,7.568],[3.3,-3.39,9.21],[2.08,-3.68,10.21],[0,-3.16,11.22]];
  for(let s of sides){
    let front=bridge.map(([x,y,z])=>[x*s,y,z]);
    polyhedron(p,'red',[...front,...front.map(([x,y,z])=>[x,y,z-1.18])],[[0,7,6,1],[1,6,5,2],[2,5,4,3],[8,9,14,15],[9,10,13,14],[10,11,12,13],[0,1,9,8],[1,2,10,9],[2,3,11,10],[3,4,12,11],[4,5,13,12],[5,6,14,13],[6,7,15,14]],26);
  }
  loft(p,'red',[[-10.34,2.08,2.01,10.15,0,.19],[-10.127,2.34,2.92,10.15,0,.18],[-9.75,2.68,3.42,10.33,0,.16],[-8.69,2.79,3.86,10.47,0,.17],[-8.1,2.59,3.98,10.36,0,.19],[-6.88,2.01,3.51,9.96,0,.15],[-6.45,1.89,3.08,9.74,0,.15]]);
  p=P('C4',[0,1.9,9],{inside:true,joint:'插入 A19 眉线下方'});
  // One foil strip spans the two raised sensor facets. A thin stem
  // locks the real clear piece into A19, and remains visible in isolation.
  box(p,'glass',0,-1.28,9.75,.68,3.96,1.11,.13);
  burnish(p,'ア','眉檐下方',[0,-.56,11.02],10.3,[0,0,0],()=>{
  // A narrow fold joins the dark mask over the nose bridge.
  shape(p,'black',[[-.31,.69],[.31,.69],[.31,-.986],[0,-.863],[-.31,-.986]],11.121,.034,.007);
  for(let s of sides){
    const g=sub(p,[0,0,10.61],[0,s*20,0]);
    const eye=[[0,.83],[s*5.2,.9],[s*4.88,-1.15],[s*2.27,-2.18],[s*.78,-1.54],[0,-.86]];
    const lens=[[s*.98,-.29],[s*4.33,.4],[s*3.92,-.87],[s*2.56,-1.54],[s*1.17,-1.14]];
    // Clear band and raised eyes remain with the lens when the film is peeled away.
    mark(()=>{shape(g,'clearEye',eye,0,.94,.028);shape(g,'glass',lens,.526,.16,.025)},0);
    shape(g,'black',eye,.492,.047);
    shape(g,'eye',lens,.623,.038,.012);
    shape(g,'foilEdge',[[s*1.17,-1.14],[s*2.56,-1.53],[s*3.91,-.87],[s*2.56,-1.34]],.648,.014);
  }
  });
  // Mask cut-outs remain real slots even in isolation.
  p=P('D17',[0,-2.6,13],{joint:'扣入 A19，露出下巴和眼下红边'});
  for(const s of sides){
    const contour=[[0,-3.06],[2.24,-3.55],[2.13,-5.14],[1.37,-8.96],[1.03,-8.7],[.85,-6.87],[0,-6.72],[0,-5.47],[1.219,-5.89],[1.219,-5.452],[0,-5.094],[0,-4.56],[1.219,-4.922],[1.219,-4.484],[0,-4.122]];
    let mask=shape(p,'snow',contour.map(([x,y])=>[x*s,y]),11.07,.69,.028);
    let pos=mask.geometry.attributes.position;
    for(let i=0;i<pos.count;i++)pos.setZ(i,pos.getZ(i)-s*pos.getX(i)*.259+(pos.getY(i)+3.2)*.063);
    mask.geometry.computeVertexNormals();
    const strip=[[-8.97,1.37,1.69,10.35,10.02],[-8.61,1.44,2.54,10.39,9.14],[-7.9,1.56,3.33,10.46,8.24],[-6.4,1.87,4.23,10.61,7.6],[-5,2.08,4.58,10.77,7.67],[-3.55,2.2,4.7,10.86,7.66]];
    rings(p,'white',strip.map(([y,x1,x2,z1,z2],i)=>{
      const a=[[s*x1,y,z1-.52],[s*x2,y+(i===5?1.4:0),z2-.7],[s*x2,y+(i===5?1.4:0),z2],[s*(x1+.36*(x2-x1)),y+(i===5?.19:0),z1-(z1-z2)*.19],[s*x1,y,z1]];
      return s===1?a:a.reverse()
    }),55);
  }
  p=P('C5',[0,10,0],{inside:true,joint:'前后摄影机共用透明导光件'});
  side(p,'glass',[[8.35,6.3],[8.2,8.93],[4.8,10.11],[-3.9,9.4],[-9.16,6.65],[-9.24,4.19],[-7.6,4.25],[-3.7,7.7],[5.2,7.9]],0,2.12,.06);
  for(let s of sides){
    const q=sub(p,[0,s===1?7.87:5.45,s===1?8.33:-9.27],[0,s===1?0:180,0]);
    shape(q,'clearEye',[[-1.14,-1],[1.14,-1],[.94,1],[-.94,1]],0,.21,.04);
    burnish(q,s===1?'イ':'ウ',s===1?'前端':'后端',[0,0,.13],2.2,[0,0,0],()=>{
      shape(q,'lens',[[-1.11,-.95],[1.11,-.95],[.916,.95],[-.916,.95]],.119,.034,.01);
      shape(q,'ruby',[[-1.11,-.95],[1.11,-.95],[1.076,-.72],[.81,-.81],[-.83,-.81],[-.98,.46]],.14,.012);
    })
  }
  // Hollow helmet halves; vent ribs are separate faces of the same injection.
  for(const s of sides){
    p=P(s>0?'D19':'D20',[s*11,2,-2],{side:s===1?'左':'右',joint:'与对侧头盔夹住头框和主摄影机'});
    let start=s===1?-89.84:139.5,end=s===1?40.5:269.84;
    const cheek=[[-8.75,16.91,18.3,-1.22,0,2.36],[-8.19,17.67,18.79,-1.2,0,2.36],[-5.77,18.66,19.04,-1.11,0,2.39],[-2.87,18.92,19.25,-1.1,0,2.39],[.6,18.41,19.2,-.94,0,2.42],[2.16,17.66,18.55,-1,0,2.39],[2.29,17.24,18.13,-1,0,2.39]];
    const helmet=shell(p,'white',cheek,start,end,.89,22,53,(x,z,i,k)=>(k<2?1.52*(1-k*.16)*Math.max(0,1-Math.abs(z+.07)*1.17)**1.65:0)+(k>4?-1.6*(z+.06):0));
    shell(p,'white',[[.88,16.4,17.65,0],[2.36,16.65,17.28,0],[4.03,15.68,16.28,.1],[5.6,13.91,14.71,0],[7.14,11.49,12.23,-.15],[8.21,8.67,9.45,-.15],[8.98,4.78,5.36,0],[9.21,2.3,2.9,0]],s===1?-89.8:90.2,s===1?89.8:269.8,.8,25,55);
    // Recessed cannon ports and the two brow rails
    let port=sub(p,[s*4.91,4.53,7.66],[-7,15*s,0]);
    ball(port,'white',-.16*s,0,-1.97,2.67,2.38,2.16,28);
    cyl(port,'off',0,0,.055,1.26,.34,'z',1.09,32);
    cyl(port,'rubber',0,0,.316,1.004,.09,'z',.999,30);
    tube(port,'white',0,0,.304,1.289,.947,.181,'z',36);
    const front=[[4.12,-8.83],[6.37,-8.84],[6.55,-5.35],[6.43,-2.39],[6.32,.73],[6.15,2.04],[4.83,2.08],[4.97,-.61],[4.15,-2.66]];
    let q=sub(p,[0,0,7.46],[0,4.5*s,0]);
    shape(q,'white',front.map(([x,y])=>[s*x,y]),0,2.69,.095);
    // Five channels with a rounded outer rim and a straight inner wall.
    let grille=sub(p,[s*7.36,-3.26,6.82],[0,s*25,0]);
    let outline=[[-1.69,-4.26],[1.04,-4.39],[1.67,-4.16],[2.02,-2.47],[2.16,.32],[1.98,2.97],[1.48,4.61],[-1.66,4.75]];
    let holes=Array.from({length:5},(_,i)=>{
      const y=3.62-i*1.73,x=.125-.12*Math.abs(i-2),a=.83-.04*Math.abs(i-2),b=.57-.034*Math.abs(i-2);
      return [[x-a,y-b],[x+a,y-b],[x+a,y+b],[x-a,y+b]];
    });
    const mirror=r=>r.map(([x,y])=>[x*s,y]);
    let trim=shape(grille,'white',mirror(outline),0,1.3,.068,holes.map(mirror));
    let at=trim.geometry.attributes.position;
    for(let i=0;i<at.count;i++){
      const y=at.getY(i);
      at.setZ(i,at.getZ(i)-.34*Math.max(0,y-.24)-.085*Math.max(0,-y-1.4));
    }
    trim.geometry.computeVertexNormals();
    // Thin webs close the edge where the vent return meets the cheek.
    side(p,'white',[[1.68,1.36],[3.65,1.38],[4.21,-2.7],[3.56,-6.98],[3.4,-7.56],[1.92,-7.59]],s*7.084,1.34,.084);
    side(p,'white',[[2.35,1.1],[4.39,1.17],[5.34,-2.84],[5.17,-6.21],[4.37,-7.21],[1.5,-7.6]],s*8.02,1.05,.1);
    side(p,'white',[[.85,.12],[7.77,-.81],[9.29,1.62],[7,4.55],[1,3.6]],s*5.29,1.92,.08);
    side(p,'white',[[3.15,-7.1],[8.15,-8.2],[7.63,-8.87],[3.1,-8.51]],5.42*s,1.9,.066);
    // The short lateral slit follows the dome. The printed double rule sits above it.
    pocket(helmet,[s*8.97,-1.69,-4.67],[0,s*106,0],2.13,.269,.238,{wall:'seam',floor:'graphite',radius:.037});
    stamp(p,'え',s===1?'左后盔缝上方':'右后盔缝上方',[s*8.7,-.825,-4.67],1.93,[1,111*s,0],{base:['white']});
  }
  p=P('D14',[0,15,-2],{joint:'覆盖 C5，保留两端摄影窗'});
  const crest=[[9.42,6.43],[8.69,10.82],[6.23,11.9],[2.65,12],[-2.65,11.2],[-5.32,10.34],[-9.45,7.78],[-9.83,3.67],[-6.58,3.31],[-5.74,5.23],[-3.71,8],[4.9,8],[6.2,6.37]];
  for(let s of sides)side(p,'white',crest,s*1.7,.82,.074);
  side(p,'snow',[[9.03,9.27],[8.72,10.85],[6.22,11.9],[2.65,12],[-2.62,11.24],[-5.22,10.41],[-9.52,7.78],[-9.54,6.83],[-4,9.27],[3.7,10.41]],0,3.28,.1);
  box(p,'white',0,6.42,8.62,3.4,.51,1.6,.1);box(p,'white',0,3.98,-9.05,3.6,.58,1.86,.12);
  p=P('D18',[0,5,13],{joint:'横跨双眼上沿，中央为天线座'});
  const brow=[[0,4.21,10.62],[3.1,3.31,9.51],[6.14,1.42,8.13],[6.08,.65,8.97],[3,.144,11.57],[0,-.081,12.61]];
  for(let s of sides){
    let top=brow.map(([x,y,z])=>[x*s,y,z]);
    let lower=top.map(([x,y,z])=>[x,y-.31,z-1.37]);
    let pp=[...top,...lower];
    polyhedron(p,'snow',pp,[[0,5,4,1],[1,4,3,2],[7,10,11,6],[8,9,10,7],[3,4,10,9],[4,5,11,10],[1,2,8,7],[0,1,7,6],[2,3,9,8]],24);
  }
  p=P('D15',[0,10,16],{joint:'一体固定天线，中央压入 D18'});
  for(let s of sides){
    const base=[[s*.7,4.52,10.3],[s*1.56,2.62,10.7],[s*13.65,11.95,9.42],[s*13.58,12.19,9.46]];
    const face=[[s*.72,4.53,11.64],[s*1.55,2.69,11.99],[s*13.63,11.95,9.73],[s*13.6,12.15,9.73]];
    polyhedron(p,'snow',[...base,...face,[s*1.11,3.61,12.09],[s*13.62,12.05,9.79]],[[0,1,2,3],[4,8,9,7],[8,5,6,9],[4,0,3,7],[1,5,6,2],[0,1,5,4],[2,3,7,6]]);
  }
  box(p,'white',0,4,10.22,3.35,2.9,2.55,.25);
  p=P('A18',[0,10,22],{joint:'压住 D15 中央基座'});
  const a=[[-1.24,6.22,11.3],[1.24,6.22,11.3],[2.14,2.5,12.44],[0,.49,12.87],[-2.14,2.5,12.44]];
  polyhedron(p,'red',[...a,[0,2.42,13.81],...a.map(([x,y,z])=>[x*.97,y,z-1.63])],
    [[0,5,1],[1,5,2],[2,5,3],[3,5,4],[4,5,0],[6,7,8,9,10],[0,1,7,6],[1,2,8,7],[2,3,9,8],[3,4,10,9],[4,0,6,10]]);
  // Raise the chin while retaining the crest datum.
  for(let p of groupMap.head.parts){
    if(['G6','H14','H12'].includes(p.raw))continue;
    let n=p.node,q=sub(n);
    q.add(...n.children.filter(o=>o!==q));q.scale.y=.933;q.position.y=.804;
    for(const m of p.markings)if(m.parent===n)m.parent=q;
  }
}
