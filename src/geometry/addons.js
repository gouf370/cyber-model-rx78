import {stamp} from './marks.js';
import * as THREE from 'three';
import {factory,sub,box,loft,shape,side,flat,rings,rod,cyl,tube,disk,ball,strut,sides,motion,slide,polyhedron,at,D,V,put} from './tools.js';
import {crew} from './core.js';

export function addons(){sabers();spear();hammer();extras()}
function sabers(){
  const P=factory('sabers');
  for(let s of sides){
    let p=P('D3',[s*9,-17,0],{side:s>0?'左':'右',joint:'宽端插入背包剑座，取下可接 SB1-1 或 D23'});
    loft(p,'white',[[0,3.41,3.41],[.36,3.98,3.98],[1.86,4,4],[3.34,4.29,4.29],[8.38,4.21,4.21],[8.59,3.96,3.96],[20.73,4.03,4.03],[21.14,4.21,4.21],[22.17,4.17,4.17],[22.48,5.46,5.46],[24.33,5.47,5.47],[24.68,4.42,4.42],[26.16,4.16,4.16]],{n:26,wall:1.01});
    cyl(p,'off',0,3.37,0,1.12,5.79);
    tube(p,'white',0,24.48,0,2.31,1.03,.54);
    for(let y of [3.55,5.44,7.33,21.46]){
      tube(p,'white',0,y,0,2.209,1.81,.53);
      tube(p,'whiteEdge',0,y-.28,0,2.154,2.033,.098);
    }
    // In the rack the handle points down. The print turns with it.
    stamp(p,'お','收纳时朝前的剑柄末端',[0,2.47,-2.07],1.93,[0,180,180]);
    for(let f of sides){
      box(p,'off',0,15.36,2*f,.82,4.01,.22,.057);
      box(p,'whiteEdge',0,15.31,2.09*f,.52,3.53,.16,.043);
    }
    p=P('SB1-1',[s*16,19,1],{side:s>0?'左':'右',effect:true,joint:'透明粉红剑刃以细端插入 D3 剑口'});
    // The thin end nearest the hilt is the peg. The optical blade swells, then tapers.
    loft(p,'beam',[[23.36,1.64,1.64],[26.41,1.84,1.84],[27.34,3.81,3.81],[29.38,4.58,4.58],[31.82,4.66,4.66],[35.26,3.76,3.76],[47.36,3.24,3.24],[76.12,2.49,2.49],[119.42,1.83,1.83],[133.68,1.38,1.38],[135.05,.69,.69],[135.33,.15,.15]],{n:18,smooth:52});
    for(let i=0;i<6;i++){
      let q=sub(p,[0,30.78,0],[0,60*i,0]);
      rod(q,'beamcore',[0,-3.48,.91],[0,4.18,1.83],.34,.09,8);
    }
  }
}
function spear(){
  const P=factory('javelin');
  let p=P('D23',[0,-18,0],{joint:'长柄下端接取自背包的 D3，上端插入透明球'});
  cyl(p,'white',0,78.47,0,1.73,104.3,'y',1.68,24);
  cyl(p,'white',0,25,0,.91,3.16);
  cyl(p,'ceramic',0,131.22,0,1.01,3.71);
  for(let y of [27.41,29.18,49.27,69.43,89.59,109.77,128.83]){
    tube(p,'off',0,y,0,1.83,1.57,.41);
  }
  const center=134.51;
  for(let f of sides){
    p=P(f>0?'C6':'C7',[0,1,f*11],{effect:true,joint:'前后两半透明球夹住长柄末端'});
    const g=sub(p,[0,center,0],[f*90,0,0]);
    loft(g,'glass',[[.012,10.57,10.57],[1.73,9.99,9.99],[3.09,8.47,8.47],[4.23,6.29,6.29],[4.87,3.71,3.71],[5.11,2.56,2.56]],{n:26,wall:.81,smooth:45});
    tube(g,'frost',0,.21,0,5.33,4.64,.34);
  }
  function spike(g,n,h,r){
    const rr=[[0,.79],[1.72,.96],[3.84,r],[h*.44,r*.78],[h,.085]];
    const levels=rr.map(([y,r])=>Array.from({length:n},(_,i)=>[Math.cos(i*Math.PI*2/n)*r,y,Math.sin(i*Math.PI*2/n)*r*.74]));
    rings(g,'frost',levels);
  }
  p=P('C9',[0,16,0],{effect:true,joint:'长刃竖向插入球顶'});
  spike(sub(p,[0,center+3.96,0]),6,22.78,1.96);
  for(let i=0;i<3;i++){
    const a=(i*120+15)*D;
    p=P('C8',[Math.sin(a)*15,9,Math.cos(a)*15],{effect:true,joint:'三枚短刃均布在主刃周围'});
    const q=sub(p,[0,center,0],[61,i*120+15,0],'YXZ');
    spike(sub(q,[0,3.61,0]),6,10.64,1.49);
  }
}
function link(p,pos,tan,index,open=false){
  let g=sub(p,pos);g.quaternion.setFromUnitVectors(V(0,1,0),tan.clone().normalize());
  let q=sub(g,[0,0,0],[0,(index%2)*90+15,0]);
  let pts=[];
  for(let j=0;j<2;j++)for(let i=0;i<=6;i++){
    const a=j*Math.PI+Math.PI*i/6;
    pts.push(V(1.49*Math.cos(a),1.17*(1-2*j)+1.4*Math.sin(a),0));
  }
  if(open)pts=pts.slice(2,-1);
  const path=new THREE.CatmullRomCurve3(pts,!open,'centripetal');
  put(q,index%2?'iron':'graphite',new THREE.TubeGeometry(path,20,.443,7,!open));
}
// HM-1 and the separately illustrated POM chain. The drape is fixed for inspection.
function hammer(){
  const P=factory('hammer');
  const a=V(-21.91,-78.11,45.26);
  for(let f of sides){
    let p=P(f>0?'HM-1-4':'HM-1-5',[0,0,f*14],{joint:'两瓣球体夹住接栓，外侧安装九枚锤刺'});
    const g=sub(p,a.toArray(),[f*90,0,0]);
    const cone=Array.from({length:13},(_,i)=>{
      const angle=(.19+i*7.34)*D;let w=22.6*Math.cos(angle);
      return [11.3*Math.sin(angle),w,w]
    });
    loft(g,'graphite',cone,{n:32,smooth:55});
    tube(g,'iron',0,.11,0,11.32,10.16,.19);
    for(let j=0;j<2;j++)tube(g,'gun',0,.93+j*3.88,0,1.77,.92,1.12);
  }
  // A pole for the chain, the opposite spike and two staggered latitudes of four spikes.
  const neck=V(.41,-.04,-.91).normalize();
  let orient=new THREE.Quaternion().setFromUnitVectors(V(0,1,0),neck);
  for(let i=0;i<9;i++){
    const y=i===8?-1:i<4?.46:-.41,az=(i*90+(i<4?26:71))*D,r=Math.sqrt(1-y*y);
    const v=V(Math.cos(az)*r,y,Math.sin(az)*r).applyQuaternion(orient);
    const p=P('HM-1-1',v.clone().multiplyScalar(14.14).toArray(),{joint:'九个圆孔各装入一枚锤刺'});
    let g=sub(p,a.toArray());g.quaternion.setFromUnitVectors(V(0,1,0),v);
    cyl(g,'carbon',0,10.01,0,1.34,3.16);tube(g,'iron',0,11.13,0,3.77,2.98,.68);
    loft(g,'gun',[[10.69,6.63,6.63],[11.29,6.73,6.73],[16.91,.36,.36]],{n:18});
  }
  let p=P('HM-1-2',[0,11,-4],{joint:'锤球顶部接栓卡住链环'});
  let g=sub(p,a.toArray());g.quaternion.copy(orient);
  cyl(g,'graphite',0,11.4,0,1.31,5.91);
  cyl(g,'carbon',0,11.26,0,3.52,1.04);
  tube(g,'iron',0,14.72,0,2.11,1.27,2.33,'z');
  p=P('HM-1-3',[0,4,-13],{joint:'锚形手柄末端穿入另一接环'});
  cyl(p,'gun',0,0,-.44,1.59,23.41,'z');
  tube(p,'iron',0,0,11.86,2.11,1.22,2.15,'x');
  side(p,'graphite',[[-8.44,-9.83],[-10.83,-9.33],[-14.74,0],[-10.83,9.33],[-8.44,9.83],[-10.16,7.33],[-10.11,1.51],[-8.42,0],[-10.11,-1.51],[-10.16,-7.33]],0,2.76,.24);
  let end=a.clone().addScaledVector(neck,17.43);
  let curve=new THREE.CatmullRomCurve3([V(0,-.89,14.61),V(-1.26,-29.12,15.32),V(-2.11,-77.84,15.12),V(-6.82,-89.77,19.72),V(-14.93,-86.51,22.93),end]);
  p=P('POM',[0,-9,9],{joint:'图示塑料链作为一条可选单元，链环数为示意'});
  let count=Math.round(curve.getLength()/4.11);
  for(let i=0;i<=count;i++){
    let g=i===0||i===count?P('POMlink',[0,i?15:-12,i?9:-3],{joint:'独立接环，未标注流道编号'}):p;
    link(g,curve.getPointAt(i/count).toArray(),curve.getTangentAt(i/count),i,i===0||i===count)
  }
}
function extras(){
  let P=factory('accessories'),p=P('H19',[0,-8,-4],{joint:'可选的展示底座接头，外购底座未包含'});
  box(p,'graphite',0,7.11,0,11.44,4.46,7.78,.65);
  for(let s of sides){
    side(p,'iron',[[-3.61,8.67],[-3.61,12.85],[-1.23,12.85],[-1.21,10.78],[3.42,10.78],[3.42,7.81]],s*4.11,2.53,.21);
    cyl(p,'alloy',s*3.66,11.24,-1.99,1.26,2.31,'x');
  }
  tube(p,'graphite',0,3.24,0,3.94,2.81,5.92);
  tube(p,'steel',0,1.23,0,3.99,2.85,.64);
  for(let s of sides){
    p=P(s>0?'D24':'D5',[s*12,3,6],{joint:'单独放置的微型站姿人偶，服装与五官简化'});
    crew(p,[s*12.66,10.01,0],false,0);
    if(s<0){
      box(p,'white',s*12.66,12.28,-1.07,2.55,3.15,1.22,.19);
      for(let n of sides)cyl(p,'ceramic',s*12.66+n*.83,12.38,-1.63,.51,3.41);
    }
  }
}
