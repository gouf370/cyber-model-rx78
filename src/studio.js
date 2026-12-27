import {V,clamp} from './geometry/tools.js';
import {projectPoint,orientation} from './view.js';
import {groupMap,byKey,parts} from './inventory.js';
import {stepFor} from './steps.js';
import {shown} from './rig.js';

export const hasFloor=s=>!s.only&&!groupMap[s.view]&&(!s.step||[11,12,19].includes(s.step))&&!s.explode;
function stroke(ctx,x1,y1,x2,y2,col,w=1){
 ctx.beginPath();ctx.strokeStyle=col;ctx.lineWidth=w;ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()
}
function shade(ctx,x,y,w,h,opacity){
 if(w<=.1||h<=.1)return;
 ctx.save();ctx.translate(x,y);ctx.scale(w,h);
 let sh=ctx.createRadialGradient(0,0,0,0,0,1);
 sh.addColorStop(0,'rgba(0,3,7,'+opacity+')');
 sh.addColorStop(.38,'rgba(0,3,7,'+opacity*.7+')');
 sh.addColorStop(1,'rgba(0,3,7,0)');
 ctx.fillStyle=sh;ctx.fillRect(-1,-1,2,2);ctx.restore()
}
function mat(ctx,x,y,r,height,yaw,w,h){
 const ratio=height/r;
 ctx.save();
 ctx.translate(x,y);
 ctx.scale(1,ratio);
 ctx.rotate(-yaw*Math.PI/180);
 const limit=Math.min(2.7*r,3000);
 const spacing=clamp(r/5,16,86);
 let g=ctx.createRadialGradient(0,0,0,0,0,limit);
 g.addColorStop(0,'rgba(173,192,209,.27)');g.addColorStop(.52,'rgba(154,181,204,.13)');g.addColorStop(1,'rgba(154,181,204,0)');
 // A drafting grid projected on the same plane as the soles.
 ctx.beginPath();let n=Math.floor(limit/spacing);
 for(let i=-n;i<=n;i++){
   const q=i*spacing;
   ctx.moveTo(q,-limit);ctx.lineTo(q,limit);ctx.moveTo(-limit,q);ctx.lineTo(limit,q);
 }
 ctx.strokeStyle=g;ctx.lineWidth=1.14;ctx.stroke();
 ctx.restore();
}
function ring(ctx,x,y,r,height,yaw){
 const point=(angle,f)=>[x+Math.cos(angle)*r*f,y+Math.sin(angle)*height*f];
 const arc=(f,col,w,start=0,end=2*Math.PI)=>{
    ctx.beginPath();ctx.ellipse(x,y,r*f,height*f,0,start,end);
    ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke()
 };
 arc(1,'rgba(167,187,209,.48)',1);
 arc(.953,'rgba(180,199,220,.23)',.75);
 arc(1.05,'rgba(144,169,197,.24)',.75);
 for(let i=0;i<120;i++){
   let a=(3*i-yaw)*Math.PI/180,big=i%10===0;
   stroke(ctx,...point(a,1.006),...point(a,big?1.045:1.022),big?'rgba(194,211,225,.48)':'rgba(154,175,195,.32)',big?1.2:.8)
 }
 for(let i=0;i<4;i++){
   const a=i*Math.PI*.5-yaw*Math.PI/180;
   arc(1.052,i===1?'rgba(255,137,63,.87)':'rgba(198,214,228,.61)',1.7,a-.048,a+.048);
 }
}
export function drawStudio(el,cam,w,h,s){
 const ctx=el.getContext('2d'),scale=Math.min(2,window.devicePixelRatio||1);
 const W=Math.round(w*scale),H=Math.round(h*scale);
 if(el.width!==W||el.height!==H){el.width=W;el.height=H}
 ctx.setTransform(scale,0,0,scale,0,0);ctx.clearRect(0,0,w,h);
 const floor=hasFloor(s),ss=cam.scale;
 if(floor&&cam.pitch>-14&&ss*90<Math.max(w,h)*1.8){
    const base=-(s.motions.combine||0)*.12;
    const [x,y]=projectPoint(cam,V(0,base,1),w,h);
    const r=ss*69.2,ht=r*clamp(.184+Math.sin(cam.pitch*Math.PI/180)*.74,.122,1);
    if(s.grid){
      mat(ctx,x,y,r,ht,cam.yaw,w,h);
      ring(ctx,x,y,r,ht,cam.yaw)
    }
    shade(ctx,x,y,r*.91,ht*.8,.43);
    for(let sign of [-1,1]){
      const leg=(sign>0?'left':'right');
      if(s.motions[leg+'Knee']>5)continue;
      if(!s.study&&!groupMap[leg+'-foot'].parts.some(shown))continue;
      const [u,v]=projectPoint(cam,V(sign*28,base,6),w,h);
      shade(ctx,u,v,ss*21,ss*clamp(4.8+cam.pitch*.16,4,20),.77)
    }
 }else if(s.grid){
    const grid=clamp(6*ss,22,54);
    const x=w/2+cam.x,y=h/2+cam.y;
    const g=ctx.createRadialGradient(x,y,10,x,y,Math.max(w*.65,h*.62));
    g.addColorStop(0,'rgba(177,193,207,.132)');g.addColorStop(.83,'rgba(163,186,209,.045)');g.addColorStop(1,'rgba(132,159,189,0)');
    for(let i=x%grid;i<w;i+=grid)stroke(ctx,i,0,i,h,g,i===x?.97:.8);
    for(let i=y%grid;i<h;i+=grid)stroke(ctx,0,i,w,i,g,i===y?.97:.8);
    for(let i=-6;i<=6;i++)for(let j=-6;j<=6;j++){
      const u=x+i*grid*4,v=y+j*grid*4;
      stroke(ctx,u-3,v,u+3,v,'rgba(167,184,202,.135)');
      stroke(ctx,u,v-3,u,v+3,'rgba(167,184,202,.135)')
    }
 }
 if(s.measure&&floor)drawRuler(ctx,cam,w,h);
}
function drawRuler(ctx,cam,w,h){
 const x=Math.max(60,w/2+cam.x-Math.min(w*.365,cam.scale*72));
 const y=mm=>projectPoint(cam,V(0,mm,0),w,h)[1];
 const tag=w>620;
 ctx.save();ctx.lineWidth=1;
 stroke(ctx,x,y(0),x,y(180),'rgba(231,238,244,.42)');
 for(let k=0;k<=180;k+=5){
    let b=y(k);
    stroke(ctx,x-3,b,x+(k%20===0?7:1),b,'rgba(237,241,245,.37)')
 }
 ctx.font='12px "Plex", monospace';ctx.textAlign='right';ctx.textBaseline='middle';
 const rows=tag?[[180,'头顶'],[151,'肩轴'],[104,'髋轴'],[70,'膝轴'],[17,'踝轴'],[0,'足底']]:[[180,''],[104,''],[70,''],[0,'']];
 let prev=-100;
 for(let [mm,name] of rows){
    let b=y(mm);
    if(b-prev<17)continue;
    prev=b;const top=mm===180;
    ctx.fillStyle=top?'#ff954c':'#c3cfdd';
    ctx.fillText((name?name+'  ':'')+mm+(top?' mm':''),x-8,b);
    ctx.setLineDash([3,4]);stroke(ctx,x,b,w/2+cam.x,b,top?'rgba(255,148,72,.65)':'rgba(196,213,227,.38)');ctx.setLineDash([])
 }
 ctx.restore()
}
export function triad(cam){
 let matrix=orientation(cam.yaw,cam.pitch);
 let pts=[[1,0,0],[0,1,0],[0,0,1]].flatMap((v,i)=>[1,-1].map(sign=>{
    let vec=V(...v).multiplyScalar(sign).applyMatrix4(matrix);
    // Slightly enlarge foreshortened axes for easier reading.
    const len=Math.hypot(vec.x,vec.y);
    let size=len<.001?0:Math.max(30,17/len);
    return {x:45+vec.x*size,y:45-vec.y*size,z:vec.z,i,sign};
 })).sort((a,b)=>a.z-b.z);
 let str='';
 for(let {x,y,z,i,sign} of pts){
   const c=['#fb806c','#7fd7a0','#7cb4ff'][i];
   str+=`<line x1="45" y1="45" x2="${x}" y2="${y}" stroke="${c}" stroke-width="${sign>0?1.75:1.12}" opacity="${sign>0?.92:.55}"/>`;
 }
 str+='<circle cx="45" cy="45" r="3" fill="#ced7df"/>';
 for(let {x,y,z,i,sign} of pts){
    let c=['#fc826c','#7ad19b','#79b2ff'][i];
    let camera=[['right','left'],['bottom','top'],['rear','front']][i][Number(sign===1)];
    let color=sign>0?c:'#252e39';
    str+=`<g data-action="angle:${camera}" class="axis-item"><circle cx="${x}" cy="${y}" r="${sign===1?8.2:4}" fill="${color}" stroke="${c}" stroke-width="1.1"/>${sign>0?`<text x="${x}" y="${y+4}" text-anchor="middle" font-size="12" font-weight="700" fill="#18212b">${'XYZ'[i]}</text>`:''}</g>`
 }
 return `<svg viewBox="0 0 90 90" fill="none" aria-hidden="true">${str}</svg>`;
}
