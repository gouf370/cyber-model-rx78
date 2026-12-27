// Each demonstration is a reproducible model state, with its own reference and question.
export const flow=[
 {
  name:'确认套件版本',tag:'说明书 557',icon:'book',angle:[19,6],
  text:'先锁定 2008 年发售的 MG 1/100 Ver.2.0。核对封面、板件表与同版素组，排除其他版本的装甲分色和刻线。',
  hint:'557 是说明书库编号，封面印有 0155520，目录品番为 2028924。再版条码变化不作为换模依据。',
  sources:['manual','bandai','plain'],panels:[['refs','查看取材记录'],['guide','打开原说明书']]
 },
 {
  name:'按图拆分零件',tag:'板件与实例',icon:'tree',angle:[39,14],
  preset:{view:'head',explode:92},
  text:'把板件表和每步的引线交叉核对。每个实体分配一个实例键，重复件按机体左右或安装次序区分。试着点选露出的天线。',
  hint:'头部有 16 件。D15 是 V 形天线，两端与中段作为一件移动，额心的红色 A18 单独拆装。贴纸附着在塑料件上。',
  sources:['pdf','parts'],panels:[['ledger','板件统计'],['antenna','查看 D15']]
 },
 {
  name:'建立比例草模',tag:'毫米坐标',icon:'ruler',angle:[0,0],
  study:true,preset:{gear:false,decals:'plain'},
  text:'按 18.0 米的设定头顶高除以 100，先定足底和头顶两条基准线。将末页示意图换算到毫米坐标，用简单体块检查肩、髋、膝和踝。',
  hint:'180 mm 是推算值，量到头顶白色护罩，排除天线、剑柄和支架。可切换正面、侧面和背面检查体块。',
  sources:['pdf','scale'],panels:[['ortho','三视图对照']]
 },
 {
  name:'搭建内架与关节',tag:'局部轴心',icon:'joint',angle:[39,6],
  preset:{mode:'frame',gear:false,decals:'plain'},
  text:'分开建立大腿、膝框、小腿与脚掌。把两根膝轴分别放进局部坐标，再让脚掌跟随小腿，避免每次调整都累积旋转误差。',
  hint:'以左腿的 J13、J14 为例。调节屈膝时，两段铰链依次作用。角度是按图估算的演示范围，活塞和接合面已简化。',
  driver:'leftKnee',sources:['parts','plain'],panels:[['side','观察侧面'],['ortho','对照外甲']]
 },
 {
  name:'制作装甲与开口',tag:'实体网格',icon:'cube',angle:[28,7],
  preset:{view:'head',decals:'plain'},
  text:'用多层横截面收出头盔的圆弧，在两侧分别留出通风孔。面罩按轮廓做出双开口，黑色内框和红色内衬另建实体。',
  hint:'展开后检查外壳厚度、留白和内外侧。切到线框，可看见曲面细分和面罩边界。每个零件都有独立的装配方向。',
  sources:['photo','parts'],panels:[['burst','拆开头盔'],['mesh','查看线框']]
 },
 {
  name:'实拍比对与修形',tag:'固定机位',icon:'compare',angle:[33,6],
  preset:{view:'head',decals:'guide'},
  text:'在相同方向复拍三维模型。先排除姿势与透视差，再修正面罩折角、下巴位置和腿部接缝。换到侧后方检查改动。',
  hint:'对照窗口保留修改前后的渲染。整机三视图固定比例，局部图按相同画幅重新取景。没有同版实测尺寸，不能据此推算实体公差。',
  sources:['photo','bench','cockpit'],panels:[['compare','查看修形前后'],['ortho','整机对照']]
 },
 {
  name:'验证收纳机构',tag:'核心战机',icon:'fold',angle:[32,23],
  preset:{view:'core',stand:false},
  text:'先核对展开和收纳两端，再补入中间位置。机翼先滑入再折叠，机鼻收起时座椅换向，尾翼折入核心块。',
  hint:'把滑杆停在一半，换到侧后方检查连杆。收纳前需合上舱盖并卸下透明支架。此处为联动示意，内部仍有重叠。',
  sources:['joint','cockpit'],driver:'fold',panels:[['back','观察背面'],['mechanism','更多机构']]
 },
 {
  name:'调材质与贴花',tag:'表面处理',icon:'finish',angle:[-19,8],
  preset:{view:'chest',decals:'guide'},
  text:'从素组开始，分别加上头部箔贴、标记贴与干转印。核对肩甲前后、武器两面和盾背的方向。比较无色标枪和透明粉红剑刃时，固定视角、改变灯位，检查切面的高光和透底。',
  hint:'透明件按最前表面近似叠色，没有模拟多层折射。细小警告字以线块示意。金属反射为展示选项。',
  sources:['plain','pdf'],panels:[['marks','贴纸核对'],['recheck','修订前后'],['blade','光束军刀'],['spear','透明标枪'],['finish','外观设置']]
 },
 {
  name:'总装与复核',tag:'整机检查',icon:'check',angle:[23,9],
  preset:{explode:53},
  text:'合拢 3D 模型，核对两支剑柄、腕架、后腰挂点和盾牌，再用拆解滑杆检查各组的去向。点选任意零件即可追到装配页。',
  hint:'清单包含 364 个带板号实例、1 条塑料链和 2 个接环。替换装备、支架及人偶按需显示。内构卡扣、链节和人偶细节经过简化。',
  sources:['joint','pdf'],panels:[['assembled','合拢检查'],['report','查看复核说明']]
 }
];
export const ledger=[
 ['A',33,'多色外甲与战机'],['B',8,'蓝色胸甲及机头'],['C',11,'透明件与支架'],['D',25,'白甲、武器与人偶'],['E',38,'四肢及裙甲'],['F',22,'肩、腿和足部'],['G',23,'深色外装与下挂组件'],['H',52,'头、胸、腰和战机内构'],['I',57,'上肢、背包与盾牌内构'],['J',50,'腿、足内架'],['K',22,'步枪与火箭筒'],['PC',8,'PC-202 软套'],['HM-1',13,'流星锤'],['SB1',2,'透明粉红剑刃'],['POM',3,'塑料链与接环，无板号']
];
export const comparisons=[
 {key:'head',title:'面罩和下颏',note:'初版面罩上沿过于尖折，下巴遮住颈座。重排面罩截面并抬高下颏，保留帽檐下的眼部留白。',paths:['head-0_0','head-33_6','head-90_0','head-180_8'],views:['正面','斜前','侧面','背面'],source:'photo'},
 {key:'leg',title:'小腿前缘与膝甲',note:'初版 G8 的深色面穿出白色前甲。把主体移至 F12 后侧，重做侧边开口，收紧胫骨下段的轮廓。',paths:['left-leg-0_0','left-leg-33_4','left-leg-90_0','left-leg-180_0'],views:['正面','斜前','侧面','背面'],source:'plain'},
 {key:'foot',title:'脚跟与踝部',note:'后跟框架穿过 F3 的上缘。调整 J24 后跟铰链和上甲的相对高度，再检查仰视方向的双环。',paths:['left-foot-0_1','left-foot-36_12','left-foot-95_2','left-foot-184_11','left-foot-8_-87'],views:['正面','斜前','侧面','背面','足底'],source:'cockpit'},
 {key:'chest',title:'格栅与领口',note:'风道支架在蓝甲外露。沿 B8 开口后移内衬，收窄领口间隙，再检查舱盖和格栅的高度。',paths:['chest-0_0','chest-26_15','chest-90_0','chest-171_21'],views:['正面','斜前','侧面','斜后'],source:'bench'}
];
