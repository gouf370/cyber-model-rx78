// Additional reflection cards for the polished aluminium under the coloured
// lacquer. The direction is in the same studio as the larger light boxes.
// The bright edge follows the bent plastic and the lamp, never the screen.
const band=t=>1/(1+t*t*t*t);
const fade=t=>Math.min(1,Math.max(0,t));
export function cards(x,y,z,texture){
 const u=x+texture*.0066,v=z+texture*.0097;
 const side=band(23*(.286*u+.958*v))*fade(-3*x);
 const bounce=band(27*(u+.037*v))*fade(3*z);
 const rim=band(24.2*(.045*u-.999*v))*fade(3*x);
 const fill=band(9.8*(.658*u+.753*v))*fade(-2*z);
 const wall=band(6.7*(.806*u-.592*v))*fade(2*z);
 const left=band(5.4*(.365*u-.931*v))*fade(-2*x);
 return (side+.91*bounce+.39*rim+.5*fill+.255*wall+.184*left)*band(1.72*(y-.034))
}
export const cardsGL=`
float cards(vec3 r,float t){
  float u=r.x+t*.0066,v=r.z+t*.0097;
  float side=band(23.*(.286*u+.958*v))*clamp(-3.*r.x,0.,1.);
  float bounce=band(27.*(u+.037*v))*clamp(3.*r.z,0.,1.);
  float rim=band(24.2*(.045*u-.999*v))*clamp(3.*r.x,0.,1.);
  float fill=band(9.8*(.658*u+.753*v))*clamp(-2.*r.z,0.,1.);
  float wall=band(6.7*(.806*u-.592*v))*clamp(2.*r.z,0.,1.);
  float left=band(5.4*(.365*u-.931*v))*clamp(-2.*r.x,0.,1.);
  return (side+.91*bounce+.39*rim+.5*fill+.255*wall+.184*left)*band(1.72*(r.y-.034));
}
`;
