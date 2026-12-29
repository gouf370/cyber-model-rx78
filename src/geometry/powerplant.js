// PDF 4 and 5, pp.7–8, 1(1), 1(2), 1(7–9). Behind the closed end
// plates, the red inner wings slide through the engine housings. Photos
// gundam_17–22 show the three interleaved knuckles at mid-span.
import {D,at,oval,box,sub,side,flat,shape,cyl,tube,rod,ball,sides,motion,slide} from './tools.js';
import {turn,panel,span} from './panels.js';
import {stamp} from './marks.js';
import {pocket} from './pocket.js';
export const foldPins=[[0,-2.018,7.388],[0,-2.018,12.417]];
export const ductX=8.475,ductY=-.071;
export const wingPin=s=>[s*16.446,-2.743,-3.899],travel=5.564;
export const hatchPin=s=>[s*5.167,3.137,-2.031];
const dual=(s,loop)=>loop.map(([x,z])=>[x*s,z]);
const rear=-10.454;

export function outer(P,s){
 const [x,y,z]=wingPin(s),sideName=s>0?'左':'右';
 const slideIn=slide('fold',[-s*travel,0,0],14,31);
 const wing=motion('fold',wingPin(s),'z',s*90,[0,0,0],0,14);
 let p=P(s>0?'A7':'A6',[s*11,-4,-1],{side:sideName,motion:[slideIn],
  joint:'中间轴耳接外翼，两条边导轨滑入发动机罩下方'});
 flat(p,'red',dual(s,[[9.072,-8.983],[15.556,-8.983],[15.556,-6.531],
    [16.014,-6.531],[16.014,-1.149],[15.556,-1.149],[15.556,1.241],[9.072,1.241]]),
    y,.857,.067);
 for(let q of [-8.742,1.016])box(p,'red',s*12.149,y-.065,q,6.642,1.184,.558,.065);
 box(p,'red',s*9.338,y-.106,-3.871,1.229,1.269,10.397,.091);
 tube(p,'red',x,y,-3.829,.678,.359,5.492,'z',36);
 for(let q of [-6.496,-1.153])tube(p,'vermilion',x,y,q,.695,.353,.176,'z',32);
 p=P(s>0?'A11':'A12',[s*18,-3,3],{side:sideName,motion:[wing,slideIn],
    joint:'两端轴耳夹住内翼，先绕纵轴翻起，随后一起回收'});
 const outline=[[16.435,-8.998],[22.947,-9.963],[23.549,-9.852],[23.549,1.3],[16.44,1.3],
    [16.44,-.954],[17.338,-.954],[17.338,-6.702],[16.435,-6.702]];
 const leaf=flat(p,'red',dual(s,outline),y,.991,.079);
 for(const q of [-7.823,.149])tube(p,'red',x,y,q,.672,.351,2.244,'z',32);
 cyl(p,'red',x,y,z,.298,10.242,'z',.301,24);
 for(let q of [-8.748,1.072])cyl(p,'vermilion',x,y,q,.394,.504,'z',.391,28);
 const fence=[[5.921,5.826],[2.874,-2.874],[-10.682,-2.874],[-10.745,-2.618],
    [-10.793,5.874],[-10.665,6.073],[5.786,6.073]];
 const edge=side(p,'red',fence,s*23.605,.663,.082);
 const grooves=(q,rot,point,len,w,axis)=>pocket(q,point,rot,axis?w:len,axis?len:w,.101,
    {radius:.042,reach:.116,wall:'crimson',floor:'crimson'});
 // Folding cover and its shallow demarcation. The dark lined build was
 // used to locate these grooves, not to choose their colour.
 grooves(edge,[0,90*s,0],[s*23.936,.829,-7.252],6.237,.123,false);
 grooves(edge,[0,90*s,0],[s*23.936,-.986,-4.087],3.461,.125,true);
 grooves(leaf,[90,0,0],[s*20.621,y-.495,-6.715],5.411,.145,false);
 for(let q of [-8.244,.669])box(p,'red',s*17.195,y+.14,q,.514,.793,.933,.063);
 // NO STEP reads from behind, on the horizontal panel in aircraft mode.
 stamp(p,'た','外翼上表面',[s*20.315,y+.495,-7.784],[-90,0,180]);
}
function cowl(P,s,sideName){
 const opts={side:sideName},x=s*7.078;
 let p=P(s>0?'D9':'D8',[s*7,5,1],{...opts,joint:'斜边对准主机身，夹住内翼滑轨，顶面露出发射舱'});
 const base=dual(s,[[4.236,-.571],[10.13,5.354],[10.13,-10.441],[4.236,-10.441]]);
 const door=dual(s,[[4.578,-.625],[8.859,3.556],[8.859,-8.201],[4.578,-8.201]]);
 const roof=flat(p,'white',base,3.129,1.056,.069,[door]);
 pocket(roof,[s*9.111,3.657,-3.014],[-90,0,0],.106,8.745,.174,
   {wall:'whiteEdge',floor:'whiteEdge',radius:.033,reach:.145});
 for(let z of [1.397,-1.499,-4.499,-7.439])
  pocket(roof,[s*9.669,3.657,z],[-90,0,0],.917,.124,.179,
   {wall:'whiteEdge',floor:'whiteEdge',radius:.023,reach:.11});
 // Three rounded square shoulders, separated by narrow changes in height.
 box(p,'ceramic',s*9.577,.55,-2.399,.972,4.722,15.923,.088);
 for(let z of [-6.024,-3.009,-.081]){
    box(p,'white',s*9.764,.889,z,1.018,5.33,2.892,.089);
    box(p,'white',s*9.538,2.705,z,1.351,1.854,2.859,.078)
 }
 for(let [z,l] of [[-9.087,2.667],[3.033,2.982]])
   box(p,'white',s*9.709,.871,z,1.173,5.386,l,.075);
 box(p,'ceramic',s*9.577,-1.782,-3.942,.921,.309,10.981,.048);
 // Two short end returns alongside the mouth of the sliding pocket.
 for(let [z,l] of [[-9.853,1.227],[3.119,2.909]]){
   box(p,'white',s*9.709,-2.558,z,1.169,2.151,l,.086)
 }
 // Axial recess under the two trunnions, revealed when D12 / D13 lift.
 for(let q of [-7.503,-1.4]){
   tube(p,'ceramic',s*5.167,3.137,q,.539,.312,.841,'z',24);
   box(p,'white',s*4.593,3.059,q,.491,.981,.914,.051)
 }
 flat(p,'off',dual(s,[[4.433,-8.796],[4.433,-.097],[8.898,4.439],[9.36,4.37],[9.36,-8.796]]),1.016,.292,.063);
 p=P(s>0?'D13':'D12',[s*7,11,-3],{...opts,
   motion:[motion('missiles',hatchPin(s),'z',s*55)],
   joint:'沿机身纵向短轴翻起，盖板背面的两个发射孔随动'});
 const cap=dual(s,[[5.924,-.096],[8.514,2.408],[8.514,-7.936],[5.904,-7.936],
   [5.904,-6.921],[5.087,-6.921],[5.087,-2.065],[5.896,-2.065]]);
 flat(p,'white',cap,3.317,.683,.052);
 cyl(p,'white',s*5.167,3.137,-4.516,.226,6.704,'z',.226,24);
 cyl(p,'white',s*5.167,3.137,-4.516,.461,4.764,'z',.461,28);
 box(p,'ceramic',s*6.654,3.169,-4.468,3.487,.77,4.833,.059);
 box(p,'white',s*7.216,2.669,-4.373,2.391,.923,4.158,.061);
 for(let q of [-5.646,-3.49]){
   cyl(p,'white',7.294*s,2.664,q,.827,1.028,'y',.817,28);
   tube(p,'white',s*7.294,2.129,q,.824,.44,1.156,'y',28);
   tube(p,'off',s*7.294,1.544,q,.688,.446,.272,'y',28);
   cyl(p,'carbon',s*7.294,2.046,q,.433,.063,'y',.433,24)
 }
 stamp(p,'く','发射舱盖上表面',[s*6.852,3.658,-3.666],[-90,0,s*90]);
}
function flow(P,s,name){
 let p=P(s>0?'H37':'H36',[s*10,2,9],{side:name,inside:true,joint:'进气栅槽向前，深色叶片根部嵌入红罩'});
 const g=sub(p,[s*7.631,-.143,8.864],[0,23*s,0]);
 const wall=[[-3.033,-2.81],[-2.621,-3.29],[2.628,-3.29],[3.043,-2.831],
   [3.043,2.931],[2.698,3.246],[-2.612,3.246],[-3.033,2.971]];
 shape(g,'carbon',wall,-.167,1.12,.077);
 for(let j=0;j<4;j++){
   let x=(j-1.5)*1.458;
   side(g,'graphite',[[-.315,-3.129],[.453,-3.129],[1.196,-1.447],[1.198,-1.2],
      [.448,3.131],[-.353,3.131]],x,1.259,.064)
 }
 p=P(s>0?'H39':'H38',[s*6,0,-13],{side:name,inside:true,joint:'三孔喷口，外侧大孔在核心块状态接 H34 的定位销'});
 const duct=(x,y,r,u)=>{
    turn(p,'graphite',[s*x,y,-13.716],[0,0,1],
     [[u,.114],[u+.075,.012],[r-.125,.012],[r,.104],[r,.296],[r-.09,.426],
      [r-.095,1.321],[r-.137,1.989],[u-.111,1.967],[u-.04,1.52],[u,.411],[u,.114]],36);
    tube(p,'carbon',s*x,y,-11.88,r-.108,u,1.376,'z',32);
    tube(p,'gun',s*x,y,-12.654,r-.041,u+.071,.113,'z',32);
    cyl(p,'void',s*x,y,-10.935,r-.263,.562,'z',r-.268,28)
 };
 const holes=[[ductX,ductY,1.986,1.441],[5.83,-1.876,1.156,.682],[5.83,1.748,1.161,.692]];
 const shell=dual(s,[[4.584,-3.376],[10.299,-3.376],[10.299,2.657],[4.584,3.095]]);
 shape(p,'carbon',shell,-11.232,1.001,.066,holes.map(([x,y,,r])=>oval(r*2+.253,r*2+.253,2,30).map(([u,v])=>[s*x+u,y+v])));
 for(let q of holes)duct(...q);
 for(let sign of sides){
   tube(p,'iron',s*9.368,sign*2.352,-12.179,.456,.216,1.445,'z',20);
   cyl(p,'carbon',s*9.368,sign*2.352,-11.126,.376,.975,'z')
 }
 box(p,'iron',s*6.631,-.517,-10.338,4.075,3.826,1.483,.203);
 cyl(p,'graphite',7.339*s,-.507,-9.166,1.111,1.584,'z',1.074,22)
}
export function powerplant(P){
 const p=P('A10',[0,0,-5],{inside:true,joint:'红色主机身设有贯通翼轨，中央的两个耳座接 H41'});
 for(let s of sides){
  const fairing=dual(s,[[.957,rear],[4.004,rear],[4.004,-.211],[10.376,6.272],
     [10.792,6.049],[10.792,8.076],[4.418,10.882],[4.418,6.667],[.957,6.667]]);
  flat(p,'red',fairing,3.724,.715,.063);
  const keel=dual(s,[[2.156,rear],[10.757,rear],[10.757,8.174],[4.719,10.716],
     [4.719,5.761],[2.156,5.761]]);
  const plate=flat(p,'red',keel,-4.08,.734,.083);
  for(let k of [5.672,7.042])pocket(plate,[s*7.011,-4.447,k],[90,0,0],3.852,.177,.262,
    {wall:'crimson',floor:'maroon',radius:.05});
  // Sill under the oblique front. Red outboard return behind the dark vanes.
  box(p,'red',s*10.996,-.19,7.138,.638,8.385,2.409,.081);
  box(p,'crimson',s*7.158,-.202,6.34,6.166,7.601,.881,.068);
  box(p,'red',s*4.178,-.1,7.795,.344,7.993,3.010,.061);
  // The lower ribs are interrupted at the slide. Keep the floor
  // continuous so the side slots remain visible with the wing removed.
  box(p,'crimson',s*3.319,.871,-2.414,1.496,5.046,15.584,.084);
  box(p,'red',s*1.692,.239,-2.759,1.526,6.856,15.343,.063);
  box(p,'red',s*1.757,-3.93,-3.09,.932,.988,14.662,.108);
  box(p,'red',s*4.734,-1.269,-4.361,2.301,.768,10.168,.089);
  box(p,'crimson',s*6.375,-2.908,1.856,5.469,1.935,.614,.077);
  box(p,'red',s*3.576,-2.711,3.378,2.303,2.314,3.972,.099);
  // Journal of the aft eye of H41.
  const [,y,z]=foldPins[0];
  tube(p,'red',s*2.392,y,z,1.368,.759,1.964,'x',32);
  box(p,'red',s*2.576,y-.014,5.799,1.976,2.166,2.981,.124);
  cyl(p,'red',s*1.793,y,z,.633,3.499,'x',.608,28);
 }
 for(let z of [-8.87,1.625])box(p,'red',0,-2.376,z,3.16,2.863,1.541,.082);
 for(let s of sides){
   const name=s>0?'左':'右';
   cowl(P,s,name);outer(P,s);flow(P,s,name)
 }
 const tail=P('A9',[0,1,-21],{joint:'夹住两个三孔喷口，顶部豁口让出尾翼摆动空间'});
 const outerLoop=[[-11.146,-4.282],[-4.018,-4.282],[-4.018,-2.383],[4.018,-2.383],
    [4.018,-4.282],[11.146,-4.282],[11.146,3.616],[1.032,4.414],[1.032,1.712],
    [-1.032,1.712],[-1.032,4.414],[-11.146,3.616]];
 const ports=sides.map(s=>dual(s,[[4.393,-3.614],[10.571,-3.614],[10.571,2.923],[4.393,3.441]]));
 const bridge=shape(tail,'red',outerLoop,-12.352,2.837,.091,ports);
 for(const s of sides)pocket(bridge,[s*1.997,.826,-13.77],[0,180,0],2.835,.279,.333,
   {floor:'maroon',wall:'crimson',radius:.05});
 pocket(bridge,[0,-.461,-13.77],[0,180,0],6.169,.364,.38,{floor:'maroon',wall:'crimson',radius:.071})
}
