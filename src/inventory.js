// MG RX-78-2 Ver.2.0. One key for each place on the runners, not for each triangle.
// Columns: step, substep(s), printed page, part number + optional multiplicity + short label.
export const groups = [];
export const parts = [];
export const byKey = {};
export const groupMap = {};
export const manual = 'https://manual.bandai-hobby.net/pdf/557.pdf';
export const url = 'https://manual.bandai-hobby.net/menus/detail/557';
export const company = 'https://www.bandaispirits.co.jp/products/search/detail.php?prd_id=4543112555205000&grp_id=5325';
export const normalizeCode = s => String(s).toUpperCase().replace(/[\s·.－—\-_/]/g,'').replace(/^([A-K])0+(?=\d)/,'$1');
function mod(key,name,en,angle,dir,tags,side='') {
  let m = {key,name,en,angle,dir,tags,side,parts:[],gear:tags.includes('装备'),extra:tags.includes('附件')};
  groups.push(m); groupMap[key]=m;
  return function row(step,sub,print,items) {
    for(const word of items.split(/\s+/).filter(Boolean)){
      let [id,title]=word.split(':');
      let [raw,ct]=id.split('*');
      let code=raw.startsWith('POM')?'':raw;
      const count=+(ct||1);
      for(let j=1;j<=count;j++){
        let unit=key+'-'+raw.toLowerCase().replace(/[^0-9a-z]+/g,'-')+(count>1?'-'+j:'');
        let part={key:unit,group:key,code,raw,side,name:title+(count>1?' '+j:''),index:j,count,step,sub,print,page:Math.floor(print/2)+1,
          inside:/^(H[0-9]|I|J|PC|K)/.test(code), effect:raw.startsWith('SB')||/^C[6789]/.test(raw),
          ref:'557 · p.'+print+' · '+step+(sub?'〈'+sub+'〉':''),joint:'按装配图嵌合，接合面简化',dir:[0,0,1]};
        m.parts.push(part);parts.push(part);byKey[unit]=part;
      }
    }
  }
}
let row=mod('head','头部','HEAD', [17,5],[0,47,3],'头盔 V形天线 传感器 面罩');
row(3,1,10,'H15:头部前框 H16:头部后框 H12:颈部双缸 C4:双眼透明件 A19:面部红色内衬 D17:面罩');
row(3,2,10,'D16:头部火神炮 C5:前后主摄影机 D14:头顶护罩 D20:右头盔 D19:左头盔 D18:帽檐');
row(3,3,10,'H14:颈部球轴 G6:颈部护套 D15:V形天线 A18:额心红饰');
row=mod('chest','胸部与座舱','TORSO',[24,10],[0,20,1],'躯干 胸甲 驾驶舱 进气口');
row(2,1,8,'H9:胸部主框 H30*2:滑槽座');
row(2,2,8,'H13*2:肩部连杆环头 H22:右肩缸体 H28:右肩活塞 H29*2:外侧连杆 H25:右肩接头 H23:左肩缸体 H27:左肩活塞 H24:左肩接头');
row(2,3,9,'H7:胸前横梁 H2:右风门联片 A25*3:右进气格栅 H4:右外侧轴架 H5:右风道 H1:左风门联片 A24*3:左进气格栅 H3:左外侧轴架 H6:左风道');
row(2,4,9,'H10:颈座上盖 PC3:颈关节软套 A13:上腹装甲');
row(2,5,9,'A20:下腹装甲 H8:腹部内衬 B8:前胸装甲 B7:背部装甲');
row(2,6,9,'H11:舱门滑座 B6:驾驶舱滑盖 B4:座舱翻盖');
row(2,7,9,'B5:中央盖板 A5:领口');
row=mod('core','核心战机','CORE FIGHTER',[32,22],[4,13,55],'核心块 飞机 飞行座舱 Core Block');
row(1,1,7,'A10:主机身 D8:右发动机罩 D9:左发动机罩 A11:左折翼 A7:左机翼内片 A12:右折翼 A6:右机翼内片');
row(1,2,7,'H39:左喷口 H38:右喷口 A9:尾部框架 D13:左发射舱盖 D12:右发射舱盖');
row(1,3,7,'D7:坐姿驾驶员 H35:座椅转动座 D11:座椅底座 D10:驾驶舱下框 B2:机鼻 H42:仪表罩 H40:舱盖活动臂 C1:透明舱盖');
row(1,4,7,'D6:机身腹板 B1:机头上罩');
row(1,5,7,'H41:变形连杆');
row(1,6,7,'A8:垂直尾翼 B3:尾翼联动座');
row(1,8,8,'H37:左进气道 H36:右进气道');
row(1,9,8,'C2:透明支柱 C3:三角底座');
row=mod('backpack','背包','BACKPACK',[154,7],[-22,20,-42],'推进器 背囊 喷口');
row(2,8,9,'I37:背包主框 I40:左剑座骨架 I39:右剑座骨架 I38*2:剑座球头 G11*2:剑座护盖 G9*2:推进喷口 G10:背包外盖');
for(const [s,side] of [[-1,'右'],[1,'左']]){
  const r=s<0,t=r?4:5;
  row=mod(r?'right-arm':'left-arm',side+'臂',(r?'RIGHT':'LEFT')+' ARM',[s*36,8],[s*51,16,4],'肩甲 上臂 手掌 手指 前臂 肘关节',side);
  row(t,1,r?10:11,(r?'I2:外肘侧框 I3:内肘侧框':'I1:外肘侧框 I4:内肘侧框')+' I36:上臂骨架 I32:前臂连杆 I35:上臂活塞');
  row(t,2,r?10:11,'I34:前臂活塞 E7*2:肘部圆盖 E8:肘部后盖');
  row(t,3,r?10:11,'I33:前臂骨架 E1:前臂上甲 E2:前臂下甲');
  row(t,r?4:3,11,'F10:上臂套甲 PC4:腕关节软套 I20:腕圈');
  row(t,r?5:4,11,r?'I16:三指根部 I11*4:指尖 I14:食指根部 I9:腕部球轴 I6:手掌 I7:指根座 I13:拇指 G3:手背':'I17:三指根部 I10*4:指尖 I15:食指根部 I9:腕部球轴 I5:手掌 I8:指根座 I12:拇指 G4:手背');
  row(t,r?6:5,11,'PC1:肩关节软套 '+(r?'I22:肩轴外座 I25:肩轴内座':'I21:肩轴外座 I24:肩轴内座')+' I23:肩轴衬片 F11:肩根护套');
  row(6,0,14,'I18:肩甲支座 I19:肩甲内架 F13:肩甲');
}

row=mod('waist','腰部与裙甲','WAIST', [26,37],[0,-9,0],'腰部 裙甲 胯部 耐热');
row(10,1,17,'H31:髋框右板 H32:髋框左板 PC2:髋轴软套 H17:前中轴架 H18:后中轴架');
row(10,2,17,'A26:耐热装置盖 A22:腰部V形徽记 H33:腰部上框 E15:前中央护甲 E14:后中央护甲');
row(10,3,17,'A2:右前黄色饰块 E19:右前裙板 H43:右前裙内衬 H21:右前裙球头 A1:左前黄色饰块 E18:左前裙板 H44:左前裙内衬 H20:左前裙球头 A3:右后黄色饰块 E17:右后裙板 H45:右后裙内衬 H26*2:后裙球头 A4:左后黄色饰块 E16:左后裙板 H46:左后裙内衬');
row(10,4,17,'H34:核心块锁座');
row(10,5,17,'H47*2:侧裙内衬 E13*2:侧裙板 E20*2:侧裙饰块');
for(const [s,side] of [[-1,'右'],[1,'左']]){
  let r=s===-1, t=r?8:9, p=r?15:16;
  row=mod(r?'right-leg':'left-leg',side+'腿',(r?'RIGHT':'LEFT')+' LEG',[s*39,4],[s*21,-43,1],'大腿 膝关节 小腿 胫甲 髋关节',side);
  row(t,1,p,'J10:小腿主梁 J11:膝关节连片 J12:小腿活塞');
  row(t,2,p,'J9:大腿活塞 J5:大腿框架 '+(r?'J15:膝外框 J16:膝内框':'J13:膝外框 J14:膝内框'));
  row(t,3,p,'E9:膝甲承片 E4*2:膝关节圆盖');
  row(t,4,p,'G5:大腿后框 G7:胫骨后框 G8:胫骨前框 G1:小腿右内壳 G2:小腿左内壳');
  row(t,5,p,'J3:髋部插销 J4:髋部转轴 F4:髋部球罩 '+(r?'F5:大腿前甲 F6:大腿后甲':'F7:大腿前甲 F8:大腿后甲')+' F12:胫骨前甲 F9:小腿后甲 E12:膝盖护甲 E5:腿肚左甲 E6:腿肚右甲');
}
for(const [s,side] of [[-1,'右'],[1,'左']]){
  row=mod(s<0?'right-foot':'left-foot',side+'脚',(s<0?'RIGHT':'LEFT')+' FOOT',[s*44,18],[s*26,-65,9],'足底 脚踝 踝关节 脚尖',side);
  row(7,1,14,'J18:脚掌主框 J24:后跟铰链 PC5:足底软套 J19:足底双环 F3:后跟上甲 A16:后跟底板');
  row(7,2,14,'J21:前掌右轴板 J20:前掌左轴板 J22:前掌左夹板 J23:前掌右夹板');
  row(7,3,14,'J25:脚尖支架 A14:脚尖前板 A15:前掌底板 F1:脚背甲 J2*2:踝部活塞');
  row(7,4,14,'J6:踝部轴座 J8:踝部插销 J7:踝部开口环');
  row(7,5,15,'J1*2:踝部缸体');
  row(7,6,15,'E3:脚踝前护圈 J17:脚踝护圈内框 E10:踝部左圆盖 E11:踝部右圆盖 F2:脚踝后护圈');
}
row=mod('shield','盾牌','SHIELD',[26,6],[96,16,14],'装备 手盾 观察窗 持盾');
row(18,1,20,'D22:盾牌基板 D21:观察窗滑盖 A17:红色盾面 A21:十字徽章');
row(18,2,20,'I29:握把 I30:握把滑座 I27:右侧挂钩 I26:左侧挂钩 I28:腕架卡块 I31:腕架旋座');
row=mod('rifle','光束步枪','BEAM RIFLE',[71,15],[-94,12,15],'装备 来复枪 瞄准镜 副握把');
row(13,1,18,'K18:枪身与主握把 K16:扳机架 K14:前握把芯 K13:前握把壳 K17:枪机内构 K12:枪身挂扣 K4:下挂接口');
row(13,2,19,'K20:枪机护罩 K11:尾盖 K1:枪管 K15:瞄准镜框 A23:瞄准镜片');
row=mod('napalm','超级凝固汽油弹','SUPER NAPALM',[58,20],[-96,-32,42],'装备 附件 燃烧弹 步枪下挂');
row(14,0,19,'G12*2:双联弹体 G14:筒身 G13:吊架 G15:四孔前盖');
row=mod('sabers','光束军刀','BEAM SABERS',[12,7],[9,55,-27],'装备 光剑 剑柄 透明件');
row(6,0,14,'D3*2:光束剑柄');
row(19,2,21,'SB1-1*2:光束刃');
row=mod('bazooka','超级火箭筒','HYPER BAZOOKA',[72,12],[-84,33,-13],'装备 附件 巴祖卡 超级火箭炮');
row(15,1,19,'K9:收纳扣 K5:收纳扣座 D1:后筒 K2:握把右框 K19:炮筒接圈 K3:握把左框 D2:前筒');
row(15,2,19,'K7:后喷管 K21:弹仓内衬 K8:弹仓 K6:后导流片 K22:肩托');
row(15,3,19,'D4:尾部支架 K10:上方瞄具');
row=mod('javelin','光束标枪','BEAM JAVELIN',[34,6],[78,-1,41],'装备 附件 长矛 透明件');
row(16,0,19,'D23:标枪长柄 C6:透明球前半 C7:透明球后半 C9:标枪长刃 C8*3:标枪侧刃');
row=mod('hammer','高达流星锤','GUNDAM HAMMER',[12,8],[-65,-26,6],'装备 附件 链锤 铁球');
row(17,0,20,'HM-1-4:锤体前半 HM-1-5:锤体后半 HM-1-1*9:锤刺 HM-1-2:连接栓 HM-1-3:锚形手柄 POM:塑料链 POMlink*2:链条接环');
row=mod('accessories','展示附件','EXTRAS',[24,8],[38,-45,2],'附件 支架 人偶');
row(19,5,22,'H19:支架转接件 D5:站姿人偶·驾驶服 D24:站姿人偶·便装');

const textMatches=new Map();
function namedMatch(query){
  if(textMatches.has(query))return textMatches.get(query);
  const exact=new Set(parts.filter(p=>normalizeCode(p.name).includes(query)||normalizeCode(p.side+p.name).includes(query)));
  // Tags give aliases for a whole module. If a physical part name matches, return it first.
  if(textMatches.size>=64)textMatches.clear();
  textMatches.set(query,exact);
  return exact;
}
export function match(p,query) {
 const q=normalizeCode(query);
 if (!q) return true;
 if(q===normalizeCode(p.key))return true;
 if(q==='PC202')return p.code.startsWith('PC');
 if(/^步骤\d+$/.test(q))return +q.substring(2)===p.step;
 if (/^(?:[A-K]|PC|SB|HM)\d+$/.test(q)) return normalizeCode(p.code)===q || (q==='SB1'&&p.code.startsWith('SB1'))||(q==='HM1'&&p.code.startsWith('HM-1'));
 if (/^(?:[A-K]|PC|SB|HM)$/.test(q)) return p.code.match(/^([A-Z]+)/)?.[1]===q;
 const direct=namedMatch(q);
 if(direct.size)return direct.has(p);
 return normalizeCode([p.name,p.side+p.name,p.code,p.raw,groupMap[p.group].name,groupMap[p.group].en,groupMap[p.group].tags,p.key,'步骤'+p.step].join(' ')).includes(q);
}
export function materialName(p) {
 if(!p.code) return 'POM 聚甲醛';
 if (p.code.startsWith('PC')) return 'PE 聚乙烯';
 return /^[HIJ]\d/.test(p.code)?'ABS 树脂':'PS 聚苯乙烯';
}
