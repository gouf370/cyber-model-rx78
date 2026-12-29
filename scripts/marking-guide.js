// Printed callouts transcribed separately from geometry. IDs and repeats describe
// the pictured build, not all copies printed on the spare sheets. P.10 and P.23.
export const guide={
 'head-c4':'ア','head-c5':'イウ','head-d19':'え','head-d20':'え',
 'chest-b8':'かかKLO','chest-b7':'はは','chest-b4':'とと',
 'chest-a13':'こ','chest-a20':'かすぬな',
 'backpack-g10':'のうう','backpack-g11-1':'か','backpack-g11-2':'か',
 'waist-e15':'し','waist-e14':'ね',
 'left-arm-f13':'BHIく','right-arm-f13':'IHく',
 'left-arm-f10':'おそ','right-arm-f10':'おせ',
 'left-arm-e1':'あ','right-arm-e1':'い',
 'left-arm-e2':'き','right-arm-e2':'き',
 'left-arm-g4':'す','right-arm-g3':'す',
 'right-leg-f6':'し','left-leg-f8':'し','right-leg-f5':'えそ','left-leg-f7':'えせ',
 'right-leg-e6':'い','left-leg-e5':'あ','right-leg-f9':'に','left-leg-f9':'に',
 'right-leg-f12':'きそ','left-leg-f12':'きせ',
 'left-foot-a14':'つ','right-foot-a14':'つ','left-foot-e3':'お','right-foot-e3':'お',
 'left-foot-f2':'い','right-foot-f2':'あ','left-foot-a16':'うけ','right-foot-a16':'うさ',
 'left-foot-a15':'け','right-foot-a15':'さぬな',
 'core-a11':'た','core-a12':'た','core-d12':'く','core-d13':'く','core-a8':'MN','core-b1':'こ',
 'shield-d22':'ちてひふ','rifle-k20':'FA','napalm-g14':'E','bazooka-d1':'GB',
 'bazooka-k19':'C','bazooka-k8':'D','sabers-d3-1':'お','sabers-d3-2':'お'
};
// Positive X is the kit's own left side. Positive Z is the front/muzzle.
// The wing plane is viewed from above. The saber is checked in the backpack.
export const faces={
 'shield-a17-a':'+Z',
 'head-c4-ア':'+Z','head-c5-イ':'+Z','head-c5-ウ':'-Z','head-d19-え':'+X','head-d20-え':'-X',
 'chest-b8-k':'-X','chest-b8-l':'+X','chest-b8-o':'+Z','chest-a20-ぬ':'-Z','chest-a20-な':'-Z',
 'left-arm-f13-b':'+Z','left-arm-f13-h':'+Z','left-arm-f13-i':'-Z',
 'right-arm-f13-i':'+Z','right-arm-f13-h':'-Z','left-arm-f13-く':'+Y','right-arm-f13-く':'+Y',
 'left-leg-f12-せ':'+X','right-leg-f12-そ':'-X','left-arm-f10-そ':'+X','right-arm-f10-せ':'-X',
 'left-leg-e5-あ':'-Z','right-leg-e6-い':'-Z','left-foot-f2-い':'-Z','right-foot-f2-あ':'-Z',
 'left-arm-e1-あ':'+X','right-arm-e1-い':'-X','left-leg-f7-せ':'+X','right-leg-f5-そ':'-X',
 'waist-e14-ね':'-Z','waist-e15-し':'+X','right-foot-a15-な':'+X','right-foot-a15-ぬ':'+X',
 'left-foot-a15-け':'+X','right-foot-a15-さ':'-X','core-a11-た':'+Y','core-a12-た':'+Y',
 'core-d12-く':'+Y','core-d13-く':'+Y','core-a8-n':'+X','core-a8-m':'-X','core-b1-こ':'+X',
 'rifle-k20-f':'+X','rifle-k20-a':'-X','napalm-g14-e':'+X','bazooka-k19-c':'+X',
 'bazooka-d1-b':'-X','bazooka-d1-g':'+X','bazooka-k8-d':'+X','sabers-d3-1-お':'+Z','sabers-d3-2-お':'+Z',
 'shield-d22-ひ':'-Z','shield-d22-ふ':'-Z','shield-d22-ち':'-Z','shield-d22-て':'-Z','backpack-g10-の':'-Z'
};
// Remaining call-outs. The axes here are coarse outward directions for
// the assembled subgroups, not measured inclinations of the kit.
for(const [axis,marks] of Object.entries({
 '+Z':'chest-a13-こ chest-a20-か chest-a20-す chest-b8-か chest-b8-か-2 right-arm-f10-お left-arm-f10-お right-leg-f5-え left-leg-f7-え right-leg-f12-き left-leg-f12-き right-foot-e3-お left-foot-e3-お',
 '-Z':'right-arm-e2-き left-arm-e2-き right-leg-f6-し left-leg-f8-し right-leg-f9-に left-leg-f9-に right-foot-a16-う left-foot-a16-う',
 '+X':'chest-b7-は-2 chest-b4-と-2 backpack-g10-う-2 backpack-g11-2-か left-arm-g4-す left-foot-a16-け left-foot-a14-つ',
 '-X':'chest-b7-は chest-b4-と backpack-g10-う backpack-g11-1-か right-arm-g3-す right-foot-a16-さ right-foot-a14-つ'
}))for(const key of marks.split(' '))faces[key]=axis;
