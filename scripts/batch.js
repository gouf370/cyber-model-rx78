import {build} from '../src/kit.js';
import {defaults,apply,shown} from '../src/rig.js';
import {groups,parts} from '../src/inventory.js';
import {capture} from './image.js';
import {stepFor,stepView} from '../src/steps.js';
import {fit,visibleBounds} from '../src/view.js';
const {root,stats}=build();
const [folder='artifacts/batch',json='[]',ww='350',hh='420',ff='1']=process.argv.slice(2);
for(let [i,conf] of JSON.parse(json).entries()){
 let st={...defaults(),...conf},step=stepFor(st.step);
 if(step&&!conf.view)st.view=stepView(st.step);
 apply(st);
 if(conf.show)for(let g of groups)g.node.visible=conf.show.includes(g.key);
 if(conf.hide)for(let p of parts)if(conf.hide.includes(p.key))p.node.visible=false;
 let name=conf.name||('0'+i).slice(-2);
 let w=conf.w||+ww,h=conf.h||+hh;
 let angle=conf.angle||step?.angle||[17,7];let cam=fit(root,w,h,angle,conf.fill||.93);
 console.log(name,parts.filter(shown).length,Math.round(cam.scale*100)/100);
 if(conf.zoom){cam.scale*=conf.zoom}
 if(conf.center)cam.center.set(...conf.center);
 capture(root,folder+'/'+name+'.png',{w,h,angle,cam,factor:+ff,light:st.light,wire:st.mode==='wire',metal:st.metal,...conf});
}
