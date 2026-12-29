// The nine pixels in each 3x3 window sample different azimuths and
// radii. Their visibility can be combined without blurring colour, depth,
// markings or part IDs. The nearest ring is always one pixel for selection.
export function ambient(radius,dirs=8,steps=4){
 const rays=new Float32Array(9*dirs*3),first=new Float32Array(dirs*3);
 const radii=new Float32Array(9*(steps-1));
 for(let t=0;t<9;t++){
   for(let j=1;j<steps;j++){
     const f=(j+.46+(t-4)/9)/steps;
     radii[t*(steps-1)+j-1]=1+(radius-1)*Math.pow(f,1.68)
   }
   for(let d=0;d<dirs;d++){
     const j=(t*dirs+d)*3,q=(t*4)%9;
     const a=2*Math.PI*(d+(q-4)/9)/dirs;
     rays[j]=Math.cos(a);rays[j+1]=Math.sin(a);rays[j+2]=(5*q+4*d)%9
   }
 }
 for(let d=0;d<dirs;d++){
    const a=2*Math.PI*d/dirs;
    first[d*3]=Math.round(Math.cos(a));
    first[d*3+1]=Math.round(Math.sin(a));first[d*3+2]=1
 }
 return {rays,radii,first,steps,dirs,radius}
}
export function offsets(width,{rays,radii,first,steps,dirs,radius}){
 return Array.from({length:9},(_,phase)=>{
    const taps=[];
    for(let d=0;d<dirs;d++){
       const k=(phase*dirs+d)*3,index=rays[k+2]*(steps-1);
       for(let j=0;j<steps;j++){
          const r=j?radii[index+j-1]:1;
          const x=j?Math.round(r*rays[k]):first[d*3];
          const y=j?Math.round(r*rays[k+1]):first[d*3+1];
          taps.push([x,y,x+y*width,x*x+y*y,1-r/radius*.45])
       }
    }
    return taps
 })
}
