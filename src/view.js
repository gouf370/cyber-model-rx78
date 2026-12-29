import * as T from 'three';
import {D,V,clamp} from './geometry/tools.js';

export const angles={front:[0,0],left:[90,0],right:[-90,0],side:[90,0],rear:[180,0],top:[0,89.9],bottom:[0,-89.9],hero:[24,9]};
export function orientation(yaw,pitch){
  return new T.Matrix4().makeRotationX(pitch*D).multiply(new T.Matrix4().makeRotationY(-yaw*D));
}
// Orthographic, conservative four-plane test. Transform a box's centre
// and the absolute basis vectors of its three half-axes, not every vertex.
// The one-pixel guard also covers subpixel strokes and the edge of a tile.
export function frameTest(matrix,left,right,bottom,top){
  const m=new T.Matrix4();
  return mesh=>{
    const g=mesh.geometry;
    if(!g.boundingBox)g.computeBoundingBox();
    const {min:p,max:q}=g.boundingBox;
    const e=m.multiplyMatrices(matrix,mesh.matrixWorld).elements;
    const x=(p.x+q.x)*.5,y=(p.y+q.y)*.5,z=(p.z+q.z)*.5;
    const a=(q.x-p.x)*.5,b=(q.y-p.y)*.5,c=(q.z-p.z)*.5;
    const u=e[0]*x+e[4]*y+e[8]*z+e[12];
    const du=Math.abs(e[0])*a+Math.abs(e[4])*b+Math.abs(e[8])*c;
    if(u+du<left||u-du>right)return false;
    const v=e[1]*x+e[5]*y+e[9]*z+e[13];
    const dv=Math.abs(e[1])*a+Math.abs(e[5])*b+Math.abs(e[9])*c;
    return v+dv>=bottom&&v-dv<=top
  }
}
export function project(cam,w,h){
  let center=cam.center;
  const matrix=orientation(cam.yaw,cam.pitch).multiply(new T.Matrix4().makeTranslation(-center.x,-center.y,-center.z));
  const scale=cam.scale;
  return {matrix,scale,dx:w/2+cam.x,dy:h/2+cam.y,w,h};
}
export function visibleBounds(scene,yaw=0,pitch=0,only=null,exact=false) {
  const box=new T.Box3(),matrix=orientation(yaw,pitch),m=new T.Matrix4(),v=V(),bound=new T.Box3();
  scene.updateMatrixWorld(true);
  scene.traverseVisible(obj=>{
    if(!obj.isMesh||only&&!only(obj.userData.p))return;
    m.multiplyMatrices(matrix,obj.matrixWorld);
    if(exact){
      let a=obj.geometry.attributes.position;
      for(let i=0;i<a.count;i++)box.expandByPoint(v.fromBufferAttribute(a,i).applyMatrix4(m));
    } else box.union(bound.copy(obj.geometry.boundingBox).applyMatrix4(m));
  });
  const center=box.getCenter(V()).applyMatrix4(matrix.clone().invert());
  return {box,size:box.getSize(V()),center};
}
export function fit(scene,w,h,angle=[0,0],fill=.88,pad=[0,0,0,0],only=null,exact=true){
  let [yaw,pitch]=angle,[l,t,r,b]=pad;
  let {size,center,box}=visibleBounds(scene,yaw,pitch,only,exact);
  const scale=Math.max(.001,Math.min((h-t-b)/Math.max(.1,size.y),(w-l-r)/Math.max(.1,size.x))*fill);
  return {center,x:(l-r)/2,y:(t-b)/2,yaw,pitch,scale,box};
}
export function projectPoint(cam,v,w,h){
  const u=v.clone().sub(cam.center).applyMatrix4(orientation(cam.yaw,cam.pitch));
  return [u.x*cam.scale+cam.x+w/2,-u.y*cam.scale+cam.y+h/2,u.z];
}
export function interact(cam,dx,dy,kind,zoom=1,center=[0,0]){
  if(kind==='rotate'){cam.yaw=(cam.yaw+540-dx*.42)%360-180;cam.pitch=clamp(cam.pitch+dy*.38,-89.95,89.95)}
  if(kind==='pan'){cam.x+=dx;cam.y+=dy}
  if(kind==='zoom'){
    const old=cam.scale;
    cam.scale=clamp(cam.scale*zoom,.12,4000);
    cam.x=center[0]+(cam.x-center[0])*cam.scale/old;
    cam.y=center[1]+(cam.y-center[1])*cam.scale/old;
  }
  return cam;
}
