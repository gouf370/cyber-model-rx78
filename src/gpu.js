// Geometry, camera and numerical part IDs are shared with the CPU rasterizer.
// Two RGBA8 targets + depth keep the viewer usable without float render extensions.
import {Matrix4, Matrix3} from 'three';
import {palette} from './geometry/tools.js';
import {project} from './view.js';
import {theme} from './raster.js';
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
void main(){
  vec3 pos=(uMatrix*vec4(aPosition,1.)).xyz;
  gl_Position=vec4(pos.xy*uFrame.xy+uFrame.zw,-(pos.z+uOverlay)/700.,1.);
  normal=uNormal*aNormal;
  int p=gl_VertexID%3;
  bary=p==0?vec3(1.,0.,0.):p==1?vec3(0.,1.,0.):vec3(0.,0.,1.);
}`;
const frag=`#version 300 es
precision highp float;
precision highp int;
uniform vec4 uPaint;
uniform float uOverlay;
uniform vec3 uFinish;
uniform mat3 uLight;
uniform vec2 uId;
uniform sampler2D uUnder;
uniform bool uWire;
in vec3 normal;
in vec3 bary;
layout(location=0) out vec4 colour;
layout(location=1) out vec4 info;
void main(){
  vec3 n=normalize(normal+vec3(0.,0.,0.0000001));
  if(uOverlay>0.&&n.z<=0.)discard;
  if(n.z<0.)n=-n;
  float k=max(0.,dot(n,uLight*vec3(-.53,.72,.45)));
  float f=max(0.,dot(n,uLight*vec3(.79,.26,.55)));
  float back=max(0.,dot(n,uLight*vec3(.68,.46,-.57)));
  float s=max(0.,dot(n,uLight*vec3(-.31,.43,.848)));
  float s2=max(0.,dot(n,uLight*vec3(.8,.13,.584)));
  float fres=(1.-n.z)*(1.-n.z);
  float glow=uFinish.y;
  float metal=uFinish.x;
  float diff=.55+n.y*.132+.43*k+.165*f+.28*back+glow;
  float shine=(22.+metal*50.)*fres+(25.+metal*62.)*pow(s,26.)+(9.+metal*39.)*pow(s2,54.)+38.*back*back;
  if(metal>.52){
    // A brushed, studio-strip environment reflected in the view-space normal.
    diff*=.82+.18*sin(9.*n.y+n.x*1.5);
    shine+=pow(max(0.,cos(11.*n.y+n.x*2.)),7.)*28.;
  }
  vec3 rgb=(vec3(diff)+vec3(-.068,-.012,.065)*(1.-k))*uPaint.rgb+vec3(.91,1.,1.14)*shine+vec3(glow*26.,0.,0.);
  if(uWire){
    vec3 edge=smoothstep(vec3(0.),fwidth(bary)*.92,bary);
    float wire=1.-min(edge.x,min(edge.y,edge.z));
    rgb=mix(vec3(19.,26.,34.)+rgb*vec3(.12,.15,.18),vec3(155.,181.,218.)+diff*vec3(64.,42.,28.),wire);
  }
  rgb=mix(rgb,vec3(299.,151.,47.),uFinish.z*(.26+.47*fres))/255.;
  float alpha=1.;
  if(uPaint.a<1.){
    vec4 prev=texelFetch(uUnder,ivec2(gl_FragCoord.xy),0);
    float a=min(1.,uPaint.a+.38*fres);
    if(prev.a>0.)rgb=mix(prev.rgb,rgb,a);
    else alpha=a;
  }
  colour=vec4(rgb,alpha);
  info=vec4(n.xy*.5+.5,uId);
}`;
const full=`#version 300 es
void main(){
  vec2 a=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
  gl_Position=vec4(a,0.,1.);
}`;
const resolve=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform sampler2D uColour;
uniform sampler2D uInfo;
uniform sampler2D uDepth;
uniform float uScale;
uniform float uRadius;
uniform int uSelect;
uniform int uHover;
uniform int uQuality;
uniform vec3 uSamples[32];
out vec4 result;
int indexOf(vec2 ba){return int(ba.x*255.+.5)+int(ba.y*255.+.5)*256;}
void main(){
  ivec2 coords=ivec2(gl_FragCoord.xy);
  vec4 base=texelFetch(uColour,coords,0);
  if(base.a<=0.){result=vec4(0.);return;}
  if(uQuality>0){
    vec4 b=texelFetch(uInfo,coords,0);
    int id=indexOf(b.ba);
    float z=texelFetch(uDepth,coords,0).r;
    vec2 xy=b.xy*2.-1.;
    vec3 normal=vec3(xy,sqrt(max(0.,1.-dot(xy,xy))));
    // Suppress contact shadows below the physical film and z-buffer offsets.
    float contactBias=max(.04,uScale*.015);
    float total=0.;
    float outline=0.;
    ivec2 size=textureSize(uColour,0);
    for(int i=0;i<8;i++){
      float occ=0.;
      for(int j=0;j<4;j++){
        vec3 sampleOffset=uSamples[i*4+j];
        vec2 off=sampleOffset.xy;
        ivec2 pixel=coords+ivec2(off);
        if(min(pixel.x,pixel.y)<0||pixel.x>=size.x||pixel.y>=size.y)continue;
        float d=texelFetch(uDepth,pixel,0).r;
        float dz=(z-d)*1400.*uScale;
        if(j==0&&dz<-.2&&id!=indexOf(texelFetch(uInfo,pixel,0).ba))outline+=1.;
        if(d==1.||abs(dz)>uRadius*2.75)continue;
        vec3 v=vec3(off,dz);
        float q=(dot(v,normal)-contactBias)/length(v)-.07;
        occ=max(occ,q*sampleOffset.z*max(0.,1.-abs(dz)/uRadius*.39));
      }
      total+=occ;
    }
    float ao=max(.39,1.-total/8.*1.23-.075*min(1.,outline*.27));
    if((id==uSelect||id==uHover)&&outline>1.)base.rgb=vec3(1.,.627,.227);
    else base.rgb*=vec3(ao,ao,ao+.06*(1.-ao));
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
 const draw=compile(gl,vert,frag),post=compile(gl,full,resolve);
 const target=gl.createFramebuffer(),textures=Array.from({length:4},()=>gl.createTexture());
 const [colour,info,depth,under]=textures;
 const caches=new WeakMap(),matrix=new Matrix4(),normal=new Matrix3(),result=new Uint8Array(4);
 let sizeX=0,sizeY=0;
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
     if(tex===depth)gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,w,h,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
     else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
   }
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
 const mats=Object.keys(palette),offsets=new Float32Array(32*3),m4=new Float32Array(16),m3=new Float32Array(9);
 function frame(scene,cam,w,h,options){
   const {select=0,hover=0,light=0,wire=false,fast=false}=options;
   const {vao,location}=buffer(scene);
   const camera=project(cam,w,h),scale=cam.scale;
   gl.bindFramebuffer(gl.FRAMEBUFFER,target);
   resize(w,h);
   gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
   gl.bindVertexArray(vao);gl.useProgram(draw.program);
   gl.uniform4f(draw.uFrame,2*scale/w,2*scale/h,2*cam.x/w,-2*cam.y/h);
   const q=light*Math.PI/180,c=Math.cos(q),s=Math.sin(q);
   gl.uniformMatrix3fv(draw.uLight,false,[c,0,-s,0,1,0,s,0,c]);
   gl.uniform1i(draw.uWire,+wire);
   gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,under);
   gl.uniform1i(draw.uUnder,3);
   const paint=Object.fromEntries(mats.map(n=>[n,theme(n,options)]));
   const queues=[[],[],[]];
   scene.updateMatrixWorld(true);
   scene.traverseVisible(m=>{if(m.isMesh)queues[paint[m.userData.color].opacity<1?2:m.userData.layer>1?1:0].push(m)});
   for(let [ix,items] of queues.entries()){
     // Test the ink against solid plastic while keeping AO on the plastic
     // surface. The microscopic bias must not cast a shadow in macro views.
     gl.depthMask(ix!==1);
     if(ix===2&&items.length){
       gl.readBuffer(gl.COLOR_ATTACHMENT0);
       gl.copyTexSubImage2D(gl.TEXTURE_2D,0,0,0,0,0,w,h);
     }
     for(let m of items){
       matrix.multiplyMatrices(camera.matrix,m.matrixWorld);normal.getNormalMatrix(matrix);
       const {color,layer,p}=m.userData,id=p.idx,{rgb,opacity,metal,glow}=paint[color];
       gl.uniformMatrix4fv(draw.uMatrix,false,matrix.toArray(m4));
       gl.uniformMatrix3fv(draw.uNormal,false,normal.toArray(m3));
       gl.uniform4f(draw.uPaint,rgb[0],rgb[1],rgb[2],opacity);
       gl.uniform3f(draw.uFinish,metal,glow,select===id?1:hover===id?.56:0);
       gl.uniform1f(draw.uOverlay,layer>1?.003:0);
       gl.uniform2f(draw.uId,(id&255)/255,(id>>8)/255);
       let [off,n]=location.get(m);gl.drawArrays(gl.TRIANGLES,off,n);
     }
   }
   gl.bindVertexArray(null);
   gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.disable(gl.DEPTH_TEST);
   gl.useProgram(post.program);
   [post.uColour,post.uInfo,post.uDepth].forEach((loc,i)=>{
      gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,textures[i]);gl.uniform1i(loc,i);
   });
   const rad=Math.max(4,Math.min(scale*6,Math.max(w,h)*.063));
   for(let i=0;i<8;i++)for(let j=0;j<4;j++){
     const r=1+(rad-1)*((j+.28)/4)**1.65,a=Math.PI*i/4;
     offsets.set([Math.round(r*Math.cos(a)),Math.round(r*Math.sin(a)),1-r/rad*.45],(4*i+j)*3)
   }
   gl.uniform3fv(post.uSamples,offsets);gl.uniform1f(post.uRadius,rad);gl.uniform1f(post.uScale,scale);
   gl.uniform1i(post.uQuality,+( !fast&&!wire));gl.uniform1i(post.uSelect,select);gl.uniform1i(post.uHover,hover);
   gl.drawArrays(gl.TRIANGLES,0,3);
   if(gl.isContextLost())throw Error('WebGL context lost');
 }
 function pick(x,y){
   if(x<0||y<0||x>=sizeX||y>=sizeY)return 0;
   gl.bindFramebuffer(gl.READ_FRAMEBUFFER,target);gl.readBuffer(gl.COLOR_ATTACHMENT1);
   gl.readPixels(x,sizeY-1-y,1,1,gl.RGBA,gl.UNSIGNED_BYTE,result);
   gl.readBuffer(gl.COLOR_ATTACHMENT0);gl.bindFramebuffer(gl.READ_FRAMEBUFFER,null);
   return result[2]+result[3]*256;
 }
 return {frame,pick,limit:Math.min(8192,gl.getParameter(gl.MAX_TEXTURE_SIZE))}
}
