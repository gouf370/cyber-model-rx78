// Geometry, camera and numerical part IDs are shared with the CPU rasterizer.
// Normalised colour and 24-bit depth keep the viewer usable without float
// render extensions, even in the two-surface transparent-plastic pass.
import {Matrix4,Matrix3} from 'three';
import {palette} from './geometry/tools.js';
import {project} from './view.js';
import {softbox,disk,taps} from './shadows.js';
import {cardsGL} from './foil-light.js';
import {grainGL} from './grain.js';
import {ambient} from './ambient.js';
import {theme,passes} from './finish.js';
const vert=`#version 300 es
precision highp float;
layout(location=0) in vec3 aPosition;
layout(location=1) in vec3 aNormal;
uniform mat4 uMatrix;
uniform mat3 uNormal;
uniform vec4 uFrame;
uniform float uOverlay;
out vec3 normal;
out vec3 bary;
out vec3 position;
out vec3 rest;
void main(){
  vec3 pos=(uMatrix*vec4(aPosition,1.)).xyz;
  position=pos;
  rest=aPosition;
  gl_Position=vec4(pos.xy*uFrame.xy+uFrame.zw,-(pos.z+uOverlay)/700.,1.);
  normal=uNormal*aNormal;
  int p=gl_VertexID%3;
  bary=p==0?vec3(1.,0.,0.):p==1?vec3(0.,1.,0.):vec3(0.,0.,1.);
}`;
const optical=`
float band(float t){return 1./(1.+t*t*t*t);}
float studio(vec3 r){
 float left=band(9.4*(.857*r.x+.515*r.z))*clamp(3.*(.857*r.z-.515*r.x),0.,1.)*band((r.y-.085)*1.45);
 float right=band(17.6*(.48*r.x-.877*r.z))*clamp(3.*(.877*r.x+.48*r.z),0.,1.)*band((r.y+.061)*1.566);
 float roof=band((r.y-.746)*10.8)*band((r.x+.29)*1.72)*clamp(r.z*4.,0.,1.);
 return .734*left+.627*right+.483*roof;
}
`;
// The auxiliary depth texture records the first exit along the ray. Its
// colour stores the internal reflection of the rear facets, independently
// of primitive order. Neither texture needs a floating point render target.
const exitFrag=`#version 300 es
precision highp float;
uniform mat3 uLight;
in vec3 normal;
out vec4 reflection;
${optical}
void main(){
  if(gl_FrontFacing)discard;
  vec3 n=normalize(normal+vec3(0.,0.,.0000001));
  vec3 r=(2.*n*n.z-vec3(0.,0.,1.))*uLight;
  float rim=1.-abs(n.z);
  reflection=vec4(.328*studio(r)+.412*rim*rim,0.,0.,1.);
}`;
const frag=`#version 300 es
precision highp float;
precision highp int;
uniform vec4 uPaint;
uniform float uOverlay;
uniform vec4 uFinish;
uniform vec4 uSurface;
${grainGL}
uniform mat3 uLight;
uniform vec2 uId;
uniform highp sampler2D uUnder;
uniform highp sampler2D uExit;
uniform highp sampler2D uBounce;
uniform float uDensity;
${optical}
${cardsGL}
uniform bool uWire;
in vec3 normal;
in vec3 bary;
in vec3 position;
in vec3 rest;
layout(location=0) out vec4 colour;
layout(location=1) out vec4 info;
void main(){
  vec3 n=normalize(normal+vec3(0.,0.,0.0000001));
  if(uOverlay>0.&&n.z<=0.)discard;
  if(n.z<0.)n=-n;
  vec3 local=n*uLight;
  float k=max(0.,dot(local,vec3(-.486,.708,.513)));
  float f=max(0.,dot(local,vec3(.82,.201,.535)));
  float back=max(0.,dot(local,vec3(.644,.44,-.624)));
  float fres=(1.-n.z)*(1.-n.z);
  float glow=uFinish.y;
  float metal=uFinish.x;
  float spec=uSurface.x,rough=uSurface.y;
  vec3 p=position*uLight;
  vec3 r=normalize((2.*n*n.z-vec3(0.,0.,1.))*uLight+.00462*p);
  float wide=max(0.,1.-dot(r,vec3(-.486,.708,.513)));
  float key=1./(1.+wide*(5.2/(rough+.08)));
  float bar=1./(1.+max(0.,1.-dot(r,vec3(.911,.061,.408)))*(4.15/(rough+.031))+.56*r.y*r.y/(rough+.03));
  float edge=1./(1.+max(0.,1.-dot(r,vec3(-.735,.23,-.638)))*(5.9/(rough+.035)));
  float strip=bar*bar*bar,soft=key*key;
  float sheen=studio(r);
  float broad=band((r.y+.102*r.x-.305)*3.42)*clamp(1.6*r.z,0.,1.);
  float skirt=band((r.y-.13*r.x+.619)*6.44)*clamp(2.*r.z,0.,1.);
  float lightBand=soft*76.+strip*61.+edge*edge*63.+sheen*(34.+metal*58.)+broad*13.+skirt*11.;
  float gloss=spec*(lightBand+fres*(20.+34.*fres)+back*back*14.);
  float fleck=uSurface.z>0.?response(rest,uSurface.w*n.z):0.;
  if(uSurface.z>0.)gloss+=uSurface.z*fleck*(.72+gloss/(gloss+38.));
  info=vec4(n.xy*.5+.5,uId);
  if(uFinish.w==1.){
    vec4 prev=texelFetch(uUnder,ivec2(gl_FragCoord.xy),0);
    if(prev.a<=0.)discard;
    colour=vec4(mix(prev.rgb,vec3(228.,235.,244.)/255.,.014+.00176*gloss+.039*fres),prev.a);
    return;
  }
  float falloff=clamp(dot(p,vec3(-.4,.66,.51))*.00124,-.041,.061);
  float diff=.582+n.y*.072+.424*k+.14*f+.196*back+glow+.072*max(-n.y,0.)+falloff;
  float flag=band((r.y+.168+.113*r.x)*5.12)*clamp(r.z*1.71,0.,1.);
  float base=diff*(1.+metal*(.23*r.y+.252*r.z-.164-.281*flag+.18*broad+.14*skirt));
  float cool=1.-k,warm=max(0.,-n.y);
  float tint=gloss*(1.-.27*metal);
  if(uFinish.w>=3.&&!uWire){
    bool gold=uFinish.w==3.;
    float card=cards(r,fleck);
    float reflected=(.58*sheen+card+.31*strip+.24*soft)*(1.+.091*fleck);
    base=(gold?.234:.53)+.155*diff+.0024*gloss+(gold?1.63:.433)*reflected;
    tint=(gold?.23:.159)*gloss+(gold?137.:12.)*reflected*reflected;
  }
  vec3 rgb=(vec3(base)+vec3(-.019,-.004,.039)*cool+vec3(.035,.011,-.027)*warm)*uPaint.rgb+
           tint*vec3(.952+.077*soft,.985,1.072-.139*soft)+vec3(glow*18.,0.,0.);
  vec3 excess=max(rgb-212.,vec3(0.));
  rgb=min(rgb,vec3(212.))+43.*excess/(excess+43.);
  if(uWire){
    vec3 edge=smoothstep(vec3(0.),fwidth(bary)*.92,bary);
    float wire=1.-min(edge.x,min(edge.y,edge.z));
    rgb=mix(vec3(19.,26.,34.)+rgb*vec3(.12,.15,.18),vec3(155.,181.,218.)+diff*vec3(64.,42.,28.),wire);
  }
  float alpha=1.;
  float transmission=1.;
  if(uPaint.a<1.&&!uWire){
    ivec2 pixel=ivec2(gl_FragCoord.xy);
    bool rear=uFinish.w==2.;
    float leaving=texelFetch(uExit,pixel,0).r;
    float delta=(leaving-gl_FragCoord.z)*1400.;
    if(rear&&delta>-.031)discard;
    float d=rear||leaving==1.?0.:clamp(delta,0.,12.);
    float reflection=studio(r)+.155*soft+.069*strip+.075*edge*edge;
    float ret=rear||d<.026?0.:texelFetch(uBounce,pixel,0).r;
    float shine=clamp((reflection+ret)*(1.-.37*fres)+.24*fres,0.,1.);
    float lining=rear?.067:0.;
    transmission=1.-(1.-uPaint.a)*exp(-uDensity*d)*(1.-.696*fres)*(1.-.873*shine)*(1.-lining);
    float specular=clamp(shine*.905/max(.12,transmission),0.,1.);
    rgb=mix(rgb*.763+uPaint.rgb*.237,vec3(247.,251.,255.),specular);
  }
  rgb=mix(rgb,vec3(299.,151.,47.),uFinish.z*(.26+.47*fres))/255.;
  if(transmission<1.){
    vec4 prev=texelFetch(uUnder,ivec2(gl_FragCoord.xy),0);
    float prior=prev.a*(1.-transmission);
    alpha=transmission+prior;
    rgb=(rgb*transmission+prev.rgb*prior)/alpha;
  }
  colour=vec4(rgb,alpha);
}`;
const full=`#version 300 es
void main(){
  vec2 a=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
  gl_Position=vec4(a,0.,1.);
}`;
const shadowVertex=`#version 300 es
precision highp float;
layout(location=0) in vec3 aPosition;
uniform mat4 uMatrix;
uniform vec4 uFrame;
void main(){
  vec3 q=(uMatrix*vec4(aPosition,1.)).xyz;
  gl_Position=vec4(q.xy*uFrame.xy+uFrame.zw,-q.z/700.,1.);
}`;
const shadowFragment=`#version 300 es
precision highp float;
void main(){}`;
const resolve=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform sampler2D uColour;
uniform sampler2D uInfo;
uniform sampler2D uDepth;
uniform float uScale;
uniform float uRadius;
uniform vec3 uRays[72];
uniform vec3 uRadii[9];
uniform vec3 uFirst[8];
uniform highp sampler2D uObstacles;
uniform mat3 uSun;
uniform vec4 uMap;
uniform vec2 uCentre;
uniform vec3 uDisk[${taps}];
float shadow(vec3 point,vec3 normal){
  vec3 n=uSun*normal;
  if(n.z<.044||uMap.z<=0.)return 0.;
  vec3 q=uSun*point;
  vec2 uv=q.xy*uMap.z+uMap.xy;
  int size=textureSize(uObstacles,0).x;
  float total=0.;
  float bias=.147+.015*uMap.z;
  for(int i=0;i<${taps};i++){
    vec3 tap=uDisk[i];
    ivec2 p=ivec2(floor(uv+tap.xy*uMap.w));
    if(min(p.x,p.y)<0||max(p.x,p.y)>=size)continue;
    float d=(.5-texelFetch(uObstacles,p,0).r)*1400.;
    float gap=(d-q.z)*uMap.z*n.z+dot(vec2(p)+vec2(.5)-uv,n.xy)-bias;
    total+=tap.z*clamp(gap*2.16,0.,1.);
  }
  return total*n.z;
}
out vec4 result;
int indexOf(vec2 ba){return int(ba.x*255.+.5)+(int(ba.y*255.+.5)&127)*256;}
void main(){
  ivec2 coords=ivec2(gl_FragCoord.xy);
  vec4 base=texelFetch(uColour,coords,0);
  if(base.a<=0.){result=vec4(0.);return;}
  vec4 b=texelFetch(uInfo,coords,0);
  int id=indexOf(b.ba);
  float z=texelFetch(uDepth,coords,0).r;
  vec2 xy=b.xy*2.-1.;
  vec3 normal=vec3(xy,sqrt(max(0.,1.-dot(xy,xy))));
  // Suppress contact shadows below the physical film and z-buffer offsets.
  float contactBias=max(.04,uScale*.015);
  float total=0.,outline=0.;
  ivec2 size=textureSize(uColour,0);
  int phase=coords.x%3+((size.y-1-coords.y)%3)*3;
  for(int i=0;i<8;i++){
    vec3 direction=uRays[phase*8+i];
    vec3 radii=uRadii[int(direction.z)];
    float occ=0.;
    for(int j=0;j<4;j++){
      float len=j==0?1.:radii[max(j-1,0)];
      vec2 off=j==0?uFirst[i].xy:floor(direction.xy*len+.5);
      off.y=-off.y;
      ivec2 pixel=coords+ivec2(off);
      if(min(pixel.x,pixel.y)<0||pixel.x>=size.x||pixel.y>=size.y)continue;
      float d=texelFetch(uDepth,pixel,0).r;
      float dz=(z-d)*1400.*uScale;
      if(j==0&&dz<-.2&&id!=indexOf(texelFetch(uInfo,pixel,0).ba))outline+=1.;
      if(d==1.||abs(dz)>uRadius*2.75)continue;
      vec3 v=vec3(off,dz);
      float q=(dot(v,normal)-contactBias)/length(v)-.07;
      occ=max(occ,q*(1.-len/uRadius*.45)*max(0.,1.-abs(dz)/uRadius*.39));
    }
    total+=occ;
  }
  vec3 point=vec3((gl_FragCoord.xy-uCentre)/uScale,(.5-z)*1400.);
  result=vec4(total/8.,shadow(point,normal),outline/8.,1.);
}`;
// The rear reflection target is idle after drawing the clear parts.
// Resolve only visibility into it. A separate bilateral gather reacquires
// unfiltered colour and selection from the original surfaces.
const compose=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform sampler2D uColour;
uniform sampler2D uInfo;
uniform sampler2D uDepth;
uniform sampler2D uShading;
uniform float uScale;
uniform int uSelect;
uniform int uHover;
uniform int uQuality;
out vec4 result;
int indexOf(vec2 ba){return int(ba.x*255.+.5)+(int(ba.y*255.+.5)&127)*256;}
void main(){
  ivec2 coords=ivec2(gl_FragCoord.xy);
  vec4 base=texelFetch(uColour,coords,0);
  if(base.a<=0.){result=vec4(0.);return;}
  if(uQuality>0){
    vec4 b=texelFetch(uInfo,coords,0);
    int id=indexOf(b.ba);
    vec3 here=texelFetch(uShading,coords,0).rgb;
    float outline=floor(here.b*8.+.5);
    if(b.a<.5&&(id==uSelect||id==uHover)&&outline>1.)base.rgb=vec3(1.,.627,.227);
    else{
      float z=texelFetch(uDepth,coords,0).r;
      vec2 n=b.xy*2.-1.;
      float nz=sqrt(max(0.,1.-dot(n,n)));
      ivec2 size=textureSize(uColour,0);
      vec2 sum=here.rg;
      float weight=1.;
      for(int v=-1;v<=1;v++)for(int u=-1;u<=1;u++){
        if(u==0&&v==0)continue;
        ivec2 other=coords+ivec2(u,v);
        if(min(other.x,other.y)<0||other.x>=size.x||other.y>=size.y)continue;
        vec4 nearby=texelFetch(uShading,other,0);
        if(nearby.a<.5)continue;
        float dz=(z-texelFetch(uDepth,other,0).r)*1400.*uScale;
        vec2 dn=(b.xy-texelFetch(uInfo,other,0).xy)*2.;
        float delta=dot(vec2(u,v),n)+nz*dz;
        float gain=1./(1.+7.*dot(dn,dn)+2.57*delta*delta+.003*dz*dz);
        weight+=gain;sum+=nearby.rg*gain;
      }
      sum/=weight;
      float ao=max(.39,1.-sum.r*1.23-.075*min(1.,outline*.27));
      base.rgb*=vec3(ao,ao,ao+.06*(1.-ao))*(1.-vec3(.286,.273,.231)*sum.g);
    }
  }
  result=vec4(base.rgb*base.a,base.a);
}`;

function compile(gl,vs,fs){
 const program=gl.createProgram();
 for(let [t,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
   const shader=gl.createShader(t);
   gl.shaderSource(shader,src);gl.compileShader(shader);
   if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
   gl.attachShader(program,shader);gl.deleteShader(shader);
 }
 gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 const locations={};
 for(let i=0;i<gl.getProgramParameter(program,gl.ACTIVE_UNIFORMS);i++){
   let name=gl.getActiveUniform(program,i).name;
   locations[name.split('[')[0]]=gl.getUniformLocation(program,name);
 }
 return {program,...locations}
}
export function webgl(canvas){
 const gl=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:false,powerPreference:'default'});
 if(!gl)return null;
 const draw=compile(gl,vert,frag),peel=compile(gl,vert,exitFrag),post=compile(gl,full,resolve);
 const sunlight=compile(gl,shadowVertex,shadowFragment),finish=compile(gl,full,compose);
 const lightTarget=gl.createFramebuffer(),obstacles=gl.createTexture();
 const target=gl.createFramebuffer(),rearTarget=gl.createFramebuffer();
 const textures=Array.from({length:6},()=>gl.createTexture());
 const [colour,info,depth,under,exit,bounce]=textures;
 const caches=new WeakMap(),matrix=new Matrix4(),normal=new Matrix3(),result=new Uint8Array(4);
 let sizeX=0,sizeY=0,lightSize=0;
 gl.bindFramebuffer(gl.FRAMEBUFFER,target);
 function resize(w,h){
   if(w===sizeX&&h===sizeY)return;
   sizeX=canvas.width=w;sizeY=canvas.height=h;
   gl.viewport(0,0,w,h);
   gl.activeTexture(gl.TEXTURE0);
   for(let tex of textures){
     gl.bindTexture(gl.TEXTURE_2D,tex);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
     if(tex===depth||tex===exit)gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,w,h,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
     else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
   }
   gl.bindFramebuffer(gl.FRAMEBUFFER,rearTarget);
   gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,bounce,0);
   gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,exit,0);
   gl.drawBuffers([gl.COLOR_ATTACHMENT0]);
   if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('WebGL transmission buffer');
   gl.bindFramebuffer(gl.FRAMEBUFFER,target);
   for(const [k,tex] of [[gl.COLOR_ATTACHMENT0,colour],[gl.COLOR_ATTACHMENT1,info],[gl.DEPTH_ATTACHMENT,depth]])
      gl.framebufferTexture2D(gl.FRAMEBUFFER,k,gl.TEXTURE_2D,tex,0);
   gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1]);
   if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('WebGL buffer');
 }
 function buffer(scene){
   if(caches.has(scene))return caches.get(scene);
   let count=0,location=new WeakMap(),vao=gl.createVertexArray();
   scene.traverse(m=>{if(m.isMesh){
     const n=m.geometry.attributes.position.count;
     location.set(m,[count,n]);count+=n
   }});
   gl.bindVertexArray(vao);
   for(let [i,key] of ['position','normal'].entries()){
     const data=new Float32Array(count*3);
     scene.traverse(m=>{if(m.isMesh)data.set(m.geometry.attributes[key].array,location.get(m)[0]*3)});
     const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
     gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,0,0)
   }
   gl.bindVertexArray(null);
   const asset={vao,location};caches.set(scene,asset);return asset;
 }
 const mats=Object.keys(palette),m4=new Float32Array(16),m3=new Float32Array(9);
 function drawObstacles(view,location){
   const {matrix:lightSpace,ox,oy,size,density,casters}=view;
   gl.bindFramebuffer(gl.FRAMEBUFFER,lightTarget);
   if(lightSize!==size){
     gl.activeTexture(gl.TEXTURE0+6);
     gl.bindTexture(gl.TEXTURE_2D,obstacles);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
     gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
     gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,size,size,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
     gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,obstacles,0);
     gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
     if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('WebGL light depth');
     lightSize=size
   }
   gl.viewport(0,0,size,size);gl.clear(gl.DEPTH_BUFFER_BIT);
   gl.useProgram(sunlight.program);
   gl.uniform4f(sunlight.uFrame,2*density/size,2*density/size,2*ox/size-1,2*oy/size-1);
   for(const m of casters){
     matrix.multiplyMatrices(lightSpace,m.matrixWorld);
     gl.uniformMatrix4fv(sunlight.uMatrix,false,matrix.toArray(m4));
     const [off,n]=location.get(m);
     gl.drawArrays(gl.TRIANGLES,off,n)
   }
   gl.bindFramebuffer(gl.FRAMEBUFFER,target);gl.viewport(0,0,sizeX,sizeY)
 }
 function frame(scene,cam,w,h,options){
   const {select=0,hover=0,light=0,wire=false,fast=false}=options;
   const {vao,location}=buffer(scene);
   const camera=project(cam,w,h),scale=cam.scale;
   gl.bindFramebuffer(gl.FRAMEBUFFER,target);
   resize(w,h);
   gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
   gl.bindVertexArray(vao);
   const q=light*Math.PI/180,c=Math.cos(q),s=Math.sin(q);
   const bind=shader=>{
     gl.useProgram(shader.program);
     gl.uniform4f(shader.uFrame,2*scale/w,2*scale/h,2*cam.x/w,-2*cam.y/h);
     gl.uniformMatrix3fv(shader.uLight,false,[c,0,-s,0,1,0,s,0,c]);
   };
   const paint=Object.fromEntries(mats.map(n=>[n,theme(n,options)]));
   scene.updateMatrixWorld(true);
   const {queues,opaque}=passes(scene,paint,camera,options);
   const view=!fast&&!wire&&options.shadows!==false?softbox(opaque,camera,c,s,options.quality,options.cull):null;
   if(view)drawObstacles(view,location);
   const translucent=queues[3].length&&!wire;
   if(translucent){
     gl.bindFramebuffer(gl.FRAMEBUFFER,rearTarget);
     gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
     bind(peel);
     gl.uniform1f(peel.uOverlay,0);
     for(const m of queues[3]){
       matrix.multiplyMatrices(camera.matrix,m.matrixWorld);normal.getNormalMatrix(matrix);
       gl.uniformMatrix4fv(peel.uMatrix,false,matrix.toArray(m4));
       gl.uniformMatrix3fv(peel.uNormal,false,normal.toArray(m3));
       let [off,n]=location.get(m);gl.drawArrays(gl.TRIANGLES,off,n)
     }
     gl.bindFramebuffer(gl.FRAMEBUFFER,target);
   }
   bind(draw);
   gl.uniform1i(draw.uWire,+wire);
   for(const [unit,tex,uniform] of [[4,exit,draw.uExit],[5,bounce,draw.uBounce],[3,under,draw.uUnder]]){
     gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform1i(uniform,unit)
   }
   for(let ix of (translucent?[0,1,2,4,3]:[0,1,2,3])){
     const items=queues[ix===4?3:ix];
     // Test the ink against solid plastic while keeping AO on the plastic
     // surface. The microscopic bias must not cast a shadow in macro views.
     gl.depthMask(ix===0||ix>=3);
     if((ix===1||ix>=3)&&items.length){
       gl.readBuffer(gl.COLOR_ATTACHMENT0);
       gl.copyTexSubImage2D(gl.TEXTURE_2D,0,0,0,0,0,w,h);
     }
     for(let m of items){
       matrix.multiplyMatrices(camera.matrix,m.matrixWorld);normal.getNormalMatrix(matrix);
       const {color,layer,p}=m.userData,id=p.idx,{rgb,opacity,metal,glow,spec,rough}=paint[color];
       gl.uniformMatrix4fv(draw.uMatrix,false,matrix.toArray(m4));
       gl.uniformMatrix3fv(draw.uNormal,false,normal.toArray(m3));
       gl.uniform4f(draw.uPaint,rgb[0],rgb[1],rgb[2],opacity);
       gl.uniform4f(draw.uFinish,metal,glow,layer?0:select===id?1:hover===id?.56:0,ix===1?1:ix===4?2:paint[color].mirror||0);
       if(ix>=3)gl.uniform1f(draw.uDensity,paint[color].absorption||0);
       gl.uniform4f(draw.uSurface,spec,rough,fast||wire||scale<10?0:paint[color].grain||0,scale);
       gl.uniform1f(draw.uOverlay,layer>1?.003:0);
       // Preserve ink from the postprocess selection outline. The high bit
       // is masked out again for every object ID comparison and readback.
       gl.uniform2f(draw.uId,(id&255)/255,((id>>8)+(layer&&ix!==1?128:0))/255);
       let [off,n]=location.get(m);gl.drawArrays(gl.TRIANGLES,off,n);
     }
   }
   gl.bindVertexArray(null);
   gl.disable(gl.DEPTH_TEST);
   const setImage=(uniform,i,tex=textures[i])=>{
     gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform1i(uniform,i)
   };
   const source=shader=>{
     gl.useProgram(shader.program);
     setImage(shader.uColour,0);setImage(shader.uInfo,1);setImage(shader.uDepth,2);
     gl.uniform1f(shader.uScale,scale)
   };
   if(!fast&&!wire){
     gl.bindFramebuffer(gl.FRAMEBUFFER,rearTarget);
     source(post);
     setImage(post.uObstacles,6,view?obstacles:depth);
     gl.uniform2f(post.uCentre,camera.dx,h-camera.dy);
     if(view){
       gl.uniform4f(post.uMap,view.ox,view.oy,view.density,view.radius);
       gl.uniform3fv(post.uDisk,disk);
       gl.uniformMatrix3fv(post.uSun,false,view.rotation.toArray(m3))
     }else gl.uniform4f(post.uMap,0,0,0,0);
     const rad=Math.max(4,Math.min(scale*6,Math.max(w,h)*.063));
     const {rays,radii,first}=ambient(rad);
     gl.uniform3fv(post.uRays,rays);gl.uniform3fv(post.uRadii,radii);
     gl.uniform3fv(post.uFirst,first);gl.uniform1f(post.uRadius,rad);
     gl.drawArrays(gl.TRIANGLES,0,3);
   }
   gl.bindFramebuffer(gl.FRAMEBUFFER,null);
   source(finish);setImage(finish.uShading,5);
   gl.uniform1i(finish.uQuality,+(!fast&&!wire));gl.uniform1i(finish.uSelect,select);gl.uniform1i(finish.uHover,hover);
   gl.drawArrays(gl.TRIANGLES,0,3);
   if(gl.isContextLost())throw Error('WebGL context lost');
 }
 function pick(x,y){
   if(x<0||y<0||x>=sizeX||y>=sizeY)return 0;
   gl.bindFramebuffer(gl.READ_FRAMEBUFFER,target);gl.readBuffer(gl.COLOR_ATTACHMENT1);
   gl.readPixels(x,sizeY-1-y,1,1,gl.RGBA,gl.UNSIGNED_BYTE,result);
   gl.readBuffer(gl.COLOR_ATTACHMENT0);gl.bindFramebuffer(gl.READ_FRAMEBUFFER,null);
   return result[2]+(result[3]&127)*256;
 }
 return {frame,pick,limit:Math.min(8192,gl.getParameter(gl.MAX_TEXTURE_SIZE))}
}
