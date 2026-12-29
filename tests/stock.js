// Cross-check three independent lists: the contents of each box sheet,
// the actual printed cells, and the markings bonded to each part.
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {Vector3} from 'three';
import {build} from '../src/kit.js';
import {byKey} from '../src/inventory.js';
import {placements} from '../src/geometry/marks.js';
import {layouts,field} from '../src/geometry/sheet-layout.js';
import {printWidth} from '../src/geometry/print-scale.js';
import {sheets,proofFor,proofIDs} from '../src/geometry/proof.js';
import {adhesive,quantity,contour} from '../src/geometry/stock.js';
import {paperSheet} from '../src/print-paper.js';
import {printNotes} from '../src/proof-panel.js';
import {parseHTML} from 'linkedom';
build();
const record={sheets:[],drawings:0,issued:0,guide:0,example:0,uncut:0,trimmed:0,minFilmCoverage:1,minClearBorder:Infinity,stock:{},laminates:{}};
const stock={};
const round=n=>+n.toFixed(5);
const eps=1e-5;
const count=(items,id)=>items.reduce((a,b)=>a+(b.id===id),0);
const v=new Vector3();
assert.equal(proofIDs.length,46);
assert.equal(new Set(proofIDs).size,46);
for(let g of sheets){
 const {ids,layer}=g,s=layouts[layer];
 const cells=[];
 assert.equal(s.labels.length,ids.length);
 assert.equal(s.items.length,[0,3,76,21][layer]);
 const sheet={layer,name:g.name,designs:ids.length,issued:s.items.length,mm:[s.width/s.scale,s.height/s.scale].map(round)};
 record.sheets.push(sheet);
 for(let id of ids){
   const n=quantity(id);
   assert(n>0&&printNotes[id]&&printWidth[id],id);
   assert.equal(count(s.labels,id),1,id+' sheet key');
   assert.equal(count(s.items,id),n,id+' paper cells');
   const list=placements.filter(m=>m.id===id);
   const guide=list.filter(m=>!m.example),example=list.filter(m=>m.example);
   assert(n>=list.length,id+' missing stock');
   assert(list.every(m=>m.layer===(m.example?4:layer)));
   record.drawings++;record.issued+=n;
   record.guide+=guide.length;record.example+=example.length;
   record.stock[id]={layer,n,guide:guide.map(m=>m.key),example:example.map(m=>m.key),spare:n-guide.length};
   if(n>guide.length)stock[id]=n-guide.length;
 }
 for(let item of s.items){
    const {id}=item,{x,y,scale,width,height}=field(s,item);
    const [l,r,b,t]=proofFor(id).bounds;
    const x0=item.x-width/2,x1=item.x+width/2,y0=item.y-height/2,y1=item.y+height/2;
    assert(x0>0&&x1<s.width&&y0>0&&y1<s.height,id+' outer paper');
    assert(x+scale*l>=x0-eps&&x+scale*r<=x1+eps&&y-scale*t>=y0-eps&&y-scale*b<=y1+eps,id+' art crosses a die');
    for(let other of cells)assert(
      x1<=other.x0+eps||x0>=other.x1-eps||y1<=other.y0+eps||y0>=other.y1-eps,
      id+' overlaps another cell '+other.id);
    cells.push({id,x0,x1,y0,y1});
 }
 // A printed copy must use the same paths, positive scale and selection
 // key. Check both the light proof and contrast versions.
 for(let paper of [false,true]){
   const svg=paperSheet(g,g.ids[0],paper);
   const doc=parseHTML('<html><body>'+svg+'</body></html>').document;
   const uses=doc.querySelectorAll('use');
   assert.equal(uses.length,s.items.length);
   for(let [i,u] of uses.entries()){
     const {id}=s.items[i],group=doc.querySelector(u.getAttribute('href'));
     assert.equal(u.parentElement.dataset.action,'proof-pick:'+id);
     const paths=[...group.querySelectorAll('path')];
     assert.deepEqual(paths.map(p=>p.getAttribute('d')),proofFor(id).paths.map(p=>p.d));
     assert.deepEqual(paths.map(p=>p.getAttribute('fill')),proofFor(id).paths.map(p=>p.fill));
     assert(/^translate\([-.0-9 ]+\) scale\([.0-9]+\)$/.test(u.getAttribute('transform')),id)
   }
 }
}
assert.deepEqual(stock,{'き':1,'く':1,'ち':1,'て':1,'は':1,A:2,B:1,J:1});
assert.deepEqual(record.stock.A.example,['shield-a17-a']);
assert.deepEqual(record.stock.J.guide,[]);
assert.deepEqual(record.stock.あ.guide,['left-arm-e1-あ','left-leg-e5-あ','right-foot-f2-あ']);
assert.deepEqual(record.stock.い.guide,['right-arm-e1-い','right-leg-e6-い','left-foot-f2-い']);
for(const m of placements){
 const {key,id}=m;
 if(m.layer!==2){assert(!m.film,key+' unexpected carrier');continue}
 const stock=adhesive[id],proof=proofFor(id);
 assert.equal(m.width,printWidth[id]);
 const ink=proof.bounds.map(x=>x*m.width/proof.width);
 const {bounds,paper,cut}=m.film;
 assert(Math.abs(paper[1]-paper[0]-stock.width)<eps&&Math.abs(paper[3]-paper[2]-stock.height)<eps);
 assert(paper.every((v,i)=>(i%2?1:-1)*(v-bounds[i])>=-eps),key+' trim wider than label');
 const padded=ink.map((v,i)=>(i%2?1:-1)*(bounds[i]-v));
 assert(Math.min(...padded)>cut&&Math.min(...padded)>.125,key+' cut into ink');
 assert(cut?bounds.some((v,i)=>Math.abs(v-paper[i])>eps):bounds.every((v,i)=>Math.abs(v-paper[i])<eps));
 assert.equal(contour(bounds,cut).length,cut?8:4);
 const film=byKey[m.part].node.children.filter(o=>o.userData.placement===key&&o.userData.color==='film');
 assert.equal(film.length,1,key);
 const normal=film[0].geometry.attributes.normal,axis=new Vector3(...m.normal);
 let least=1;
 for(let i=0;i<normal.count;i++)least=Math.min(least,v.fromBufferAttribute(normal,i).dot(axis));
 assert(least>0,key+' folded film');
 assert(Math.abs(m.filmCoverage-1)<.0005&&Math.abs(m.coverage-1)<.0005,key+' not fully supported');
 record.minFilmCoverage=Math.min(record.minFilmCoverage,m.filmCoverage);
 record.minClearBorder=Math.min(record.minClearBorder,...padded);
 record[cut?'trimmed':'uncut']++;
 record.laminates[key]={part:m.part,id,
   paper:[stock.width,stock.height],fitted:[bounds[1]-bounds[0],bounds[3]-bounds[2]].map(round),
   borderLRBT:padded.map(round),corner:round(cut),coverage:round(m.filmCoverage),leastDot:round(least)};
}
assert.deepEqual([record.issued,record.guide,record.example],[100,91,1]);
assert.deepEqual([record.uncut,record.trimmed],[24,47]);
mkdirSync('artifacts',{recursive:true});
writeFileSync('artifacts/stock.json',JSON.stringify(record,null,1)+'\n');
const {laminates,stock:listing,...summary}=record;
console.log(summary);
