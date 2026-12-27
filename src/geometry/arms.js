import {pocket} from './pocket.js';
import {stamp} from './marks.js';
import {factory,sub,box,loft,shape,side,flat,rings,rod,cyl,tube,disk,ball,strut,sides,motion,slide,polyhedron,shell,oct,D} from './tools.js';
import {armHome,armChain,which} from './joints.js';

// pp.10, 11, 14. The F13 moulding bridges the front and rear shoulder walls at the top.
// Right and left elbows have different I parts. Other mirrored pieces are separate instances.
export function arms(){
  for(let s of sides)arm(s);
}
function arm(s){
  const r=s<0,key=which(s)+'-arm',rest=armHome(s);
  const P=factory(key,rest),U=factory(key,rest,armChain(s,0)),M=factory(key,rest,armChain(s,1)),L=factory(key,rest,armChain(s,2));
  let p=P('PC1',[-s*10,4,1],{joint:'从胸侧接入 H24 或 H25 肩轴'});
  tube(p,'rubber',0,0,0,3.37,1.73,7.49,'x');
  for(let v of sides){
    p=P(v===s?(r?'I22':'I21'):(r?'I25':'I24'),[v*8,5,4*v],{joint:'从两侧夹合 PC1，支承上臂'});
    tube(p,'graphite',v*2.36,0,0,4.91,3.36,4.51,'x');
    box(p,'iron',v*2.23,-3.23,0,4.41,5.44,6.93,.73);
    for(let f of sides)box(p,'steel',v*2.56,-.2,4.13*f,2.51,3.21,1.81,.34);
    if(v===s)disk(p,'graphite',s*4.56,0,0,3.34,1.11,[s,0,0],'iron',true);
  }
  p=P('I23',[0,8,-5],{joint:'肩部转轴衬片插入上臂框架'});
  cyl(p,'steel',0,-6.01,0,3.23,4.02);
  cyl(p,'alloy',0,-7.29,0,3.91,1.17);
  cyl(p,'graphite',0,-9.35,0,2.26,3.91);
  p=P('F11',[s*9,2,10],{joint:'肩关节外侧三面护套'});
  for(let f of sides)box(p,'white',s*.54,-.37,f*5.03,10.03,10.48,1.27,.41);
  box(p,'white',s*5.41,-.48,0,1.37,10.24,10.16,.39);
  box(p,'white',s*.7,4.61,0,10.42,1.5,9.81,.32);
  p=P('I18',[-s*5,12,0],{joint:'从肩轴上方固定 I19 内架'});
  shape(p,'iron',[[-5.8,5.93],[4.62,5.93],[4.42,4.72],[-4.71,4.69],[-4.71,-4],[-5.82,-4]].map(([x,y])=>[x*s,y]),0,8.73,.12);
  tube(p,'graphite',-s*5.82,.02,0,3.91,2.37,1.03,'x');
  p=P('I19',[s*4,16,-1],{joint:'嵌入 F13 内侧，开口朝外'});
  for(let f of sides){
    let z=6.81*f;
    box(p,'graphite',s*.7,-1.25,z,12.93,1.34,1.63,.16);
    box(p,'carbon',s*.7,-8.13,z,12.28,1.36,1.63,.18);
    strut(p,'iron',[-5.44*s,-8.29,z],[6.28*s,5.37,z],1.31,1.23,.14);
    strut(p,'iron',[-5.44*s,5.37,z],[6.28*s,-8.29,z],1.31,1.23,.14);
    for(let v of sides)box(p,'graphite',(.67+v*5.9)*s,-1.33,z,1.43,14.95,1.83,.18);
  }
  box(p,'graphite',-.44*s,5.51,0,10.86,1.47,14.75,.31);
  p=P('F13',[s*6,26,0],{joint:'开口向下罩住 I19'});
  const mirror=a=>a.map(([x,y])=>[x*s,y]);
  const outer=mirror([[-5.38,-10.66],[-5.68,6.14],[-5.54,6.85],[8.58,6.85],[8.83,6.52],[7.72,-8.67]]);
  for(let f of sides)shape(p,'white',outer,f*8.04,1.68,.23);
  const crown=box(p,'white',s*1.56,6.28,0,14.22,1.63,16.27,.22);
  // Two small moulded seats frame く on the outer edge of F13.
  for(const end of sides){
    pocket(crown,[s*7.14,7.095,end*4.73],[-90,0,0],2.21,.78,.58,{floor:'iron',wall:'ceramic',radius:.151});
    box(p,'steel',s*7.3,6.61,end*4.73,1.26,.17,.51,.053);
  }
  // A folded tapered skirt at the chest side.
  for(let f of sides)box(p,'white',s*-5.09,-1.44,f*6.73,1.24,15.82,2.37,.23);
  // P.23 and the rear photo both read I on the viewer’s left and H on the
  // viewer’s right. This swaps the decorated shoulder in the rear view!
  for(let f of sides){
    let edge=sub(p,[s*8.04,-.82,f*7.16],[0,0,-s*4.13]);
    box(edge,'ceramic',-.36*s,-.36,0,.74,14.44,.66,.094);
    box(p,'white',s*1.39,5.86,f*6.83,13.38,.68,1.14,.12);
  }
  const front=[0,0,-s*5.27],back=[0,180,s*5.27];
  if(r){
    stamp(p,'I','右肩前面',[-1.74,2.38,8.88],8.85,front);
    stamp(p,'H','右肩背面',[-2.84,2.28,-8.88],6.97,back);
  }else{
    stamp(p,'B','左肩前面上缘',[1.26,4.67,8.88],11.04,front);
    stamp(p,'H','左肩前面',[3.1,1.75,8.88],6.97,front);
    stamp(p,'I','左肩背面',[1.74,2.38,-8.88],8.85,back);
  }
  stamp(p,'く',(r?'右':'左')+'肩顶面',[s*6.01,7.095,.03],2.72,[-90,0,s*90],{depth:.25,base:['white']});
  // Upper arm and the paired elbow hinges.
  p=U('I36',[0,-2,-7],{joint:'上接 I23，底端接第一肘轴'});
  loft(p,'graphite',[[-22.91,6.63,6.68,0,0,.2],[-19.12,7.92,7.95,0,0,.23],[-14.17,8.39,8.5,0,0,.15],[-7.18,8.28,8.41,0,0,.19]]);
  tube(p,'iron',0,-8.19,0,4.42,2.41,4.15);
  tube(p,'steel',0,-22.68,0,2.66,1.17,8.25,'x');
  for(let n of sides){
    box(p,'iron',n*2.85,-13.82,-4,1.05,11.37,1.29,.18);
    for(let i=0;i<4;i++)box(p,'alloy',n*3.8,-11.02-i*1.64,1.08,.98,.96,3.76,.12);
  }
  p=U('I35',[0,2,7],{joint:'上活塞与上臂内框配合'});
  for(let s of sides){
    box(p,'iron',s*1.44,-16.79,3.64,1.26,6.1,1.78,.21);
    cyl(p,'steel',s*1.44,-21.11,3.68,.51,3.95);
  }
  tube(p,'alloy',0,-14.02,3.71,1.17,.7,4.38,'x');
  p=U('F10',[s*14,2,1],{joint:'由臂根套向肘部，后缘留出转轴槽'});
  const topRows=[[-18.34,11.81,12.06,-.1,0,3.22],[-12.84,11.84,12.05,0,0,3.56],[-6.74,11.61,11.69,.11,0,3.78],[-6.31,11.03,11.17,.12,0,3.81]];
  loft(p,'white',topRows,{n:24,wall:1.03});
  for(let v of sides){
    shell(p,'white',[[-22.71,11.19,11.31,0,0,3],[-20.32,11.69,11.94,0,0,3.12],topRows[0]],v>0?-62:119,v>0?61:242,1.02,12,42,(x,z,i,k)=>k===0?2.46*Math.max(0,1-Math.abs(z)*1.15):0)
  }
  stamp(p,'お','上臂前下缘',[0,-17.28,5.95],2.49);
  stamp(p,r?'せ':'そ','上臂外侧',[s*5.89,-16.42,.34],3.72,[0,90*s,0]);
  for(let v of sides) {
    let isOuter=v===s;
    p=M(r?(isOuter?'I2':'I3'):(isOuter?'I1':'I4'),[v*9,1,-5],{joint:'连接两根横向肘轴，嵌入 E7 圆盖'});
    side(p,'graphite',[[-4.53,-18.34],[2.82,-18.34],[4.43,-20.91],[4.53,-26.82],[2.62,-29.37],[-3.19,-29.37],[-4.43,-27.72]],v*2.1,4.08,.27);
    for(let y of [-22.68,-25.34])tube(p,'steel',v*3.69,y,0,2.57,1.18,1.44,'x');
    tube(p,'iron',v*4.33,-23.98,0,3.41,1.65,1.64,'x');
    box(p,'iron',v*1.84,-23.97,4.26,3.36,9.07,1.59,.22);
    box(p,'carbon',v*1.69,-23.96,5.02,2.87,6.91,.88,.17);
    box(p,'steel',v*1.62,-23.84,5.5,2.61,.46,.13,.04);
    p=M('E7',[v*16,0,-2],{joint:'从肘轴两端压入，内圈凹陷'});
    cyl(p,'off',v*4.81,-23.98,0,1.43,3.42,'x');
    cyl(p,'white',v*6.03,-23.98,0,3.22,2.71,[v,0,0],3.19,28);
    tube(p,'white',v*7.37,-23.98,0,3.22,2.49,.49,'x');
    // Recessed two-part driver slot, not a black graphic on the cap.
    cyl(p,'seam',v*7.39,-23.98,0,2.46,.076,'x',2.46,32);
    const hub=sub(p,[v*7.458,-23.98,0],[0,v*90,42*v]);
    for(const d of sides){
      const semicircle=Array.from({length:16},(_,i)=>{
        const a=.165+(Math.PI-.33)*i/15;
        return [Math.cos(a)*2.31,d*Math.sin(a)*2.31];
      });
      shape(hub,'white',semicircle,0,.148,.018);
      box(hub,'ceramic',1.08*d,0,-.008,1.91,.39,.107,.034)
    }
  }
  p=M('E8',[0,0,-13],{joint:'包覆肘后方，两端留出转动间隙'});
  side(p,'white',[[-7.42,-24.27],[-5.63,-27.81],[-4.34,-27.67],[-3.89,-20.63],[-5.52,-20.49]],0,6.68,.21);
  for(let n of sides)box(p,'off',0,-23.97+n*2.52,-5.93,3.16,.77,1.73,.21);
  p=L('I32',[-s*9,3,5],{joint:'连接第二肘轴和前臂'});
  tube(p,'graphite',0,-25.34,0,2.64,1.31,8.79,'x');
  for(let n of sides)strut(p,'steel',[n*3.16,-25.34,.71],[n*3.16,-38.38,-1.11],1.58,3.27,.31);
  box(p,'carbon',0,-29.94,1.77,6.65,7.44,4.08,.34);
  p=L('I34',[0,-3,8],{joint:'前臂活塞靠近弯曲侧'});
  for(let v of sides){
    cyl(p,'steel',v*1.48,-30.8,4.01,.65,6.37);
    cyl(p,'alloy',v*1.48,-35.44,4.01,.96,5.41);
    box(p,'graphite',v*1.34,-37.53,4.01,2.08,2.15,2.08,.26);
  }
  tube(p,'iron',0,-27.68,3.99,1.38,.64,4.55,'x');
  p=L('I33',[0,-4,-4],{joint:'内侧锁合连杆，下端承托腕部软套'});
  box(p,'iron',0,-40.1,0,8.79,14.29,8.34,.78);
  for(let v of sides){
    box(p,'graphite',v*3.77,-39.23,-2.2,2.13,17.77,5.54,.3);
    box(p,'alloy',v*2.52,-34.26,-4.69,1.77,11.05,2.21,.17);
    for(let i=0;i<4;i++)box(p,'carbon',4.67*v,-37.11-i*1.88,1.61,1.29,1.13,4.91,.11);
  }
  box(p,'black',0,-37.34,-5,3.91,3.32,1.83,.19);
  tube(p,'iron',0,-46.71,0,5.11,3.61,3.46);
  p=L('E1',[s*10,1,10],{joint:'上缘避开两枚肘盖，与 E2 对接'});
  const floor=[-33.47,13.3,13.65,0,0,3.92];
  const rr=[floor,[-30.82,12.8,13.06,0,0,3.53],[-27.96,12.06,12.14,0,0,3.37],[-25.94,11.32,11.54,0,0,3.04]];
  for(let v of sides)shell(p,'white',rr,v>0?-60:117,v>0?63:240,1.09,13,47,(x,z,i,k)=>k===3?-1.99*Math.max(0,1-Math.abs(z)*1.06):0);
  for(let n of sides)box(p,'white',0,-32.53,n*6.03,8.31,1.85,1.33,.16);
  // The rear white plate reaches above the rectangular recess. Only the central bridge is exposed.
  for(let n of sides){
    box(p,'white',n*2.96,-30.31,-5.36,1.27,3.89,1.37,.24,[-9.2,0,0]);
    box(p,'white',n*2.91,-30.14,5.39,1.06,3.52,1.43,.22,[9.2,0,0]);
  }
  box(p,'white',0,-31.44,-5.98,6.42,1.9,1.19,.15,[-6,0,0]);
  stamp(p,r?'い':'あ','前臂肘盖下方',[s*6.24,-29.24,-1.77],2.48,[0,s*94,7*s]);
  p=L('E2',[s*15,-5,3],{joint:'从腕部套入，后方方孔接盾牌组件'});
  const lower=[[-48.24,12.73,13.07,0,0,4.02],[-47.88,13.42,13.73,0,0,4.12],[-33.62,13.37,13.71,0,0,3.92]];
  shell(p,'white',lower,-77,257,1.2,32,42);
  // Clipped back span leaves the rectangular shield mounting socket open.
  const span=13.41*.5*Math.abs(Math.sin(13*D))**.5;
  shape(p,'white',[[-span,-48.01],[span,-48.01],[span,-33.75],[-span,-33.75]],-6.23,1.12,.09,[[[-1.66,-38.94],[1.66,-38.94],[1.66,-35.7],[-1.66,-35.7]]]);
  box(p,'ceramic',0,-41,-5.81,3.77,1.61,.66,.13);
  stamp(p,'き','前臂背面方孔下方',[0,-40.69,-6.79],2.98,[0,180,0]);
  p=L('PC4',[0,-12,-1],{joint:'承托 I9 腕部球轴'});
  tube(p,'rubber',0,-47.97,0,3.73,2.31,4.23);
  p=L('I20',[0,-16,0],{joint:'套住 PC4，方边与 E2 对齐'});
  loft(p,'graphite',[[-49.68,10.34,10.69,0,0,3.4],[-48.71,11.82,11.96,0,0,3.63],[-47.45,11.89,11.89,0,0,3.91]],{wall:1.54,n:20});
  hand(L,s);
}

// Four moving fingertips. The three trailing fingers share one injected base, as on runner I.
function hand(P,s){
  const r=s<0,key=which(s)+'Hand';
  let p=P('I9',[0,-6,4],{joint:'腕部球头嵌入 PC4'});
  ball(p,'alloy',0,-49.68,0,2.42);
  cyl(p,'steel',0,-51.32,0,1.79,4.27);
  cyl(p,'iron',0,-52.6,0,1.96,4.34,'x');
  p=P(r?'I6':'I5',[-s*5,-8,0],{joint:'手掌中部凸榫插入武器握把'});
  box(p,'graphite',s*1.46,-55.19,0,5.41,7.13,10.24,.71);
  box(p,'iron',s*.86,-52.62,0,5.12,2.23,6.85,.45);
  box(p,'steel',-s*1.07,-55.72,.1,1.44,2.11,1.8,.21);
  for(let n of sides)box(p,'alloy',-s*.71,-56.24,3*n,1.39,3.58,1.44,.19);
  p=P(r?'I7':'I8',[s*5,-10,-4],{joint:'夹住指根横轴'});
  box(p,'iron',s*2.08,-58.31,0,4.51,2.37,10.62,.49);
  tube(p,'steel',s*1.71,-58.92,0,1.15,.57,10.82,'z');
  p=P(r?'G3':'G4',[s*12,-9,2],{inside:false,joint:'盖在手掌外侧'});
  side(p,'gun',[[-5.37,-59.27],[-5.37,-52.56],[-4.07,-51.49],[3.92,-51.49],[5.43,-52.57],[5.43,-58.82],[4.5,-59.94],[-4.12,-59.94]],s*4.13,2.12,.43);
  for(let f of sides)box(p,'gun',s*3.12,-55.43,5.19*f,2.69,6.36,1.27,.42);
  box(p,'alloy',s*5.19,-58.97,-3.16,.24,1.23,.36,.051);
  stamp(p,'す','手背装甲外侧',[s*5.19,-57.85,.68],3.19,[0,s*90,0]);
  const fore=armChain(s),fold=motion(key,[s*1.61,-59.14,0],'z',s*78);
  for(let j=0;j<4;j++){
    let z=3.95-j*2.6;
    if(j===0||j===1)p=P(j===0?(r?'I14':'I15'):(r?'I16':'I17'),[-s*5,-14,j? -3:6],{motion:[fold,...fore],joint:j?'三指根部一体成型':'食指单独成型'});
    tube(p,'graphite',s*1.61,-59.14,z,1.47,.73,2.39,'z',14);
    box(p,'graphite',-.06*s,-60.04,z,4.2,2.57,2.33,.43);
    cyl(p,'iron',-s*1.87,-59.95,z,1.18,2.19,'z',1.15,14);
    if(j===1)box(p,'iron',.61*s,-59.49,-1.26,2.16,2.16,6.27,.24);
  }
  for(let j=0;j<4;j++){
    let z=3.95-j*2.6,offset=j===3?.64:0;
    let unfold=motion(key,[-s*1.87,-59.95,z],'z',s*84);
    p=P(r?'I11':'I10',[-s*(13+j*1.36),-16-j*1.57,z*2.66],{motion:[unfold,fold,...fore],joint:['食指','中指','无名指','小指'][j]+'末节，与指根独立转动'});
    tube(p,'graphite',-s*1.87,-59.95,z,1.31,.73,2.37,'z',14);
    strut(p,'iron',[-s*2,-59.93,z],[-s*3.87,-58.26,z],2.29,2.33,.41);
    box(p,'graphite',-s*3.75,-57.03-offset*.5,z,2.47,3.57-offset,2.34,.46,[0,0,-s*11.19]);
    box(p,'steel',-s*4.89,-58.21,z,.24,.31,1.72,.071);
  }
  let thumb=motion(key,[-s*.32,-53.4,4.19],'z',-s*38,[0,0,2.27]);
  p=P(r?'I13':'I12',[-s*12,-6,11],{motion:[thumb,...fore],joint:'拇指球关节在食指上方'});
  ball(p,'carbon',-s*.32,-53.4,4.19,1.84);
  strut(p,'graphite',[-s*.25,-53.09,4.18],[-s*3.44,-53.55,4.37],3.27,3.04,.57);
  cyl(p,'iron',-s*3.43,-53.54,4.31,1.52,2.82,'z',1.39,16);
  strut(p,'gun',[-s*3.55,-53.23,4.24],[-s*5.21,-56.05,3.71],2.76,2.94,.54);
  box(p,'graphite',-s*5.41,-56.56,3.62,2.38,2.73,2.67,.49,[0,0,-s*12]);
}
