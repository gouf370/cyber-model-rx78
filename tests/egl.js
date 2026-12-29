// Optional Linux GPU-backend verification. Use the system OpenGL ES 3 driver on an EGL pbuffer.
// No browser, network, screenshot capture, window system, or running server is required.
import ffi from 'koffi';
import assert from 'node:assert/strict';
const EGL=ffi.load('libEGL.so.1'),GL=ffi.load('libGL.so.1');
const egl=(name,ret,...types)=>EGL.func('egl'+name,ret,types);
const gl=(name,ret,...types)=>GL.func('gl'+name,ret,types);
const ptr='void *',int='int',u='unsigned int',b='uint8_t',f='float',v='void',str='const char *';
const ints=a=>new Int32Array(a);
export function eglCanvas(w,h){
 const display=egl('GetPlatformDisplay',ptr,u,ptr,ptr)(0x31DD,null,null);
 assert(egl('Initialize',int,ptr,ptr,ptr)(display,null,null));
 assert(egl('BindAPI',int,u)(0x30a0));
 const configs=[null],count=ints([0]);
 const attr=ints([0x3033,1,0x3040,64,0x3024,8,0x3023,8,0x3022,8,0x3021,8,0x3038]);
 assert(egl('ChooseConfig',int,ptr,ptr,ffi.out(ffi.pointer(ptr)),int,ptr)(display,attr,configs,1,count));
 assert(count[0]>0);
 const config=configs[0];
 const pb=egl('CreatePbufferSurface',ptr,ptr,ptr,ptr)(display,config,ints([0x3057,w,0x3056,h,0x3038]));
 const ctx=egl('CreateContext',ptr,ptr,ptr,ptr,ptr)(display,config,null,ints([0x3098,3,0x3038]));
 assert(pb&&ctx);assert(egl('MakeCurrent',int,ptr,ptr,ptr,ptr)(display,pb,pb,ctx));
 const version=gl('GetString',str,u)(0x1F02);
 console.log(version);assert(/OpenGL ES 3/.test(version));
 const api={
  NONE:0,VERTEX_SHADER:0x8b31,FRAGMENT_SHADER:0x8b30,COMPILE_STATUS:0x8B81,LINK_STATUS:0x8B82,ACTIVE_UNIFORMS:0x8B86,
  FRAMEBUFFER:0x8D40,READ_FRAMEBUFFER:0x8CA8,FRAMEBUFFER_COMPLETE:0x8CD5,COLOR_ATTACHMENT0:0x8ce0,COLOR_ATTACHMENT1:0x8ce1,DEPTH_ATTACHMENT:0x8d00,
  TEXTURE_2D:0x0de1,TEXTURE0:0x84c0,TEXTURE3:0x84c3,TEXTURE_MIN_FILTER:0x2801,TEXTURE_MAG_FILTER:0x2800,NEAREST:0x2600,
  TEXTURE_WRAP_T:0x2803,TEXTURE_WRAP_S:0x2802,CLAMP_TO_EDGE:0x812F,DEPTH_COMPONENT24:0x81A6,DEPTH_COMPONENT:0x1902,
  UNSIGNED_INT:0x1405,RGBA8:0x8058,RGBA:0x1908,UNSIGNED_BYTE:0x1401,ARRAY_BUFFER:0x8892,STATIC_DRAW:0x88E4,FLOAT:0x1406,
  COLOR_BUFFER_BIT:0x4000,DEPTH_BUFFER_BIT:0x0100,DEPTH_TEST:0xb71,LEQUAL:0x0203,TRIANGLES:4,MAX_TEXTURE_SIZE:0x0D33
 };
 const signatures={
   createProgram:[u],createShader:[u,u],attachShader:[v,u,u],deleteShader:[v,u],compileShader:[v,u],linkProgram:[v,u],
   getUniformLocation:[int,u,str],viewport:[v,int,int,int,int],activeTexture:[v,u],bindTexture:[v,u,u],texParameteri:[v,u,u,int],
   texImage2D:[v,u,int,int,int,int,int,u,u,ptr],framebufferTexture2D:[v,u,u,u,u,int],checkFramebufferStatus:[u,u],
   bindBuffer:[v,u,u],enableVertexAttribArray:[v,u],clearColor:[v,f,f,f,f],clear:[v,u],enable:[v,u],depthFunc:[v,u],
   useProgram:[v,u],uniform1i:[v,int,int],uniform1f:[v,int,f],uniform2f:[v,int,f,f],uniform3f:[v,int,f,f,f],
   uniform4f:[v,int,f,f,f,f],readBuffer:[v,u],copyTexSubImage2D:[v,u,int,int,int,int,int,int,int],
   drawArrays:[v,u,int,int],disable:[v,u],readPixels:[v,int,int,int,int,u,u,ptr],getError:[u]
 };
 for(let [name,signature] of Object.entries(signatures))api[name]=gl(name[0].toUpperCase()+name.slice(1),...signature);
 for(let key of ['VertexArray','Framebuffer','Texture','Buffer']){
   let make=gl('Gen'+key+'s',v,int,ptr);
   api['create'+key]=()=>{let a=ints([0]);make(1,a);return a[0]}
 }
 const bindArray=gl('BindVertexArray',v,u),bindFbo=gl('BindFramebuffer',v,u,u);
 api.bindVertexArray=x=>bindArray(x||0);api.bindFramebuffer=(k,x)=>bindFbo(k,x||0);
 const active=gl('GetActiveUniform',v,u,u,int,ptr,ptr,ptr,ptr);
 api.getActiveUniform=(a,i)=>{
   const buf=Buffer.alloc(512);
   active(a,i,512,null,ints([0]),ints([0]),buf);return {name:buf.toString().split('\0')[0]}
 };
 for(let k of ['Program','Shader']){
   let get=gl('Get'+k+'iv',v,u,u,ptr),log=gl('Get'+k+'InfoLog',v,u,int,ptr,ptr);
   api['get'+k+'Parameter']=(a,key)=>{let b=ints([0]);get(a,key,b);return b[0]};
   api['get'+k+'InfoLog']=a=>{const b=Buffer.alloc(4096);log(a,4096,null,b);return b.toString().split('\0')[0]}
 }
 const source=gl('ShaderSource',v,u,int,'const char **',ptr);
 api.shaderSource=(shader,src)=>source(shader,1,[src],null);
 const maskDepth=gl('DepthMask',v,b);api.depthMask=on=>maskDepth(+on);
 let bufs=gl('DrawBuffers',v,int,ptr);api.drawBuffers=arr=>bufs(arr.length,ints(arr));
 let arg=gl('GetIntegerv',v,u,ptr);api.getParameter=k=>{let b=ints([0]);arg(k,b);return b[0]};
 let data=gl('BufferData',v,u,'intptr_t',ptr,u);api.bufferData=(k,a,use)=>data(k,a.byteLength,a,use);
 const attrib=gl('VertexAttribPointer',v,u,int,u,b,int,ptr);api.vertexAttribPointer=(j,size,ty,norm,stride,off)=>{assert.equal(off,0);attrib(j,size,ty,+norm,stride,null)};
 for(let dim of [3,4]){
   const matrix=gl('UniformMatrix'+dim+'fv',v,int,int,b,ptr);
   api['uniformMatrix'+dim+'fv']=(loc,t,data)=>matrix(loc,1,+t,data instanceof Float32Array?data:new Float32Array(data));
 }
 let set=gl('Uniform3fv',v,int,int,ptr);api.uniform3fv=(k,a)=>set(k,a.length/3,a);
 api.isContextLost=()=>false;
 return {width:w,height:h,getContext:()=>api,api,close(){
   egl('MakeCurrent',int,ptr,ptr,ptr,ptr)(display,null,null,null);
   egl('DestroyContext',int,ptr,ptr)(display,ctx);egl('DestroySurface',int,ptr,ptr)(display,pb);
   egl('Terminate',int,ptr)(display)
 }}
}
