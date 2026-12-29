// Check literal outlines, projected type, sub-pixel spacing and legibility.
// The masks are made from the same triangulation used by the model.
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {artwork,groupFor} from '../src/geometry/artwork.js';
import {glyph} from '../src/geometry/lettering.js';
import {proofFor,proofIDs} from '../src/geometry/proof.js';
import {allMetrics} from '../scripts/ink-metrics.js';
const orient=([u,v],[x,y],[a,b])=>(x-u)*(b-v)-(y-v)*(a-u);
function polyArea(points){
 let area=0;
 for(let i=2;i<points.length;i++)area+=orient(points[0],points[i-1],points[i]);
 return Math.abs(area)*.5
}
function split(a,b){
 const length=a.length;
 for(let j=0;j<length;j++){
   const p=a[j],q=a[(j+1)%length],r=a[(j+2)%length];
   const direction=Math.sign(orient(p,q,r));
   if(b.every(v=>direction*orient(p,q,v)<=1e-9))return true
 }
 return false
}
const glyphTests=[];
for(const ch of 'ABCDEFGHIJKLMNOPRSTUWXYZ012478-.'){
 const g=glyph(ch);
 for(const ring of [g.outer,...g.holes])for(let i=0;i<ring.length;i++)for(let j=i+2;j<ring.length;j++){
    const a=ring[i],b=ring[i+1],p=ring[j],q=ring[(j+1)%ring.length];
    const cross=orient(a,b,p)*orient(a,b,q)<-1e-13&&orient(p,q,a)*orient(p,q,b)<-1e-13;
    assert(!cross,ch+' self intersecting outline')
 }
 const area=polyArea(g.outer)-g.holes.reduce((s,h)=>s+polyArea(h),0);
 const delta=Math.abs(area-g.tri.reduce((s,t)=>s+polyArea(t),0));
 assert(delta<1e-8,ch+' invalid counter');
 glyphTests.push({ch,counters:g.holes.length,area,delta})
}
let overlap=[],tests=0,triangles=0;
for(const id of proofIDs){
 const plate=artwork(id);
 triangles+=plate.length;
 const regions=plate.map(({t,color})=>{
   assert(polyArea(t)>1e-10,id+' degenerate');
   const x=t.map(v=>v[0]),y=t.map(v=>v[1]);
   return {t,color,min:Math.min(...x),max:Math.max(...x),low:Math.min(...y),high:Math.max(...y)}
 }).sort((a,b)=>a.min-b.min);
 for(let i=0;i<regions.length;i++){
   const a=regions[i];
   for(let j=i+1;j<regions.length;j++){
     const b=regions[j];
     if(a.max-b.min<=1e-9)break;
     if(b.high-a.low<=1e-9||a.high-b.low<=1e-9)continue;
     // The foil lenses and their rolled edge sit above the black base.
     if(id==='ア'&&a.color!==b.color)continue;
     tests++;
     if(split(a.t,b.t)||split(b.t,a.t))continue;
     overlap.push({id,a:a.t,b:b.t,colors:[a.color,b.color]})
   }
 }
}
console.log('overlap',overlap.length,Array.from(new Set(overlap.map(q=>q.id))).join(' '));
for(let id of new Set(overlap.map(q=>q.id)))console.log(id,JSON.stringify(overlap.find(q=>q.id===id)));
const expected={
 A:[8,0],B:[8,0],C:[1,0],D:[9,1],E:[16,6],F:[13,5],G:[23,9],H:[13,4],I:[19,5],J:[34,10],K:[19,3],L:[19,3],
 'I line 1':[7,3],'I line 2':[6,2],'I footer':[6,0],'H emblem':[1,0],'102':[3,1],'WHITE BASE':[9,3],
 'I short':[2,0],'I long':[4,0],'G short':[2,0],'G long':[3,0],
 'K copy 1':[4,0],'K copy 2':[4,0],'K copy 3':[4,0],
 'L copy 1':[4,0],'L copy 2':[4,0],'L copy 3':[4,0],
 'F legend':[9,4],'F block':[4,1],'G legend':[12,8],'G strip':[6,1],'K DANGER':[6,3],'L DANGER':[6,3],
 'M EFSF':[8,0],'N EFSF':[8,0],'M WB':[2,2],'N WB':[2,2],'O A.RAY':[5,3],'O prefix':[2,2],'lens pair':[2,0],DANGER:[6,3],RESCUE:[6,1],
 'こ window':[1,1],'あ CAUTION':[7,2],'い CAUTION':[7,2],'き triangle':[1,0],
 'き brackets':[4,0],'く brackets':[4,0],'く triangle':[1,0],
 'せ ring':[3,0],'そ ring':[3,0],'て arrow':[1,0],'て CAUTION':[7,2],'と CAUTION':[7,2],
 'は arrows':[4,0],'ひ arrow':[1,0],'ふ arrow':[1,0],
 'PULL HANDLE':[10,3],'TO JETTISON':[10,2],CANOPIES:[8,3],'し CAUTION':[7,2],'せ CAUTION':[7,2],'そ CAUTION':[7,2],
 'た NO STEP':[6,2],'ち WINDOW':[6,2],'ね links':[2,0],'ね CAUTION':[7,2],'に frame':[1,1],
 う:[2,0],き:[5,0],く:[5,0],け:[5,0],さ:[5,0],し:[11,2],す:[11,2],せ:[17,2],そ:[17,2],
 た:[10,2],ち:[9,2],つ:[6,0],な:[7,0],に:[5,1],ぬ:[7,0],ね:[11,2],の:[10,1],は:[11,0],ひ:[5,0],ふ:[5,0],
 'ぬ gold':[1,0],'な gold':[3,0],'ぬ top':[1,0],'ぬ middle':[3,0],'ぬ last':[2,0],
 'の row 1':[2,0],'の row 2':[2,0],'の row 3':[3,0],'の row 4':[2,0],
 'し long':[2,0],'し short':[2,0],'す long':[2,0],'す short':[2,0],
 'J emblem':[8,0],'J 102':[3,1]
};
for(let id of ['え','お','か','あ','い']){
 expected[id+' short']=[2,0];
 if(['あ','い'].includes(id)){
   expected[id]=[11,2];expected[id+' long']=[1,0]
 }else{
   expected[id]=[5,0];expected[id+' long']=[3,0]
 }
}
assert.equal(proofIDs.length,46);
assert.equal(groupFor('J'),0);
const metrics=allMetrics();
const get=(name,n=0)=>metrics.find(r=>r.name===name).samples[n];
for(let [name,counts] of Object.entries(expected)){
 for(let i of [0,1]){
   const v=get(name,i);
   assert.deepEqual([v.components,v.holes],counts,name+' components/holes');
 }
}
for(let {name,samples:[a,b]} of metrics){
 assert(!a.edge&&!b.edge&&a.hits>=b.hits&&b.hits>0,name+' crop');
 assert.deepEqual([a.components,a.holes],[b.components,b.holes],name+' unstable topology')
}
const ratios=[['I line 1','I line 2',0,64/74,.015],['I footer','I line 2',0,51/74,.014],
 ['I short','I long',0,115.7/209,.01],['G short','G long',0,51.45/93.16,.012],
 ...['K','L'].flatMap(c=>[[c+' copy 1',c+' copy 2',0,66/78,.011],[c+' copy 3',c+' copy 2',0,65/78,.011]]),
 ...['え','お','か'].map(c=>[c+' short',c+' long',0,.8573,.012]),
 ...['あ','い'].map(c=>[c+' short',c+' long',0,35.1/44.4,.019]),
 ['H emblem','H',0,23.5/90,.018],['102','H',0,57/89,.012],['WHITE BASE','H',0,55/89,.014],
 ['F legend','F',0,201.243/292.47,.005],['F block','F',0,75.101/292.47,.005],
 ['TO JETTISON','PULL HANDLE',0,151.78/168.65,.012],['CANOPIES','PULL HANDLE',0,121.27/168.65,.011],
 ['O A.RAY','O',0,46/72,.017],['O prefix','O',0,18.8/72,.019],
 ['G strip','G legend',0,177/258,.011],['G legend','G',1,16/258,.006],
 ['K DANGER','K',0,30/85,.014],['L DANGER','L',0,30/85,.014],
 ['M EFSF','M',0,25.5/53,.013],['N EFSF','N',0,25.5/53,.013],
 ['M WB','M',1,16.5/53,.012],['N WB','N',1,16.5/53,.012],
 ['き triangle','き',0,8.7/32.5,.014],['あ CAUTION','あ',0,26/33,.015],
 ['せ ring','せ',0,11.75/52,.014],['せ CAUTION','せ',0,26/52,.013],
 ['ち WINDOW','ち',0,26/48,.013],['て arrow','て',0,10/26,.02],
 ['に frame','に',0,19/23,.013],['ひ arrow','ひ',0,11/21,.016],
 ['し CAUTION','し',0,25/44,.01],['lens pair','ア',0,139/175,.018],
 ['ぬ gold','ぬ',0,15/27,.021],['ぬ top','ぬ middle',0,31.52/45.22,.016],['ぬ last','ぬ middle',0,28.43/45.22,.016],
 ['の','の',1,34/61,.018],['の row 1','の',0,47.5/61,.014],['な gold','な',0,17/27,.023],
 ['し short','し long',0,31.48/43.6,.013],['す short','す long',0,31.48/43.6,.013],
 ['A','A',1,93/558,.006],['B','B',1,10/62,.006],['J','J',1,82/167,.013]];
const compared=ratios.map(([part,total,axis,reference,margin])=>{
 const measured=[0,1].map(i=>get(part,i).size[axis]/get(total,i).size[0]);
 assert(measured.every(v=>Math.abs(v-reference)<margin),part+' '+measured);
 return {part,total,axis,reference,measured,margin}
});
for(let [a,b] of [['A','B'],['え','か'],['お','か'],['て','と']]){
 assert.deepEqual(proofFor(a).paths.map(p=>p.d),proofFor(b).paths.map(p=>p.d))
}
for(let i of [0,1]){
 const e=get('lens pair',i).shapes;assert.equal(e.length,2);
 for(let [x,,u] of e)assert((u-x)/get('ア',i).size[0]>.27&&(u-x)/get('ア',i).size[0]<.30);
 const [one,zero,two]=get('102',i).shapes;
 assert(one[2]<zero[0]&&zero[2]<two[0]&&one[4]<zero[4]*.55)
}
// Compare optical coverage in the printed groups. Exclude the gaps between
// groups from the bounding areas. The estimates are photo-dependent.
const references=JSON.parse(readFileSync(new URL('../docs/print-tones.json',import.meta.url)));
const tones=[];
for(let {source,id,rows} of references){
 const bands=id==='I'?[[-14.86,1.77,69,209],[-18.33,1.765,69,209]]:
                       [[-11.97,5.34,65.1,34.44],[-23.48,5.13,81.1,43.57]];
 for(let [i,[cy,h,w,full]] of bands.entries()){
   const {groups,fraction}=rows[i];
   const expectedWidth=w*groups.reduce((t,[a,b])=>t+b-a,0)/full;
   const printed=artwork(id).filter(({t})=>t.every(([,y])=>Math.abs(y-cy)<.51*h));
   const coverage=printed.reduce((sum,{t})=>sum+polyArea(t),0)/(h*expectedWidth);
   assert(Math.abs(coverage-fraction)<.05,id+' row '+i+' coverage '+coverage);
   tones.push({source,id,row:i+1,reference:fraction,coverage})
 }
}
// Check the reach of the three arms. Bounding boxes alone do not
// distinguish a short middle stroke from a short lower one.
const comb=artwork('ぬ').filter(f=>f.color==='goldInk');
const widthAt=y=>{
 const xs=comb.flatMap(({t})=>t.flatMap(([x,a],j)=>{
   const [u,b]=t[(j+1)%3];
   return (a>y)===(b>y)?[]:[x+(u-x)*(y-a)/(b-a)]
 }));
 assert(xs.length>=2);
 return Math.max(...xs)-Math.min(...xs);
};
const reaches=[42,16,-9].map(widthAt);
assert(Math.abs(reaches[0]-reaches[1])<.01);
assert(Math.abs(reaches[2]/reaches[1]-17/22.7)<.035);
const out={reaches,tones,notes:'Two alpha thresholds at eight pixels per artwork unit. Foreground uses four neighbours, background eight. Boxes exclude right and bottom. Dimensions are ratios within a drawing.',glyphTests,tests,triangles,overlap,compared,metrics};
mkdirSync('artifacts',{recursive:true});
writeFileSync('artifacts/lettering.json',JSON.stringify(out,null,1)+'\n');
console.log(glyphTests.length,'glyphs',triangles,'triangles',tests,'triangle pairs',metrics.length,'regions',compared.length,'ratios');
assert.equal(overlap.length,0,'overprinting on one plane');
