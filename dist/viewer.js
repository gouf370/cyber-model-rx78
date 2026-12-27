(()=>{var qt=[],Ze=[],De={},fe={},et="https://manual.bandai-hobby.net/pdf/557.pdf",Tr="https://manual.bandai-hobby.net/menus/detail/557",Da="https://www.bandaispirits.co.jp/products/search/detail.php?prd_id=4543112555205000&grp_id=5325",Kn=i=>String(i).toUpperCase().replace(/[\s·.－—\-_/]/g,"").replace(/^([A-K])0+(?=\d)/,"$1");function ct(i,e,t,n,r,s,o=""){let a={key:i,name:e,en:t,angle:n,dir:r,tags:s,side:o,parts:[],gear:s.includes("装备"),extra:s.includes("附件")};return qt.push(a),fe[i]=a,function(c,h,f,u){for(let d of u.split(/\s+/).filter(Boolean)){let[m,p]=d.split(":"),[x,_]=m.split("*"),b=x.startsWith("POM")?"":x,g=+(_||1);for(let v=1;v<=g;v++){let M=i+"-"+x.toLowerCase().replace(/[^0-9a-z]+/g,"-")+(g>1?"-"+v:""),T={key:M,group:i,code:b,raw:x,side:o,name:p+(g>1?" "+v:""),index:v,count:g,step:c,sub:h,print:f,page:Math.floor(f/2)+1,inside:/^(H[0-9]|I|J|PC|K)/.test(b),effect:x.startsWith("SB")||/^C[6789]/.test(x),ref:"557 · p."+f+" · "+c+(h?"〈"+h+"〉":""),joint:"按装配图嵌合，接合面简化",dir:[0,0,1]};a.parts.push(T),Ze.push(T),De[M]=T}}}}var K=ct("head","头部","HEAD",[17,5],[0,47,3],"头盔 V形天线 传感器 面罩");K(3,1,10,"H15:头部前框 H16:头部后框 H12:颈部双缸 C4:双眼透明件 A19:面部红色内衬 D17:面罩");K(3,2,10,"D16:头部火神炮 C5:前后主摄影机 D14:头顶护罩 D20:右头盔 D19:左头盔 D18:帽檐");K(3,3,10,"H14:颈部球轴 G6:颈部护套 D15:V形天线 A18:额心红饰");K=ct("chest","胸部与座舱","TORSO",[24,10],[0,20,1],"躯干 胸甲 驾驶舱 进气口");K(2,1,8,"H9:胸部主框 H30*2:滑槽座");K(2,2,8,"H13*2:肩部连杆球头 H22:右肩缸体 H28:右肩活塞 H29*2:外侧连杆 H25:右肩接头 H23:左肩缸体 H27:左肩活塞 H24:左肩接头");K(2,3,9,"H7:胸前横梁 H2:右风门联片 A25*3:右进气格栅 H4:右外侧轴架 H5:右风道 H1:左风门联片 A24*3:左进气格栅 H3:左外侧轴架 H6:左风道");K(2,4,9,"H10:颈座上盖 PC3:颈关节软套 A13:上腹装甲");K(2,5,9,"A20:下腹装甲 H8:腹部内衬 B8:前胸装甲 B7:背部装甲");K(2,6,9,"H11:舱门滑座 B6:驾驶舱滑盖 B4:座舱翻盖");K(2,7,9,"B5:中央盖板 A5:领口");K=ct("core","核心战机","CORE FIGHTER",[32,22],[4,13,55],"核心块 飞机 飞行座舱 Core Block");K(1,1,7,"A10:主机身 D8:右发动机罩 D9:左发动机罩 A11:左折翼 A7:左机翼内片 A12:右折翼 A6:右机翼内片");K(1,2,7,"H39:左喷口 H38:右喷口 A9:尾部框架 D13:左发射舱盖 D12:右发射舱盖");K(1,3,7,"D7:坐姿驾驶员 H35:座椅转动座 D11:座椅底座 D10:驾驶舱下框 B2:机鼻 H42:仪表罩 H40:舱盖滑轨 C1:透明舱盖");K(1,4,7,"D6:机身腹板 B1:机头上罩");K(1,5,7,"H41:变形连杆");K(1,6,7,"A8:垂直尾翼 B3:尾翼联动座");K(1,8,8,"H37:左进气道 H36:右进气道");K(1,9,8,"C2:透明支柱 C3:三角底座");K=ct("backpack","背包","BACKPACK",[154,7],[-22,20,-42],"推进器 背囊 喷口");K(2,8,9,"I37:背包主框 I40:左剑座骨架 I39:右剑座骨架 I38*2:剑座球头 G11*2:剑座护盖 G9*2:推进喷口 G10:背包外盖");for(let[i,e]of[[-1,"右"],[1,"左"]]){let t=i<0,n=t?4:5;K=ct(t?"right-arm":"left-arm",e+"臂",(t?"RIGHT":"LEFT")+" ARM",[i*36,8],[i*51,16,4],"肩甲 上臂 手掌 手指 前臂 肘关节",e),K(n,1,t?10:11,(t?"I2:外肘侧框 I3:内肘侧框":"I1:外肘侧框 I4:内肘侧框")+" I36:上臂骨架 I32:前臂连杆 I35:上臂活塞"),K(n,2,t?10:11,"I34:前臂活塞 E7*2:肘部圆盖 E8:肘部后盖"),K(n,3,t?10:11,"I33:前臂骨架 E1:前臂上甲 E2:前臂下甲"),K(n,t?4:3,11,"F10:上臂套甲 PC4:腕关节软套 I20:腕圈"),K(n,t?5:4,11,t?"I16:三指根部 I11*4:指尖 I14:食指根部 I9:腕部球轴 I6:手掌 I7:指根座 I13:拇指 G3:手背":"I17:三指根部 I10*4:指尖 I15:食指根部 I9:腕部球轴 I5:手掌 I8:指根座 I12:拇指 G4:手背"),K(n,t?6:5,11,"PC1:肩关节软套 "+(t?"I22:肩轴外座 I25:肩轴内座":"I21:肩轴外座 I24:肩轴内座")+" I23:肩轴衬片 F11:肩根护套"),K(6,0,14,"I18:肩甲支座 I19:肩甲内架 F13:肩甲")}K=ct("waist","腰部与裙甲","WAIST",[30,14],[0,-9,0],"腰部 裙甲 胯部 耐热");K(10,1,17,"H31:髋框右板 H32:髋框左板 PC2:髋轴软套 H17:前中轴架 H18:后中轴架");K(10,2,17,"A26:耐热装置盖 A22:腰部V形徽记 H33:腰部上框 E15:前中央护甲 E14:后中央护甲");K(10,3,17,"A2:右前黄色饰块 E19:右前裙板 H43:右前裙内衬 H21:右前裙球头 A1:左前黄色饰块 E18:左前裙板 H44:左前裙内衬 H20:左前裙球头 A3:右后黄色饰块 E17:右后裙板 H45:右后裙内衬 H26*2:后裙球头 A4:左后黄色饰块 E16:左后裙板 H46:左后裙内衬");K(10,4,17,"H34:核心块锁座");K(10,5,17,"H47*2:侧裙内衬 E13*2:侧裙板 E20*2:侧裙饰块");for(let[i,e]of[[-1,"右"],[1,"左"]]){let t=i===-1,n=t?8:9,r=t?15:16;K=ct(t?"right-leg":"left-leg",e+"腿",(t?"RIGHT":"LEFT")+" LEG",[i*39,4],[i*21,-43,1],"大腿 膝关节 小腿 胫甲 髋关节",e),K(n,1,r,"J10:小腿主梁 J11:膝关节连片 J12:小腿活塞"),K(n,2,r,"J9:大腿活塞 J5:大腿框架 "+(t?"J15:膝外框 J16:膝内框":"J13:膝外框 J14:膝内框")),K(n,3,r,"E9:膝甲承片 E4*2:膝关节圆盖"),K(n,4,r,"G5:大腿后框 G7:胫骨后框 G8:胫骨前框 G1:小腿右内壳 G2:小腿左内壳"),K(n,5,r,"J3:髋部插销 J4:髋部转轴 F4:髋部球罩 "+(t?"F5:大腿前甲 F6:大腿后甲":"F7:大腿前甲 F8:大腿后甲")+" F12:胫骨前甲 F9:小腿后甲 E12:膝盖护甲 E5:腿肚左甲 E6:腿肚右甲")}for(let[i,e]of[[-1,"右"],[1,"左"]])K=ct(i<0?"right-foot":"left-foot",e+"脚",(i<0?"RIGHT":"LEFT")+" FOOT",[i*44,18],[i*26,-65,9],"足底 脚踝 踝关节 脚尖",e),K(7,1,14,"J18:脚掌主框 J24:后跟铰链 PC5:足底软套 J19:足底双环 F3:后跟上甲 A16:后跟底板"),K(7,2,14,"J21:右前掌连杆 J20:左前掌连杆 J22:左后掌连杆 J23:右后掌连杆"),K(7,3,14,"J25:脚尖支架 A14:脚尖前板 A15:前掌底板 F1:脚背甲 J2*2:踝部活塞"),K(7,4,14,"J6:踝部轴座 J8:踝部插销 J7:踝关节横轴"),K(7,5,15,"J1*2:踝部缸体"),K(7,6,15,"E3:脚踝前护圈 J17:脚踝护圈内框 E10:踝部左圆盖 E11:踝部右圆盖 F2:脚踝后护圈");K=ct("shield","盾牌","SHIELD",[26,6],[96,16,14],"装备 手盾 观察窗 持盾");K(18,1,20,"D22:盾牌基板 D21:观察窗滑盖 A17:红色盾面 A21:十字徽章");K(18,2,20,"I29:握把 I30:握把滑座 I27:右侧挂钩 I26:左侧挂钩 I28:腕架卡块 I31:腕架旋座");K=ct("rifle","光束步枪","BEAM RIFLE",[71,15],[-94,12,15],"装备 来复枪 瞄准镜 副握把");K(13,1,18,"K18:枪身与主握把 K16:扳机架 K14:前握把芯 K13:前握把壳 K17:枪机内构 K12:枪身挂扣 K4:下挂接口");K(13,2,19,"K20:枪机护罩 K11:尾盖 K1:枪管 K15:瞄准镜框 A23:瞄准镜片");K=ct("napalm","超级凝固汽油弹","SUPER NAPALM",[58,20],[-96,-32,42],"装备 附件 燃烧弹 步枪下挂");K(14,0,19,"G12*2:双联弹体 G14:筒身 G13:吊架 G15:四孔前盖");K=ct("sabers","光束军刀","BEAM SABERS",[12,7],[9,55,-27],"装备 光剑 剑柄 透明件");K(6,0,14,"D3*2:光束剑柄");K(19,2,21,"SB1-1*2:光束刃");K=ct("bazooka","超级火箭筒","HYPER BAZOOKA",[72,12],[-84,33,-13],"装备 附件 巴祖卡 超级火箭炮");K(15,1,19,"K9:收纳扣 K5:收纳扣座 D1:后筒 K2:握把右框 K19:炮筒接圈 K3:握把左框 D2:前筒");K(15,2,19,"K7:后喷管 K21:弹仓内衬 K8:弹仓 K6:后导流片 K22:肩托");K(15,3,19,"D4:尾部支架 K10:上方瞄具");K=ct("javelin","光束标枪","BEAM JAVELIN",[34,6],[78,-1,41],"装备 附件 长矛 透明件");K(16,0,19,"D23:标枪长柄 C6:透明球前半 C7:透明球后半 C9:标枪长刃 C8*3:标枪侧刃");K=ct("hammer","高达流星锤","GUNDAM HAMMER",[12,8],[-65,-26,6],"装备 附件 链锤 铁球");K(17,0,20,"HM-1-4:锤体前半 HM-1-5:锤体后半 HM-1-1*9:锤刺 HM-1-2:连接栓 HM-1-3:锚形手柄 POM:塑料链 POMlink*2:链条接环");K=ct("accessories","展示附件","EXTRAS",[24,8],[38,-45,2],"附件 支架 人偶");K(19,5,22,"H19:支架转接件 D5:站姿人偶甲 D24:站姿人偶乙");var Pi=new Map;function zc(i){if(Pi.has(i))return Pi.get(i);let e=new Set(Ze.filter(t=>Kn(t.name).includes(i)||Kn(t.side+t.name).includes(i)));return Pi.size>=64&&Pi.clear(),Pi.set(i,e),e}function Qn(i,e){let t=Kn(e);if(!t||t===Kn(i.key))return!0;if(t==="PC202")return i.code.startsWith("PC");if(/^步骤\d+$/.test(t))return+t.substring(2)===i.step;if(/^(?:[A-K]|PC|SB|HM)\d+$/.test(t))return Kn(i.code)===t||t==="SB1"&&i.code.startsWith("SB1")||t==="HM1"&&i.code.startsWith("HM-1");if(/^(?:[A-K]|PC|SB|HM)$/.test(t))return i.code.match(/^([A-Z]+)/)?.[1]===t;let n=zc(t);return n.size?n.has(i):Kn([i.name,i.side+i.name,i.code,i.raw,fe[i.group].name,fe[i.group].en,fe[i.group].tags,i.key,"步骤"+i.step].join(" ")).includes(t)}function Ar(i){return i.code?i.code.startsWith("PC")?"PE 聚乙烯":/^[HIJ]\d/.test(i.code)?"ABS 树脂":"PS 聚苯乙烯":"POM 聚甲醛"}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var jr=0,Ka=1;var co=1;var ho=100;var uo=204,fo=205;var Io=0,Po=1,Do=2,Vi=3,Lo=4,Uo=5,Fo=6,No=7,Qa=0;var Oo=300;var po=1e3,Oi=1001,mo=1002;var el=1006;var tl=1008;var nl=1009;var il=1015;var rl=1023;var Gi=2300,Jr=2301,Yr=2302,go=2400,xo=2401,_o=2402;var Bo="",Rt="srgb",yo="srgb-linear",vo="linear",Zr="srgb";var Fn=7680;var Mo=519;var bo=35044;var Bi=2e3,So=2001;var Nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Lp=Math.PI/180,Hc=180/Math.PI;function xi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ht[i&255]+ht[i>>8&255]+ht[i>>16&255]+ht[i>>24&255]+"-"+ht[e&255]+ht[e>>8&255]+"-"+ht[e>>16&15|64]+ht[e>>24&255]+"-"+ht[t&63|128]+ht[t>>8&255]+"-"+ht[t>>16&255]+ht[t>>24&255]+ht[n&255]+ht[n>>8&255]+ht[n>>16&255]+ht[n>>24&255]).toLowerCase()}function Ee(i,e,t){return Math.max(e,Math.min(t,i))}function Vc(i,e){return(i%e+e)%e}function ks(i,e,t){return(1-t)*i+t*e}function Di(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ie=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ee(this.x,e.x,t.x),this.y=Ee(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ee(this.x,e,t),this.y=Ee(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ee(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],f=n[r+3],u=s[o+0],d=s[o+1],m=s[o+2],p=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=m,e[t+3]=p;return}if(f!==p||l!==u||c!==d||h!==m){let x=1-a,_=l*u+c*d+h*m+f*p,b=_>=0?1:-1,g=1-_*_;if(g>Number.EPSILON){let M=Math.sqrt(g),T=Math.atan2(M,_*b);x=Math.sin(x*T)/M,a=Math.sin(a*T)/M}let v=a*b;if(l=l*x+u*v,c=c*x+d*v,h=h*x+m*v,f=f*x+p*v,x===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],f=s[o],u=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+h*f+l*d-c*u,e[t+1]=l*m+h*u+c*f-a*d,e[t+2]=c*m+h*d+a*u-l*f,e[t+3]=h*m-a*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),f=a(s/2),u=l(n/2),d=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ee(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=r*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(La.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(La.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),h=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-s*f,this.z=r+l*f+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ee(this.x,e.x,t.x),this.y=Ee(this.y,e.y,t.y),this.z=Ee(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ee(this.x,e,t),this.y=Ee(this.y,e,t),this.z=Ee(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zs.copy(this).projectOnVector(e),this.sub(zs)}reflect(e){return this.sub(zs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ee(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zs=new R,La=new Ht,_e=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],p=r[0],x=r[3],_=r[6],b=r[1],g=r[4],v=r[7],M=r[2],T=r[5],S=r[8];return s[0]=o*p+a*b+l*M,s[3]=o*x+a*g+l*T,s[6]=o*_+a*v+l*S,s[1]=c*p+h*b+f*M,s[4]=c*x+h*g+f*T,s[7]=c*_+h*v+f*S,s[2]=u*p+d*b+m*M,s[5]=u*x+d*g+m*T,s[8]=u*_+d*v+m*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*s,d=c*s-o*l,m=t*f+n*u+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/m;return e[0]=f*p,e[1]=(r*c-h*n)*p,e[2]=(a*n-r*o)*p,e[3]=u*p,e[4]=(h*t-r*l)*p,e[5]=(r*s-a*t)*p,e[6]=d*p,e[7]=(n*l-c*t)*p,e[8]=(o*t-n*s)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Hs.makeScale(e,t)),this}rotate(e){return this.premultiply(Hs.makeRotation(-e)),this}translate(e,t){return this.premultiply(Hs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Hs=new _e;function sl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}var Ua={};function Eo(i){i in Ua||(Ua[i]=!0,console.warn(i))}var Fa=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Na=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gc(){let i={enabled:!0,workingColorSpace:yo,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Zr&&(r.r=tn(r.r),r.g=tn(r.g),r.b=tn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Zr&&(r.r=hi(r.r),r.g=hi(r.g),r.b=hi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Bo?vo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Eo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Eo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yo]:{primaries:e,whitePoint:n,transfer:vo,toXYZ:Fa,fromXYZ:Na,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:e,whitePoint:n,transfer:Zr,toXYZ:Fa,fromXYZ:Na,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),i}var Ct=Gc();function tn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ei,Kr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ei===void 0&&(ei=wo("canvas")),ei.width=e.width,ei.height=e.height;let r=ei.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ei}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=tn(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(tn(t[n]/255)*255):t[n]=tn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wc=0,Qr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wc++}),this.uuid=xi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Vs(r[o].image)):s.push(Vs(r[o]))}else s=Vs(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Vs(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xc=0,Gs=new R,ui=class i extends Nn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Oi,r=Oi,s=el,o=tl,a=rl,l=nl,c=i.DEFAULT_ANISOTROPY,h=Bo){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xc++}),this.uuid=xi(),this.name="",this.source=new Qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Gs).x}get height(){return this.source.getSize(Gs).y}get depth(){return this.source.getSize(Gs).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case po:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case po:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ui.DEFAULT_IMAGE=null;ui.DEFAULT_MAPPING=Oo;ui.DEFAULT_ANISOTROPY=1;var fi=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],p=l[2],x=l[6],_=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-p)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+p)<.1&&Math.abs(m+x)<.1&&Math.abs(c+d+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let g=(c+1)/2,v=(d+1)/2,M=(_+1)/2,T=(h+u)/4,S=(f+p)/4,E=(m+x)/4;return g>v&&g>M?g<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(g),r=T/n,s=S/n):v>M?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=T/r,s=E/r):M<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),n=S/s,r=E/s),this.set(n,r,s,t),this}let b=Math.sqrt((x-m)*(x-m)+(f-p)*(f-p)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(x-m)/b,this.y=(f-p)/b,this.z=(u-h)/b,this.w=Math.acos((c+d+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ee(this.x,e.x,t.x),this.y=Ee(this.y,e.y,t.y),this.z=Ee(this.z,e.z,t.z),this.w=Ee(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ee(this.x,e,t),this.y=Ee(this.y,e,t),this.z=Ee(this.z,e,t),this.w=Ee(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var yt=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ot.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ot.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ot.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ot):Ot.fromBufferAttribute(s,o),Ot.applyMatrix4(e.matrixWorld),this.expandByPoint(Ot);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cr.copy(n.boundingBox)),Cr.applyMatrix4(e.matrixWorld),this.union(Cr)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ot),Ot.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Li),Rr.subVectors(this.max,Li),ti.subVectors(e.a,Li),ni.subVectors(e.b,Li),ii.subVectors(e.c,Li),pn.subVectors(ni,ti),mn.subVectors(ii,ni),Dn.subVectors(ti,ii);let t=[0,-pn.z,pn.y,0,-mn.z,mn.y,0,-Dn.z,Dn.y,pn.z,0,-pn.x,mn.z,0,-mn.x,Dn.z,0,-Dn.x,-pn.y,pn.x,0,-mn.y,mn.x,0,-Dn.y,Dn.x,0];return!Ws(t,ti,ni,ii,Rr)||(t=[1,0,0,0,1,0,0,0,1],!Ws(t,ti,ni,ii,Rr))?!1:(Ir.crossVectors(pn,mn),t=[Ir.x,Ir.y,Ir.z],Ws(t,ti,ni,ii,Rr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ot).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ot).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},jt=[new R,new R,new R,new R,new R,new R,new R,new R],Ot=new R,Cr=new yt,ti=new R,ni=new R,ii=new R,pn=new R,mn=new R,Dn=new R,Li=new R,Rr=new R,Ir=new R,Ln=new R;function Ws(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ln.fromArray(i,s);let a=r.x*Math.abs(Ln.x)+r.y*Math.abs(Ln.y)+r.z*Math.abs(Ln.z),l=e.dot(Ln),c=t.dot(Ln),h=n.dot(Ln);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $c=new yt,Ui=new R,Xs=new R,Wi=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$c.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ui.subVectors(e,this.center);let t=Ui.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ui,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ui.copy(e.center).add(Xs)),this.expandByPoint(Ui.copy(e.center).sub(Xs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jt=new R,$s=new R,Pr=new R,gn=new R,qs=new R,Dr=new R,Ys=new R,es=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jt.copy(this.origin).addScaledVector(this.direction,t),Jt.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){$s.copy(e).add(t).multiplyScalar(.5),Pr.copy(t).sub(e).normalize(),gn.copy(this.origin).sub($s);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Pr),a=gn.dot(this.direction),l=-gn.dot(Pr),c=gn.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*l-a,u=o*a-l,m=s*h,f>=0)if(u>=-m)if(u<=m){let p=1/h;f*=p,u*=p,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*s+a)),u=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+c):(f=Math.max(0,-(o*s+a)),u=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c);else u=o>0?-s:s,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy($s).addScaledVector(Pr,u),d}intersectSphere(e,t){Jt.subVectors(e.center,this.origin);let n=Jt.dot(this.direction),r=Jt.dot(Jt)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Jt)!==null}intersectTriangle(e,t,n,r,s){qs.subVectors(t,e),Dr.subVectors(n,e),Ys.crossVectors(qs,Dr);let o=this.direction.dot(Ys),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gn.subVectors(this.origin,e);let l=a*this.direction.dot(Dr.crossVectors(gn,Dr));if(l<0)return null;let c=a*this.direction.dot(qs.cross(gn));if(c<0||l+c>o)return null;let h=-a*gn.dot(Ys);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class i{constructor(e,t,n,r,s,o,a,l,c,h,f,u,d,m,p,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,h,f,u,d,m,p,x)}set(e,t,n,r,s,o,a,l,c,h,f,u,d,m,p,x){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=r,_[1]=s,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=f,_[14]=u,_[3]=d,_[7]=m,_[11]=p,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ri.setFromMatrixColumn(e,0).length(),s=1/ri.setFromMatrixColumn(e,1).length(),o=1/ri.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let u=o*h,d=o*f,m=a*h,p=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=u-p*c,t[9]=-a*l,t[2]=p-u*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,m=c*h,p=c*f;t[0]=u+p*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=p+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,m=c*h,p=c*f;t[0]=u-p*a,t[4]=-o*f,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=p-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,d=o*f,m=a*h,p=a*f;t[0]=l*h,t[4]=m*c-d,t[8]=u*c+p,t[1]=l*f,t[5]=p*c+u,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,m=a*l,p=a*c;t[0]=l*h,t[4]=p-u*f,t[8]=m*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*f+m,t[10]=u-p*f}else if(e.order==="XZY"){let u=o*l,d=o*c,m=a*l,p=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+p,t[5]=o*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=a*h,t[10]=p*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qc,e,Yc)}lookAt(e,t,n){let r=this.elements;return xt.subVectors(e,t),xt.lengthSq()===0&&(xt.z=1),xt.normalize(),xn.crossVectors(n,xt),xn.lengthSq()===0&&(Math.abs(n.z)===1?xt.x+=1e-4:xt.z+=1e-4,xt.normalize(),xn.crossVectors(n,xt)),xn.normalize(),Lr.crossVectors(xt,xn),r[0]=xn.x,r[4]=Lr.x,r[8]=xt.x,r[1]=xn.y,r[5]=Lr.y,r[9]=xt.y,r[2]=xn.z,r[6]=Lr.z,r[10]=xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],p=n[6],x=n[10],_=n[14],b=n[3],g=n[7],v=n[11],M=n[15],T=r[0],S=r[4],E=r[8],C=r[12],D=r[1],F=r[5],V=r[9],H=r[13],$=r[2],j=r[6],ae=r[10],de=r[14],Ce=r[3],k=r[7],X=r[11],N=r[15];return s[0]=o*T+a*D+l*$+c*Ce,s[4]=o*S+a*F+l*j+c*k,s[8]=o*E+a*V+l*ae+c*X,s[12]=o*C+a*H+l*de+c*N,s[1]=h*T+f*D+u*$+d*Ce,s[5]=h*S+f*F+u*j+d*k,s[9]=h*E+f*V+u*ae+d*X,s[13]=h*C+f*H+u*de+d*N,s[2]=m*T+p*D+x*$+_*Ce,s[6]=m*S+p*F+x*j+_*k,s[10]=m*E+p*V+x*ae+_*X,s[14]=m*C+p*H+x*de+_*N,s[3]=b*T+g*D+v*$+M*Ce,s[7]=b*S+g*F+v*j+M*k,s[11]=b*E+g*V+v*ae+M*X,s[15]=b*C+g*H+v*de+M*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],p=e[7],x=e[11],_=e[15];return m*(+s*l*f-r*c*f-s*a*u+n*c*u+r*a*d-n*l*d)+p*(+t*l*d-t*c*u+s*o*u-r*o*d+r*c*h-s*l*h)+x*(+t*c*f-t*a*d-s*o*f+n*o*d+s*a*h-n*c*h)+_*(-r*a*h-t*l*f+t*a*u+r*o*f-n*o*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],p=e[13],x=e[14],_=e[15],b=f*x*c-p*u*c+p*l*d-a*x*d-f*l*_+a*u*_,g=m*u*c-h*x*c-m*l*d+o*x*d+h*l*_-o*u*_,v=h*p*c-m*f*c+m*a*d-o*p*d-h*a*_+o*f*_,M=m*f*l-h*p*l-m*a*u+o*p*u+h*a*x-o*f*x,T=t*b+n*g+r*v+s*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/T;return e[0]=b*S,e[1]=(p*u*s-f*x*s-p*r*d+n*x*d+f*r*_-n*u*_)*S,e[2]=(a*x*s-p*l*s+p*r*c-n*x*c-a*r*_+n*l*_)*S,e[3]=(f*l*s-a*u*s-f*r*c+n*u*c+a*r*d-n*l*d)*S,e[4]=g*S,e[5]=(h*x*s-m*u*s+m*r*d-t*x*d-h*r*_+t*u*_)*S,e[6]=(m*l*s-o*x*s-m*r*c+t*x*c+o*r*_-t*l*_)*S,e[7]=(o*u*s-h*l*s+h*r*c-t*u*c-o*r*d+t*l*d)*S,e[8]=v*S,e[9]=(m*f*s-h*p*s-m*n*d+t*p*d+h*n*_-t*f*_)*S,e[10]=(o*p*s-m*a*s+m*n*c-t*p*c-o*n*_+t*a*_)*S,e[11]=(h*a*s-o*f*s-h*n*c+t*f*c+o*n*d-t*a*d)*S,e[12]=M*S,e[13]=(h*p*r-m*f*r+m*n*u-t*p*u-h*n*x+t*f*x)*S,e[14]=(m*a*r-o*p*r-m*n*l+t*p*l+o*n*x-t*a*x)*S,e[15]=(o*f*r-h*a*r+h*n*l-t*f*l-o*n*u+t*a*u)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,f=a+a,u=s*c,d=s*h,m=s*f,p=o*h,x=o*f,_=a*f,b=l*c,g=l*h,v=l*f,M=n.x,T=n.y,S=n.z;return r[0]=(1-(p+_))*M,r[1]=(d+v)*M,r[2]=(m-g)*M,r[3]=0,r[4]=(d-v)*T,r[5]=(1-(u+_))*T,r[6]=(x+b)*T,r[7]=0,r[8]=(m+g)*S,r[9]=(x-b)*S,r[10]=(1-(u+p))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=ri.set(r[0],r[1],r[2]).length(),o=ri.set(r[4],r[5],r[6]).length(),a=ri.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Bt.copy(this);let c=1/s,h=1/o,f=1/a;return Bt.elements[0]*=c,Bt.elements[1]*=c,Bt.elements[2]*=c,Bt.elements[4]*=h,Bt.elements[5]*=h,Bt.elements[6]*=h,Bt.elements[8]*=f,Bt.elements[9]*=f,Bt.elements[10]*=f,t.setFromRotationMatrix(Bt),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Bi,l=!1){let c=this.elements,h=2*s/(t-e),f=2*s/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),m,p;if(l)m=s/(o-s),p=o*s/(o-s);else if(a===Bi)m=-(o+s)/(o-s),p=-2*o*s/(o-s);else if(a===So)m=-o/(o-s),p=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Bi,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-r),u=-(t+e)/(t-e),d=-(n+r)/(n-r),m,p;if(l)m=1/(o-s),p=o/(o-s);else if(a===Bi)m=-2/(o-s),p=-(o+s)/(o-s);else if(a===So)m=-1/(o-s),p=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ri=new R,Bt=new Le,qc=new R(0,0,0),Yc=new R(1,1,1),xn=new R,Lr=new R,xt=new R,Oa=new Le,Ba=new Ht,vn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],f=r[2],u=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ee(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Oa.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Oa,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ba.setFromEuler(this),this.setFromQuaternion(Ba,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var ts=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zc=0,ka=new R,si=new Ht,Kt=new Le,Ur=new R,Fi=new R,jc=new R,Jc=new Ht,za=new R(1,0,0),Ha=new R(0,1,0),Va=new R(0,0,1),Ga={type:"added"},Kc={type:"removed"},oi={type:"childadded",child:null},Zs={type:"childremoved",child:null},nn=class i extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zc++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new vn,n=new Ht,r=new R(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Le},normalMatrix:{value:new _e}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return si.setFromAxisAngle(e,t),this.quaternion.multiply(si),this}rotateOnWorldAxis(e,t){return si.setFromAxisAngle(e,t),this.quaternion.premultiply(si),this}rotateX(e){return this.rotateOnAxis(za,e)}rotateY(e){return this.rotateOnAxis(Ha,e)}rotateZ(e){return this.rotateOnAxis(Va,e)}translateOnAxis(e,t){return ka.copy(e).applyQuaternion(this.quaternion),this.position.add(ka.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(za,e)}translateY(e){return this.translateOnAxis(Ha,e)}translateZ(e){return this.translateOnAxis(Va,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ur.copy(e):Ur.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Fi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kt.lookAt(Fi,Ur,this.up):Kt.lookAt(Ur,Fi,this.up),this.quaternion.setFromRotationMatrix(Kt),r&&(Kt.extractRotation(r.matrixWorld),si.setFromRotationMatrix(Kt),this.quaternion.premultiply(si.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ga),oi.child=e,this.dispatchEvent(oi),oi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kc),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ga),oi.child=e,this.dispatchEvent(oi),oi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fi,e,jc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fi,Jc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};nn.DEFAULT_UP=new R(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kt=new R,Qt=new R,js=new R,en=new R,ai=new R,li=new R,Wa=new R,Js=new R,Ks=new R,Qs=new R,eo=new fi,to=new fi,no=new fi,yn=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),kt.subVectors(e,t),r.cross(kt);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){kt.subVectors(r,t),Qt.subVectors(n,t),js.subVectors(e,t);let o=kt.dot(kt),a=kt.dot(Qt),l=kt.dot(js),c=Qt.dot(Qt),h=Qt.dot(js),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,m=(o*h-a*l)*u;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,en)===null?!1:en.x>=0&&en.y>=0&&en.x+en.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,en)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,en.x),l.addScaledVector(o,en.y),l.addScaledVector(a,en.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return eo.setScalar(0),to.setScalar(0),no.setScalar(0),eo.fromBufferAttribute(e,t),to.fromBufferAttribute(e,n),no.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(eo,s.x),o.addScaledVector(to,s.y),o.addScaledVector(no,s.z),o}static isFrontFacing(e,t,n,r){return kt.subVectors(n,t),Qt.subVectors(e,t),kt.cross(Qt).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kt.subVectors(this.c,this.b),Qt.subVectors(this.a,this.b),kt.cross(Qt).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;ai.subVectors(r,n),li.subVectors(s,n),Js.subVectors(e,n);let l=ai.dot(Js),c=li.dot(Js);if(l<=0&&c<=0)return t.copy(n);Ks.subVectors(e,r);let h=ai.dot(Ks),f=li.dot(Ks);if(h>=0&&f<=h)return t.copy(r);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(ai,o);Qs.subVectors(e,s);let d=ai.dot(Qs),m=li.dot(Qs);if(m>=0&&d<=m)return t.copy(s);let p=d*c-l*m;if(p<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(li,a);let x=h*m-d*f;if(x<=0&&f-h>=0&&d-m>=0)return Wa.subVectors(s,r),a=(f-h)/(f-h+(d-m)),t.copy(r).addScaledVector(Wa,a);let _=1/(x+p+u);return o=p*_,a=u*_,t.copy(n).addScaledVector(ai,o).addScaledVector(li,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ol={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_n={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function io(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ct.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ct.workingColorSpace){if(e=Vc(e,1),t=Ee(t,0,1),n=Ee(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=io(o,s,e+1/3),this.g=io(o,s,e),this.b=io(o,s,e-1/3)}return Ct.colorSpaceToWorking(this,r),this}setStyle(e,t=Rt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let n=ol[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tn(e.r),this.g=tn(e.g),this.b=tn(e.b),this}copyLinearToSRGB(e){return this.r=hi(e.r),this.g=hi(e.g),this.b=hi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return Ct.workingToColorSpace(ut.copy(this),e),Math.round(Ee(ut.r*255,0,255))*65536+Math.round(Ee(ut.g*255,0,255))*256+Math.round(Ee(ut.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(ut.copy(this),t);let n=ut.r,r=ut.g,s=ut.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(ut.copy(this),t),e.r=ut.r,e.g=ut.g,e.b=ut.b,e}getStyle(e=Rt){Ct.workingToColorSpace(ut.copy(this),e);let t=ut.r,n=ut.g,r=ut.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(_n),this.setHSL(_n.h+e,_n.s+t,_n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_n),e.getHSL(Fr);let n=ks(_n.h,Fr.h,t),r=ks(_n.s,Fr.s,t),s=ks(_n.l,Fr.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ut=new Je;Je.NAMES=ol;var Qc=0,ns=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qc++}),this.uuid=xi(),this.name="",this.type="Material",this.blending=co,this.side=jr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uo,this.blendDst=fo,this.blendEquation=ho,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fn,this.stencilZFail=Fn,this.stencilZPass=Fn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==co&&(n.blending=this.blending),this.side!==jr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==uo&&(n.blendSrc=this.blendSrc),this.blendDst!==fo&&(n.blendDst=this.blendDst),this.blendEquation!==ho&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},is=class extends ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var je=new R,Nr=new ie,eh=0,It=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bo,this.updateRanges=[],this.gpuType=il,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix3(e),this.setXY(t,Nr.x,Nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)je.fromBufferAttribute(this,t),je.applyMatrix3(e),this.setXYZ(t,je.x,je.y,je.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)je.fromBufferAttribute(this,t),je.applyMatrix4(e),this.setXYZ(t,je.x,je.y,je.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)je.fromBufferAttribute(this,t),je.applyNormalMatrix(e),this.setXYZ(t,je.x,je.y,je.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)je.fromBufferAttribute(this,t),je.transformDirection(e),this.setXYZ(t,je.x,je.y,je.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Di(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Di(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Di(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Di(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),n=mt(n,this.array),r=mt(r,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bo&&(e.usage=this.usage),e}};var rs=class extends It{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ss=class extends It{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ne=class extends It{constructor(e,t,n){super(new Float32Array(e),t,n)}},th=0,At=new Le,ro=new nn,ci=new R,_t=new yt,Ni=new yt,tt=new R,nt=class i extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:th++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sl(e)?ss:rs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new _e().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return At.makeRotationFromQuaternion(e),this.applyMatrix4(At),this}rotateX(e){return At.makeRotationX(e),this.applyMatrix4(At),this}rotateY(e){return At.makeRotationY(e),this.applyMatrix4(At),this}rotateZ(e){return At.makeRotationZ(e),this.applyMatrix4(At),this}translate(e,t,n){return At.makeTranslation(e,t,n),this.applyMatrix4(At),this}scale(e,t,n){return At.makeScale(e,t,n),this.applyMatrix4(At),this}lookAt(e){return ro.lookAt(e),ro.updateMatrix(),this.applyMatrix4(ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ci).negate(),this.translate(ci.x,ci.y,ci.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];_t.setFromBufferAttribute(s),this.morphTargetsRelative?(tt.addVectors(this.boundingBox.min,_t.min),this.boundingBox.expandByPoint(tt),tt.addVectors(this.boundingBox.max,_t.max),this.boundingBox.expandByPoint(tt)):(this.boundingBox.expandByPoint(_t.min),this.boundingBox.expandByPoint(_t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(_t.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ni.setFromBufferAttribute(a),this.morphTargetsRelative?(tt.addVectors(_t.min,Ni.min),_t.expandByPoint(tt),tt.addVectors(_t.max,Ni.max),_t.expandByPoint(tt)):(_t.expandByPoint(Ni.min),_t.expandByPoint(Ni.max))}_t.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)tt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(tt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)tt.fromBufferAttribute(a,c),l&&(ci.fromBufferAttribute(e,c),tt.add(ci)),r=Math.max(r,n.distanceToSquared(tt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new It(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new R,l[E]=new R;let c=new R,h=new R,f=new R,u=new ie,d=new ie,m=new ie,p=new R,x=new R;function _(E,C,D){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,D),u.fromBufferAttribute(s,E),d.fromBufferAttribute(s,C),m.fromBufferAttribute(s,D),h.sub(c),f.sub(c),d.sub(u),m.sub(u);let F=1/(d.x*m.y-m.x*d.y);isFinite(F)&&(p.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(F),x.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(F),a[E].add(p),a[C].add(p),a[D].add(p),l[E].add(x),l[C].add(x),l[D].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let E=0,C=b.length;E<C;++E){let D=b[E],F=D.start,V=D.count;for(let H=F,$=F+V;H<$;H+=3)_(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let g=new R,v=new R,M=new R,T=new R;function S(E){M.fromBufferAttribute(r,E),T.copy(M);let C=a[E];g.copy(C),g.sub(M.multiplyScalar(M.dot(C))).normalize(),v.crossVectors(T,C);let F=v.dot(l[E])<0?-1:1;o.setXYZW(E,g.x,g.y,g.z,F)}for(let E=0,C=b.length;E<C;++E){let D=b[E],F=D.start,V=D.count;for(let H=F,$=F+V;H<$;H+=3)S(e.getX(H+0)),S(e.getX(H+1)),S(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let r=new R,s=new R,o=new R,a=new R,l=new R,c=new R,h=new R,f=new R;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),p=e.getX(u+1),x=e.getX(u+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,p),o.fromBufferAttribute(t,x),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tt.fromBufferAttribute(e,t),tt.normalize(),e.setXYZ(t,tt.x,tt.y,tt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let p=0,x=l.length;p<x;p++){a.isInterleavedBufferAttribute?d=l[p]*a.data.stride+a.offset:d=l[p]*h;for(let _=0;_<h;_++)u[m++]=c[d++]}return new It(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],f=s[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xa=new Le,Un=new es,Or=new Wi,$a=new R,Br=new R,kr=new R,zr=new R,so=new R,Hr=new R,qa=new R,Vr=new R,di=class extends nn{constructor(e=new nt,t=new is){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Hr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],f=s[l];h!==0&&(so.fromBufferAttribute(f,e),o?Hr.addScaledVector(so,h):Hr.addScaledVector(so.sub(t),h))}t.add(Hr)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(s),Un.copy(e.ray).recast(e.near),!(Or.containsPoint(Un.origin)===!1&&(Un.intersectSphere(Or,$a)===null||Un.origin.distanceToSquared($a)>(e.far-e.near)**2))&&(Xa.copy(s).invert(),Un.copy(e.ray).applyMatrix4(Xa),!(n.boundingBox!==null&&Un.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Un)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,p=u.length;m<p;m++){let x=u[m],_=o[x.materialIndex],b=Math.max(x.start,d.start),g=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let v=b,M=g;v<M;v+=3){let T=a.getX(v),S=a.getX(v+1),E=a.getX(v+2);r=Gr(this,_,e,n,c,h,f,T,S,E),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),p=Math.min(a.count,d.start+d.count);for(let x=m,_=p;x<_;x+=3){let b=a.getX(x),g=a.getX(x+1),v=a.getX(x+2);r=Gr(this,o,e,n,c,h,f,b,g,v),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,p=u.length;m<p;m++){let x=u[m],_=o[x.materialIndex],b=Math.max(x.start,d.start),g=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let v=b,M=g;v<M;v+=3){let T=v,S=v+1,E=v+2;r=Gr(this,_,e,n,c,h,f,T,S,E),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),p=Math.min(l.count,d.start+d.count);for(let x=m,_=p;x<_;x+=3){let b=x,g=x+1,v=x+2;r=Gr(this,o,e,n,c,h,f,b,g,v),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function nh(i,e,t,n,r,s,o,a){let l;if(e.side===Ka?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===jr,a),l===null)return null;Vr.copy(a),Vr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Vr);return c<t.near||c>t.far?null:{distance:c,point:Vr.clone(),object:i}}function Gr(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Br),i.getVertexPosition(l,kr),i.getVertexPosition(c,zr);let h=nh(i,e,t,n,Br,kr,zr,qa);if(h){let f=new R;yn.getBarycoord(qa,Br,kr,zr,f),r&&(h.uv=yn.getInterpolatedAttribute(r,a,l,c,f,new ie)),s&&(h.uv1=yn.getInterpolatedAttribute(s,a,l,c,f,new ie)),o&&(h.normal=yn.getInterpolatedAttribute(o,a,l,c,f,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new R,materialIndex:0};yn.getNormal(Br,kr,zr,u.normal),h.face=u,h.barycoord=f}return h}var Xi=class i extends nt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,r,o,2),m("x","z","y",1,-1,e,n,-t,r,o,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(f,2));function m(p,x,_,b,g,v,M,T,S,E,C){let D=v/S,F=M/E,V=v/2,H=M/2,$=T/2,j=S+1,ae=E+1,de=0,Ce=0,k=new R;for(let X=0;X<ae;X++){let N=X*F-H;for(let oe=0;oe<j;oe++){let xe=oe*D-V;k[p]=xe*b,k[x]=N*g,k[_]=$,c.push(k.x,k.y,k.z),k[p]=0,k[x]=0,k[_]=T>0?1:-1,h.push(k.x,k.y,k.z),f.push(oe/S),f.push(1-X/E),de+=1}}for(let X=0;X<E;X++)for(let N=0;N<S;N++){let oe=u+N+j*X,xe=u+N+j*(X+1),ve=u+(N+1)+j*(X+1),ce=u+(N+1)+j*X;l.push(oe,xe,ce),l.push(xe,ve,ce),Ce+=6}a.addGroup(d,Ce,C),d+=Ce,u+=de}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function al(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function dt(i){let e={};for(let t=0;t<i.length;t++){let n=al(i[t]);for(let r in n)e[r]=n[r]}return e}var Vt=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var $i=class i extends nt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],u=[],d=[],m=0,p=[],x=n/2,_=0;b(),o===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new Ne(f,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(d,2));function b(){let v=new R,M=new R,T=0,S=(t-e)/n;for(let E=0;E<=s;E++){let C=[],D=E/s,F=D*(t-e)+e;for(let V=0;V<=r;V++){let H=V/r,$=H*l+a,j=Math.sin($),ae=Math.cos($);M.x=F*j,M.y=-D*n+x,M.z=F*ae,f.push(M.x,M.y,M.z),v.set(j,S,ae).normalize(),u.push(v.x,v.y,v.z),d.push(H,1-D),C.push(m++)}p.push(C)}for(let E=0;E<r;E++)for(let C=0;C<s;C++){let D=p[C][E],F=p[C+1][E],V=p[C+1][E+1],H=p[C][E+1];(e>0||C!==0)&&(h.push(D,F,H),T+=3),(t>0||C!==s-1)&&(h.push(F,V,H),T+=3)}c.addGroup(_,T,0),_+=T}function g(v){let M=m,T=new ie,S=new R,E=0,C=v===!0?e:t,D=v===!0?1:-1;for(let V=1;V<=r;V++)f.push(0,x*D,0),u.push(0,D,0),d.push(.5,.5),m++;let F=m;for(let V=0;V<=r;V++){let $=V/r*l+a,j=Math.cos($),ae=Math.sin($);S.x=C*ae,S.y=x*D,S.z=C*j,f.push(S.x,S.y,S.z),u.push(0,D,0),T.x=j*.5+.5,T.y=ae*.5*D+.5,d.push(T.x,T.y),m++}for(let V=0;V<r;V++){let H=M+V,$=F+V;v===!0?h.push($,$+1,H):h.push($+1,$,H),E+=3}c.addGroup(_,E,v===!0?1:2),_+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var vt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let h=n[r],u=n[r+1]-h,d=(o-h)/u;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ie:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,r=[],s=[],o=[],a=new R,l=new Le;for(let d=0;d<=e;d++){let m=d/e;r[d]=this.getTangentAt(m,new R)}s[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),f=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ee(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Ee(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],d*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},pi=class extends vt{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ie){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},os=class extends pi{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ko(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,f){let u=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,r(o,a,u,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var Wr=new R,oo=new ko,ao=new ko,lo=new ko,On=class extends vt{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new R){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(Wr.subVectors(r[0],r[1]).add(r[0]),c=Wr);let f=r[a%s],u=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Wr.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Wr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(h),d);p<1e-4&&(p=1),m<1e-4&&(m=p),x<1e-4&&(x=p),oo.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,p,x),ao.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,p,x),lo.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,p,x)}else this.curveType==="catmullrom"&&(oo.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),ao.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),lo.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(oo.calc(l),ao.calc(l),lo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new R().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ya(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function ih(i,e){let t=1-i;return t*t*e}function rh(i,e){return 2*(1-i)*i*e}function sh(i,e){return i*i*e}function zi(i,e,t,n){return ih(i,e)+rh(i,t)+sh(i,n)}function oh(i,e){let t=1-i;return t*t*t*e}function ah(i,e){let t=1-i;return 3*t*t*i*e}function lh(i,e){return 3*(1-i)*i*i*e}function ch(i,e){return i*i*i*e}function Hi(i,e,t,n,r){return oh(i,e)+ah(i,t)+lh(i,n)+ch(i,r)}var qi=class extends vt{constructor(e=new ie,t=new ie,n=new ie,r=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ie){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Hi(e,r.x,s.x,o.x,a.x),Hi(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},as=class extends vt{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Hi(e,r.x,s.x,o.x,a.x),Hi(e,r.y,s.y,o.y,a.y),Hi(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yi=class extends vt{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ls=class extends vt{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zi=class extends vt{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(zi(e,r.x,s.x,o.x),zi(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ji=class extends vt{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(zi(e,r.x,s.x,o.x),zi(e,r.y,s.y,o.y),zi(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ji=class extends vt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(Ya(a,l.x,c.x,h.x,f.x),Ya(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ie().fromArray(r))}return this}},cs=Object.freeze({__proto__:null,ArcCurve:os,CatmullRomCurve3:On,CubicBezierCurve:qi,CubicBezierCurve3:as,EllipseCurve:pi,LineCurve:Yi,LineCurve3:ls,QuadraticBezierCurve:Zi,QuadraticBezierCurve3:ji,SplineCurve:Ji}),hs=class extends vt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cs[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new cs[r.type]().fromJSON(r))}return this}},Bn=class extends hs{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Yi(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Zi(this.currentPoint.clone(),new ie(e,t),new ie(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new qi(this.currentPoint.clone(),new ie(e,t),new ie(n,r),new ie(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ji(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new pi(e,t,n,r,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},mi=class extends Bn{constructor(e){super(e),this.uuid=xi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Bn().fromJSON(r))}return this}};function hh(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=ll(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=mh(i,e,s,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,f=-1/0;for(let u=t;u<r;u+=t){let d=i[u],m=i[u+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>f&&(f=m)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Ki(s,o,t,a,l,c,0),o}function ll(i,e,t,n,r){let s;if(r===Th(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Za(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Za(o/n|0,i[o],i[o+1],s);return s&&gi(s,s.next)&&(er(s),s=s.next),s}function kn(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(gi(t,t.next)||Xe(t.prev,t,t.next)===0)){if(er(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ki(i,e,t,n,r,s,o){if(!i)return;!o&&s&&vh(i,n,r,s);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?fh(i,n,r,s):uh(i)){e.push(l.i,i.i,c.i),er(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=dh(kn(i),e),Ki(i,e,t,n,r,s,2)):o===2&&ph(i,e,t,n,r,s):Ki(kn(i),e,t,n,r,s,1);break}}}function uh(i){let e=i.prev,t=i,n=i.next;if(Xe(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(r,s,o),f=Math.min(a,l,c),u=Math.max(r,s,o),d=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&ki(r,a,s,l,o,c,m.x,m.y)&&Xe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function fh(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Xe(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,f=s.y,u=o.y,d=Math.min(a,l,c),m=Math.min(h,f,u),p=Math.max(a,l,c),x=Math.max(h,f,u),_=To(d,m,e,t,n),b=To(p,x,e,t,n),g=i.prevZ,v=i.nextZ;for(;g&&g.z>=_&&v&&v.z<=b;){if(g.x>=d&&g.x<=p&&g.y>=m&&g.y<=x&&g!==r&&g!==o&&ki(a,h,l,f,c,u,g.x,g.y)&&Xe(g.prev,g,g.next)>=0||(g=g.prevZ,v.x>=d&&v.x<=p&&v.y>=m&&v.y<=x&&v!==r&&v!==o&&ki(a,h,l,f,c,u,v.x,v.y)&&Xe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;g&&g.z>=_;){if(g.x>=d&&g.x<=p&&g.y>=m&&g.y<=x&&g!==r&&g!==o&&ki(a,h,l,f,c,u,g.x,g.y)&&Xe(g.prev,g,g.next)>=0)return!1;g=g.prevZ}for(;v&&v.z<=b;){if(v.x>=d&&v.x<=p&&v.y>=m&&v.y<=x&&v!==r&&v!==o&&ki(a,h,l,f,c,u,v.x,v.y)&&Xe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function dh(i,e){let t=i;do{let n=t.prev,r=t.next.next;!gi(n,r)&&hl(n,t,t.next,r)&&Qi(n,r)&&Qi(r,n)&&(e.push(n.i,t.i,r.i),er(t),er(t.next),t=i=r),t=t.next}while(t!==i);return kn(t)}function ph(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Sh(o,a)){let l=ul(o,a);o=kn(o,o.next),l=kn(l,l.next),Ki(o,e,t,n,r,s,0),Ki(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function mh(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=ll(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(bh(c))}r.sort(gh);for(let s=0;s<r.length;s++)t=xh(r[s],t);return t}function gh(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function xh(i,e){let t=_h(i,e);if(!t)return e;let n=ul(t,i);return kn(n,n.next),kn(t,t.next)}function _h(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(gi(i,t))return t;do{if(gi(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&cl(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let f=Math.abs(r-t.y)/(n-t.x);Qi(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&yh(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function yh(i,e){return Xe(i.prev,i,e.prev)<0&&Xe(e.next,i,i.next)<0}function vh(i,e,t,n){let r=i;do r.z===0&&(r.z=To(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Mh(r)}function Mh(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function To(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function bh(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function cl(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function ki(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&cl(i,e,t,n,r,s,o,a)}function Sh(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!wh(i,e)&&(Qi(i,e)&&Qi(e,i)&&Eh(i,e)&&(Xe(i.prev,i,e.prev)||Xe(i,e.prev,e))||gi(i,e)&&Xe(i.prev,i,i.next)>0&&Xe(e.prev,e,e.next)>0)}function Xe(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function gi(i,e){return i.x===e.x&&i.y===e.y}function hl(i,e,t,n){let r=$r(Xe(i,e,t)),s=$r(Xe(i,e,n)),o=$r(Xe(t,n,i)),a=$r(Xe(t,n,e));return!!(r!==s&&o!==a||r===0&&Xr(i,t,e)||s===0&&Xr(i,n,e)||o===0&&Xr(t,i,n)||a===0&&Xr(t,e,n))}function Xr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function $r(i){return i>0?1:i<0?-1:0}function wh(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&hl(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Qi(i,e){return Xe(i.prev,i,i.next)<0?Xe(i,e,i.next)>=0&&Xe(i,i.prev,e)>=0:Xe(i,e,i.prev)<0||Xe(i,i.next,e)<0}function Eh(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ul(i,e){let t=Ao(i.i,i.x,i.y),n=Ao(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Za(i,e,t,n){let r=Ao(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function er(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ao(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Th(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Co=class{static triangulate(e,t,n=2){return hh(e,t,n)}},zt=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];ja(e),Ja(n,e);let o=e.length;t.forEach(ja);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Ja(n,t[l]);let a=Co.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function ja(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ja(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var tr=class i extends nt{constructor(e=new mi([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ne(r,3)),this.setAttribute("uv",new Ne(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,p=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Ah,g,v=!1,M,T,S,E;_&&(g=_.getSpacedPoints(h),v=!0,u=!1,M=_.computeFrenetFrames(h,!1),T=new R,S=new R,E=new R),u||(x=0,d=0,m=0,p=0);let C=a.extractPoints(c),D=C.shape,F=C.holes;if(!zt.isClockWise(D)){D=D.reverse();for(let z=0,G=F.length;z<G;z++){let q=F[z];zt.isClockWise(q)&&(F[z]=q.reverse())}}function H(z){let q=10000000000000001e-36,Q=z[0];for(let ee=1;ee<=z.length;ee++){let ue=ee%z.length,he=z[ue],I=he.x-Q.x,B=he.y-Q.y,te=I*I+B*B,ne=Math.max(Math.abs(he.x),Math.abs(he.y),Math.abs(Q.x),Math.abs(Q.y)),we=q*ne*ne;if(te<=we){z.splice(ue,1),ee--;continue}Q=he}}H(D),F.forEach(H);let $=F.length,j=D;for(let z=0;z<$;z++){let G=F[z];D=D.concat(G)}function ae(z,G,q){return G||console.error("THREE.ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(G,q)}let de=D.length;function Ce(z,G,q){let Q,ee,ue,he=z.x-G.x,I=z.y-G.y,B=q.x-z.x,te=q.y-z.y,ne=he*he+I*I,we=he*te-I*B;if(Math.abs(we)>Number.EPSILON){let ge=Math.sqrt(ne),Oe=Math.sqrt(B*B+te*te),w=G.x-I/ge,O=G.y+he/ge,U=q.x-te/Oe,Y=q.y+B/Oe,Te=((U-w)*te-(Y-O)*B)/(he*te-I*B);Q=w+he*Te-z.x,ee=O+I*Te-z.y;let He=Q*Q+ee*ee;if(He<=2)return new ie(Q,ee);ue=Math.sqrt(He/2)}else{let ge=!1;he>Number.EPSILON?B>Number.EPSILON&&(ge=!0):he<-Number.EPSILON?B<-Number.EPSILON&&(ge=!0):Math.sign(I)===Math.sign(te)&&(ge=!0),ge?(Q=-I,ee=he,ue=Math.sqrt(ne)):(Q=he,ee=I,ue=Math.sqrt(ne/2))}return new ie(Q/ue,ee/ue)}let k=[];for(let z=0,G=j.length,q=G-1,Q=z+1;z<G;z++,q++,Q++)q===G&&(q=0),Q===G&&(Q=0),k[z]=Ce(j[z],j[q],j[Q]);let X=[],N,oe=k.concat();for(let z=0,G=$;z<G;z++){let q=F[z];N=[];for(let Q=0,ee=q.length,ue=ee-1,he=Q+1;Q<ee;Q++,ue++,he++)ue===ee&&(ue=0),he===ee&&(he=0),N[Q]=Ce(q[Q],q[ue],q[he]);X.push(N),oe=oe.concat(N)}let xe;if(x===0)xe=zt.triangulateShape(j,F);else{let z=[],G=[];for(let q=0;q<x;q++){let Q=q/x,ee=d*Math.cos(Q*Math.PI/2),ue=m*Math.sin(Q*Math.PI/2)+p;for(let he=0,I=j.length;he<I;he++){let B=ae(j[he],k[he],ue);be(B.x,B.y,-ee),Q===0&&z.push(B)}for(let he=0,I=$;he<I;he++){let B=F[he];N=X[he];let te=[];for(let ne=0,we=B.length;ne<we;ne++){let ge=ae(B[ne],N[ne],ue);be(ge.x,ge.y,-ee),Q===0&&te.push(ge)}Q===0&&G.push(te)}}xe=zt.triangulateShape(z,G)}let ve=xe.length,ce=m+p;for(let z=0;z<de;z++){let G=u?ae(D[z],oe[z],ce):D[z];v?(S.copy(M.normals[0]).multiplyScalar(G.x),T.copy(M.binormals[0]).multiplyScalar(G.y),E.copy(g[0]).add(S).add(T),be(E.x,E.y,E.z)):be(G.x,G.y,0)}for(let z=1;z<=h;z++)for(let G=0;G<de;G++){let q=u?ae(D[G],oe[G],ce):D[G];v?(S.copy(M.normals[z]).multiplyScalar(q.x),T.copy(M.binormals[z]).multiplyScalar(q.y),E.copy(g[z]).add(S).add(T),be(E.x,E.y,E.z)):be(q.x,q.y,f/h*z)}for(let z=x-1;z>=0;z--){let G=z/x,q=d*Math.cos(G*Math.PI/2),Q=m*Math.sin(G*Math.PI/2)+p;for(let ee=0,ue=j.length;ee<ue;ee++){let he=ae(j[ee],k[ee],Q);be(he.x,he.y,f+q)}for(let ee=0,ue=F.length;ee<ue;ee++){let he=F[ee];N=X[ee];for(let I=0,B=he.length;I<B;I++){let te=ae(he[I],N[I],Q);v?be(te.x,te.y+g[h-1].y,g[h-1].x+q):be(te.x,te.y,f+q)}}}Me(),Fe();function Me(){let z=r.length/3;if(u){let G=0,q=de*G;for(let Q=0;Q<ve;Q++){let ee=xe[Q];Ge(ee[2]+q,ee[1]+q,ee[0]+q)}G=h+x*2,q=de*G;for(let Q=0;Q<ve;Q++){let ee=xe[Q];Ge(ee[0]+q,ee[1]+q,ee[2]+q)}}else{for(let G=0;G<ve;G++){let q=xe[G];Ge(q[2],q[1],q[0])}for(let G=0;G<ve;G++){let q=xe[G];Ge(q[0]+de*h,q[1]+de*h,q[2]+de*h)}}n.addGroup(z,r.length/3-z,0)}function Fe(){let z=r.length/3,G=0;Re(j,G),G+=j.length;for(let q=0,Q=F.length;q<Q;q++){let ee=F[q];Re(ee,G),G+=ee.length}n.addGroup(z,r.length/3-z,1)}function Re(z,G){let q=z.length;for(;--q>=0;){let Q=q,ee=q-1;ee<0&&(ee=z.length-1);for(let ue=0,he=h+x*2;ue<he;ue++){let I=de*ue,B=de*(ue+1),te=G+Q+I,ne=G+ee+I,we=G+ee+B,ge=G+Q+B;lt(te,ne,we,ge)}}}function be(z,G,q){l.push(z),l.push(G),l.push(q)}function Ge(z,G,q){$e(z),$e(G),$e(q);let Q=r.length/3,ee=b.generateTopUV(n,r,Q-3,Q-2,Q-1);We(ee[0]),We(ee[1]),We(ee[2])}function lt(z,G,q,Q){$e(z),$e(G),$e(Q),$e(G),$e(q),$e(Q);let ee=r.length/3,ue=b.generateSideWallUV(n,r,ee-6,ee-3,ee-2,ee-1);We(ue[0]),We(ue[1]),We(ue[3]),We(ue[1]),We(ue[2]),We(ue[3])}function $e(z){r.push(l[z*3+0]),r.push(l[z*3+1]),r.push(l[z*3+2])}function We(z){s.push(z.x),s.push(z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ch(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new cs[r.type]().fromJSON(r)),new i(n,e.options)}},Ah={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],h=e[r*3+1];return[new ie(s,o),new ie(a,l),new ie(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[r*3],d=e[r*3+1],m=e[r*3+2],p=e[s*3],x=e[s*3+1],_=e[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ie(o,1-l),new ie(c,1-f),new ie(u,1-m),new ie(p,1-_)]:[new ie(a,1-l),new ie(h,1-f),new ie(d,1-m),new ie(x,1-_)]}};function Ch(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var nr=class i extends nt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new R,u=new R,d=[],m=[],p=[],x=[];for(let _=0;_<=n;_++){let b=[],g=_/n,v=0;_===0&&o===0?v=.5/t:_===n&&l===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){let T=M/t;f.x=-e*Math.cos(r+T*s)*Math.sin(o+g*a),f.y=e*Math.cos(o+g*a),f.z=e*Math.sin(r+T*s)*Math.sin(o+g*a),m.push(f.x,f.y,f.z),u.copy(f).normalize(),p.push(u.x,u.y,u.z),x.push(T+v,1-g),b.push(c++)}h.push(b)}for(let _=0;_<n;_++)for(let b=0;b<t;b++){let g=h[_][b+1],v=h[_][b],M=h[_+1][b],T=h[_+1][b+1];(_!==0||o>0)&&d.push(g,v,T),(_!==n-1||l<Math.PI)&&d.push(v,M,T)}this.setIndex(d),this.setAttribute("position",new Ne(m,3)),this.setAttribute("normal",new Ne(p,3)),this.setAttribute("uv",new Ne(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ir=class i extends nt{constructor(e=new ji(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new R,l=new R,c=new ie,h=new R,f=[],u=[],d=[],m=[];p(),this.setIndex(m),this.setAttribute("position",new Ne(f,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(d,2));function p(){for(let g=0;g<t;g++)x(g);x(s===!1?t:0),b(),_()}function x(g){h=e.getPointAt(g/t,h);let v=o.normals[g],M=o.binormals[g];for(let T=0;T<=r;T++){let S=T/r*Math.PI*2,E=Math.sin(S),C=-Math.cos(S);l.x=C*v.x+E*M.x,l.y=C*v.y+E*M.y,l.z=C*v.z+E*M.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function _(){for(let g=1;g<=t;g++)for(let v=1;v<=r;v++){let M=(r+1)*(g-1)+(v-1),T=(r+1)*g+(v-1),S=(r+1)*g+v,E=(r+1)*(g-1)+v;m.push(M,T,E),m.push(T,S,E)}}function b(){for(let g=0;g<=t;g++)for(let v=0;v<=r;v++)c.x=g/t,c.y=v/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new cs[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function qr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Rh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var zn=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},us=class extends zn{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:go,endingEnd:go}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case xo:s=e,a=2*t-n;break;case _o:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xo:o=e,l=2*n-t;break;case _o:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-t)/(r-t),p=m*m,x=p*m,_=-u*x+2*u*p-u*m,b=(1+u)*x+(-1.5-2*u)*p+(-.5+u)*m+1,g=(-1-d)*x+(1.5+d)*p+.5*m,v=d*x-d*p;for(let M=0;M!==a;++M)s[M]=_*o[h+M]+b*o[c+M]+g*o[l+M]+v*o[f+M];return s}},fs=class extends zn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(r-t),f=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*f+o[l+u]*h;return s}},ds=class extends zn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Mt=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qr(t,this.TimeBufferType),this.values=qr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qr(e.times,Array),values:qr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ds(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new us(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Gi:t=this.InterpolantFactoryMethodDiscrete;break;case Jr:t=this.InterpolantFactoryMethodLinear;break;case Yr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gi;case this.InterpolantFactoryMethodLinear:return Jr;case this.InterpolantFactoryMethodSmooth:return Yr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Rh(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Yr,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let p=t[f+m];if(p!==t[u+m]||p!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Mt.prototype.ValueTypeName="";Mt.prototype.TimeBufferType=Float32Array;Mt.prototype.ValueBufferType=Float32Array;Mt.prototype.DefaultInterpolation=Jr;var Mn=class extends Mt{constructor(e,t,n){super(e,t,n)}};Mn.prototype.ValueTypeName="bool";Mn.prototype.ValueBufferType=Array;Mn.prototype.DefaultInterpolation=Gi;Mn.prototype.InterpolantFactoryMethodLinear=void 0;Mn.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Mt{constructor(e,t,n,r){super(e,t,n,r)}};ps.prototype.ValueTypeName="color";var ms=class extends Mt{constructor(e,t,n,r){super(e,t,n,r)}};ms.prototype.ValueTypeName="number";var gs=class extends zn{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ht.slerpFlat(s,0,o,c-a,o,c,l);return s}},rr=class extends Mt{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new gs(this.times,this.values,this.getValueSize(),e)}};rr.prototype.ValueTypeName="quaternion";rr.prototype.InterpolantFactoryMethodSmooth=void 0;var bn=class extends Mt{constructor(e,t,n){super(e,t,n)}};bn.prototype.ValueTypeName="string";bn.prototype.ValueBufferType=Array;bn.prototype.DefaultInterpolation=Gi;bn.prototype.InterpolantFactoryMethodLinear=void 0;bn.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Mt{constructor(e,t,n,r){super(e,t,n,r)}};xs.prototype.ValueTypeName="vector";var _s=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},fl=new _s,ys=class{constructor(e){this.manager=e!==void 0?e:fl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ys.DEFAULT_MATERIAL_NAME="__DEFAULT";var zo="\\[\\]\\.:\\/",Ih=new RegExp("["+zo+"]","g"),Ho="[^"+zo+"]",Ph="[^"+zo.replace("\\.","")+"]",Dh=/((?:WC+[\/:])*)/.source.replace("WC",Ho),Lh=/(WCOD+)?/.source.replace("WCOD",Ph),Uh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ho),Fh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ho),Nh=new RegExp("^"+Dh+Lh+Uh+Fh+"$"),Oh=["material","materials","bones","map"],Ro=class{constructor(e,t,n){let r=n||Be.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Be=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ih,"")}static parseTrackName(e){let t=Nh.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Oh.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Ro;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Up=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Xh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$h=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,qh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jh=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Kh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qh=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,eu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,iu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ru=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,su=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ou=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,au=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,uu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,du=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,pu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,mu=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,gu=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,xu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_u=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mu="gl_FragColor = linearToOutputTexel( gl_FragColor );",bu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Su=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,wu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Eu=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Tu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Au=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Cu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ru=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Iu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Du=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Lu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fu=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nu=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Ou=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Bu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ku=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hu=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Gu=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Wu=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Xu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$u=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ju=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ju=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ku=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ef=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,of=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,af=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,lf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,hf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ff=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,df=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,mf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_f=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Mf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ef=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Af=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Cf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Rf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,If=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Pf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Df=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Lf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Uf=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ff=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Of=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,kf=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Wf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$f=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Kf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Qf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ed=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,td=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,id=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,rd=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,od=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ad=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ld=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cd=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,hd=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ud=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,fd=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,dd=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pd=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,md=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,gd=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xd=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_d=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yd=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,vd=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Md=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bd=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Sd=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wd=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ae={alphahash_fragment:Xh,alphahash_pars_fragment:$h,alphamap_fragment:qh,alphamap_pars_fragment:Yh,alphatest_fragment:Zh,alphatest_pars_fragment:jh,aomap_fragment:Jh,aomap_pars_fragment:Kh,batching_pars_vertex:Qh,batching_vertex:eu,begin_vertex:tu,beginnormal_vertex:nu,bsdfs:iu,iridescence_fragment:ru,bumpmap_pars_fragment:su,clipping_planes_fragment:ou,clipping_planes_pars_fragment:au,clipping_planes_pars_vertex:lu,clipping_planes_vertex:cu,color_fragment:hu,color_pars_fragment:uu,color_pars_vertex:fu,color_vertex:du,common:pu,cube_uv_reflection_fragment:mu,defaultnormal_vertex:gu,displacementmap_pars_vertex:xu,displacementmap_vertex:_u,emissivemap_fragment:yu,emissivemap_pars_fragment:vu,colorspace_fragment:Mu,colorspace_pars_fragment:bu,envmap_fragment:Su,envmap_common_pars_fragment:wu,envmap_pars_fragment:Eu,envmap_pars_vertex:Tu,envmap_physical_pars_fragment:Ou,envmap_vertex:Au,fog_vertex:Cu,fog_pars_vertex:Ru,fog_fragment:Iu,fog_pars_fragment:Pu,gradientmap_pars_fragment:Du,lightmap_pars_fragment:Lu,lights_lambert_fragment:Uu,lights_lambert_pars_fragment:Fu,lights_pars_begin:Nu,lights_toon_fragment:Bu,lights_toon_pars_fragment:ku,lights_phong_fragment:zu,lights_phong_pars_fragment:Hu,lights_physical_fragment:Vu,lights_physical_pars_fragment:Gu,lights_fragment_begin:Wu,lights_fragment_maps:Xu,lights_fragment_end:$u,logdepthbuf_fragment:qu,logdepthbuf_pars_fragment:Yu,logdepthbuf_pars_vertex:Zu,logdepthbuf_vertex:ju,map_fragment:Ju,map_pars_fragment:Ku,map_particle_fragment:Qu,map_particle_pars_fragment:ef,metalnessmap_fragment:tf,metalnessmap_pars_fragment:nf,morphinstance_vertex:rf,morphcolor_vertex:sf,morphnormal_vertex:of,morphtarget_pars_vertex:af,morphtarget_vertex:lf,normal_fragment_begin:cf,normal_fragment_maps:hf,normal_pars_fragment:uf,normal_pars_vertex:ff,normal_vertex:df,normalmap_pars_fragment:pf,clearcoat_normal_fragment_begin:mf,clearcoat_normal_fragment_maps:gf,clearcoat_pars_fragment:xf,iridescence_pars_fragment:_f,opaque_fragment:yf,packing:vf,premultiplied_alpha_fragment:Mf,project_vertex:bf,dithering_fragment:Sf,dithering_pars_fragment:wf,roughnessmap_fragment:Ef,roughnessmap_pars_fragment:Tf,shadowmap_pars_fragment:Af,shadowmap_pars_vertex:Cf,shadowmap_vertex:Rf,shadowmask_pars_fragment:If,skinbase_vertex:Pf,skinning_pars_vertex:Df,skinning_vertex:Lf,skinnormal_vertex:Uf,specularmap_fragment:Ff,specularmap_pars_fragment:Nf,tonemapping_fragment:Of,tonemapping_pars_fragment:Bf,transmission_fragment:kf,transmission_pars_fragment:zf,uv_pars_fragment:Hf,uv_pars_vertex:Vf,uv_vertex:Gf,worldpos_vertex:Wf,background_vert:Xf,background_frag:$f,backgroundCube_vert:qf,backgroundCube_frag:Yf,cube_vert:Zf,cube_frag:jf,depth_vert:Jf,depth_frag:Kf,distanceRGBA_vert:Qf,distanceRGBA_frag:ed,equirect_vert:td,equirect_frag:nd,linedashed_vert:id,linedashed_frag:rd,meshbasic_vert:sd,meshbasic_frag:od,meshlambert_vert:ad,meshlambert_frag:ld,meshmatcap_vert:cd,meshmatcap_frag:hd,meshnormal_vert:ud,meshnormal_frag:fd,meshphong_vert:dd,meshphong_frag:pd,meshphysical_vert:md,meshphysical_frag:gd,meshtoon_vert:xd,meshtoon_frag:_d,points_vert:yd,points_frag:vd,shadow_vert:Md,shadow_frag:bd,sprite_vert:Sd,sprite_frag:wd},J={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},dl={basic:{uniforms:dt([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:dt([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:dt([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:dt([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:dt([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new Je(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:dt([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:dt([J.points,J.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:dt([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:dt([J.common,J.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:dt([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:dt([J.sprite,J.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distanceRGBA:{uniforms:dt([J.common,J.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distanceRGBA_vert,fragmentShader:Ae.distanceRGBA_frag},shadow:{uniforms:dt([J.lights,J.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};dl.physical={uniforms:dt([dl.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var Hn=(1+Math.sqrt(5))/2,_i=1/Hn,Mx=[new R(-Hn,_i,0),new R(Hn,_i,0),new R(-_i,0,Hn),new R(_i,0,Hn),new R(0,Hn,-_i),new R(0,Hn,_i),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];var bx=new Float32Array(16),Sx=new Float32Array(9),wx=new Float32Array(4);var Ex={[Io]:Po,[Do]:Fo,[Lo]:No,[Vi]:Uo,[Po]:Io,[Fo]:Do,[No]:Lo,[Uo]:Vi};function ml(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new nt,c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in s){let f=pl(s[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let p=0;p<o[h].length;++p)d.push(o[h][p][u]);let m=pl(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function pl(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new It(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<t;m++){let p=h.getComponent(u,m);a.setComponent(u+f,m,p)}}else o.set(h.array,l);l+=h.count*t}return r!==void 0&&(a.gpuType=r),a}function gl(i,e=Math.PI/3){let t=Math.cos(e),n=(1+1e-10)*100,r=[new R,new R,new R],s=new R,o=new R,a=new R,l=new R;function c(p){let x=~~(p.x*n),_=~~(p.y*n),b=~~(p.z*n);return`${x},${_},${b}`}let h=i.index?i.toNonIndexed():i,f=h.attributes.position,u={};for(let p=0,x=f.count/3;p<x;p++){let _=3*p,b=r[0].fromBufferAttribute(f,_+0),g=r[1].fromBufferAttribute(f,_+1),v=r[2].fromBufferAttribute(f,_+2);s.subVectors(v,g),o.subVectors(b,g);let M=new R().crossVectors(s,o).normalize();for(let T=0;T<3;T++){let S=r[T],E=c(S);E in u||(u[E]=[]),u[E].push(M)}}let d=new Float32Array(f.count*3),m=new It(d,3,!1);for(let p=0,x=f.count/3;p<x;p++){let _=3*p,b=r[0].fromBufferAttribute(f,_+0),g=r[1].fromBufferAttribute(f,_+1),v=r[2].fromBufferAttribute(f,_+2);s.subVectors(v,g),o.subVectors(b,g),a.crossVectors(s,o).normalize();for(let M=0;M<3;M++){let T=r[M],S=c(T),E=u[S];l.set(0,0,0);for(let C=0,D=E.length;C<D;C++){let F=E[C];a.dot(F)>t&&l.add(F)}l.normalize(),m.setXYZ(_+M,l.x,l.y,l.z)}}return h.setAttribute("normal",m),h}var ke=Math.PI/180,Vo=Math.PI,Ed=Vo*2,A=[-1,1],pe=(i,e,t)=>new R(i,e,t),sr=i=>Array.isArray(i)?pe(...i):i,ot=(i,e,t)=>new Le().makeTranslation(i,e,t),Gt=(i=0,e=0,t=0,n="XYZ")=>new Le().makeRotationFromEuler(new vn(i*ke,e*ke,t*ke,n)),qe=(i,e,t,n=0,r=0,s=0,o)=>ot(i,e,t).multiply(Gt(n,r,s,o)),bs=i=>typeof i=="string"?{x:pe(1,0,0),y:pe(0,1,0),z:pe(0,0,1)}[i]:sr(i).clone().normalize();function yl(i,e,t,n=[0,0,0]){return ot(...i.map((r,s)=>r+n[s])).multiply(new Le().makeRotationAxis(bs(e),t*ke)).multiply(ot(...i.map(r=>-r)))}var ye=(i,e,t,n,r=[0,0,0],s=0,o=100)=>({key:i,pivot:e,axis:t,angle:n,shift:r,from:s,to:o}),Wt=(i,e,t,n)=>ye(i,[0,0,0],"x",0,e,t,n),Pt=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),wn={white:15462128,snow:16119543,off:13555162,ceramic:14673129,whiteEdge:10660791,blue:1404117,sky:2128348,navy:870298,blueEdge:1062248,deep:730443,red:15021876,vermilion:15088688,crimson:10624289,maroon:7476510,yellow:16756251,gold:16761125,amber:15241490,shade:11821067,eye:16761639,lens:13246002,graphite:4147802,carbon:3029064,gun:4279905,steel:6517639,nickel:9149100,alloy:5464437,iron:3424080,black:1186342,rubber:2436667,slot:1450549,void:725018,seam:7832724,frost:12639732,glass:12179172,window:4678268,beam:16741807,beamcore:16760284,ink:2701387,paint:14563390,greyInk:5661554,snowInk:15856890,goldInk:16762412,clearEye:9545139,foilEdge:12548112,ruby:9308453},vs=0,Ms="";function ar(i,e=2,t=""){let n=vs,r=Ms;vs=e,Ms=t;try{i()}finally{vs=n,Ms=r}}function vl(){for(let i of qt){i.node=new Vt,i.node.name=i.key,i.node.matrixAutoUpdate=!1;for(let e of i.parts)e.node=null,e.idx=Ze.indexOf(e)+1,e.motion=[],e.rest=new Le}}function Ie(i,e=new Le,t=[]){return(n,r,s={})=>{let o=fe[i].parts.find(l=>l.raw===n&&!l.node);if(!o)throw Error("Missing or duplicate "+i+" / "+n);let a=new Vt;return a.name=o.key,a.matrixAutoUpdate=!1,Object.assign(o,{node:a,dir:r,rest:e,motion:t},s),a.userData.p=o,fe[i].node.add(a),a}}function Z(i,e=[0,0,0],t=[0,0,0],n="XYZ"){let r=new Vt;return r.position.set(...e),r.rotation.set(...t.map(s=>s*ke),n),i.add(r),r}function bt(i,e,t,n=0,r=0,s=0,o){let a=new di(t,null);return a.position.set(n,r,s),o&&a.rotation.set(...o.map(l=>l*ke)),a.userData={color:e,layer:vs,placement:Ms},i.add(a),a}function or(i,e,t,n){i.push(...e,...t,...n)}function Sn(i,e,t,n,r){or(i,e,t,n),or(i,e,n,r)}function xl(i,e,t,n="y",r){let s={x:h=>[h[2],h[1]],y:h=>[h[0],h[2]],z:h=>[h[0],h[1]]}[n],o=h=>h.map(f=>new ie(...s(f))),a=r?[o(r)]:[],l=zt.triangulateShape(o(e),a),c=r?e.concat(r):e;for(let[h,f,u]of l)t?or(i,c[h],c[u],c[f]):or(i,c[h],c[f],c[u])}function Go(i,e=0){let t=new nt;return t.setAttribute("position",new Ne(i,3)),e>0?t=gl(t,e*ke):t.computeVertexNormals(),t}function rn(i,e,t,n,r=0){let s=[];for(let o of n)for(let a=2;a<o.length;a++)or(s,t[o[0]],t[o[a-1]],t[o[a]]);return bt(i,e,Go(s,r))}function it(i,e,t,n=0,r=null,s=!0){let o=[];function a(l,c){for(let h=0;h<l.length-1;h++){let f=l[h],u=l[h+1];if(f.length!==u.length)throw Error("Inconsistent section lengths");for(let d=0;d<f.length;d++){let m=(d+1)%f.length;c?Sn(o,f[d],f[m],u[m],u[d]):Sn(o,f[d],u[d],u[m],f[m])}}}return a(t,!1),r&&a(r,!0),s&&(xl(o,t[0],!1,"y",r?.[0]),xl(o,t.at(-1),!0,"y",r?.at(-1))),bt(i,e,Go(o,n))}var Ml=(i,e,t=.12)=>{let n=i/2,r=e/2,s=Math.min(n,r,Math.min(i,e)*t);return[[-n+s,-r],[n-s,-r],[n,-r+s],[n,r-s],[n-s,r],[-n+s,r],[-n,r-s],[-n,-r+s]]},Td=(i,e,t=2,n=24,r=0)=>Array.from({length:n},(s,o)=>{let a=o*Ed/n+r,l=c=>Math.sign(c)*Math.abs(c)**(2/t);return[i*.5*l(Math.cos(a)),e*.5*l(Math.sin(a))]});function _l([i,e,t,n=0,r=0,s=.12],o,a=0){return(o?Td(e-a*2,t-a*2,s<1?2:s,o):Ml(e-a*2,t-a*2,s)).map(([c,h])=>[r+c,i,n+h])}function Se(i,e,t,{n=0,smooth:r=n?48:0,wall:s=0}={}){return it(i,e,t.map(o=>_l(o,n)),r,s>0?t.map(o=>_l(o,n,s)):null)}function rt(i,e,t,n,r,s=.75,o=16,a=46,l){let c=[],h=t.map(([f,u,d,m=0,p=0,x=2],_)=>{let b=[],g=[];for(let v=0;v<=o;v++){let M=(n+(r-n)*v/o)*ke,T=D=>Math.sign(D)*Math.abs(D)**(2/x),S=T(Math.cos(M)),E=T(Math.sin(M)),C=l?l(S,E,v,_):0;b.push([p+u*S/2,f+C,m+d*E/2]),g.push([p+(u/2-s)*S,f+C,m+(d/2-s)*E])}return[b,g]});for(let f=1;f<h.length;f++){let[u,d]=h[f-1],[m,p]=h[f];for(let x=0;x<o;x++)Sn(c,u[x],m[x],m[x+1],u[x+1]),Sn(c,d[x],d[x+1],p[x+1],p[x]);Sn(c,u[0],d[0],p[0],m[0]),Sn(c,u[o],m[o],p[o],d[o])}for(let f=0;f<o;f++){let[u,d]=h[0],[m,p]=h.at(-1);Sn(c,u[f],u[f+1],d[f+1],d[f]),Sn(c,m[f],p[f],p[f+1],m[f+1])}return bt(i,e,Go(c,a))}function y(i,e,t,n,r,s,o,a,l=0,c){if(!l)return bt(i,e,new Xi(s,o,a),t,n,r,c);l=Math.min(s*.42,o*.42,a*.42,l);let f=[-o*.5,-o*.5+l,o*.5-l,o*.5].map((d,m)=>{let p=m==0||m==3?l*.78:0;return Ml(s-2*p,a-2*p,(l-.8*p)/Math.min(s-2*p,a-2*p)).map(([x,_])=>[x,d,_])}),u=it(i,e,f,49);return u.position.set(t,n,r),c&&u.rotation.set(...c.map(d=>d*ke)),u}function me(i,e,t,n,r,s=0,o=[]){let a=new mi(t.map(c=>new ie(...c)));for(let c of o)a.holes.push(new Bn(c.map(h=>new ie(...h))));s=Math.min(s,r*.35);let l=new tr(a,{depth:r-2*s,bevelEnabled:s>0,bevelSize:s,bevelThickness:s,bevelSegments:1,curveSegments:12});return l.translate(0,0,-r/2+s),bt(i,e,l,0,0,n)}function W(i,e,t,n,r,s=0,o=[]){let a=me(i,e,t.map(([l,c])=>[-l,c]),0,r,s,o.map(l=>l.map(([c,h])=>[-c,h])));return a.rotation.y=Vo/2,a.position.x=n,a}function st(i,e,t,n,r,s=0,o=[]){let a=me(i,e,t,0,r,s,o);return a.rotation.x=Vo/2,a.position.y=n,a}function P(i,e,t,n,r,s,o,a="y",l=s,c=20,h=!1){let f=bt(i,e,new $i(l,s,o,c,1,h),t,n,r);return f.quaternion.setFromUnitVectors(pe(0,1,0),bs(a)),f}function Pe(i,e,t,n,r,s,o=s,a=s,l=20){let c=bt(i,e,new nr(1,l,Math.max(5,Math.floor(l*.6))),t,n,r);return c.scale.set(s,o,a),c}function Ue(i,e,t,n,r,s=r,o=12){let a=sr(t),l=sr(n),c=l.clone().sub(a);return P(i,e,...a.clone().lerp(l,.5).toArray(),r,c.length(),c,s,o)}function ze(i,e,t,n,r,s=r,o=.04){let a=sr(t),l=sr(n).clone().sub(a),c=y(i,e,...a.clone().addScaledVector(l,.5).toArray(),r,l.length(),s,o);return c.quaternion.setFromUnitVectors(pe(0,1,0),l.normalize()),c}function L(i,e,t,n,r,s,o,a,l="y",c=28){let h=Se(i,e,[[-a/2,2*s,2*s],[a/2,2*s,2*s]],{n:c,wall:s-o});return h.position.set(t,n,r),h.quaternion.setFromUnitVectors(pe(0,1,0),bs(l)),h}function Gn(i,e,t,n,r,s,o,a="x",l="graphite",c=!1){let h=bs(a),f=pe(t,n,r),u=d=>f.clone().addScaledVector(h,d).toArray();if(P(i,e,t,n,r,s*.9,o,a,s,28),L(i,e,...u(o/2+.09),s,s*.76,.23,a),P(i,l,...u(o/2+.015),s*.77,.05,a,s*.77,28),c){let d=Z(i,u(o/2+.06));d.quaternion.setFromUnitVectors(pe(0,0,1),h),y(d,e==="white"?"off":"rubber",0,0,0,s*1.38,s*.18,.1,.035,[0,0,-47])}}function bl(){let i=0,e=0;for(let t of Ze){let n=t.node;if(!n)continue;n.updateMatrixWorld(!0);let r=new Map;n.traverse(s=>{if(!s.isMesh)return;let{color:o,layer:a}=s.userData;if(!wn[o])throw Error(t.key+" color "+o);let l=o+"/"+a+"/"+(s.userData.placement||""),c=s.geometry.index?s.geometry.toNonIndexed():s.geometry;c.applyMatrix4(s.matrixWorld);for(let h in c.attributes)["position","normal"].includes(h)||c.deleteAttribute(h);r.has(l)||r.set(l,[]),r.get(l).push(c)}),n.clear();for(let[s,o]of r){let[a,l,c]=s.split("/"),h=ml(o,!1);h.computeBoundingBox(),h.computeBoundingSphere();let f=new di(h,null);f.name=t.key,f.userData={color:a,layer:+l,p:t,placement:c},n.add(f),i++,e+=h.attributes.position.count/3}t.box=new yt().setFromObject(n),t.center=t.box.getCenter(pe()),t.radius=t.box.getSize(pe()).length()*.5}return{meshes:i,triangles:e}}var Ss={A:[12,"0,10 4,0 8,0 12,10 9.3,10 8.4,7.8 3.6,7.8 2.7,10","4.3,5.8 7.7,5.8 6.3,2.1 5.7,2.1"],B:[11,"0,0 8.6,0 10.2,.5 10.8,1.8 10.8,3.9 9.6,4.9 10.9,5.7 11,8.3 10.3,9.5 8.9,10 0,10","2.4,2 8,2 8.4,2.4 8.4,3.7 7.9,4.1 2.4,4.1","2.4,5.95 8.1,5.95 8.55,6.4 8.55,7.6 8.1,8 2.4,8"],C:[11,"10.95,3.5 8.55,3.5 8.38,2.65 7.73,2.2 3.21,2.2 2.51,2.81 2.51,7.1 3.28,7.8 7.69,7.8 8.48,7.29 8.55,6.41 11,6.41 11,8 10.37,9.27 8.6,10 2.35,10 .77,9.29 0,7.62 0,2.42 .8,.79 2.46,0 8.61,0 10.32,.66 10.95,2.1"],D:[11,"0,0 8.35,0 10.21,.88 11,2.53 11,7.47 10.18,9.2 8.28,10 0,10","2.5,2.14 7.55,2.14 8.45,2.88 8.45,7.1 7.58,7.83 2.5,7.83"],E:[10,"0,0 10,0 10,2.1 2.48,2.1 2.48,4 9.56,4 9.56,5.99 2.48,5.99 2.48,7.89 10,7.89 10,10 0,10"],F:[10,"0,10 0,0 10,0 10,2.12 2.53,2.12 2.53,4.2 9.53,4.2 9.53,6.27 2.53,6.27 2.53,10"],G:[11.7,"11.45,3.24 8.93,3.24 8.57,2.39 7.91,2.1 3.12,2.1 2.47,2.76 2.47,7.1 3.22,7.84 8.32,7.84 9.1,7.39 9.1,6 5.25,6 5.25,4.18 11.58,4.18 11.58,7.87 10.98,9.35 9.25,10 2.58,10 .8,9.22 0,7.55 0,2.46 .8,.8 2.51,0 9.36,0 10.94,.64 11.45,1.83"],H:[11,"0,0 2.53,0 2.53,3.83 8.47,3.83 8.47,0 11,0 11,10 8.47,10 8.47,6.14 2.53,6.14 2.53,10 0,10"],I:[2.9,"0,0 2.9,0 2.9,10 0,10"],K:[11.9,"0,0 2.56,0 2.56,3.77 4.11,3.77 8.12,0 11.66,0 6.28,4.77 11.83,10 8.2,10 4.13,6 2.56,6 2.56,10 0,10"],L:[9.6,"0,0 2.51,0 2.51,7.72 9.6,7.72 9.6,10 0,10"],M:[14.6,"0,0 4,0 7.32,6.71 10.59,0 14.6,0 14.6,10 12.17,10 12.17,2.6 8.46,10 6.1,10 2.43,2.6 2.43,10 0,10"],N:[11.7,"0,0 3.69,0 9.24,7.35 9.24,0 11.7,0 11.7,10 8,10 2.45,2.67 2.45,10 0,10"],O:[11.6,"2.46,0 9.13,0 10.86,.78 11.6,2.5 11.6,7.5 10.86,9.23 9.13,10 2.46,10 .74,9.23 0,7.5 0,2.5 .74,.78","3.35,2.15 8.23,2.15 9.07,2.93 9.07,7.07 8.23,7.85 3.35,7.85 2.51,7.07 2.51,2.93"],P:[10.9,"0,0 8.83,0 10.21,.58 10.9,1.96 10.9,5.12 10.19,6.46 8.81,7.06 2.53,7.06 2.53,10 0,10","2.53,2.19 7.83,2.19 8.48,2.73 8.48,4.38 7.85,4.94 2.53,4.94"],R:[11,"0,0 8.95,0 10.34,.53 10.98,1.93 10.98,4.61 10.49,5.49 9.36,6.09 10.61,6.8 10.92,7.73 10.92,10 8.39,10 8.39,8.09 7.66,7.26 2.51,7.26 2.51,10 0,10","2.51,2.17 7.82,2.17 8.47,2.75 8.47,4.55 7.81,5.14 2.51,5.14"],S:[11,"10.72,3.09 8.22,3.09 8.1,2.56 7.61,2.03 3.18,2.03 2.53,2.44 2.53,3.46 3.13,3.87 8.83,4.13 10.26,4.74 10.99,5.88 10.99,8.2 10.3,9.38 8.64,10 2.13,10 .6,9.21 .04,7.96 .04,6.92 2.54,6.92 2.64,7.54 3.19,7.99 7.9,7.99 8.47,7.49 8.47,6.53 7.92,6.08 2.36,5.88 .67,5.27 0,4.25 0,1.94 .7,.69 2.41,0 8.46,0 10.04,.62 10.72,1.93"],T:[11,"0,0 11,0 11,2.34 6.77,2.34 6.77,10 4.23,10 4.23,2.34 0,2.34"],U:[11,"0,0 2.51,0 2.51,7.03 3.32,7.76 7.68,7.76 8.49,7.03 8.49,0 11,0 11,7.62 10.17,9.27 8.51,10 2.49,10 .83,9.27 0,7.62"],W:[15.8,"0,0 2.78,0 4.78,7.51 6.6,0 9.22,0 11.06,7.51 13.03,0 15.8,0 12.71,10 9.24,10 7.9,4.15 6.55,10 3.09,10"],X:[11.9,"0,0 3.48,0 5.96,3.2 8.42,0 11.83,0 7.67,4.86 11.9,10 8.44,10 5.96,6.64 3.41,10 0,10 4.24,4.86"],Y:[11.9,"0,0 3.29,0 5.95,3.88 8.6,0 11.9,0 7.23,6.01 7.23,10 4.67,10 4.67,6.01"],Z:[10.7,"0,0 10.65,0 10.65,1.95 3.94,7.8 10.7,7.8 10.7,10 0,10 0,7.94 6.61,2.19 0,2.19"],1:[5.7,"0,2.84 3.38,0 5.7,0 5.7,10 3.16,10 3.16,2.77 0,5.39"],2:[11,"0,3.9 0,2.04 .77,.76 2.4,0 8.65,0 10.35,.76 11,1.92 11,4.28 10.36,5.47 9.22,6.14 3.07,6.57 2.45,7.11 2.45,7.87 10.87,7.87 10.87,10 0,10 0,6.92 .71,5.39 2.21,4.69 7.87,4.18 8.49,3.7 8.49,2.74 7.84,2.18 3.14,2.18 2.53,2.7 2.53,3.9"],4:[11.4,"0,5.62 6.89,0 9.95,0 9.95,5.43 11.4,5.43 11.4,7.56 9.95,7.56 9.95,10 7.5,10 7.5,7.56 0,7.56","3.34,5.43 7.5,2.29 7.5,5.43"],7:[10.4,"0,0 10.4,0 10.4,2.1 5.01,10 1.73,10 7.23,2.24 0,2.24"],8:[11,"2.14,0 8.86,0 10.33,.67 10.78,1.75 10.78,3.7 9.54,4.74 10.99,5.92 10.99,8.14 10.32,9.36 8.9,10 2.1,10 .67,9.36 0,8.14 0,5.92 1.46,4.74 .22,3.7 .22,1.75 .67,.67","3.17,1.98 7.83,1.98 8.38,2.43 8.38,3.53 7.85,3.95 3.18,3.95 2.6,3.53 2.6,2.43","3,5.89 8,5.89 8.54,6.4 8.54,7.54 7.94,7.96 3.06,7.96 2.48,7.54 2.48,6.4"],"-":[5.7,"0,4.24 5.7,4.24 5.7,6.05 0,6.05"],".":[2.6,"0,7.55 2.6,7.55 2.6,10 0,10"]," ":[4.93]};Ss[0]=Ss.O;function Xo(i,e=[]){let t=a=>a.map(l=>new ie(...l)),n=t(i),r=e.map(t),s=zt.triangulateShape(n,r),o=[...n,...r.flat()];return s.map(a=>a.map(l=>o[l].toArray()))}var Wo=new Map;function Ad(i){if(Wo.has(i))return Wo.get(i);if(!Ss[i])throw new Error("No outline for "+i);let[e,...t]=Ss[i],[n,...r]=t.map(o=>o.split(" ").map(a=>a.split(",").map(Number))),s={width:e,tri:n?Xo(n,r):[]};return Wo.set(i,s),s}function Sl(i,e,t,n,r,s=.18,o=1.6){let a=Array.from(i,Ad),l=r/10,c=r*s,h=(n-c)/(a.reduce((d,m)=>d+m.width,0)+o*(a.length-1)),f=[],u=e-n/2;for(let d of a){for(let m of d.tri)f.push(m.map(([p,x])=>[u+p*h+c*(1-x*.1),t+(5-x)*l]));u+=h*(d.width+o)}return f}var wl={ア:"双眼与黑色眼框",イ:"前摄影机红片",ウ:"后摄影机红片"},El={A:"白色 E.F.S.F.",B:"深色 E.F.S.F.",C:"白色锚徽",D:"弹仓 X4",E:"锚徽与 SUPER NAPALM X4",F:"BEAM RIFLE 与框线",G:"HYPER BAZOOKA 与下标",H:"锚徽 · WHITE BASE 102",I:"RX-78-2 GUNDAM",K:"右胸折角",L:"左胸折角",M:"垂尾锚徽居左 · WB",N:"垂尾锚徽居右 · WB",O:"左胸白色短标"},Tl={あ:"右钩微标",い:"左钩微标",う:"黄色横警示",え:"灰色双行",お:"红色双行",か:"白色双行",き:"上指框标",く:"下指框标",け:"左侧成对边标",こ:"斜黄条",さ:"右侧成对边标",し:"灰色三行",す:"白色 CAUTION 三行",せ:"CAUTION · 圆点在右",そ:"CAUTION · 圆点在左",た:"NO STEP",ち:"WINDOW 与上下箭头",つ:"白色横标",て:"深色上下箭头",と:"白色上下箭头",な:"黄色箭头",に:"红色方框",ぬ:"黄色 E 形标",ね:"后腰环徽",の:"背包铭牌",は:"肩后交叉纹",ひ:"红箭头朝左上",ふ:"红箭头朝右上"},Wn=["成型色","箔贴","标记贴","干转印"],Al=i=>wl[i]||El[i]||Tl[i],$o=i=>wl[i]?1:Tl[i]?2:El[i]?3:0;function Cl(i){let e=[],t="snowInk",r="greyInk",s="paint",o="goldInk",a="ACDEFKLMNO".includes(i)?t:"ink",l=(g,v=a)=>{for(let M of g)e.push({t:M,color:v})},c=(g,v,M)=>l(Xo(g,M),v),h=(g,v,M,T)=>[[g-M/2,v-T/2],[g+M/2,v-T/2],[g+M/2,v+T/2],[g-M/2,v+T/2]],f=(g,v,M,T,S)=>{let[E,C,D,F]=h(g,v,M,T);l([[E,C,D],[E,D,F]],S)},u=(g,v,M,T,S,E=a,C=.18,D=1.5)=>l(Sl(g,v,M,T,S,C,D),E),d=(g,v,M,T,S,E)=>{let C=S/(2*Math.hypot(M-g,T-v)),D=(T-v)*C,F=(g-M)*C;c([[g-D,v-F],[M-D,T-F],[M+D,T+F],[g+D,v+F]],E)},m=(g,v,M,T,S,E)=>c(h(g,v,M,T),E,[h(g,v,M-2*S,T-2*S)]);function p(g,v){let M=(T,S)=>[g+Math.cos(S)*T,v+Math.sin(S)*T];for(let T of[0,Math.PI]){let S=Array.from({length:12},(E,C)=>.149+T+C*(Math.PI-.298)/11);c([...S.map(E=>M(11.49,E)),...S.reverse().map(E=>M(8.97,E))])}c(Array.from({length:12},(T,S)=>M(3.18,Math.PI*S/6)))}let x=(g,v,M,T)=>c([[0,53],[5,11],[44,5],[5,1],[3,-38],[43,-29],[0,-50],[-43,-29],[-3,-38],[-5,1],[-44,5],[-5,11]].map(([S,E])=>[g+S*M/100,v+E*M/100]),T);function _(g,v,M,T,S,E=[21,14,8,19,6,15]){let C=E.reduce((V,H)=>V+H,0)+(E.length-1)*3,D=g-M/2,F=Math.round(M*11+v*17+T*31);for(let V of E){let H=M*V/C,$=Math.max(1,Math.min(9,Math.round(H/(T*.91)))),j=H/$;for(let ae=0;ae<$;ae++){F=Math.imul(1664525,F)+1013904223>>>0;let de=F>>19&15,Ce=D+j*(ae+.5),k=T*(de%3===0?.67:.78),X=de&1?1:-1;if(j<.51*T||de===9||de===14)f(Ce,v,j*.77,k,S);else{let N=de&4?1:-1;f(Ce+N*j*.283,v,j*.195,k,S),f(Ce-N*j*.021,v+X*k*(de&2?.13:.34),j*.411,k*(de&2?.59:.307),S),f(Ce-N*j*.299,v+X*k*.05,j*.177,k*(de&8?.91:.66),S)}}D+=H+3*M/C}}function b(g,v,M,T,S){c([[-.5,.16],[0,.5],[.5,.16],[.36,.053],[.095,.235],[.095,-.235],[.36,-.053],[.5,-.16],[0,-.5],[-.5,-.16],[-.36,-.053],[-.095,-.235],[-.095,.235],[-.36,.053]].map(([E,C])=>[g+M*E,v+T*C]),S)}switch(i){case"A":case"B":u("E.F.S.F.",0,0,100,16.2,a,.188,1.84);break;case"C":x(0,0,111);break;case"D":u("X4",31,-.45,37,15.6),_(-19,3.7,23,1.84),_(-19,.12,46,2.12),_(-19,-3.8,59,2.3);break;case"E":x(-38,0,27),u("SUPER",-3.8,6.1,44,8.9),f(33,7.8,25,1.66),f(33,4.27,14,1.4),u("NAPALM",.44,-6.42,53.2,8.85),u("X4",39.8,-6.42,20.4,8.85);break;case"F":u("BEAM RIFLE",-14.45,0,71.1,6.84),m(37,-.24,25.3,5.78,.72),f(28.68,-.24,8.12,4.63),f(40.85,.71,13.5,.98),f(38.38,-1.18,8.56,1),f(45.67,-1.18,4.1,1);break;case"G":u("HYPER BAZOOKA",0,4.5,100,6.54),_(0,-.86,19,1.08),_(0,-2.4,37,1.08),f(-30,-4.7,8.4,2.74),m(3.84,-4.7,59.66,2.74,.49),_(4.24,-4.7,56.62,1.38,void 0,[4,14,7,8,4,8,12,11,8]);break;case"H":x(-33.54,-.62,36.2),u("WHITE BASE",16,13.19,64,5.54,"ink",.135,2.1),u("102",16.62,-6.12,66,19.95,"ink",.208,1.77);break;case"I":u("RX-78-2",0,19.12,89.1,14.16,"ink",.16,1.35),u("GUNDAM",0,2.79,99.7,14.22,"ink",.16,1.09),_(0,-15.15,36,2.85),_(0,-19.33,68,2.52,"ink",[14,8,9,12,5,4,15,5,11]);break;case"K":case"L":{let g=i==="K"?-1:1;c([[-27,35],[46,9],[-8,-38],[-16,-35],[28,6],[-30,28]].map(([v,M])=>[g*v,M])),_(g*33,-20.4,26,4.9,t,[7,11,8]),_(g*30,-26.7,36,4.15,t),_(g*29,-32.2,40,3.95,t),_(g*27,-37.5,35,3.78,t);break}case"M":case"N":{let g=i==="M"?-1:1;x(24*g,27,47),_(-21*g,10,42,4,t,[6,5,8,6,9]),u("WB",0,-18,99,31.4,t,.217,1.98);break}case"O":_(0,0,98,8.9,t,[9,4,2,6,6,4,8,6]);break;case"あ":case"い":{let g=i==="あ"?1:-1;f(g*45,9,7.2,28),f(g*40,-3.4,13,5),f(g*41.4,21,10,5),_(-12*g,9,73,6),_(-8*g,-5,67,4,r),_(-3*g,-14,76,5);break}case"う":f(0,3.3,95,12.5,o),_(0,-7.77,76,4.2,o);break;case"え":case"お":case"か":{let g={え:r,お:s,か:t}[i];_(0,5.87,79.4,6,g,[13,27,33,20]),_(0,-5.8,99,6.8,g);break}case"き":case"く":{let g=i==="き"?1:-1;c([[-10,g*11],[0,g*22],[10,g*11]]);for(let v of[-1,1])f(0,v*11-4*g,91,3.25),f(v*45,-4*g,3.5,22);_(0,-4*g,66,5.1,"ink",[19,23,15,13]);break}case"け":case"さ":{let g=i==="け"?-1:1;f(g*48,0,3.8,25,t),f(g*43,10,11,4,t),f(g*43,-10,11,4,t),_(-4*g,5,82,4.3,t),_(-10*g,-5.5,70,4.4,t);break}case"こ":m(-31,-8,29,14,3,t),d(-7,-4,40,18,10,o),d(-9,-13,39,9,3,t),f(46,21,6,7,t);break;case"し":case"す":case"た":{let g=i==="し"?r:t;i==="た"?u("NO STEP",0,10,59,8.8,t,0,1.95):i==="す"?u("CAUTION",0,8.21,55.1,7.99,t,0,1.34):_(0,8,51,4.36,g),_(0,-1,99,4.23,g,[10,15,10,6,17,9,20]),_(0,-9,70,4.26,g);break}case"せ":case"そ":{let g=i==="せ"?1:-1;u("CAUTION",-13*g,7.6,50,7.17,"ink",0,1.04),p(g*37,0),_(-9*g,-1.3,62,3.1,"ink"),_(-11*g,-8.17,74,3.18,r);break}case"ち":b(-39,1,21.6,27,"ink"),u("WINDOW",4.3,3,56.1,8.4,"ink",0,1.32),_(21.5,-9,56,3.8,r);break;case"つ":_(0,3.9,98,6.6,t,[18,17,7,12]),_(0,-5.92,76,4.07,t);break;case"て":case"と":{let g=i==="て"?"ink":t;b(0,15,44,56,g),_(0,-23.4,89,8.4,g),_(0,-35.7,65,5.1,g);break}case"な":c([[-9,45],[9,45],[9,5],[37,16],[0,-29],[-37,16],[-9,5]],o),_(0,-39,95,7.9,t),_(0,-49,37,5.1,t);break;case"に":m(0,10,80,40,11,s),_(0,-21,97,7.5,s),_(0,-33,65,5.2,s);break;case"ぬ":u("E",0,10,50,50,o,0),_(0,-28,94,8,t),_(0,-40,69,5,t);break;case"ね":{for(let g of[-1,1])c([[-38,-11],[-38,19],[-19,34],[0,34],[14,20],[14,-9],[2,-9],[2,15],[-3,21],[-14,21],[-25,13],[-25,-11]].map(([v,M])=>[g*(v-18)*.728,g*(M+3)*.92+15]),r);_(0,-30,70,5.6,r),_(0,-41,96,5.92,r);break}case"の":m(0,0,98,59,2.68,t);for(let g=0;g<4;g++)_(-20,17.8-11.37*g,g===0?36:42,3.16,t,[5,11,9]),_(24,17.8-11.37*g,22,3.65,t,[6,4]);break;case"は":for(let g of[-1,1])d(-39,g*17,39,-g*10,5.2,t);_(0,-24,98,6,t);break;case"ひ":case"ふ":{let g=i==="ひ"?-1:1;c([[47,31],[8,31],[16,22],[4,10],[25,-11],[37,1],[47,-8]].map(([v,M])=>[g*v,M]),s),_(-g*22,15,32,8,"ink",[8,7,11]),_(-g*20,-1,28,4.4,r,[8,6,5]),_(-g*23,-12,34,4.61,r),_(-g*25,-24,43,4.69,r);break}default:throw Error("Not on the guide "+i)}return e}var Dt=[],qo=new Map;function Rl(){Dt.length=0;for(let i of Ze)i.markings=[],delete i.decals}function Il(i,e,t,n,r,s,o){let a=i;for(;a&&!a.userData.p;)a=a.parent;let l=a?.userData.p;if(!l||!$o(e))throw Error("Invalid placement "+e);let c=$o(e),h=l.markings.filter(d=>d.id===e).length,u={key:l.key+"-"+(c===3?e.toLowerCase():e)+(h?"-"+(h+1):""),part:l.key,group:l.group,id:e,layer:c,location:t,name:Al(e),width:s,point:n,angles:r,...o};return l.markings.push(u),Dt.push(u),u.parent=i,u}function re(i,e,t,n,r,s=[0,0,0],o={}){return Il(i,e,t,n,s,r,o)}function Jo(i,e,t,n,r,s,o){let a=Il(i,e,t,n,s,r,{lens:!0});ar(o,1,a.key)}function yi(i,e,t){return(e[0]-i[0])*(t[1]-i[1])-(e[1]-i[1])*(t[0]-i[0])}function Yo(i,e,t=!1){if(!i.length)return i;let n=i.at(-1),r=e(n)*(t?-1:1),s=[];for(let o of i){let a=e(o)*(t?-1:1);if(a<0!=r<0){let l=r/(r-a);s.push([n[0]+l*(o[0]-n[0]),n[1]+l*(o[1]-n[1])])}a>=0&&s.push(o),n=o,r=a}return s}function Cd(i,e){for(let t of e)if(i=Yo(i,t),i.length<3)return[];return i}function Rd(i,e){if(e.some(n=>i.every(r=>n(r)<=1e-8)))return[i];let t=[];for(let n of e){let r=Yo(i,n,!0);if(r.length>2&&t.push(r),i=Yo(i,n),i.length<3)break}return t}function Zo(i){return[Math.min(...i.map(e=>e[0])),Math.max(...i.map(e=>e[0])),Math.min(...i.map(e=>e[1])),Math.max(...i.map(e=>e[1]))]}var jo=([i,e,t,n],[r,s,o,a])=>i<s-1e-8&&r<e-1e-8&&t<a-1e-8&&o<n-1e-8;function Id(i,e,t,n){let r=[],s=e.clone().invert(),o=new Le,a=pe();return i.traverse(l=>{if(!l.isMesh||l.userData.layer||n.base&&!n.base.includes(l.userData.color))return;let{attributes:{position:c},index:h}=l.geometry;o.multiplyMatrices(s,l.matrixWorld);let f=d=>a.fromBufferAttribute(c,h?h.getX(d):d).applyMatrix4(o).toArray(),u=n.depth??3.5;for(let d=0;d<(h||c).count;d+=3){let m=f(d),p=f(d+1),x=f(d+2);if(Math.min(m[2],p[2],x[2])>u||Math.max(m[2],p[2],x[2])<-u)continue;let _=Zo([m,p,x]);if(!jo(_,t))continue;let b=yi(m,p,x);if(Math.abs(b)<1e-8)continue;b<0&&([p,x]=[x,p],b=-b);let g=((p[2]-m[2])*(x[1]-m[1])-(x[2]-m[2])*(p[1]-m[1]))/b,v=((p[0]-m[0])*(x[2]-m[2])-(x[0]-m[0])*(p[2]-m[2]))/b;if(Math.hypot(g,v)>(n.slope||3.2))continue;let M=([S,E])=>m[2]+(S-m[0])*g+(E-m[1])*v,T=[S=>yi(m,p,S),S=>yi(p,x,S),S=>yi(x,m,S),S=>u-M(S),S=>u+M(S)];r.push({z:M,bounds:_,border:T,order:r.length,color:l.userData.color})}}),r}function Pd(i,e,t){let{width:n,id:r,key:s,layer:o}=e;qo.has(r)||qo.set(r,Cl(r));let a=qo.get(r).map(({t:g,color:v})=>({color:v,t:g.map(([M,T])=>[M*n*.01,T*n*.01])})),l=Zo(a.flatMap(g=>g.t)),c=Id(i,t,l,e),h=new Map,f=new Set,u=.009,d=pe(),m=0,p=0,x=1/0,_=-1/0;for(let{t:g,color:v}of a){let M=yi(...g);m+=Math.abs(M),h.has(v)||h.set(v,[]);let T=h.get(v),S=Zo(g),E=c.filter(C=>jo(C.bounds,S));for(let C of E){let D=Cd(g,C.border);if(D.length<3)continue;let F=[D];for(let V of E){if(C===V||!jo(V.bounds,C.bounds))continue;let H=V.order<C.order?1e-6:-1e-6,$=ae=>V.z(ae)-C.z(ae)+H;if(D.every(ae=>$(ae)<=0))continue;let j=V.border.concat($);if(F=F.flatMap(ae=>Rd(ae,j)),!F.length)break}for(let V of F)for(let H=2;H<V.length;H++){let $=V[0],j=V[H-1],ae=V[H],de=yi($,j,ae);if(!(Math.abs(de)<2e-9)){de<0&&([j,ae]=[ae,j]),p+=Math.abs(de),f.add(C.color);for(let Ce of[$,j,ae]){let k=C.z(Ce);x=Math.min(x,k),_=Math.max(_,k),d.set(Ce[0],Ce[1],k+u).applyMatrix4(t),T.push(d.x,d.y,d.z)}}}}}let b=0;return ar(()=>{for(let[g,v]of h){if(!v.length)continue;b+=v.length/9;let M=new nt;M.setAttribute("position",new Ne(v,3)),M.computeVertexNormals(),bt(i,g,M)}},o,s),b||(x=_=0),e.coverage=p/m,e.faceCount=b,e.range=[x,_],e.baseColors=[...f],e.height=l[3]-l[2],(x+_)/2+u}function Pl(){for(let i of Ze){if(!i.markings.length)continue;let e=i.node;e.updateMatrixWorld(!0);for(let n of i.markings){let{parent:r,point:s,angles:o}=n,a=r.matrixWorld.clone().multiply(new Le().makeTranslation(...s)).multiply(Gt(...o)),l=n.lens?0:Pd(e,n,a);n.center=pe(0,0,l).applyMatrix4(a).toArray(),n.normal=pe(0,0,1).transformDirection(a).toArray(),n.up=pe(0,1,0).transformDirection(a).toArray(),delete n.parent}let t=i.markings.map(n=>n.id+" "+n.name+"（"+n.location+"）").join(" · ");i.decals=(i.markings[0].layer===1?"p.10 箔贴 · ":"p.23 · ")+t}}var pt=i=>i?Dt.find(e=>e.key===i):null;function ws(i){let e=De[i.part];e.node.updateWorldMatrix(!0,!1);let t=e.node.matrixWorld,n=pe(...i.normal).transformDirection(t),r=pe(...i.up).transformDirection(t),s=pe(...i.center).applyMatrix4(t),o=Math.atan2(n.x,n.z)/ke,a=Math.asin(Math.min(1,Math.max(-1,n.y)))/ke;return(Math.abs(n.y)>.999||i.id==="く")&&(o=Math.atan2(-r.x*n.y,-r.z*n.y)/ke,a=Math.sign(n.y)*84),i.part==="waist-e15"&&(o=48),i.id==="ア"&&(a=-6),i.id==="イ"&&(a=6),i.id==="ウ"&&(a=5),i.group==="sabers"&&(o=n.z>0?0:180),{center:s,yaw:o,pitch:a}}function Dl(i,e,t,n=[0,0,0,0],r=null,s=!1){let{center:o,yaw:a,pitch:l}=ws(i),[c,h,f,u]=n;r&&([a,l]=r);let d=Math.max(s?4.4:11.4,i.width*(s?1.34:1.91));if(!s){if(i.part.endsWith("-f13")&&i.layer===3){d=21;let x=De[i.part],_=i.group==="left-arm"?1:-1;o=pe(1.48*_,1.32,i.center[2]).applyMatrix4(x.node.matrixWorld)}i.group==="head"&&i.lens&&(d=i.id==="ア"?24.2:12.5),["F","A","G","E"].includes(i.id)&&(d=Math.max(d,i.id==="E"?23.7:32.5))}let m=Math.max(i.height||2.25,d*(s?.43:.47))*(s?1.15:1.36),p=Math.max(.01,Math.min((e-c-f)/d,(t-u-h)/m));return{center:o,yaw:a,pitch:l,x:(c-f)/2,y:(h-u)/2,scale:p}}function Ll(i){let e=new Set(Dt.map(t=>t.group));for(let t of e){i(t,Dt.find(n=>n.group===t).key);for(let n of Dt)if(n.group===t){let{yaw:r,pitch:s}=ws(n);n.readingAngle=[r,s].map(o=>Math.round(o*10)/10)}}}var lr="left-arm-f13-h";var Ul={cube:"m12 2 9.1 5.1v9.8l-9.1 5-9.1-5V7.1L12 2Zm0 20v-9.9L3.2 7.4m8.8 4.7 8.8-4.7",all:"m12 2 8.4 4.4-8.4 4.5-8.4-4.5L12 2ZM3.6 10v7.3l6.5 3.7v-7.5L3.6 10Zm16.8 0v7.3L13.9 21v-7.5l6.5-3.5Z",layers:"M2 7 12 2l10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5",flow:"m4 17 10.8-10.8 3 3L7 20l-4 .9L4 17Zm10.8-10.8L17 4a2.12 2.12 0 0 1 3 3l-2.2 2.2M11.3 5.6l-3-3-5.6 5.6 3 3M5.5 5.5 7 7m11.3 5.8 3 3-5.6 5.6-3-3m5.8.1L17 17",steps:"M8 5.5h12M8 12h12M8 18.5h12M3.5 5.5H4m-.5 13H4M3.5 12H4",book:"M12 5.2Q8 2.9 2 4v15q5.8-1.2 10 1.2 4.2-2.4 10-1.2V4Q16 2.9 12 5.2Zm0 0v15",manual:"M6 3h9l4 4v14H5V3h1Zm8 1v5h4m-10 4h8m-8 4h5",help:"M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM9 8.9C9.3 5 15.7 5.5 15 9.4c-.4 2.3-3 1.8-3 4.4m0 3.2v.2",search:"M17 10.5a6.9 6.9 0 1 1-13.8 0 6.9 6.9 0 1 1 13.8 0ZM15.5 15.5 21 21",x:"M6 6 18 18M18 6 6 18",collapse:"M3 4h18v16H3zM10 4v16",menu:"M3 5h18M3 12h18M3 19h18",down:"m6 9 6 6 6-6",next:"m9 6 6 6-6 6",prev:"m15 6-6 6 6 6",eye:"M2 12C7 3.3 17 3.3 22 12c-5 8.7-15 8.7-20 0Zm13.1 0a3.1 3.1 0 1 1-6.2 0 3.1 3.1 0 1 1 6.2 0Z",blind:"M3 3 21 21M9 6q8-2 13 6-1 2-3.4 4M6 7.4A14 14 0 0 0 2 12q5 8 13 6M10 10a3 3 0 0 0 4 4",focus:"M3 8V4h5m8 0h5v4M3 16v4h5m8 0h5v-4M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0Z",fit:"M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6M8 8h8v8H8z",zoomIn:"M17 10.5a6.9 6.9 0 1 1-13.8 0 6.9 6.9 0 1 1 13.8 0ZM15.5 15.5 21 21M7.3 10.5h5.8m-2.9-2.9v5.8",zoomOut:"M17 10.5a6.9 6.9 0 1 1-13.8 0 6.9 6.9 0 1 1 13.8 0ZM15.5 15.5 21 21M7.3 10.5h5.8",plus:"M5 12h14M12 5v14",minus:"M5 12h14",maximize:"M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6",restore:"M3 9h6V3m6 0v6h6m0 6h-6v6M9 21v-6H3",reset:"M4.5 9a8.3 8.3 0 1 1 .8 7.8M4.3 3.8V9h5.2",camera:"M2 7h5l2-3h6l2 3h5v13H2zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z",frame:"m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 0v5M3 17l4-2M21 17l-4-2m-5 2v5m5-12 4-3M7 10 3 7m4 2.8L12 7l5 2.8v5L12 17l-5-2.2v-5Z",wire:"M3 7 12 2l9 5v10l-9 5-9-5V7Zm0 0 9 5 9-5m-9 5v10M3 17 12 2l9 15-9-5-9 5Z",gear:"m12 2.5 8.5 3v6c0 4.8-3.8 7.8-8.5 10-4.7-2.2-8.5-5.2-8.5-10v-6l8.5-3Zm0 5v9m-4-5.5h8",joint:"M10 16a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM22 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 12.5l11.5-7.8M8.5 19 20 11.4M6 16h.1M18 8h.1",finish:"M21 12a9 9 0 1 1-9-9c6.2 0 9 4.4 9 7.5 0 2.7-1.3 3.6-3.2 3.6H15c-1.1 0-1.7.9-1.1 2 .8 1.5 2.6 4.3-1.9 4.9M7 12.5h.6M9 8.8h.6M13 7.3h.6M16.6 10h.6",settings:"M3 6h4m4 0h10M7 4v4h4V4H7ZM3 12h11m4 0h3m-7-2v4h4v-4h-4ZM3 18h5m4 0h9M8 16v4h4v-4H8Z",explode:"m3 6 9-4 9 4-9 4-9-4Zm0 5.7 4-1.9m10 0 4 1.9L12 16l-9-4.3Zm0 6.1 4-1.9m10 0 4 1.9-9 4.1-9-4.1Z",move:"M8.5 11V5a1.4 1.4 0 1 1 2.8 0v6m0-4V4a1.5 1.5 0 0 1 3 0v7m0-5a1.5 1.5 0 1 1 3 0v6m0-3a1.5 1.5 0 0 1 3 0v6a6 6 0 0 1-6 6H12q-3 0-5-3l-3.5-5.5Q3 10 5.3 10.9l3.2 3.4V10",mouse:"M5 10a7 7 0 1 1 14 0v4a7 7 0 1 1-14 0v-4ZM12 7v3",rotate:"M4 10c-4 3.5.5 7 8 7s12-3.5 8-7M12 14l3 3-3 3M8 13V6l4-2 4 2v7",pointer:"M5 3 9 21l3.2-8 8-3.2L5 3Zm7.2 10 5.8 6",link:"M9.5 14.5a4 4 0 0 1 0-5.7l4.4-4.4a4 4 0 0 1 5.7 5.7l-2 2m-8-1a4 4 0 0 1 5.7 5.7l-4.4 4.4a4 4 0 0 1-5.7-5.7l2-2",check:"M3.8 12.2 9 17.4 20.2 6.2",copy:"M8 8h12v13H8zM4 15V3h11",tree:"M9 3h6v5H9Zm-7 13h7v5H2Zm13 0h7v5h-7ZM12 8v4m-6 4v-4h12v4",ruler:"M3 16 16 3l5 5L8 21l-5-5Zm4-4 2 2m1-5 2 2m1-5 2 2",compare:"M12 2v20M8 5H3v14h5M16 5h5v14h-5",fold:"m3 10 18-7-7 18-3-7-8-4Zm8 4L21 3",info:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 11v5M12 8v.2",dot:"M18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0Z",grid:"M3 3h18v18H3zM3 9h18M3 15h18M9 3v18m6-18v18",light:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"},le=(i,e=20)=>'<svg class="icon" width="'+e+'" height="'+e+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(Ul[i]||Ul.cube)+'"/></svg>';var Xt=(i,e="assets")=>globalThis.__kitFiles?.[e+"/"+i+".png"]||e+"/"+i+".png",En=i=>String(i).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),Ke=(i,e,t,n="",r=20)=>`<button type="button" class="icon-btn ${n}" data-action="${i}" aria-label="${t}" title="${t}">${le(e,r)}</button>`,Ye=(i,e,t="")=>`<a class="${t}" href="${i}" target="_blank" rel="noopener noreferrer">${e}</a>`;var Fl=[["gear","gear","装备"],["motion","joint","关节"],["finish","finish","外观"],["camera","camera","视角"]],se=(i,e,t="",n="")=>`<button type="button" data-action="${i}" class="${t}"${n?' aria-label="'+En(n)+'" title="'+En(n)+'"':""}>${e}</button>`;function Ko(i,e,t,n={}){let{start:r,end:s,min:o=0,max:a=100,off:l=!1,unit:c="%",mini:h=!1}=n,f=(h?"inline-":"range-")+i.replace(/[^a-zA-Z0-9-]/g,"-");return`<div class="range-row ${l?"dim":""} ${h?"mini":""}"><label for="${f}">${e}<output data-out="${i}">${t}${c}</output></label>
 <input type="range" id="${f}" data-range="${i}" style="--level:${(t-o)/(a-o)*100}%" min="${o}" max="${a}" step="1" value="${t}" ${l?"disabled":""} aria-label="${e}"/>
 ${r?`<div class="range-stops"><span>${r}</span><span>${s}</span></div>`:""}</div>`}var ea=i=>fe[i.group].name,cr=i=>De[i.part].code,Qo=i=>i.normalize("NFKC").toUpperCase().replace(/[.\-_\s・]/g,""),hr=i=>String(i).padStart(2,"0"),Nl=i=>i.layer===1?[6,10]:[12,23];function Xn(i){let e=i.query.trim().normalize("NFKC").split(/\s+/).map(Qo).filter(Boolean);return Dt.filter((t,n)=>i.filter!=="all"&&t.layer!==Number(i.filter)?!1:e.every(r=>/^#\d{1,2}$/.test(r)?Number(r.slice(1))===n+1:/^[A-Z]$/.test(r)?r===t.id:/^[A-Z]\d+$/.test(r)?cr(t)===r.replace(/^([A-Z])0+/,"$1"):[t.id,cr(t),t.location,De[t.part].name,t.name,ea(t),Wn[t.layer],t.group].some(s=>Qo(s).includes(r))))}function Ol(i){return`<div class="pane-title"><h2>贴纸核对</h2><span class="count"><b>${Dt.length}</b> 处</span>${Ke("collapse","collapse","收起侧栏","panel-collapse",18)}</div>
 <div class="search">${le("search",18)}<input id="query" type="text" autocomplete="off" spellcheck="false" aria-label="搜索标记编号、清单序号、零件或文字" maxlength="64" value="${En(i.query)}" placeholder="搜 H、し、F13 或 #36"/>${Ke("clear","x","清空搜索","clear-search",15)}<kbd>/</kbd></div>`}function Bl(i){return`<div class="mark-filters">${["全部",...Wn.slice(1)].map((e,t)=>{let n=t?String(t):"all";return`<button data-action="ink-filter:${n}" aria-pressed="${i.filter===n}">${e}</button>`}).join("")}</div>`}function kl(i){let e="",t=Xn(i);return t.length?(i.query||i.filter!=="all"?`<div class="mark-hits">找到 ${t.length} 处${se("ink-clear","清除筛选")}</div>`:"")+'<div class="mark-list">'+t.map(r=>{let s=r.group!==e?`<h4>${ea(r)}</h4>`:"";return e=r.group,s+`<button class="mark-row" data-action="mark:${r.key}" aria-pressed="${r.key===i.mark}">
     <span class="stamp layer-${r.layer}" title="${Wn[r.layer]} · #${hr(Dt.indexOf(r)+1)}">${r.id}</span><span class="row-info"><strong>${r.name}</strong>
     <small><b>${cr(r)}</b> · ${r.location}</small></span>${le("next",15)}</button>`}).join("")+"</div>":`<div class="mark-nothing">${le("search",24)}<p>${Qo(i.query.trim())==="J"?"第 23 页没有给 J 指定贴放位置。":"这个范围内没有匹配的标记。"}</p>${se("ink-clear","查看全部","soft")}</div>`}function zl(i){let e=pt(i.mark),[t,n]=Nl(e);return`<div class="mark-foot">
   <div>${se("locate:"+e.part,le("cube",15)+"查看 "+cr(e))}${Ye(et+"#page="+t,le("book",15)+"P."+n)}${Ke("copy","link","复制这处标记的链接","",16)}</div>
   ${se("modal:recheck",le("compare",17)+"查看修订前后","soft wide")}
 </div>`}function Hl(i){let e=pt(i.mark),[t,n]=Nl(e);return`<h1><b class="stamp layer-${e.layer}">${e.id}</b><span>${e.name}</span></h1><div class="mark-meta"><span>${ea(e)} · ${cr(e)} · ${e.location}</span></div>
  <div class="mark-source">${Ye(et+"#page="+t,le("book",13)+" P."+n)}<i></i>${Wn[e.layer]} · #${hr(Dt.indexOf(e)+1)}${i.peel?"<b>已揭下</b>":""}</div>`}function ta(i){let e=Xn(i),t=e.findIndex(s=>s.key===i.mark),n=t<0?"—":hr(t+1),r=(s,o,a)=>`<button data-action="ink-toggle:${s}" aria-pressed="${!!i[s]}">${le(o,17)}${a}</button>`;return`<div class="mark-nav"><button title="上一处（[）" aria-label="上一处标记" data-action="ink-step:prev" ${e.length?"":"disabled"}>${le("prev",19)}</button>
 ${se("expand","<b>"+n+"</b> / "+hr(e.length),"mark-no","展开标记清单")}
 <button title="下一处（]）" aria-label="下一处标记" data-action="ink-step:next" ${e.length?"":"disabled"}>${le("next",19)}</button></div>
 <i></i>${r("context","focus",i.context?"近看":"定位")}${r("peel",i.peel?"eye":"blind",i.peel?"贴回":"揭下")}${r("macro",i.macro?"zoomOut":"zoomIn",i.macro?"近看":"特写")}
 ${Ke("reset","reset","恢复核对视角","ink-reset",18)}`}var St=[["left-armor","左肩正面","left-arm-f13-h","在 F13 前面分开排 B 与 H。锚徽在 102 左侧，WHITE BASE 紧靠数字上缘。"],["mark","左肩背面","left-arm-f13-i","从背后看，画面左侧是机体左肩。这里用 I，正面才是 B 与 H。两面文字分别朝外。"],["right-armor","右肩正面","right-arm-f13-i","I 分成 RX-78-2 和 GUNDAM 两行，下方两行小字按疏密简化。同一枚图案也出现在左肩背面。"],["face","头部箔贴","head-c4-ア","箔贴以第 10 页的透明件为准。ア 包含黑色眼框和金色双眼，イ 与 ウ 分别覆在前、后摄影机。"],["rifle","步枪侧面","rifle-k20-f","枪口朝左能读到 F 的 BEAM RIFLE 与右端框线。三条散热槽开在塑料护罩上，揭下贴纸后仍可见。"],["reverse-gun","步枪另一侧","rifle-k20-a","从枪口朝右的一面看，K20 上是白色 E.F.S.F.。同一件上的两种干转印分别跟随各自的外表面。"],["payload","下挂燃烧弹","napalm-g14-e","E 只在 G14 的这一面。锚徽在左，SUPER 位于 NAPALM X4 上方。"],["bazooka","火箭筒","bazooka-d1-g","筒口朝左看 D1 上的 G。C 的白色锚徽位于 K19，D 的 X4 放在弹仓下缘。"],["tube","火箭筒另一侧","bazooka-d1-b","筒口朝右的一面改为 B 的深色 E.F.S.F.。两侧弹仓开槽属于塑件。"],["shield","盾牌背面","shield-d22-ち","D22 的 ひ 和 ふ 分居左右，ち 在观察窗下，て 位于滑轨一侧。背面的加强筋和滑窗按塑件处理。"],["fighter","核心战机","core-a12-た","外翼顶面各有一处 NO STEP，白色发射舱盖用 く。折叠时各标记跟随所属外壳。"],["rudder","垂直尾翼","core-a8-n","M、N 分居 A8 两面。锚徽和小字交换位置，两边的 WB 都正读。"],["pack","背包底部","backpack-g10-の","G10 背面的铭牌与侧面的黄色条分开。重新对齐铭牌边线，避开凸起件。"],["foot","脚掌外侧","right-foot-a15-さ","前掌与脚跟用同向边标，脚尖为 つ。按图只在右前掌内侧保留黄色标记。"],["helmet","头盔侧后","head-d19-え","后摄影机的红色箔贴和侧面灰色双行标记分属两件。え 下方的细长凹槽留在头盔上。"],["cockpit","胸部与腹部","chest-b8-l","从机体左侧看，进气口外侧是 L，右侧是 K。两枚折角各自带有短行小字。蓝色舱盖左侧还有上下箭头。"],["upper-left","上臂外侧","left-arm-f10-そ","按右臂另标 せ 的说明，左臂贴 そ。圆点在 CAUTION 左侧，另一边的字仍正读。"],["hand","手背与前臂","right-arm-g3-す","手背有白色三行 す。上方的 き 在前臂后侧，黑色方孔为独立的凹陷。"],["calf","小腿后上缘","left-leg-e5-あ","背视图的左腿为 あ，右腿为 い。两枚短钩相向，位于外侧腿肚的凹槽上方。"],["cuff","脚踝背面","left-foot-f2-あ","左脚踝上用 あ，右脚踝上用 い。黄色条纹 う 在两只脚后跟的红色外壳上。"],["rear","后腰挂孔","waist-e14-ね","中央后裙甲加上 ね，黄色的 ぬ 与 な 在上方红色腹甲右下角。两块塑件移动时各自带动标记。"],["right-rear","右肩背面","right-arm-f13-h","背视图右侧只有 H。白色肩甲背面的 102 紧靠锚徽，不加正面用的 E.F.S.F.。"],["glass","眼框与面罩","head-c4-ア","眼框在鼻梁折角处连成一片。眼下的红色来自 A19，面罩上的两道开槽由 D17 形成。"],["barrel","步枪枪口","rifle-k20-f","枪口开槽、枪管短槽及环纹属于 K1 的塑料轮廓。K20 护罩侧面才有 F 和 A。"],["magazine","弹仓下沿","bazooka-k8-d","白色 X4 和左侧三行短字落在第五条开槽下方。右侧没有重复的 X4。"],["shell-open","下挂组件拆开","napalm-g14-e","前盖加深，内侧加上加强筋。拆开可见两件 G12 和后筒的定位结构。E 跟着 G14 移动。"],["window","观察窗下方","shield-d22-ち","从盾背看，WINDOW 左边为上下双头箭头。两枚红色箭头朝向各自的挂钩。"],["reverse","肩背总览","right-arm-f13-h","第 23 页的正视图和背视图都是画面左边为 I，右边为 H。对照机体本身，右肩背面是 102，左肩背面是 GUNDAM。"],["shoulder-top","肩甲顶面","left-arm-f13-く","两侧 F13 各有一枚 く，三角朝肩甲外缘。两旁短槽属于塑料件，揭下 く 后保留。"],["saber-print","收纳时的剑柄","sabers-d3-2-お","剑柄装入背包时，末端的 お 朝前，位于第一道环纹上方。核对视角按收纳方向摆放，两支剑柄分别贴标。"]];function Es(i){let e=St.findIndex(n=>n[2]===i),t=pt(i);return e>=0?e:Math.max(0,St.findIndex(n=>pt(n[2])?.group===t?.group))}function Vl(i){let e=St[i.recheck]?i.recheck:0,[t,n,r,s]=St[e];return`<div class="pair-bar">
 <details class="pair-pick"><summary aria-label="选择对照部位"><strong>${n}</strong><span>${hr(e+1)} / ${St.length}</span>${le("down",15)}</summary>
 <div class="pair-index">${St.map(([,o],a)=>se("ink-pair:"+a,o,a===e?"on":"")).join("")}</div></details>
 <div class="pair-turn">${se("ink-pair:"+(e-1+St.length)%St.length,"上一组","soft")}${se("ink-pair:"+(e+1)%St.length,"下一组","soft")}</div></div>
 <div class="pair-images">${["上一版","本次修订"].map((o,a)=>`<figure><img src="${Xt((a?"new-":"old-")+t,"review")}" alt="${o} · ${n}"><figcaption>${o}</figcaption></figure>`).join("")}</div>
 <p>${s}</p>
 <div class="callouts">${se("mark:"+r,le("focus",16)+"在模型中查看","primary")}${se("copy",le("link",15)+"复制对比链接","soft")}</div>
 <p class="fine">两图都是同机位的三维模型渲染。位置参考说明书 P.10、P.23，尺寸与色值由实拍估算。看不清的小字用短笔画示意。第 23 页未标位置的 J 未贴。</p>
 <div class="callouts">${Ye(et+"#page=12",le("book",14)+"万代标记图","cite")}${Ye("https://www.dalong.net/reviews/mg/m111/m111_p.htm",le("link",14)+"同版细节实拍","cite")}${Ye("https://schizophonic9.com/re9/mg_gundamver2.html",le("link",14)+"贴纸表与素组","cite")}</div>`}var na=[];function Ve(i,e,t,n,r,s,o={}){let{wall:a="seam",floor:l="iron",radius:c=Math.min(n,r)*.22,reach:h=.44,through:f=!1,profile:u=null}=o;i.updateMatrix();let d=qe(...e,...t),m=d.clone().invert().multiply(i.matrix),p=i.geometry,x=p.attributes.position,_=p.attributes.normal,b=[],g=[],v=[],M=[],T=u||Dd(n,r,c),S=T.map(([k,X],N)=>{let[oe,xe]=T[(N+1)%T.length],ve=Math.hypot(xe-X,oe-k);return ce=>((ce.y-X)*(oe-k)-(ce.x-k)*(xe-X))/ve}),E=(k,X,N,oe)=>{let xe=N/(N-oe);return{uv:k.uv.clone().lerp(X.uv,xe),p:k.p.clone().lerp(X.p,xe),n:k.n.clone().lerp(X.n,xe).normalize()}},C=(k,X)=>{if(!k.length)return[[],[]];let N=[],oe=[],xe=k.at(-1),ve=X(xe.uv);for(let ce of k){let Me=X(ce.uv);if(Math.abs(Me)<1e-7&&(Me=0),Math.abs(ve)<1e-7&&(ve=0),ve*Me<0){let Fe=E(xe,ce,ve,Me);N.push(Fe),oe.push(Fe)}Me>=0&&N.push(ce),Me<=0&&oe.push(ce),xe=ce,ve=Me}return[N,oe]},D=k=>{for(let X=2;X<k.length;X++){let N=k[0],oe=k[X-1],xe=k[X];if(!(oe.p.clone().sub(N.p).cross(xe.p.clone().sub(N.p)).lengthSq()<1e-17))for(let ve of[N,oe,xe])b.push(ve.p.x,ve.p.y,ve.p.z),g.push(ve.n.x,ve.n.y,ve.n.z)}},F=k=>{let X=p.index?p.index.getX(k):k,N=pe().fromBufferAttribute(x,X);return{p:N,n:pe().fromBufferAttribute(_,X),uv:N.clone().applyMatrix4(m)}},V=k=>k.uv.clone().sub(pe(0,0,s)).applyMatrix4(d),H=k=>k.uv.clone().applyMatrix4(d),$=(k,X,N,oe)=>k.push(X.x,X.y,X.z,N.x,N.y,N.z,oe.x,oe.y,oe.z),j=0;for(let k=0;k<(p.index||x).count;k+=3){let X=[F(k),F(k+1),F(k+2)],N=X.map(ce=>ce.uv);if(N.every(ce=>ce.z>h)||N.every(ce=>ce.z<-h)||S.some(ce=>N.every(Me=>ce(Me)<-1e-7))){D(X);continue}let oe=X,xe=[],ve;for(let ce of S)if([oe,ve]=C(oe,ce),ve.length>=3&&xe.push(ve),oe.length<3)break;if(oe.length<3||oe.some(ce=>ce.uv.z>h||ce.uv.z<-h)){D(X);continue}for(let ce of xe)D(ce);for(let ce=2;ce<oe.length;ce++){let Me=oe[0],Fe=oe[ce-1],Re=oe[ce],be=Fe.uv.clone().sub(Me.uv).cross(Re.uv.clone().sub(Me.uv)).z;j+=Math.abs(be)*.5,!f&&Math.abs(be)>1e-10&&$(M,V(Me),V(be>0?Fe:Re),V(be>0?Re:Fe))}for(let ce=0;ce<oe.length;ce++){let Me=oe[ce],Fe=oe[(ce+1)%oe.length];Me.p.distanceToSquared(Fe.p)<1e-14||S.some(Re=>Math.abs(Re(Me.uv))<3e-7&&Math.abs(Re(Fe.uv))<3e-7)&&($(v,H(Me),H(Fe),V(Me)),$(v,H(Fe),V(Fe),V(Me)))}}let ae=new nt;ae.setAttribute("position",new Ne(b,3)),ae.setAttribute("normal",new Ne(g,3)),i.geometry=ae;function de(k,X){if(!k.length)return;let N=new nt;N.setAttribute("position",new Ne(k,3)),N.computeVertexNormals(),bt(i.parent,X,N)}de(M,l),de(v,a);let Ce=T.reduce((k,[X,N],oe)=>{let[xe,ve]=T[(oe+1)%T.length];return k+(X*ve-N*xe)/2},0);return na.push({center:e,width:n,height:r,depth:s,coverage:j/Ce}),Math.abs(j/Ce-1)>.001&&console.warn("Pocket bounds",e,j/Ce),i}function Dd(i,e,t,n=4){let r=i/2,s=e/2;return t=Math.min(t,r*.999,s*.999),[[r-t,s-t],[-r+t,s-t],[-r+t,-s+t],[r-t,-s+t]].flatMap(([o,a],l)=>Array.from({length:n+1},(c,h)=>{let f=(l+h/n)*Math.PI*.5;return[o+t*Math.cos(f),a+t*Math.sin(f)]}))}var Gl=()=>qe(0,133.14,.46,-90,0,0);function Wl(){let i=Ie("core"),e=ye("fold",[0,3.35,-2.91],"x",-63,[0,-.53,4.74],13,39),t=ye("fold",[0,-4.11,10.95],"x",180,[0,0,0],45,100),n=Wt("fold",[0,0,-4.92],5,43),r=Wt("canopy",[0,0,-5.52]),s=ye("fold",[0,-.01,25.81],"x",-90,[0,-.11,.11],23,42),o=[n,t],a=[t],l=[s,...o],c=i("A10",[0,0,-5],{inside:!0,joint:"红色主机身连接两侧发动机舱与 H41"});st(c,"red",[[-10.18,5.38],[-9.7,8.14],[-3.86,10.84],[-2.41,10.84],[-2.41,7.28],[2.41,7.28],[2.41,10.84],[3.86,10.84],[9.7,8.14],[10.18,5.38],[9.81,-4.31],[4.29,-3.86],[3.52,-9.84],[-3.52,-9.84],[-4.29,-3.86],[-9.81,-4.31]],-2.97,1.68,.22),y(c,"red",0,-.33,-4.65,7.21,5.21,13.07,.36),y(c,"crimson",0,.08,6.16,5.42,5.78,3.36,.16);for(let u of A)st(c,"red",[[.76,-7.76],[3.58,-7.76],[3.97,-.61],[9.69,4.57],[9.7,8.18],[3.78,10.71],[3.76,7.72],[.76,6.57]].map(([d,m])=>[u*d,m]),2.81,1.44,.15),y(c,"red",u*6.91,-.33,5.25,5.56,6.37,3.32,.19),y(c,"red",u*3.09,.12,2.44,1.35,6.81,11.37,.14),y(c,"crimson",u*4.63,-1.51,-.65,1.33,4.52,13.17,.21),L(c,"red",u*9.67,-3.68,-2.81,.86,.43,7.87,"z",16);P(c,"crimson",0,-3.37,9.8,.79,9.55,"x");for(let u of A){let d=u>0?"左":"右",m={side:d},p=u*7;c=i(u>0?"D9":"D8",[u*7,5,1],{...m,joint:"机身两侧的白色发动机罩，顶面留出发射舱"});let x=[[3.85,1.41],[9.63,6.47],[9.63,-9.84],[3.85,-9.84]].map(([S,E])=>[S*u,E]),_=st(c,"white",x,2.89,1.53,.1,[[[4.95,-.32],[8.35,2.68],[8.35,-5.97],[4.95,-5.97]].map(([S,E])=>[S*u,E])]);Ve(_,[u*8.649,3.655,-2.132],[-90,0,0],.198,5.83,.267,{wall:"whiteEdge",floor:"seam",radius:.054});for(let S of[-.405,-2.491,-4.681])Ve(_,[u*9.166,3.655,S],[-90,0,0],.761,.145,.244,{wall:"whiteEdge",floor:"seam",radius:.038});y(c,"white",u*9.23,-.02,-1.77,1.18,5.54,15.03,.22),y(c,"white",u*6.72,-2.92,-3.67,6.04,1.23,11.91,.14),y(c,"ceramic",u*6.7,.41,-2.34,3.87,2.57,7.37,.16);for(let S of[-5.36,-3.64,-1.87])y(c,"off",u*9.81,-.66,S,.41,4.52,.49,.1),y(c,"white",u*9.38,1.3,S,1.12,1.72,.43,.08);let b=ye("fold",[u*10.32,-3.78,-2.68],"z",90*u,[0,-.51,0],15,43),g=Wt("fold",[-u*4.61,0,0],0,15);c=i(u>0?"A7":"A6",[u*11,-4,-1],{...m,motion:[b],joint:"翼根滑槽嵌入外翼，在主机身下侧转动"}),st(c,"red",[[u*9.96,1.92],[u*16.72,1.19],[u*16.72,-6.93],[u*10.05,-7.12]],-3.78,1.05,.09);for(let S of[1.03,-6.25])P(c,"crimson",u*13.77,-3.75,S,.53,7.04,"x",.53,12);P(c,"red",u*10.32,-3.78,-2.68,.83,9.62,"z",.84,16),c=i(u>0?"A11":"A12",[u*18,-3,3],{...m,motion:[g,b],joint:"沿翼根向内缩进，再绕翼根翻折"});let v=[[14.63,1.47],[16.66,1.47],[16.66,2.81],[23.64,4.6],[23.64,-8.99],[14.63,-7.57]].map(([S,E])=>[u*S,E]);st(c,"red",v,-3.82,1.36,.11),W(c,"red",[[10.35,4.84],[4.69,-3.75],[-9.44,-3.75],[-9.44,5.59],[-.71,5.56],[6.12,5.17]],u*23.63,.92,.11),W(c,"vermilion",[[7.2,4.81],[-.42,-2.82],[-8.94,-2.87],[-8.94,4.81],[-1.71,4.81]],u*24.04,.19,.038),re(c,"た","外翼上表面",[u*19.51,-3.14,-6.34],4.32,[-90,0,180]);for(let S of[-4.63,-.42])P(c,"vermilion",u*15.92,-3.13,S,.294,3.84,"z",.294,14);c=i(u>0?"H39":"H38",[u*6,0,-13],{...m,inside:!0,joint:"喷口朝后，三孔分别嵌入尾框"}),y(c,"carbon",p,.03,-9.5,5.42,5.86,4.15,.31);for(let S=0;S<3;S++){let E=p+u*(S===1?.79:-1.18),C=(S-1)*1.92,D=S===1?1.69:.87;L(c,"graphite",E,C,-11.61,D,D*.72,2.17,"z",22),P(c,"void",E,C,-11.41,D*.68,.72,"z"),L(c,"steel",E,C,-12.56,D,D*.84,.36,"z",20)}let M=ye("missiles",[p,2.41,-5.7],"x",-22);c=i(u>0?"D13":"D12",[u*7,11,-3],{...m,motion:[M],joint:"发射舱沿后端铰链掀起"}),st(c,"white",[[4.99,-.35],[8.3,2.57],[8.3,-5.89],[4.99,-5.89]].map(([S,E])=>[S*u,E]),3.29,.71,.061),y(c,"off",u*6.64,2.44,-.74,3.14,1.66,5.39,.15);for(let S of A)P(c,"white",u*6.64+S*.73,2.4,2,.48,.41,"z");P(c,"ceramic",u*4.78,3.33,-2.35,.304,1.61,"z",.305,18);for(let S of[-3.118,-1.564])y(c,"off",u*4.77,3.231,S,.749,.458,.201,.046);re(c,"く","发射舱盖上表面",[u*6.645,3.645,-2.31],2.9,[-90,0,u*90]),c=i(u>0?"H37":"H36",[u*10,2,9],{...m,inside:!0,joint:"进气口朝机头，深色叶片斜向外侧"});let T=Z(c,[u*7.08,-.06,8.71],[0,23*u,0]);y(T,"black",0,0,0,5.54,5.94,.94,.13);for(let S=0;S<4;S++)y(T,"graphite",(S-1.5)*1.36,0,.63,.97,6.13,1.43,.088,[0,0,-u*6.4])}c=i("A9",[0,1,-21],{joint:"从后方压住 H38、H39 喷口"});let h=me(c,"red",[[-10.31,-4.03],[-3.13,-4.03],[-3.13,-2.43],[3.13,-2.43],[3.13,-4.03],[10.31,-4.03],[10.31,3.78],[-10.31,3.78]],-11.05,3.15,.095,A.map(u=>[[u*4.06,-3.24],[u*9.48,-3.24],[u*9.48,3.06],[u*4.06,3.06]]));for(let u of A)Ve(h,[u*1.8,1.287,-12.625],[0,180,0],2.363,.279,.363,{floor:"maroon",wall:"crimson",radius:.052});Ve(h,[0,.142,-12.625],[0,180,0],5.944,.336,.384,{floor:"maroon",wall:"crimson",radius:.063}),c=i("A8",[0,13,-10],{motion:[e],joint:"尾翼受 B3 联动向后收平"}),W(c,"red",[[-10.13,3.31],[-1.71,3.31],[-1.19,5.31],[-7.76,13.99],[-10.77,13.99],[-11.26,12.76],[-10.04,12.76]],0,1.03,.099),y(c,"vermilion",0,13.51,-9.95,1.41,.57,3.09,.08);for(let u of A)re(c,u>0?"N":"M",u>0?"机鼻朝左的一面":"机鼻朝右的一面",[.515*u,7.87,-7.18],3.59,[0,90*u,0]);c=i("B3",[0,9,-6],{motion:[Wt("fold",[0,0,4.74],13,39)],joint:"蓝色联动座沿中缝前移"}),y(c,"blue",0,3.21,.29,1.43,1.46,6.81,.3),P(c,"blue",0,3.35,-2.91,.83,2.61,"x"),y(c,"navy",0,2.62,2.78,5.54,1.45,1.49,.17),c=i("H41",[0,-4,7],{inside:!0,motion:[ye("fold",[0,-4.11,10.95],"x",90,[0,0,0],45,100)],joint:"连接机头与机身下缘两处变形轴"}),W(c,"graphite",[[8.74,-2.69],[11.64,-2.45],[13.21,-4.16],[12.14,-5.12],[9.07,-4.78]],0,2.43,.15);for(let u of[9.45,12.27])L(c,"iron",0,-3.76,u,1.33,.74,3.26,"x");c=i("D6",[0,-9,6],{motion:a,joint:"机头白色底壳套入 H41"}),y(c,"white",0,-3.15,16.44,7.33,1.77,11.13,.32),y(c,"white",0,-.42,11.77,6.87,5.93,1.42,.18);for(let u of A)W(c,"white",[[10.88,-3.66],[22.42,-3.67],[22.52,1.42],[11.47,2.26]],3.32*u,.95,.13);c=i("B1",[0,12,6],{motion:a,joint:"机头上盖与 D6 咬合，包住回缩的机鼻"});for(let u of A)W(c,"blue",[[6.88,2.49],[9.57,4.41],[14.63,5.45],[20.02,5.45],[22.74,1.67],[22.46,.57],[11.54,1.66],[10.2,2.42]],u*3.34,1.14,.11),y(c,"blue",u*3.52,-1.01,21.85,1.26,5.42,1.42,.14,[0,0,-u*4]),u>0&&re(c,"こ","机鼻朝左可见的座舱侧面",[u*3.905,2.47,19.06],3.14,[0,u*90,0]);W(c,"blue",[[6.91,2.76],[10.34,4.81],[13.31,5.52],[19.95,5.52],[20.27,4.54],[13.31,4.33],[7.22,2.12]],0,6.81,.16),W(c,"blue",[[7.13,2.77],[10.32,4.78],[12.17,4.79],[12.17,1.76],[10.33,1.76]],0,5.99,.072),y(c,"navy",0,4.07,9.81,.64,.54,5.57,.071,[-18,0,0]),c=i("D10",[0,-4,13],{motion:o,joint:"白色座舱下缘随 B2 在机壳中滑移"}),y(c,"white",0,-2.67,25.31,6.04,1.37,11.32,.23);for(let u of A)W(c,"white",[[19.67,-3.14],[29.84,-3.19],[30.47,1.19],[21.58,1.34],[20.16,.91]],2.73*u,.81,.11);c=i("D11",[0,3,15],{motion:o,joint:"座椅底板扣住 H35"}),y(c,"ceramic",0,-1.84,25.98,4.82,1.33,6.46,.22);for(let u of A)L(c,"white",u*2.12,.03,25.81,1.36,.71,.91,"x");c=i("H35",[0,6,17],{motion:l,inside:!0,joint:"座椅绕横向轴旋转，驾驶员随动"}),P(c,"steel",0,0,25.81,.72,5.28,"x"),y(c,"graphite",0,-.99,25.89,3.7,.84,4.1,.27),y(c,"graphite",0,.53,24.08,3.77,4.7,.91,.2,[-10,0,0]),y(c,"iron",0,2.48,23.61,2.47,1.41,1.36,.23),c=i("D7",[0,11,19],{motion:l,joint:"坐姿微型人偶固定在 H35，细节示意"}),ia(c,[0,-.35,25.39],!0),c=i("B2",[0,0,24],{motion:o,joint:"尖端固定于 D10，整段前后伸缩"});let f=Z(c,[0,0,0],[90,0,0]);Se(f,"blue",[[29.48,6.41,4.51,.9,0,.13],[30.35,6.53,4.39,.92,0,.12],[36.93,5.13,2.37,1.59,0,.09],[37.4,4.75,2.02,1.59,0,.085]]);for(let u of A)for(let d=0;d<2;d++)y(c,"navy",u*(3.14-d*.08),-.14-d*.87,31.16,.17,.24,2.05,.061,[0,-u*6,0]);c=i("H42",[0,8,25],{motion:o,inside:!0,joint:"前仪表板压入 B2"}),W(c,"carbon",[[28.38,.23],[33.62,.13],[33.27,1.11],[30.45,2.61],[28.4,2.66]],0,4.3,.18),c=i("H40",[0,7,13],{motion:[r,...o],joint:"透明舱盖下的滑动导轨"}),y(c,"carbon",0,-1.03,22.28,4.45,1.46,1.74,.18);for(let u of A)y(c,"steel",u*2.12,.16,22.51,.48,2.65,.52,.12);c=i("C1",[0,13,22],{motion:[r,...o],joint:"沿 H40 向后推开，折叠机鼻前先闭合"}),Se(Z(c,[0,0,0],[90,0,0]),"glass",[[20.18,6.11,3.59,-2.89,0,.18],[22.64,6.1,3.47,-2.83,0,.18],[24.48,6,3.41,-2.8,0,.18],[29.79,5.61,1.58,-1.91,0,.14],[30.44,4.99,1.42,-1.93,0,.14]],{wall:.29});for(let u of A)ze(c,"frost",[u*2.86,1.24,21.48],[u*2.74,1.29,30.44],.23,.26,.03);c=i("C2",[0,-11,-6],{support:!0,joint:"下接 C3，上端支撑机身腹部"}),W(c,"glass",[[-10.43,-29.74],[-7.59,-29.74],[1.94,-5.21],[1.83,-3.51],[-1.19,-3.51]],0,1.96,.14),ze(c,"frost",[0,-29.02,-9.71],[0,-4.56,-.49],1.18,1.01,.1),y(c,"glass",0,-4.47,0,6.27,1.33,5.14,.33),c=i("C3",[0,-17,0],{support:!0,joint:"透明三角底座，尖角朝向机尾"}),st(c,"glass",[[0,-12.64],[18.11,18.32],[0,11.88],[-18.11,18.32]],-30,.98,.32),y(c,"frost",0,-29.06,-8.75,3.91,1.56,5.64,.55)}function ia(i,e,t=!1,n=0){let r=Z(i,e),s=t?.63:1;r.scale.set(s,s,s),Se(r,"white",[[-.4,2.06,1.84,0,0,.31],[.34,2.52,1.91,0,0,.26],[1.68,2.39,1.72,0,0,.23],[4.19,3.35,2.17,0,0,.27],[4.85,2.73,2.01,0,0,.32],[5.24,1.31,1.51]],{n:12}),P(r,"ceramic",0,5.41,0,.62,1.06),Pe(r,"white",0,6.48,.03,1.14,1.3,1.24,14),n||Pe(r,"off",0,6.54,.94,.89,.61,.46,12);for(let o of A){let a=[o*1.5,4.51,0],l=[o*2.18,1.92,t?1.22:.11],c=[o*2.12,-.55,.52];t&&(c=[o*1.42,1.7,3.49]),n&&o<0&&(l=[o*3.61,3.69,.21],c=[o*1.87,5.95,.75]),Ue(r,"white",a,l,.69,.52,10),Ue(r,"white",l,c,.57,.42,10),Pe(r,"white",...a,.73,.76,.76,10),Pe(r,"ceramic",...c,.5,.63,.48,10);let h=[o*.78,.03,0],f=t?[o*1.1,.4,3.2]:[o*.91,-4.74,.16],u=t?[o*1.21,-2.79,4.32]:[o*1.26,-9.22,.1*o];Ue(r,"white",h,f,.83,.66,10),Pe(r,"white",...f,.64,.74,.66,12),Ue(r,"white",f,u,.68,.5,10),y(r,"white",u[0],u[1]-.27,u[2]+.37,1.02,1.03,1.86,.31)}}function Xl(){Ld(),Ud(),Nd(),Od()}function Ld(){let i=Ie("sabers");for(let e of A){let t=i("D3",[e*9,-17,0],{side:e>0?"左":"右",joint:"宽端插入背包剑座，取下可接 SB1-1 或 D23"});Se(t,"white",[[0,3.41,3.41],[.36,3.98,3.98],[1.86,4,4],[3.34,4.29,4.29],[8.38,4.21,4.21],[8.59,3.96,3.96],[20.73,4.03,4.03],[21.14,4.21,4.21],[22.17,4.17,4.17],[22.48,5.46,5.46],[24.33,5.47,5.47],[24.68,4.42,4.42],[26.16,4.16,4.16]],{n:26,wall:1.01}),P(t,"off",0,3.37,0,1.12,5.79),L(t,"white",0,24.48,0,2.31,1.03,.54);for(let n of[3.55,5.44,7.33,21.46])L(t,"white",0,n,0,2.209,1.81,.53),L(t,"whiteEdge",0,n-.28,0,2.154,2.033,.098);re(t,"お","收纳时朝前的剑柄末端",[0,2.47,-2.07],1.93,[0,180,180]);for(let n of A)y(t,"off",0,15.36,2*n,.82,4.01,.22,.057),y(t,"whiteEdge",0,15.31,2.09*n,.52,3.53,.16,.043);t=i("SB1-1",[e*16,19,1],{side:e>0?"左":"右",effect:!0,joint:"透明粉红剑刃以细端插入 D3 剑口"}),Se(t,"beam",[[23.36,1.64,1.64],[26.41,1.84,1.84],[27.34,3.81,3.81],[29.38,4.58,4.58],[31.82,4.66,4.66],[35.26,3.76,3.76],[47.36,3.24,3.24],[76.12,2.49,2.49],[119.42,1.83,1.83],[133.68,1.38,1.38],[135.05,.69,.69],[135.33,.15,.15]],{n:18,smooth:52});for(let n=0;n<6;n++){let r=Z(t,[0,30.78,0],[0,60*n,0]);Ue(r,"beamcore",[0,-3.48,.91],[0,4.18,1.83],.34,.09,8)}}}function Ud(){let i=Ie("javelin"),e=i("D23",[0,-18,0],{joint:"长柄下端接取自背包的 D3，上端插入透明球"});P(e,"white",0,78.47,0,1.73,104.3,"y",1.68,24),P(e,"white",0,25,0,.91,3.16),P(e,"ceramic",0,131.22,0,1.01,3.71);for(let r of[27.41,29.18,49.27,69.43,89.59,109.77,128.83])L(e,"off",0,r,0,1.83,1.57,.41);let t=134.51;for(let r of A){e=i(r>0?"C6":"C7",[0,1,r*11],{effect:!0,joint:"前后两半透明球夹住长柄末端"});let s=Z(e,[0,t,0],[r*90,0,0]);Se(s,"glass",[[.012,10.57,10.57],[1.73,9.99,9.99],[3.09,8.47,8.47],[4.23,6.29,6.29],[4.87,3.71,3.71],[5.11,2.56,2.56]],{n:26,wall:.81,smooth:45}),L(s,"frost",0,.21,0,5.33,4.64,.34)}function n(r,s,o,a){let c=[[0,.79],[1.72,.96],[3.84,a],[o*.44,a*.78],[o,.085]].map(([h,f])=>Array.from({length:s},(u,d)=>[Math.cos(d*Math.PI*2/s)*f,h,Math.sin(d*Math.PI*2/s)*f*.74]));it(r,"frost",c)}e=i("C9",[0,16,0],{effect:!0,joint:"长刃竖向插入球顶"}),n(Z(e,[0,t+3.96,0]),6,22.78,1.96);for(let r=0;r<3;r++){let s=(r*120+15)*ke;e=i("C8",[Math.sin(s)*15,9,Math.cos(s)*15],{effect:!0,joint:"三枚短刃均布在主刃周围"});let o=Z(e,[0,t,0],[61,r*120+15,0],"YXZ");n(Z(o,[0,3.61,0]),6,10.64,1.49)}}function Fd(i,e,t,n,r=!1){let s=Z(i,e);s.quaternion.setFromUnitVectors(pe(0,1,0),t.clone().normalize());let o=Z(s,[0,0,0],[0,n%2*90+15,0]),a=[];for(let c=0;c<2;c++)for(let h=0;h<=6;h++){let f=c*Math.PI+Math.PI*h/6;a.push(pe(1.49*Math.cos(f),1.17*(1-2*c)+1.4*Math.sin(f),0))}r&&(a=a.slice(2,-1));let l=new On(a,!r,"centripetal");bt(o,n%2?"iron":"graphite",new ir(l,20,.443,7,!r))}function Nd(){let i=Ie("hammer"),e=pe(-21.91,-78.11,45.26);for(let c of A){let h=i(c>0?"HM-1-4":"HM-1-5",[0,0,c*14],{joint:"两瓣球体夹住接栓，外侧安装九枚锤刺"}),f=Z(h,e.toArray(),[c*90,0,0]),u=Array.from({length:13},(d,m)=>{let p=(.19+m*7.34)*ke,x=22.6*Math.cos(p);return[11.3*Math.sin(p),x,x]});Se(f,"graphite",u,{n:32,smooth:55}),L(f,"iron",0,.11,0,11.32,10.16,.19);for(let d=0;d<2;d++)L(f,"gun",0,.93+d*3.88,0,1.77,.92,1.12)}let t=pe(.41,-.04,-.91).normalize(),n=new Ht().setFromUnitVectors(pe(0,1,0),t);for(let c=0;c<9;c++){let h=c===8?-1:c<4?.46:-.41,f=(c*90+(c<4?26:71))*ke,u=Math.sqrt(1-h*h),d=pe(Math.cos(f)*u,h,Math.sin(f)*u).applyQuaternion(n),m=i("HM-1-1",d.clone().multiplyScalar(14.14).toArray(),{joint:"九个圆孔各装入一枚锤刺"}),p=Z(m,e.toArray());p.quaternion.setFromUnitVectors(pe(0,1,0),d),P(p,"carbon",0,10.01,0,1.34,3.16),L(p,"iron",0,11.13,0,3.77,2.98,.68),Se(p,"gun",[[10.69,6.63,6.63],[11.29,6.73,6.73],[16.91,.36,.36]],{n:18})}let r=i("HM-1-2",[0,11,-4],{joint:"锤球顶部接栓卡住链环"}),s=Z(r,e.toArray());s.quaternion.copy(n),P(s,"graphite",0,11.4,0,1.31,5.91),P(s,"carbon",0,11.26,0,3.52,1.04),L(s,"iron",0,14.72,0,2.11,1.27,2.33,"z"),r=i("HM-1-3",[0,4,-13],{joint:"锚形手柄末端穿入另一接环"}),P(r,"gun",0,0,-.44,1.59,23.41,"z"),L(r,"iron",0,0,11.86,2.11,1.22,2.15,"x"),W(r,"graphite",[[-8.44,-9.83],[-10.83,-9.33],[-14.74,0],[-10.83,9.33],[-8.44,9.83],[-10.16,7.33],[-10.11,1.51],[-8.42,0],[-10.11,-1.51],[-10.16,-7.33]],0,2.76,.24);let o=e.clone().addScaledVector(t,17.43),a=new On([pe(0,-.89,14.61),pe(-1.26,-29.12,15.32),pe(-2.11,-77.84,15.12),pe(-6.82,-89.77,19.72),pe(-14.93,-86.51,22.93),o]);r=i("POM",[0,-9,9],{joint:"图示塑料链作为一条可选单元，链环数为示意"});let l=Math.round(a.getLength()/4.11);for(let c=0;c<=l;c++){let h=c===0||c===l?i("POMlink",[0,c?15:-12,c?9:-3],{joint:"独立接环，未标注流道编号"}):r;Fd(h,a.getPointAt(c/l).toArray(),a.getTangentAt(c/l),c,c===0||c===l)}}function Od(){let i=Ie("accessories"),e=i("H19",[0,-8,-4],{joint:"可选的展示底座接头，外购底座未包含"});y(e,"graphite",0,7.11,0,11.44,4.46,7.78,.65);for(let t of A)W(e,"iron",[[-3.61,8.67],[-3.61,12.85],[-1.23,12.85],[-1.21,10.78],[3.42,10.78],[3.42,7.81]],t*4.11,2.53,.21),P(e,"alloy",t*3.66,11.24,-1.99,1.26,2.31,"x");L(e,"graphite",0,3.24,0,3.94,2.81,5.92),L(e,"steel",0,1.23,0,3.99,2.85,.64);for(let t of A)if(e=i(t>0?"D24":"D5",[t*12,3,6],{joint:"单独放置的微型站姿人偶，服装与五官简化"}),ia(e,[t*12.66,10.01,0],!1,0),t<0){y(e,"white",t*12.66,12.28,-1.07,2.55,3.15,1.22,.19);for(let n of A)P(e,"ceramic",t*12.66+n*.83,12.38,-1.63,.51,3.41)}}function $l(){Bd(),kd(),zd()}function Bd(){let i=Ie("rifle"),e=i("K18",[0,-8,-3],{inside:!0,joint:"主握把侧槽接手掌凸榫，上缘与 K17 咬合"});W(e,"gun",[[-15.42,6.91],[-14.94,10.44],[11.49,10.44],[12.84,9.86],[12.64,7.05],[2.81,6.26],[.7,-5.84],[-.09,-6.78],[-4.82,-6.78],[-4.04,-5.51],[-2.41,5.76],[-4.21,6.97]],0,4.28,.17,[[[-1.31,-.396],[.012,-.396],[.52,3.021],[-.79,3.021]]]),y(e,"graphite",0,-6.52,-2.04,4.66,1.18,5.61,.21),y(e,"slot",0,1.32,-.42,.76,3.54,1.47,.09,[8.23,0,0]),e=i("K16",[0,-14,4],{inside:!1,joint:"扳机护圈接入 K18 前缘"}),W(e,"graphite",[[1.71,1.99],[6.15,1.99],[7.32,2.84],[7.32,7.81],[6.58,7.81],[6.53,3.54],[5.67,2.81],[1.72,2.81]],0,2.73,.07),W(e,"iron",[[3.96,6.68],[4.18,5.13],[3.53,3.52],[4.47,3.8],[5.08,5.11],[4.94,6.68]],0,1.89,.12),y(e,"alloy",0,7.71,9.95,4.11,1.91,5.24,.24);let t=ye("grip",[0,9.36,17.86],"z",-84);e=i("K14",[6,-11,2],{motion:[t],inside:!0,joint:"前握把内芯绕枪身纵轴转动"}),L(e,"graphite",0,9.36,17.86,4.89,3.65,5.27,"z"),y(e,"iron",0,-.64,14.51,3.51,14.35,4.64,.34,[-6,0,0]),e=i("K13",[-6,-18,6],{motion:[t],inside:!1,joint:"外壳与 K14 一起转动"}),W(e,"gun",[[10.69,7.28],[15.42,7.28],[16.69,-6.47],[18.21,-8],[18.16,-8.68],[11.42,-8.68]],0,4.55,.28);for(let c of A)for(let h=0;h<4;h++)y(e,"alloy",c*2.34,3.82-h*2.63,13.61+h*.13,.44,.55,4.94,.073),y(e,"carbon",c*2.29,3.48-h*2.63,13.61+h*.13,.32,.21,4.97,.041);e=i("K17",[0,7,0],{inside:!0,joint:"枪身上部机械内构，透过 K20 侧窗可见"}),P(e,"iron",0,11.67,-4.32,2.49,32.27,"z");for(let c of[-16.61,-13.48,6.36,12.43])P(e,"steel",0,11.67,c,2.67,.64,"z");P(e,"graphite",0,12.56,-2.01,2.56,9.23,"z",2.41,32),P(e,"gun",0,12.58,-9.65,2.58,5.39,"z",2.66,32),P(e,"iron",0,12.58,-6.791,2.14,.47,"z");for(let c of[-12.22,-10.64,-7.34,-6.43,-.32,1.41])L(e,"alloy",0,12.56,c,2.627,2.29,.289,"z");for(let c of A){for(let h=0;h<3;h++)y(e,"iron",2.12*c,12.01+.7*h,1.14,.855,.529,2.18,.068),y(e,"gun",2.33*c,11.74,-2.41-h*1.715,.79,1.86,.79,.134);y(e,"iron",c*2.086,11.31,-9.54,1.07,1.59,3.68,.171),y(e,"graphite",c*2.282,11.53,-9.31,.78,1.67,2.15,.083),y(e,"iron",c*2.15,12.46,-.624,1.06,1.73,1.79,.113,[25,0,0]),L(e,"alloy",2.702*c,12.279,-.648,.467,.223,.15,"x",16),P(e,"carbon",2.715*c,12.279,-.648,.24,.105,"x")}P(e,"graphite",0,10.94,14.93,3.24,11.44,"z"),P(e,"iron",0,10.79,23.32,1.62,6.94,"z"),e=i("K12",[8,3,-7],{inside:!1,joint:"可翻出的枪身挂扣，用于后腰或盾牌背面收纳",motion:[ye("rackClip",[-2.76,7.43,-8.64],"y",-90)]}),y(e,"graphite",-2.76,7.43,-5.04,1.84,2.49,8.18,.39),y(e,"steel",-2.76,7.41,-2.09,2.31,2.01,3.32,.23),P(e,"iron",-2.76,7.43,-8.64,1.14,2.73,"y"),e=i("K4",[0,-9,16],{inside:!1,joint:"枪管下方固定点，可连接 G13"}),y(e,"gun",0,7.22,18.37,8.44,5.31,5.12,.91),P(e,"graphite",0,5.97,24.53,1.27,9.06,"z"),L(e,"gun",0,5.97,25.28,1.31,1.065,7.28,"z"),L(e,"graphite",0,5.97,29.25,1.31,.75,1.14,"z"),e=i("K20",[0,15,-3],{inside:!1,joint:"从上方罩住枪机，两侧保留观察口"});let n=[[-20.67,6.13],[-20.67,14.38],[-14.61,17.55],[5.87,17.55],[5.92,11.93],[15.78,11.93],[15.78,8.19],[9.06,8.19],[9.05,5.97],[4.15,5.97],[2.75,8.46],[-11.47,8.46],[-12.58,6.13]],r=[[-14.16,11.45],[-14.16,13.81],[-11.39,15.79],[2.23,15.79],[2.23,11.45]];for(let c of A){let h=Array.from({length:3},(f,u)=>{let d=-19.14+u*1.34;return[[d-.36,11.02],[d-.27,13.99],[d-.16,14.06],[d+.29,14.06],[d+.37,13.92],[d+.28,11.02],[d+.19,10.91],[d-.23,10.91]]});W(e,"gun",n,c*3.31,1.27,.095,[r,...h]),y(e,"rubber",c*2.73,12.44,-17.77,.36,3.89,4.1,.065);for(let f=0;f<3;f++)y(e,"graphite",c*3.03,12.48,-19.14+f*1.34,.34,2.89,.38,.081);re(e,c>0?"F":"A",c>0?"枪口朝左的一面":"枪口朝右的一面",[c*3.945,9.91,-5.04],c>0?16.41:11.52,[0,90*c,0])}W(e,"gun",[[-20.59,14.35],[-14.61,17.59],[5.87,17.59],[5.87,16.11],[-14.26,16.11],[-20.59,13.01]],0,6.36,.1),y(e,"iron",0,9.62,-6.26,6.61,2.55,26.82,.33),y(e,"graphite",0,7.59,-16.51,6.92,3.05,8.12,.19),P(e,"gun",0,10.76,15.19,3.41,7.82,"z"),W(e,"gun",[[5.56,15.92],[14.84,11.91],[5.69,11.33]],0,6.21,.17),e=i("K11",[0,0,-15],{inside:!1,joint:"压入 K17 后端"}),P(e,"carbon",0,10.85,-21.36,3.23,3.58,"z"),L(e,"gun",0,10.85,-24.11,3.54,2.86,6.31,"z"),P(e,"graphite",0,10.85,-26.69,2.81,.41,"z");for(let c=0;c<10;c++){let h=Z(e,[0,10.85,-24.14],[0,0,c*36]);y(h,"alloy",0,3.43,0,.46,.26,5.31,.09)}e=i("K1",[0,0,20],{inside:!1,joint:"阶梯枪管插进枪机前端，枪口开槽"});let s=Z(e,[0,10.79,0],[90,0,0]),o=Se(s,"gun",[[22.73,6.82,6.82],[23.19,7.08,7.08],[24.05,7.08,7.08],[32.25,6.53,6.53],[35.91,6.26,6.26],[36.05,5.97,5.97],[39.13,5.83,5.83],[39.59,4.29,4.29],[43.18,4.29,4.29],[43.34,4.93,4.93],[47.58,5.24,5.24],[47.82,5.58,5.58],[52.77,5.56,5.56]],{n:40,wall:.76});for(let c of A)for(let h of[25.93,30.02]){let f=3.531-(h-24.05)*.033;Ve(o,[c*f,h,0],[0,90*c,90],2.99,.531,.163,{radius:.238,wall:"carbon",floor:"graphite"})}for(let c of[40.03,41.42,42.58])L(e,"alloy",0,10.79,c,2.38,1.66,.49,"z",32);let a=[[52.77,5.56,5.56],[52.924,5.56,5.56],[53.235,5.56,5.56],[54.11,5.56,5.56],[60.96,5.09,5.09],[61.57,4.96,4.96],[61.89,4.63,4.63]];for(let c=0;c<4;c++){let h=rt(s,"gun",a,90*c+.009,90*c+89.991,.745,14,35),f=h.geometry.attributes.position;for(let u=0;u<f.count;u++){let d=f.getX(u),m=f.getZ(u),p=f.getY(u),x=Math.atan2(m,d),_=Math.hypot(d,m),b=Math.max(0,Math.min(1,(p-52.77)/.465)),g=p>61.48?(p-61.48)*.188:0,v=(x/(Math.PI/2)-c+4+4)%4,M=x+(Math.sqrt(1-(1-b)**2)*.175+g)*(1-2*v);f.setXYZ(u,Math.cos(M)*_,p,Math.sin(M)*_)}h.geometry.computeVertexNormals()}let l=ye("scope",[0,10.79,18.63],"z",89);e=i("K15",[0,13,5],{inside:!1,motion:[l],joint:"瞄准镜框绕枪管旋转"}),L(e,"gun",0,10.79,18.63,4.66,3.51,4.89,"z"),y(e,"graphite",0,15.83,18.63,3.34,4.02,3.46,.41),L(e,"gun",0,20.83,18.63,5.03,4.36,4.56,"z",34),P(e,"graphite",0,20.83,16.74,4.54,1.86,"z",4.51,28),L(e,"steel",0,20.83,20.73,5.07,4.41,.56,"z",32),P(e,"iron",0,20.83,15.18,1.88,1.61,"z"),e=i("A23",[0,14,13],{inside:!1,motion:[l],joint:"黄色瞄准镜片插在 K15 前面"}),P(e,"amber",0,20.83,19.02,4.44,3.49,"z",4.42,32),P(e,"yellow",0,20.83,20.82,4.16,.34,"z",4,32),L(e,"amber",0,20.83,21.024,4.085,3.862,.16,"z",36);for(let c=0;c<3;c++){let h=Z(e,[0,20.83,21],[0,0,60+120*c]);y(h,"amber",0,2.39,.013,.213,2.96,.105,.044),y(h,"gold",0,2.39,.048,.11,2.96,.062,.028)}L(e,"amber",0,20.83,21.08,1.237,1.105,.242,"z",32),P(e,"gold",0,20.83,21.149,1.112,.29,"z",1.043,32),Pe(e,"yellow",0,20.83,21.25,1.054,1.054,.347,28)}function kd(){let i=Ie("napalm"),e=-2.97;for(let o of A){let a=i("G12",[o*8,0,11],{inside:!0,joint:"两件双联件并排装入 G14，细端朝四孔盖"});for(let l of A){let c=o*2.91,h=l*2.91+e,f=Z(a,[c,h,0],[90,0,0]);Se(f,"graphite",[[22.97,1.57,1.57],[26.68,1.57,1.57],[26.88,1.37,1.37],[28.61,1.41,1.41],[28.86,1.8,1.8],[36.09,2.99,2.99],[41.88,3.13,3.13],[43.97,3.11,3.11],[44.09,2.94,2.94],[45.14,2.94,2.94],[48.79,1.65,1.65],[50.47,.83,.83],[50.71,.48,.48]],{n:20});for(let u of[28.77,41.71,44.04])L(a,"carbon",c,h,u,u<30?.94:1.59,u<30?.66:1.45,.087,"z",20);for(let u=0;u<4;u++){let d=Z(a,[c,h,24.87],[0,0,u*90]);y(d,"gun",1.03,0,0,.81,.255,3.73,.048)}}y(a,"gun",o*2.91,e,39.51,1.04,4.78,4.02,.11)}let t=i("G14",[0,0,-16],{inside:!1,joint:"后筒十字限位与 G12 配合，前端台阶对准 G15"});L(t,"gun",0,e,31.86,7.37,6.63,21,"z",48),P(t,"gun",0,e,21.88,7.37,1.1,"z",7.37,48),L(t,"graphite",0,e,32.14,1.48,.885,20.03,"z",10);for(let o=0;o<4;o++){let a=Z(t,[0,e,0],[0,0,o*90]);y(a,"graphite",0,5.42,32.24,.48,2.71,20.38,.047),y(a,"graphite",0,2.71,25.1,.4,3.28,5.61,.04),y(a,"carbon",0,6.55,42.36,2.29,.34,1.26,.047)}for(let o of A)for(let a of A){P(t,"carbon",a*2.91,o*2.91+e,21.29,2.21,.25,"z");for(let l=-1;l<=1;l++)y(t,"graphite",a*2.91,o*2.91+e+l,21.17,3.42,.58,.44,.08)}re(t,"E","四孔筒口朝左的一面",[7.37,e,32.36],10.96,[0,90,0]),t=i("G13",[0,10,0],{inside:!1,joint:"吊架套住枪管后端，底板嵌入 G14 顶部"}),st(t,"graphite",[[-2.84,21.27],[2.84,21.27],[2.84,43.27],[2.63,44.03],[-2.61,44.03],[-2.84,43.27]],4.45,.86,.086,[[[-1.53,21.82],[1.53,21.82],[1.53,30.5],[-1.53,30.5]]]);for(let o of A)W(t,"gun",[[21.32,4.13],[43.41,4.13],[43.82,5.83],[40.41,5.83],[40.41,6.63],[33.34,6.63],[32.99,5.94],[21.32,5.94]],2.49*o,.94,.081),W(t,"gun",[[39.28,5.47],[42.57,5.47],[42.57,8.54],[42.22,8.91],[40.81,8.91],[40.37,8.16]],o*2.41,.92,.095);for(let o=0;o<4;o++)y(t,"iron",0,5.16,31.51+o*2.23,4.19,.64,.53,.075);me(t,"gun",[[-2.85,5.11],[-2.85,10.88],[-2.64,11.91],[-2.03,12.87],[-1.04,13.43],[0,13.58],[1.04,13.43],[2.03,12.87],[2.64,11.91],[2.85,10.88],[2.85,5.11],[1.94,5.11],[1.94,10.79],[1.65,11.73],[.83,12.44],[0,12.63],[-.83,12.44],[-1.65,11.73],[-1.94,10.79],[-1.94,5.11]],21.93,1.08,.083),t=i("G15",[0,0,19],{inside:!1,joint:"四孔前盖从前方套入。内侧四片加强筋与后筒相接"});let r=(o,a,l,c)=>Array.from({length:c},(h,f)=>[o+Math.cos(f*Math.PI*2/c)*l,a+Math.sin(f*Math.PI*2/c)*l]),s=[r(0,e,.789,16)];for(let o of A)for(let a of A)s.push(r(o*2.91,e+a*2.91,2.13,24));me(t,"gun",r(0,e,7.285,48),51.41,1.48,.086,s),L(t,"gun",0,e,46.615,7.37,6.63,8.33,"z",48),L(t,"graphite",0,e,46.55,1.18,.697,8.39,"z",24),L(t,"graphite",0,e,42.412,7.28,6.74,.126,"z",48);for(let o=0;o<4;o++){let a=Z(t,[0,e,0],[0,0,o*90]);y(a,"gun",0,4.21,46.57,.51,5.21,8.49,.06);let l=Z(t,[0,e,0],[0,0,o*90+22.5]);y(l,"gun",0,7.204,42.42,2.13,.316,1.2,.07);for(let c of A)y(l,"graphite",c*1.074,7.235,42.08,.085,.13,.649,.024);y(l,"graphite",0,7.29,41.81,2.18,.177,.073,.017)}}function zd(){let i=Ie("bazooka"),e=i("D1",[0,0,-12],{joint:"后筒插进 K19，底部预留肩托卡位"});L(e,"white",0,10.54,-23.01,4.6,3.72,54.44,"z",32),L(e,"off",0,10.54,-48.67,4.71,3.61,2.9,"z"),y(e,"white",0,6.27,-27.24,6.4,1.77,17.12,.32),W(e,"white",[[-27.26,6.69],[-22.41,2.61],[-17.15,7.83]],0,6,.23);for(let n of A)n<0&&y(e,"off",n*4.54,10.62,-11.76,1.23,4.12,7.14,.41),re(e,n>0?"G":"B",n>0?"筒口朝左的一面":"筒口朝右的一面",[n*4.6,10.55,-23.68],n>0?15.57:10.97,[0,90*n,0]);e=i("K5",[-7,5,-4],{inside:!1,joint:"嵌在后筒侧面的挂扣座"}),y(e,"gun",-4.81,10.54,-11.78,1.47,3.91,8.12,.54),y(e,"carbon",-5.38,10.54,-11.78,.73,2.62,6.15,.16),e=i("K9",[-13,5,-6],{inside:!1,joint:"绕 K5 横销翻出，接后腰方孔",motion:[ye("bazClip",[-5.62,10.54,-13.03],"y",-90)]}),P(e,"steel",-5.62,10.54,-13.03,.75,3.22),y(e,"graphite",-5.87,10.54,-10.94,1.55,2.69,5.28,.21),y(e,"iron",-6.21,10.54,-8.48,1.91,2.37,2.69,.13),e=i("K19",[0,6,9],{inside:!1,joint:"连接白色前筒与后筒，底部固定握把"}),L(e,"gun",0,10.54,2.36,5.57,4.58,14.27,"z",32),L(e,"alloy",0,10.54,9.27,5.68,4.62,.71,"z",32),y(e,"graphite",0,5.74,2.19,6.27,3.94,12.77,.34),P(e,"steel",0,4.71,6.73,1.47,7.31,"x"),re(e,"C","前后筒连接箍",[5.57,10.54,2.36],3.82,[0,90,0]);for(let n of A)for(let r of[1.02,5.37])y(e,"carbon",n*4.16,7.36,r,1.47,2.37,1.55,.1,[0,0,21*n]),y(e,"alloy",n*4.22,7.44,r,1.46,2.01,1.03,.091,[0,0,21*n]);let t=ye("bazGrip",[0,5.57,1.08],"x",-18);for(let n of A)e=i(n>0?"K3":"K2",[n*9,-9,2],{motion:[t],inside:!1,joint:"左右两侧合成一个主握把"}),W(e,"gun",[[-5.76,5.86],[-4.36,7.16],[10.87,7.16],[10.87,4.6],[2.61,4.6],[.47,-6.42],[8.52,-6.53],[14.16,-10.05],[13.16,-11.91],[7.34,-8.15],[-4.26,-8.15],[-2.16,4.66],[-5.81,4.66]],n*1.12,2.16,.16),W(e,"graphite",[[5.11,4.62],[5.47,2.45],[4.41,1.47],[5.27,1.52],[6.34,2.41],[6.01,4.62]],n*.78,1.46,.071),y(e,"carbon",n*2.23,-.42,-.67,.24,3.06,1.11,.043,[-9,0,0]);e=i("D2",[0,0,25],{joint:"前筒套在 K19 前端，喇叭口朝外"}),Se(Z(e,[0,10.54,0],[90,0,0]),"white",[[9.19,9.43,9.43],[12.01,9.42,9.42],[42.14,9.31,9.31],[51.08,10.13,10.13],[54.45,10.74,10.74],[54.99,10.45,10.45]],{n:36,wall:.97}),L(e,"ceramic",0,10.54,20.41,3.69,3.26,21.45,"z"),e=i("K7",[0,0,-31],{inside:!1,joint:"后喷管套在 K6 上，开口朝后"}),Se(Z(e,[0,10.54,0],[90,0,0]),"gun",[[-63.42,11.11,11.11],[-62.98,11.54,11.54],[-58.61,11.31,11.31],[-56.16,10.28,10.28],[-54.67,8.57,8.57],[-50.77,8.35,8.35]],{n:32,wall:1.46});for(let n=0;n<14;n++){let r=Z(e,[0,10.54,-60.19],[0,0,360*n/14]);y(r,"alloy",0,5.62,0,1.07,.54,5.21,.16)}e=i("K6",[0,-4,-22],{inside:!1,joint:"卡在后喷管里面"}),L(e,"iron",0,10.54,-56.31,3.71,2.97,6.43,"z");for(let n=0;n<6;n++){let r=Z(e,[0,10.54,-60.1],[0,0,60*n]);y(r,"graphite",0,2.01,0,.65,4.19,4.29,.12)}e=i("K21",[-6,-10,-8],{inside:!0,joint:"从后侧推入 K8 弹仓"});for(let n=0;n<5;n++){let r=-49.85-n*1.1,s=5.61-n*4.22;P(e,"graphite",0,s,r+4.81,2.32,11.28,"z"),L(e,"carbon",0,s,r-.52,2.21,1.76,2.71,"z"),P(e,"alloy",0,s,r-1.57,1.56,.47,"z")}y(e,"iron",0,-2.35,-47.11,4.01,18.05,3.74,.51,[-14,0,0]),e=i("K8",[0,-17,-3],{inside:!1,joint:"卡住 K21，并挂接在 D1 后段"});for(let n of A){let r=Array.from({length:5},(a,l)=>{let c=-43.38-l*1.01,h=6.32-l*4.01;return[[-4.82,-.72],[4.82,-.72],[5.19,-.38],[5.23,.33],[4.84,.73],[-4.84,.73],[-5.23,.33],[-5.21,-.37]].map(([f,u])=>[c+f,h+u])}),s=[[-51.31,12.17],[-35.68,12.17],[-33.82,9.35],[-39.43,-12.59],[-41.68,-14.21],[-54.03,-14.21],[-55.76,-12.45]];W(e,"gun",s,n*4.21,2.12,.237,r),L(e,"steel",n*5.36,10.144,-36.894,.591,.344,.369,"x",20),P(e,"iron",n*5.457,10.144,-36.894,.341,.093,"x");let o=s.map(([a,l])=>[-45.1+(a+45.1)*.899,-1.2+(l+1.2)*.917]);o[0][1]=9.04,o[1][1]=9.04,o[2][1]=7.98,W(e,"graphite",o,n*5.32,.33,.089,r);for(let a=0;a<5;a++)y(e,"iron",n*3.32,6.32-a*4.01,-43.38-a*1.01,.67,2.21,11.09,.16);n>0&&re(e,"D","弹仓左侧下缘",[5.49,-11.82,-47.87],8.33,[0,90,0])}y(e,"gun",0,-13.5,-47.47,8.46,1.63,13.51,.26);for(let n of[-11.83,-7.61,-3.39,.83,5.05]){let r=-54.71+(n+11.83)*.191;y(e,"graphite",0,n,r,7.41,.64,1.29,.096)}ze(e,"graphite",[0,8.82,-35.13],[0,-12.71,-40.74],8.16,2.51,.3),L(e,"gun",0,10.54,-43.19,5.55,4.65,16.04,"z"),e=i("K22",[0,-11,3],{inside:!1,joint:"下沿肩托从后筒下方卡入"}),W(e,"gun",[[-35.88,6.55],[-32.24,2.16],[-24.43,2.16],[-20.84,-.47],[-20.08,.33],[-23.93,3.31],[-31.48,3.31],[-34.78,7.92]],0,7.32,.158);for(let n of A){for(let r of[-31.74,-28.66,-25.58])ze(e,"graphite",[3.12*n,2.93,r],[3.12*n,5.68,r+.58],.47,.68,.046);y(e,"gun",3.09*n,5.53,-28.56,.48,.57,8.79,.047),W(e,"gun",[[-23.94,3.02],[-22.03,3.05],[-20.11,.38],[-20.47,-.59]],n*3.18,.34,.071)}e=i("K10",[0,14,-5],{inside:!1,joint:"后筒上侧瞄具对准长轴"}),y(e,"graphite",0,16.43,-36.01,4.82,3.02,25.48,.49),W(e,"gun",[[-46.87,17.2],[-46.87,19.43],[-45.76,19.95],[-37.26,19.95],[-35.22,18.75],[-35.22,17.2]],0,6.16,.251);for(let n of A)y(e,"carbon",n*1.32,19.96,-39.83,.58,.141,4.79,.059),L(e,"gun",n*3.58,17.15,-46.06,1.212,.798,1.66,"x",24),y(e,"gun",n*3.51,17.08,-44.06,1.26,2.04,4.13,.129);y(e,"graphite",0,20.006,-44.07,6.08,.31,1.053,.091),y(e,"iron",0,17.89,-29.43,3.32,1.72,11.55,.33),y(e,"graphite",0,16.91,-23.46,3.68,2.81,4.03,.27),P(e,"carbon",0,16.89,-21.44,.96,.43,"z"),e=i("D4",[0,17,-16],{motion:[ye("sight",[0,17.15,-46.06],"x",-31)],joint:"上翻支架与瞄具后端相接"});for(let n of A){let r=[n*4.748,17.15,-46.06],s=[n*4.748,17.15,-48.62],o=[n*4.748,20.73,-52.91],a=[n*4.07,21.012,-53.25];Ue(e,"white",r,s,.72,.72,20),Ue(e,"white",s,o,.72,.72,20),Ue(e,"white",o,a,.72,.72,20);for(let l of[r,s,o,a])Pe(e,"white",...l,.72,.72,.72,20);L(e,"ceramic",n*3.01,21.012,-53.25,.756,.646,.217,"x",20)}P(e,"white",0,17.15,-46.06,.723,9.53,"x",.723,20),P(e,"white",0,21.012,-53.25,.723,8.141,"x",.723,20)}function ql(){let i=Ie("shield"),e=54.7,t=43.37,n=(m,p,x)=>[[-m,x-p],[m,x-p],[m,x+p],[-m,x+p]],r=[[-13.14,-e],[13.14,-e],[22.03,6.37],[13.32,e],[-13.32,e],[-22.03,6.37]],s=i("D22",[0,0,-8],{joint:"盾牌白色底板，前方嵌入 A17，背面有贯通长槽"}),o=n(2.41,16.08,-13.51),a=n(1.55,5.56,25.46);me(s,"white",r,-.925,.62,.12,[n(7.12,2.87,t),o,a]),me(s,"white",r,.947,.576,.1,[n(7.12,2.87,t),o,a]),me(s,"white",r,0,1.33,.097,[n(7.83,8.07,39.51),o,n(2.27,7.56,24.4)]),me(s,"white",n(8.66,4.34,t),3.3,4.83,.18,[n(7.12,2.89,t)]);for(let m of A){let p=function(x,_=.47,b=.61,g="ceramic"){for(let v=1;v<x.length;v++){let M=x[v-1],T=x[v];ze(s,g,[m*M[0],M[1],-1.235-.36*b],[m*T[0],T[1],-1.235-.36*b],_,b,.075)}};for(let x=0;x<2;x++){let _=x?54.45:-54.45,b=6.37;ze(s,"white",[m*12.91,_,-1.57],[m*21.67,b,-1.57],1.19,2.04,.21),ze(s,"ceramic",[m*10.89,_*.81,-1.29],[m*19.02,b,-1.29],.43,.64,.1)}y(s,"white",m*3.47,-13.3,-1.87,1.06,34.48,1.72,.19),y(s,"off",m*3.1,25.37,-1.56,.81,14.13,1.21,.14),y(s,"white",m*10.54,31.83,-1.68,6.53,5.52,2.55,.27),y(s,"white",m*9.48,42.58,-1.47,.87,18.22,1.37,.21);for(let x=0;x<18;x++)y(s,"off",m*3.08,-28.44+x*1.72,-2.08,1.58,.47,.87,.08);p([[5.71,54.08],[4.23,49.84],[4.23,47.34]]),p([[13.65,49.81],[10.93,49.81],[9.89,48.72],[9.89,39.45],[11.14,38.12],[14.42,38.12]]),p([[4.81,36.05],[12.56,36.05],[14.61,36.91]],.55,.84),p([[5.19,26.17],[14.84,26.17],[16.37,27.32]],.52,.78),p([[16.84,24.3],[9.78,24.3],[8.71,23.16],[8.71,13.73],[9.93,12.5],[18.74,12.5]]),p([[8.64,10.18],[19.47,10.18]],.71,.84,"white"),p([[3.28,19.58],[3.28,4.63],[4.86,3.16]],.59,.81,"white"),p([[4.59,.68],[19.38,.68]],.62,.82,"white"),p([[18.55,-1.61],[9.52,-1.61],[8.37,-2.72],[8.37,-14.3],[9.52,-15.46],[16.93,-15.46]]),p([[8.34,-18.2],[16.42,-18.2]],.54,.81,"white"),p([[15.94,-21.39],[9.64,-21.39],[8.84,-22.26],[8.84,-42.46],[9.82,-43.49],[12.54,-43.49]]),p([[4.69,-31.35],[4.69,-42.68],[3.52,-43.61],[3.52,-49.35]]),p([[11.82,-50.02],[4.47,-50.02],[3.34,-53.51]]);for(let x of[-46.81,5.29]){let _=(x>0?9.57:6.8)*m;L(s,"ceramic",_,x,-1.52,x>0?2.38:1.3,x>0?2.03:1.01,.64,"z",24),P(s,"white",_,x,-1.51,x>0?2.03:1.01,.38,"z")}for(let x of[-39,-34,-29,-11.71,-6.1,17.69,43.56]){let _=x<-15||x>30?11.03:14.11;y(s,"white",m*_,x,-1.77,.89,1.22,1.41,.124)}for(let x of A){m>0&&y(s,"white",0,x*53.86,-1.64,25.31,1.59,2.04,.19);let _=Z(s,[m*6.21,51.76*x,1.231]);me(_,"whiteEdge",n(.405,1.825,0),.026,.08,.02,[n(.26,1.59,0)]);for(let b of A)y(_,"ceramic",0,.86*b,.1,.45,1.22,.28,.084)}re(s,m>0?"ひ":"ふ",m>0?"从盾背看左挂钩下方":"从盾背看右挂钩下方",[m*6.27,28.09,-1.235],2.43,[0,180,0])}for(let m of A)y(s,"ceramic",0,m*49.83,-1.49,23.46,.56,.76,.11);me(s,"white",n(8.22,3.83,43.37),-1.56,.79,.18,[n(7.18,2.91,43.37)]),me(s,"ceramic",n(2.49,6.52,25.46),-1.43,.45,.083,[n(1.86,5.94,25.46)]),y(s,"white",0,3.53,-1.93,7.82,1.14,2.08,.18),y(s,"ceramic",0,-32.05,-1.48,8.19,.87,1.23,.11),re(s,"ち","盾背观察窗下方",[0,37.82,-1.235],4.36,[0,180,0]),re(s,"て","从盾背看滑轨右侧，仅一处",[-5.94,6.09,-1.235],2.24,[0,180,0]),s=i("D21",[0,-8,-16],{motion:[Wt("visor",[0,7.41,0])],joint:"沿 D22 背面的导向槽推上，遮住观察窗"}),y(s,"white",0,t-7.4,-.02,15.02,6.67,1.04,.11),y(s,"white",0,28.09,-.02,3.16,13.28,.91,.104),y(s,"off",0,21.98,-.84,2.47,2.49,2.06,.15),y(s,"white",0,21.98,-1.94,2.37,1.92,.71,.14),y(s,"whiteEdge",0,21.98,-2.31,2.16,.23,.12,.046);for(let m of A)y(s,"whiteEdge",0,t-7.4,m*.559,10.24,.33,.09,.035);s=i("A17",[0,0,9],{joint:"红色正面沿白色外框定位，中央纵脊插 A21"}),me(s,"red",[[-9.63,-49.01],[9.63,-49.01],[11.05,6.37],[9.91,49.04],[-9.91,49.04],[-11.05,6.37]],2.76,3.02,.15,[n(8.72,4.41,t),n(.54,3.41,-11.94),n(.54,3.41,-35.91)]);for(let m of A){it(s,"red",[[-49.13,9.54,11.27],[-30.92,10.02,13.91],[6.4,10.96,19.71],[31.37,10.28,15.19],[49.17,9.86,12.07]].map(([x,_,b])=>{let g=[[_,1.27],[b-.15,1.28],[b,1.99],[_+.38,4.29],[_,4.29]].map(([v,M])=>[v*m,x,M]);return m===1?g:g.reverse()}),4);let p=Z(s,[m*12.9,31.68,3.12],[0,m*22,0]);P(p,"red",0,0,0,2.83,2.62,"z",2.52,26),L(p,"crimson",0,0,1.17,2.19,1.71,.71,"z")}s=i("A21",[0,-5,18],{joint:"四尖徽章插入 A17 正面两个槽位"});let c=[[0,5.1],[2.24,-14.92],[12.84,-16.76],[2.31,-19.03],[0,-48.08],[-2.27,-19.03],[-12.83,-16.76],[-2.22,-14.92]],h=c.map(([m,p])=>[m,p,4.81]),f=c.map(([m,p])=>[m,p,4.14]),u=[];for(let m=0;m<8;m++){let p=(m+1)%8;u.push([p,m,16],[m,p,p+8,m+8],[8+m,8+p,17])}rn(s,"gold",[...h,...f,[0,-16.8,6.91],[0,-16.8,4.14]],u);for(let m of[-11.94,-35.91])y(s,"yellow",0,m,3,.88,5.14,3.01,.087);for(let m of A){s=i(m>0?"I26":"I27",[m*12,7,-12],{side:m>0?"左":"右",joint:"从背面穿过盾面上方的圆孔",motion:[ye("hooks",[m*12.9,31.68,0],"z",m*65)]}),P(s,"graphite",m*12.9,31.68,.51,1.55,7.29,"z");let p=Z(s,[m*12.9,31.68,4.47],[0,m*22,0]);P(p,"carbon",0,0,0,1.73,.36,"z",1.76,24),y(p,"slot",0,0,.19,3.1,.41,.08,.028,[0,0,51*m]),y(s,"iron",m*10.89,31.68,-3.68,6.13,3.35,3.24,.43),P(s,"gun",m*7.42,31.68,-3.54,1.21,4.51,"x"),y(s,"graphite",m*5.44,31.68,-4.76,1.48,3.27,3.61,.21)}let d=Wt("rail",[0,-16.39,0]);s=i("I30",[0,-4,-19],{inside:!1,motion:[d],joint:"沿 D22 长槽上下滑动，连接握把和腕架"}),y(s,"graphite",0,-6.96,-4.72,9.36,20.69,4.65,.42),y(s,"carbon",0,-8.89,-2.28,4.67,15.23,2.37,.28);for(let m of A)y(s,"iron",m*4.62,-9.62,-5.14,1.37,15.78,3.78,.21),L(s,"alloy",m*5.79,-14.14,-6.69,1.85,.97,2.94,"x");y(s,"black",0,-12.28,-6.92,6.23,6.29,.69,.32),L(s,"iron",0,0,-6.11,4.98,2.1,2.14,"z"),s=i("I29",[0,-12,-26],{inside:!1,motion:[ye("shieldGrip",[0,-14.22,-6.94],"x",-71),d],joint:"沿 I30 下方的横轴转动"});for(let m of A)W(s,"graphite",[[-6.77,-12.82],[-11.41,-12.93],[-23.56,-17.62],[-23.67,-20.52],[-20.72,-21.31],[-10.82,-16.29],[-5.49,-15.11]],m*7.01,2.11,.26),P(s,"alloy",m*6.19,-14.22,-6.94,1.19,4.3,"x"),P(s,"iron",m*6.08,-19.19,-22.24,1.81,2.88,"x");P(s,"gun",0,-19.19,-22.24,1.76,13.05,"x"),s=i("I31",[0,3,-25],{inside:!1,motion:[d],joint:"嵌在 I30 上的圆形转座"}),Gn(s,"graphite",0,0,-8.74,4.73,3.86,[0,0,-1],"gun",!0),y(s,"gun",0,3.89,-9.71,5.44,5.09,3.65,.4),s=i("I28",[0,9,-31],{inside:!1,motion:[ye("brace",[0,3.82,-10.23],"x",-78),d],joint:"翻起后接前臂 E2 方槽或背包中央插口"}),W(s,"graphite",[[-9.63,5.13],[-15.8,5.39],[-16.61,2.51],[-16.61,-1.66],[-14.37,-2.36],[-13.47,1.91],[-10.31,2.16]],0,4.25,.29),P(s,"alloy",0,3.82,-10.23,1.43,6.89,"x"),y(s,"iron",0,.03,-17.26,3.09,2.91,3.97,.23),y(s,"carbon",0,.03,-18.96,2.76,2.48,1.44,.14)}function ur(i,e,t){for(let n of e){let r=Pt(((t[n.key]??0)-n.from)/(n.to-n.from));(r||n.base)&&i.premultiply(yl(n.pivot,n.axis,(n.base||0)+n.angle*r,n.shift.map(s=>s*r)))}return i}var sn=i=>i===1?"left":"right",Ts=i=>qe(i*26.19,151.31,1.13,0,0,i*7.89),$n=(i,e=2)=>{let t=sn(i),n=ye(t+"Arm",[0,0,0],"z",i*47),r=ye(t+"Elbow",[0,-22.68,0],"x",-61),o=[{...ye(t+"Elbow",[0,-25.34,0],"x",-57),base:-11.2},r,n].slice(2-e);return e===2&&o.unshift(ye(t+"Twist",[0,0,0],"y",-127*i)),o},Hd=i=>[-i*1.21,-56.5,.13],ra=(i,e)=>Ts(i).multiply(ur(qe(...Hd(i)),$n(i),e)),Yl=(i,e)=>Ts(i).multiply(ur(qe(0,-37.34,-6.76),$n(i),e)),sa=i=>qe(18.37*i,70.24,-1.57,3,i*6,i*9.5,"ZXY"),As=(i,e=2)=>{let t=sn(i),n=ye(t+"Knee",[0,2.3,0],"x",39);return[ye(t+"Knee",[0,-2.41,0],"x",54),n].slice(2-e)};var Zl=i=>qe(27.28*i,0,-4.42,0,8.2*i,0);function jl(i,e){let t=sa(i);return t.clone().multiply(ur(qe(0,0,0),As(i),e)).multiply(t.invert())}function qn(i,e,t){let n=Z(i,[0,0,0],[90,0,0]);it(n,e,t.map(([r,s,o,a,l,c=.24])=>{let h=a*.5,f=l*.5;return[[-f+c,r,-o],[f-c,r,-o],[f,r,-o+c],[h,r,-s-c],[h-c,r,-s],[-h+c,r,-s],[-h,r,-s-c],[-f,r,-o+c]]}),29)}function Jl(){for(let i of A)Vd(i)}function Vd(i){let e=sn(i),t=Zl(i),n=Ie(e+"-foot",t),r=ye(e+"Toe",[0,3.31,20.86],"x",-24),s=ye(e+"Heel",[0,5.11,1.08],"x",25),o=ye(e+"Cuff",[0,16.56,0],"x",-15),a=Ie(e+"-foot",t,[s]),l=Ie(e+"-foot",t,[r]),c=Ie(e+"-foot",t,[o]),h=n("J18",[0,3,5],{joint:"脚掌主框锁住足底双环和后跟铰链"});st(h,"graphite",[[-5.84,-5.76],[5.84,-5.76],[6.36,3.81],[8.53,6.36],[8.76,17.42],[6.16,21.13],[-6.16,21.13],[-8.76,17.42],[-8.53,6.36],[-6.36,3.81]],4.48,3.33,.37),y(h,"iron",0,6.58,4.71,12.42,3.29,12.56,.52),L(h,"carbon",0,8.64,0,5.76,3.53,5.46);for(let d of A)y(h,"alloy",d*4.82,7.74,11.38,3.55,3.31,7.56,.62);h=a("J24",[0,1,-10],{joint:"横轴穿入 J18，带动后跟上下屈曲"}),L(h,"graphite",0,5.11,1.08,2.27,1.53,16.46,"x");for(let d of A)y(h,"iron",d*6.16,5.4,-2.89,3.22,4.59,7.69,.65),P(h,"steel",d*6.99,5.08,-5.76,1.07,4.19);y(h,"graphite",0,4.75,-6.51,12.62,2.92,3.05,.26),h=n("PC5",[0,9,1],{joint:"脚掌球形软套，连接 J8"}),L(h,"rubber",0,8.28,0,3.87,2.64,5.38),P(h,"rubber",0,5.76,0,3.76,.9),h=n("J19",[0,-10,3],{joint:"沿 J18 底面装入，双圆环向下"}),y(h,"carbon",0,2.21,5.54,10.06,2.73,21.09,.51);for(let d of[.47,10.63]){L(h,"graphite",0,1.16,d,4.59,3.76,1.76,"y",32),L(h,"steel",0,.59,d,4.26,3.94,.37,"y",32),P(h,"rubber",0,.86,d,3.79,.63,"y",3.79,32),L(h,"iron",0,.71,d,3.31,2.92,.76),L(h,"alloy",0,.69,d,2.11,1.77,.52),P(h,"carbon",0,.49,d,1.73,.42);for(let m=0;m<6;m++){let p=Z(h,[0,.88,d],[0,m*60,0]);y(p,"graphite",0,0,2.78,.72,.46,1.76,.09)}}h=a("A16",[0,-9,-10],{joint:"后跟红色底板套入 J24 外侧"}),qn(h,"red",[[-9.48,0,3.87,13.67,12.82],[-8.82,0,4.08,15.14,13.99],[-5.82,0,4.24,19.58,18.22],[-4.91,0,4.31,19.84,18.53]]);for(let d of A){let m=Z(h,[7.48*d,0,0]);qn(m,"red",[[-5.12,0,4.3,4.92,3.74],[.53,0,4.72,5.46,4.52],[.99,0,4.59,5.36,4.37]]),y(h,"vermilion",d*7.21,.21,-4.88,3.47,.47,6.21,.17),P(h,"maroon",d*7.16,.03,-6.33,.76,.29),P(h,"carbon",d*7.16,.044,-6.33,.41,.21),P(h,"maroon",d*7.64,.03,-.58,1.42,.19),P(h,"graphite",d*7.64,.053,-.58,1.19,.17),y(h,"crimson",4.03*d,.04,-7.33,.91,.18,2.57,.13)}re(h,"う","红色后跟正后方",[0,1.96,-9.48],2.47,[0,180,0]),re(h,i>0?"け":"さ","红色后跟外侧",[i*9.99,1.79,-1.91],3.81,[-6,i*90,0,"YXZ"]),h=a("F3",[0,7,-12],{joint:"从上方罩住后跟两侧"}),qn(h,"white",[[-9.07,3.94,7.86,13.21,12.49],[-6.08,4.11,8.81,18.47,16.47],[-4.42,4.21,9.06,18.46,15.74],[.89,4.66,9.21,18.72,16.47]]);for(let d of A)y(h,"white",7.3*d,8.19,-2.21,1.41,2.04,6.14,.29);for(let d of A){h=n(d<0?"J21":"J20",[d*12,1,10],{joint:"前掌连杆固定在 J18 两侧"}),W(h,"graphite",[[1.37,4.64],[4.12,8.42],[17.53,7.37],[21.31,4.42],[20.47,2.13],[3.66,1.77]],d*6.84,3.14,.3),L(h,"steel",d*7.28,3.31,20.86,1.82,.93,2.36,"x");for(let m=0;m<3;m++)y(h,"iron",8.23*d,5.31,6.52+m*3.84,1.92,3.81,1.37,.22);h=a(d<0?"J23":"J22",[d*13,2,-6],{joint:"后掌连杆绕后跟铰链旋转"}),y(h,"graphite",d*6.11,5.31,-2.47,2.91,2.77,6.63,.36),L(h,"alloy",d*7.68,5.11,1.08,1.41,.69,1.73,"x"),P(h,"steel",d*6.98,6.45,-5.38,1.24,1.63)}h=l("J25",[0,2,17],{joint:"脚尖轴压入前掌连杆"}),P(h,"iron",0,3.31,20.86,1.19,17.4,"x"),y(h,"graphite",0,3.91,23.28,12.61,3.24,4.55,.53);for(let d of A)y(h,"alloy",d*4.37,3.91,24.96,2.26,2.44,3.27,.37);h=l("A14",[0,-6,17],{joint:"单独的红色脚尖，随 J25 抬起"}),qn(h,"red",[[21.03,0,6.59,22.3,18.99],[26.91,0,6.72,22.36,17.13],[30.44,.12,2.38,16.83,15.17],[31.3,.41,.94,15.11,14.81,.14]]);for(let d of A)y(h,"vermilion",4.86*d,.14,25.52,3.93,.34,6.98,.16),y(h,"crimson",4.86*d,.032,24.13,2.99,.14,.36,.046);re(h,"つ","红色脚尖外侧",[i*10.76,1.81,23.96],4.33,[-19,89*i,1.5*i,"YXZ"]),h=n("A15",[0,-11,9],{joint:"前掌红色底板，保留脚底内构开口"});for(let d of A){let m=Z(h,[7.81*d,0,0]);qn(m,"red",[[1.24,0,4.75,5.18,4.17],[3.31,0,4.93,5.79,4.56],[15.98,0,6.14,6.49,4.85]]),y(h,"vermilion",d*7.64,.09,11.68,4.42,.28,7.71,.11),P(h,"maroon",d*7.29,.022,13.54,.91,.28),P(h,"carbon",d*7.29,.04,13.54,.47,.2),P(h,"maroon",d*7.82,.023,4.26,1.59,.21),P(h,"graphite",d*7.82,.061,4.26,1.29,.19)}qn(h,"red",[[15.74,0,6.13,22.12,20.63],[20.86,0,6.56,22.33,19.12]]),y(h,"crimson",0,.01,18.94,3.41,.17,1.56,.08),re(h,i>0?"け":"さ","前掌外侧",[i*10.93,1.89,17.98],3.86,[-12,i*90,0,"YXZ"]),i<0&&(re(h,"ぬ","右前掌内侧靠脚尖",[10.81,2.19,12.26],1.92,[-8,91,0,"YXZ"]),re(h,"な","右前掌内侧靠脚跟",[10.61,2.19,8.97],1.93,[-8,91,0,"YXZ"])),h=n("F1",[0,9,12],{joint:"覆盖前掌，后缘留出踝部结构"}),qn(h,"white",[[1.22,4.71,9.19,18.87,16.29],[5.25,4.97,12.16,19.28,16.12],[9.43,5.38,12.71,19.84,15.61],[14.19,5.82,11.32,20.29,15.12],[20.66,6.43,10.07,19.18,14.57],[25.71,6.59,7.49,17.48,15.87,.16],[26.9,6.66,6.99,17.07,16.15,.06]]),y(h,"carbon",0,12.37,8.79,5.82,.98,7.42,.14);for(let d of A){h=n("J2",[d*9,6,9],{joint:"从脚背上方插入，外套 J1"});for(let m of A)Ue(h,"nickel",[d*3.58+m*.91,10.22,7.42],[d*3.51+m*.91,18.77,4.12],.71);Pe(h,"steel",d*3.58,10.45,7.31,1.4),h=n("J1",[d*12,13,5],{joint:"缸体连接 J6 与 J2"});for(let m of A)Ue(h,"alloy",[d*3.53+m*1.09,15.02,5.51],[d*3.52+m*1.09,20.11,3.89],1.04);y(h,"graphite",d*3.52,19.89,3.86,4.59,1.97,2.89,.27)}h=n("J8",[0,8,-2],{joint:"下端球头连接 PC5，上端接入 J6"}),Pe(h,"iron",0,8.88,0,2.82),P(h,"steel",0,12.41,0,2.24,5.93),L(h,"graphite",0,15.89,0,3.75,2.25,7.46,"x"),h=n("J6",[0,15,-1],{joint:"脚踝轴座，与小腿 J10 对接"}),y(h,"graphite",0,17.36,0,10.33,8.12,8.38,.97),y(h,"iron",0,20.27,0,11.44,4.76,10.39,.85),L(h,"alloy",0,22.13,0,4.13,2.11,2.88);for(let d=0;d<3;d++)y(h,"carbon",0,18.25+d*1.52,-4.4,6.37,1.05,1.68,.13);h=n("J7",[i*13,6,0],{joint:"贯穿轴座，固定踝部两侧"}),P(h,"iron",0,16.56,0,2.23,17.98,"x");for(let d of A)L(h,"graphite",d*6.63,16.56,0,4.14,2.26,2.56,"x"),L(h,"steel",d*7.78,16.56,0,3.55,2.61,1.24,"x");h=c("J17",[0,4,15],{joint:"踝部护圈内侧的转动托架"});for(let d of A)L(h,"graphite",d*8.36,16.56,0,4.49,2.37,1.51,"x"),ze(h,"iron",[d*8.36,16.11,0],[d*8.42,14.14,10.54],1.48,3.58,.17);y(h,"graphite",0,14.25,10.76,17.66,3.29,1.73,.33),h=c("E3",[0,8,22],{joint:"踝部前护圈以两侧圆盖为轴抬起"});let f=[[[-9.81,12.63,1.81],[9.81,12.63,1.81],[10.61,10.86,11.67],[7.46,10.13,15.26],[-7.46,10.13,15.26],[-10.61,10.86,11.67]],[[-9.89,12.94,1.7],[9.89,12.94,1.7],[10.66,11.09,11.84],[7.58,10.37,15.4],[-7.58,10.37,15.4],[-10.66,11.09,11.84]],[[-9.51,19.97,2.27],[9.51,19.97,2.27],[9.31,17.88,10.07],[6.67,17.45,13.12],[-6.67,17.45,13.12],[-9.31,17.88,10.07]],[[-9.29,20.15,2.37],[9.29,20.15,2.37],[9.14,18.03,10.05],[6.67,17.61,12.93],[-6.67,17.61,12.93],[-9.14,18.03,10.05]]],u=Z(h,[0,1.17,.51]);re(u,"お","踝甲前缘",[i*1.54,11.6,15.09],2.41,[-17,0,0]),it(u,"white",f.map(d=>d.slice(1).concat(d.slice(0,1)).concat(d.slice(1).concat(d.slice(0,1)).reverse().map(([m,p,x])=>[m-Math.sign(m)*1.32,p,x>4?x-1.49:x]))),33);for(let d of A){h=c(d>0?"E10":"E11",[d*18,0,0],{joint:"凹槽朝外，装在踝部横轴端面"}),P(h,"white",d*10.11,16.56,0,4.67,3.99,[d,0,0],4.29,36),L(h,"white",d*12.298,16.56,0,4.35,3.56,.727,"x",36),P(h,"alloy",d*12.109,16.56,0,3.57,.088,"x",3.57,36);let m=P(h,"white",d*12.311,16.56,0,3.412,.471,[d,0,0],3.336,36);Ve(m,[d*12.546,16.56,0],[0,d*90,d*51],6.49,.892,.33,{floor:"off",wall:"seam",reach:.177,radius:.109})}h=n("F2",[0,6,-19],{joint:"从踝部后面扣入，顶端凹槽向上"}),re(h,i>0?"あ":"い","后踝护甲下缘",[i*2.88,13.46,-7.69],2.58,[0,180,0]),me(h,"white",[[-6.94,9.66],[6.94,9.66],[6.99,15.41],[5.68,20.35],[4,20.35],[4,15.73],[-4,15.73],[-4,20.35],[-5.68,20.35],[-6.99,15.41]],-6.23,2.91,.27);for(let d of A)W(h,"white",[[-6.69,9.65],[.21,10.63],[2.05,14.66],[1.71,19.88],[-5.37,20.33]],d*6.16,1.78,.36)}function Kl(){for(let i of A)Gd(i)}function Gd(i){let e=i<0,t=sn(i)+"-leg",n=sa(i),r=Ie(t,n),s=Ie(t,n,As(i,1)),o=Ie(t,n,As(i,2)),a=r("J3",[-i*12,7,0],{joint:"横向髋销插入腰部 PC2"});P(a,"graphite",-.52*i,35.43,.05,4.84,7.3,"x"),P(a,"carbon",-6.55*i,35.43,.05,1.97,6.98,"x"),Pe(a,"graphite",-9.67*i,35.43,.05,1.92),L(a,"steel",-i*5.12,35.43,.05,3.72,2.03,2.54,"x"),a=r("J4",[0,15,0],{joint:"大腿顶部转轴与 J3 接合"}),L(a,"graphite",0,35.44,.05,6.71,4.85,7.14,"x",32),Gn(a,"iron",i*3.91,35.44,.05,5.17,1.54,[i,0,0],"alloy",!0),P(a,"iron",0,28.66,0,2.91,7.03),L(a,"steel",0,29.78,0,3.84,2.43,1.32),a=r("F4",[i*11,11,0],{joint:"包在髋轴外侧"});let l=Z(a,[i*1.02,35.44,.05],[0,0,-i*90]);Se(l,"white",[[-4.71,12.52,12.52],[-3.54,13.58,13.58],[-1.1,14.41,14.41],[1.87,13.79,13.79],[3.93,11.67,11.67],[5.27,9.27,9.27],[6.06,6.55,6.55],[6.57,2.51,2.51]],{n:26,wall:1.16}),a=r("J5",[0,10,-2],{joint:"下端夹入膝框，上端收纳 J4"}),y(a,"graphite",0,20.78,0,10.85,18.9,10.71,1.17),L(a,"iron",0,29.18,0,5.99,3.12,3.61),L(a,"alloy",0,30.47,0,4.23,3.21,1.54),W(a,"iron",[[-4.37,16.59],[-5.1,9.54],[-2.11,.05],[2.61,-.22],[6.04,10.34],[5.71,15.36]],0,8.47,.33),L(a,"graphite",0,2.3,0,3.97,1.61,11.66,"x");for(let x of A){y(a,"iron",x*3.79,21.52,4.88,2.66,14.69,2.18,.47),y(a,"steel",x*2.04,21.56,5.13,1.12,9.41,1.12,.19);for(let _=0;_<4;_++)y(a,"alloy",x*5.32,24.67-_*3.04,0,1.42,2.37,5.86,.26);y(a,"carbon",x*2.82,10.16,-4.74,2.52,11.84,3.26,.43),y(a,"alloy",x*1.96,8.41,-6.05,.68,6.55,1.28,.17)}a=r("J9",[0,1,8],{joint:"沿大腿主框内侧安放活塞"}),L(a,"iron",0,18.82,5.42,2.13,1.15,6.41,"x");for(let x of A)P(a,"alloy",x*1.71,13.76,5.46,1.23,8.38),P(a,"nickel",x*1.71,8.38,5.46,.81,4.33);L(a,"steel",0,6.04,5.46,1.48,.77,5.96,"x"),a=r("G5",[0,6,-12],{inside:!0,joint:"大腿背面搭接，膝后留出屈曲空间"}),rt(a,"graphite",[[7.17,12.47,13.3,-.24,0,3],[14.52,13.23,14.71,-.17,0,3.4],[26.91,13.81,14.73,0,0,3.86]],198,342,1.3,15);for(let x=0;x<4;x++)y(a,"iron",0,10.58+x*4.16,-7.32,8.01,3.39,1.05,.31);for(let x of A){let _=x===i;a=s(e?_?"J15":"J16":_?"J13":"J14",[x*12,2,1],{joint:"左右框夹住双膝轴，外侧孔扣 E4"}),W(a,"graphite",[[-7.37,1.24],[-6.15,5.11],[-2.37,7.31],[3.61,5.87],[6.39,3.04],[6.39,-3.27],[3.83,-6.17],[-3.4,-6.93],[-6.77,-3.12]],x*3.38,5.95,.41);for(let g of[2.3,-2.41])L(a,"iron",x*6.94,g,0,3.32,1.49,1.28,"x",20),P(a,"steel",x*7.48,g,0,1.56,.68,"x",1.56,16);Gn(a,"alloy",x*7.61,0,0,4.83,1.24,[x,0,0],"carbon",!0);for(let g of A)L(a,"steel",x*6.08,1.47*g,5.38*g,1.33,.66,.89,"x",16),y(a,"iron",x*2.71,1.94*g,-7.36,4.41,4.89,2.11,.21),y(a,"carbon",x*2.51,1.9*g,-8.37,4.33,3.41,.47,.12);a=s("E4",[x*20,0,0],{joint:"圆盖凹面向外，方向参见膝框图"}),P(a,"off",x*7.1,0,0,1.96,3.95,"x"),P(a,"white",x*8.59,0,0,4.54,3.57,[x,0,0],4.27,36),L(a,"white",x*10.548,0,0,4.29,3.51,.74,"x",36),P(a,"seam",x*10.383,0,0,3.52,.078,"x",3.52,36);let b=P(a,"white",x*10.57,0,0,3.384,.453,[x,0,0],3.29,40);Ve(b,[x*10.797,0,0],[0,x*90,x*46],6.36,.925,.3,{wall:"seam",floor:"off",reach:.19,radius:.094}),L(a,"off",x*7.14,0,0,3.43,2.71,1.53,"x")}a=s("E9",[0,6,12],{joint:"从膝框前侧装入，承托 E12"}),W(a,"white",[[5.35,4.19],[8.74,4.54],[11.78,2.46],[11.78,-4.38],[8.87,-7.13],[5.54,-5.4]],0,6.31,.48),L(a,"off",0,2.44,7.61,1.45,.76,11.31,"x"),a=o("J10",[0,-10,0],{joint:"上端接下膝轴，底端连接脚踝"}),W(a,"graphite",[[-3.15,-1.55],[2.91,-1.55],[5.23,-11.56],[4.29,-24.56],[3.96,-39.51],[5.45,-43.12],[4.21,-49.54],[-4.23,-49.54],[-5.47,-43.13],[-3.98,-38.64],[-3.99,-23.49],[-5.61,-11.31]],0,7.55,.52),L(a,"alloy",0,-2.41,0,3.04,1.59,11.57,"x"),y(a,"iron",0,-12.1,0,10.23,10.46,8.53,.75);for(let x=0;x<3;x++)y(a,"alloy",0,-36.51-x*3.18,0,10.06,2.38,9.91,.39);L(a,"graphite",0,-49.33,0,4.13,2.47,9.58,"x"),P(a,"graphite",0,-49.29,0,2.47,5.23);for(let x of A)y(a,"iron",x*4.19,-30.52,-.41,1.71,14.38,7.31,.25),y(a,"steel",x*4.96,-31.24,1.31,.87,8.31,1.97,.17),P(a,"alloy",x*3.53,-45.14,3.42,1.31,5.28);a=o("J11",[-i*7,4,1],{joint:"小腿主梁上方的连片"});for(let x of A)ze(a,"alloy",[x*4.54,-3.76,-2.53],[x*4.24,-14.53,-4.92],1.48,2.56,.23);L(a,"iron",0,-4.21,-2.72,1.33,.74,10.57,"x"),a=o("J12",[0,-3,-11],{joint:"小腿内侧活塞轴嵌入 J11"});for(let x of A)Ue(a,"nickel",[x*1.4,-7.71,-5.66],[x*1.4,-20.04,-4.72],.79,.84),Ue(a,"steel",[x*1.4,-15.27,-5.12],[x*1.4,-23.71,-4.39],1.23,1.23);L(a,"iron",0,-7.71,-5.65,1.33,.68,5.32,"x"),a=o("G7",[0,-9,-15],{inside:!0,joint:"从后面包覆 J10"}),y(a,"iron",0,-31.93,-4.86,5.95,14.11,2.5,.58);for(let x=0;x<4;x++)y(a,"graphite",0,-26.91-x*3.4,-5.97,6.31,2.73,1.27,.27);a=o("G8",[0,-7,12],{inside:!0,joint:"嵌在胫骨正面，扣住 F12 上缘"}),W(a,"graphite",[[4.51,-13.6],[6.81,-13.35],[7.82,-21.21],[5.82,-32.98],[5.42,-43.91],[3.74,-42.3]],0,6.26,.28);for(let x of A){let _=W(a,"carbon",[[6.13,-15.42],[10.76,-16.34],[9.21,-24.32],[7.33,-23.1]],x*4.74,1.34,.04),b=_.geometry.attributes.position;for(let g=0;g<b.count;g++)b.setZ(g,b.getZ(g)-x*Math.max(0,-b.getY(g)-16)*.34);_.geometry.computeVertexNormals()}for(let x=0;x<3;x++)y(a,"iron",0,-19.58-x*2.48,6.73,5.13,2.11,1.55,.22);for(let x of A){a=o(x>0?"G2":"G1",[x*11,-1,-6],{inside:!0,joint:"左右腿肚内壳固定在主梁两侧"});let _=x>0?-87:118,b=x>0?62:267,g=[[-30.65,11.61,11.32,-.98],[-26.18,14.42,14.54,-1.28],[-18.76,17.62,17.31,-1.79],[-13.77,18.55,18.42,-1.65],[-10.42,17.94,17.18,-1.44],[-6.85,14.81,12.6,-1.22]];rt(a,"graphite",g,_,b,1.33,16);for(let v=1;v<5;v++){let[M,T,S,E]=g[v];rt(a,"iron",[[M-.66,T+.35,S+.35,E],[M+.66,T+.35,S+.35,E]],_,b,.74,13)}y(a,"steel",x*6.21,-14.71,4.16,1.46,9.27,2.41,.43)}let c=[[1.11,15.97,16.63,.27,0,3.1],[4.51,16.24,16.92,.28,0,3.16],[6.84,16.39,17.12,.3,0,3.27],[12.77,16.84,17.36,.32,0,3.2],[21.31,17.39,18.23,.18,0,2.92],[30.52,16.54,17.79,.18,0,2.72],[31.08,16.13,17.44,.16,0,2.68]];for(let x of A){let _=x>0;a=r(e?_?"F5":"F6":_?"F7":"F8",[0,6,17*x],{joint:"前后两片沿大腿外侧的纵缝闭合"});let b=_?.014:180.014;rt(a,"white",c,b,b+179.972,1.21,32,51,(g,v,M,T)=>{let S=_?6.47:7.87,E=Math.max(0,1-Math.abs(g)*1.52),C=Math.min(1,E*6.7),D=Math.max(0,1-Math.abs(v)*1.36);return T===0?S*C+3.82*D:T===1?3.71*C+1.89*D:T===2?1.89*C:0}),_?(re(a,"え","大腿前甲膝盖上方",[0,9.4,8.9],2.38),re(a,e?"そ":"せ","大腿外侧",[i*8.2,7.41,2.63],3.57,[0,87*i,0])):re(a,"し","大腿背面",[0,23.51,-8.92],3.36,[0,180,0])}a=o("F9",[0,-12,-17],{joint:"小腿下部后甲，上缘嵌进腿肚凹位"});let h=[[-50.36,17.32,18.14,.15,0,3.81],[-49.98,17.64,18.55,.17,0,3.91],[-44.64,16.56,17.7,0,0,3.72],[-38.33,14.51,15.5,-.24,0,3.31],[-32.76,14.63,15.88,-.38,0,2.83],[-29.64,15.29,16.85,-.47,0,2.5],[-24.73,16.38,17.99,-1.11,0,2.43]],f=rt(a,"white",h,180.0018,359.9982,1.14,22,53,(x,_,b,g)=>g<2?-.47*Math.abs(_)+.5*(1-Math.abs(x)):g===6?-.79-3.43*Math.abs(x)**2.7:0);Ve(f,[0,-48.35,-9.021],[-4,180,0],.47,2.81,.22,{wall:"seam",floor:"off",radius:.09}),re(a,"に","小腿背面近踝口",[-i*2.29,-48.3,-9.18],1.72,[-2.75,180+i,0,"YXZ"]),a=o("F12",[0,-13,19],{joint:"上端的两枚尖角贴合 E12 下缘"});let u=[...h.slice(0,6),[-23.17,16.17,17.07,-.14,0,2.81],[-16.54,16.61,17.72,-.03,0,2.86]],d=rt(a,"white",u,.0018,179.9982,1.16,26,46,(x,_,b,g)=>g<2?-1.19*_+.45*Math.abs(x):g<=4?0:-1*Math.min(1,Math.max(0,1-Math.abs(x)*1.32))**.72*(g===7?9.62:g===6?3.97:0));Ve(d,[0,-45.39,8.94],[6,0,0],.64,2.49,.21,{wall:"whiteEdge",floor:"off",radius:.14});for(let x of A)Ve(d,[x*7.43,-39.44,1.88],[0,x*87,0],1.52,.53,.248,{wall:"seam",floor:"whiteEdge",radius:.076});re(a,"き","膝甲尖端下方",[0,-27.46,8.39],3.03,[10,0,0]),re(a,e?"そ":"せ","胫甲下缘外侧",[i*8.51,-48.8,4.28],3.69,[0,i*81,12*i]);for(let x of A){a=o(x>0?"E5":"E6",[x*19,-3,-4],{joint:"沿腿肚后侧中缝夹合，前缘接膝甲"});let _=x>0?-89.879:117.9,b=x>0?62.1:269.879,v=rt(a,"white",[[-32.14,14.93,15.93,-1.31,0,2.16],[-29.58,15.88,17.04,-1.36,0,2.26],[-25.21,18.46,19.42,-1.87,0,2.33],[-19.63,21.05,21.4,-2.06,0,2.34],[-13.45,22.06,21.96,-2.03,0,2.34],[-10.91,21.52,21.47,-1.85,0,2.36],[-8.27,20.31,19.81,-1.55,0,2.41],[-6.09,18.32,17.78,-1.23,0,2.43],[-4.76,16.72,16.72,-1.03,0,2.53]],_,b,1.03,25,53,(M,T,S,E)=>{let C=Math.min(1,Math.max(0,1-Math.abs(M)*1.04)*1.78),D=T<0?C:Math.max(0,T);if(E<3)return(E===0?5.89:E===1?4.28:1.31)*D;let F=T<0?Math.min(1,Math.max(0,.61-Math.abs(M))*5.7):0;return E>5?-(E-5)/3*3.22*F:0});x===i&&re(a,e?"い":"あ","外侧小腿肚上缘",[i*6.73,-8.98,-9.86],2.84,[-25,180-i*26,-i*5,"YXZ"]),Ve(v,[x*6.34,-14.35,-11.45],[0,180-x*30,0],2.67,.396,.28,{floor:"graphite",wall:"seam",radius:.109})}a=o("E12",[0,-1,28],{joint:"包覆胫骨正面，上端遮挡膝轴，下面两侧保留深色开口"});let m=[[-25.47,3.37,7.35,9.69],[-24.84,3.64,7.51,10.21],[-19.73,7.35,7.36,11.73],[-16.94,9.24,3.07,12.56],[-10.86,12.44,2.67,14.25],[-5.57,13.93,2.78,14.64],[-1.24,13.63,3.18,13.96],[3.28,11.51,5.63,12.37],[6.69,8.77,6.99,10.32],[7.31,8.13,7.54,9.82]],p=([x,_,b,g])=>{let v=_/2,M=g-b,T=[[v*.62,b],[v*.97,b+.36],[v,b+M*.5],[v*.91,b+M*.83],[v*.49,g-.26],[v*.19,g]];return[...T,...T.slice().reverse().map(([S,E])=>[-S,E])].map(([S,E])=>[S,x,E])};it(a,"white",m.map(p),39),y(a,"ceramic",0,5.31,10.98,1.04,2.42,.18,.041,[-30,0,0])}function Ql(){for(let i of A)Wd(i)}function Wd(i){let e=i<0,t=sn(i)+"-arm",n=Ts(i),r=Ie(t,n),s=Ie(t,n,$n(i,0)),o=Ie(t,n,$n(i,1)),a=Ie(t,n,$n(i,2)),l=r("PC1",[-i*10,4,1],{joint:"从胸侧接入 H24 或 H25 肩轴"});L(l,"rubber",0,0,0,3.37,1.73,7.49,"x");for(let g of A){l=r(g===i?e?"I22":"I21":e?"I25":"I24",[g*8,5,4*g],{joint:"从两侧夹合 PC1，支承上臂"}),L(l,"graphite",g*2.36,0,0,4.91,3.36,4.51,"x"),y(l,"iron",g*2.23,-3.23,0,4.41,5.44,6.93,.73);for(let v of A)y(l,"steel",g*2.56,-.2,4.13*v,2.51,3.21,1.81,.34);g===i&&Gn(l,"graphite",i*4.56,0,0,3.34,1.11,[i,0,0],"iron",!0)}l=r("I23",[0,8,-5],{joint:"肩部转轴衬片插入上臂框架"}),P(l,"steel",0,-6.01,0,3.23,4.02),P(l,"alloy",0,-7.29,0,3.91,1.17),P(l,"graphite",0,-9.35,0,2.26,3.91),l=r("F11",[i*9,2,10],{joint:"肩关节外侧三面护套"});for(let g of A)y(l,"white",i*.54,-.37,g*5.03,10.03,10.48,1.27,.41);y(l,"white",i*5.41,-.48,0,1.37,10.24,10.16,.39),y(l,"white",i*.7,4.61,0,10.42,1.5,9.81,.32),l=r("I18",[-i*5,12,0],{joint:"从肩轴上方固定 I19 内架"}),me(l,"iron",[[-5.8,5.93],[4.62,5.93],[4.42,4.72],[-4.71,4.69],[-4.71,-4],[-5.82,-4]].map(([g,v])=>[g*i,v]),0,8.73,.12),L(l,"graphite",-i*5.82,.02,0,3.91,2.37,1.03,"x"),l=r("I19",[i*4,16,-1],{joint:"嵌入 F13 内侧，开口朝外"});for(let g of A){let v=6.81*g;y(l,"graphite",i*.7,-1.25,v,12.93,1.34,1.63,.16),y(l,"carbon",i*.7,-8.13,v,12.28,1.36,1.63,.18),ze(l,"iron",[-5.44*i,-8.29,v],[6.28*i,5.37,v],1.31,1.23,.14),ze(l,"iron",[-5.44*i,5.37,v],[6.28*i,-8.29,v],1.31,1.23,.14);for(let M of A)y(l,"graphite",(.67+M*5.9)*i,-1.33,v,1.43,14.95,1.83,.18)}y(l,"graphite",-.44*i,5.51,0,10.86,1.47,14.75,.31),l=r("F13",[i*6,26,0],{joint:"开口向下罩住 I19"});let h=(g=>g.map(([v,M])=>[v*i,M]))([[-5.38,-10.66],[-5.68,6.14],[-5.54,6.85],[8.58,6.85],[8.83,6.52],[7.72,-8.67]]);for(let g of A)me(l,"white",h,g*8.04,1.68,.23);let f=y(l,"white",i*1.56,6.28,0,14.22,1.63,16.27,.22);for(let g of A)Ve(f,[i*7.14,7.095,g*4.73],[-90,0,0],2.21,.78,.58,{floor:"iron",wall:"ceramic",radius:.151}),y(l,"steel",i*7.3,6.61,g*4.73,1.26,.17,.51,.053);for(let g of A)y(l,"white",i*-5.09,-1.44,g*6.73,1.24,15.82,2.37,.23);for(let g of A){let v=Z(l,[i*8.04,-.82,g*7.16],[0,0,-i*4.13]);y(v,"ceramic",-.36*i,-.36,0,.74,14.44,.66,.094),y(l,"white",i*1.39,5.86,g*6.83,13.38,.68,1.14,.12)}let u=[0,0,-i*5.27],d=[0,180,i*5.27];e?(re(l,"I","右肩前面",[-1.74,2.38,8.88],8.85,u),re(l,"H","右肩背面",[-2.84,2.28,-8.88],6.97,d)):(re(l,"B","左肩前面上缘",[1.26,4.67,8.88],11.04,u),re(l,"H","左肩前面",[3.1,1.75,8.88],6.97,u),re(l,"I","左肩背面",[1.74,2.38,-8.88],8.85,d)),re(l,"く",(e?"右":"左")+"肩顶面",[i*6.01,7.095,.03],2.72,[-90,0,i*90],{depth:.25,base:["white"]}),l=s("I36",[0,-2,-7],{joint:"上接 I23，底端接第一肘轴"}),Se(l,"graphite",[[-22.91,6.63,6.68,0,0,.2],[-19.12,7.92,7.95,0,0,.23],[-14.17,8.39,8.5,0,0,.15],[-7.18,8.28,8.41,0,0,.19]]),L(l,"iron",0,-8.19,0,4.42,2.41,4.15),L(l,"steel",0,-22.68,0,2.66,1.17,8.25,"x");for(let g of A){y(l,"iron",g*2.85,-13.82,-4,1.05,11.37,1.29,.18);for(let v=0;v<4;v++)y(l,"alloy",g*3.8,-11.02-v*1.64,1.08,.98,.96,3.76,.12)}l=s("I35",[0,2,7],{joint:"上活塞与上臂内框配合"});for(let g of A)y(l,"iron",g*1.44,-16.79,3.64,1.26,6.1,1.78,.21),P(l,"steel",g*1.44,-21.11,3.68,.51,3.95);L(l,"alloy",0,-14.02,3.71,1.17,.7,4.38,"x"),l=s("F10",[i*14,2,1],{joint:"由臂根套向肘部，后缘留出转轴槽"});let m=[[-18.34,11.81,12.06,-.1,0,3.22],[-12.84,11.84,12.05,0,0,3.56],[-6.74,11.61,11.69,.11,0,3.78],[-6.31,11.03,11.17,.12,0,3.81]];Se(l,"white",m,{n:24,wall:1.03});for(let g of A)rt(l,"white",[[-22.71,11.19,11.31,0,0,3],[-20.32,11.69,11.94,0,0,3.12],m[0]],g>0?-62:119,g>0?61:242,1.02,12,42,(v,M,T,S)=>S===0?2.46*Math.max(0,1-Math.abs(M)*1.15):0);re(l,"お","上臂前下缘",[0,-17.28,5.95],2.49),re(l,e?"せ":"そ","上臂外侧",[i*5.89,-16.42,.34],3.72,[0,90*i,0]);for(let g of A){let v=g===i;l=o(e?v?"I2":"I3":v?"I1":"I4",[g*9,1,-5],{joint:"连接两根横向肘轴，嵌入 E7 圆盖"}),W(l,"graphite",[[-4.53,-18.34],[2.82,-18.34],[4.43,-20.91],[4.53,-26.82],[2.62,-29.37],[-3.19,-29.37],[-4.43,-27.72]],g*2.1,4.08,.27);for(let T of[-22.68,-25.34])L(l,"steel",g*3.69,T,0,2.57,1.18,1.44,"x");L(l,"iron",g*4.33,-23.98,0,3.41,1.65,1.64,"x"),y(l,"iron",g*1.84,-23.97,4.26,3.36,9.07,1.59,.22),y(l,"carbon",g*1.69,-23.96,5.02,2.87,6.91,.88,.17),y(l,"steel",g*1.62,-23.84,5.5,2.61,.46,.13,.04),l=o("E7",[g*16,0,-2],{joint:"从肘轴两端压入，内圈凹陷"}),P(l,"off",g*4.81,-23.98,0,1.43,3.42,"x"),P(l,"white",g*6.03,-23.98,0,3.22,2.71,[g,0,0],3.19,28),L(l,"white",g*7.37,-23.98,0,3.22,2.49,.49,"x"),P(l,"seam",g*7.39,-23.98,0,2.46,.076,"x",2.46,32);let M=Z(l,[g*7.458,-23.98,0],[0,g*90,42*g]);for(let T of A){let S=Array.from({length:16},(E,C)=>{let D=.165+(Math.PI-.33)*C/15;return[Math.cos(D)*2.31,T*Math.sin(D)*2.31]});me(M,"white",S,0,.148,.018),y(M,"ceramic",1.08*T,0,-.008,1.91,.39,.107,.034)}}l=o("E8",[0,0,-13],{joint:"包覆肘后方，两端留出转动间隙"}),W(l,"white",[[-7.42,-24.27],[-5.63,-27.81],[-4.34,-27.67],[-3.89,-20.63],[-5.52,-20.49]],0,6.68,.21);for(let g of A)y(l,"off",0,-23.97+g*2.52,-5.93,3.16,.77,1.73,.21);l=a("I32",[-i*9,3,5],{joint:"连接第二肘轴和前臂"}),L(l,"graphite",0,-25.34,0,2.64,1.31,8.79,"x");for(let g of A)ze(l,"steel",[g*3.16,-25.34,.71],[g*3.16,-38.38,-1.11],1.58,3.27,.31);y(l,"carbon",0,-29.94,1.77,6.65,7.44,4.08,.34),l=a("I34",[0,-3,8],{joint:"前臂活塞靠近弯曲侧"});for(let g of A)P(l,"steel",g*1.48,-30.8,4.01,.65,6.37),P(l,"alloy",g*1.48,-35.44,4.01,.96,5.41),y(l,"graphite",g*1.34,-37.53,4.01,2.08,2.15,2.08,.26);L(l,"iron",0,-27.68,3.99,1.38,.64,4.55,"x"),l=a("I33",[0,-4,-4],{joint:"内侧锁合连杆，下端承托腕部软套"}),y(l,"iron",0,-40.1,0,8.79,14.29,8.34,.78);for(let g of A){y(l,"graphite",g*3.77,-39.23,-2.2,2.13,17.77,5.54,.3),y(l,"alloy",g*2.52,-34.26,-4.69,1.77,11.05,2.21,.17);for(let v=0;v<4;v++)y(l,"carbon",4.67*g,-37.11-v*1.88,1.61,1.29,1.13,4.91,.11)}y(l,"black",0,-37.34,-5,3.91,3.32,1.83,.19),L(l,"iron",0,-46.71,0,5.11,3.61,3.46),l=a("E1",[i*10,1,10],{joint:"上缘避开两枚肘盖，与 E2 对接"});let x=[[-33.47,13.3,13.65,0,0,3.92],[-30.82,12.8,13.06,0,0,3.53],[-27.96,12.06,12.14,0,0,3.37],[-25.94,11.32,11.54,0,0,3.04]];for(let g of A)rt(l,"white",x,g>0?-60:117,g>0?63:240,1.09,13,47,(v,M,T,S)=>S===3?-1.99*Math.max(0,1-Math.abs(M)*1.06):0);for(let g of A)y(l,"white",0,-32.53,g*6.03,8.31,1.85,1.33,.16);for(let g of A)y(l,"white",g*2.96,-30.31,-5.36,1.27,3.89,1.37,.24,[-9.2,0,0]),y(l,"white",g*2.91,-30.14,5.39,1.06,3.52,1.43,.22,[9.2,0,0]);y(l,"white",0,-31.44,-5.98,6.42,1.9,1.19,.15,[-6,0,0]),re(l,e?"い":"あ","前臂肘盖下方",[i*6.24,-29.24,-1.77],2.48,[0,i*94,7*i]),l=a("E2",[i*15,-5,3],{joint:"从腕部套入，后方方孔接盾牌组件"}),rt(l,"white",[[-48.24,12.73,13.07,0,0,4.02],[-47.88,13.42,13.73,0,0,4.12],[-33.62,13.37,13.71,0,0,3.92]],-77,257,1.2,32,42);let b=13.41*.5*Math.abs(Math.sin(13*ke))**.5;me(l,"white",[[-b,-48.01],[b,-48.01],[b,-33.75],[-b,-33.75]],-6.23,1.12,.09,[[[-1.66,-38.94],[1.66,-38.94],[1.66,-35.7],[-1.66,-35.7]]]),y(l,"ceramic",0,-41,-5.81,3.77,1.61,.66,.13),re(l,"き","前臂背面方孔下方",[0,-40.69,-6.79],2.98,[0,180,0]),l=a("PC4",[0,-12,-1],{joint:"承托 I9 腕部球轴"}),L(l,"rubber",0,-47.97,0,3.73,2.31,4.23),l=a("I20",[0,-16,0],{joint:"套住 PC4，方边与 E2 对齐"}),Se(l,"graphite",[[-49.68,10.34,10.69,0,0,3.4],[-48.71,11.82,11.96,0,0,3.63],[-47.45,11.89,11.89,0,0,3.91]],{wall:1.54,n:20}),Xd(a,i)}function Xd(i,e){let t=e<0,n=sn(e)+"Hand",r=i("I9",[0,-6,4],{joint:"腕部球头嵌入 PC4"});Pe(r,"alloy",0,-49.68,0,2.42),P(r,"steel",0,-51.32,0,1.79,4.27),P(r,"iron",0,-52.6,0,1.96,4.34,"x"),r=i(t?"I6":"I5",[-e*5,-8,0],{joint:"手掌中部凸榫插入武器握把"}),y(r,"graphite",e*1.46,-55.19,0,5.41,7.13,10.24,.71),y(r,"iron",e*.86,-52.62,0,5.12,2.23,6.85,.45),y(r,"steel",-e*1.07,-55.72,.1,1.44,2.11,1.8,.21);for(let l of A)y(r,"alloy",-e*.71,-56.24,3*l,1.39,3.58,1.44,.19);r=i(t?"I7":"I8",[e*5,-10,-4],{joint:"夹住指根横轴"}),y(r,"iron",e*2.08,-58.31,0,4.51,2.37,10.62,.49),L(r,"steel",e*1.71,-58.92,0,1.15,.57,10.82,"z"),r=i(t?"G3":"G4",[e*12,-9,2],{inside:!1,joint:"盖在手掌外侧"}),W(r,"gun",[[-5.37,-59.27],[-5.37,-52.56],[-4.07,-51.49],[3.92,-51.49],[5.43,-52.57],[5.43,-58.82],[4.5,-59.94],[-4.12,-59.94]],e*4.13,2.12,.43);for(let l of A)y(r,"gun",e*3.12,-55.43,5.19*l,2.69,6.36,1.27,.42);y(r,"alloy",e*5.19,-58.97,-3.16,.24,1.23,.36,.051),re(r,"す","手背装甲外侧",[e*5.19,-57.85,.68],3.19,[0,e*90,0]);let s=$n(e),o=ye(n,[e*1.61,-59.14,0],"z",e*78);for(let l=0;l<4;l++){let c=3.95-l*2.6;(l===0||l===1)&&(r=i(l===0?t?"I14":"I15":t?"I16":"I17",[-e*5,-14,l?-3:6],{motion:[o,...s],joint:l?"三指根部一体成型":"食指单独成型"})),L(r,"graphite",e*1.61,-59.14,c,1.47,.73,2.39,"z",14),y(r,"graphite",-.06*e,-60.04,c,4.2,2.57,2.33,.43),P(r,"iron",-e*1.87,-59.95,c,1.18,2.19,"z",1.15,14),l===1&&y(r,"iron",.61*e,-59.49,-1.26,2.16,2.16,6.27,.24)}for(let l=0;l<4;l++){let c=3.95-l*2.6,h=l===3?.64:0,f=ye(n,[-e*1.87,-59.95,c],"z",e*84);r=i(t?"I11":"I10",[-e*(13+l*1.36),-16-l*1.57,c*2.66],{motion:[f,o,...s],joint:["食指","中指","无名指","小指"][l]+"末节，与指根独立转动"}),L(r,"graphite",-e*1.87,-59.95,c,1.31,.73,2.37,"z",14),ze(r,"iron",[-e*2,-59.93,c],[-e*3.87,-58.26,c],2.29,2.33,.41),y(r,"graphite",-e*3.75,-57.03-h*.5,c,2.47,3.57-h,2.34,.46,[0,0,-e*11.19]),y(r,"steel",-e*4.89,-58.21,c,.24,.31,1.72,.071)}let a=ye(n,[-e*.32,-53.4,4.19],"z",-e*38,[0,0,2.27]);r=i(t?"I13":"I12",[-e*12,-6,11],{motion:[a,...s],joint:"拇指球关节在食指上方"}),Pe(r,"carbon",-e*.32,-53.4,4.19,1.84),ze(r,"graphite",[-e*.25,-53.09,4.18],[-e*3.44,-53.55,4.37],3.27,3.04,.57),P(r,"iron",-e*3.43,-53.54,4.31,1.52,2.82,"z",1.39,16),ze(r,"gun",[-e*3.55,-53.23,4.24],[-e*5.21,-56.05,3.71],2.76,2.94,.54),y(r,"graphite",-e*5.41,-56.56,3.62,2.38,2.73,2.67,.49,[0,0,-e*12])}function ec(){let i=Ie("waist"),e;for(let o of A){e=i(o>0?"H32":"H31",[o*9,-3,0],{side:o>0?"左":"右",joint:"左右夹住 PC2，容纳 J3 髋部插销"}),W(e,"graphite",[[-10.32,113.61],[-9.81,105.91],[-5.34,99.11],[4.85,99.11],[10.38,104.98],[10.38,113.42],[7.62,116.36],[-7.44,116.36]],o*2.3,3.53,.35),L(e,"iron",o*4.23,105.1,.42,5.82,2.27,4.9,"x"),L(e,"alloy",o*6.69,105.1,.42,4.21,2.33,1.32,"x");for(let a of A)y(e,"iron",o*5.72,112.93,a*7.65,6.5,3.24,3.75,.36),y(e,"steel",o*4.39,108.46,a*7.87,1.52,4.31,2.17,.31)}e=i("PC2",[0,-9,1],{joint:"髋部贯穿软套，承托腿根轴"}),L(e,"rubber",0,105.1,.42,3.74,2.01,12.73,"x");for(let o of A){e=i(o>0?"H17":"H18",[0,-2,8*o],{joint:"裙甲连接横梁嵌入髋框"});let a=Z(e,[0,114.61,9.61*o],[0,o>0?0:180,0]);y(a,"graphite",0,0,0,25.96,5.48,3.4,.62),y(a,"carbon",0,-5.1,.43,6.94,11.74,3.46,.27);for(let l of A)L(a,"iron",8.78*l,0,1.83,3.19,1.83,2.81,"z"),y(a,"alloy",l*4.84,1.53,1.96,2.59,1.25,.87,.13);o<0&&(y(a,"black",0,-3.25,3.38,3.92,4.72,1.84,.27),y(a,"graphite",0,-5.13,4.13,3,.84,1.48,.11))}e=i("H33",[0,8,-2],{joint:"固定前后轴架，上端固定 H34"}),st(e,"iron",[[-15.32,-7.9],[-11,-10.3],[11,-10.3],[15.32,-7.9],[15.32,7.9],[11,10.3],[-11,10.3],[-15.32,7.9]],117.76,2.28,.31,[[[-9,-5.46],[9,-5.46],[9,5.46],[-9,5.46]]]);for(let o of A)y(e,"graphite",12.43*o,115.31,0,8,6.77,10.3,.57),L(e,"alloy",15.89*o,115.21,0,2.62,1.28,5.24,"x"),y(e,"rubber",o*10.54,119,0,4.2,.91,7.85,.1);e=i("H34",[0,15,0],{joint:"核心块下端插入腰部锁座"}),y(e,"graphite",0,117.37,0,17.32,4.87,10.35,.66);for(let o of A)y(e,"carbon",o*5.99,119.07,0,5.38,2.84,7.52,.2),P(e,"steel",o*6.75,120.11,-.51,1.52,2.41);L(e,"iron",0,119.37,.36,3.87,2.61,2.15),e=i("E15",[0,-5,17],{joint:"前中央框与 H17 接合，上方保留耐热装置开口"});for(let o of A)W(e,"white",[[-5.14,96.05],[-5.14,101.23],[8.86,115.5],[10.28,120.58],[14.06,120.58],[15.59,112.34],[21.47,109.19],[21.47,98.22],[16.97,93.85],[12.17,93.85]],o*4.13,1.09,.22);W(e,"white",[[14.92,109.04],[21.37,109.04],[21.37,98.29],[16.89,93.84],[12.47,93.84],[-5.24,96.1],[-5.24,100.73],[10.11,102.81]],0,8.31,.23),y(e,"white",0,120.08,12.1,8.44,1.19,4.07,.23),y(e,"ceramic",0,112.38,10.12,7.77,9.68,1.32,.19),re(e,"し","中央腰框左侧前角",[4.675,107.64,19.71],2.72,[0,90,0]);let t=ye("heat",[0,113.6,12.38],"x",32,[0,-1.34,-.28]);e=i("A26",[0,2,22],{motion:[t],joint:"沿 E15 内部向后翻入，展示耐热装置收纳位置"}),W(e,"red",[[10.82,109.21],[19.05,109.21],[19.06,109.53],[15.17,112.24],[13.71,119.46],[11.47,119.46],[10.47,116.88]],0,6.86,.14),P(e,"crimson",0,113.6,12.38,1.36,8.06,"x"),e=i("A22",[0,7,26],{motion:[t],joint:"与 A26 一同转动"});let n=Z(e,[0,116.86,14.64],[-11,0,0]),r=[[-3.08,1.81,.76],[0,.56,1.14],[3.08,1.81,.76],[0,-1.94,1.43]];rn(n,"gold",[...r,...r.map(([o,a])=>[o,a,-.73])],[[0,3,1],[1,3,2],[4,5,7],[5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]]),e=i("E14",[0,-6,-19],{joint:"后方开口可收纳武器挂扣"});let s=Z(e,[0,106.8,-14.63],[0,180,0]);me(s,"white",[[-4.19,-13.17],[4.19,-13.17],[4.55,10.53],[3.92,12.4],[-3.92,12.4],[-4.55,10.53]],0,2.85,.23,[[[-1.64,2.1],[1.64,2.1],[1.64,5.89],[-1.64,5.89]]]),y(s,"rubber",0,4,-1.56,3.42,4.21,.62,.11),W(s,"white",[[-10.38,-10.88],[-1.04,-13.21],[1.25,-13.21],[1.25,-9.61],[-1.02,-8.62],[-1.02,-3.37],[-8.75,-3.37]],0,8.27,.23);for(let o of A)W(s,"white",[[-1.16,-11.82],[-8.41,-9.71],[-8.41,-2.55],[-5.5,2.22],[-5.5,12.16],[-1.33,12.27]],o*3.48,1.39,.18);re(s,"ね","后腰挂孔正上方",[0,8.93,1.425],2.74);for(let o of[1,-1])for(let a of A){let l=o>0,c=a<0,h=c?"右":"左",f=l?c?["A2","E19","H43","H21"]:["A1","E18","H44","H20"]:c?["A3","E17","H45","H26"]:["A4","E16","H46","H26"],u=a*12.31,d=o*13.39,m=[a*9.51,115.01,o*11.14],p=a*o,_={motion:[ye(l?"skirt":"rearSkirt",m,"x",-o*(l?44:31))],side:h};e=i(f[3],[a*6,7,o*9],{..._,joint:"球头接腰架，另一端嵌入裙板内衬"}),Pe(e,"iron",...m,2.22),Ue(e,"graphite",m,[u,113.71,d],1.23),P(e,"steel",u,113.71,d,1.64,3.78,"x");let b=v=>Z(v,[u,109.24,d],[-8.7,(l?0:180)+p*7.55,0]);e=i(f[2],[a*9,-4,o*11],{..._,joint:"沿内侧台阶嵌入白色裙甲"}),s=b(e);let g=[[-6.97,-9.26],[-6.31,-10.62],[-4.92,-10.85],[6.56,-7.13],[7.32,-5.63],[7.18,7.35],[6.13,9.2],[-5.86,9.2],[-6.97,8.02]];me(s,"graphite",g.map(([v,M])=>[v*p*.9,M*.89]),-.33,1.17,.12);for(let v of A)y(s,"iron",4.61*v,-.1,-1,1.15,12.88,1.22,.15),ze(s,"iron",[0,3.64,-1.1],[5.32*v,-6.11,-1.1],1.22,1.18,.1);L(s,"iron",0,4.43,-1.14,2.61,1.64,2.25,"z"),y(s,"steel",0,-2.39,-1.21,3.41,1.44,.92,.14),e=i(f[1],[a*14,-5,o*18],{..._,joint:"外侧方台固定黄色饰块"}),s=b(e),me(s,"white",g.map(([v,M])=>[v*p,M]),1.76,3.53,.43);for(let v of A)y(s,"white",v*6.52,1.23,-.36,1.17,13.85,1.72,.19);y(s,"off",0,1.13,3.52,10.88,10.84,.27,.22);for(let v of A){let M=Z(s,[6.48*p,1.32+v*3.91,3.525],[0,0,p>0?180:0]);me(M,"whiteEdge",[[-.41,.83],[.18,.83],[.18,.64],[-.2,.62],[-.2,-.61],[.18,-.64],[.18,-.83],[-.41,-.83]],.019,.072,.018)}e=i(f[0],[a*19,4,o*27],{..._,joint:"从外侧卡入裙板方台"}),s=b(e),Se(Z(s,[0,1.11,3.47],[90,0,0]),"yellow",[[-.33,10.12,10.21,0,0,.062],[.08,10.47,10.53,0,0,.066],[2.4,10.07,10.09,0,0,.068],[2.84,9.32,9.45,0,0,.046]],{smooth:35}),y(s,"amber",0,1.07,2.95,4.68,2.11,1.27,.17)}for(let o of A){let a={side:o>0?"左":"右",motion:[ye("sideSkirt",[17.6*o,115.33,0],"z",o*36)]},l=c=>Z(c,[o*18.74,108.87,0],[-9,o*90,0],"YXZ");e=i("H47",[o*10,-6,1],{...a,joint:"插在 H33 侧轴上的内衬"}),s=l(e),y(s,"graphite",0,.24,0,14.68,13.99,2.6,.8),L(s,"iron",0,6.11,0,2.87,1.78,4.8,"z");for(let c of A)y(s,"alloy",c*5.2,.8,-1.6,1.67,8.28,1.62,.27);e=i("E13",[o*20,-1,0],{...a,joint:"盖住侧裙内框"}),s=l(e),me(s,"white",[[-8.4,-6.31],[-6.63,-8.44],[6.63,-8.44],[8.4,-6.31],[8.4,3.83],[7.41,4.85],[7.41,8.4],[-7.41,8.4],[-7.41,4.85],[-8.4,3.83]],1.82,3.15,.32);for(let c of A)y(s,"white",c*7.11,-.23,.31,1.35,12.3,2.64,.3);e=i("E20",[o*27,2,0],{...a,joint:"方台从外侧嵌入 E13"}),s=l(e),y(s,"white",0,1.85,4.39,8.77,11.28,2.57,.39),y(s,"off",0,1.85,3.29,5.23,6.18,2.42,.23)}}function tc(){let i=Ie("chest"),e=i("H9",[0,3,-10],{joint:"胸腔上层，双侧滑槽接 H30"});y(e,"graphite",0,151.8,-4.6,19.4,5.5,10.2,.53),y(e,"iron",0,147.2,-8.85,22,10,2.4,.52);for(let p of A)y(e,"steel",p*12.2,152.4,.55,5.9,1.2,9.6,.21),y(e,"carbon",p*10.8,150.5,-4.05,4.3,5,3.25,.16),L(e,"iron",p*7.1,154,-5.2,1.57,.83,4.5),y(e,"graphite",p*3.45,151.9,4.3,3.6,5.65,6.8,.35),P(e,"carbon",p*3.42,154.5,5,1.6,2.78);y(e,"carbon",0,146.72,-11.08,10.4,6.25,3,.38),y(e,"black",0,146.74,-12.65,4.48,2.48,.24,.05);for(let p of A){let x=p>0?"左":"右",_={side:x};e=i("H30",[p*6,5,-8],{..._,joint:"接 H9 两侧，容纳肩轴座"}),y(e,"graphite",p*11.23,151.35,2.5,4.87,6.95,7.66,.4);for(let M of[148.52,154.36])y(e,"iron",p*13.75,M,2,7.24,1.19,8.27,.19);y(e,"carbon",p*13.8,151.61,2.5,2.6,4.35,6.83,.31),e=i("H13",[p*14,4,3],{..._,joint:"球头连 H30，外侧与 H29 夹接"}),Pe(e,"steel",p*14.58,151.3,1.13,2.4),Ue(e,"graphite",[p*13.7,151.3,1.13],[p*18.9,151.3,1.13],1.57),L(e,"carbon",p*17.62,151.3,1.1,2.65,1.34,4),e=i(p>0?"H23":"H22",[p*8,9,6],{..._,joint:"与同侧活塞套合"});let b=[p*4.08,154.05,4.61],g=[p*10.25,153.44,6.5],v=[p*16.21,151.24,4.49];L(e,"alloy",...b,2.06,1.06,3.75),Ue(e,"graphite",b,g,1.5,1.56),P(e,"steel",p*9.78,153.51,6.33,1.75,.92,[p*6.2,-.65,1.82]),e=i(p>0?"H27":"H28",[p*16,10,7],{..._,joint:"肩部连杆的活塞端"}),Ue(e,"nickel",g,v,.89,.95),L(e,"graphite",...v,1.45,.82,3.37),e=i("H29",[p*18,-3,1],{..._,joint:"连接肩部球头与接头"}),y(e,"iron",p*17.05,151.3,2.19,3.78,6.13,8.42,.73),L(e,"graphite",p*17.54,151.3,1.13,3.84,2.01,3.86,"x");for(let M=0;M<3;M++)y(e,"alloy",p*18.91,150.12+M*1.15,4.39,.5,.53,2.52,.06);e=i(p>0?"H24":"H25",[p*26,0,0],{..._,joint:"肩轴横向插入手臂 PC1"}),P(e,"carbon",p*18.55,151.3,1.13,2.34,3.01,"x"),P(e,"iron",p*21.33,151.3,1.13,1.66,6.9,"x"),Pe(e,"graphite",p*24.67,151.3,1.13,1.64),P(e,"steel",p*21.22,151.3,1.13,1.89,1.6,"x")}e=i("H7",[0,1,9],{joint:"卡在 H9 前面，支承风道和舱门横轴"}),y(e,"carbon",0,148.7,9,28.4,5.34,5.28,.36),y(e,"iron",0,147.6,11.99,16.45,4.9,4.38,.41),P(e,"alloy",0,146.26,14.28,1.11,15.3,"x");for(let p of A){y(e,"graphite",p*5.96,142.4,11.56,2,8.31,5.01,.32),L(e,"iron",p*5.94,146.26,14.28,1.67,1.05,1.62,"x");for(let x=0;x<4;x++)y(e,"alloy",p*(1.02+x*1.29),148.37,14.15,.63,1.81,.64,.1)}for(let p of A){let x=p>0?"左":"右",_=p*11.57,b=13.43;e=i(p>0?"H6":"H5",[p*10,-3,7],{side:x,joint:"风道后壁卡入 H7"}),y(e,"rubber",_,141.99,10.36,10.55,8.54,2.47,.28);for(let g=0;g<8;g++)y(e,"graphite",_+(g-3.5)*1.21,142.08,11.68,.58,6.71,.48,.11);for(let g of A)y(e,"carbon",_,142.08+g*4.14,12.56,10.53,.78,4.39,.13);e=i(p>0?"H3":"H4",[p*17,-3,14],{side:x,joint:"三组圆孔承托格栅外侧轴"});for(let g of A){y(e,"graphite",_+g*4.94,142,12.99,.73,8.04,3.64,.12);for(let v=0;v<3;v++)L(e,"alloy",_+g*4.93,139.75+v*2.27,13.89,.87,.44,.87,"x",14)}e=i(p>0?"H1":"H2",[p*3,9,13],{side:x,joint:"三片格栅共用一根联动片",motion:[Wt("vents",[0,.64,.68])]}),y(e,"steel",p*7.01,142,12.73,.71,5.48,.83,.12);for(let g=0;g<3;g++){let v=139.75+g*2.27;L(e,"alloy",p*7.01,v,12.73,.82,.41,.7,"x",16)}for(let g=0;g<3;g++){let v=139.75+g*2.27;e=i(p>0?"A24":"A25",[p*(11+g*1.28),8.34*(g-1),20-g],{side:x,joint:"两侧短轴嵌入轴架，与同侧联片同步",motion:[ye("vents",[_,v,b],"x",-69)]});let M=Z(e,[_,v,b],[57,0,0]);y(M,"yellow",0,0,.22,8.87,.61,3.38,.13),y(M,"gold",0,-.015,1.87,8.75,.69,.43,.09),P(M,"amber",0,0,0,.49,10.64,"x",.49,12),P(M,"yellow",-p*4.53,0,-1.12,.36,1.08,"x",.36,12)}}e=i("H10",[0,10,-3],{joint:"覆盖 H9 并锁住 PC3"}),st(e,"iron",[[-9,-7.58],[9,-7.58],[9,5.31],[5,8.63],[-5,8.63],[-9,5.31]],154.93,2.43,.14,[[[-3.74,-4.38],[3.74,-4.38],[4.61,-3.55],[4.61,3.75],[-4.61,3.75],[-4.61,-3.55]]]),L(e,"steel",0,156.02,-.51,5.1,3.73,.86,"y"),e=i("PC3",[0,16,0],{joint:"颈部球窝，用于安装 H14"}),L(e,"rubber",0,154.66,-.5,3.72,2.64,5.07),P(e,"carbon",0,152.35,-.5,2.87,.91);function t(p,x,_){let b=i(p,_,{joint:"红色腹甲从后向前套在核心块两侧"}),g=x.map(([v,M,T,S,E,C])=>[[-M+3,-T],[M-3,-T],[M,-T+3],[M,S-3],[M-3,S],[E,S],[E,S-C],[M-3.75,S-C],[M-C,S-3.65],[M-C,-T+3.65],[M-3.74,C-T],[-M+3.74,C-T],[-M+C,-T+3.65],[-M+C,S-3.65],[-M+3.75,S-C],[-E,S-C],[-E,S],[-M+3,S],[-M,S-3],[-M,-T+3]].map(([F,V])=>[F,v,V]));it(b,"red",g,24);for(let v of A)y(b,"crimson",v*11.67,x[1][0]+1.54,-5.81,.97,3.29,2.25,.11);return b}e=t("A13",[[129.14,14.04,9.8,10.74,4.57,1.03],[129.6,14.51,10.15,11.12,4.57,1.18],[137.3,16.07,10.63,12.19,4.57,1.44],[138.62,15.97,10.49,12.07,4.57,1.44]],[0,-3,-12]),re(e,"こ","左上腹斜条",[8.1,131.05,11.31],3.14,[7,0,0]),e=t("A20",[[120.54,14.04,10.14,10.82,4.73,1.2],[121.01,14.49,10.4,11.21,4.73,1.16],[122,14.57,10.43,11.22,4.73,1.2],[128.46,13.58,9.73,10.43,4.73,1.1],[129,13.62,9.8,10.54,4.73,1.1]],[0,-13,-13]),re(e,"か","左下腹上缘",[7.44,126.77,10.61],2.58,[-7,0,0]),re(e,"す","右下腹下缘",[-8.23,122.63,11.12],3.59,[-7,0,0]),re(e,"ぬ","后腰右侧内标",[-6.37,122.42,-10.4],1.92,[5,180,0]),re(e,"な","后腰右侧外标",[-9.31,122.42,-10.4],1.93,[5,180,0]),e=i("H8",[0,-12,-2],{joint:"套合 A20 下缘，导向核心块"}),st(e,"graphite",[[-12,-6.4],[-10.1,-8.41],[10.1,-8.41],[12,-6.4],[12,6.7],[9.72,8.82],[5.16,8.82],[5.16,7.44],[9.83,7.44],[10.72,6.3],[10.72,-6.16],[9.49,-7.22],[-9.49,-7.22],[-10.72,-6.16],[-10.72,6.3],[-9.83,7.44],[-5.16,7.44],[-5.16,8.82],[-9.72,8.82],[-12,6.7]],120.43,2.2,.055);for(let p of A)y(e,"iron",p*11.69,124.24,0,1.38,7.41,7.47,.21);e=i("B8",[0,7,21],{joint:"两窗框抱合左右进气道，顶部衔接 B7"});let n=[[-18.23,137.11],[-6.13,137.11],[-6.13,146.54],[-5.42,147.5],[5.42,147.5],[6.13,146.54],[6.13,137.11],[18.23,137.11],[18.52,138.04],[18.52,146.82],[17.64,147.66],[-17.64,147.66],[-18.52,146.82],[-18.52,138.04]],r=A.map(p=>[[p*6.86,138.41],[p*16.56,138.41],[p*16.56,145.86],[p*6.86,145.86]]),s=me(e,"blue",n,15.73,1.53,.128,r),o=s.geometry.attributes.position;for(let p=0;p<o.count;p++){let x=Math.abs(o.getX(p)),_=o.getY(p);o.setZ(p,o.getZ(p)-Math.max(0,x-6.5)*.062+(_-147)*.074)}s.geometry.computeVertexNormals();for(let p of A){let x=W(e,"blue",[[.25,137.04],[12.22,137.04],[14.84,138.1],[15.86,146.88],[7.37,156.82],[-.64,156.82],[-.64,155.34],[3.7,155.34],[5.65,153.51],[5.65,147.32],[3.65,145.28],[.29,145.28]],p*18.22,1.95,.11),_=x.geometry.attributes.position;for(let g=0;g<_.count;g++)_.setZ(g,_.getZ(g)-p*Math.max(0,-_.getX(g)-8)*.125);x.geometry.computeVertexNormals(),Ve(x,[18.573*p,141.34,12.84],[0,p*83,-p*28],1.15,.245,.183,{radius:.043,wall:"blueEdge",floor:"navy"}),Ve(x,[18.573*p,140.4,12.807],[0,p*83,p*49],1.13,.245,.183,{radius:.043,wall:"blueEdge",floor:"navy"}),it(e,"blue",[[137.01,18.53,14.28],[137.78,19.25,14.41],[138.64,19.25,14.63]].map(([g,v,M])=>[[6,g,10.17],[v-1,g,.29],[v,g,1.1],[v-1.1,g,M],[6,g,M+.94]].map(([T,S,E])=>[T*p,S,E])),26),y(e,"blue",p*13.95,156.24,2.9,10.68,1.39,8.97,.15),y(e,"navy",p*12.7,146.32,12.52,10.78,.77,3.73,.09)}it(e,"blue",[[146.86,18.2,16.48],[147.35,18.4,16.32],[150.41,18.75,13.63],[155.86,19.19,8.43],[156.96,19.08,7.06]].map(([p,x,_])=>{let b=[[x,_-2.22],[x,_-.81],[x-1.04,_-.51],[6.07,_],[0,_+.07]];return[[-x+1.17,p,_-2.7],[x-1.17,p,_-2.7],...b.map(([g,v])=>[g,p,v]),...b.slice(0,-1).reverse().map(([g,v])=>[-g,p,v])]}),29);for(let p of A)y(e,"navy",p*5.84,146.88,15.49,.62,1.61,1.76,.12);for(let p of A)re(e,"か",p>0?"左胸斜面上缘":"右胸斜面上缘",[14.52*p,154.34,9.52],2.64,[-43,p*2,0]),re(e,p>0?"L":"K",p>0?"左胸进气口外侧":"右胸进气口外侧",[p*18.592,140.67,11.22],5.01,[0,86*p,0],{depth:.394});re(e,"O","左进气口上方",[12.65,148.22,15.43],3.16,[-42,2,0]),e=i("B7",[0,5,-20],{joint:"从背部闭合，背包插头穿过中央方孔"}),me(e,"blue",[[-18.47,137.13],[18.47,137.13],[19.09,138.01],[19.09,155.65],[18.27,156.88],[-18.27,156.88],[-19.09,155.65],[-19.09,138.01]],-9.95,1.49,.16,[[[-5.33,144.13],[5.33,144.13],[5.33,150.22],[-5.33,150.22]]]);for(let p of A)W(e,"blue",[[-9.92,137.19],[.18,137.13],[.18,145.15],[-3.95,145.14],[-5.3,146.54],[-5.3,153.39],[-3.88,155.41],[.15,155.41],[.15,156.85],[-9.91,156.85]],p*18.44,1.61,.1),y(e,"blue",p*13.91,156.15,-4.35,10.74,1.55,8.84,.14),y(e,"blue",p*14.62,137.92,-4.44,8.63,1.55,8.82,.12);for(let p of A)re(e,"は",p>0?"左肩轴后方":"右肩轴后方",[19.245*p,151.86,-7.32],2.77,[0,90*p,0]);y(e,"blue",0,156.02,-8.66,18.32,1.77,2.63,.17);let l=ye("hatch",[0,146.23,14.52],"x",-75),c=Wt("shutter",[0,7.14,2.94]);e=i("H11",[0,2,18],{motion:[l],joint:"上端横轴接 H7，内侧的两根导轨承托 B6"});let h=Z(e,[0,137.2,19.24],[22.4,0,0]);y(h,"graphite",0,1,0,8.24,2.34,1.75,.36);for(let p of A)y(h,"graphite",p*3.71,-6.8,0,1.18,15.25,1.06,.14),y(h,"nickel",p*3.67,-7.54,.54,.32,12.35,.44,.076),ze(e,"iron",[p*3.62,137.45,19.22],[p*3.62,146.23,14.52],1.45,1.67,.17);P(e,"graphite",0,146.23,14.52,1.15,8.95,"x"),e=i("B6",[0,-9,25],{motion:[c,l],joint:"在 H11 上向上滑动，露出舱窗"});let f=Z(e,[0,125.28,15.33],[22.4,0,0]);y(f,"blue",0,0,0,8.24,8.61,1.37,.19),y(f,"navy",0,-3.32,.68,6.18,.38,.22,.068),y(f,"sky",0,-3.09,.76,5.97,.17,.11,.04);for(let p of A)y(f,"blue",p*3.83,2.2,-.86,1.07,2.32,1.23,.12);e=i("B4",[0,1,30],{motion:[l],joint:"两侧上轴合入胸甲，整体向上翻开"});for(let p of A){let x=W(e,"blue",[[10.99,121.17],[14.94,121.17],[22.63,138.82],[16.37,146.74],[12.87,146.74],[11.72,139.61]],p*4.76,1.17,.127),_=x.geometry.attributes.position;for(let b=0;b<_.count;b++)_.setZ(b,_.getZ(b)+p*(Math.max(0,_.getY(b)-138.84)*.088+(_.getY(b)-138.84)*.015));x.geometry.computeVertexNormals(),P(e,"blue",p*5.89,146.23,14.52,.76,1.67,"x",.76,14)}Se(e,"blue",[[138.38,10.21,6,19.55,0,.032],[139.14,10.5,7.51,18.87,0,.038],[146.78,12,3.91,14.59,0,.04],[147.08,11.44,3.59,14.57,0,.038]]),y(e,"blue",0,121.57,13.34,9.34,.91,3.09,.12),y(e,"blue",0,129.71,17.47,9.33,.89,3.24,.12);for(let p of A)re(e,"と",p>0?"舱门左侧壁":"舱门右侧壁",[5.23*p,127.41,14.84],2.02,[0,90*p,-22*p]);e=i("B5",[0,5,34],{motion:[l],joint:"固定在 B4 上半部"});let u=Z(e,[0,133.97,19.41],[22.4,0,0]);y(u,"blue",0,0,0,8.34,8.52,1.39,.158);for(let p of A)y(u,"navy",p*3.71,0,-1.02,.87,6.76,1.84,.094);e=i("A5",[0,17,6],{joint:"围绕 H10 嵌入胸甲的上方凹位"}),st(e,"yellow",[[-8.42,-7.23],[8.42,-7.23],[9.98,-5.01],[9.98,6.27],[7.74,8.7],[-7.74,8.7],[-9.98,6.27],[-9.98,-5.01]],156.56,1.58,.18,[[[-4.56,-5.63],[4.56,-5.63],[6.3,-3.8],[6.3,3.3],[4.57,5.92],[-4.57,5.92],[-6.3,3.3],[-6.3,-3.8]]]);for(let p of A)W(e,"yellow",[[-6.61,157.26],[-4.81,157.93],[3.53,158.16],[7.75,157.83],[9.25,156.05],[7.66,155.96],[5.44,156.18],[-6.6,156.22]],p*8.97,2.29,.13),it(e,"yellow",[[151.1,5.97,13.04],[151.67,6.27,12.75],[156.09,8.85,9.33],[157.89,9.02,7.53]].map(([x,_,b])=>[[p*(_-.86),x,b-1.97],[p*(_+1.09),x,b-1.97],[p*(_+1.09),x,b+.77],[p*(_-.82),x,b+.77]]),24);Se(e,"yellow",[[151.18,12.96,1.99,12.48,0,.08],[151.45,13.35,2.13,12.56,0,.09],[156.62,18.32,3.49,8.21,0,.09],[157.71,18.23,3.11,7.28,0,.12]]);for(let p=0;p<2;p++){let x=153.12+p*1.7,_=12.49-p*1.17;y(e,"amber",0,x,_,11.23+1.81*p,.137,.236,.02,[-36,0,0])}}var fr=i=>[i*14.87,155.05,-15.21];function nc(){let i=Ie("backpack"),e=i("I37",[0,0,8],{joint:"向前插入胸背 B7 的方孔"});y(e,"graphite",0,147.89,-12.32,21.48,16.45,3.21,.62),y(e,"iron",0,147.19,-10.9,7.85,4.03,4.72,.3),y(e,"black",0,149,-17.83,21.41,8.26,5.26,.31),me(e,"iron",[[-9.78,145.58],[9.78,145.58],[9.78,152.09],[-9.78,152.09]],-20.6,1.54,.14,[[[-1.5,147.4],[1.5,147.4],[1.5,150.28],[-1.5,150.28]]]);for(let n of A){let r=n*6.58;y(e,"graphite",r,137.945,-13.29,8.51,8.59,4.69,.44);for(let o=-1;o<=1;o++)y(e,"alloy",r+o*2.24,137.73,-15.92,1.67,7.09,1.36,.18);L(e,"steel",n*7.23,133.73,-14.02,2.83,2.17,2.57);let s=Z(e,[r,148.94,-21.72],[0,0,n*45]);P(s,"carbon",0,0,0,2.79,.73,"z",2.86,32),P(s,"graphite",0,0,-.44,2.71,.44,"z",2.77,32),y(s,"rubber",0,0,-.69,4.81,.51,.17,.04),y(s,"steel",0,.32,-.72,4.63,.16,.13,.03),P(e,"steel",n*11.23,148.1,-14,2.68,2.12,"x")}e=i("G10",[0,-3,-14],{inside:!1,joint:"扣合 I37，中央预留盾牌挂孔"});let t=me(e,"gun",[[-12.11,141.09],[-12.05,155.78],[-11.61,156.18],[11.61,156.18],[12.05,155.78],[12.11,141.09],[3.03,141.09],[3,143.31],[-3,143.31],[-3.03,141.09]],-21.14,1.42,.16,[[[-10.32,145.21],[10.32,145.21],[10.32,152.62],[-10.32,152.62]]]);y(e,"gun",0,155.72,-16.23,23.99,1.4,9.84,.21),y(e,"iron",0,156.29,-19.04,6.39,.63,5.31,.14);for(let n of A){W(e,"gun",[[-11.24,155.92],[-20.83,155.96],[-21.84,154.83],[-21.96,141.28],[-18.72,129.38],[-18.28,128.97],[-11.63,128.97],[-11.13,129.49]],n*11.53,1.13,.173);let s=W(e,"gun",[[-21.82,141.42],[-20.4,141.72],[-17.28,129.5],[-17.54,129.03],[-18.41,129.03],[-18.73,129.33]],n*7.49,8.58,.145);W(e,"gun",[[-12.04,143.27],[-21.74,143.31],[-18.63,129.39],[-18.28,128.97],[-11.89,128.97],[-11.54,129.48]],n*3.38,.94,.13),W(e,"iron",[[-11.96,140.93],[-16.96,139.94],[-16.32,134.95],[-12.2,132.61]],n*7.52,7.3,.14),Ve(s,[n*7.5,131.45,-19.262],[-14.4,180,0],.615,2.18,.195,{wall:"iron",floor:"graphite",radius:.24}),Ve(t,[n*10.31,142.84,-21.85],[0,180,0],1.139,1.139,.296,{radius:.569,wall:"graphite",floor:"carbon"}),P(e,"iron",n*10.31,142.84,-21.584,.299,.114,"z",.31,24)}re(e,"の","从背面看主盖右上铭牌",[-7.55,143.68,-21.85],3.33,[0,180,0],{depth:.43});for(let n of A)re(e,"う",n>0?"左喷口外侧":"右喷口外侧",[n*12.11,132.32,-15.47],2.47,[0,n*90,-19*n]);W(e,"gun",[[-21.79,143.37],[-19.91,143.37],[-11.74,130.63],[-11.74,129.32],[-12.71,129.32]],0,6.31,.146),y(e,"iron",0,129.43,-12.23,1.33,.47,.92,.107),y(e,"gun",0,129.23,-12.29,.88,.24,.51,.056);for(let n of A){let r,s={side:n>0?"左":"右"};e=i(n>0?"I40":"I39",[n*12,4,2],{...s,joint:"剑座骨架连接背包侧面"}),r=Z(e,fr(n),[4,0,-15*n]),y(r,"iron",0,-5.19,0,5.22,10.31,5.53,.78),L(r,"steel",0,-.3,0,2.76,1.89,2.44),P(r,"graphite",0,-11.04,.25,2.75,5.08,"x"),e=i("I38",[n*11,11,-3],{...s,joint:"球轴卡入剑座内"}),r=Z(e,fr(n),[4,0,-15*n]),Pe(r,"graphite",0,-2,0,2.24),P(r,"carbon",0,0,0,1.27,3.81),e=i("G11",[n*17,2,-6],{...s,joint:"包覆剑座，顶端容纳 D3"}),r=Z(e,fr(n),[4,0,-15*n]),Se(r,"gun",[[-12.84,5.75,6.42,.01,0,.13],[-10.25,6.51,8.18,.24,0,.15],[-.51,6.75,8.19,.07,0,.14],[0,6.58,7.91,0,0,.13]],{wall:.65}),re(r,"か","剑座外侧",[n*3.37,-3.09,.22],2.55,[0,90*n,0]),y(r,"iron",n*3.34,-9.07,.09,.13,2.67,.77,.054),y(r,"alloy",n*3.42,-9.04,.09,.07,2.15,.33,.025),L(r,"iron",0,0,0,2.96,2,.77),e=i("G9",[n*4,-15,-4],{...s,inside:!0,joint:"喷口开口朝向下方，后倾角为示意"}),r=Z(e,[n*7.39,131.52,-14.35],[10,0,0]),Se(r,"iron",[[-2.74,5.99,5.99],[-2.38,6.05,6.05],[-.97,5.43,5.43],[.32,4.59,4.59],[1.95,4.24,4.24]],{n:36,wall:.436}),Se(r,"graphite",[[-2.73,6.06,6.06],[-2.56,6.19,6.19],[-2.39,6.17,6.17]],{n:36,wall:.31}),L(r,"alloy",0,-2.735,0,3.052,2.643,.105,"y",36),P(r,"rubber",0,.41,0,2.01,.47),L(r,"carbon",0,-.21,0,1.54,1.14,.94),Pe(r,"graphite",0,.141,0,1.097,.831,1.097)}}function ic(){let i=ye("head",[0,-8.55,0],"y",29),e=Ie("head",qe(0,168,-.5),[i]),t=e("H14",[0,-10,0],{motion:[],joint:"下球头接 PC3，上球头接头框"});Pe(t,"graphite",0,-13.4,0,2.6),Pe(t,"alloy",0,-9.1,0,2.9),P(t,"steel",0,-11.4,0,1.7,4.2),t=e("G6",[0,-6,-4],{inside:!0,motion:[],joint:"套在 H14 中段"}),Se(t,"graphite",[[-14,10,9.3,.05,0,.2],[-13.2,10.8,10,.05,0,.19],[-8.45,10.4,9.4,.05,0,.19],[-8.05,9.2,8.1,0,0,.2]],{wall:1.05});for(let l of A)y(t,"alloy",l*3.65,-11.4,4.2,1.1,4.3,.74,.2);t=e("H12",[0,-6,4.5],{joint:"插入头部框架下缘"});for(let l of A)P(t,"steel",l*1.28,-10,4.2,.68,4.1),P(t,"graphite",l*1.28,-8.8,4.2,.85,2.1);P(t,"graphite",0,-7.6,4.2,.84,4,"x"),t=e("H16",[0,1,-8],{joint:"与 H15 前后夹合"}),rt(t,"graphite",[[-9,13,13,0],[-7,15,15,-.5],[1.7,15.2,15,-.5],[6,10,10,0],[7,5,6,0]],180,360,1.8,20);for(let l=-2;l<=1;l++)y(t,"iron",0,-2+l*1.7,-7.8,7,1.18,.74,.16);for(let l of A)Ue(t,"alloy",[l*4,1,-6],[l*4,1,1],.73),P(t,"carbon",l*5,-4,-1,2.3,3.4,"x");t=e("H15",[0,0,-1],{joint:"扣入 H16，前缘承托 A19、C4"}),Se(t,"graphite",[[-8.9,10,6,2.4,0,.26],[-7,14.6,7.6,2.9,0,.18],[1.4,15,7.9,3,0,.18],[5,12,6,2.6,0,.29],[7.8,6,4,2.3,0,.3]]);for(let l of A){for(let c=0;c<5;c++){let h=-6.6+c*1.69;y(t,"rubber",l*7.19,h,4.93-.26*Math.max(0,h+2.1),2.33,1.64,2.26,.096),y(t,"iron",l*7.24,h+.44,5.75-.26*Math.max(0,h+2.1),1.61,.34,.44,.1)}n(t,l)}L(t,"steel",0,-8.35,0,3.4,2.85,1.2,"y");function n(l,c){W(l,"carbon",[[.4,1],[7.5,.5],[6.5,4.9],[3.1,6.7],[.4,7.8]],c*2.28,.85,.16),W(l,"iron",[[.3,3],[6,2],[5.5,5],[.4,7.8]],c*.7,.66,.12)}t=e("D16",[0,7,2],{inside:!0,joint:"一体成型的双炮，从头框上侧装入"}),y(t,"off",0,4.4,1.8,10,1.4,1.2,.34);for(let l of A)Ue(t,"off",[l*4.55,4.4,1.8],[l*4.91,4.55,7.85],.75,.68,18),P(t,"white",l*4.91,4.55,8.023,.735,.74,"z",.728,32),P(t,"ceramic",l*4.91,4.55,8.426,.727,.114,"z",.636,32),Pe(t,"white",l*4.91,4.55,8.473,.642,.642,.105,24);t=e("A19",[0,-1,5],{inside:!0,joint:"C4 与 D17 之间的红色基体"}),Se(t,"red",[[-7.8,3.4,3.15,8,0,.28],[-5,6.3,3.1,7.58,0,.26],[-3.3,7.45,3.25,7.18,0,.25],[-2.68,8.52,3.4,6.94,0,.25],[-.35,9.85,3.8,6.4,0,.22]]);let r=[[0,-.78,11.05],[1.52,-1.39,10.32],[3.39,-1.45,9.68],[4.75,-.81,8.28],[4.49,-2.52,7.568],[3.3,-3.39,9.21],[2.08,-3.68,10.21],[0,-3.16,11.22]];for(let l of A){let c=r.map(([h,f,u])=>[h*l,f,u]);rn(t,"red",[...c,...c.map(([h,f,u])=>[h,f,u-1.18])],[[0,7,6,1],[1,6,5,2],[2,5,4,3],[8,9,14,15],[9,10,13,14],[10,11,12,13],[0,1,9,8],[1,2,10,9],[2,3,11,10],[3,4,12,11],[4,5,13,12],[5,6,14,13],[6,7,15,14]],26)}Se(t,"red",[[-10.34,2.08,2.01,10.15,0,.19],[-10.127,2.34,2.92,10.15,0,.18],[-9.75,2.68,3.42,10.33,0,.16],[-8.69,2.79,3.86,10.47,0,.17],[-8.1,2.59,3.98,10.36,0,.19],[-6.88,2.01,3.51,9.96,0,.15],[-6.45,1.89,3.08,9.74,0,.15]]),t=e("C4",[0,1.9,9],{inside:!0,joint:"插入 A19 眉线下方"}),y(t,"glass",0,-1.28,9.75,.68,3.96,1.11,.13),Jo(t,"ア","眉檐下方",[0,-.56,11.02],10.3,[0,0,0],()=>{me(t,"black",[[-.31,.69],[.31,.69],[.31,-.986],[0,-.863],[-.31,-.986]],11.121,.034,.007);for(let l of A){let c=Z(t,[0,0,10.61],[0,l*20,0]),h=[[0,.83],[l*5.2,.9],[l*4.88,-1.15],[l*2.27,-2.18],[l*.78,-1.54],[0,-.86]],f=[[l*.98,-.29],[l*4.33,.4],[l*3.92,-.87],[l*2.56,-1.54],[l*1.17,-1.14]];ar(()=>{me(c,"clearEye",h,0,.94,.028),me(c,"glass",f,.526,.16,.025)},0),me(c,"black",h,.492,.047),me(c,"eye",f,.623,.038,.012),me(c,"foilEdge",[[l*1.17,-1.14],[l*2.56,-1.53],[l*3.91,-.87],[l*2.56,-1.34]],.648,.014)}}),t=e("D17",[0,-2.6,13],{joint:"扣入 A19，露出下巴和眼下红边"});for(let l of A){let h=me(t,"snow",[[0,-3.06],[2.24,-3.55],[2.13,-5.14],[1.37,-8.96],[1.03,-8.7],[.85,-6.87],[0,-6.72],[0,-5.47],[1.219,-5.89],[1.219,-5.452],[0,-5.094],[0,-4.56],[1.219,-4.922],[1.219,-4.484],[0,-4.122]].map(([d,m])=>[d*l,m]),11.07,.69,.028),f=h.geometry.attributes.position;for(let d=0;d<f.count;d++)f.setZ(d,f.getZ(d)-l*f.getX(d)*.259+(f.getY(d)+3.2)*.063);h.geometry.computeVertexNormals(),it(t,"white",[[-8.97,1.37,1.69,10.35,10.02],[-8.61,1.44,2.54,10.39,9.14],[-7.9,1.56,3.33,10.46,8.24],[-6.4,1.87,4.23,10.61,7.6],[-5,2.08,4.58,10.77,7.67],[-3.55,2.2,4.7,10.86,7.66]].map(([d,m,p,x,_],b)=>{let g=[[l*m,d,x-.52],[l*p,d+(b===5?1.4:0),_-.7],[l*p,d+(b===5?1.4:0),_],[l*(m+.36*(p-m)),d+(b===5?.19:0),x-(x-_)*.19],[l*m,d,x]];return l===1?g:g.reverse()}),55)}t=e("C5",[0,10,0],{inside:!0,joint:"前后摄影机共用透明导光件"}),W(t,"glass",[[8.35,6.3],[8.2,8.93],[4.8,10.11],[-3.9,9.4],[-9.16,6.65],[-9.24,4.19],[-7.6,4.25],[-3.7,7.7],[5.2,7.9]],0,2.12,.06);for(let l of A){let c=Z(t,[0,l===1?7.87:5.45,l===1?8.33:-9.27],[0,l===1?0:180,0]);me(c,"clearEye",[[-1.14,-1],[1.14,-1],[.94,1],[-.94,1]],0,.21,.04),Jo(c,l===1?"イ":"ウ",l===1?"前端":"后端",[0,0,.13],2.2,[0,0,0],()=>{me(c,"lens",[[-1.11,-.95],[1.11,-.95],[.916,.95],[-.916,.95]],.119,.034,.01),me(c,"ruby",[[-1.11,-.95],[1.11,-.95],[1.076,-.72],[.81,-.81],[-.83,-.81],[-.98,.46]],.14,.012)})}for(let l of A){t=e(l>0?"D19":"D20",[l*11,2,-2],{side:l===1?"左":"右",joint:"与对侧头盔夹住头框和主摄影机"});let u=rt(t,"white",[[-8.75,16.91,18.3,-1.22,0,2.36],[-8.19,17.67,18.79,-1.2,0,2.36],[-5.77,18.66,19.04,-1.11,0,2.39],[-2.87,18.92,19.25,-1.1,0,2.39],[.6,18.41,19.2,-.94,0,2.42],[2.16,17.66,18.55,-1,0,2.39],[2.29,17.24,18.13,-1,0,2.39]],l===1?-89.84:139.5,l===1?40.5:269.84,.89,22,53,(T,S,E,C)=>(C<2?1.52*(1-C*.16)*Math.max(0,1-Math.abs(S+.07)*1.17)**1.65:0)+(C>4?-1.6*(S+.06):0));rt(t,"white",[[.88,16.4,17.65,0],[2.36,16.65,17.28,0],[4.03,15.68,16.28,.1],[5.6,13.91,14.71,0],[7.14,11.49,12.23,-.15],[8.21,8.67,9.45,-.15],[8.98,4.78,5.36,0],[9.21,2.3,2.9,0]],l===1?-89.8:90.2,l===1?89.8:269.8,.8,25,55);let d=Z(t,[l*4.91,4.53,7.66],[-7,15*l,0]);Pe(d,"white",-.16*l,0,-1.97,2.67,2.38,2.16,28),P(d,"off",0,0,.055,1.26,.34,"z",1.09,32),P(d,"rubber",0,0,.316,1.004,.09,"z",.999,30),L(d,"white",0,0,.304,1.289,.947,.181,"z",36);let m=[[4.12,-8.83],[6.37,-8.84],[6.55,-5.35],[6.43,-2.39],[6.32,.73],[6.15,2.04],[4.83,2.08],[4.97,-.61],[4.15,-2.66]],p=Z(t,[0,0,7.46],[0,4.5*l,0]);me(p,"white",m.map(([T,S])=>[l*T,S]),0,2.69,.095);let x=Z(t,[l*7.36,-3.26,6.82],[0,l*25,0]),_=[[-1.69,-4.26],[1.04,-4.39],[1.67,-4.16],[2.02,-2.47],[2.16,.32],[1.98,2.97],[1.48,4.61],[-1.66,4.75]],b=Array.from({length:5},(T,S)=>{let E=3.62-S*1.73,C=.125-.12*Math.abs(S-2),D=.83-.04*Math.abs(S-2),F=.57-.034*Math.abs(S-2);return[[C-D,E-F],[C+D,E-F],[C+D,E+F],[C-D,E+F]]}),g=T=>T.map(([S,E])=>[S*l,E]),v=me(x,"white",g(_),0,1.3,.068,b.map(g)),M=v.geometry.attributes.position;for(let T=0;T<M.count;T++){let S=M.getY(T);M.setZ(T,M.getZ(T)-.34*Math.max(0,S-.24)-.085*Math.max(0,-S-1.4))}v.geometry.computeVertexNormals(),W(t,"white",[[1.68,1.36],[3.65,1.38],[4.21,-2.7],[3.56,-6.98],[3.4,-7.56],[1.92,-7.59]],l*7.084,1.34,.084),W(t,"white",[[2.35,1.1],[4.39,1.17],[5.34,-2.84],[5.17,-6.21],[4.37,-7.21],[1.5,-7.6]],l*8.02,1.05,.1),W(t,"white",[[.85,.12],[7.77,-.81],[9.29,1.62],[7,4.55],[1,3.6]],l*5.29,1.92,.08),W(t,"white",[[3.15,-7.1],[8.15,-8.2],[7.63,-8.87],[3.1,-8.51]],5.42*l,1.9,.066),Ve(u,[l*8.97,-1.69,-4.67],[0,l*106,0],2.13,.269,.238,{wall:"seam",floor:"graphite",radius:.037}),re(t,"え",l===1?"左后盔缝上方":"右后盔缝上方",[l*8.7,-.825,-4.67],1.93,[1,111*l,0],{base:["white"]})}t=e("D14",[0,15,-2],{joint:"覆盖 C5，保留两端摄影窗"});let s=[[9.42,6.43],[8.69,10.82],[6.23,11.9],[2.65,12],[-2.65,11.2],[-5.32,10.34],[-9.45,7.78],[-9.83,3.67],[-6.58,3.31],[-5.74,5.23],[-3.71,8],[4.9,8],[6.2,6.37]];for(let l of A)W(t,"white",s,l*1.7,.82,.074);W(t,"snow",[[9.03,9.27],[8.72,10.85],[6.22,11.9],[2.65,12],[-2.62,11.24],[-5.22,10.41],[-9.52,7.78],[-9.54,6.83],[-4,9.27],[3.7,10.41]],0,3.28,.1),y(t,"white",0,6.42,8.62,3.4,.51,1.6,.1),y(t,"white",0,3.98,-9.05,3.6,.58,1.86,.12),t=e("D18",[0,5,13],{joint:"横跨双眼上沿，中央为天线座"});let o=[[0,4.21,10.62],[3.1,3.31,9.51],[6.14,1.42,8.13],[6.08,.65,8.97],[3,.144,11.57],[0,-.081,12.61]];for(let l of A){let c=o.map(([u,d,m])=>[u*l,d,m]),h=c.map(([u,d,m])=>[u,d-.31,m-1.37]),f=[...c,...h];rn(t,"snow",f,[[0,5,4,1],[1,4,3,2],[7,10,11,6],[8,9,10,7],[3,4,10,9],[4,5,11,10],[1,2,8,7],[0,1,7,6],[2,3,9,8]],24)}t=e("D15",[0,10,16],{joint:"一体固定天线，中央压入 D18"});for(let l of A){let c=[[l*.7,4.52,10.3],[l*1.56,2.62,10.7],[l*13.65,11.95,9.42],[l*13.58,12.19,9.46]],h=[[l*.72,4.53,11.64],[l*1.55,2.69,11.99],[l*13.63,11.95,9.73],[l*13.6,12.15,9.73]];rn(t,"snow",[...c,...h,[l*1.11,3.61,12.09],[l*13.62,12.05,9.79]],[[0,1,2,3],[4,8,9,7],[8,5,6,9],[4,0,3,7],[1,5,6,2],[0,1,5,4],[2,3,7,6]])}y(t,"white",0,4,10.22,3.35,2.9,2.55,.25),t=e("A18",[0,10,22],{joint:"压住 D15 中央基座"});let a=[[-1.24,6.22,11.3],[1.24,6.22,11.3],[2.14,2.5,12.44],[0,.49,12.87],[-2.14,2.5,12.44]];rn(t,"red",[...a,[0,2.42,13.81],...a.map(([l,c,h])=>[l*.97,c,h-1.63])],[[0,5,1],[1,5,2],[2,5,3],[3,5,4],[4,5,0],[6,7,8,9,10],[0,1,7,6],[1,2,8,7],[2,3,9,8],[3,4,10,9],[4,0,6,10]]);for(let l of fe.head.parts){if(["G6","H14","H12"].includes(l.raw))continue;let c=l.node,h=Z(c);h.add(...c.children.filter(f=>f!==h)),h.scale.y=.933,h.position.y=.804;for(let f of l.markings)f.parent===c&&(f.parent=h)}}function rc(){vl(),Rl(),na.length=0,ic(),tc(),nc(),ec(),Ql(),Kl(),Jl(),Wl(),ql(),$l(),Xl(),Pl();let i=bl(),e=new Vt;for(let t of qt)e.add(t.node);return{root:e,stats:i}}function sc(){let i=new Vt,e=n=>{let r=Z(i);return r.name=n,r},t=e("head");Pe(t,"white",0,168,0,10,11.5,10.1),y(t,"white",0,164,3,18,12,15,1.1),y(t,"white",0,175,2,4,10,17,1),P(t,"graphite",0,158,0,5.5,8),t=e("chest"),Se(t,"blue",[[137,36,27,1],[147,40,30,3],[157,38,21,-1]]),y(t,"red",0,129,0,31,18,23,2),y(t,"yellow",0,156,4,19,6,17,1),y(t,"blue",0,134,15,12,25,12,1),t=e("waist"),y(t,"white",0,110,0,42,22,33,2),y(t,"white",0,107,16,10,25,7,1),t=e("backpack"),y(t,"graphite",0,141,-16,28,27,13,1.5);for(let n of A){let r=n===1?"left":"right";t=e(r+"-arm"),y(t,"white",n*27,149,0,16,15,20,.85),y(t,"white",n*28,136,0,11,20,13,.9,[0,0,n*8]),y(t,"white",n*31,114,2,13,22,14,1,[-7,0,n*7]),Pe(t,"graphite",n*30,126,1,6),y(t,"graphite",n*33,94,5,11,14,14,1.8),t=e(r+"-leg"),Ue(t,"white",[n*19,72,0],[n*12,105,0],7.5,10.8,16),Pe(t,"off",n*19,70,0,7.9),Ue(t,"white",[n*27,18,-2],[n*19,70,-.5],8.4,9.6,16),Pe(t,"white",n*21,55,-.6,11.6,16,12),t=e(r+"-foot");let s=Z(t,[n*27,0,-3],[0,n*8,0]);y(s,"white",0,13,2,21,11,20,1),Se(s,"red",[[0,24,42,9],[6,22,38,8]]),Se(s,"white",[[6,22,38,8],[12,19,24,2]])}return i.children.forEach((n,r)=>n.traverse(s=>{s.isMesh&&(s.userData.p={group:n.name,key:"block-"+r,idx:1e3+r},s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere(),s.geometry.index&&(s.geometry=s.geometry.toNonIndexed()),s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere())})),i}var oa=["head","chest","backpack","right-arm","left-arm","sabers"],aa=["waist","right-leg","left-leg","right-foot","left-foot"],$d=[["核心战机","7–8",["core"],[29,25],"将两侧发动机罩装入机身。按滑槽收起主翼，再翻折机翼和机鼻。座椅转向后，驾驶舱朝向胸前。","fold"],["胸部与背包","8–9",["chest","backpack"],[26,9],"左右风道各装三片黄色格栅。先把短轴嵌入联动片，再合拢前后蓝甲，最后扣上背包。","vents"],["头部","10",["head"],[18,4],"先夹合头框，压入眼件、面罩和摄影机。两半头盔锁住内构后，最后装帽檐、天线和额心红饰。","head"],["右臂","10–11",["right-arm"],[-43,5],"上臂与前臂靠两根横轴连接。把四枚 I11 分别装到指根上，注意食指和其余三指的分件。","rightElbow"],["左臂","11",["left-arm"],[39,5],"按机体自身方向识别左臂。左肘改用 I1、I4，手指末节为四枚 I10。","leftHand"],["上半身合装","14",oa,[18,5],"把肩甲内架嵌入 F13，再将两臂、头部装到胸部。两支 D3 剑柄插入背包的左右剑座。","leftArm"],["双脚","14–15",["right-foot","left-foot"],[25,19],"脚底双环朝下。前后掌连杆与脚尖分段装入，最后合上踝部护圈与圆盖。","leftCuff"],["右腿","15",["right-leg","right-foot"],[-34,4],"将两段腿架装入 J15、J16，再按顺序套入大腿和胫骨外甲。最后合上膝甲与腿肚。","rightKnee"],["左腿","16",["left-leg","left-foot"],[34,4],"左腿用 J13、J14 和 F7、F8。腿肚后侧形成纵向接缝，膝甲下缘保留两处开口。","leftKnee"],["腰部与裙甲","17",["waist"],[26,10],"合拢髋框并压住软套。前中甲中的红色耐热装置可向内翻，前、后、侧共六片裙甲分开安装。","heat"],["下半身合装","17",aa,[23,6],"左右髋销从两侧插入腰架。将裙甲放回大腿上方，核对两脚的前后方向。","skirt"],["上下机体合体","18",[...oa,"core",...aa],[22,7],"将折叠的核心块插入腰座，机鼻向下、座舱朝前。上半身从上方合入，蓝色翻盖位于座舱前。","combine"],["光束步枪","18–19",["rifle"],[64,13],"先把枪机和握把装在一起，再套上带观察窗的护罩。枪管、瞄准镜和黄色镜片从前方装入。","scope"],["步枪下挂组件","19",["rifle","napalm"],[67,7],"将两件双联件放入筒身，合上四孔前盖，再用 G13 连接步枪下方的接口。","scope"],["超级火箭筒","19",["bazooka"],[-70,9],"用 K19 接合前后两段白色炮筒。后部弹仓容纳 K21，再安装肩托、后部喷管和上方瞄具。","bazGrip"],["光束标枪","19",["javelin","sabers"],[44,6],"从背包取下一支 D3 剑柄接到长柄末端。透明球由两半合成，顶部装一枚长刃和三枚短刃。",""],["高达流星锤","20",["hammer"],[25,8],"两半锤体合拢后装上九枚锤刺。塑料链的两端分别用接环连接握把和锤体。",""],["盾牌","20",["shield"],[18,5],"先在白色基板装入观察窗滑盖，再扣上红色盾面和黄色徽章。背面的滑座连接握把与腕架。","visor"],["装备与展示","20–22",null,[17,6],"选择手持装备，也可把盾牌移到背部。手册的展示转接件和两枚站姿人偶在“展示附件”中单独查看。",""]],Yn=$d.map(([i,e,t,n,r,s],o)=>{let a=Math.floor(parseInt(e)/2)+1;return{num:o+1,name:i,pages:e,page:a,groups:t,angle:n,note:r,driver:s,url:et+"#page="+a}}),ft=i=>Yn[i-1],oc=i=>ft(i)?.groups?.length===1?ft(i).groups[0]:"full",ac=oa,lc=aa,on={head:["头部转向","正视","左转"],hatch:["驾驶舱翻盖","闭合","翻开"],shutter:["舱门滑盖","闭合","上推"],vents:["进气格栅","收拢","打开"],fold:["战机折叠","飞行","核心块"],canopy:["透明舱盖","闭合","滑开"],missiles:["发射舱盖","收起","掀起"],heat:["耐热装置","闭合","内翻"],skirt:["前裙甲","放下","抬起"],sideSkirt:["侧裙甲","放下","抬起"],rearSkirt:["后裙甲","放下","抬起"],combine:["上下机体","合体","分离"],visor:["盾牌观察窗","通透","遮挡"],hooks:["背面双挂钩","收起","转出"],rail:["盾牌滑座","上端","下端"],shieldGrip:["盾牌握把","伸出","折回"],brace:["腕架卡块","伸出","折回"],grip:["步枪前握把","竖直","侧转"],scope:["圆形瞄准镜","正上","侧转"],rackClip:["枪身挂扣","收起","翻出"],bazGrip:["火箭筒握把","放下","侧倾"],bazClip:["收纳扣","收起","翻出"],sight:["尾部支架","立起","收平"]},vi={head:["head"],chest:["hatch","shutter","vents"],core:["fold","canopy","missiles"],waist:["heat","skirt","sideSkirt","rearSkirt"],shield:["visor","rail","shieldGrip","brace","hooks"],rifle:["scope","grip","rackClip"],bazooka:["bazGrip","bazClip","sight"]};for(let i of["right","left"]){let e=i==="right"?"右":"左";for(let[t,n,r,s]of[["Arm","臂外展","放下","抬起"],["Elbow","肘","伸展","屈曲"],["Hand","手","握拳","张开"],["Twist","前臂旋转","原位","旋转"],["Knee","膝","伸展","屈曲"],["Toe","脚尖","平放","上抬"],["Heel","后跟","平放","抬起"],["Cuff","踝部护圈","放下","抬起"]])on[i+t]=[e+n,r,s];vi[i+"-arm"]=[i+"Elbow",i+"Hand",i+"Arm",i+"Twist"],vi[i+"-leg"]=[i+"Knee"],vi[i+"-foot"]=[i+"Cuff",i+"Toe",i+"Heel"]}var Cs={rifle:"光束步枪",napalm:"步枪＋下挂组件",bazooka:"超级火箭筒",saber:"单把光束军刀",dual:"双持光束军刀",javelin:"光束标枪",hammer:"高达流星锤",none:"不持武器"},Rs={arm:"左臂",back:"背部",none:"卸下"};var Is={plain:[0],foil:[0,1],sticker:[0,1,2],transfer:[0,1,3],guide:[0,1,2,3]};function Ps(){return{view:"full",part:"",only:!1,hidden:new Set,detach:new Set,spread:new Set,motions:{},explode:0,mode:"solid",gear:!0,weapon:"rifle",carry:"hand",shield:"arm",decals:"guide",effects:"auto",light:0,metal:!1,stand:!0,step:0}}function an(i){let e=De[i.part],t=!!(i.only&&e),n=t?fe[e.group]:fe[i.view],r=t?0:+i.step||0,s=ft(r)?.groups,o=!!(n||s&&r!==12&&r!==6&&r!==11),a={...i.motions},l=n?.key==="core"||r===1;l||(a.fold=100),a.fold>0&&(a.canopy=0,a.missiles=0);let c=r===16?"javelin":i.weapon,h=!!(n||s||!i.gear||i.mode==="frame"),f=!h&&i.shield==="arm"&&c!=="dual",u=!h&&i.shield==="back",d=c==="rifle"||c==="bazooka"?i.carry:"hand",m=!h&&d==="hip",p=!h&&d==="shield"&&c==="rifle"&&(f||u);if(f&&(a.leftTwist=100,a.leftArm??(a.leftArm=7),a.brace=a.shieldGrip=0),u&&(a.shieldGrip=100,a.brace=0),(m||p)&&(a.rackClip=p?0:100,a.bazClip=100),!h&&d==="hand"){let b={rifle:[6,16],napalm:[6,16],bazooka:[22,25],saber:[10,12],dual:[10,12],javelin:[18,24],hammer:[6,0]}[c];b&&(a.rightArm??(a.rightArm=b[0]),a.rightElbow??(a.rightElbow=b[1])),c==="dual"&&(a.leftArm??(a.leftArm=10),a.leftElbow??(a.leftElbow=12))}let x=n?null:s||!i.gear?[]:[...f||u?["shield"]:[],"sabers",...c==="napalm"?["rifle","napalm"]:[c]];return{active:e,only:t,focus:n,step:r,list:s,free:o,values:a,openCore:l,weapon:c,noArm:h,armShield:f,backShield:u,hipCarry:m,onShield:p,carry:d,currentArms:x}}function Ds(i){let e=an(i);if(e.only)return[];if(e.focus)return vi[e.focus.key]||[];if(e.step===2)return vi.chest;if(e.step===7)return["rightCuff","leftCuff","rightHeel","leftHeel","rightToe","leftToe"];if(e.step===14)return["scope","grip"];let t=[];return(e.step===12||!e.list)&&t.push("combine"),e.step!==11&&t.push("head","hatch","shutter","vents","rightElbow","leftElbow","rightArm","leftArm"),e.step!==6&&t.push("skirt","heat","rightKnee","leftKnee","sideSkirt","rearSkirt","rightCuff","leftCuff","rightToe","leftToe","rightHeel","leftHeel"),e.step!==11&&t.push("rightHand","leftHand"),e.noArm||((e.armShield||e.backShield)&&t.push("visor","rail"),(e.weapon==="rifle"||e.weapon==="napalm")&&t.push("scope","grip"),e.weapon==="bazooka"&&t.push("sight")),t}function qd(i){let{values:e,weapon:t,armShield:n,backShield:r,onShield:s,hipCarry:o,free:a}=i,l=(e.rail||0)*.1639,c=r?qe(0,148.91,-39.2,0,180,-35.82).multiply(ot(0,l,0)):Yl(1,e).multiply(qe(0,l,-15.74,0,180,0));if(a)return{shield:ot(0,0,0)};let h=ra(-1,e),f=ra(1,e),u=(g,v)=>g.clone().multiply(Gt(84.6,-v*12,0,"XYZ")).multiply(ot(0,-13.48,0)),d=h.clone().multiply(Gt(97.5,-11,0,"XYZ")),m=h.clone().multiply(Gt(104,32,0,"XYZ")),p=h.clone().multiply(Gt(-5.23,0,-21)),x=h.clone().multiply(Gt(77.1,0,4.8,"XYZ")).multiply(ot(0,-60.81,0));o&&(d=qe(8.61,103.14,-25.53,0,90,0),m=qe(13.03,100.26,-26.53,0,90,0)),s&&(d=c.clone().multiply(qe(6.7,30.42,-7.28,90,0,-90,"XYZ")));let _=u(h,-1),b=u(f,1);return{rifle:d,napalm:d,bazooka:m,hammer:p,javelin:x,shield:c,R:_,L:b}}var Yd=i=>i==="saber"||i==="dual",la={head:[0,64,6],chest:[0,25,3],core:[49,0,40],backpack:[-52,36,-33],"left-arm":[57,13,-5],"right-arm":[-51,9,-8],waist:[0,-14,6],"right-leg":[-23,-53,2],"left-leg":[23,-53,2],"right-foot":[-27,-80,8],"left-foot":[27,-80,8],shield:[101,-11,10],rifle:[-106,6,19],napalm:[-111,-20,12],bazooka:[-113,2,-3],javelin:[-108,12,14],hammer:[-108,-17,15],sabers:[-52,48,-34]};function Zd(i,e,t,n){let{focus:r,only:s,values:o,openCore:a,step:l,free:c}=t,h=!!r||s,f=e.explode/100,u=h?[0,0,0]:la[i.key]||i.dir;l===2&&i.key==="chest"&&(u=[0,0,19]),l===14&&(u=[0,i.key==="rifle"?9:-14,0]),l===16&&(u=[0,0,0]);let d=h?0:(o.combine||0)*.01,m=ac.includes(i.key)||i.gear?41*d:lc.includes(i.key)?-12*d:0,p=i.node.matrix.copy(ot(u[0]*f,u[1]*f+m,u[2]*f));i.key.endsWith("-foot")&&!h&&l!==7&&p.multiply(jl(i.key==="right-foot"?-1:1,o)),!a&&i.key==="core"&&p.multiply(Gl()),!h&&n[i.key]&&p.multiply(n[i.key]),!h&&i.key==="napalm"&&l!==14&&n.napalm==null&&n.rifle&&p.multiply(n.rifle),i.key==="sabers"&&p.copy(ot(0,m,0)),i.node.matrixWorldNeedsUpdate=!0;let x=s?t.active.group===i.key:r?r===i:t.list?t.list.includes(i.key):i.gear?t.currentArms.includes(i.key):!i.extra;i.key==="sabers"&&r?.key==="javelin"&&!s&&(x=!0),!c&&i.gear&&e.mode==="frame"&&(x=!1),i.node.visible=!!x}function jd(i,e,t,n){let r=i.index===1?-1:1,s=e.explode/100,o=ot(0,0,0),a=!0;if(t.only)return{show:a,m:o};if(t.focus?.key==="sabers")o=qe(r*8.21,0,0,0,0,-r*3),e.mark&&o.multiply(ot(0,26.44,0)).multiply(Gt(180,0,0));else if(t.step===16||t.focus?.key==="javelin")a=r===-1&&!i.effect,o=ot(0,-13*s,0);else if(!t.noArm&&(r<0?Yd(t.weapon)||t.weapon==="javelin":t.weapon==="dual")){let c=t.weapon==="javelin";c&&i.effect&&(a=!1),o=ot(...(c?la.javelin:[r*104,8,12]).map(h=>h*s)).multiply(c?n.javelin:r<0?n.R:n.L)}else i.effect&&(a=!1),o=ot(...la.sabers.map(c=>c*s)).multiply(qe(...fr(r),4,0,-15*r,"ZXY")).multiply(ot(0,26.44,0)).multiply(Gt(180,0,0));return{show:a,m:o}}function dr(i){let e=an(i),t=qd(e),{only:n,focus:r,active:s,step:o,values:a,free:l}=e,{mode:c,hidden:h,detach:f,spread:u,decals:d}=i,m=x=>x.parts.some(_=>_.inside),p=i.explode/100;for(let x of qt){Zd(x,i,e,t);let _=c==="frame"&&(m(x)||!l);for(let b of x.parts){if(!b.node)continue;let g=!_||b.inside;b.support&&(g=e.openCore&&i.stand&&!a.fold&&c!=="frame"),(o===4||o===5)&&(g=g&&b.step<=o),b.effect&&i.effects==="hide"&&(g=!1);let v=b.rest;if(x.key==="sabers"){let E=jd(b,i,e,t);v=E.m,g=g&&E.show}h.has(b.key)&&(g=!1),n&&(g=s===b),b.node.visible=!!g;for(let E of b.node.children){let{layer:C,placement:D}=E.userData;E.visible=(Is[d]||Is.guide).includes(C)&&!(i.peel&&D&&D===i.mark)}let M=b.node.matrix.identity();ur(M,b.motion,a);let T=u.has(x.key)||b.effect&&i.effects==="spread",S=n?0:Math.max(T?1:0,r||o===16?p:.46*Math.max(0,p*2.55-1.55));!n&&f.has(b.key)&&(S=Math.max(1.16,S+.72)),S&&M.premultiply(ot(...b.dir.map(E=>E*S))),M.premultiply(v),b.node.matrixWorldNeedsUpdate=!0}}return e}var $t=i=>!!(i?.node?.visible&&fe[i.group].node.visible);var Lt=[{name:"确认套件版本",tag:"说明书 557",icon:"book",angle:[19,6],text:"先锁定 2008 年发售的 MG 1/100 Ver.2.0。核对封面、板件表与同版素组，排除其他版本的装甲分色和刻线。",hint:"557 是说明书库编号，封面印有 0155520，目录品番为 2028924。再版条码变化不作为换模依据。",sources:["manual","bandai","plain"],panels:[["refs","查看取材记录"],["guide","打开原说明书"]]},{name:"按图拆分零件",tag:"板件与实例",icon:"tree",angle:[39,14],preset:{view:"head",explode:92},text:"把板件表和每步的引线交叉核对。每个实体分配一个实例键，重复件按机体左右或安装次序区分。试着点选露出的天线。",hint:"头部有 16 件。D15 是 V 形天线，两端与中段作为一件移动，额心的红色 A18 单独拆装。贴纸附着在塑料件上。",sources:["pdf","parts"],panels:[["ledger","板件统计"],["antenna","查看 D15"]]},{name:"建立比例草模",tag:"毫米坐标",icon:"ruler",angle:[0,0],study:!0,preset:{gear:!1,decals:"plain"},text:"按 18.0 米的设定头顶高除以 100，先定足底和头顶两条基准线。将末页示意图换算到毫米坐标，用简单体块检查肩、髋、膝和踝。",hint:"180 mm 是推算值，量到头顶白色护罩，排除天线、剑柄和支架。可切换正面、侧面和背面检查体块。",sources:["pdf","scale"],panels:[["ortho","三视图对照"]]},{name:"搭建内架与关节",tag:"局部轴心",icon:"joint",angle:[39,6],preset:{mode:"frame",gear:!1,decals:"plain"},text:"分开建立大腿、膝框、小腿与脚掌。把两根膝轴分别放进局部坐标，再让脚掌跟随小腿，避免每次调整都累积旋转误差。",hint:"以左腿的 J13、J14 为例。调节屈膝时，两段铰链依次作用。角度是按图估算的演示范围，活塞和接合面已简化。",driver:"leftKnee",sources:["parts","plain"],panels:[["side","观察侧面"],["ortho","对照外甲"]]},{name:"制作装甲与开口",tag:"实体网格",icon:"cube",angle:[28,7],preset:{view:"head",decals:"plain"},text:"用多层横截面收出头盔的圆弧，在两侧分别留出通风孔。面罩按轮廓做出双开口，黑色内框和红色内衬另建实体。",hint:"展开后检查外壳厚度、留白和内外侧。切到线框，可看见曲面细分和面罩边界。每个零件都有独立的装配方向。",sources:["photo","parts"],panels:[["burst","拆开头盔"],["mesh","查看线框"]]},{name:"实拍比对与修形",tag:"固定机位",icon:"compare",angle:[33,6],preset:{view:"head",decals:"guide"},text:"在相同方向复拍三维模型。先排除姿势与透视差，再修正面罩折角、下巴位置和腿部接缝。换到侧后方检查改动。",hint:"对照窗口保留修改前后的渲染。整机三视图固定比例，局部图按相同画幅重新取景。没有同版实测尺寸，不能据此推算实体公差。",sources:["photo","bench","cockpit"],panels:[["compare","查看修形前后"],["ortho","整机对照"]]},{name:"验证收纳机构",tag:"核心战机",icon:"fold",angle:[32,23],preset:{view:"core",stand:!1},text:"先核对展开和收纳两端，再补入中间位置。机翼先滑入再折叠，机鼻收起时座椅换向，尾翼折入核心块。",hint:"把滑杆停在一半，换到侧后方检查连杆。收纳前需合上舱盖并卸下透明支架。此处为联动示意，内部仍有重叠。",sources:["joint","cockpit"],driver:"fold",panels:[["back","观察背面"],["mechanism","更多机构"]]},{name:"调材质与贴花",tag:"表面处理",icon:"finish",angle:[-19,8],preset:{view:"chest",decals:"guide"},text:"从素组开始，分别加上头部箔贴、标记贴与干转印。核对肩甲前后、武器两面和盾背的方向。比较无色标枪和透明粉红剑刃时，固定视角、改变灯位，检查切面的高光和透底。",hint:"透明件按最前表面近似叠色，没有模拟多层折射。细小警告字以线块示意。金属反射为展示选项。",sources:["plain","pdf"],panels:[["marks","贴纸核对"],["recheck","修订前后"],["blade","光束军刀"],["spear","透明标枪"],["finish","外观设置"]]},{name:"总装与复核",tag:"整机检查",icon:"check",angle:[23,9],preset:{explode:53},text:"合拢 3D 模型，核对两支剑柄、腕架、后腰挂点和盾牌，再用拆解滑杆检查各组的去向。点选任意零件即可追到装配页。",hint:"清单包含 364 个带板号实例、1 条塑料链和 2 个接环。替换装备、支架及人偶按需显示。内构卡扣、链节和人偶细节经过简化。",sources:["joint","pdf"],panels:[["assembled","合拢检查"],["report","查看复核说明"]]}],cc=[["A",33,"多色外甲与战机"],["B",8,"蓝色胸甲及机头"],["C",11,"透明件与支架"],["D",25,"白甲、武器与人偶"],["E",38,"四肢及裙甲"],["F",22,"肩、腿和足部"],["G",23,"深色外装与下挂组件"],["H",52,"头、胸、腰和战机内构"],["I",57,"上肢、背包与盾牌内构"],["J",50,"腿、足内架"],["K",22,"步枪与火箭筒"],["PC",8,"PC-202 软套"],["HM-1",13,"流星锤"],["SB1",2,"透明粉红剑刃"],["POM",3,"塑料链与接环，无板号"]],ca=[{key:"head",title:"面罩和下颏",note:"初版面罩上沿过于尖折，下巴遮住颈座。重排面罩截面并抬高下颏，保留帽檐下的眼部留白。",paths:["head-0_0","head-33_6","head-90_0","head-180_8"],views:["正面","斜前","侧面","背面"],source:"photo"},{key:"leg",title:"小腿前缘与膝甲",note:"初版 G8 的深色面穿出白色前甲。把主体移至 F12 后侧，重做侧边开口，收紧胫骨下段的轮廓。",paths:["left-leg-0_0","left-leg-33_4","left-leg-90_0","left-leg-180_0"],views:["正面","斜前","侧面","背面"],source:"plain"},{key:"foot",title:"脚跟与踝部",note:"后跟框架穿过 F3 的上缘。调整 J24 后跟铰链和上甲的相对高度，再检查仰视方向的双环。",paths:["left-foot-0_1","left-foot-36_12","left-foot-95_2","left-foot-184_11","left-foot-8_-87"],views:["正面","斜前","侧面","背面","足底"],source:"cockpit"},{key:"chest",title:"格栅与领口",note:"风道支架在蓝甲外露。沿 B8 开口后移内衬，收窄领口间隙，再检查舱盖和格栅的高度。",paths:["chest-0_0","chest-26_15","chest-90_0","chest-171_21"],views:["正面","斜前","侧面","斜后"],source:"bench"}];var ln={front:[0,0],left:[90,0],right:[-90,0],side:[90,0],rear:[180,0],top:[0,89.9],bottom:[0,-89.9],hero:[24,9]};function pr(i,e){return new Le().makeRotationX(e*ke).multiply(new Le().makeRotationY(-i*ke))}function Ls(i,e,t){let n=i.center,r=pr(i.yaw,i.pitch).multiply(new Le().makeTranslation(-n.x,-n.y,-n.z)),s=i.scale;return{matrix:r,scale:s,dx:e/2+i.x,dy:t/2+i.y,w:e,h:t}}function Jd(i,e=0,t=0,n=null,r=!1){let s=new yt,o=pr(e,t),a=new Le,l=pe(),c=new yt;i.updateMatrixWorld(!0),i.traverseVisible(f=>{if(!(!f.isMesh||n&&!n(f.userData.p)))if(a.multiplyMatrices(o,f.matrixWorld),r){let u=f.geometry.attributes.position;for(let d=0;d<u.count;d++)s.expandByPoint(l.fromBufferAttribute(u,d).applyMatrix4(a))}else s.union(c.copy(f.geometry.boundingBox).applyMatrix4(a))});let h=s.getCenter(pe()).applyMatrix4(o.clone().invert());return{box:s,size:s.getSize(pe()),center:h}}function hc(i,e,t,n=[0,0],r=.88,s=[0,0,0,0],o=null,a=!0){let[l,c]=n,[h,f,u,d]=s,{size:m,center:p,box:x}=Jd(i,l,c,o,a),_=Math.max(.001,Math.min((t-f-d)/Math.max(.1,m.y),(e-h-u)/Math.max(.1,m.x))*r);return{center:p,x:(h-u)/2,y:(f-d)/2,yaw:l,pitch:c,scale:_,box:x}}function Mi(i,e,t,n){let r=e.clone().sub(i.center).applyMatrix4(pr(i.yaw,i.pitch));return[r.x*i.scale+i.x+t/2,-r.y*i.scale+i.y+n/2,r.z]}function mr(i,e,t,n,r=1,s=[0,0]){if(n==="rotate"&&(i.yaw=(i.yaw+540-e*.42)%360-180,i.pitch=Pt(i.pitch+t*.38,-89.95,89.95)),n==="pan"&&(i.x+=e,i.y+=t),n==="zoom"){let o=i.scale;i.scale=Pt(i.scale*r,.12,4e3),i.x=s[0]+(i.x-s[0])*i.scale/o,i.y=s[1]+(i.y-s[1])*i.scale/o}return i}var gr=[19,6],Ut=(i,e=0,t=100)=>Pt(Number(i)||0,e,t),ua=()=>({...Ps(),tab:"parts",mark:"",filter:"all",context:!1,macro:!1,peel:!1,recheck:0,flow:0,study:!1,query:"",expanded:"",angle:gr,engine:"auto",grid:!0,measure:!1,modal:"",tool:"",compare:"head",compareAngle:0,ortho:0}),bi=(i,e)=>Object.prototype.hasOwnProperty.call(i,e);function Zn(i,e){let t={engine:i.engine,grid:i.grid};Object.assign(i,ua(),t,e)}function Ft(i,e,t=!1){let n=fe[e],r={metal:i.metal,decals:i.decals,light:i.light,weapon:i.weapon,shield:i.shield,carry:i.carry,gear:i.gear,stand:i.stand},s=t?{hidden:i.hidden,spread:i.spread,detach:i.detach,motions:i.motions,mode:i.mode,effects:i.effects}:{};Zn(i,{...r,...s,view:n?e:"full",expanded:n?e:"",angle:n?.angle||gr})}function xr(i,e=lr,t=!0){let n=pt(e);if(!n)return;let r=t&&i.mark?{filter:i.filter,query:i.query,context:i.context,macro:i.macro}:{};Zn(i,{...r,tab:"marks",mark:n.key,view:n.group,stand:!1,effects:"hide",angle:n.readingAngle||[0,0],metal:i.metal,light:i.light})}function jn(i,e){let t=ft(e);t&&Zn(i,{tab:"steps",step:e,view:oc(e),angle:t.angle,decals:i.decals,metal:i.metal,light:i.light,weapon:i.weapon,shield:i.shield,carry:i.carry})}function Si(i,e){let t=Lt[e-1];t&&Zn(i,{tab:"flow",flow:e,study:!!t.study,measure:!!t.study,angle:t.angle,...t.preset})}function fa(i){i.weapon==="dual"&&i.shield==="arm"&&(i.shield="back"),(i.carry==="shield"&&(i.weapon!=="rifle"||i.shield==="none")||i.carry==="hip"&&!["rifle","bazooka"].includes(i.weapon))&&(i.carry="hand")}function da(i){return pt(i.mark)?.readingAngle||fe[i.view]?.angle||ft(i.step)?.angle||Lt[i.flow-1]?.angle||gr}var cn=(i,e,t)=>e.includes(i)?i:t,Kd=i=>Ut(i,-85,85);function ha(i,e){let t=i.get(e)||"";if(bi(ln,t))return ln[t];if(/^-?[0-9.]+,-?[0-9.]+$/.test(t)){let[n,r]=t.split(",");return[Ut(n,-180,180),Ut(r,-89.9,89.9)]}}function pa(i){let e=new URLSearchParams(i),t=ua(),n=e.get("view"),r=e.get("part");if(e.has("flow")&&Lt[+e.get("flow")-1]?Si(t,+e.get("flow")):e.has("step")&&ft(+e.get("step"))&&jn(t,+e.get("step")),bi(fe,n)?(t.view=n,t.angle=fe[n].angle,!t.flow&&!t.step&&(t.expanded=n)):n==="frame"?t.mode="frame":e.has("effects")&&!e.has("weapon")&&!e.has("step")&&!e.has("flow")&&!r&&!e.has("view")&&e.get("effects")==="spread"&&Ft(t,"sabers"),r&&bi(De,r)){let o=De[r];!n&&!t.step&&!t.flow&&Ft(t,o.group),t.part=r,t.only=e.get("only")==="1",t.only&&!n&&(t.angle=fe[o.group].angle)}for(let o of["gear","metal","stand","grid","measure"])e.has(o)&&(t[o]=!["0","false","off","hide"].includes(e.get(o)));t.mode=cn(e.get("mode"),["frame","wire","solid"],t.mode),t.weapon=cn(e.get("weapon"),Object.keys(Cs),t.weapon),t.shield=cn(e.get("shield"),Object.keys(Rs),t.shield),t.carry=cn(e.get("carry"),["hand","hip","shield"],t.carry),fa(t),t.decals=cn(e.get("decals"),Object.keys(Is),t.decals),t.effects=cn(e.get("effects"),["auto","hide","spread"],t.effects),t.engine=e.get("engine")==="software"?"software":"auto",t.light=Kd(e.get("light")),e.has("explode")&&(t.explode=Ut(e.get("explode"))),t.angle=ha(e,"angle")||ha(e,"view")||t.angle;let s=e.get("driver")||ft(t.step)?.driver||Lt[t.flow-1]?.driver||Ds(t)[0];e.has("motion")&&bi(on,s)&&(t.motions[s]=Ut(e.get("motion")));for(let o of Object.keys(on))e.has(o)&&(t.motions[o]=Ut(e.get(o)));for(let o of["detach","hidden","spread"])for(let a of(e.get(o)||"").split(","))bi(o==="spread"?fe:De,a)&&t[o].add(a);if(t.part&&t.only&&t.hidden.delete(t.part),e.has("search")&&(t.query=e.get("search").slice(0,64)),pt(e.get("mark"))){let o=t.query;xr(t,e.get("mark")),t.macro=e.get("macro")==="1",t.context=!t.macro&&e.get("context")==="1",t.peel=e.get("peel")==="1",t.angle=ha(e,"angle")||t.angle,t.query=o,t.mode=e.get("mode")==="wire"?"wire":"solid",t.filter=cn(e.get("filter"),["all","1","2","3"],"all")}return t.tool=cn(e.get("tool"),["gear","motion","finish","camera"],""),t.mark&&!["camera","finish"].includes(t.tool)&&(t.tool=""),t.recheck=e.has("pair")?Math.round(Ut(e.get("pair"),0,St.length-1)):Es(t.mark),t.modal=cn(e.get("panel"),["recheck","help","refs","ledger","compare","ortho","report","guide"],""),t}function ma(i,e=null){let t=new URLSearchParams,n=ua();i.mark&&(t.set("mark",i.mark),xr(n,i.mark),i.macro&&t.set("macro","1"),i.context&&t.set("context","1"),i.peel&&t.set("peel","1"),i.filter!=="all"&&t.set("filter",i.filter)),i.flow&&(t.set("flow",i.flow),Si(n,i.flow)),i.step&&(t.set("step",i.step),jn(n,i.step)),(i.view!==n.view||i.part&&i.view==="full")&&t.set("view",i.view),i.part&&t.set("part",i.part),i.only&&i.part&&t.set("only","1");for(let l of["gear","metal","stand","grid","measure","decals","weapon","carry","shield","effects","explode","mode","light","engine"])i[l]!==n[l]&&t.set(l,typeof i[l]=="boolean"?+i[l]:i[l]);let[r,s]=e?[e.yaw,e.pitch]:i.angle,o=[r,s].map(l=>Math.round(l*10)/10).join(","),a=i.mark?n.angle:fe[i.view]?.angle||n.angle;o!==a.join(",")&&t.set("angle",Object.keys(ln).find(l=>ln[l].join(",")===o)||o);for(let[l,c]of Object.entries(i.motions))t.set(l,c);for(let l of["detach","spread","hidden"])i[l].size&&t.set(l,[...i[l]].join(","));return i.query&&t.set("search",i.query),i.modal&&t.set("panel",i.modal),i.modal==="recheck"&&t.set("pair",i.recheck),t.size?"?"+t:""}function uc(i,e,t){bi(on,e)&&(i.motions={...i.motions,[e]:Ut(t)},i.motions.fold>0&&(i.motions.canopy=0,i.motions.missiles=0))}function _r(i,e,t){for(let n of e.parts)t?i.hidden.delete(n.key):i.hidden.add(n.key);i.part&&De[i.part].group===e.key&&!t&&(i.only=!1,i.part="")}function fc(i){let e=an(i);return!e.only&&(e.focus?["sabers","javelin"].includes(e.focus.key):e.step===16||!e.noArm&&["saber","dual","javelin"].includes(e.weapon))}var ga=[{id:"manual",name:"万代说明书库 · 557",url:Tr,note:"核对原版封面、品番、初版发行日和装配页。"},{id:"pdf",name:"MG Ver.2.0 原说明书",url:et,note:"板件表和步骤图决定分件，末页三视图提供比例参照。"},{id:"bandai",name:"BANDAI SPIRITS",url:Da,note:"核对活动内架、核心战机的收纳结构和武器配置。"},{id:"photo",name:"ガンプラ父ちゃん",url:"https://ganpura-t.com/mg-gundam-ver2/",note:"从正侧背实拍校正头盔、肩宽、腿肚和脚掌。"},{id:"bench",name:"ぷらもっち · W23",url:"https://pla-mochi.com/11-gallery/0W/W23-MG-GUNDAM-V2/",note:"装配近照显示三片联动格栅、舱门滑轨和腰部翻盖。"},{id:"parts",name:"Dalong · MG 111 分件",url:"https://www.dalong.net/reviews/mg/m111/m111_i.htm",note:"逐组比对装前零件和开口位置。"},{id:"joint",name:"Dalong · MG 111 机构",url:"https://www.dalong.net/reviews/mg/m111/m111_p.htm",note:"核对左右肩背面、步枪、火箭筒和盾背的图案及战机折叠。渗线及额外加贴仅作观察。"},{id:"cockpit",name:"ガンプラ ポッチ",url:"https://gunplapocchi.com/mg-gundam-ver2/",note:"核对驾驶舱两种开法、手指和足底双环。"},{id:"plain",name:"ガンプラの山を崩せ",url:"https://schizophonic9.com/re9/mg_gundamver2.html",note:"同版素组的白甲、透明标枪与粉红剑刃。已排除对比图里的其他版本。"},{id:"placement",name:"P.23 · 标记位置与正反面",url:et+"#page=12",note:"前后两图的左边都是 I，右边都是 H。换成机体自身的左右，每块 F13 肩甲前后图案不同。另查武器反面、腿甲与盾背引线。"},{id:"paper",name:"同版附属贴纸与干转印实拍",url:"https://schizophonic9.com/re9/mg_gundamver2002.jpg",note:"比对箔贴、英文字母编号的干转印和平假名编号的标记贴。J 有印刷但图中没有指定位置。"},{id:"lens",name:"Robot Watch · 透明件和箔贴",url:"https://robot.watch.impress.co.jp/cda/column/2009/04/09/1702.html",note:"结合 P.10 确认眼框连同金色双眼、前后摄影机箔贴和下面的透明塑件。"},{id:"scale",name:"RX-78-2 机设资料",url:"https://ja.wikipedia.org/wiki/ガンダム_(架空の兵器)",note:"仅用 18.0 米头顶高换算比例，未取得同版成品量尺数据。"}],Jn=i=>ga.find(e=>e.id===i),Qd={head:["photo","P.10 · 步骤 3","面罩两道开口、五格侧通风孔和分离式帽檐。眼件、前后摄影机可切换箔贴。"],chest:["bench","P.8–9 · 步骤 2","风道、领口、上下腹甲和蓝色舱门分件。滑盖沿轨道移动，翻盖绕顶端横轴旋转。"],core:["joint","P.7–8 · 步骤 1","机翼先缩进再翻折，机鼻收拢时座椅换向。联动顺序参照图解，转角与行程为估算。"],backpack:["plain","P.9 · 步骤 2","背包双圆盖、中央盾牌挂孔、两枚小喷口和左右剑座。"],arm:["bench","P.10–11、14 · 步骤 4–6","独立食指与共用的三指根部。手腕握持、肘部双轴和活塞接头均有简化。"],waist:["cockpit","P.17 · 步骤 10","六片裙甲及各自内衬，前中央红盖向内收纳。后侧方孔可接武器挂扣。"],leg:["photo","P.15–16 · 步骤 8–9","圆弧腿肚、凸出的膝甲与下缘两侧的开口。左右膝框编号不同。"],foot:["cockpit","P.14–15 · 步骤 7","脚尖、前掌、后跟分开。仰视可见双环和脚底板的分缝。"],shield:["joint","P.20–21 · 步骤 18–19","观察窗可闭合。背后有握把、腕架、滑座和收纳步枪的挂钩。"],rifle:["bench","P.18–19 · 步骤 13","保留护罩侧窗、枪机、前握把和可转动的圆形镜片。"],napalm:["parts","P.19、22 · 步骤 14、19","两件双联件置于同一筒身，四孔前盖与吊架分开。"],bazooka:["bench","P.19–20 · 步骤 15、19","前后两段白色筒体、弹仓与内衬分开。收纳扣可以翻出。"],sabers:["plain","P.14、21 · 步骤 6、19","两支白色 D3 剑柄和两枚透明粉红 SB1-1 剑刃。剑柄可转接标枪。"],javelin:["plain","P.19 · 步骤 16","无色透明球由两半组成，顶部有一长三短四枚透明刃。复用背包内的一支 D3。"],hammer:["parts","P.20 · 步骤 17","九枚独立锤刺、两半锤体及接栓。POM 链按整条选取，垂坠形状和环数为示意。"],accessories:["parts","P.22 · 步骤 19","H19 展示转接件和两枚简化的站姿人偶。外购支架未计入。"]},xa=i=>Qd[i.replace(/^(right|left)-/,"")];var Tn=i=>String(i).padStart(2,"0"),dc=(i,e)=>i===e?"on":"",ep=le("next",16),pc=(i,e="")=>`<div class="pane-title"><h2>${i}</h2>${e}${Ke("collapse","collapse","收起侧栏","panel-collapse",18)}</div>`;function mc(i){return pc("零件目录",'<span class="count"><b>367</b> 件</span>')+`<div class="search">${le("search",18)}<input id="query" type="text" autocomplete="off" spellcheck="false" aria-label="搜索零件名或板号" maxlength="64" value="${En(i.query)}" placeholder="搜索零件名称或板号"/>${Ke("clear","x","清空搜索","clear-search",15)}<kbd>/</kbd></div>`}function gc(i){let e=i.hidden.size;return e?`<div class="hidden-info">${le("blind",15)}<span>已隐藏 ${e} 件</span>${se("restore-hidden","全部显示")}</div>`:""}function xc(i){let e=i.query.trim();return e?`<div class="results-label"><span>搜索结果</span><b>${Ze.filter(r=>Qn(r,e)).length} 件</b></div>`:`<div class="root-row ${i.view==="full"&&!i.only?"active":""}">
 ${se("full",le("all",20)+"<strong>整机总览</strong><span>19 组</span>","root-button")}
 ${Ke("modal:ledger","tree","查看板件统计","root-info",18)}</div>`}function tp(i,e){let t=i.hidden.has(e.key),n=i.detach.has(e.key),r=fe[e.group];return`<div class="part-row ${dc(i.part,e.key)} ${t?"muted":""}" data-part="${e.key}">
 ${se("part:"+e.key,`<span class="code">${e.code||"POM"}</span><span class="part-name">${e.name}</span>${n?le("explode",14):""}`,"part-select",r.name+" · "+(e.code||"无编号")+" "+e.name)}
 ${Ke("hide:"+e.key,t?"blind":"eye",(t?"显示":"隐藏")+e.name,"part-eye "+(t?"hid":""),16)}
 </div>`}var _c=(i,e)=>e.map(t=>tp(i,t)).join(""),np=(i,e)=>e.parts.every(t=>i.hidden.has(t.key));function ip(i,e){let t=i.view===e.key&&!i.only,n=i.expanded===e.key,r=np(i,e),s=(e.node?.visible??(!e.gear&&!e.extra||e.key==="shield"||e.key==="rifle"||e.key==="sabers"))&&!r;return`<div class="group ${n?"open":""} ${t?"current":""}" data-group="${e.key}">
   <div class="group-row">
     ${se("expand-group:"+e.key,le(n?"down":"next",15),"tree-toggle",(n?"收起":"展开")+e.name+"零件列表")}
     ${se("group:"+e.key,`<span class="thumb"><img src="${Xt(e.key)}" alt="" draggable="false"></span><span class="group-title">${e.name}</span><span class="total">${e.parts.length}</span>`,"group-select","查看"+e.name+"，共"+e.parts.length+"件")}
     ${Ke("eye-group:"+e.key,s?"eye":"blind",(s?"隐藏":"显示")+e.name,"eye-btn "+(s?"":"dim"),17)}
   </div>
   ${n?`<div class="children"><div class="group-controls">
     ${se("group:"+e.key,le("focus",14)+"特写",t?"accent":"")}
     ${se("spread:"+e.key,le(i.spread.has(e.key)?"all":"explode",15)+(i.spread.has(e.key)?"合拢本组":"拆开本组"))}
     ${Ke("source:"+e.key,"info","查看依据与装配位置","group-info",16)}
   </div>${_c(i,e.parts)}</div>`:""}
 </div>`}function yc(i){return i.query.trim()?qt.map(t=>{let n=t.parts.filter(r=>Qn(r,i.query));return n.length?`<div class="search-section">
      ${se("group:"+t.key,`<img src="${Xt(t.key)}" alt=""><span>${t.name}</span><span class="total">${n.length}</span>${ep}`,"result-group")}
      ${_c(i,n)}</div>`:""}).join("")||`<div class="no-results">${le("search",28)}<strong>未找到匹配零件</strong><p>试试板号 D15、PC1，或名称「面罩」。</p>${se("clear","查看全部","soft")}</div>`:`<div class="tree-list">${qt.map(e=>ip(i,e)).join("")}</div>`}function _a(i){let e=De[i.part];if(!e)return"";let t=fe[e.group],n=e.code||"POM",r=i.detach.has(e.key),s=i.hidden.has(e.key);return`<section class="selected-panel">
  <div class="selected-name"><b class="code">${n}</b><h3>${e.name}</h3>${Ke("deselect","x","取消选择","",17)}</div>
  <div class="meta">${se("source:"+t.key,t.name,"source-btn")}<i>·</i>${Ar(e)}<i>·</i>${Ye(et+"#page="+e.page,"P."+e.print+" "+le("book",14))}</div>
  <div class="part-options">
   ${se("only",le("focus",16)+(i.only?"返回":"单件"),i.only?"on":"",i.only?"退出单件特写":"只显示当前零件")}
   ${se("detach:"+e.key,le(r?"all":"explode",16)+(r?"装回":"拆下"),r?"on":"")}
   ${se("hide:"+e.key,le(s?"eye":"blind",16)+(s?"显示":"隐藏"))}
   ${Ke("part-info:"+e.key,"info","查看零件详情","",17)}
  </div>
 </section>`}var vc=i=>{let e=ft(i.step),t=fe[i.view],n=De[i.part],r=!!(i.only&&n),s=r?n.name:e?e.name:t?t.name:i.study?"比例草模":"",o=r?(n.code||"POM")+"  /  "+rp(n.group):e?"STEP "+Tn(e.num)+"  /  19":t?t.en+"  /  "+t.parts.length+" 件":i.study?"1/100  ·  180 mm（估算）":"";return`<h1>${s?En(s):'<span class="designation">RX-78-2</span><span class="zh-name">高达</span>'}</h1><div class="sub-title">${s?En(o):"<b>MG</b><span>1/100</span><i></i><span>Ver.2.0</span>"}</div>
 ${(r||t)&&i.tab==="parts"?se(r?"only":"full",le("all",14)+(r?"退出单件":"返回整机"),"return-all"):""}`},rp=i=>fe[i].name;function Mc(i,e,t=!1){let n=an(i).values,[r,s,o]=on[e],a=(e==="canopy"||e==="missiles")&&!!n.fold;return Ko("motion:"+e,r,n[e]||0,{start:s,end:o,mini:t,off:a})}function bc(i){let e=i.tab==="flow",t=e?Lt.length:Yn.length,n=e?i.flow:i.step,r=e?Lt:Yn,s=r[n-1];return{top:pc(e?"建模流程":"装配步骤",`<div class="step-number"><b>${Tn(n)}</b> / ${Tn(t)}</div>`)+`<div class="study-progress"><i style="width:${n/t*100}%"></i></div>`,body:`<div class="guide-list">${r.map((o,a)=>{let l=a+1===n;return`<div class="guide-item ${l?"current":""}" data-index="${a+1}">
      ${se("visit:"+(a+1),`<span class="step-no">${Tn(a+1)}</span><strong>${o.name}</strong>${e?le(o.icon,17):`<span class="page-label">P.${o.pages}</span>`}`,"guide-select")}
      ${l?`<div class="guide-body"><p>${o.text||o.note}</p>
       ${o.driver?Mc(i,o.driver,!0):""}
       ${e?`<div class="callouts">${o.panels.map(([c,h])=>se("demo:"+c,h,"soft")).join("")}</div>
       <p class="insight">${o.hint}</p>
       <div class="source-links">${o.sources.map(c=>Ye(Jn(c).url,le("link",13)+Jn(c).name)).join("")}</div>`:`<div class="instruction-links">${Ye(o.url,le("book",15)+"说明书 P."+o.pages)}${se("step-list:"+n,le("steps",15)+"零件表")}</div>
        ${n===19?se("tool:gear",le("gear",16)+"配置装备","soft"):""}`}
      </div>`:""}
     </div>`}).join("")}</div>`,bottom:`<div class="study-footer"><button data-action="previous" class="soft" ${n===1?"disabled":""}>上一步</button>${se("next",n===t?"回到整机":"下一步","primary")}</div>`}}function Sc(i){let e=i.tab==="flow",t=e?Lt[i.flow-1]:ft(i.step);if(!t||i.part)return"";let n=e?i.flow:i.step,r=e?Lt.length:Yn.length;return`<div class="quick-guide">${Ke("previous","prev","上一步","",16)}${se("expand",`<b>${Tn(n)}/${Tn(r)}</b><span>${t.name}</span>`,"quick-label")}${Ke("next","next",n===r?"回到整机":"下一步","",16)}</div>`}function Yt(i,e,t,n=""){return`<div class="choice ${n}">${Object.entries(t).map(([r,s])=>`<button type="button" class="${dc(e,r)}" data-action="${i}:${r}" aria-pressed="${r===e}">${s}</button>`).join("")}</div>`}var yr=(i,e,t)=>`<button class="switch-row" type="button" role="switch" aria-checked="${!!i[e]}" data-action="toggle:${e}"><span>${t}</span><i></i></button>`;function sp(i){let e=an(i);if(e.only||e.focus||e.list||i.study||i.mode==="frame")return`<p>切到整机实体视图，可更换武器、隐藏装备，或调整盾牌挂载位置。</p>${se("gear-ready","在整机上配置","primary wide")}`;let t=i.weapon==="rifle"||i.weapon==="bazooka",n=i.shield!=="none"&&i.weapon==="rifle",r=i.gear?"":"disabled";return`${yr(i,"gear","显示整机装备")}
 <fieldset ${r}><legend>手持武器</legend>${Yt("weapon",i.weapon,Cs,"weapons two")}
 <h4>盾牌位置</h4>${Yt("shield",i.shield,i.weapon==="dual"?{back:"背部",none:"卸下"}:Rs)}
 ${i.weapon==="dual"?'<p class="tip">双持时左臂握剑，盾牌可以改挂背部。</p>':""}
 ${t?`<h4>武器位置</h4>${Yt("carry",i.carry,{hand:"右手",hip:"后腰",...n?{shield:"盾侧"}:{}})}`:""}
 <div class="hint-line">${le("info",15)}<span>单独查看武器和展示附件，可从零件目录选择对应组。</span></div>
 </fieldset>`}function op(i){let e=Ds(i);if(i.study||!e.length)return`<p>${i.study?"比例草模仅用于观察尺寸和轮廓。":"当前对象没有单独设置可动轴。"}</p>${se("demo:core","查看战机折叠","soft")}`;let t=an(i).openCore;return`<div class="motion-header"><small>行程按结构估算</small>${se("neutral","关节复位","inline")}</div>
 ${t?`${yr(i,"stand","展示透明支架")}<p class="tip">开始折叠时，支架会收起，舱盖和发射舱自动闭合。</p>`:""}
 <div class="motion-stack">${e.map(n=>Mc(i,n)).join("")}</div>`}function ap(i){let e=an(i);return`${i.mark?`<h4>当前标记</h4><div class="callouts">${se("ink-toggle:peel",i.peel?"贴回这一处":"揭下这一处","soft")}${se("modal:recheck","修订前后","soft")}</div>`:`<h4>表面标记</h4>${Yt("decals",i.decals,{plain:"素组",foil:"仅箔贴",sticker:"箔贴＋标记贴",transfer:"箔贴＋干转印",guide:"说明书全套"},"two ink-choices")}
 <p class="tip">3 处箔贴、71 处标记贴、17 处干转印。细小警告字按行距和笔画示意。</p>
 <div class="callouts">${se("tab:marks",le("focus",17)+"逐处核对","soft")}${se("modal:recheck","修订前后","soft")}</div>`}
 <div class="separator"></div>
 ${yr(i,"metal","金属反射")}
 ${Ko("light","主灯方位",i.light,{min:-85,max:85,unit:"°",start:"左侧",end:"右侧"})}
 <div class="separator"></div>
 ${i.mark?"":fc(i)?`<h4>特效件</h4>${Yt("effects",i.effects,{auto:"安装",spread:"分离",hide:"隐藏"})}`:`<h4>透明件特写</h4><div class="callouts">${se("demo:blade","粉红剑刃","soft")}${se("demo:spear","透明标枪","soft")}</div>`}
 ${yr(i,"grid","工作台网格")}
 <div class="bottom-space"></div>${se("finish-default","恢复默认外观","soft wide")}`}function lp(i){return`<h4>正交视角</h4>${Yt("angle","",{front:"正面",rear:"背面",left:"左侧",right:"右侧",top:"俯视",bottom:"仰视"},"two")}
 <div class="callouts">${se("fit",le("fit",16)+"居中","soft")}${se("base-angle","默认视角","soft")}</div>
 <div class="separator"></div>
 ${!i.step&&!fe[i.view]&&!i.only?yr(i,"measure","高度参考线（估算）"):""}
 ${i.measure?'<p class="tip">参考线按整机站姿绘制。合拢外甲、切至正面可读出估算高度。</p>':""}
 <div class="callouts">${se("modal:ortho","三视图对照","soft wide")}</div>
 <div class="separator"></div>
 ${se("copy",le("link",16)+"复制当前视图链接","soft wide")}`}function wc(i){let e=Fl.find(n=>n[0]===i.tool);if(!e)return"";let t={camera:lp,gear:sp,motion:op,finish:ap}[i.tool];return`<div class="tool-head">${le(e[1],19)}<h3>${e[2]}设置</h3>${Ke("close-tool","x","关闭面板","",18)}</div><div class="tool-body scroll">${t(i)}</div>`}var ya=(i,e=Jn(i).name)=>Ye(Jn(i).url,le("link",14)+e,"cite"),va=i=>`<dl class="definition">${i.map(([e,t])=>`<div><dt>${e}</dt><dd>${t}</dd></div>`).join("")}</dl>`,vr=(i,e)=>`<h4>${i}</h4><p>${e}</p>`,cp=()=>`<div class="source-table">${ga.map(({name:i,note:e,url:t})=>`<div>${Ye(t,le("link",16)+i)}<p>${e}</p></div>`).join("")}</div>`;function hp(){let i=[[1,"封面与套件名","封面"],[3,"板件表及材料","P.4–5"],[4,"核心战机","P.6–7"],[5,"胸部和背包","P.8–9"],[6,"头部及手臂","P.10–11"],[7,"涂装资料","P.12–13"],[8,"上半身、脚与右腿","P.14–15"],[9,"左腿与腰部","P.16–17"],[10,"合体与步枪","P.18–19"],[11,"武器及盾牌","P.20–21"],[12,"展示与贴纸位置","P.22–23"]];return`<div class="manual-lead"><img src="${Xt("head")}" alt=""><div><h3>MG 1/100 RX-78-2 ガンダム Ver.2.0</h3><span>BANDAI · 2008.07.26 · No. 557</span></div></div>
 <div class="callouts">${Ye(et,le("book",17)+"打开原版 PDF","primary")}
${Ye(Tr,"万代说明书库","soft")}</div>
 <p class="fine">下列页码按纸本标注。PDF 共 12 个文件页，多数为双页跨页。部分浏览器会从封面打开。</p>
 <div class="pdf-index">${i.map(([e,t,n])=>Ye(et+"#page="+e,`<b>${n}</b><span>${t}</span>`)).join("")}</div>
 <div class="callouts">${se("modal:refs","查阅其他来源","soft")}${se("modal:ledger","板件统计","soft")}</div>`}function up(){return`<p>以板件表和装配图的用量为准，左右重复件逐个计数。14 类板件共 364 件，另有塑料链与接环 3 件。</p>
 <div class="runner-grid">${cc.map(([i,e,t])=>se("search:"+i,`<strong>${i}</strong><span>${t}</span><b>${e}</b>`,"runner")).join("")}</div>
 <p class="fine">点击板件查看零件。未将贴纸、转印标记或外购支架计为塑料件。多处安装时复用原有剑柄。</p>
 ${Ye(et+"#page=3",le("book",15)+"核对板件表 P.4–5","cite")}`}function fp(i){let e=ca.find(n=>n.key===i.compare)||ca[0],t=e.views[i.compareAngle]?i.compareAngle:0;return`<div class="compare-choices">${Yt("compare-part",e.key,{head:"头部",leg:"小腿",foot:"脚掌",chest:"胸部"})}</div>
 <div class="paired ${e.key}">${["first","final"].map((n,r)=>`<figure><img src="${Xt(e.key+"-"+n+"-"+e.paths[t],"compare")}" alt="${e.title}${r?"校正后":"校正前"}"><figcaption>${r?"校正后":"校正前"}</figcaption></figure>`).join("")}</div>
 <div class="angles">${Yt("compare-angle",String(t),e.views)}</div>
 ${vr(e.title,e.note)}
 <p class="fine">两图均为本项目渲染，视角与画幅相同，局部按外包框取景。为便于看清细节，部分放大比例略有变化。</p>
 ${ya(e.source,"查看同版参考实拍")}`}function dp(i){let e=i.ortho||0;return`<div class="triple">${["block","frame","detail"].map((t,n)=>`<figure><img src="${Xt(t+"-"+e,"compare")}" alt="${["草模","内架","成品"][n]}"><figcaption>${["比例草模","内架","装甲合拢"][n]}</figcaption></figure>`).join("")}</div>
 ${Yt("ortho",String(e),{0:"正面",90:"左侧",180:"背面",24:"斜前"})}
 <p>相机采用正交投影，原图为 432 × 800 像素，统一使用每毫米 4 像素的比例。对齐足底与中心轴，外部装备均已卸下。</p>
 <p class="fine">按机设换算到头顶约 180 mm。画面可用于比较轮廓，无法证明实物精度。</p>
 ${Ye(et+"#page=12",le("book",15)+"对照贴纸位置图 P.23","cite")}`}function pp(i,e){let t=Ze.flatMap(s=>s.node.children),n=t.length.toLocaleString("en-US"),r=t.reduce((s,o)=>s+o.geometry.attributes.position.count/3,0).toLocaleString("en-US");return`<p>模型用于理解分件、形状和装配次序。量尺、注塑壁厚和真实关节限位仍缺少同版实测。</p>
 ${va([["目录","19 组 · 367 个实例"],["网格",n+" 个渲染批次 · "+r+" 个三角面"],["渲染方式",e==="software"?"软件光栅化":"WebGL 2"],["坐标基准","机体左侧为 +X，头顶为 +Y，面向 +Z。"],["比例","约 180 mm 至头顶，未计天线、剑柄和支架。"]])}
 ${vr("查验范围","正面、侧面、背面与斜视角使用统一尺度复查主轮廓。局部保留头部、胸部、小腿和脚掌的修改前后图。检查多个行程位置、回零、装备互斥和重复板号。")}
 ${vr("尚未核实","卡扣、孔深、联动杆和透明件光学为近似。局部接缝、驾驶舱内与关节极限位置仍可能重叠。部分左右细件按图推断，细小警告标志和人偶有简化。")}
 ${vr("贴纸与印花","按 P.10 和 P.23 核对 3 处箔贴、71 处标记贴、17 处干转印。左右以机体自身为准。标记层附着在 58 个塑料件上，可逐一揭下查看底面。图案尺寸为估算，看不清的微字以笔画示意。")}
 ${se("modal:recheck",le("compare",16)+"查看修订前后","soft")}
 ${vr("阅读爆炸图","整机先分离组件，再拉开各组内的零件。分解距离为便于辨认做过偏移，不代表实际拆卸路径。")}
 <div class="callouts">${se("modal:ortho","三视图对照","soft")}${se("modal:compare","修形前后","soft")}${se("modal:refs","参考来源","soft")}</div>`}function mp(){return`<p>从目录打开特写，或直接点选模型。滚动到武器分组可以查看未装配的附件。</p>
 ${va([["旋转与平移","左键拖动旋转，右键或按住 Shift 拖动平移。"],["放大局部","滚轮围绕指针缩放，双击零件将其置于画面中央。"],["触摸操作","单指拖动旋转，双指捏合缩放或一起移动。轻点选件。"],["目录","点组名查看特写，点左侧折叠符号只展开清单。点眼睛隐藏或显示。"],["拆装","拖动拆解程度滑杆，或选中零件后单独拆下。"],["贴纸核对","输入板号、标记编号、文字或清单序号（如 #36）。按 [ 和 ] 切换标记。定位显示整组与贴放位置，特写放大图案，揭下可检查同一处的塑料表面。"],["快捷键","/ 搜索，F 居中，R 复位，Esc 关闭面板或取消选择。"]])}
 <div class="callouts">${se("modal:refs","参考来源","soft")}${se("modal:report","模型说明","soft")}${se("copy","复制视图链接","soft")}</div>`}function gp(i){let e=xa(i.group);return`<div class="manual-lead"><img src="${Xt(i.group)}" alt=""><div><h3>${i.code||"POM"} · ${i.name}</h3><span>${fe[i.group].name} · ${i.key}</span></div></div>
 ${va([["塑料",Ar(i)],["装配","步骤 "+i.step+(i.sub?" · 小节 "+i.sub:"")+" · 纸本 P."+i.print+" · PDF 第 "+i.page+" 页"],["接合方式",i.joint],["活动关联",[...new Set(i.motion.map(t=>on[t.key]?.[0]).filter(Boolean))].join("、")||"随组件移动"],["同号数量",i.code?Ze.filter(t=>t.code===i.code).length+" 件":"板件表未单独编号"]])}
 ${i.markings?.length?`<h4>表面标记 · ${i.markings.length} 处</h4><div class="part-marks">${i.markings.map(t=>se("mark:"+t.key,`<b class="stamp layer-${t.layer}">${t.id}</b>${Wn[t.layer]} · ${t.location}${le("next",14)}`)).join("")}</div>`:""}
 <p>${e[2]}</p><div class="callouts">${Ye(et+"#page="+i.page,le("book",16)+"装配图","soft")}${se("step:"+i.step,"进入这一步","soft")}${se("copy",le("link",15)+"复制链接","soft")}</div>
 ${ya(e[0])}`}function xp(i){let e=fe[i],t=xa(i),n=e.parts[0].page;return`<div class="manual-lead"><img src="${Xt(i)}" alt=""><div><h3>${e.name} · ${e.parts.length} 件</h3><span>${t[1]}</span></div></div>
 <p>${t[2]}</p><div class="callouts">${Ye(et+"#page="+n,le("book",16)+"装配图","soft")}${se("group:"+i,"查看特写","soft")}</div>
 ${ya(t[0],"实拍依据 · "+Jn(t[0]).name)}`}function _p(i){let e=Ze.filter(n=>n.step===i);return`<p>${(i===11?"本步将已组装的双腿接入腰部。":i===12?"将已装好的核心块和上下机体合为一体。":"")||"本步首次装入 "+e.length+" 个实例。已在前面组好的部件按组复用。"}</p>
 <div class="step-table">${e.map(n=>se("locate:"+n.key,`<span class="code">${n.code||"POM"}</span><span>${n.name}</span><small>${fe[n.group].name}</small>`)).join("")}</div>
 <div class="callouts">${ft(i).groups?.map(n=>se("group:"+n,fe[n].name,"soft")).join("")||""}</div>
 ${Ye(ft(i).url,le("book",16)+"查看原装配页","cite")}`}function Ec(i,e){let[t,n]=i.modal.split(":"),r={recheck:["贴纸与细节修订",()=>Vl(i)],guide:["万代原版说明书",hp],ledger:["板件统计",up],refs:["资料来源与用途",cp],compare:["实拍校正前后",()=>fp(i)],ortho:["等比例视图对照",()=>dp(i)],report:["建模范围与复核",()=>pp(i,e)],help:["操作指南",mp],"part-info":["零件详情",()=>gp(De[n])],source:["分件依据",()=>xp(n)],"step-list":["步骤 "+Tn(n)+" · "+ft(+n)?.name,()=>_p(+n)],copy:["当前视图链接",()=>'<p>复制下方链接，可重新打开当前角度、零件和装配状态。</p><input class="copy-field" type="text" readonly id="copy-url">']},s=r[t]||r.help;return`<div class="dialog-head"><h3 id="dialog-heading">${s[0]}</h3>${Ke("close-modal","x","关闭窗口","",20)}</div><div class="dialog-content scroll ${t}">${s[1]()}</div>`}var Ma=Object.keys(wn),yp={glass:.43,frost:.53,beam:.78,beamcore:.78,window:.8,clearEye:.86},vp=new Set(["graphite","steel","alloy","iron","gun","nickel","carbon","eye","lens","beam","beamcore"]),Mp=Ma.map(i=>[wn[i]>>16,wn[i]>>8&255,wn[i]&255]),bp=Object.fromEntries(Ma.map((i,e)=>[i,e]));function ba(i,e){let t=vp.has(i),n=yp[i]??1,r=Mp[bp[i]];return e.clay&&(r=[211,218,225]),{rgb:r,metal:e.metal?t?1:.8:i==="eye"||i==="lens"?.52:t?.38:0,opacity:e.clay?1:n,glow:i==="beamcore"?.46:i==="beam"?.33:i==="eye"?.145:i==="lens"?.108:0}}function Tc(i,e,t,n,r={}){let{wire:s=!1,select:o=0,hover:a=0,fast:l=!1,light:c=0}=r,{scale:h,dx:f,dy:u,matrix:d}=Ls(e,t,n),m=t*n,p=new Float32Array(m).fill(-1e5),x=new Uint16Array(m),_=new Uint8ClampedArray(m*4),b=new Int8Array(m*3),g=new _e,v=new Le;i.updateMatrixWorld(!0);let M=[[],[],[]],T=Object.fromEntries(Ma.map(N=>[N,ba(N,r)])),S=0;i.traverseVisible(N=>{if(!N.isMesh)return;let oe=T[N.userData.color];oe&&(M[oe.opacity<1?2:N.userData.layer>1?1:0].push(N),S=Math.max(S,N.geometry.attributes.position.count*3))});let E=new Float32Array(S),C=new Float32Array(S),D=Math.cos(c*ke),F=Math.sin(c*ke),V=(N,oe,xe)=>[N*D+xe*F,oe,xe*D-N*F],H=V(-.53,.72,.45),$=V(.79,.26,.55),j=V(.68,.46,-.57),ae=V(-.31,.43,.848),de=V(.8,.13,.584),Ce={},k,X;for(let N=0;N<3;N++){N===2&&M[2].length&&(X=_.slice());for(let oe of M[N]){let{color:xe,layer:ve,p:ce,placement:Me}=oe.userData,Fe=r.stampIDs?r.stampIDs.get(Me)||0:Me===r.target,{rgb:Re,metal:be,opacity:Ge,glow:lt}=T[xe],$e=ce.idx,[We,z,G]=Re,q=o===$e?1:a===$e?.56:0,Q=oe.geometry.attributes.position.array,ee=oe.geometry.attributes.normal.array;v.multiplyMatrices(d,oe.matrixWorld);let ue=v.elements,he=g.getNormalMatrix(v).elements;for(let I=0;I<Q.length;I+=3){let B=Q[I],te=Q[I+1],ne=Q[I+2];E[I]=(B*ue[0]+te*ue[4]+ne*ue[8]+ue[12])*h+f,E[I+1]=-(B*ue[1]+te*ue[5]+ne*ue[9]+ue[13])*h+u,E[I+2]=B*ue[2]+te*ue[6]+ne*ue[10]+ue[14]+(ve>1?.003:0),B=ee[I],te=ee[I+1],ne=ee[I+2],C[I]=B*he[0]+te*he[3]+ne*he[6],C[I+1]=B*he[1]+te*he[4]+ne*he[7],C[I+2]=B*he[2]+te*he[5]+ne*he[8]}for(let I=0;I<Q.length;I+=9){if(ve>1&&C[I+2]<=0)continue;let B=E[I],te=E[I+1],ne=E[I+2],we=E[I+3],ge=E[I+4],Oe=E[I+6],w=E[I+7],O=Math.max(0,Math.ceil(Math.min(B,we,Oe)-.5)),U=Math.max(0,Math.ceil(Math.min(te,ge,w)-.5)),Y=Math.min(t-1,Math.floor(Math.max(B,we,Oe)-.5)),Te=Math.min(n-1,Math.floor(Math.max(te,ge,w)-.5));if(Y<O||Te<U)continue;let He=we-B,wt=Oe-B,hn=ge-te,wa=w-te,Ti=He*wa-wt*hn;if(Math.abs(Ti)<1e-4)continue;let Ai=wa/Ti,br=-wt/Ti,Ci=-hn/Ti,Sr=He/Ti,Fc=E[I+5]-ne,Nc=E[I+8]-ne,Ea=0,Ta=0,Aa=0;s&&(Ea=Math.sqrt(Ai*Ai+br*br)*.54,Ta=Math.sqrt(Ci*Ci+Sr*Sr)*.54,Aa=Math.sqrt((Ai+Ci)**2+(br+Sr)**2)*.54);for(let Ri=U;Ri<=Te;Ri++){let un=Ai*(O+.5-B)+br*(Ri+.5-te),fn=Ci*(O+.5-B)+Sr*(Ri+.5-te),Zt=Ri*t+O;for(let Ca=O;Ca<=Y;Ca++,un+=Ai,fn+=Ci,Zt++){let Ii=1-un-fn;if(un<-6e-6||fn<-6e-6||Ii<-6e-6)continue;let Ra=ne+un*Fc+fn*Nc;if(Ra<p[Zt]-1e-5)continue;N!==1&&(p[Zt]=Ra),x[Zt]=$e,r.mask&&(r.mask[Zt]=Fe);let Nt=C[I]*Ii+C[I+3]*un+C[I+6]*fn,Et=C[I+1]*Ii+C[I+4]*un+C[I+7]*fn,Tt=C[I+2]*Ii+C[I+5]*un+C[I+8]*fn,Os=(Tt<0?-1:1)/Math.sqrt(Nt*Nt+Et*Et+Tt*Tt+1e-7);Nt*=Os,Et*=Os,Tt*=Os,b[Zt*3]=Nt*126,b[Zt*3+1]=Et*126,b[Zt*3+2]=Tt*126;let wr=Math.max(0,Nt*H[0]+Et*H[1]+Tt*H[2]),Oc=Math.max(0,Nt*$[0]+Et*$[1]+Tt*$[2]),Ia=Math.max(0,Nt*j[0]+Et*j[1]+Tt*j[2]),Bs=(1-Tt)*(1-Tt),Bc=Math.max(0,Nt*ae[0]+Et*ae[1]+Tt*ae[2]),kc=Math.max(0,Nt*de[0]+Et*de[1]+Tt*de[2]),Cn=.55+Et*.132+.43*wr+.165*Oc+.28*Ia+lt,Er=(22+be*50)*Bs+(25+be*62)*Bc**26+(9+be*39)*kc**54+38*Ia**2;be>.52&&(Cn*=.82+.18*Math.sin(9*Et+Nt*1.5),Er+=Math.max(0,Math.cos(11*Et+Nt*2))**7*28);let Rn=(Cn-.068*(1-wr))*We+Er*.91+lt*26,In=(Cn-.012+.012*wr)*z+Er,Pn=(Cn+.065*(1-wr))*G+Er*1.14;if(s){let Qe=un<=Ea||fn<=Ta||Ii<=Aa;Rn=Qe?155+64*Cn:19+Rn*.12,In=Qe?181+42*Cn:26+In*.15,Pn=Qe?218+28*Cn:34+Pn*.18}if(q){let Qe=q*(.26+.47*Bs);Rn=Rn*(1-Qe)+Qe*299,In=In*(1-Qe)+Qe*151,Pn=Pn*(1-Qe)+Qe*47}let dn=Zt*4,Pa=255;if(N===2){let Qe=Math.min(1,Ge+.38*Bs);X[dn+3]?(Rn=Rn*Qe+X[dn]*(1-Qe),In=In*Qe+X[dn+1]*(1-Qe),Pn=Pn*Qe+X[dn+2]*(1-Qe)):Pa=Math.floor(255*Qe)}_[dn]=Rn,_[dn+1]=In,_[dn+2]=Pn,_[dn+3]=Pa}}}}}return!s&&!l&&Sp(_,x,b,p,t,n,h,r),{data:_,pick:x,depth:p,width:t,height:n}}function Sp(i,e,t,n,r,s,o,{select:a=0,hover:l=0,quality:c=1}){let h=c===2?6:4,f=c===2?12:8,u=[],d=Math.max(.04,o*.015),m=Math.max(4,Math.min(o*6,Math.max(r,s)*.063));for(let p=0;p<f;p++)for(let x=0;x<h;x++){let _=1+(m-1)*((x+.28)/h)**1.65,b=Math.round(_*Math.cos(2*Math.PI*p/f)),g=Math.round(_*Math.sin(2*Math.PI*p/f));u.push([b,g,b+g*r,Math.hypot(b,g),1-_/m*.45])}for(let p=0;p<r*s;p++){if(!e[p])continue;let x=p%r,_=Math.floor(p/r),b=p*3,g=t[b]/126,v=-t[b+1]/126,M=t[b+2]/126,T=n[p],S=0,E=0;for(let F=0;F<f;F++){let V=0;for(let H=F*h;H<(F+1)*h;H++){let $=u[H];if(x+$[0]<0||x+$[0]>=r||_+$[1]<0||_+$[1]>=s)continue;let j=p+$[2],ae=(n[j]-T)*o;if(H===F*h&&e[j]!==e[p]&&(!e[j]||ae<-.2)&&E++,!e[j]||Math.abs(ae)>m*2.75)continue;let de=(g*$[0]+v*$[1]+M*ae-d)/Math.sqrt($[3]*$[3]+ae*ae)-.07;V=Math.max(V,de*$[4]*Math.max(0,1-Math.abs(ae)/m*.39))}S+=V}let C=Math.max(.39,1-S/f*1.23-.075*Math.min(1,E*.27)),D=p*4;(e[p]===a||e[p]===l)&&E>1?(i[D]=255,i[D+1]=160,i[D+2]=58):(i[D]*=C,i[D+1]*=C,i[D+2]*=C+.06*(1-C))}}var wp=`#version 300 es
precision highp float;
layout(location=0) in vec3 aPosition;
layout(location=1) in vec3 aNormal;
uniform mat4 uMatrix;
uniform mat3 uNormal;
uniform vec4 uFrame;
uniform float uOverlay;
out vec3 normal;
out vec3 bary;
void main(){
  vec3 pos=(uMatrix*vec4(aPosition,1.)).xyz;
  gl_Position=vec4(pos.xy*uFrame.xy+uFrame.zw,-(pos.z+uOverlay)/700.,1.);
  normal=uNormal*aNormal;
  int p=gl_VertexID%3;
  bary=p==0?vec3(1.,0.,0.):p==1?vec3(0.,1.,0.):vec3(0.,0.,1.);
}`,Ep=`#version 300 es
precision highp float;
precision highp int;
uniform vec4 uPaint;
uniform float uOverlay;
uniform vec3 uFinish;
uniform mat3 uLight;
uniform vec2 uId;
uniform sampler2D uUnder;
uniform bool uWire;
in vec3 normal;
in vec3 bary;
layout(location=0) out vec4 colour;
layout(location=1) out vec4 info;
void main(){
  vec3 n=normalize(normal+vec3(0.,0.,0.0000001));
  if(uOverlay>0.&&n.z<=0.)discard;
  if(n.z<0.)n=-n;
  float k=max(0.,dot(n,uLight*vec3(-.53,.72,.45)));
  float f=max(0.,dot(n,uLight*vec3(.79,.26,.55)));
  float back=max(0.,dot(n,uLight*vec3(.68,.46,-.57)));
  float s=max(0.,dot(n,uLight*vec3(-.31,.43,.848)));
  float s2=max(0.,dot(n,uLight*vec3(.8,.13,.584)));
  float fres=(1.-n.z)*(1.-n.z);
  float glow=uFinish.y;
  float metal=uFinish.x;
  float diff=.55+n.y*.132+.43*k+.165*f+.28*back+glow;
  float shine=(22.+metal*50.)*fres+(25.+metal*62.)*pow(s,26.)+(9.+metal*39.)*pow(s2,54.)+38.*back*back;
  if(metal>.52){
    // A brushed, studio-strip environment reflected in the view-space normal.
    diff*=.82+.18*sin(9.*n.y+n.x*1.5);
    shine+=pow(max(0.,cos(11.*n.y+n.x*2.)),7.)*28.;
  }
  vec3 rgb=(vec3(diff)+vec3(-.068,-.012,.065)*(1.-k))*uPaint.rgb+vec3(.91,1.,1.14)*shine+vec3(glow*26.,0.,0.);
  if(uWire){
    vec3 edge=smoothstep(vec3(0.),fwidth(bary)*.92,bary);
    float wire=1.-min(edge.x,min(edge.y,edge.z));
    rgb=mix(vec3(19.,26.,34.)+rgb*vec3(.12,.15,.18),vec3(155.,181.,218.)+diff*vec3(64.,42.,28.),wire);
  }
  rgb=mix(rgb,vec3(299.,151.,47.),uFinish.z*(.26+.47*fres))/255.;
  float alpha=1.;
  if(uPaint.a<1.){
    vec4 prev=texelFetch(uUnder,ivec2(gl_FragCoord.xy),0);
    float a=min(1.,uPaint.a+.38*fres);
    if(prev.a>0.)rgb=mix(prev.rgb,rgb,a);
    else alpha=a;
  }
  colour=vec4(rgb,alpha);
  info=vec4(n.xy*.5+.5,uId);
}`,Tp=`#version 300 es
void main(){
  vec2 a=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
  gl_Position=vec4(a,0.,1.);
}`,Ap=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform sampler2D uColour;
uniform sampler2D uInfo;
uniform sampler2D uDepth;
uniform float uScale;
uniform float uRadius;
uniform int uSelect;
uniform int uHover;
uniform int uQuality;
uniform vec3 uSamples[32];
out vec4 result;
int indexOf(vec2 ba){return int(ba.x*255.+.5)+int(ba.y*255.+.5)*256;}
void main(){
  ivec2 coords=ivec2(gl_FragCoord.xy);
  vec4 base=texelFetch(uColour,coords,0);
  if(base.a<=0.){result=vec4(0.);return;}
  if(uQuality>0){
    vec4 b=texelFetch(uInfo,coords,0);
    int id=indexOf(b.ba);
    float z=texelFetch(uDepth,coords,0).r;
    vec2 xy=b.xy*2.-1.;
    vec3 normal=vec3(xy,sqrt(max(0.,1.-dot(xy,xy))));
    // Suppress contact shadows below the physical film and z-buffer offsets.
    float contactBias=max(.04,uScale*.015);
    float total=0.;
    float outline=0.;
    ivec2 size=textureSize(uColour,0);
    for(int i=0;i<8;i++){
      float occ=0.;
      for(int j=0;j<4;j++){
        vec3 sampleOffset=uSamples[i*4+j];
        vec2 off=sampleOffset.xy;
        ivec2 pixel=coords+ivec2(off);
        if(min(pixel.x,pixel.y)<0||pixel.x>=size.x||pixel.y>=size.y)continue;
        float d=texelFetch(uDepth,pixel,0).r;
        float dz=(z-d)*1400.*uScale;
        if(j==0&&dz<-.2&&id!=indexOf(texelFetch(uInfo,pixel,0).ba))outline+=1.;
        if(d==1.||abs(dz)>uRadius*2.75)continue;
        vec3 v=vec3(off,dz);
        float q=(dot(v,normal)-contactBias)/length(v)-.07;
        occ=max(occ,q*sampleOffset.z*max(0.,1.-abs(dz)/uRadius*.39));
      }
      total+=occ;
    }
    float ao=max(.39,1.-total/8.*1.23-.075*min(1.,outline*.27));
    if((id==uSelect||id==uHover)&&outline>1.)base.rgb=vec3(1.,.627,.227);
    else base.rgb*=vec3(ao,ao,ao+.06*(1.-ao));
  }
  result=vec4(base.rgb*base.a,base.a);
}`;function Ac(i,e,t){let n=i.createProgram();for(let[s,o]of[[i.VERTEX_SHADER,e],[i.FRAGMENT_SHADER,t]]){let a=i.createShader(s);if(i.shaderSource(a,o),i.compileShader(a),!i.getShaderParameter(a,i.COMPILE_STATUS))throw Error(i.getShaderInfoLog(a));i.attachShader(n,a),i.deleteShader(a)}if(i.linkProgram(n),!i.getProgramParameter(n,i.LINK_STATUS))throw Error(i.getProgramInfoLog(n));let r={};for(let s=0;s<i.getProgramParameter(n,i.ACTIVE_UNIFORMS);s++){let o=i.getActiveUniform(n,s).name;r[o.split("[")[0]]=i.getUniformLocation(n,o)}return{program:n,...r}}function Cc(i){let e=i.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1,powerPreference:"default"});if(!e)return null;let t=Ac(e,wp,Ep),n=Ac(e,Tp,Ap),r=e.createFramebuffer(),s=Array.from({length:4},()=>e.createTexture()),[o,a,l,c]=s,h=new WeakMap,f=new Le,u=new _e,d=new Uint8Array(4),m=0,p=0;e.bindFramebuffer(e.FRAMEBUFFER,r);function x(E,C){if(!(E===m&&C===p)){m=i.width=E,p=i.height=C,e.viewport(0,0,E,C),e.activeTexture(e.TEXTURE0);for(let D of s)e.bindTexture(e.TEXTURE_2D,D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),D===l?e.texImage2D(e.TEXTURE_2D,0,e.DEPTH_COMPONENT24,E,C,0,e.DEPTH_COMPONENT,e.UNSIGNED_INT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,E,C,0,e.RGBA,e.UNSIGNED_BYTE,null);for(let[D,F]of[[e.COLOR_ATTACHMENT0,o],[e.COLOR_ATTACHMENT1,a],[e.DEPTH_ATTACHMENT,l]])e.framebufferTexture2D(e.FRAMEBUFFER,D,e.TEXTURE_2D,F,0);if(e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error("WebGL buffer")}}function _(E){if(h.has(E))return h.get(E);let C=0,D=new WeakMap,F=e.createVertexArray();E.traverse(H=>{if(H.isMesh){let $=H.geometry.attributes.position.count;D.set(H,[C,$]),C+=$}}),e.bindVertexArray(F);for(let[H,$]of["position","normal"].entries()){let j=new Float32Array(C*3);E.traverse(de=>{de.isMesh&&j.set(de.geometry.attributes[$].array,D.get(de)[0]*3)});let ae=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,ae),e.bufferData(e.ARRAY_BUFFER,j,e.STATIC_DRAW),e.enableVertexAttribArray(H),e.vertexAttribPointer(H,3,e.FLOAT,!1,0,0)}e.bindVertexArray(null);let V={vao:F,location:D};return h.set(E,V),V}let b=Object.keys(wn),g=new Float32Array(96),v=new Float32Array(16),M=new Float32Array(9);function T(E,C,D,F,V){let{select:H=0,hover:$=0,light:j=0,wire:ae=!1,fast:de=!1}=V,{vao:Ce,location:k}=_(E),X=Ls(C,D,F),N=C.scale;e.bindFramebuffer(e.FRAMEBUFFER,r),x(D,F),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.enable(e.DEPTH_TEST),e.depthFunc(e.LEQUAL),e.bindVertexArray(Ce),e.useProgram(t.program),e.uniform4f(t.uFrame,2*N/D,2*N/F,2*C.x/D,-2*C.y/F);let oe=j*Math.PI/180,xe=Math.cos(oe),ve=Math.sin(oe);e.uniformMatrix3fv(t.uLight,!1,[xe,0,-ve,0,1,0,ve,0,xe]),e.uniform1i(t.uWire,+ae),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,c),e.uniform1i(t.uUnder,3);let ce=Object.fromEntries(b.map(Re=>[Re,ba(Re,V)])),Me=[[],[],[]];E.updateMatrixWorld(!0),E.traverseVisible(Re=>{Re.isMesh&&Me[ce[Re.userData.color].opacity<1?2:Re.userData.layer>1?1:0].push(Re)});for(let[Re,be]of Me.entries()){e.depthMask(Re!==1),Re===2&&be.length&&(e.readBuffer(e.COLOR_ATTACHMENT0),e.copyTexSubImage2D(e.TEXTURE_2D,0,0,0,0,0,D,F));for(let Ge of be){f.multiplyMatrices(X.matrix,Ge.matrixWorld),u.getNormalMatrix(f);let{color:lt,layer:$e,p:We}=Ge.userData,z=We.idx,{rgb:G,opacity:q,metal:Q,glow:ee}=ce[lt];e.uniformMatrix4fv(t.uMatrix,!1,f.toArray(v)),e.uniformMatrix3fv(t.uNormal,!1,u.toArray(M)),e.uniform4f(t.uPaint,G[0],G[1],G[2],q),e.uniform3f(t.uFinish,Q,ee,H===z?1:$===z?.56:0),e.uniform1f(t.uOverlay,$e>1?.003:0),e.uniform2f(t.uId,(z&255)/255,(z>>8)/255);let[ue,he]=k.get(Ge);e.drawArrays(e.TRIANGLES,ue,he)}}e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.disable(e.DEPTH_TEST),e.useProgram(n.program),[n.uColour,n.uInfo,n.uDepth].forEach((Re,be)=>{e.activeTexture(e.TEXTURE0+be),e.bindTexture(e.TEXTURE_2D,s[be]),e.uniform1i(Re,be)});let Fe=Math.max(4,Math.min(N*6,Math.max(D,F)*.063));for(let Re=0;Re<8;Re++)for(let be=0;be<4;be++){let Ge=1+(Fe-1)*((be+.28)/4)**1.65,lt=Math.PI*Re/4;g.set([Math.round(Ge*Math.cos(lt)),Math.round(Ge*Math.sin(lt)),1-Ge/Fe*.45],(4*Re+be)*3)}if(e.uniform3fv(n.uSamples,g),e.uniform1f(n.uRadius,Fe),e.uniform1f(n.uScale,N),e.uniform1i(n.uQuality,+(!de&&!ae)),e.uniform1i(n.uSelect,H),e.uniform1i(n.uHover,$),e.drawArrays(e.TRIANGLES,0,3),e.isContextLost())throw Error("WebGL context lost")}function S(E,C){return E<0||C<0||E>=m||C>=p?0:(e.bindFramebuffer(e.READ_FRAMEBUFFER,r),e.readBuffer(e.COLOR_ATTACHMENT1),e.readPixels(E,p-1-C,1,1,e.RGBA,e.UNSIGNED_BYTE,d),e.readBuffer(e.COLOR_ATTACHMENT0),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),d[2]+d[3]*256)}return{frame:T,pick:S,limit:Math.min(8192,e.getParameter(e.MAX_TEXTURE_SIZE))}}var wi=i=>!i.only&&!fe[i.view]&&(!i.step||[11,12,19].includes(i.step))&&!i.explode;function An(i,e,t,n,r,s,o=1){i.beginPath(),i.strokeStyle=s,i.lineWidth=o,i.moveTo(e,t),i.lineTo(n,r),i.stroke()}function Rc(i,e,t,n,r,s){if(n<=.1||r<=.1)return;i.save(),i.translate(e,t),i.scale(n,r);let o=i.createRadialGradient(0,0,0,0,0,1);o.addColorStop(0,"rgba(0,3,7,"+s+")"),o.addColorStop(.38,"rgba(0,3,7,"+s*.7+")"),o.addColorStop(1,"rgba(0,3,7,0)"),i.fillStyle=o,i.fillRect(-1,-1,2,2),i.restore()}function Cp(i,e,t,n,r,s,o,a){let l=r/n;i.save(),i.translate(e,t),i.scale(1,l),i.rotate(-s*Math.PI/180);let c=Math.min(2.7*n,3e3),h=Pt(n/5,16,86),f=i.createRadialGradient(0,0,0,0,0,c);f.addColorStop(0,"rgba(173,192,209,.27)"),f.addColorStop(.52,"rgba(154,181,204,.13)"),f.addColorStop(1,"rgba(154,181,204,0)"),i.beginPath();let u=Math.floor(c/h);for(let d=-u;d<=u;d++){let m=d*h;i.moveTo(m,-c),i.lineTo(m,c),i.moveTo(-c,m),i.lineTo(c,m)}i.strokeStyle=f,i.lineWidth=1.14,i.stroke(),i.restore()}function Rp(i,e,t,n,r,s){let o=(l,c)=>[e+Math.cos(l)*n*c,t+Math.sin(l)*r*c],a=(l,c,h,f=0,u=2*Math.PI)=>{i.beginPath(),i.ellipse(e,t,n*l,r*l,0,f,u),i.strokeStyle=c,i.lineWidth=h,i.stroke()};a(1,"rgba(167,187,209,.48)",1),a(.953,"rgba(180,199,220,.23)",.75),a(1.05,"rgba(144,169,197,.24)",.75);for(let l=0;l<120;l++){let c=(3*l-s)*Math.PI/180,h=l%10===0;An(i,...o(c,1.006),...o(c,h?1.045:1.022),h?"rgba(194,211,225,.48)":"rgba(154,175,195,.32)",h?1.2:.8)}for(let l=0;l<4;l++){let c=l*Math.PI*.5-s*Math.PI/180;a(1.052,l===1?"rgba(255,137,63,.87)":"rgba(198,214,228,.61)",1.7,c-.048,c+.048)}}function Ic(i,e,t,n,r){let s=i.getContext("2d"),o=Math.min(2,window.devicePixelRatio||1),a=Math.round(t*o),l=Math.round(n*o);(i.width!==a||i.height!==l)&&(i.width=a,i.height=l),s.setTransform(o,0,0,o,0,0),s.clearRect(0,0,t,n);let c=wi(r),h=e.scale;if(c&&e.pitch>-14&&h*90<Math.max(t,n)*1.8){let f=-(r.motions.combine||0)*.12,[u,d]=Mi(e,pe(0,f,1),t,n),m=h*69.2,p=m*Pt(.184+Math.sin(e.pitch*Math.PI/180)*.74,.122,1);r.grid&&(Cp(s,u,d,m,p,e.yaw,t,n),Rp(s,u,d,m,p,e.yaw)),Rc(s,u,d,m*.91,p*.8,.43);for(let x of[-1,1]){let _=x>0?"left":"right";if(r.motions[_+"Knee"]>5||!r.study&&!fe[_+"-foot"].parts.some($t))continue;let[b,g]=Mi(e,pe(x*28,f,6),t,n);Rc(s,b,g,h*21,h*Pt(4.8+e.pitch*.16,4,20),.77)}}else if(r.grid){let f=Pt(6*h,22,54),u=t/2+e.x,d=n/2+e.y,m=s.createRadialGradient(u,d,10,u,d,Math.max(t*.65,n*.62));m.addColorStop(0,"rgba(177,193,207,.132)"),m.addColorStop(.83,"rgba(163,186,209,.045)"),m.addColorStop(1,"rgba(132,159,189,0)");for(let p=u%f;p<t;p+=f)An(s,p,0,p,n,m,p===u?.97:.8);for(let p=d%f;p<n;p+=f)An(s,0,p,t,p,m,p===d?.97:.8);for(let p=-6;p<=6;p++)for(let x=-6;x<=6;x++){let _=u+p*f*4,b=d+x*f*4;An(s,_-3,b,_+3,b,"rgba(167,184,202,.135)"),An(s,_,b-3,_,b+3,"rgba(167,184,202,.135)")}}r.measure&&c&&Ip(s,e,t,n)}function Ip(i,e,t,n){let r=Math.max(60,t/2+e.x-Math.min(t*.365,e.scale*72)),s=c=>Mi(e,pe(0,c,0),t,n)[1],o=t>620;i.save(),i.lineWidth=1,An(i,r,s(0),r,s(180),"rgba(231,238,244,.42)");for(let c=0;c<=180;c+=5){let h=s(c);An(i,r-3,h,r+(c%20===0?7:1),h,"rgba(237,241,245,.37)")}i.font='12px "Plex", monospace',i.textAlign="right",i.textBaseline="middle";let a=o?[[180,"头顶"],[151,"肩轴"],[104,"髋轴"],[70,"膝轴"],[17,"踝轴"],[0,"足底"]]:[[180,""],[104,""],[70,""],[0,""]],l=-100;for(let[c,h]of a){let f=s(c);if(f-l<17)continue;l=f;let u=c===180;i.fillStyle=u?"#ff954c":"#c3cfdd",i.fillText((h?h+"  ":"")+c+(u?" mm":""),r-8,f),i.setLineDash([3,4]),An(i,r,f,t/2+e.x,f,u?"rgba(255,148,72,.65)":"rgba(196,213,227,.38)"),i.setLineDash([])}i.restore()}function Pc(i){let e=pr(i.yaw,i.pitch),t=[[1,0,0],[0,1,0],[0,0,1]].flatMap((r,s)=>[1,-1].map(o=>{let a=pe(...r).multiplyScalar(o).applyMatrix4(e),l=Math.hypot(a.x,a.y),c=l<.001?0:Math.max(30,17/l);return{x:45+a.x*c,y:45-a.y*c,z:a.z,i:s,sign:o}})).sort((r,s)=>r.z-s.z),n="";for(let{x:r,y:s,z:o,i:a,sign:l}of t){let c=["#fb806c","#7fd7a0","#7cb4ff"][a];n+=`<line x1="45" y1="45" x2="${r}" y2="${s}" stroke="${c}" stroke-width="${l>0?1.75:1.12}" opacity="${l>0?.92:.55}"/>`}n+='<circle cx="45" cy="45" r="3" fill="#ced7df"/>';for(let{x:r,y:s,z:o,i:a,sign:l}of t){let c=["#fc826c","#7ad19b","#79b2ff"][a],h=[["right","left"],["bottom","top"],["rear","front"]][a][+(l===1)],f=l>0?c:"#252e39";n+=`<g data-action="angle:${h}" class="axis-item"><circle cx="${r}" cy="${s}" r="${l===1?8.2:4}" fill="${f}" stroke="${c}" stroke-width="1.1"/>${l>0?`<text x="${r}" y="${s+4}" text-anchor="middle" font-size="12" font-weight="700" fill="#18212b">${"XYZ"[a]}</text>`:""}</g>`}return`<svg viewBox="0 0 90 90" fill="none" aria-hidden="true">${n}</svg>`}function Dc(i,e,t,n,{onPart:r,onHover:s,onCamera:o,onReady:a}){let{canvas:l,stage:c,axes:h,studio:f}=n,u,d,m,p,x,_=0,b=0,g=1,v=0,M=0,T=!0,S=!1,E=!1,C=!1,D=!1,F=l,V=()=>{_=Math.max(2,c.clientWidth),b=Math.max(2,c.clientHeight)};function H(){u=null,d=F.getContext("2d",{alpha:!0}),d||(F=l.cloneNode(!1),l.replaceWith(F),d=F.getContext("2d",{alpha:!0})),c.dataset.engine="software"}if(t.engine!=="software")try{u=Cc(F)}catch(I){console.warn("WebGL unavailable",I)}u?(c.dataset.engine="webgl2",F.addEventListener("webglcontextlost",I=>{I.preventDefault(),u&&(H(),de())})):H();let $=()=>p?[p.yaw,p.pitch]:t.angle,j=()=>{let I=_<680,B=b<480,te=b<348,ne=window.innerWidth<=780,we=window.innerWidth>window.innerHeight&&window.innerHeight<=540,ge=c.classList.contains("opened"),Oe=ge&&(!ne||we)?Math.min(_*.47,298):0,w=B?te?14:40:I?66:24,O=B?110:I?133:139;we&&(w=_>540?14:42,O=_<689?81:51),ne&&!we&&(w=Math.max(w,72),O=(_<=445?162:148)+Math.max(0,n.stage.clientHeight-(n.bottom?.offsetTop||b)-155),t.part?O+=90:t.tab!=="parts"&&!t.mark&&(O+=53),ge&&(O=Math.max(O,Math.min(b-146,169+(n.toolbox?.offsetHeight||0)))));let U=I?48:66,Y=I?13:40;return _<520&&(U=window.innerWidth<=780?22:44,Y=12,window.innerWidth<=780&&(U=14,Y=14)),!I&&b>560&&_/b<1.06&&wi(t)&&(w=76),_<645&&b>695&&wi(t)&&!ne&&(w=89),!wi(t)&&!B&&(w=I?96:91,U+=12,Y+=12),t.measure&&(Y+=I?30:90),B&&_>570&&!Oe&&(Y=55),we&&_<710&&t.tab!=="parts"&&(O+=28),t.only&&!B&&(w+=8),[Y,w,U+Oe,Math.min(b*(ne&&!we?.69:.38),O)]};function ae(I=$(),B=null,te=!0){if(V(),t.mark&&!t.context&&!B)return Dl(pt(t.mark),_,b,j(),I,t.macro);let ne=B||null,we=ne?.63:wi(t)?.951:t.only?.79:.885,ge=hc(m,_,b,I,we,j(),ne,te);return ge.box.isEmpty()&&B?ae(I):(ge.box.isEmpty()&&(ge.scale=2,ge.center.set(0,90,0)),ge)}function de(){if(!p||!m)return;let I=!T,B=window.devicePixelRatio||1,te=u?I?Math.min(B,1.15):Math.max(1.75,B):I?Math.min(.65,400/b):Math.max(1.44,B);g=Math.max(.18,Math.min(te,Math.sqrt((u?I?135e4:39e5:I?33e4:2e6)/(_*b)),(u?.limit||6e3)/Math.max(_,b)));let we=Math.round(_*g),ge=Math.round(b*g),Oe={...p,x:p.x*g,y:p.y*g,scale:p.scale*g},w=De[t.part],O={metal:t.metal,fast:I,wire:t.mode==="wire",light:t.light,select:w&&!t.only?w.idx:0};try{u&&u.frame(m,Oe,we,ge,O)}catch(U){console.warn("Software fallback",U),H()}d&&((F.width!==we||F.height!==ge)&&(F.width=we,F.height=ge),x=Tc(m,Oe,we,ge,O),d.putImageData(new ImageData(x.data,we,ge),0,0)),Ic(f,p,_,b,t),Ce(),h.innerHTML=Pc(p),S||(S=!0,a?.(u?"webgl2":"software")),I||o?.(p)}function Ce(){let I=n["mark-spot"],B=pt(t.mark);if(I.hidden=!0,!B||!t.context||!$t(De[B.part]))return;let te=ws(B),[ne,we]=Mi(p,te.center,_,b),ge=Math.PI/180,Oe=Math.cos((p.yaw-te.yaw)*ge)*Math.cos(p.pitch*ge)*Math.cos(te.pitch*ge)+Math.sin(p.pitch*ge)*Math.sin(te.pitch*ge);if(Oe<.24||ne<0||we<0||ne>_||we>b||Oe<.995&&ve(ne,we)!==De[B.part].idx)return;let w=Math.min(Math.min(_,b)*.57,Math.max(29,p.scale*Math.max(B.width,B.height||0)*1.12+12));I.style.width=I.style.height=w+"px",I.style.left=ne+"px",I.style.top=we+"px",I.dataset.side=ne+w*.5>_*.73?"left":"right",I.firstElementChild.textContent=B.id,I.hidden=!1}function k(I=!1){T=!I,clearTimeout(M),I&&(M=setTimeout(()=>{E||k()},132)),v||(v=requestAnimationFrame(()=>{v=0,de()}))}function X(I=!0,B=null,te=!1){m=t.study?e:i,(I||!p)&&(p=ae(B||$(),null,!te),C=!1),k(te)}function N(I){X(!0,I)}function oe(){t.part&&$t(De[t.part])&&!t.only?(p=ae($(),I=>I.key===t.part),C=!0,k()):X()}function xe(I,B=0,te=0,ne=!1){mr(p,0,0,"zoom",I,[B,te]),C=!0,k(ne)}function ve(I,B){if(!p||!S||I<0||B<0||I>=_||B>=b)return 0;let te=Math.floor(I*g),ne=Math.floor(B*g);return u?u.pick(te,ne):x?.pick[ne*x.width+te]||0}let ce=new Map,Me=I=>{let B=c.getBoundingClientRect();return[I.clientX-B.left,I.clientY-B.top]},Fe,Re,be=!1,Ge=!1,lt,$e=0,We=0;function z(I){if(clearTimeout(lt),I.pointerType==="touch"||E||!p||v)return;let[B,te]=Me(I);lt=setTimeout(()=>{E||s?.(ve(B,te),B,te)},82)}function G(){clearTimeout(lt),s?.(0)}function q(I){if(!ce.has(I.pointerId)){z(I);return}let B=I.pointerId,te=ce.get(B),ne=Me(I),we=ne[0]-te[0],ge=ne[1]-te[1];if(!(!be&&Math.hypot(ne[0]-Fe[0],ne[1]-Fe[1])<4)){if(be=!0,ce.set(B,ne),ce.size>=2){let Oe=Array.from(ce).find(([U,Y])=>U!==B)[1],w=Math.hypot(Oe[0]-te[0],Oe[1]-te[1]),O=Math.hypot(Oe[0]-ne[0],Oe[1]-ne[1]);mr(p,we*.5,ge*.5,"pan"),O>0&&w>0&&mr(p,0,0,"zoom",O/w,[(ne[0]+Oe[0]-_)/2,(ne[1]+Oe[1]-b)/2]),C=!0}else mr(p,we,ge,Ge||I.shiftKey?"pan":"rotate"),(Ge||I.shiftKey)&&(C=!0);k(!0)}}function Q(I){if(!p||I.button>2)return;I.preventDefault(),G();let B=Me(I);ce.set(I.pointerId,B),ce.size===1?(Ge=I.button===2||I.button===1||I.shiftKey,Fe=B,Re=performance.now(),be=!1):be=!0,E=!0,c.classList.add("drag");try{n.hit.setPointerCapture(I.pointerId)}catch{}}function ee(I){if(ce.has(I.pointerId)&&(ce.delete(I.pointerId),!ce.size)){if(E=!1,c.classList.remove("drag"),be)k();else if(!Ge&&I.type==="pointerup"&&performance.now()-Re<760){let[B,te]=Me(I),ne=ve(B,te),we=performance.now(),ge=we-$e<325&&ne===We;$e=we,We=ne,r?.(ne,ge)}}}let ue=n.hit;ue.addEventListener("pointerdown",Q),ue.addEventListener("pointermove",q);for(let I of["pointerup","pointercancel","lostpointercapture"])ue.addEventListener(I,ee);ue.addEventListener("pointerleave",G),ue.addEventListener("contextmenu",I=>I.preventDefault()),ue.addEventListener("wheel",I=>{if(!p)return;I.preventDefault(),G();let[B,te]=Me(I),ne=I.deltaY*(I.deltaMode===1?18:I.deltaMode===2?250:1);xe(Math.exp(Math.min(.5,Math.max(-.5,-ne*(I.ctrlKey?.007:.00135)))),B-_/2,te-b/2,!0)},{passive:!1});function he(){if(!p)return;let I=_,B=b;V(),(I!==_||B!==b)&&X(!0)}return new ResizeObserver(he).observe(c),{angle:$,update:X,zoom:xe,look:N,center:oe,request:k,resize:he,pick:ve,get cam(){return p},get zoomed(){return C},get engine(){return u?"webgl2":"software"}}}var at=i=>document.getElementById(i),Ei=(i,e=document)=>Array.from(e.querySelectorAll(i)),Mr=(i,e)=>{i.hidden=!e,i.innerHTML=e||""},Lc=(i,e)=>{i.classList.toggle("on",!!e),i.setAttribute("aria-pressed",String(!!e))},gt=()=>window.innerWidth<=780,Us=i=>(i.code||"POM")+" · "+i.name,Fs=i=>i.split(":")[1];function Ns(i,e,t=!1){if(!e)return;let n=e.getBoundingClientRect(),r=i.getBoundingClientRect();(t||n.top<r.top||n.bottom>r.bottom)&&(i.scrollTop+=n.top-r.top-6)}function Pp(i,e){let t=Number(i.min||0),n=Number(i.max||100);i.value=e,i.style.setProperty("--level",(e-t)/(n-t)*100+"%")}function Sa(i,e){Ei('[data-range="'+i+'"]').forEach(t=>Pp(t,e)),Ei('[data-out="'+i+'"]').forEach(t=>t.textContent=e+(i==="light"?"°":"%"))}function Uc({makeDisplay:i=Dc,model:e=null,study:t=null}={}){let n=e||rc().root,r=t||sc();Ll((w,O)=>dr({...Ps(),view:w,mark:O,stand:!1,effects:"hide"}));let s=pa(location.search);dr(s);let o=Object.fromEntries(["stage","studio","kit","hit","mark-spot","bottom","catalog","pane-top","pane-list","pane-middle","pane-bottom","selection","toolbox","legal","guidebar","modal","pick-desc","exploder","empty","toast","hover","header","workbench","aria"].map(w=>[w,at(w)]));o.axes=at("axis"),o.canvas=o.kit;let{stage:a,catalog:l,modal:c}=o,h=o["pane-list"],f=o["pane-top"],u=o["pane-middle"],d=o["pane-bottom"],m="",p="",x="",_=window.innerWidth,b,g,v=null,M;function T(w){o.toast.textContent=w,o.toast.hidden=!1,clearTimeout(b),b=setTimeout(()=>o.toast.hidden=!0,2400)}function S(){o.toast.hidden=!0,o.hover.hidden=!0}function E(w=location.pathname){return w+ma(s,M?.cam)}function C(){try{let w=E();location.protocol!=="file:"&&w!==location.pathname+location.search&&history.replaceState(null,"",w)}catch{}}function D(w){o.workbench.classList.toggle("closed",!w),o.workbench.classList.toggle("sidebar",w),l.setAttribute("aria-hidden",String(!w)),l.inert=!w,w&&gt()&&Ce(!1)}function F(){gt()&&D(!1)}function V(){let w=gt()||o.workbench.classList.contains("closed");o["pick-desc"].hidden=!s.part||!w,o.guidebar.hidden=!!s.mark||s.tab==="parts"||!!s.part||!w}function H(w,O=""){c.open||(v=document.activeElement),s.modal=w,c.dataset.panel=w.split(":")[0],c.innerHTML=Ec(s,M?.engine),c.open||c.showModal(),w==="copy"&&(at("copy-url").value=O||j(),at("copy-url").focus(),at("copy-url").select())}function $(w=!0){c.open&&c.close(),s.modal="",w&&v?.isConnected&&v.focus({preventScroll:!0}),v=null,C()}function j(){let w={...s};return["recheck","refs","compare","ortho","guide","ledger","report"].includes(w.modal)||(w.modal=""),location.href.split(/[?#]/)[0]+ma(w,M?.cam)}async function ae(){let w=j();try{if(!navigator.clipboard)throw Error("clipboard unavailable");await navigator.clipboard.writeText(w),c.open&&$(),T("当前视图链接已复制")}catch{H("copy",w)}}function de(){let w=o.toolbox.querySelector(".tool-body")?.scrollTop||0,O=p!==s.tool;Mr(o.toolbox,wc(s)),!O&&s.tool&&(o.toolbox.querySelector(".tool-body").scrollTop=w),p=s.tool,a.classList.toggle("opened",!!s.tool),Ei('[data-action^="tool:"]').forEach(U=>Lc(U,Fs(U.dataset.action)===s.tool))}function Ce(w=!0){s.tool&&(s.tool="",de(),w&&M.update(!0))}function k({scroll:w="",preserveInput:O=!0}={}){let U=h.scrollTop,Y=m!==s.tab,Te=at("query");if(s.mark)!Te||Y||!O?f.innerHTML=Ol(s):Te.value!==s.query&&(Te.value=s.query),f.classList.toggle("searching",!!s.query),u.innerHTML=Bl(s),h.innerHTML=kl(s),d.innerHTML=zl(s);else if(s.tab==="parts")!Te||Y||!O?f.innerHTML=mc(s):Te.value!==s.query&&(Te.value=s.query),f.classList.toggle("searching",!!s.query),u.innerHTML=xc(s),h.innerHTML=yc(s),d.innerHTML=gc(s);else{let He=bc(s);f.innerHTML=He.top,u.innerHTML="",h.innerHTML=He.body,d.innerHTML=He.bottom}l.dataset.view=s.tab,o.selection.innerHTML=_a(s),s.part&&(o["pick-desc"].innerHTML=_a(s)),Mr(o.guidebar,Sc(s)),V(),at("mobile-open").textContent={parts:"零件",steps:"步骤",flow:"流程",marks:"清单"}[s.tab],m=s.tab,h.scrollTop=Y||w==="top"?0:U,s.tab==="parts"&&w==="part"&&Ns(h,h.querySelector('[data-part="'+s.part+'"]')),s.tab==="parts"&&w==="group"&&Ns(h,h.querySelector('[data-group="'+s.expanded+'"]'),!0),s.mark&&(Y||w==="step"||w==="mark")&&Ns(h,h.querySelector('.mark-row[aria-pressed="true"]')),!s.mark&&s.tab!=="parts"&&(Y||w==="step")&&Ns(h,h.querySelector(".guide-item.current"),!0)}function X(){Ei("#navigation [data-action]").forEach(He=>He.setAttribute("aria-current",Fs(He.dataset.action)===s.tab?"page":"false")),at("model-title").innerHTML=s.mark?Hl(s):vc(s),a.classList.toggle("checking",!!s.mark),Mr(at("mark-controls"),s.mark?ta(s):""),Ei(".mode").forEach(He=>{let wt=Fs(He.dataset.action);Lc(He,wt===s.mode),He.disabled=wt==="frame"&&(s.mark||s.only||s.study||!!(fe[s.view]&&!fe[s.view].parts.some(hn=>hn.inside)))});let w=!!s.mark||s.only||s.study;at("explode").disabled=w,o.exploder.classList.toggle("muted",w),Sa("explode",s.explode),a.classList.toggle("guide-mode",s.tab!=="parts"),a.classList.toggle("has-selection",!!s.part),a.classList.toggle("solo",!!s.only);let O=s.study||Ze.some($t);Mr(o.empty,O?"":`<div>${le("blind",28)}<p>当前范围内没有可见零件</p>${se("restore-hidden","恢复显示","soft")}</div>`);let U=document.fullscreenElement||document.documentElement.classList.contains("focus-screen"),Y=U?"退出全屏":"全屏查看",Te=document.querySelector(".full-button");Te.innerHTML=le(U?"restore":"maximize",19),Te.title=Y,Te.setAttribute("aria-label",Y)}function N({fit:w=!0,pose:O=!1,scroll:U="",renderList:Y=!0}={}){S(),dr(s),X(),Y&&k({scroll:U}),de(),M.update(w,O?s.angle:null),C()}function oe(w,O=!1,U=!1){!fe[w]&&w!=="full"||(Ft(s,w,O),s.mode==="frame"&&w!=="full"&&!fe[w].parts.some(Y=>Y.inside)&&(s.mode="solid"),w!=="full"&&fe[w].parts.every(Y=>s.hidden.has(Y.key))&&_r(s,fe[w],!0),U||F(),N({pose:!0,scroll:w==="full"?"top":"group"}))}function xe(w){jn(s,w),N({pose:!0,scroll:"step"})}function ve(w){s.tab==="steps"?jn(s,w):Si(s,w),N({pose:!0,scroll:"step"})}function ce(w){if(w<1)return;let O=s.tab==="steps"?Yn.length:Lt.length;if(w>O){Ge();return}ve(w)}function Me(w,O=!0,U=!1){let Y=pt(w);Y&&(xr(s,w,O),U||F(),N({pose:!0,scroll:"mark"}),o.aria.textContent=Y.id+" · "+Y.name+" · "+Y.location)}function Fe(w){let O=Xn(s),U=O.findIndex(Te=>Te.key===s.mark);if(!O.length){T("请先清除筛选");return}let Y=U<0?w<0?O.length-1:0:(U+O.length+w)%O.length;Me(O[Y].key)}function Re(w,O=!1){O&&(s.query=""),s.filter=w;let U=Xn(s);U.length&&!U.some(Y=>Y.key===s.mark)?Me(U[0].key,!0,!0):(k({scroll:"mark"}),X(),C())}function be(w){if(w===s.tab&&gt()&&o.workbench.classList.contains("closed")){D(!0),V();return}if(D(!0),w==="marks"){let O=s.mark||De[s.part]?.markings?.[0]?.key||fe[s.view]?.parts.find(U=>U.markings?.length)?.markings[0].key||lr;return Me(O,!0,!0)}w==="parts"&&Ft(s,"full"),w==="steps"&&jn(s,s.step||1),w==="flow"&&Si(s,s.flow||1),N({pose:!0,scroll:w==="parts"?"top":"step"})}function Ge(){Zn(s,{grid:!0}),D(!gt()),N({pose:!0,scroll:"top"})}function lt(){if(s.mark)s.context=s.macro=!1,xr(s,s.mark),s.light=0,s.metal=!1;else if(s.flow)Si(s,s.flow);else if(s.step)jn(s,s.step);else{let w=s.view;Zn(s,{view:w,expanded:fe[w]?w:"",angle:fe[w]?.angle||gr,grid:!0})}N({pose:!0,scroll:s.tab==="parts"?"group":"step"}),T("已恢复当前视图")}function $e(){let w=s.only||M.zoomed||gt();s.part="",s.only=!1,N({fit:w})}function We(w,O=!1,U=!1){let Y=De[w];if(!Y)return;let Te=s.only,He=!$t(Y),wt=s.query,hn=U||!O&&(He||s.view!==Y.group&&!s.query&&s.view!=="full"||!!wt);hn&&(Ft(s,Y.group,!0),s.query=U?"":wt,!Y.inside&&s.mode==="frame"&&(s.mode="solid"),Y.effect&&s.effects==="hide"&&(s.effects="auto"),Y.support&&(s.stand=!0,s.motions={...s.motions,fold:0})),s.only=!1,s.part=w,s.hidden.delete(w),s.expanded=Y.group,s.query&&!Qn(Y,s.query)&&(s.query=""),F(),!gt()&&o.workbench.classList.contains("closed")&&s.tab==="parts"&&!O&&D(!0),N({fit:hn||Te||gt()&&!M.zoomed,pose:hn,scroll:"part"}),o.aria.textContent="已选中 "+Us(Y)}function z(w,O){if(S(),s.tool&&a.clientWidth<775){Ce();return}if(s.study){let Y=r.children[w-1e3]?.name;fe[Y]&&T(fe[Y].name+" · 比例草模");return}if(s.mark){let Y=Ze[w-1];Y&&$t(Y)?H("part-info:"+Y.key):O&&M.update(!0);return}if(!w){s.part?$e():s.tool?Ce():O&&M.update(!0);return}let U=Ze[w-1];if(!(!U||!$t(U))){if(O&&s.part===U.key){M.center();return}s.only&&s.part===U.key||We(U.key,!0)}}function G(w,O,U){let Y=Ze[w-1];if(!Y||!$t(Y)||s.study){o.hover.hidden=!0;return}o.hover.textContent=Us(Y),o.hover.hidden=!1;let Te=o.hover;Te.style.left=Math.max(8,Math.min(O+14,a.clientWidth-Te.offsetWidth-8))+"px",Te.style.top=Math.max(6,U<46?U+15:U-Te.offsetHeight-11)+"px"}function q(w){at("startup").hidden=!0,at("cover").hidden=!0,document.documentElement.dataset.engine=w,a.classList.add("ready")}function Q(w,O,U=!1){let Y=Fs(w);if(w==="explode")s.explode=Ut(O);else if(w==="light")s.light=Ut(O,-85,85);else if(w.startsWith("motion:"))uc(s,Y,O);else return;if(Sa(w,O),Y==="fold")for(let He of["canopy","missiles"])Sa("motion:"+He,s.motions[He]||0),Ei('[data-range="motion:'+He+'"]').forEach(wt=>{wt.disabled=s.motions.fold>0,wt.closest(".range-row")?.classList.toggle("dim",wt.disabled)});dr(s);let Te=w==="explode"||w!=="light"&&!M.zoomed;U&&(X(),C()),M.update(Te,null,!U)}function ee(){s.part&&(s.only=!s.only,s.hidden.delete(s.part),s.only?(s.tool="",s.angle=fe[De[s.part].group].angle):s.angle=da(s),F(),N({pose:!0,scroll:"part"}))}function ue(w){let O=fe[w];if(!O)return;if(!O.node.visible){_r(s,O,!0),oe(w,!0);return}let U=O.parts.every(Y=>s.hidden.has(Y.key));_r(s,O,U),N()}function he(w){F(),s.tool=s.tool===w?"":w,s.tool&&s.part&&gt()&&(s.part="",s.only=!1),N()}function I(w){w==="frame"&&(s.study||s.mark)||(w==="frame"&&s.part&&!De[s.part].inside&&(s.part=""),s.mode=w,N())}function B(w,O){s[w]=O,fa(s),s.motions={},s.part="",s.only=!1,s.gear=!0,N()}function te(w){if(w==="marks")return Me(lr,!1);if(["recheck","refs","guide","ledger","ortho","compare","report"].includes(w)){H(w);return}if(w==="antenna"){We("head-d15"),s.only||ee();return}if(w==="side"||w==="back"){M.look(ln[w==="back"?"rear":"side"]),F();return}if(w==="mechanism"||w==="finish"){he(w==="mechanism"?"motion":"finish");return}if(w==="mesh"){I(s.mode==="wire"?"solid":"wire"),F();return}if(w==="burst"||w==="assembled"){s.explode=w==="assembled"||s.explode?0:92,F(),N();return}if(w==="blade"||w==="spear"||w==="core"){let O=w==="blade"?"sabers":w==="spear"?"javelin":"core";s.flow===8&&w!=="core"?(s.view=O,s.angle=fe[O].angle,s.part="",s.only=!1,s.effects="auto",s.mode="solid",s.explode=0):Ft(s,O),F(),N({pose:!0})}}function ne(w){if(s.mark){s.query=w,k({scroll:"top"}),Mr(at("mark-controls"),ta(s)),C();return}s.tab!=="parts"&&(Ft(s,"full"),D(!0)),s.query=w,s.expanded="",k({scroll:"top"}),C()}function we(){!s.mark&&s.tab!=="parts"&&(Ft(s,"full"),N({pose:!0,scroll:"top"})),D(!0),V(),at("query").focus(),at("query").select()}async function ge(){let w=document.documentElement;try{document.fullscreenElement?await document.exitFullscreen():w.classList.contains("focus-screen")?w.classList.remove("focus-screen"):w.requestFullscreen?await w.requestFullscreen():w.classList.add("focus-screen")}catch{w.classList.toggle("focus-screen")}X(),M.resize()}function Oe(w){if(!w)return;let[O,U]=w.split(":"),Y=["ink-pair","modal","part-info","step-list","source","compare-part","compare-angle","ortho","copy","close-modal"];switch(c.open&&!Y.includes(O)&&$(!1),O){case"home":return Ge();case"mark":{let Te=s.mark&&Xn(s).some(He=>He.key===U);return Me(U,!!Te)}case"ink-filter":return Re(U);case"ink-clear":return Re("all",!0);case"ink-step":return Fe(U==="prev"?-1:1);case"ink-toggle":return!s.mark||!["peel","macro","context"].includes(U)?void 0:(s[U]=!s[U],U==="context"&&(s.macro=!1),U==="macro"&&(s.context=!1),U==="peel"?N({renderList:!1,fit:!1}):(s.angle=pt(s.mark).readingAngle,N({pose:!0,renderList:!1})));case"ink-pair":s.recheck=St[+U]?+U:0,H("recheck"),C();return;case"tab":return be(U);case"collapse":D(!1),V();return;case"expand":D(!0),V();return;case"clear":ne(""),at("query").focus();return;case"search":{s.tab!=="parts"&&Ft(s,"full"),D(!0),ne(U),N({pose:!0,scroll:"top"});return}case"restore-hidden":return s.hidden.clear(),s.mode==="frame"&&(s.mode="solid"),s.effects="auto",s.stand=!0,N();case"full":return oe("full",!0);case"group":return oe(U,!0);case"expand-group":s.expanded=s.expanded===U?"":U,k({scroll:s.expanded?"group":""});return;case"eye-group":return ue(U);case"spread":{let Te=s.spread;fe[U].node.visible||(Ft(s,U,!0),_r(s,fe[U],!0),s.expanded=U),Te.has(U)?(Te.delete(U),s.explode&&s.view===U&&(s.explode=0)):(Te.add(U),s.part="",s.only=!1),F(),N({scroll:"group"});return}case"part":return We(U);case"locate":return We(U,!1,!0);case"deselect":return $e();case"only":return ee();case"hide":{s.hidden.has(U)?s.hidden.delete(U):(s.hidden.add(U),U===s.part&&(s.part="",s.only=!1)),N();return}case"detach":{let Te=s.detach.has(U);s.only=!1,s.hidden.delete(U),Te?s.detach.delete(U):s.detach.add(U),F(),N(),T(Te?"已装回 "+Us(De[U]):"已拆下 "+Us(De[U]));return}case"close-tool":return Ce();case"tool":return he(U);case"toggle":return s[U]=!s[U],(U==="stand"||U==="gear")&&s.part&&(s.part="",s.only=!1),N({fit:U!=="grid"&&U!=="metal"});case"mode":return I(U);case"weapon":case"shield":case"carry":return B(O,U);case"decals":return s.decals=U,N({fit:!1});case"effects":return s.effects=U,U==="hide"&&De[s.part]?.effect&&(s.part=""),N();case"neutral":return s.motions={},N();case"gear-ready":return Ft(s,"full"),s.mode="solid",s.tool="gear",s.gear=!0,N({pose:!0,scroll:"top"});case"finish-default":return s.light=0,s.metal=!1,s.decals="guide",s.grid=!0,s.effects=s.mark?"hide":"auto",s.peel=!1,N();case"angle":ln[U]&&M.look(ln[U]);return;case"base-angle":M.look(da(s));return;case"zoom":return M.zoom(U==="in"?1.22:1/1.22);case"fit":return M.update(!0);case"fullscreen":return ge();case"visit":ve(+U);return;case"step":D(!0),xe(+U);return;case"previous":return ce((s.step||s.flow)-1);case"next":return ce((s.step||s.flow)+1);case"demo":return te(U);case"reset":return lt();case"modal":{U==="recheck"&&(s.recheck=Es(s.mark)),H(U),C();return}case"source":case"part-info":case"step-list":return H(w);case"close-modal":return $();case"compare-part":return s.compare=U,s.compareAngle=0,H("compare");case"compare-angle":return s.compareAngle=+U,H("compare");case"ortho":return s.ortho=+U,H("ortho");case"copy":return ae()}}return document.addEventListener("click",w=>{let O=w.target.closest("[data-action]");if(O&&!O.disabled){Oe(O.dataset.action);return}if(w.target===c){let U=c.getBoundingClientRect();(w.clientX<=U.left||w.clientX>=U.right||w.clientY<=U.top||w.clientY>=U.bottom)&&$()}}),document.addEventListener("input",w=>{w.target.id==="query"?ne(w.target.value):w.target.dataset.range&&Q(w.target.dataset.range,+w.target.value,!1)}),document.addEventListener("change",w=>{w.target.dataset.range&&Q(w.target.dataset.range,+w.target.value,!0)}),c.addEventListener("cancel",w=>{w.preventDefault(),$()}),document.addEventListener("keydown",w=>{if(c.open)return;if(w.key==="Escape"){document.documentElement.classList.contains("focus-screen")?(document.documentElement.classList.remove("focus-screen"),X()):document.activeElement===at("query")&&s.query?ne(""):s.tool?Ce():s.only?ee():s.part?$e():gt()?D(!1):s.view!=="full"&&Ge();return}if(w.key==="Enter"&&w.target.id==="query"){if(w.isComposing)return;if(s.mark){let Y=Xn(s)[0];Y&&(Me(Y.key),gt()&&o.hit.focus());return}let U=Ze.find(Y=>Qn(Y,s.query));U&&s.query.trim()&&We(U.key);return}if(w.ctrlKey||w.altKey||w.metaKey||w.target.tagName==="INPUT")return;let O=w.key.toLowerCase();if(O==="/")w.preventDefault(),we();else if(s.mark&&(O==="["||O==="]"))w.preventDefault(),Fe(O==="["?-1:1);else if(O==="f")M.update(!0);else if(O==="r")lt();else if(O==="+"||O==="=")M.zoom(1.2);else if(O==="-")M.zoom(1/1.2);else if(w.target===o.hit&&O.startsWith("arrow")){w.preventDefault();let[U,Y]=M.angle();U+=O==="arrowleft"?-15:O==="arrowright"?15:0,Y+=O==="arrowup"?10:O==="arrowdown"?-10:0,M.look([(U+540)%360-180,Ut(Y,-89,89)])}}),document.addEventListener("fullscreenchange",X),window.addEventListener("resize",()=>{_<=780!==gt()&&(D(!gt()),V()),_=window.innerWidth,M.resize()}),window.addEventListener("popstate",()=>{Object.assign(s,pa(location.search)),N({pose:!0,scroll:"step"}),s.modal?H(s.modal):c.open&&$()}),o.workbench.classList.remove("initial"),D(!gt()),M=i(n,r,s,o,{onReady:q,onPart:z,onCamera:C,onHover:G}),N({pose:!0,scroll:s.part?"part":s.expanded?"group":"step"}),s.modal&&H(s.modal),{s,ui:o,display:M,draw:N,act:Oe,changeRange:Q,selectPart:We,onPart:z,search:ne,shareURL:j}}try{Uc()}catch(i){console.error(i);let e=document.getElementById("startup");e.textContent="三维视图加载失败，请尝试软件模式。";let t=document.createElement("a");t.href="?engine=software",t.textContent="使用软件渲染",e.appendChild(t),e.hidden=!1}})();
