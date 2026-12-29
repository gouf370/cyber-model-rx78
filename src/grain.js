// Tiny variations in the satin response, in the part's own rest coordinates.
// Their scale and strength are estimates. Fade out separately by projected
// sampling density. No texture on printed type, film, wireframe or clear parts.
const coarse=13.8,fine=32.24;
const fade=q=>q<=.74?0:q>=2.24?1:((q-.74)/1.5)**2*(3-2*(q-.74)/1.5);
function cell(x,y,z){
  let n=Math.imul(x,1619)+Math.imul(y,31337)+Math.imul(z,6971);
  n=Math.imul(n^(n>>>16),0x45d9f3b);
  n=Math.imul(n^(n>>>16),0x45d9f3b);
  return (n>>>16)/32767.5-1
}
const mix=(x,y,f)=>x+(y-x)*f;
const smooth=f=>f*f*(3-2*f);
function lattice(x,y,z,s){
  x*=s;y*=s;z*=s;
  const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z);
  const u=smooth(x-i),v=smooth(y-j),w=smooth(z-k);
  return mix(
    mix(mix(cell(i,j,k),cell(i+1,j,k),u),mix(cell(i,j+1,k),cell(i+1,j+1,k),u),v),
    mix(mix(cell(i,j,k+1),cell(i+1,j,k+1),u),mix(cell(i,j+1,k+1),cell(i+1,j+1,k+1),u),v),w)
}
export function response(a,j,b,u,v,px){
  const low=fade(px/coarse);
  if(!low)return 0;
  const high=fade(px/fine);
  const x=a[j]*b+a[j+3]*u+a[j+6]*v,y=a[j+1]*b+a[j+4]*u+a[j+7]*v,z=a[j+2]*b+a[j+5]*u+a[j+8]*v;
  return .73*low*lattice(x,y,z,coarse)+(high?high*lattice(x,y,z,fine):0)
}
export const grainGL=`
float cell(ivec3 q){
  uint n=uint(q.x)*1619u+uint(q.y)*31337u+uint(q.z)*6971u;
  n=(n^(n>>16u))*0x45d9f3bu;
  n=(n^(n>>16u))*0x45d9f3bu;
  return float(n>>16u)/32767.5-1.;
}
float lattice(vec3 p){
  ivec3 q=ivec3(floor(p));
  vec3 a=fract(p);
  a=a*a*(3.-2.*a);
  return mix(
    mix(mix(cell(q),cell(q+ivec3(1,0,0)),a.x),mix(cell(q+ivec3(0,1,0)),cell(q+ivec3(1,1,0)),a.x),a.y),
    mix(mix(cell(q+ivec3(0,0,1)),cell(q+ivec3(1,0,1)),a.x),mix(cell(q+ivec3(0,1,1)),cell(q+ivec3(1)),a.x),a.y),a.z);
}
float response(vec3 p,float px){
  vec2 f=smoothstep(.74,2.24,px/vec2(${coarse},${fine}));
  if(f.x==0.)return 0.;
  return .73*f.x*lattice(p*${coarse})+(f.y==0.?0.:f.y*lattice(p*${fine}));
}
`;
