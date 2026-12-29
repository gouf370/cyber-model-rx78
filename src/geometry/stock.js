// Adhesive relief cuts, from the vertical and horizontal glints on
// zv20 and gun13. The table uses a rectified 772 x 608 sample grid.
// Each column specifies left sample, width (mm), plus rows containing
// design, quantity, pitch (mm), top sample. Gaps between sets are real.
export const columns=[
 [50.75,5, [['あ',3,3.5,83],['い',3,3.5,246],['う',4,3,409]]],
 [151.5,4.5,[['え',4,3,49],['お',6,3,184],['か',5,3,387]]],
 [241.25,5,[['き',5,3.5,83],['く',5,3.5,336]]],
 [342.25,6,[['け',2,3,49],['こ',2,3.4,117],['さ',2,3,194],['し',3,3,306],['す',3,3,407]]],
 [460.25,6,[['せ',3,3,49],['そ',3,3,150.5],['た',2,3,298],['ち',2,3,365],['つ',2,3,433]]],
 [572.5,4.5,[['て',2,4,49],['と',2,4,140],['な',2,4,230],['に',2,3.5,320],['ぬ',2,4.4,399]]],
 [668.25,5,[['ね',1,6,49],['の',1,3.8,117],['は',3,3.8,202],['ひ',1,3.6,379],['ふ',1,3.6,420]]]
];
export const adhesive=Object.fromEntries(columns.flatMap(([left,width,list])=>
  list.map(([id,n,height,top])=>[id,{n,width,height,left,top}])));
const count={ア:1,イ:1,ウ:1,A:3,B:3,C:1,D:1,E:1,F:1,G:1,H:2,I:2,J:1,K:1,L:1,M:1,N:1,O:1};
export const quantity=id=>adhesive[id]?.n||count[id]||0;
// Position the cut relative to the ink. Remove the common registration
// shift of a photograph. Keep the offsets shared by the two examples.
// Horizontal is right, vertical is up. White-on-white edges are approximate.
const offset={せ:[.18,0],そ:[.284,0],ぬ:[0,-.256],ひ:[-.129,-.228],ふ:[-.129,-.214]};
export function cutBounds(id,[l,r,b,t]){
  const {width,height}=adhesive[id],[x,y]=offset[id]||[0,0];
  const cx=(l+r)/2+x,cy=(b+t)/2+y;
  return [cx-width*.5,cx+width*.5,cy-height*.5,cy+height*.5]
}
export function contour([l,r,b,t],v=0){
  return v?[[l+v,b],[r-v,b],[r,b+v],[r,t-v],[r-v,t],[l+v,t],[l,t-v],[l,b+v]]:
    [[l,b],[r,b],[r,t],[l,t]]
}
// Remaining clear margin in mm on trimmed copies, left/right/bottom/top.
// Fitted to each assembled location with the ink held still. These are
// estimates of a builder’s cuts, not factory tooling dimensions.
const trimmed={
 'head-d20-え':[0.2,0.15,0.2,0.41],
 'head-d19-え':[0.15,0.2,0.2,0.41],
 'chest-a20-す':[0.41,0.41,0.41,0.41],
 'chest-a20-ぬ':[0.41,0.241,0.41,0.41],
 'chest-a20-な':[0.254,0.41,0.41,0.41],
 'chest-b7-は':[0.41,0.35,0.41,0.41],
 'chest-b7-は-2':[0.3,0.41,0.41,0.41],
 'chest-b4-と':[0.41,0.35,0.41,0.41],
 'chest-b4-と-2':[0.35,0.41,0.41,0.41],
 'backpack-g10-の':[0.41,0.41,0.41,0.41],
 'waist-e15-し':[0.15,0.41,0.41,0.41],
 'right-arm-f10-お':[0.41,0.41,0.41,0.41],
 'right-arm-e2-き':[0.15,0.15,0.13,0.13],
 'right-arm-g3-す':[0.41,0.41,0.41,0.41],
 'left-arm-f10-お':[0.41,0.41,0.41,0.41],
 'left-arm-e2-き':[0.15,0.15,0.13,0.13],
 'left-arm-g4-す':[0.41,0.41,0.41,0.41],
 'right-leg-f9-に':[0.41,0.41,0.41,0.41],
 'right-leg-f12-き':[0.41,0.41,0.41,0.41],
 'right-leg-f12-そ':[0.4,0.41,0.41,0.41],
 'right-leg-e6-い':[0.15,0.15,0.13,0.13],
 'left-leg-f9-に':[0.41,0.41,0.41,0.41],
 'left-leg-f12-き':[0.41,0.41,0.41,0.41],
 'left-leg-f12-せ':[0.41,0.41,0.41,0.41],
 'left-leg-e5-あ':[0.15,0.15,0.13,0.13],
 'right-foot-a16-う':[0.41,0.41,0.41,0.41],
 'right-foot-a16-さ':[0.41,0.41,0.41,0.41],
 'right-foot-a14-つ':[0.25,0.41,0.41,0.41],
 'right-foot-a15-さ':[0.41,0.35,0.41,0.41],
 'right-foot-a15-ぬ':[0.41,0.41,0.41,0.41],
 'right-foot-a15-な':[0.41,0.41,0.41,0.41],
 'right-foot-e3-お':[0.41,0.41,0.41,0.41],
 'right-foot-f2-あ':[0.15,0.15,0.13,0.13],
 'left-foot-a16-う':[0.41,0.41,0.41,0.41],
 'left-foot-a16-け':[0.41,0.41,0.41,0.41],
 'left-foot-a14-つ':[0.41,0.3,0.41,0.41],
 'left-foot-a15-け':[0.3,0.41,0.41,0.41],
 'left-foot-e3-お':[0.41,0.41,0.41,0.41],
 'left-foot-f2-い':[0.15,0.15,0.13,0.13],
 'core-a12-た':[0.41,0.41,0.41,0.41],
 'core-d12-く':[0.15,0.15,0.13,0.13],
 'core-a11-た':[0.41,0.41,0.41,0.41],
 'core-d13-く':[0.15,0.15,0.13,0.13],
 'core-b1-こ':[0.15,0.15,0.13,0.13],
 'shield-d22-ふ':[0.41,0.41,0.41,0.41],
 'shield-d22-ひ':[0.41,0.41,0.4,0.41],
 'shield-d22-て':[0.15,0.15,0.13,0.13]
};
export function filmPlan(key,id,pigment){
 const paper=cutBounds(id,pigment),edge=trimmed[key];
 if(!edge)return {paper,bounds:paper,cut:0};
 const [l,r,b,t]=pigment,[x0,x1,y0,y1]=edge;
 return {paper,bounds:[l-x0,r+x1,b-y0,t+y1],cut:Math.min(.109,...edge)*.81}
}
