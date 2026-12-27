import {raster} from '../src/raster.js';
import {fit} from '../src/view.js';
import {PNG} from 'pngjs';
import fs from 'node:fs';
export function capture(scene,path,{w=560,h=800,angle=[0,0],bg=[29,35,45],factor=2,fill=.92,light=0,cam=null,...opts}={}){
  const c=cam||fit(scene,w,h,angle,fill);
  let r=raster(scene,{...c,scale:c.scale*factor,x:c.x*factor,y:c.y*factor},w*factor,h*factor,{light,...opts});
  const png=new PNG({width:w,height:h});
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    let j=(y*w+x)*4;
    let sum=[0,0,0],n=0;
    for(let iy=0;iy<factor;iy++)for(let ix=0;ix<factor;ix++){
      let off=((y*factor+iy)*w*factor+x*factor+ix)*4,k=r.data[off+3]/255;
      n+=k;
      for(let b=0;b<3;b++)sum[b]+=r.data[off+b]*k;
    }
    for(let b=0;b<3;b++)png.data[j+b]=Math.round(bg?(sum[b]+bg[b]*(factor*factor-n))/(factor*factor):sum[b]/(n||1));
    png.data[j+3]=bg?255:Math.round(n*255/(factor*factor));
  }
  fs.mkdirSync(path.slice(0,path.lastIndexOf('/'))||'.',{recursive:true});fs.writeFileSync(path,PNG.sync.write(png));return c;
}
