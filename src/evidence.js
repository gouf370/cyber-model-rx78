import {company,url,manual} from './inventory.js';
export const sources=[
 {id:'manual',name:'万代说明书库 · 557',url,note:'核对原版封面、品番、初版发行日和装配页。'},
 {id:'pdf',name:'MG Ver.2.0 原说明书',url:manual,note:'板件表和步骤图决定分件，末页三视图提供比例参照。'},
 {id:'bandai',name:'BANDAI SPIRITS',url:company,note:'核对活动内架、核心战机的收纳结构和武器配置。'},
 {id:'photo',name:'ガンプラ父ちゃん',url:'https://ganpura-t.com/mg-gundam-ver2/',note:'从正侧背实拍校正头盔、肩宽、腿肚和脚掌。'},
 {id:'bench',name:'ぷらもっち · W23',url:'https://pla-mochi.com/11-gallery/0W/W23-MG-GUNDAM-V2/',note:'装配近照显示三片联动格栅、舱门滑轨和腰部翻盖。'},
 {id:'parts',name:'Dalong · MG 111 分件',url:'https://www.dalong.net/reviews/mg/m111/m111_i.htm',note:'逐组比对装前零件和开口位置。'},
 {id:'joint',name:'Dalong · MG 111 机构',url:'https://www.dalong.net/reviews/mg/m111/m111_p.htm',note:'核对左右肩背面、步枪、火箭筒和盾背的图案及战机折叠。渗线及额外加贴仅作观察。'},
 {id:'cockpit',name:'ガンプラ ポッチ',url:'https://gunplapocchi.com/mg-gundam-ver2/',note:'核对驾驶舱两种开法、手指和足底双环。'},
 {id:'plain',name:'ガンプラの山を崩せ',url:'https://schizophonic9.com/re9/mg_gundamver2.html',note:'同版素组的白甲、透明标枪与粉红剑刃。已排除对比图里的其他版本。'},
 {id:'placement',name:'P.23 · 标记位置与正反面',url:manual+'#page=12',note:'前后两图的左边都是 I，右边都是 H。换成机体自身的左右，每块 F13 肩甲前后图案不同。另查武器反面、腿甲与盾背引线。'},
 {id:'paper',name:'同版附属贴纸与干转印实拍',url:'https://schizophonic9.com/re9/mg_gundamver2002.jpg',note:'比对箔贴、英文字母编号的干转印和平假名编号的标记贴。J 有印刷但图中没有指定位置。'},
 {id:'lens',name:'Robot Watch · 透明件和箔贴',url:'https://robot.watch.impress.co.jp/cda/column/2009/04/09/1702.html',note:'结合 P.10 确认眼框连同金色双眼、前后摄影机箔贴和下面的透明塑件。'},
 {id:'sheets',name:'随盒原纸与方格垫',url:'https://zvw35.blog.fc2.com/blog-entry-591.html',note:'分别读出标记贴、箔贴和干转印的外缘。依据旁边的网格估算印刷宽度，箔面取刀线内侧。'},
 {id:'tools',name:'gunmod88 · 分总成近照',url:'https://gunmod88.blogspot.com/2017/10/gundam-review-mg-1100-rx-78-2-gundam.html',note:'用切割垫估计头宽、足底双环、肩甲和剑柄尺寸。拍摄角度和零件离垫高度存在误差。'},
 {id:'bench2',name:'Robot Watch · 四肢与装备',url:'https://robot.watch.impress.co.jp/cda/column/2009/04/15/1711.html',note:'分步图核对肩部、膝部、盾牌背架及瞄准镜。直尺旁的 D5、D24 用于校准站姿人偶。'},
 {id:'axis',name:'SNAPFIT · 机构剖析',url:'https://snapfit.web.fc2.com/a-column/2008/a-000262.htm',note:'复查肩架、裙甲开合、双膝轴、脚踝与机翼的连动顺序。可动行程按照片估算。'},
 {id:'printmacro',name:'ptmask · 局部贴标实拍',url:'https://m.blog.naver.com/ptmask/222185974609',note:'参照胸口的 A.RAY、腹部的 RESCUE 和肩甲底行。作例另有改涂和反光膜，只采用可与原纸对上的图案。'},
 {id:'custom',name:'同版盾面加贴作例',url:'https://ameblo.jp/bunny-says/entry-12653402119.html',note:'参考盾面额外的 E.F.S.F.、肩部 WHITE BASE 和后腰标记。做旧和涂装不计入素组。'},
 {id:'scale',name:'RX-78-2 机设资料',url:'https://ja.wikipedia.org/wiki/ガンダム_(架空の兵器)',note:'仅用 18.0 米头顶高换算比例，未取得同版成品量尺数据。'}
];
export const ref=id=>sources.find(q=>q.id===id);
export const evidence={
 head:['plain','P.10 · 步骤 3','每侧五个通风孔，能从白甲开口看到 H15。面罩留两道通孔。C4 金色双眼与 C5 前后摄影机可切换箔贴。'],
 chest:['bench','P.8–9 · 步骤 2','风道、领口、上下腹甲和蓝色舱门分件。滑盖沿轨道移动，翻盖绕顶端横轴旋转。'],
 core:['joint','P.7–8 · 步骤 1','机翼先缩进再翻折，机鼻收拢时座椅换向。联动顺序参照图解，转角与行程为估算。'],
 backpack:['plain','P.9 · 步骤 2','背包双圆盖、中央盾牌挂孔、两枚小喷口和左右剑座。'],
 arm:['bench2','P.10–11、14 · 步骤 4–6','肩架转接件、双轴肘关节与腕球分开。拇指和食指独立，其余三指共用根部。握持间隙为估算。'],
 waist:['axis','P.17 · 步骤 10','六片裙甲各有内衬。按入中央红盖 A26，露出 H17 上的七道凹槽。后侧方孔可接武器挂扣。'],
 leg:['axis','P.15–16 · 步骤 8–9','大腿和胫骨分别绕两根横轴折叠。左右膝框编号不同。留意膝甲内连杆以及腿肚合缝。'],
 foot:['tools','P.14–15 · 步骤 7','脚尖、前掌和后跟可分别活动。仰视可见双环，侧面可看踝球与前后两对活塞。'],
 shield:['joint','P.20–21 · 步骤 18–19','观察窗可闭合。背后有握把、腕架、滑座和收纳步枪的挂钩。'],
 rifle:['bench','P.18–19 · 步骤 13','保留护罩侧窗、枪机、前握把和可转动的圆形镜片。'],
 napalm:['parts','P.19、22 · 步骤 14、19','两件双联件置于同一筒身，四孔前盖与吊架分开。'],
 bazooka:['bench','P.19–20 · 步骤 15、19','前后两段白色筒体、弹仓与内衬分开。收纳扣可以翻出。'],
 sabers:['plain','P.14、21 · 步骤 6、19','两支白色 D3 剑柄和两枚透明粉红 SB1-1 剑刃。剑柄可转接标枪。'],
 javelin:['plain','P.19 · 步骤 16','无色透明球由两半组成，顶部有一长三短四枚透明刃。复用背包内的一支 D3。'],
 hammer:['parts','P.20 · 步骤 17','九枚独立锤刺、两半锤体及接栓。POM 链的中段按照片估作 35 环，整段一起选取。弯曲形状为示意。'],
 accessories:['bench2','P.22 · 步骤 19','H19 接上展示架。两枚站姿人偶参照直尺照片估作约 15.5 和 15.3 mm。外购支架未计入。']
};
export const evidenceFor=key=>evidence[key.replace(/^(right|left)-/,'')];
