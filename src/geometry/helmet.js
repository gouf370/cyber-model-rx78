// MG 2.0, D19 / D20. Sections estimated from the front and side with
// respect to D17, D18 and the back of C5. Local dimensions pre head datum.
import {sub,shape,oval,polyhedron,clamp} from './tools.js';
import {between,mix,spline,panel,turn} from './panels.js';
import {pocket} from './pocket.js';
import {crown} from './helmet-profile.js';
import {stamp} from './marks.js';

// [bottom, top, lateral distance from centre, clear width]. Low to high.
// In the front and oblique pairs (kg3/4, sg23/25) the bottom two mouths
// are deeper. The third sits on the fold of the cheek.
export const aperture=[
 [-8.03,-6.555,7.865,1.32],[-5.938,-4.444,7.88,1.422],
 [-3.725,-2.719,8.019,1.354],[-1.977,-.799,8.149,1.397],[-.249,.831,8.082,1.344]];
const lower=-8.748,upper=1.416,margin=.074;
const row=(i,k=0)=>2+i*6+k;
const levels=[lower,lower+.103,...aperture.flatMap(([l,h])=>
  [l-margin,l+.044,mix(l,h,.353),mix(l,h,.647),h-.044,h+margin]),upper-.105,upper];
const profile=[
  // Outer edge X, Z and the inner bend. The step at -4 is shared
  // by the side, the inside return and the third opening.
  [lower,8.903,4.844,6.478,5.934],
  [-7.318,9.295,5.082,6.532,6.048],
  [-5.224,9.605,5.254,6.608,6.232],
  [-4.311,9.679,5.386,6.58,6.353],
  [-3.96,9.697,5.36,6.583,6.311],
  [-3.72,9.715,4.881,6.668,5.706],
  [-2.759,9.667,4.345,6.845,5.151],
  [-2.049,9.624,3.791,6.89,4.572],
  [-.921,9.511,3.808,6.892,4.68],
  [.329,9.298,3.708,6.864,4.57],
  [upper,9.061,3.905,6.743,4.489]
];
const points=spline(profile,6,.369);
function cheek(y){
 const j=Math.max(1,points.findIndex(([v])=>v>=y-1e-7));
 const a=points[j-1],b=points[j];
 const [,x,z,innerX,innerZ]=between(a,b,clamp((y-a[0])/(b[0]-a[0])));
 return {x,z,innerX,innerZ}
}
const section=(y,u,s)=>{
 const {x,z,innerX,innerZ}=cheek(y);
 const end=y===lower||y===upper;
 return [s*(mix(innerX,x,u)-(end?.055:0)*u),y,mix(innerZ,z,u)+.211*u*(1-u)+(end?.023*u-.035:0)]
};
function atX(y,x,s){
 const k=cheek(y);
 return section(y,(x-k.innerX)/(k.x-k.innerX),s)
}
export function liners(p,s){
 // Each of H15's grey ribs has its own shallow horizontal groove.
 // Leave the backing dark at the inside edge of the two lower ports.
 const back=([x,y,z])=>[x,y,z-.43];
 for(let [i,[l,h,c,w]] of aperture.entries()){
   const z=atX((l+h)*.5,c,s)[2]-1.03;
   const centre=mix(l,h,i===0?.56:.478);
   const pad=(y,t,lift=0,inset=0)=>{
     const x=mix(c-w*.665+inset,Math.min(cheek(y).x-.549,c+w*(i===2?.527:.548)),t);
     const a=atX(y,x,s);
     return [x*s,y,mix(a[2]-1.042,z,.36)+lift]
   };
   const path=(ys,f)=>{
     const grid=ys.map(([y,v,i])=>[0,.07,.56,1].map(t=>pad(y,t,v+(t>0?0:-.078),i)));
     panel(p,f,grid,{flip:s>0,back})
   };
   path([[l-.17,-.171],[l,0],[centre,0],[h,0],[h+.128,-.117]],'rubber');
   const edge=i<2?.128:.068,gap=i===2?.056:.082;
   for(let [a,b] of [[l-.051,centre-gap],[centre+gap,h+.023]]){
     path([[a,.022,edge+.032],[a+.035,.154,edge],[a+.089,.194,edge],
        [b-.092,.195,edge],[b-.032,.169,edge],[b,.021,edge+.021]],'steel')
   }
 }
 // On the unarmoured frame the ribs do not end at the front face.
 // A deep curved block sits behind them and wraps around to H16.
 const bands=[
    [-8.201,7.679,3.74],[-8.072,7.879,3.831],[-7.812,8.023,3.992],
    [-7.368,8.125,4.163],[-6.352,8.274,4.298],[-5.795,8.336,4.343],
    [-4.432,8.394,4.556],[-4.057,8.421,4.502],[-3.802,8.416,4.043],
    [-3.092,8.39,3.658],[-2.605,8.417,3.048],[-2.172,8.405,2.831],
    [-1.95,8.381,2.765],[-1.121,8.342,2.742],[.197,8.209,2.718],
    [.977,8.049,2.673],[1.063,7.881,2.576],[1.135,7.634,2.414]
 ];
 const block=spline(bands,2,.341).map(([y,x,z])=>{
   const u=6.291,a=clamp((y+.033)/2.09),b=clamp((-y-6.877)/1.199);
   const v=mix(.122,1.465,b**2);
   return [[u,z+.277],[x-.48,z+.199],[x-.143,z+.131],[x-.035,z+.031],
       [x,z-.139],[x-.212,mix(v,z,.457)],[x-.457,v+.153],[x-.523,v+.073],
       [x-.741,v+.029],[u+.234,v],[u,v+.058]].map(([k,r])=>[s*(k-.074*a),y,r])
 });
 panel(p,'graphite',block,{flip:s>0,back:([x,y,z],i,j)=>{
    const a=block[i][0],b=block[i].at(-1);
    return [s*6.047,y,mix(a[2]-.547,b[2]+.164,j/10)]
 }});
 const posts=levels.slice(0,-2).map(y=>{
   const {innerX:k,innerZ:z}=cheek(y);
   return [[s*6.109,y,.903],[s*6.569,y,1.133],
      [s*(k+.73),y,z-1.54],[s*(k+.427),y,z-1.22],[s*(k+.122),y,z-1.364]]
 });
 panel(p,'graphite',posts,{flip:s<0,back:([x,y,z])=>[x-.196*s,y,z-.267]})
}
// A continuous outer arc from the rear parting plane to the grille. Both
// surfaces terminate on the same sampled boundary, including the dogleg.
function skirt(p,s){
 // Three circumferential traces. The lip beside D14 steps up, sweeps
 // down to the ear, then folds over the front louvres. In the underside
 // the shell returns to a low point close to the ear, not at the seam.
 // x,z at mid-height, upper x,z,y and lower x,z,y. kg5, kg6, sg24.
 const guide=[
   [.026,-8.478, .026,-7.754,3.251, .026,-7.628,-9.781],
   [.255,-8.477, .255,-7.761,3.247, .255,-7.627,-9.783],
   [1.23,-8.418, 1.208,-7.713,3.245, 1.201,-7.564,-9.798],
   [2.242,-8.29, 2.147,-7.611,3.241, 2.131,-7.452,-9.811],
   [2.306,-8.277, 2.217,-7.603,3.414, 2.191,-7.445,-9.815],
   [2.498,-8.234, 2.3,-7.425,5.211, 2.393,-7.414,-9.817],
   [2.731,-8.175, 2.424,-7.361,5.468, 2.559,-7.386,-9.832],
   [4.563,-7.604, 4.259,-6.782,5.282, 4.362,-6.938,-9.915],
   [6.708,-6.51, 6.119,-5.776,4.781, 6.19,-6.084,-10.214],
   [7.824,-5.434, 7.143,-4.575,4.406, 6.805,-5.332,-10.319],
   [8.882,-3.888, 8.154,-3.145,3.914, 7.705,-3.781,-10.041],
   [9.524,-2.172, 8.761,-1.612,3.308, 8.544,-2.151,-9.658],
   [9.782,-.302, 9.113,.259,2.692, 9.047,-.25,-9.323],
   [9.717,1.499, 9.241,1.831,2.182, 9.216,1.4,-9.283],
   [9.666,2.846, 9.177,3.023,1.751, 9.212,2.753,-9.116],
   [9.64,4.604, 9.103,3.562,1.431, 9.119,3.901,-8.626]
 ];
 const arc=spline(guide,3,.481);
 const angle=j=>Math.atan2(arc[j][0],-arc[j][1]);
 const rows=levels.map((y,i)=>{
   const out=cheek(y);
   const lip=i===0||i===levels.length-1;
   const a=clamp((y+3.23)/(3.23+levels.at(-1))),b=clamp((-3.23-y)/(-lower-3.23));
   return arc.map(([x,z,u,v,h,q,r,g],j)=>{
     let xp=x+(u-x)*a**1.91+(q-x)*b**1.86;
     let zp=z+(v-z)*a**1.87+(r-z)*b**1.97;
     // Fold the lower edge of the window into the shell without
     // carrying its two vertical break lines down the whole back.
     const roof=Math.max(h,5.599-.0152*x*x-.45*clamp((x-3.7)/1.39));
     const zone=clamp((30-j)/9),f=zone*zone*(3-2*zone);
     let yp=y+(mix(h,roof,f)-levels.at(-1))*a**1.23+(g-lower)*b**1.36;
     yp+=(h-roof)*f*clamp((y+.51)/1.952);
     // Sample one continuous superellipse at each actual row height.
     // Interpolating three unrelated angular arcs would leave a series
     // of point reflections under the rear slit.
     const da=clamp((yp+3.17)/8.746),db=clamp((-3.17-yp)/7.155);
     const round=clamp((1.48-z)/1.5);
     const shape=round*round*(3-2*round);
     const n=2.134,scale=((x/9.791)**n+(Math.abs(z)/8.474)**n)**(-1/n);
     const lateral=(x/9.791)**2;
     const X=9.791-(.614+.663*lateral)*da**2-.754*db**2;
     const Z=8.474-.969*da**2-.948*db**2;
     xp=mix(xp,x*X*scale/9.791,shape);
     zp=mix(zp,z*Z*scale/8.474,shape);
     const t=clamp((j-34)/(arc.length-1-34));
     xp=mix(xp,out.x,t**2);
     // Bring the last arc to the actual edge as one smooth offset.
     // Independent easing at each vertex used to curl the penultimate
     // column past the edge where the cheek steps back.
     const end=arc.at(-1),top=end[1]+(end[3]-end[1])*a**1.87+(end[6]-end[1])*b**1.97;
     zp+=(out.z-top)*t*t*(3-2*t);
     yp=mix(yp,y,t**4.32);
     let ang=angle(j);
     if(lip){
       xp-=.063*Math.sin(ang);
       zp+=.063*Math.cos(ang)
     }
     const gap=j===0?.013:j===1?.01:0;
     return [s*(xp+gap),yp,zp+gap*1.06]
   })
 });
 const inner=([x,y,z],i,j)=>{
   const theta=angle(j),t=clamp((j-29)/(arc.length-1-29));
   // Around D14 the lining turns almost straight forwards. A fixed
   // offset in X would cross the narrow, rising rim at the window.
   const relief=clamp((25-j)/7)*clamp((y+.29)/2.41);
   const wx=mix(.741-.356*t,.108,relief);
   return [s*Math.max(.024,Math.abs(x)-wx*Math.sin(theta)),y+(i===0?.054:i===rows.length-1?-.054:0),z+.74*Math.cos(theta)]
 };
 const shell=panel(p,'white',rows,{flip:s<0,back:inner});
 const slit=[s*7.819,-2.008,-5.343],angleZ=[0,s*130.8,0];
 pocket(shell,slit,angleZ,2.944,.263,.245,{wall:'off',floor:'off',radius:.082,reach:.755,
    stations:[[.975,.782,.34],[.94,.534,1]]});
 // The back of this thin wall is the same colour. Keep the adhesive
 // and both rows on its outermost arc, above the recessed line.
 stamp(p,'え',s>0?'左后盔缝上方':'右后盔缝上方',[s*7.832,-1.25,-5.312],[1,130.8*s,0],{base:['white'],depth:.24});
 // All four edges of a port return into the shell. At the outside edge
 // of the grille the cheek shares its vertices with the skirt.
 const face=levels.map((y,i)=>{
   const {innerX,x}=cheek(y),g=clamp(Math.floor((i-2)/6),0,4);
   const [l,h,c,w]=aperture[g];
   const bias=g<2?-.041:g===2?.081:g===3?.017:-.065;
   const t=clamp((y-l)/(h-l))-.5;
   const centre=c+bias*t;
   const a=centre-w/2-margin-.04*t,b=centre+w/2+margin+.123+.04*t;
   return [innerX,mix(innerX,a,.45),a,a+.124,mix(a,b,.5),b-.124,b,mix(b,x,.6),x]
       .map(u=>atX(y,u,s))
 });
 for(const [i,line] of face.entries())line[8]=rows[i].at(-1);
 const shellBack=face.map((line,i)=>line.map(([x,y,z],j)=>
    j===8?inner([x,y,z],i,arc.length-1):[x-s*.123,y,z-.611]));
 // Taper the short unpierced bands to the rim. The two lines
 // bounding each port are retained at their own actual widths.
 for(const [i,line] of shellBack.entries()){
   if(i<2||i>=32){
     for(let j=1;j<=6;j++)line[j]=between(line[0],line[8],[0,.119,.259,.332,.556,.798,.901][j]);
   }
   line[7]=between(line[6],line[8],.58);
 }
 const hole=(i,j)=>i>=2&&i<32&&(i-2)%6<5&&j>=2&&j<6;
 panel(p,'white',face,{flip:s>0,hole});
 panel(p,'white',shellBack,{flip:s<0,hole});
 for(let g=0;g<5;g++){
   const outline=[[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[5,3],[5,4],[5,5],
     [5,6],[4,6],[3,6],[2,6],[1,6],[0,6],[0,5],[0,4],[0,3],[0,2]];
   const band=(depth,edge,nick)=>outline.map(([k,j])=>{
      const i=row(g,k);
      let [x,y,z]=between(face[i][j],shellBack[i][j],depth);
      const h=k===0?1:k===5?-1:0,dir=j===2?1:j===6?-1:0;
      const t=edge+Math.abs(dir*h)*nick;
      return [x+s*dir*t,y+h*t,z]
   });
   const rim=[band(0,0,0),band(.032,.039,.008),band(.108,margin,.018)];
   const returns=[rim[2],band(.84,margin,.021),band(.948,.056,.018),band(1,0,0)];
   panel(p,'white',rim,{flip:s<0});
   panel(p,'ceramic',returns,{flip:s<0})
 }
 // Fold the eye cutout into a nearly vertical lower cheek. The corner
 // around the outside of D17 turns once more to seat the grey louvres.
 // Tangent changes are confined to the short chamfers beside each edge.
 const cheekPlate=levels.map((y,i)=>{
   const d=clamp((y+3.178)/2.071),e=clamp((y-.416)/1.0),a=clamp((-y-6.763)/1.985);
   const x=4.176+1.011*d-.068*e;
   const z=8.953-1.735*d+.029*e-.086*Math.max(0,-y-3.06);
   const u=6.019-.217*a+.073*d,v=z-.551+.337*d;
   const [q,t,r]=face[i][0],k=Math.abs(q);
   const h=y-.93*a-.77*e,low=.949*a+.677*e;
   const edge=i===0||i===levels.length-1?.071:0;
   const pts=[
     [x,h,z-.059],[x+.061,h,z+.003],[x+.141,h-.042*a,z-.012],
     [u-.138,y-low+.057*a,v+.037],[u-.056,y-low+.023*a,v+.013],[u,y-low,v-.035],
     [u+.026,y-low,v-.103],
     [k-.276,t-1.366*a-.36*e,r+.429],[k-.167,t-1.262*a-.125*e,r+.157],
     [k-.06,t-.716*a-.047*e,r+.058],[k,t,r]
   ];
   return pts.map(([m,b,n],j)=>[s*m,b,n-edge*clamp((9-j)/5)])
 });
 const plateInside=cheekPlate.map((line,i)=>{
   const [k,y,z]=line.at(-1),[x,h,v]=line[0],f=Math.abs(x);
   const b=clamp((-y-6.53)/2.2),d=clamp((y+3.183)/2.083);
   return line.map(([u,a,w],j)=>{
     if(j===10)return shellBack[i][0];
     const t=j/10,r=clamp((j-2)/8);
     const width=Math.abs(k)-.123-f;
     return [s*(f+width*t),mix(h,y,r)-.713*b*Math.sin(t*Math.PI)+.063*b,mix(v-.953+.187*d,z-.611,r)-.748*Math.sin(r*Math.PI)]
   })
 });
 panel(p,'white',cheekPlate,{flip:s>0,back:plateInside});
 // Bridge both ends of the grille. Every return references the outer
 // edge of the skirt rather than terminating at a guessed corner.
 const bridge=(k,top)=>{
   // Interpolate both skins from their own edge curves. This keeps the
   // underside clear of the last row of ports.
   const rim=rows.at(k).slice(-7).reverse(),start=face.at(k);
   const grid=rim.map(([u,y,z],i)=>{
     const t=i/(rim.length-1);
     const a=top?[s*6.856,1.708,2.728]:[s*6.407,-9.476,2.963];
     const b=top?between(start[0],a,t):[start[0],[s*6.439,-9.368,5.806],
       [s*6.321,-10.018,5.512],[s*6.197,-10.304,4.942],
       [s*6.219,-10.23,4.249],[s*6.31,-9.798,3.538],a][i];
     return start.map((p,j)=>{
       const f=j/(start.length-1);
       const corner=between(b,[u,y,z],f);
       const offset=between(start[0],start.at(-1),f);
       return corner.map((v,q)=>v+(p[q]-offset[q])*(1-t))
     })
   });
   const inset=grid.map((line,i)=>line.map((_,j)=>{
     if(!i)return shellBack.at(k)[j];
     const t=j/(line.length-1),u=i/(grid.length-1);
     const edge=shellBack.at(k),a=edge[j],b=between(edge[0],edge.at(-1),t);
     const back=inner(rim[i],top?rows.length-1:0,arc.length-1-i);
     const [ox,oy,oz]=grid[i][0];
     const corner=between([ox-s*.123,oy+(top?-.192:.254)*u,oz-.611+.377*u],back,t);
     return corner.map((v,d)=>v+(a[d]-b[d])*(1-u))
   }));
   panel(p,'white',grid,{flip:top?s>0:s<0,back:inset});
   if(!top){
     const r=cheekPlate[0].slice(-4).reverse(),b=plateInside[0].slice(-4).reverse();
     const rim=grid.slice(1,4).map(l=>l[0]),inside=inset.slice(1,4).map(l=>l[0]);
     const pts=r.concat(rim,b,inside);
     const skin=[[0,1,4],[1,2,5,4],[2,3,6,5]];
     const heel=[[3,10,13,6]];
     const fwd=skin.concat(skin.map(f=>f.map(k=>k+7).reverse()),heel);
     polyhedron(p,'white',pts,s>0?fwd:fwd.map(q=>q.reverse()),47)
   }
 };
 bridge(0,false);bridge(-1,true);
}
function dome(p,s){
 const skin=crown.map(line=>line.map(([x,y,z])=>[s*x,y,z]));
 const shell=panel(p,'white',skin,{flip:s<0,back:([x,y,z],i)=>{
   const v=clamp(i/6);
   return [s*Math.max(2.201,Math.abs(x)*.927),y-.056-.458*v,z*.941]
 }});
 // Both mouths have a drawn-in rim, open through the lining.
 const where=[s*5.123,4.301,6.741],angles=[-2,12*s,0,'YXZ'];
 const common={wall:'white',through:true,softWall:true,reach:3.79,profile:oval(3.631,2.184,2,44)};
 pocket(shell,where,angles,3.631,2.184,1.227,{...common,stations:[
    [.881,.973,.051],[.748,.932,.19],[.67,.9,.414],[.596,.868,.693],[.579,.861,1]]});
 pocket(shell.lining,where,angles,3.631,2.184,1.227,{...common,stations:[[.579,.861,1]]});
}
export function helmet(p,s){
 skirt(p,s);dome(p,s)
}
// D16, step 3(2). The closed end sits behind the light guide. The
// two nozzles share a curved yoke, with a small notch at its rear.
export function guns(p){
 const flat=sub(p,[0,4.166,0],[90,0,0]);
 const outside=spline([[1.955,-2.839],[2.561,-2.731],[3.808,-2.263],
   [4.679,-1.466],[5.037,-.647],[5.104,.127],[5.113,.793]],3,.479);
 const inside=spline([[3.121,1.826],[3.07,1.026],[2.718,.162],
   [2.069,-.501],[1.164,-.902],[.578,-.994],[0,-1.017]],3,.493);
 const half=[[0,-2.514],[1.716,-2.514],[1.763,-2.804],...outside,
    [5.251,.848],[5.253,4.241],[3.264,4.228],[3.113,4.111],...inside];
 const trace=half.concat(half.slice(1,-1).reverse().map(([x,z])=>[-x,z]));
 shape(flat,'white',trace,0,1.174,.052);
 for(let s of [-1,1]){
   // On the unpainted assembly the circular ends are pale, without
   // the drilled centre visible in some finishing articles.
   turn(p,'white',[s*5.003,4.271,0],[0,0,1],[[0,2.58],[.709,2.58],[.748,2.653],
    [.773,6.289],[.771,6.408],[.751,6.509],[.707,6.575],[.654,6.625],
    [.594,6.655],[.505,6.661],[0,6.661]],36)
 }
}
