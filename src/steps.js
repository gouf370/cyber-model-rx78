import {groupMap,manual} from './inventory.js';
const up=['head','chest','backpack','right-arm','left-arm','sabers'];
const down=['waist','right-leg','left-leg','right-foot','left-foot'];
const specs=[
 ['核心战机','7–8',['core'],[29,25],'将两侧发动机罩装入机身。按滑槽收起主翼，再翻折机翼和机鼻。座椅转向后，驾驶舱朝向胸前。','fold'],
 ['胸部与背包','8–9',['chest','backpack'],[26,9],'左右风道各装三片黄色格栅。先把短轴嵌入联动片，再合拢前后蓝甲，最后扣上背包。','vents'],
 ['头部','10',['head'],[18,4],'先夹合头框，压入眼件、面罩和摄影机。两半头盔锁住内构后，最后装帽檐、天线和额心红饰。','head'],
 ['右臂','10–11',['right-arm'],[-43,5],'上臂与前臂靠两根横轴连接。把四枚 I11 分别装到指根上，注意食指和其余三指的分件。','rightElbow'],
 ['左臂','11',['left-arm'],[39,5],'按机体自身方向识别左臂。左肘改用 I1、I4，手指末节为四枚 I10。','leftHand'],
 ['上半身合装','14',up,[18,5],'把肩甲内架嵌入 F13，再将两臂、头部装到胸部。两支 D3 剑柄插入背包的左右剑座。','leftArm'],
 ['双脚','14–15',['right-foot','left-foot'],[25,19],'脚底双环朝下。前后掌连杆与脚尖分段装入，最后合上踝部护圈与圆盖。','leftCuff'],
 ['右腿','15',['right-leg','right-foot'],[-34,4],'将两段腿架装入 J15、J16，再按顺序套入大腿和胫骨外甲。最后合上膝甲与腿肚。','rightKnee'],
 ['左腿','16',['left-leg','left-foot'],[34,4],'左腿用 J13、J14 和 F7、F8。腿肚后侧形成纵向接缝，膝甲下缘保留两处开口。','leftKnee'],
 ['腰部与裙甲','17',['waist'],[26,10],'合拢髋框并压住软套。前中甲中的红色耐热装置可向内翻，前、后、侧共六片裙甲分开安装。','heat'],
 ['下半身合装','17',down,[23,6],'左右髋销从两侧插入腰架。将裙甲放回大腿上方，核对两脚的前后方向。','skirt'],
 ['上下机体合体','18',[...up,'core',...down],[22,7],'将折叠的核心块插入腰座，机鼻向下、座舱朝前。上半身从上方合入，蓝色翻盖位于座舱前。','combine'],
 ['光束步枪','18–19',['rifle'],[64,13],'先把枪机和握把装在一起，再套上带观察窗的护罩。枪管、瞄准镜和黄色镜片从前方装入。','scope'],
 ['步枪下挂组件','19',['rifle','napalm'],[67,7],'将两件双联件放入筒身，合上四孔前盖，再用 G13 连接步枪下方的接口。','scope'],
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
export const plans={
  head:['头部转向','正视','左转'],hatch:['驾驶舱翻盖','闭合','翻开'],shutter:['舱门滑盖','闭合','上推'],vents:['进气格栅','收拢','打开'],
  fold:['战机折叠','飞行','核心块'],canopy:['透明舱盖','闭合','滑开'],missiles:['发射舱盖','收起','掀起'],
  heat:['耐热装置','闭合','内翻'],skirt:['前裙甲','放下','抬起'],sideSkirt:['侧裙甲','放下','抬起'],rearSkirt:['后裙甲','放下','抬起'],
  combine:['上下机体','合体','分离'],visor:['盾牌观察窗','通透','遮挡'],hooks:['背面双挂钩','收起','转出'],rail:['盾牌滑座','上端','下端'],shieldGrip:['盾牌握把','伸出','折回'],brace:['腕架卡块','伸出','折回'],
  grip:['步枪前握把','竖直','侧转'],scope:['圆形瞄准镜','正上','侧转'],rackClip:['枪身挂扣','收起','翻出'],bazGrip:['火箭筒握把','放下','侧倾'],bazClip:['收纳扣','收起','翻出'],sight:['尾部支架','立起','收平']
};
export const drivers={head:['head'],chest:['hatch','shutter','vents'],core:['fold','canopy','missiles'],waist:['heat','skirt','sideSkirt','rearSkirt'],shield:['visor','rail','shieldGrip','brace','hooks'],rifle:['scope','grip','rackClip'],bazooka:['bazGrip','bazClip','sight']};
for(const tag of ['right','left']){
 const side=tag==='right'?'右':'左';
 for(const [key,name,a,b] of [['Arm','臂外展','放下','抬起'],['Elbow','肘','伸展','屈曲'],['Hand','手','握拳','张开'],['Twist','前臂旋转','原位','旋转'],['Knee','膝','伸展','屈曲'],['Toe','脚尖','平放','上抬'],['Heel','后跟','平放','抬起'],['Cuff','踝部护圈','放下','抬起']])plans[tag+key]=[side+name,a,b];
 drivers[tag+'-arm']=[tag+'Elbow',tag+'Hand',tag+'Arm',tag+'Twist'];
 drivers[tag+'-leg']=[tag+'Knee'];
 drivers[tag+'-foot']=[tag+'Cuff',tag+'Toe',tag+'Heel'];
}
export const weapons={rifle:'光束步枪',napalm:'步枪＋下挂组件',bazooka:'超级火箭筒',saber:'单把光束军刀',dual:'双持光束军刀',javelin:'光束标枪',hammer:'高达流星锤',none:'不持武器'};
export const shields={arm:'左臂',back:'背部',none:'卸下'};

