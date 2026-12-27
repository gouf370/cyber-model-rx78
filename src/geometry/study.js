// First proportional pass. Preserved for orthographic comparison in the process viewer.
import * as T from 'three';
import {box,ball,cyl,loft,sub,rod,sides} from './tools.js';
export function buildStudy(){
  let root=new T.Group();
  const guide=(name)=>{
    let group=sub(root);group.name=name;
    return group;
  };
  let g=guide('head');
  ball(g,'white',0,168,0,10,11.5,10.1);box(g,'white',0,164,3,18,12,15,1.1);
  box(g,'white',0,175,2,4,10,17,1);
  cyl(g,'graphite',0,158,0,5.5,8);
  g=guide('chest');
  loft(g,'blue',[[137,36,27,1],[147,40,30,3],[157,38,21,-1]]);
  box(g,'red',0,129,0,31,18,23,2);box(g,'yellow',0,156,4,19,6,17,1);
  box(g,'blue',0,134,15,12,25,12,1);
  g=guide('waist');box(g,'white',0,110,0,42,22,33,2);box(g,'white',0,107,16,10,25,7,1);
  g=guide('backpack');box(g,'graphite',0,141,-16,28,27,13,1.5);
  for(let s of sides){
    let side=s===1?'left':'right';
    g=guide(side+'-arm');
    box(g,'white',s*27,149,0,16,15,20,.85);
    box(g,'white',s*28,136,0,11,20,13,.9,[0,0,s*8]);
    box(g,'white',s*31,114,2,13,22,14,1,[-7,0,s*7]);
    ball(g,'graphite',s*30,126,1,6);
    box(g,'graphite',s*33,94,5,11,14,14,1.8);
    g=guide(side+'-leg');
    rod(g,'white',[s*19,72,0],[s*12,105,0],7.5,10.8,16);
    ball(g,'off',s*19,70,0,7.9);
    rod(g,'white',[s*27,18,-2],[s*19,70,-.5],8.4,9.6,16);
    ball(g,'white',s*21,55,-.6,11.6,16,12);
    g=guide(side+'-foot');
    let leg=sub(g,[s*27,0,-3],[0,s*8,0]);
    box(leg,'white',0,13,2,21,11,20,1);
    loft(leg,'red',[[0,24,42,9],[6,22,38,8]]);
    loft(leg,'white',[[6,22,38,8],[12,19,24,2]]);
  }
  root.children.forEach((g,i)=>g.traverse(m=>{
    if(m.isMesh){m.userData.p={group:g.name,key:'block-'+i,idx:1000+i};m.geometry.computeBoundingBox();m.geometry.computeBoundingSphere();
    if(m.geometry.index)m.geometry=m.geometry.toNonIndexed();m.geometry.computeBoundingBox();m.geometry.computeBoundingSphere();}
  }));
  return root
}
