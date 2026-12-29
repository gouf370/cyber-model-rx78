import {bake,slices} from './bake.js';
import {markPairs} from '../src/mark-panel.js';
import fs from 'node:fs';
import path from 'node:path';
import {build} from 'esbuild';
import {fileURLToPath} from 'node:url';
import {mark} from '../src/icons.js';
import {shell} from '../src/shell.js';
import {comparisons} from '../src/flow.js';
import {groups} from '../src/inventory.js';
import {partsTop,partsList,allRow,titleBox} from '../src/panels.js';
import {empty} from '../src/state.js';

const cwd=fileURLToPath(new URL('..',import.meta.url));
process.chdir(cwd);
const offline=process.argv.includes('--offline');
const out=offline?'artifacts':'dist';
const files=new Map(),read=(name,enc)=>fs.readFileSync(name,enc);
for(const id of ['cover',...groups.map(g=>g.key)])files.set('assets/'+id+'.png',read('static/assets/'+id+'.png'));
for(const [file] of markPairs){
 for(const [v,path] of [['old','revision2/markings'],['new','markings']]){
   files.set('review/'+v+'-'+file+'.png',read('docs/'+path+'/'+file+'.png'))
 }
}
for(const item of comparisons){
 for(const p of item.paths)for(const version of ['first','final']){
    let folder=item.key+'-'+version;
    files.set('compare/'+folder+'-'+p+'.png',read('docs/'+folder+'/'+p+'.png'));
 }
}
for(const x of [0,90,180,24])for(const y of ['block','frame','detail']){
 let id=y+'-'+x+'.png';
 files.set('compare/'+id,read('docs/calibration/'+id));
}
for(const [id,font] of Object.entries({'barlow-bold':'barlow-condensed-latin-700-italic','barlow-semibold':'barlow-condensed-latin-600-normal','plex':'ibm-plex-mono-latin-500-normal'})){
 files.set('assets/'+id+'.woff2',read('node_modules/@fontsource/'+font.split('-latin')[0]+'/files/'+font+'.woff2'))
}
const licenses=['three','three-mesh-bvh','@fontsource/barlow-condensed','@fontsource/ibm-plex-mono'].map(p=>p+'\n'+read('node_modules/'+p+'/LICENSE','utf8')).join('\n\n');
const names=[];
const {files:blocks,version}=slices(bake());
if(!offline){
 for(const [path,blob] of blocks){
   files.set(path,blob);names.push(path+'?v='+version)
 }
}
const result=await build({
 define:{__KITSLICES__:JSON.stringify(names)},
 entryPoints:['src/entry.js'],bundle:true,platform:'browser',target:['es2020','safari15','firefox105','chrome102'],write:false,minify:true,
 charset:'utf8',treeShaking:true,legalComments:'inline',format:'iife'
});
let js=result.outputFiles[0].text;
let css=read('src/site.css','utf8').trimEnd()+'\n';
let favicon='data:image/svg+xml,'+encodeURIComponent(mark.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));
let text='',script='';
if(offline){
 const assets=Object.fromEntries(Array.from(files.entries()).map(([path,blob])=>[path,'data:'+(path.endsWith('png')?'image/png':'font/woff2')+';base64,'+blob.toString('base64')]));
 globalThis.__kitFiles=assets;
 css=css.replace(/url\("([^"]+)"\)/g,(_,p)=>'url("'+assets[p]+'")');
 const embedded=Object.fromEntries(Object.entries(assets).filter(([k])=>k.endsWith('.png')&&!k.endsWith('/cover.png')));
 const geometry=JSON.stringify(Array.from(blocks.values(),v=>v.toString('base64')));
 script='<script>globalThis.__kitMesh='+geometry+';\n'+'globalThis.__kitFiles='+JSON.stringify(embedded)+';\n'+js.replace(/<\/script/gi,'<\\/script')+'</script>\n<!--\n'+licenses.replaceAll('--','- -')+'\n-->';
 text='<style>'+css+'</style>';
}else{
 files.set('viewer.js',js);files.set('viewer.css',css);files.set('licenses.txt',licenses);
 text='<link rel="stylesheet" href="viewer.css">';
 script='<script src="viewer.js"></script>';
}
// Provide a complete and legible first paint until the real geometry is ready.
const init=empty();
const first=shell()
 .replace('<div id="pane-top"></div>','<div id="pane-top">'+partsTop(init)+'</div>')
 .replace('<div id="pane-middle"></div>','<div id="pane-middle">'+allRow(init)+'</div>')
 .replace('<div id="pane-list" class="scroll"></div>','<div id="pane-list" class="scroll">'+partsList(init)+'</div>')
 .replace('<div id="model-title"></div>','<div id="model-title">'+titleBox(init)+'</div>')
 .replace('data-action="mode:solid" class="mode"','data-action="mode:solid" class="mode on"')
 .replace('id="workbench"','id="workbench" class="initial"');
const html=`<!doctype html>
<html lang="zh-CN"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#121519">
<meta name="description" content="按万代说明书 557 还原 MG 1/100 RX-78-2 高达 Ver.2.0 的 19 组零件。查看板号、三维拆解、装配步骤、建模过程、91 处说明书标记与 1 处作例加贴。">
<title>RX-78-2 高达 Ver.2.0 · KITLAB 模型拆解台</title>
<link rel="icon" href="${favicon}">
${text}
</head><body>
<div id="app">${first}</div>
<noscript>请在支持 JavaScript 的浏览器打开三维拆解台。</noscript>
${script}</body></html>`;
const write=(name,data)=>{
 const dest=path.join(out,name);
 fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,data);
};
if(offline){
 write('viewer.html',html);console.log('Standalone artifacts/viewer.html',Math.round(Buffer.byteLength(html)/1024),'KiB');
}else{
 files.set('index.html',html);
 for(const [dest,body] of files)write(dest,body);
 const all=fs.readdirSync(out,{recursive:true}).filter(n=>fs.statSync(path.join(out,n)).isFile());
 const extra=all.filter(n=>!files.has(n));
 if(extra.length)throw Error('Unexpected output files in dist/: '+extra.join(', '));
 console.log('Static build:',files.size,'allowlisted files,',Math.round([...files.values()].reduce((len,b)=>len+Buffer.byteLength(b),0)/1024),'KiB');
}
