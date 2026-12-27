// CPU fallback. Same model matrices and pick IDs as the WebGL path.
// Orthographic per-sample z-buffer, interpolated normals and single-surface transparency.
import {Matrix4,Matrix3} from 'three';
import {project} from './view.js';
import {palette,D} from './geometry/tools.js';
const materialTable=Object.keys(palette);
export const optics={
  glass:.43,frost:.53,beam:.78,beamcore:.78,window:.8,clearEye:.86
};
export const metalNames=new Set(['graphite','steel','alloy','iron','gun','nickel','carbon','eye','lens','beam','beamcore']);
const colors=materialTable.map(c=>[palette[c]>>16,(palette[c]>>8)&255,palette[c]&255]);
const indexOf=Object.fromEntries(materialTable.map((n,i)=>[n,i]));
export function theme(c,config){
  let metal=metalNames.has(c), opacity=optics[c]??1;
  let rgb=colors[indexOf[c]];
  if(config.clay)rgb=[211,218,225];
  return {rgb,metal:config.metal?(metal?1:.8):c==='eye'||c==='lens'?.52:metal?.38:0,opacity:config.clay?1:opacity,
          glow:c==='beamcore'?.46:c==='beam'?.33:c==='eye'?.145:c==='lens'?.108:0};
}

export function raster(scene,cam,w,h,options={}){
  const {wire=false,select=0,hover=0,fast=false,light=0}=options;
  const {scale,dx,dy,matrix}=project(cam,w,h);
  const len=w*h, zbuf=new Float32Array(len).fill(-1e5),pick=new Uint16Array(len);
  const rgba=new Uint8ClampedArray(len*4);
  const norm=new Int8Array(len*3), matrix3=new Matrix3(), mat=new Matrix4();
  scene.updateMatrixWorld(true);
  let queues=[[],[],[]],styles=Object.fromEntries(materialTable.map(n=>[n,theme(n,options)]));
  let maxSize=0;
  scene.traverseVisible(obj=>{
    if(!obj.isMesh)return;
    let m=styles[obj.userData.color]; if(!m)return;
    queues[m.opacity<1?2:obj.userData.layer>1?1:0].push(obj);
    maxSize=Math.max(maxSize,obj.geometry.attributes.position.count*3);
  });
  let aPos=new Float32Array(maxSize),aNor=new Float32Array(maxSize);
  let cs=Math.cos(light*D),sn=Math.sin(light*D);
  const xy=(x,y,z)=>[x*cs+z*sn,y,z*cs-x*sn],
        key=xy(-.53,.72,.45),fill=xy(.79,.26,.55),rim=xy(.68,.46,-.57),
        half=xy(-.31,.43,.848),h2=xy(.8,.13,.584);
  let shaded={}, transparent,under;
  // The two ink layers test against the plastic, but do not write relief
  // into the ambient-occlusion buffer. Transparent plastic is drawn last.
  for(let pass=0;pass<3;pass++){
    if(pass===2&&queues[2].length)under=rgba.slice();
    for(const obj of queues[pass]){
      let {color,layer,p,placement}=obj.userData;
      const markID=options.stampIDs?options.stampIDs.get(placement)||0:placement===options.target;
      let {rgb,metal,opacity,glow}=styles[color],id=p.idx;
      const [r0,g0,b0]=rgb, selected=(select===id?1:hover===id?.56:0);
      const coordinates=obj.geometry.attributes.position.array,normals=obj.geometry.attributes.normal.array;
      mat.multiplyMatrices(matrix,obj.matrixWorld);let m=mat.elements,t=matrix3.getNormalMatrix(mat).elements;
      for(let i=0;i<coordinates.length;i+=3){
        let x=coordinates[i],y=coordinates[i+1],z=coordinates[i+2];
        aPos[i]=(x*m[0]+y*m[4]+z*m[8]+m[12])*scale+dx;
        aPos[i+1]=-(x*m[1]+y*m[5]+z*m[9]+m[13])*scale+dy;
        aPos[i+2]=(x*m[2]+y*m[6]+z*m[10]+m[14])+(layer>1?.003:0);
        x=normals[i];y=normals[i+1];z=normals[i+2];
        aNor[i]=x*t[0]+y*t[3]+z*t[6];
        aNor[i+1]=x*t[1]+y*t[4]+z*t[7];
        aNor[i+2]=x*t[2]+y*t[5]+z*t[8];
      }
      for(let j=0;j<coordinates.length;j+=9){
        if(layer>1&&aNor[j+2]<=0)continue;
        const x=aPos[j],y=aPos[j+1],z=aPos[j+2],x2=aPos[j+3],y2=aPos[j+4],x3=aPos[j+6],y3=aPos[j+7];
        let x0=Math.max(0,Math.ceil(Math.min(x,x2,x3)-.5)),y0=Math.max(0,Math.ceil(Math.min(y,y2,y3)-.5)),
            x1=Math.min(w-1,Math.floor(Math.max(x,x2,x3)-.5)),y1=Math.min(h-1,Math.floor(Math.max(y,y2,y3)-.5));
        if(x1<x0||y1<y0)continue;
        let x12=x2-x,x13=x3-x,y12=y2-y,y13=y3-y;
        let det=x12*y13-x13*y12;
        if(Math.abs(det)<.0001)continue;
        const ux=y13/det,uy=-x13/det,vx=-y12/det,vy=x12/det;
        const dz2=aPos[j+5]-z,dz3=aPos[j+8]-z;
        let l1=0,l2=0,l3=0;
        if(wire){l1=Math.sqrt(ux*ux+uy*uy)*.54;l2=Math.sqrt(vx*vx+vy*vy)*.54;l3=Math.sqrt((ux+vx)**2+(uy+vy)**2)*.54}
        for(let py=y0;py<=y1;py++){
          let u=ux*(x0+.5-x)+uy*(py+.5-y),v=vx*(x0+.5-x)+vy*(py+.5-y),i=py*w+x0;
          for(let px=x0;px<=x1;px++,u+=ux,v+=vx,i++){
            let w1=1-u-v;
            if(u<-.000006||v<-.000006||w1<-.000006)continue;
            let zz=z+u*dz2+v*dz3;
            if(zz<zbuf[i]-.00001)continue;
            if(pass!==1)zbuf[i]=zz;
            pick[i]=id;
            if(options.mask)options.mask[i]=markID;
            let nx=aNor[j]*w1+aNor[j+3]*u+aNor[j+6]*v,
                ny=aNor[j+1]*w1+aNor[j+4]*u+aNor[j+7]*v,
                nz=aNor[j+2]*w1+aNor[j+5]*u+aNor[j+8]*v;
            let nn=(nz<0?-1:1)/Math.sqrt(nx*nx+ny*ny+nz*nz+.0000001);
            nx*=nn;ny*=nn;nz*=nn;
            norm[i*3]=nx*126;norm[i*3+1]=ny*126;norm[i*3+2]=nz*126;
            const k=Math.max(0,nx*key[0]+ny*key[1]+nz*key[2]),
                f=Math.max(0,nx*fill[0]+ny*fill[1]+nz*fill[2]),
                back=Math.max(0,nx*rim[0]+ny*rim[1]+nz*rim[2]),
                fres=(1-nz)*(1-nz),
                s=Math.max(0,nx*half[0]+ny*half[1]+nz*half[2]),
                s2=Math.max(0,nx*h2[0]+ny*h2[1]+nz*h2[2]);
            let diffuse=.55+ny*.132+.43*k+.165*f+.28*back+glow;
            let shine=(22+metal*50)*fres+(25+metal*62)*s**26+(9+metal*39)*s2**54+38*back**2;
            if(metal>.52){diffuse*=.82+.18*Math.sin(9*ny+nx*1.5);shine+=Math.max(0,Math.cos(11*ny+nx*2))**7*28}
            let rr=(diffuse-.068*(1-k))*r0+shine*.91+glow*26,
                gg=(diffuse-.012+.012*k)*g0+shine,bb=(diffuse+.065*(1-k))*b0+shine*1.14;
            if(wire){
              const edge=u<=l1||v<=l2||w1<=l3;
              rr=edge?155+64*diffuse:19+rr*.12;gg=edge?181+42*diffuse:26+gg*.15;bb=edge?218+28*diffuse:34+bb*.18;
            }
            if(selected){
              const wt=selected*(.26+.47*fres);
              rr=rr*(1-wt)+wt*299;gg=gg*(1-wt)+wt*151;bb=bb*(1-wt)+wt*47;
            }
            let q=i*4,al=255;
            if(pass===2){
              const mix=Math.min(1,opacity+.38*fres);
              if(under[q+3]){
                rr=rr*mix+under[q]*(1-mix);gg=gg*mix+under[q+1]*(1-mix);bb=bb*mix+under[q+2]*(1-mix);
              }else al=Math.floor(255*mix)
            }
            rgba[q]=rr;rgba[q+1]=gg;rgba[q+2]=bb;rgba[q+3]=al;
          }
        }
      }
    }
  }
  if(!wire&&!fast)occlude(rgba,pick,norm,zbuf,w,h,scale,options);
  return {data:rgba,pick,depth:zbuf,width:w,height:h};
}
function occlude(out,ids,norm,depth,w,h,scale,{select=0,hover=0,quality=1}){
  const steps=quality===2?6:4,dirs=quality===2?12:8,off=[];
  const contactBias=Math.max(.04,scale*.015);
  const rad=Math.max(4,Math.min(scale*6,Math.max(w,h)*.063));
  for(let a=0;a<dirs;a++){
    for(let j=0;j<steps;j++){
      let r=1+(rad-1)*((j+.28)/steps)**1.65;
      let u=Math.round(r*Math.cos(2*Math.PI*a/dirs)),v=Math.round(r*Math.sin(2*Math.PI*a/dirs));
      off.push([u,v,u+v*w,Math.hypot(u,v),1-r/rad*.45])
    }
  }
  for(let i=0;i<w*h;i++){
    if(!ids[i])continue;
    const x=i%w,y=Math.floor(i/w),p=i*3,nx=norm[p]/126,ny=-norm[p+1]/126,nz=norm[p+2]/126,z=depth[i];
    let ao=0,outline=0;
    for(let d=0;d<dirs;d++){
      let occ=0;
      for(let j=d*steps;j<(d+1)*steps;j++){
        let v=off[j];if(x+v[0]<0||x+v[0]>=w||y+v[1]<0||y+v[1]>=h)continue;
        let dest=i+v[2],dz=(depth[dest]-z)*scale;
        if(j===d*steps&&ids[dest]!==ids[i]&&(!ids[dest]||dz<-.2))outline++;
        if(!ids[dest]||Math.abs(dz)>rad*2.75)continue;
        let contribution=(nx*v[0]+ny*v[1]+nz*dz-contactBias)/Math.sqrt(v[3]*v[3]+dz*dz)-.07;
        occ=Math.max(occ,contribution*v[4]*Math.max(0,1-Math.abs(dz)/rad*.39))
      }
      ao+=occ;
    }
    let k=Math.max(.39,1-ao/dirs*1.23-.075*Math.min(1,outline*.27));
    let idx=i*4;
    if((ids[i]===select||ids[i]===hover)&&outline>1){out[idx]=255;out[idx+1]=160;out[idx+2]=58}
    else {out[idx]*=k;out[idx+1]*=k;out[idx+2]*=k+.06*(1-k)}
  }
}
