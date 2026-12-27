import {initApp} from './app.js';
try{
 initApp()
}catch(error){
 console.error(error);
 const start=document.getElementById('startup');
 start.textContent='三维视图加载失败，请尝试软件模式。';
 const fallback=document.createElement('a');
 fallback.href='?engine=software';fallback.textContent='使用软件渲染';
 start.appendChild(fallback);start.hidden=false;
}
