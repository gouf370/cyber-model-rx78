// Measure the baked triangles on the two sides of each fitting. These
// checks would fail if a bore were accidentally capped, reversed, made
// concentric with the wrong pin or left at a previous revision's position.
import {Ray,Vector3} from 'three';
import {byKey} from '../src/inventory.js';
import {build} from '../src/kit.js';
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
build();
const report={shafts:[],keys:[],panels:[],front:[],ankle:[],rays:0};
const a=new Vector3(),b=a.clone(),c=a.clone(),v=a.clone(),ray=new Ray();
function depth(key,origin,direction){
 report.rays++;
 ray.origin.set(...origin);ray.direction.set(...direction).normalize();
 let dist=Infinity;
 for(let m of byKey[key].node.children){
   if(m.userData.layer)continue;
   const {position:p}=m.geometry.attributes;
   for(let i=0;i<p.count;i+=3){
     a.fromBufferAttribute(p,i);b.fromBufferAttribute(p,i+1);c.fromBufferAttribute(p,i+2);
     if(ray.intersectTriangle(a,b,c,false,v))dist=Math.min(dist,v.distanceTo(ray.origin))
   }
 }
 return dist
}
const range=row=>[Math.min(...row),Math.max(...row)];
for(let leg of ['right','left'])for(let n of [-1,1]){
 const group=leg+'-leg-',cover=group+'e4-'+(n<0?1:2);
 const spindle=group+'j'+(leg==='right'?(n<0?15:16):(n<0?14:13));
 const hull=group+(n<0?'g1':'g2'),pin=group+'j10';
 const along=(key,y,z,x=0)=>x+depth(key,[n*x,y,z],[n,0,0]);
 const back=(key,y,z,x=13)=>x-depth(key,[n*x,y,z],[-n,0,0]);
 for(let [y,z] of [[-15.446,.875],[-22.936,-2.208]]){
   const radius=(key,theta,x)=>depth(key,[n*x,y,z],[0,Math.cos(theta),Math.sin(theta)]);
   const tip=back(pin,y,z),seat=along(hull,y,z),mouth=along(hull,y+1.325,z);
   const gaps=[];
   for(let i=0;i<16;i++){
     const t=i*Math.PI/8;
     for(let x of [mouth+.07,(mouth+tip)/2,tip-.341]){
       gaps.push(radius(hull,t,x)-radius(pin,t,x))
     }
   }
   report.shafts.push({pin,hull,y,z,tip,seat,mouth,insertion:tip-mouth,space:seat-tip,gaps:range(gaps)})
 }
 const theta=46*Math.PI/180,o=Math.cos(theta),s=Math.sin(theta);
 const loc=(u,v=0)=>[n*s*u+o*v,-n*o*u+s*v];
 for(let j of [-1,1]){
   const cut=back(spindle,...loc(j*2.1)),peak=back(spindle,...loc(j*2.1,.937));
   const tenon=along(cover,...loc(j*2.1)),lip=along(cover,...loc(j*2.1,.937));
   const floor=back(cover,...loc(j*2.21)),middle=back(cover,...loc(j*.93));
   report.keys.push({spindle,cover,end:j,cut,peak,tenon,lip,engaged:peak-tenon,base:tenon-cut,gap:lip-peak,floor,middle})
 }
 const plate=group+'g7';
 const lugs=[-21.906,-17.101,-12.427].map(y=>{
   const alongZ=part=>depth(part,[4.174*n,y,-15],[0,0,1]);
   const edge=alongZ(plate),shell=alongZ(hull);
   assert(Number.isFinite(edge)&&edge<shell,plate+' tab '+y);
   return edge
 });
 // Independent witness rays, 2 mm in front of each nominal rib. A
 // through window has no wall between 0 and the inside of the armour.
 const ribs=[[7.176,-22.382,-.154,1,0],[8.331,-17.321,-1.284,.998,-.056],
             [7.566,-12.22,-5.808,.756,-.655]].map(([x,y,z,dx,dz],i)=>{
   const distances=[-.103,0,.103].map(h=>depth(hull,[n*(x+2*dx),y+h,z+2*dz],[-n*dx,0,-dz]));
   if(i===1)assert(distances.every(d=>d>1.83&&d<2.18),hull+' blind seam '+distances);
   else assert(distances.every(d=>d>3.048),hull+' open seam '+distances);
   return {y,open:i!==1,probes:distances.length}
 });
 report.panels.push({plate,hull,lugs,ribs})
}
for(let leg of ['right','left']){
 const base=leg+'-leg-',front=base+'g8',pin=base+'j10',bridge=leg+'-foot-j6';
 const local=byKey[bridge].rest.clone().invert().multiply(byKey[pin].rest);
 const at=(p,d)=>depth(bridge,new Vector3(...p).applyMatrix4(local).toArray(),new Vector3(...d).transformDirection(local).toArray());
 const tip=depth(front,[0,-23.654,0],[0,0,1]);
 const inside=(x,y)=>4-depth(pin,[x,y,4],[0,0,-1]);
 const floor=inside(0,-23.654),edge=inside(1.58,-23.654);
 const slots=[];
 for(const y of [-13.61,-11.109,-8.371]){
   const mid=depth(front,[0,y,15],[0,0,-1]),wall=depth(front,[.855,y,15],[0,0,-1]);
   slots.push([mid,wall])
 }
 for(let n of [-1,1])for(let [y,z] of [[-15.528,9.796],[-6.807,10.148]]){
   slots.push([depth(front,[n*5.67,y,z],[-n,0,0]),depth(front,[n*5.67,y,z+.873],[-n,0,0])])
 }
 assert(edge-tip>1.07&&tip-floor>.245,'G8 locating blade');
 for(const [mid,wall] of slots){
   assert(!Number.isFinite(mid)&&wall>1.63&&wall<2.55,'test centre and side openings in G8');
 }
 report.front.push({front,pin,tip,floor,edge,slots:slots.map(([mid,wall])=>({clear:!Number.isFinite(mid),wall}))});
 const centre=at([0,-39,.147],[0,-1,0]),lip=at([0,-39,2.892],[0,-1,0]);
 const witness=[];
 for(const n of [-1,1]){
   // The three rungs and the two holes separating them should be visible
   // through the outer fork. Sample the void on one side of the midrib.
   const h=Array.from({length:5},(_,i)=>-41.76-i*1.031);
   for(let y of h){
     const origin=[8*n,y,1.28],axis=[-n,0,0];
     const tongue=depth(pin,origin,axis),mouth=at(origin,axis);
     witness.push({n,y,tongue,mouth})
   }
 }
 // Read back the actual distance to the last crossbar and to the
 // bottom of the seat. No ideal dimensions are used in the test.
 const tail=49-depth(pin,[0,-49,.147],[0,1,0]);
 const engagement=tail-(39+lip),gap=39+centre-tail;
 assert(engagement>5&&gap>.54&&gap<1.31,'centre blade at the bottom step');
 for(let [i,{tongue,mouth}] of witness.entries()){
   const rung=i%5%2===0;
   assert(Number.isFinite(mouth)&&Number.isFinite(tongue),'missing return behind J10');
   assert(rung?mouth-tongue>1:mouth-tongue<-.801,'ladder must alternate with the exposed back of J6')
 }
 report.ankle.push({bridge,pin,centre,lip,engagement,gap,witness})
}
assert.equal(report.front.length,2);
assert.equal(report.ankle.length,2);
for(let m of report.shafts){
 assert(m.insertion>1.5&&m.space>.24&&m.space<1.62,'pin and bore overlap');
 assert(m.gaps[0]>.096&&m.gaps[1]<.159,'two clear annuli')
}
for(let k of report.keys){
 assert(k.engaged>.515&&k.base>.127&&k.gap>.2,'keyed joint');
 assert(k.middle-k.floor>.109,'steps at both ends of E4')
}
assert.equal(report.shafts.length,8);
assert.equal(report.keys.length,8);
assert.equal(report.panels.length,4);
mkdirSync('artifacts',{recursive:true});
writeFileSync('artifacts/shin-fittings.json',JSON.stringify(report,null,2)+'\n');
console.log(report.rays,'rays on',report.shafts.length,'pins,',report.keys.length,'keys and',report.panels.length,'covers, both G8 skins and both J6 sockets');
