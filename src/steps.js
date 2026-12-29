import {manual} from './inventory.js';
const up=['head','chest','backpack','right-arm','left-arm','sabers'];
const down=['waist','right-leg','left-leg','right-foot','left-foot'];
const specs=[
 ['核心战机','7–8',['core'],[29,25],'将两侧发动机罩装入机身。外翼绕短轴翻起，翼根随即滑入。座椅转向后机鼻回缩下折，垂尾联动收平。','fold'],
 ['胸部与背包','8–9',['chest','backpack'],[26,9],'左右风道各装三片黄色格栅。先把短轴嵌入联动片，再合拢前后蓝甲，最后扣上背包。','vents'],
 ['头部','10',['head'],[18,4],'先将双杆 H12 装在头框下缘，依次合上面部、双炮、摄影机和头盔。把 H14 嵌入颈甲 G6，双杆收入前侧。最后装天线和额心红饰。','head'],
 ['右臂','10–11',['right-arm'],[-43,5],'上臂与前臂靠两根横轴连接。把四枚 I11 分别装到指根上，注意食指和其余三指的分件。','rightElbow'],
 ['左臂','11',['left-arm'],[39,5],'按机体自身方向识别左臂。左肘改用 I1、I4，手指末节为四枚 I10。','leftHand'],
 ['上半身合装','14',up,[18,5],'把肩甲内架嵌入 F13，再将两臂、头部装到胸部。两支 D3 剑柄插入背包的左右剑座。','leftArm'],
 ['双脚','14–15',['right-foot','left-foot'],[25,19],'脚底双环朝下，夹住前掌两根横轴。前后各有一对活塞，合上踝部护圈前可以观察伸缩。','leftCuff'],
 ['右腿','15',['right-leg','right-foot'],[-34,4],'将两段腿架装入 J15、J16，再按顺序套入大腿和胫骨外甲。最后合上膝甲与腿肚。','rightKnee'],
 ['左腿','16',['left-leg','left-foot'],[34,4],'左腿用 J13、J14 和 F7、F8。腿肚后侧形成纵向接缝，膝甲下缘保留两处开口。','leftKnee'],
 ['腰部与裙甲','17',['waist'],[-29,46],'夹住 PC2 软套，装好前后腰甲和六片裙甲。按下红色 A26，从上方看 H17 露出的横槽。','heat'],
 ['下半身合装','17',down,[23,6],'左右髋销从两侧插入腰架。将裙甲放回大腿上方，核对两脚的前后方向。','skirt'],
 ['上下机体合体','18',[...up,'core',...down],[22,7],'将折叠的核心块插入腰座，机鼻向下、座舱朝前。上半身从上方合入，蓝色翻盖位于座舱前。','combine'],
 ['光束步枪','18–19',['rifle'],[64,13],'先把枪机和握把装在一起，再套上带观察窗的护罩。枪管、瞄准镜和黄色镜片从前方装入。','scope'],
 ['步枪下挂组件','19',['rifle','napalm'],[67,7],'两组 G12 装入 G14，先装 G13，再合上 G15。按 P.22，拔下 K1，压进吊架后把两者一起装回。','scope'],
 ['超级火箭筒','19',['bazooka'],[-70,9],'用 K19 接合前后两段白色炮筒。后部弹仓容纳 K21，再安装肩托、后部喷管和上方瞄具。','bazGrip'],
 ['光束标枪','19',['javelin','sabers'],[44,6],'从背包取下一支 D3 剑柄接到长柄末端。透明球由两半合成，顶部装一枚长刃和三枚短刃。',''],
 ['高达流星锤','20',['hammer'],[25,8],'两半锤体合拢后装上九枚锤刺。塑料链的两端分别用接环连接握把和锤体。',''],
 ['盾牌','20',['shield'],[18,5],'先在白色基板装入观察窗滑盖，再扣上红色盾面和黄色徽章。背面的滑座连接握把与腕架。','visor'],
 ['装备与展示','20–22',null,[17,6],'选择手持装备，也可把盾牌移到背部。手册的展示转接件和两枚站姿人偶在“展示附件”中单独查看。','']
];
export const steps=specs.map(([name,pages,groups,angle,note,driver],i)=>{
 const page=Math.floor(parseInt(pages)/2)+1;
 return {num:i+1,name,pages,page,groups,angle,note,driver,url:manual+'#page='+page}
});
export const stepFor=n=>steps[n-1];
export const stepView=n=>stepFor(n)?.groups?.length===1?stepFor(n).groups[0]:'full';
export const upper=up,lower=down;
export const motionMin=key=>key==='head'?-100:0;
export const plans={
  head:['头部转向','右转','左转'],headPitch:['头部俯仰 · 50% 平视','低头','抬头'],hatch:['驾驶舱翻盖','闭合','翻开'],shutter:['舱门滑盖','闭合','上推'],vents:['进气格栅','收拢','打开'],
  fold:['战机折叠','飞行','核心块'],canopy:['战机舱盖','闭合','掀开'],blockDoor:['核心块内舱盖','收回','滑开'],missiles:['发射舱盖','收起','掀起'],
  heat:['耐热装置','闭合','内翻'],skirt:['前裙甲','放下','抬起'],sideSkirt:['侧裙甲','放下','抬起'],rearSkirt:['后裙甲','放下','抬起'],
  combine:['上下机体','合体','分离'],visor:['盾牌观察窗','通透','遮挡'],hooks:['背面双挂钩','收起','转出'],rail:['盾牌滑座','上端','下端'],shieldGrip:['盾牌握把','伸出','折回'],brace:['腕架方榫','直角','拉直'],bracket:['盾牌转座','腕挂向','背挂向'],
  grip:['步枪前握把','竖直','侧转'],scope:['圆形瞄准镜','正上','侧转'],rackClip:['枪身挂扣','收起','翻出'],bazGrip:['火箭筒握把','放下','侧倾'],bazClip:['收纳扣','收起','翻出'],sight:['尾部支架','立起','收平']
};
export const drivers={head:['head','headPitch'],backpack:['rightRack','leftRack','rightBell','leftBell'],chest:['hatch','shutter','vents','rightArm','leftArm'],core:['fold','canopy','blockDoor','missiles'],waist:['heat','skirt','sideSkirt','rearSkirt'],shield:['visor','rail','shieldGrip','brace','bracket','hooks'],rifle:['scope','grip','rackClip'],bazooka:['bazGrip','bazClip','sight']};
for(const tag of ['right','left']){
 const side=tag==='right'?'右':'左';
 for(const [key,name,a,b] of [['Rack','剑座','外展','空座内收'],['Bell','喷口','朝下','后倾'],['Shoulder','肩甲','贴合','上翻'],['Pitch','臂前举','放下','向前'],['Arm','臂外展','放下','抬起'],['Elbow','肘','伸展','屈曲'],['Hand','手','握拳','张开'],['Index','食指','并拢','扣姿'],['Grip','后三指','收紧','放松'],['Tilt','腕球','平直','内倾'],['Lean','腕球侧偏','平直','侧偏'],['Wrist','腕','中立','后翻'],['Twist','上臂内旋','原位','内旋'],['Out','上臂外旋','原位','外旋'],['Knee','膝','伸展','屈曲'],['Ankle','脚掌俯仰','平放','下压'],['Arch','前掌','平放','屈曲'],['Toe','脚尖','平放','上抬'],['Heel','后跟','平放','抬起'],['Cuff','踝部护圈','放下','抬起']])plans[tag+key]=[side+name,a,b];
 drivers[tag+'-arm']=[tag+'Elbow',tag+'Shoulder',tag+'Hand',tag+'Index',tag+'Grip',tag+'Wrist',tag+'Tilt',tag+'Lean',tag+'Arm',tag+'Pitch',tag+'Twist',tag+'Out'];
 drivers[tag+'-leg']=[tag+'Knee'];
 drivers[tag+'-foot']=[tag+'Cuff',tag+'Ankle',tag+'Arch',tag+'Toe',tag+'Heel'];
}
export const weapons={rifle:'光束步枪',napalm:'步枪＋下挂组件',bazooka:'超级火箭筒',saber:'单把光束军刀',dual:'双持光束军刀',javelin:'光束标枪',hammer:'高达流星锤',none:'不持武器'};
export const shields={arm:'左臂',back:'背部',none:'卸下'};
