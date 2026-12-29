// Read the tick centres directly from the mat in each photograph. Distances
// on the sheets are approximations. They are not manufacturer's die sizes.
import {writeFileSync} from 'node:fs';
import {strict as assert} from 'node:assert';
import {printWidth} from '../src/geometry/print-scale.js';
import {proofIDs,proofFor} from '../src/geometry/proof.js';
import {describe} from '../src/geometry/artwork.js';
import {checklist} from '../src/geometry/marks.js';
import {eyeWidth,slope} from '../src/geometry/foil.js';
const round=v=>+v.toFixed(4);
function grid(id,sheet,filename,size,rows){
 const lengths=rows.map(([y,mm,...ticks])=>({
    y,mm,ticks,pxPerMM:round((ticks.at(-1)-ticks[0])/mm)
 }));
 const scale=round(lengths.reduce((a,q)=>a+q.pxPerMM,0)/lengths.length);
 return {id,sheet,photo:'https://blog-imgs-144.fc2.com/z/v/w/zvw35/MGGNDM2-0302-'+filename+'.jpg',
   size,gridMM:10,rows:lengths,pxPerMM:scale}
}
const grids=[
 grid('zv20','标记贴',19,[1000,684],[
   [19,70,109,221,332.5,445,557.5,669.5,782,894.5],
   [660,60,222,333,445,557,668.5,780.5,892.5]]),
 grid('zv21','箔贴',20,[1000,773],[[37,30,187.5,408.5,630,851.5],[691,30,200.5,421.5,642.5,863.5]]),
 grid('zv22','干转印',22,[1000,782],[
   [26,70,55.5,188,320,452.5,585,718,851,984.5],
   [736,50,320.5,453,585,717.5,850,982.5]])];
// Approximate endpoints, never the larger area of yellow/black waste or film.
// y locates the drawing. It is not a row containing all of its extremities.
const samples=[
 ['zv21','ア',238,505,332,'黑框内切线，沿鼻梁对折'],['zv21','イ',589,639,320,'红色内切线'],['zv21','ウ',732,782,317,'红色内切线'],
 ['zv22','A',220,400,117,'白字，与 B 同版心'],['zv22','B',442,621,185,'中央一枚，另测右边一枚'],['zv22','C',191,248,299,'白锚上横臂尖端'],
 ['zv22','D',368,490,252,'三行微字至 X4 右缘'],['zv22','E',346,495,315,'锚臂至 X4 右缘'],
 ['zv22','F',579,838,252,'含右侧镂空小框'],['zv22','G',583,841,306,'标题全宽'],
 ['zv22','H',366,464,391,'锚臂至数字 2 右缘'],['zv22','I',221,353,475,'以较宽的第二行计'],
 ['zv22','J',586,839,495,'下部 WHITE BASE 外框，手册未指定贴附'],
 ['zv22','K',161,245,588,'最宽一行到折角尖端'],['zv22','L',291,375,588,'与 K 对称的外端'],
 ['zv22','M',488,542,610,'下行 WB'],['zv22','N',636,690,610,'下行 WB'],
 ['zv22','O',797,837,558,'A.RAY 前方小图形的含义未知'],
 ...[
   ['あ',199,232,140],['い',198,231,303],['う',196,229.5,460],['え',299,326.5,137],['お',298,325.5,239],['か',297,324,441],
   ['き',389,421.5,145],['く',387,419,391],['け',490,534.5,106],['こ',488,533.5,174],['さ',488,533,250],
   ['し',488,531,362],['す',487,530,464],['せ',602,654,106],['そ',600,652,208],['た',606,649,356],
   ['ち',602,650,423],['つ',604,647,490],['て',721,747,122],['と',720,746,214],
   ['な',719,745,300],['に',720,743,385],['ぬ',718,743,472],['ね',816,846.5,140],
   ['の',815,849,180],['は',813,848,270],['ひ',820,841.5,437],['ふ',820,842,480]
 ].map(entry=>['zv20',...entry])
];
const records=samples.map(([source,id,l,r,y,observation])=>{
 let scale=grids.find(row=>row.id===source).pxPerMM;
 const mm=round((r-l)/scale),target=printWidth[id],errorPx=round(target*scale-(r-l));
 assert(Math.abs(errorPx)<1.2,id+' transcription');
 const proof=proofFor(id),on=checklist.flatMap((m,i)=>m.id===id?[i+1]:[]);
 const row={source,id,name:describe(id),ends:[l,r],aroundY:y,estimateMM:mm,usedMM:target,
   residualPx:errorPx,drawnHeightMM:round(proof.height*target/proof.width),on,observation};
 return row
});
assert.equal(new Set(records.map(x=>x.id)).size,46);
assert(proofIDs.every(id=>records.some(row=>row.id===id)));
assert.equal(records.flatMap(x=>x.on).length,92);
const report={
 title:'MG 1/100 RX-78-2 Ver.2.0 印花宽度推算',
 article:'https://zvw35.blog.fc2.com/blog-entry-591.html',
 notes:[
 '原图左上角为原点，像素向右、向下为正。坐标保留在原本的拍摄分辨率上。每相邻两条主网格线相距约 10 mm。',
 '取纸张上、下两端可辨的格线中心，先除以跨距，再取均值。裁切线、徽记或印刷外缘由目测定位。aroundY 仅定位图案，左右极值不一定在同一行。',
 '两色或多行取全幅，不计胶膜。重复版式使用相同标称尺寸。黑、红箔用刀线内侧形状。白墨与背纸接近，估计端点各有约 1–3 像素读数误差，另有光斑、透视、纸张高度等系统误差。',
 'usedMM 为建模用值，保留小数方便复算。residualPx 仅为与手选端点的差值，不能据此推断实物公差。drawnHeightMM 来自展开稿。on 是网站的核对序号，92 为作例。',
 'K、L 中无法辨认的副文与其它微字按原纸估计行宽。作例的改涂、附加水贴、底纸边角料不进入标记清单。'
 ],grids,eye:{foldedFrontMM:eyeWidth,unfoldedMM:printWidth.ア,halfAngleDeg:round(slope)},records
};
writeFileSync('docs/sheets.json',JSON.stringify(report,null,1)+'\n');
console.log(records.length,'designs',grids.map(x=>x.pxPerMM),'px/mm',report.eye)
