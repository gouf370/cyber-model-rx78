import {pocket} from './pocket.js';
import {stamp} from './marks.js';
import {factory,sub,box,loft,shape,side,flat,rings,rod,cyl,tube,disk,ball,strut,sides,motion,slide,polyhedron,shell,oct,D} from './tools.js';
import {legHome,legChain,which} from './joints.js';

// pp.15–16, mirrored leg units. Origin is the knee, axes pass through the two links.
export function legs(){for(let s of sides)leg(s)}
function leg(s){
  const r=s<0,key=which(s)+'-leg',rest=legHome(s);
  const U=factory(key,rest),M=factory(key,rest,legChain(s,1)),L=factory(key,rest,legChain(s,2));
  let p=U('J3',[-s*12,7,0],{joint:'横向髋销插入腰部 PC2'});
  cyl(p,'graphite',-.52*s,35.43,.05,4.84,7.3,'x');
  cyl(p,'carbon',-6.55*s,35.43,.05,1.97,6.98,'x');
  ball(p,'graphite',-9.67*s,35.43,.05,1.92);
  tube(p,'steel',-s*5.12,35.43,.05,3.72,2.03,2.54,'x');
  p=U('J4',[0,15,0],{joint:'大腿顶部转轴与 J3 接合'});
  tube(p,'graphite',0,35.44,.05,6.71,4.85,7.14,'x',32);
  disk(p,'iron',s*3.91,35.44,.05,5.17,1.54,[s,0,0],'alloy',true);
  cyl(p,'iron',0,28.66,0,2.91,7.03);
  tube(p,'steel',0,29.78,0,3.84,2.43,1.32);
  p=U('F4',[s*11,11,0],{joint:'包在髋轴外侧'});
  const dome=sub(p,[s*1.02,35.44,.05],[0,0,-s*90]);
  loft(dome,'white',[[-4.71,12.52,12.52],[-3.54,13.58,13.58],[-1.1,14.41,14.41],[1.87,13.79,13.79],[3.93,11.67,11.67],[5.27,9.27,9.27],[6.06,6.55,6.55],[6.57,2.51,2.51]],{n:26,wall:1.16});
  p=U('J5',[0,10,-2],{joint:'下端夹入膝框，上端收纳 J4'});
  box(p,'graphite',0,20.78,0,10.85,18.9,10.71,1.17);
  tube(p,'iron',0,29.18,0,5.99,3.12,3.61);
  tube(p,'alloy',0,30.47,0,4.23,3.21,1.54);
  side(p,'iron',[[-4.37,16.59],[-5.1,9.54],[-2.11,.05],[2.61,-.22],[6.04,10.34],[5.71,15.36]],0,8.47,.33);
  tube(p,'graphite',0,2.3,0,3.97,1.61,11.66,'x');
  for(let n of sides){
    box(p,'iron',n*3.79,21.52,4.88,2.66,14.69,2.18,.47);
    box(p,'steel',n*2.04,21.56,5.13,1.12,9.41,1.12,.19);
    for(let i=0;i<4;i++)box(p,'alloy',n*5.32,24.67-i*3.04,0,1.42,2.37,5.86,.26);
    box(p,'carbon',n*2.82,10.16,-4.74,2.52,11.84,3.26,.43);
    box(p,'alloy',n*1.96,8.41,-6.05,.68,6.55,1.28,.17);
  }
  p=U('J9',[0,1,8],{joint:'沿大腿主框内侧安放活塞'});
  tube(p,'iron',0,18.82,5.42,2.13,1.15,6.41,'x');
  for(let n of sides){
    cyl(p,'alloy',n*1.71,13.76,5.46,1.23,8.38);
    cyl(p,'nickel',n*1.71,8.38,5.46,.81,4.33);
  }
  tube(p,'steel',0,6.04,5.46,1.48,.77,5.96,'x');
  p=U('G5',[0,6,-12],{inside:true,joint:'大腿背面搭接，膝后留出屈曲空间'});
  shell(p,'graphite',[[7.17,12.47,13.3,-.24,0,3],[14.52,13.23,14.71,-.17,0,3.4],[26.91,13.81,14.73,0,0,3.86]],198,342,1.3,15);
  for(let i=0;i<4;i++)box(p,'iron',0,10.58+i*4.16,-7.32,8.01,3.39,1.05,.31);
  for(let n of sides){
    const outer=n===s;
    p=M(r?(outer?'J15':'J16'):(outer?'J13':'J14'),[n*12,2,1],{joint:'左右框夹住双膝轴，外侧孔扣 E4'});
    side(p,'graphite',[[-7.37,1.24],[-6.15,5.11],[-2.37,7.31],[3.61,5.87],[6.39,3.04],[6.39,-3.27],[3.83,-6.17],[-3.4,-6.93],[-6.77,-3.12]],n*3.38,5.95,.41);
    for(let y of [2.3,-2.41]){
      tube(p,'iron',n*6.94,y,0,3.32,1.49,1.28,'x',20);
      cyl(p,'steel',n*7.48,y,0,1.56,.68,'x',1.56,16);
    }
    disk(p,'alloy',n*7.61,0,0,4.83,1.24,[n,0,0],'carbon',true);
    for(let f of sides){
      tube(p,'steel',n*6.08,1.47*f,5.38*f,1.33,.66,.89,'x',16);
      box(p,'iron',n*2.71,1.94*f,-7.36,4.41,4.89,2.11,.21);
      box(p,'carbon',n*2.51,1.9*f,-8.37,4.33,3.41,.47,.12);
    }
    p=M('E4',[n*20,0,0],{joint:'圆盖凹面向外，方向参见膝框图'});
    cyl(p,'off',n*7.1,0,0,1.96,3.95,'x');
    cyl(p,'white',n*8.59,0,0,4.54,3.57,[n,0,0],4.27,36);
    tube(p,'white',n*10.548,0,0,4.29,3.51,.74,'x',36);
    cyl(p,'seam',n*10.383,0,0,3.52,.078,'x',3.52,36);
    let cap=cyl(p,'white',n*10.57,0,0,3.384,.453,[n,0,0],3.29,40);
    pocket(cap,[n*10.797,0,0],[0,n*90,n*46],6.36,.925,.30,{wall:'seam',floor:'off',reach:.19,radius:.094});
    tube(p,'off',n*7.14,0,0,3.43,2.71,1.53,'x');
  }
  p=M('E9',[0,6,12],{joint:'从膝框前侧装入，承托 E12'});
  side(p,'white',[[5.35,4.19],[8.74,4.54],[11.78,2.46],[11.78,-4.38],[8.87,-7.13],[5.54,-5.4]],0,6.31,.48);
  tube(p,'off',0,2.44,7.61,1.45,.76,11.31,'x');
  p=L('J10',[0,-10,0],{joint:'上端接下膝轴，底端连接脚踝'});
  side(p,'graphite',[[-3.15,-1.55],[2.91,-1.55],[5.23,-11.56],[4.29,-24.56],[3.96,-39.51],[5.45,-43.12],[4.21,-49.54],[-4.23,-49.54],[-5.47,-43.13],[-3.98,-38.64],[-3.99,-23.49],[-5.61,-11.31]],0,7.55,.52);
  tube(p,'alloy',0,-2.41,0,3.04,1.59,11.57,'x');
  box(p,'iron',0,-12.1,0,10.23,10.46,8.53,.75);
  for(let i=0;i<3;i++)box(p,'alloy',0,-36.51-i*3.18,0,10.06,2.38,9.91,.39);
  tube(p,'graphite',0,-49.33,0,4.13,2.47,9.58,'x');
  cyl(p,'graphite',0,-49.29,0,2.47,5.23);
  for(let n of sides){
    box(p,'iron',n*4.19,-30.52,-.41,1.71,14.38,7.31,.25);
    box(p,'steel',n*4.96,-31.24,1.31,.87,8.31,1.97,.17);
    cyl(p,'alloy',n*3.53,-45.14,3.42,1.31,5.28);
  }
  p=L('J11',[-s*7,4,1],{joint:'小腿主梁上方的连片'});
  for(let n of sides)strut(p,'alloy',[n*4.54,-3.76,-2.53],[n*4.24,-14.53,-4.92],1.48,2.56,.23);
  tube(p,'iron',0,-4.21,-2.72,1.33,.74,10.57,'x');
  p=L('J12',[0,-3,-11],{joint:'小腿内侧活塞轴嵌入 J11'});
  for(let n of sides){
    rod(p,'nickel',[n*1.4,-7.71,-5.66],[n*1.4,-20.04,-4.72],.79,.84);
    rod(p,'steel',[n*1.4,-15.27,-5.12],[n*1.4,-23.71,-4.39],1.23,1.23);
  }
  tube(p,'iron',0,-7.71,-5.65,1.33,.68,5.32,'x');
  p=L('G7',[0,-9,-15],{inside:true,joint:'从后面包覆 J10'});
  box(p,'iron',0,-31.93,-4.86,5.95,14.11,2.5,.58);
  for(let j=0;j<4;j++)box(p,'graphite',0,-26.91-j*3.4,-5.97,6.31,2.73,1.27,.27);
  p=L('G8',[0,-7,12],{inside:true,joint:'嵌在胫骨正面，扣住 F12 上缘'});
  side(p,'graphite',[[4.51,-13.6],[6.81,-13.35],[7.82,-21.21],[5.82,-32.98],[5.42,-43.91],[3.74,-42.3]],0,6.26,.28);
  for(let n of sides){
    let plate=side(p,'carbon',[[6.13,-15.42],[10.76,-16.34],[9.21,-24.32],[7.33,-23.1]],n*4.74,1.34,.04);
    let a=plate.geometry.attributes.position;
    for(let i=0;i<a.count;i++)a.setZ(i,a.getZ(i)-n*Math.max(0,-a.getY(i)-16)*.34);
    plate.geometry.computeVertexNormals()
  }
  for(let i=0;i<3;i++)box(p,'iron',0,-19.58-i*2.48,6.73,5.13,2.11,1.55,.22);
  for(let n of sides){
    p=L(n>0?'G2':'G1',[n*11,-1,-6],{inside:true,joint:'左右腿肚内壳固定在主梁两侧'});
    const a=n>0?-87:118,b=n>0?62:267;
    const rr=[[-30.65,11.61,11.32,-.98],[-26.18,14.42,14.54,-1.28],[-18.76,17.62,17.31,-1.79],[-13.77,18.55,18.42,-1.65],[-10.42,17.94,17.18,-1.44],[-6.85,14.81,12.6,-1.22]];
    shell(p,'graphite',rr,a,b,1.33,16);
    for(let i=1;i<5;i++){
      let [y,w,d,z]=rr[i];
      shell(p,'iron',[[y-.66,w+.35,d+.35,z],[y+.66,w+.35,d+.35,z]],a,b,.74,13);
    }
    box(p,'steel',n*6.21,-14.71,4.16,1.46,9.27,2.41,.43);
  }

  // The thigh is oval at the hip and gently squared off towards the knee.
  const thigh=[[1.11,15.97,16.63,.27,0,3.1],[4.51,16.24,16.92,.28,0,3.16],[6.84,16.39,17.12,.3,0,3.27],[12.77,16.84,17.36,.32,0,3.2],[21.31,17.39,18.23,.18,0,2.92],[30.52,16.54,17.79,.18,0,2.72],[31.08,16.13,17.44,.16,0,2.68]];
  for(let f of sides){
    const front=f>0;
    p=U(r?(front?'F5':'F6'):(front?'F7':'F8'),[0,6,17*f],{joint:'前后两片沿大腿外侧的纵缝闭合'});
    const ang=front?.014:180.014;
    // Two separate rims rather than a closing cap at the articulation.
    shell(p,'white',thigh,ang,ang+179.972,1.21,32,51,(x,z,i,k)=>{
      const fraction=front?6.47:7.87;
      const u=Math.max(0,1-Math.abs(x)*1.52);
      const slot=Math.min(1,u*6.7);
      const brace=Math.max(0,1-Math.abs(z)*1.36);
      if(k===0)return fraction*slot+3.82*brace;
      if(k===1)return 3.71*slot+1.89*brace;
      if(k===2)return 1.89*slot;
      return 0
    });
    if(front){
      stamp(p,'え','大腿前甲膝盖上方',[0,9.4,8.9],2.38);
      stamp(p,r?'そ':'せ','大腿外侧',[s*8.2,7.41,2.63],3.57,[0,87*s,0]);
    }else stamp(p,'し','大腿背面',[0,23.51,-8.92],3.36,[0,180,0]);
  }
  p=L('F9',[0,-12,-17],{joint:'小腿下部后甲，上缘嵌进腿肚凹位'});
  const shin=[[-50.36,17.32,18.14,.15,0,3.81],[-49.98,17.64,18.55,.17,0,3.91],[-44.64,16.56,17.7,0,0,3.72],[-38.33,14.51,15.5,-.24,0,3.31],[-32.76,14.63,15.88,-.38,0,2.83],[-29.64,15.29,16.85,-.47,0,2.5],[-24.73,16.38,17.99,-1.11,0,2.43]];
  const rear=shell(p,'white',shin,180.0018,359.9982,1.14,22,53,(x,z,i,k)=>k<2?-.47*Math.abs(z)+.5*(1-Math.abs(x)):k===6?-.79-3.43*Math.abs(x)**2.7:0);
  pocket(rear,[0,-48.35,-9.021],[-4,180,0],.47,2.81,.22,{wall:'seam',floor:'off',radius:.09});
  stamp(p,'に','小腿背面近踝口',[-s*2.29,-48.3,-9.18],1.72,[-2.75,180+s,0,'YXZ']);
  p=L('F12',[0,-13,19],{joint:'上端的两枚尖角贴合 E12 下缘'});
  const frontShin=[...shin.slice(0,6),[-23.17,16.17,17.07,-.14,0,2.81],[-16.54,16.61,17.72,-.03,0,2.86]];
  const frontPlate=shell(p,'white',frontShin,.0018,179.9982,1.16,26,46,(x,z,i,k)=>{
    if(k<2)return -1.19*z+.45*Math.abs(x);
    if(k<=4)return 0;
    return -1*Math.min(1,Math.max(0,1-Math.abs(x)*1.32))**.72*(k===7?9.62:k===6?3.97:0)
  });
  pocket(frontPlate,[0,-45.39,8.94],[6,0,0],.64,2.49,.21,{wall:'whiteEdge',floor:'off',radius:.14});
  for(const n of sides)pocket(frontPlate,[n*7.43,-39.44,1.88],[0,n*87,0],1.52,.53,.248,{wall:'seam',floor:'whiteEdge',radius:.076});
  stamp(p,'き','膝甲尖端下方',[0,-27.46,8.39],3.03,[10,0,0]);
  stamp(p,r?'そ':'せ','胫甲下缘外侧',[s*8.51,-48.8,4.28],3.69,[0,s*81,12*s]);
  // Rounded calf halves. Top clearance for the grey knee link and the scallop at the heel.
  for(let n of sides){
    p=L(n>0?'E5':'E6',[n*19,-3,-4],{joint:'沿腿肚后侧中缝夹合，前缘接膝甲'});
    const a=n>0?-89.879:117.9,b=n>0?62.1:269.879;
    const rows=[[-32.14,14.93,15.93,-1.31,0,2.16],[-29.58,15.88,17.04,-1.36,0,2.26],[-25.21,18.46,19.42,-1.87,0,2.33],[-19.63,21.05,21.4,-2.06,0,2.34],[-13.45,22.06,21.96,-2.03,0,2.34],[-10.91,21.52,21.47,-1.85,0,2.36],[-8.27,20.31,19.81,-1.55,0,2.41],[-6.09,18.32,17.78,-1.23,0,2.43],[-4.76,16.72,16.72,-1.03,0,2.53]];
    const calf=shell(p,'white',rows,a,b,1.03,25,53,(x,z,i,k)=>{
      const heel=Math.min(1,Math.max(0,1-Math.abs(x)*1.04)*1.78),cut=z<0?heel:Math.max(0,z);
      if(k<3)return (k===0?5.89:k===1?4.28:1.31)*cut;
      const knee=z<0?Math.min(1,Math.max(0,.61-Math.abs(x))*5.7):0;
      return k>5?-(k-5)/3*3.22*knee:0
    });
    if(n===s)stamp(p,r?'い':'あ','外侧小腿肚上缘',[s*6.73,-8.98,-9.86],2.84,[-25,180-s*26,-s*5,'YXZ']);
    pocket(calf,[n*6.34,-14.35,-11.45],[0,180-n*30,0],2.67,.396,.28,{floor:'graphite',wall:'seam',radius:.109});
  }
  p=L('E12',[0,-1,28],{joint:'包覆胫骨正面，上端遮挡膝轴，下面两侧保留深色开口'});
  // A single swept kite with two recessed cut-outs. Each section has twelve vertices.
  const knee=[[-25.47,3.37,7.35,9.69],[-24.84,3.64,7.51,10.21],[-19.73,7.35,7.36,11.73],[-16.94,9.24,3.07,12.56],[-10.86,12.44,2.67,14.25],[-5.57,13.93,2.78,14.64],[-1.24,13.63,3.18,13.96],[3.28,11.51,5.63,12.37],[6.69,8.77,6.99,10.32],[7.31,8.13,7.54,9.82]];
  const section=([y,w,t,z])=>{
    const a=w/2,d=z-t;
    const cross=[[a*.62,t],[a*.97,t+.36],[a,t+d*.5],[a*.91,t+d*.83],[a*.49,z-.26],[a*.19,z]];
    return [...cross,...cross.slice().reverse().map(([x,z])=>[-x,z])].map(([x,v])=>[x,y,v]);
  };
  rings(p,'white',knee.map(section),39);
  box(p,'ceramic',0,5.31,10.98,1.04,2.42,.18,.041,[-30,0,0]);
}
