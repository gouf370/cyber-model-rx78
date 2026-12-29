import {initApp} from './app.js';
import {prepared,embedded} from './cache.js';

const names=typeof __KITSLICES__==='undefined'?[]:__KITSLICES__;
if(names.length)prepared(names).then(start,()=>start(null));
else if(globalThis.__kitMesh){
 const blocks=globalThis.__kitMesh;
 delete globalThis.__kitMesh;
 embedded(blocks).then(start,()=>start(null))
}else start(null);

function start(model){
 try{
   initApp({model})
 }catch(error){
   console.error(error);
   const status=document.getElementById('startup');
   status.textContent='三维视图加载失败，请尝试软件模式。';
   const fallback=document.createElement('a');
   fallback.href='?engine=software';fallback.textContent='使用软件渲染';
   status.appendChild(fallback);status.hidden=false;
 }
}
