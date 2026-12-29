// CPU fallback. Same model matrices and pick IDs as the WebGL path.
// Orthographic per-sample z-buffer, interpolated normals and a two-layer transmission pass.
import {cards} from './foil-light.js';
import {response} from './grain.js';
import {ambient,offsets} from './ambient.js';
import {Matrix4,Matrix3} from 'three';
import {softbox,depthMap,softVisibility} from './shadows.js';
import {project} from './view.js';
import {palette,D} from './geometry/tools.js';
const materialTable=Object.keys(palette);
import {theme,passes} from './finish.js';
export {theme,optics,metalNames} from './finish.js';
const tone=v=>v<212?v:212+43*(v-212)/(v-169);
// Three softboxes reflected in the polished mould. A high-order roll-off
// keeps the narrow white strip legible even against a dark background.
const band=t=>1/(1+t*t*t*t);
const saturate=t=>t>1?1:t<0?0:t;
function studio(x,y,z){
 const left=band(9.4*(.857*x+.515*z))*saturate(3*(.857*z-.515*x))*band((y-.085)*1.45);
 const right=band(17.6*(.48*x-.877*z))*saturate(3*(.877*x+.48*z))*band((y+.061)*1.566);
 const roof=band((y-.746)*10.8)*band((x+.29)*1.72)*saturate(z*4);
 return .734*left+.627*right+.483*roof
}
export function raster(scene,cam,w,h,options={}){
  const {wire=false,select=0,hover=0,fast=false,light=0}=options;
  const camera=project(cam,w,h),{scale,dx,dy,matrix}=camera;
  const len=w*h, zbuf=new Float32Array(len).fill(-1e5),pick=new Uint16Array(len);
  const rgba=new Uint8ClampedArray(len*4);
  // Interactive WebGL packs the normal's x,y in two unorm8 channels.
  // The CPU path must round to the same bins and reconstruct z before
  // occlusion. Independent signed-byte truncation is visible on cylinders
  // where the carrier changes a white surface by only one or two levels.
  // Supersampled print renders have a separate three-component buffer.
  const print=options.quality===2;
  const norm=print?new Int8Array(len*3):new Uint8Array(len*2);
  const matrix3=new Matrix3(),mat=new Matrix4();
  scene.updateMatrixWorld(true);
  const styles=Object.fromEntries(materialTable.map(n=>[n,theme(n,options)]));
  const {queues,opaque}=passes(scene,styles,camera,options);
  let cs=Math.cos(light*D),sn=Math.sin(light*D);
  const view=!wire&&!fast&&!options.pickOnly&&options.shadows!==false?
    softbox(opaque,camera,cs,sn,options.quality,options.cull):null;
  let maxSize=0;
  for(const item of queues)for(const obj of item)maxSize=Math.max(maxSize,obj.geometry.attributes.position.count*3);
  const aNor=new Float32Array(maxSize);
  if(view)for(const obj of view.casters)maxSize=Math.max(maxSize,obj.geometry.attributes.position.count*3);
  const aPos=new Float32Array(maxSize);
  let under;
  const inkPixels=select||hover?new Uint8Array(len):null;
  const peel=queues[3].length&&!wire&&!options.pickOnly;
  const exit=peel?new Float32Array(len).fill(-1e5):null;
  const bounce=peel?new Uint8ClampedArray(len):null;
  // Capture nearest back-face distance first, then one more transparent
  // surface behind it. Neither stage is allowed to change the opaque base.
  for(let pass of (peel?[0,1,2,4,5,3]:[0,1,2,3])){
    const leaving=pass===4,rear=pass===5,transparent=pass===3||rear,film=pass===1;
    const items=queues[pass>=4?3:pass];
    if((film||transparent)&&items.length&&!options.pickOnly){
       if(!under)under=rgba.slice();else under.set(rgba)
    }
    for(const obj of items){
      let {color,layer,p,placement}=obj.userData;
      const markID=options.stampIDs?options.stampIDs.get(placement)||0:placement===options.target;
      let {rgb,metal,opacity,glow,spec,rough,absorption,mirror}=styles[color],id=p.idx;
      const grain=wire||fast||scale<10?0:styles[color].grain;
      const [r0,g0,b0]=rgb, selected=layer?0:(select===id?1:hover===id?.56:0);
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
        if(layer>1&&aNor[j+2]<=0&&aNor[j+5]<=0&&aNor[j+8]<=0)continue;
        const x=aPos[j],y=aPos[j+1],z=aPos[j+2],x2=aPos[j+3],y2=aPos[j+4],x3=aPos[j+6],y3=aPos[j+7];
        let x0=Math.max(0,Math.ceil(Math.min(x,x2,x3)-.5)),y0=Math.max(0,Math.ceil(Math.min(y,y2,y3)-.5)),
            x1=Math.min(w-1,Math.floor(Math.max(x,x2,x3)-.5)),y1=Math.min(h-1,Math.floor(Math.max(y,y2,y3)-.5));
        if(x1<x0||y1<y0)continue;
        let x12=x2-x,x13=x3-x,y12=y2-y,y13=y3-y;
        let det=x12*y13-x13*y12;
        if(Math.abs(det)<.0001||leaving&&det<0)continue;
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
            if(leaving){
              if(zz<exit[i])continue;
              let x=aNor[j]*w1+aNor[j+3]*u+aNor[j+6]*v,
                  y=aNor[j+1]*w1+aNor[j+4]*u+aNor[j+7]*v,
                  z=aNor[j+2]*w1+aNor[j+5]*u+aNor[j+8]*v;
              const mag=1/Math.sqrt(x*x+y*y+z*z+.0000001);
              x*=mag;y*=mag;z*=mag;
              const ax=2*x*z,ay=2*y*z,az=2*z*z-1;
              const rim=1-Math.abs(z);
              exit[i]=zz;
              bounce[i]=255*(.328*studio(ax*cs-az*sn,ay,az*cs+ax*sn)+.412*rim*rim);
              continue
            }
            if(zz<zbuf[i]-.00001||rear&&zz>exit[i]-.031)continue;
            if(layer>1&&aNor[j+2]*w1+aNor[j+5]*u+aNor[j+8]*v<=0)continue;
            if(pass===0||transparent)zbuf[i]=zz;
            if(!film){
              pick[i]=id;
              if(inkPixels)inkPixels[i]=layer;
              if(options.mask)options.mask[i]=markID;
            }
            if(options.pickOnly)continue;
            let nx=aNor[j]*w1+aNor[j+3]*u+aNor[j+6]*v,
                ny=aNor[j+1]*w1+aNor[j+4]*u+aNor[j+7]*v,
                nz=aNor[j+2]*w1+aNor[j+5]*u+aNor[j+8]*v;
            let nn=(nz<0?-1:1)/Math.sqrt(nx*nx+ny*ny+nz*nz+.0000001);
            nx*=nn;ny*=nn;nz*=nn;
            if(print){
              norm[i*3]=nx*126;norm[i*3+1]=ny*126;norm[i*3+2]=nz*126
            }else if(!fast&&!wire){
              norm[i*2]=Math.round((nx+1)*127.5);norm[i*2+1]=Math.round((ny+1)*127.5)
            }
            // Rotate the reflected view vector into the studio. A broad warm
            // softbox, a cool vertical strip and a rear kicker give separate
            // readings for satin PS, darker ABS, clear styrene and foils.
            const lx=nx*cs-nz*sn,lz=nz*cs+nx*sn;
            const k=Math.max(0,-.486*lx+.708*ny+.513*lz),
                  f=Math.max(0,.82*lx+.201*ny+.535*lz),
                  back=Math.max(0,.644*lx+.44*ny-.624*lz);
            const fres=(1-nz)*(1-nz);
            // A finite studio, about a quarter metre away. The reflection
            // varies along large planar shells even at a fixed normal.
            const sx=(px+.5-dx)/scale,sy=(dy-py-.5)/scale;
            const ex=sx*cs-zz*sn,ez=sx*sn+zz*cs;
            const reach=.00462;
            let rx=2*nz*lx+sn+ex*reach,ry=2*nz*ny+sy*reach,rz=2*nz*lz-cs+ez*reach;
            const length=1/Math.sqrt(rx*rx+ry*ry+rz*rz+1e-9);
            rx*=length;ry*=length;rz*=length;
            const wide=Math.max(0,1-(-.486*rx+.708*ry+.513*rz));
            const key=1/(1+wide*(5.2/(rough+.08)));
            const bar=1/(1+Math.max(0,1-(.911*rx+.061*ry+.408*rz))*(4.15/(rough+.031))+.56*ry*ry/(rough+.03));
            const edge=1/(1+Math.max(0,1-(-.735*rx+.23*ry-.638*rz))*(5.9/(rough+.035)));
            const strip=bar*bar*bar,soft=key*key;
            // Wide strip lights through a satin plastic finish. The metal
            // option sees the brighter extended panels and a darker flag.
            const sheen=studio(rx,ry,rz);
            const broad=band((ry+.102*rx-.305)*3.42)*saturate(1.6*rz);
            const skirt=band((ry-.13*rx+.619)*6.44)*saturate(2*rz);
            const lightBand=soft*76+strip*61+edge*edge*63+sheen*(34+metal*58)+broad*13+skirt*11;
            let gloss=spec*(lightBand+fres*(20+34*fres)+back*back*14);
            const texture=grain?response(coordinates,j,w1,u,v,scale*nz):0;
            if(grain)gloss+=grain*texture*(.72+gloss/(gloss+38));
            if(film){
              const q=i*4;
              if(!rgba[q+3])continue;
              const reflection=.014+.00176*gloss+.039*fres;
              rgba[q]=under[q]*(1-reflection)+reflection*228;
              rgba[q+1]=under[q+1]*(1-reflection)+reflection*235;
              rgba[q+2]=under[q+2]*(1-reflection)+reflection*244;
              continue;
            }
            const falloff=Math.max(-.041,Math.min(.061,(-.4*ex+.66*sy+.51*ez)*.00124));
            const diffuse=.582+ny*.072+.424*k+.14*f+.196*back+glow+.072*Math.max(-ny,0)+falloff;
            const flag=band((ry+.168+.113*rx)*5.12)*saturate(rz*1.71);
            let base=diffuse*(1+metal*(.23*ry+.252*rz-.164-.281*flag+.18*broad+.14*skirt));
            const cool=1-k,warm=Math.max(0,-ny);
            let tint=gloss*(1-.27*metal);
            if(mirror&&!wire){
              const gold=mirror===3,card=cards(rx,ry,rz,texture);
              const reflected=(.58*sheen+card+.31*strip+.24*soft)*(1+.091*texture);
              base=(gold?.234:.53)+.155*diffuse+.0024*gloss+(gold?1.63:.433)*reflected;
              tint=(gold?.23:.159)*gloss+(gold?137:12)*reflected*reflected;
            }
            let rr=tone((base-.019*cool+.035*warm)*r0+tint*(.952+.077*soft)+glow*18),
                gg=tone((base-.004*cool+.011*warm)*g0+tint*.985),
                bb=tone((base+.039*cool-.027*warm)*b0+tint*(1.072-.139*soft));
            if(wire){
              const edge=u<=l1||v<=l2||w1<=l3;
              rr=edge?155+64*diffuse:19+rr*.12;gg=edge?181+42*diffuse:26+gg*.15;bb=edge?218+28*diffuse:34+bb*.18;
            }
            let transmission=1;
            if(transparent&&!wire){
              const d=rear||exit[i]<-1e4?0:Math.max(0,Math.min(12,zz-exit[i]));
              const reflection=studio(rx,ry,rz)+.155*soft+.069*strip+.075*edge*edge;
              const ret=rear||d<.026?0:bounce[i]/255;
              const shine=saturate((reflection+ret)*(1-.37*fres)+.24*fres);
              const lining=rear?.067:0;
              transmission=1-(1-opacity)*Math.exp(-absorption*d)*(1-.696*fres)*(1-.873*shine)*(1-lining);
              const specular=saturate(shine*.905/Math.max(.12,transmission));
              rr=(rr*.763+r0*.237)*(1-specular)+specular*247;
              gg=(gg*.763+g0*.237)*(1-specular)+specular*251;
              bb=(bb*.763+b0*.237)*(1-specular)+specular*255;
            }
            if(selected){
              const wt=selected*(.26+.47*fres);
              rr=rr*(1-wt)+wt*299;gg=gg*(1-wt)+wt*151;bb=bb*(1-wt)+wt*47;
            }
            let q=i*4,al=255;
            if(transparent&&!wire){
              const prior=under[q+3]*(1-transmission)/255;
              const coverage=transmission+prior;
              al=255*coverage;
              rr=(rr*transmission+under[q]*prior)/coverage;
              gg=(gg*transmission+under[q+1]*prior)/coverage;
              bb=(bb*transmission+under[q+2]*prior)/coverage
            }
            rgba[q]=rr;rgba[q+1]=gg;rgba[q+2]=bb;rgba[q+3]=al;
          }
        }
      }
    }
  }
  if(!wire&&!fast&&!options.pickOnly){
    const shade=view?softVisibility(view,depthMap(view,aPos)):null;
    occlude(rgba,pick,norm,zbuf,w,h,scale,options,inkPixels,shade,dx,dy);
  }
  return {data:rgba,pick,depth:zbuf,width:w,height:h};
}
function occlude(out,ids,norm,depth,w,h,scale,{select=0,hover=0,quality=1},inkPixels,shade,dx,dy){
  const steps=quality===2?6:4,dirs=quality===2?12:8;
  const contactBias=Math.max(.04,scale*.015);
  const rad=Math.max(4,Math.min(scale*6,Math.max(w,h)*.063));
  const directions=offsets(w,ambient(rad,dirs,steps));
  const occlusion=new Uint8ClampedArray(w*h*3);
  const stride=quality===2?3:2,denominator=stride===2?127.5:126,bias=stride===2?1:0;
  for(let i=0;i<w*h;i++){
    if(!ids[i])continue;
    const x=i%w,y=Math.floor(i/w),p=i*3,q=i*stride,z=depth[i];
    const nx=norm[q]/denominator-bias,ny=bias-norm[q+1]/denominator;
    const nz=stride===2?Math.sqrt(Math.max(0,1-nx*nx-ny*ny)):norm[q+2]/126;
    const off=directions[x%3+(y%3)*3];
    let ao=0,outline=0;
    for(let d=0;d<dirs;d++){
      let occ=0;
      for(let j=d*steps;j<(d+1)*steps;j++){
        const v=off[j];if(x+v[0]<0||x+v[0]>=w||y+v[1]<0||y+v[1]>=h)continue;
        let dest=i+v[2],dz=(depth[dest]-z)*scale;
        if(j===d*steps&&ids[dest]!==ids[i]&&(!ids[dest]||dz<-.2))outline++;
        if(!ids[dest]||Math.abs(dz)>rad*2.75)continue;
        let contribution=(nx*v[0]+ny*v[1]+nz*dz-contactBias)/Math.sqrt(v[3]+dz*dz)-.07;
        occ=Math.max(occ,contribution*v[4]*Math.max(0,1-Math.abs(dz)/rad*.39))
      }
      ao+=occ;
    }
    occlusion[p]=ao*255/dirs;
    occlusion[p+1]=shade?255*shade((x+.5-dx)/scale,(dy-y-.5)/scale,z,nx,-ny,nz):0;
    occlusion[p+2]=outline
  }
  // Reject neighbours on another depth plane, around folds or silhouettes.
  // Averages apply only to visibility, never the printed colour or locator.
  for(let i=0;i<w*h;i++){
    if(!ids[i])continue;
    const idx=i*4,p=i*3,outline=occlusion[p+2];
    if(!inkPixels?.[i]&&(ids[i]===select||ids[i]===hover)&&outline>1){
       out[idx]=255;out[idx+1]=160;out[idx+2]=58;continue
    }
    const x=i%w,y=Math.floor(i/w),q=i*stride,z=depth[i];
    const nx=norm[q]/denominator-bias,ny=bias-norm[q+1]/denominator;
    const nz=stride===2?Math.sqrt(Math.max(0,1-nx*nx-ny*ny)):norm[q+2]/126;
    let ao=occlusion[p],shadow=occlusion[p+1],weight=1;
    for(let v=-1;v<=1;v++){
      if(y+v<0||y+v>=h)continue;
      for(let u=-1;u<=1;u++){
        if(!(u||v)||x+u<0||x+u>=w)continue;
        const j=i+u+v*w;if(!ids[j])continue;
        const k=j*3,dz=(depth[j]-z)*scale;
        const a=nx-(norm[j*stride]/denominator-bias),b=ny+(norm[j*stride+1]/denominator-bias);
        const delta=nx*u+ny*v+nz*dz;
        const gain=1/(1+7*(a*a+b*b)+2.57*delta*delta+.003*dz*dz);
        ao+=gain*occlusion[k];shadow+=gain*occlusion[k+1];weight+=gain
      }
    }
    const f=1/(255*weight),dim=shadow*f;
    const k=Math.max(.39,1-ao*f*1.23-.075*Math.min(1,outline*.27));
    out[idx]*=k*(1-.286*dim);
    out[idx+1]*=k*(1-.273*dim);
    out[idx+2]*=(k+.06*(1-k))*(1-.231*dim)
  }
}
