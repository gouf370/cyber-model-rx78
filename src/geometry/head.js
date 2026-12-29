import {lightPipe,cowl} from './camera.js';
import {neck,skull,hgt,lift} from './skull.js';
import {helmet,guns} from './helmet.js';
import {antenna,crestKey,brow,eyes,jaw,mask} from './face.js';
import {neckChain} from './neck-joints.js';
import {groupMap} from '../inventory.js';
import {factory,at,sub,sides} from './tools.js';
// p.10, PDF 6. Rear skirt line, eye masks and 5 openings on each cheek from 0V7A0073 / 74.
// The front of the helmet follows the lens line, not the end of the V-fin.
export function head(){
  const P=factory('head',at(0,168,-.5),neckChain());
  neck(P);skull(P);
  let p=P('D16',[0,7,2],{inside:true,joint:'一体成型的双炮，U 形后端从上方套入头框'});
  guns(p);
  p=P('A19',[0,-1,5],{inside:true,joint:'C4 与 D17 之间的红色基体'});
  jaw(p);
  p=P('C4',[0,1.9,9],{inside:true,joint:'插入 A19 眉线下方'});
  eyes(p);
  p=P('D17',[0,-2.6,13],{joint:'扣入 A19，露出下巴和眼下红边'});
  mask(p);
  p=P('C5',[0,10,0],{inside:true,joint:'前后摄影机共用透明导光件'});
  lightPipe(p);
  // Hollow helmet halves; vent ribs are separate faces of the same injection.
  for(const s of sides){
    p=P(s>0?'D19':'D20',[s*11,2,-2],{side:s===1?'左':'右',joint:'与对侧头盔夹住头框和主摄影机'});
    helmet(p,s);
  }
  p=P('D14',[0,15,-2],{joint:'覆盖 C5，保留两端摄影窗'});
  cowl(p);
  p=P('D18',[0,5,13],{joint:'横跨双眼上沿，中央为天线座'});
  brow(p);
  p=P('D15',[0,10,16],{joint:'一体固定天线，中央压入 D18'});
  antenna(p);
  p=P('A18',[0,10,22],{joint:'压住 D15 中央基座'});
  crestKey(p);
  // Raise the chin while retaining the crest datum.
  for(let p of groupMap.head.parts){
    if(['G6','H14'].includes(p.raw))continue;
    let n=p.node,q=sub(n);
    q.add(...n.children.filter(o=>o!==q));q.scale.y=hgt;q.position.y=lift;
    for(const m of p.markings)if(m.parent===n)m.parent=q;
  }
}
