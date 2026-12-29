// Standalone proofs use the same paths, reference marks and CSS as
// the in-page viewer. Keep text selectable and paths in vector form.
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {sheets} from '../src/geometry/proof.js';
import {layouts} from '../src/geometry/sheet-layout.js';
import {paperSheet} from '../src/print-paper.js';
const dst=process.argv[2]||'artifacts';
const css=readFileSync('src/site.css','utf8').split('.paper-cell,.paper-id{')[1]
 .split('@media')[0].replace(/^.*?\n/,'')
 .replace('var(--sans)','"Noto Sans CJK SC", "PingFang SC", "Yu Gothic", sans-serif')
 .replaceAll(':hover','.inactive');
mkdirSync(dst,{recursive:true});
for(let g of sheets){
 const {width,height}=layouts[g.layer];
 const svg=paperSheet(g,null,false)
    .replace('xmlns=','xmlns:xlink="http://www.w3.org/1999/xlink" xmlns=')
    .replaceAll('use href','use xlink:href')
    .replace('，选中 null','')
    .replace('<defs>','<title>'+g.name+' · MG RX-78-2 Ver.2.0</title><defs><style>'+css+'</style>')
    .replace('viewBox=',`width="${width+6}" height="${height+6}" viewBox=`);
 writeFileSync(`${dst}/paper${g.layer}.svg`,svg+'\n');
}
