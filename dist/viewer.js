(()=>{var z=["mesh/part-0.bin?v=ec09f725f89cb504","mesh/part-1.bin?v=ec09f725f89cb504","mesh/part-2.bin?v=ec09f725f89cb504","mesh/part-3.bin?v=ec09f725f89cb504","mesh/part-4.bin?v=ec09f725f89cb504","mesh/part-5.bin?v=ec09f725f89cb504","mesh/part-6.bin?v=ec09f725f89cb504","mesh/part-7.bin?v=ec09f725f89cb504"];var J1=[[50.75,5,[["あ",3,3.5,83],["い",3,3.5,246],["う",4,3,409]]],[151.5,4.5,[["え",4,3,49],["お",6,3,184],["か",5,3,387]]],[241.25,5,[["き",5,3.5,83],["く",5,3.5,336]]],[342.25,6,[["け",2,3,49],["こ",2,3.4,117],["さ",2,3,194],["し",3,3,306],["す",3,3,407]]],[460.25,6,[["せ",3,3,49],["そ",3,3,150.5],["た",2,3,298],["ち",2,3,365],["つ",2,3,433]]],[572.5,4.5,[["て",2,4,49],["と",2,4,140],["な",2,4,230],["に",2,3.5,320],["ぬ",2,4.4,399]]],[668.25,5,[["ね",1,6,49],["の",1,3.8,117],["は",3,3.8,202],["ひ",1,3.6,379],["ふ",1,3.6,420]]]],io=Object.fromEntries(J1.flatMap(([n,t,e])=>e.map(([i,r,o,s])=>[i,{n:r,width:t,height:o,left:n,top:s}]))),Y4={ア:1,イ:1,ウ:1,A:3,B:3,C:1,D:1,E:1,F:1,G:1,H:2,I:2,J:1,K:1,L:1,M:1,N:1,O:1},Q1=n=>io[n]?.n||Y4[n]||0,Z4={せ:[.18,0],そ:[.284,0],ぬ:[0,-.256],ひ:[-.129,-.228],ふ:[-.129,-.214]};function tu(n,[t,e,i,r]){let{width:o,height:s}=io[n],[a,c]=Z4[n]||[0,0],l=(t+e)/2+a,u=(i+r)/2+c;return[l-o*.5,l+o*.5,u-s*.5,u+s*.5]}function Qa([n,t,e,i],r=0){return r?[[n+r,e],[t-r,e],[t,e+r],[t,i-r],[t-r,i],[n+r,i],[n,i-r],[n,e+r]]:[[n,e],[t,e],[t,i],[n,i]]}var j4={"head-d20-え":[.2,.15,.2,.41],"head-d19-え":[.15,.2,.2,.41],"chest-a20-す":[.41,.41,.41,.41],"chest-a20-ぬ":[.41,.241,.41,.41],"chest-a20-な":[.254,.41,.41,.41],"chest-b7-は":[.41,.35,.41,.41],"chest-b7-は-2":[.3,.41,.41,.41],"chest-b4-と":[.41,.35,.41,.41],"chest-b4-と-2":[.35,.41,.41,.41],"backpack-g10-の":[.41,.41,.41,.41],"waist-e15-し":[.15,.41,.41,.41],"right-arm-f10-お":[.41,.41,.41,.41],"right-arm-e2-き":[.15,.15,.13,.13],"right-arm-g3-す":[.41,.41,.41,.41],"left-arm-f10-お":[.41,.41,.41,.41],"left-arm-e2-き":[.15,.15,.13,.13],"left-arm-g4-す":[.41,.41,.41,.41],"right-leg-f9-に":[.41,.41,.41,.41],"right-leg-f12-き":[.41,.41,.41,.41],"right-leg-f12-そ":[.4,.41,.41,.41],"right-leg-e6-い":[.15,.15,.13,.13],"left-leg-f9-に":[.41,.41,.41,.41],"left-leg-f12-き":[.41,.41,.41,.41],"left-leg-f12-せ":[.41,.41,.41,.41],"left-leg-e5-あ":[.15,.15,.13,.13],"right-foot-a16-う":[.41,.41,.41,.41],"right-foot-a16-さ":[.41,.41,.41,.41],"right-foot-a14-つ":[.25,.41,.41,.41],"right-foot-a15-さ":[.41,.35,.41,.41],"right-foot-a15-ぬ":[.41,.41,.41,.41],"right-foot-a15-な":[.41,.41,.41,.41],"right-foot-e3-お":[.41,.41,.41,.41],"right-foot-f2-あ":[.15,.15,.13,.13],"left-foot-a16-う":[.41,.41,.41,.41],"left-foot-a16-け":[.41,.41,.41,.41],"left-foot-a14-つ":[.41,.3,.41,.41],"left-foot-a15-け":[.3,.41,.41,.41],"left-foot-e3-お":[.41,.41,.41,.41],"left-foot-f2-い":[.15,.15,.13,.13],"core-a12-た":[.41,.41,.41,.41],"core-d12-く":[.15,.15,.13,.13],"core-a11-た":[.41,.41,.41,.41],"core-d13-く":[.15,.15,.13,.13],"core-b1-こ":[.15,.15,.13,.13],"shield-d22-ふ":[.41,.41,.41,.41],"shield-d22-ひ":[.41,.41,.4,.41],"shield-d22-て":[.15,.15,.13,.13]};function op(n,t,e){let i=tu(t,e),r=j4[n];if(!r)return{paper:i,bounds:i,cut:0};let[o,s,a,c]=e,[l,u,f,h]=r;return{paper:i,bounds:[o-l,s+u,a-f,c+h],cut:Math.min(.109,...r)*.81}}var Oe={I:[["0044235786532342113568876655444565465554676776444568877875555566665555534432344563","0023345776654356435676667655654687566765655564200000443454455567664443676655446520"],["01466434554455577568878874344320","00355556655435545666765566544430"],["003444456655787566555667765445543330","002356355566776555545556554556644440"],["001356777556654677665666544333443344557853","004666778765545578866556455443444565454434"],["00265787665435445555666543145798765899987545434566655533445776678886555445522333467644457631133334431","00476898742002568776974566886664598887666666555665575445653124555674335556754444444543245532222344300"],["399621333465456998891","047534664445799764562"]],KL:[["055455665565576452","575445654555566551"],["466665435550","253466566540"],["5755621355660","5985655555440"],["06448535657500","39655445655540"],["0754455554572","2534665445875"],["067653456544567775420","086544434566766556500"],["0466663356542244568765530","5667666555545456652005740"],["06668745500","49666652000"],["076556644555345655665545550","244676645423665456766644793"],["05755730","79664330"],["06556640","15567540"],["05820255777850","47764367655510"]],elbow:[["298845758501503990","065801755458712990"],["52254578850990","95599504950990"],["77430578947974756406459999405307008009950450","04785630787653002001249975499389459509901990"]],dual:[["26656534546767766655653442256","36776632123225645765765654442"],["46464561","46675472"],["146655651","156876640"],["465785686465355466334124682","466764786454344588653344560"],["35562","57553"]],G:[["044444566767755666556555543345555454","254555455556555566556655543356655661"],["75542566645630","75543465657630"],["2443555566456651","4444555456655662"],["32466645444555555510477676644545666676566656545675566654455553320","44544555455446645423566455645536675546655556345565565465675565641"],["753565540","555666530"],["366545644544565565655446765545565652","144446666766556556543223455556655541"],["4554567766542","4554565555551"],["4434455665765640","3344765565655530"],["3468647677657657561254775665677785455555534445557576445433333233","5554666575547658560056855544667886554656553444566546556425354441"],["65345566640","35555576520"]],warning:[["057776554556666652012343353","026665554555555552013456662"]],bracket:[["176563855562","045663874475"],["166777550","044699760"]],edgeTop:[["5961145477657632","5997446686435510"],["998456542004","665456548849"]],edgeBase:[["28546567787706967634677500010","06548766666603866755778944382"]],cautionUpper:[["143123366455479965456668663225","000023474355458964434889988777"],["986356665200","576574456530"]],cautionLower:[["04476535455756","03454446665779"],["2677765566322150","2565545566565260"]],stepLong:[["19954433566676673279854666000","29986453354575574209554334567"],["092147899500","093345677644"]],stepShort:[["6655467644343","6776257523466"],["6869924566443120","5636955775553440"]],ringLong:[["55446684","24459873"],["1664","1664"],["247664674230","357663674460"],["38764430","48655630"]],ringShort:[["18667621","06447864"],["2477763481","3565664692"],["9877502530","7754434640"]],window:[["04576756586456630006","03454556685557755428"],["0774","0982"]],whiteLong:[["58744542","38654505"],["998610278896400770","576433344575543763"],["90","73"],["50699429913","74356547967"]],whiteShort:[["7767457566457535532320020","6746655465358647886432572"],["93095389","76074455"]],groundLong:[["0627972","1846762"],["669811","669612"],["2932559743473","5955889424685"]],groundShort:[["034478546886520","055478545675510"]],redLong:[["23589776310","00257765650"],["0445766740","2645885550"]],redShort:[["4787744540","0455645870"],["1782","2782"]],rearFirst:[["01113323576555677544358988666300","01124443255555666764347989999500"]],rearMiddle:[["027883","057552"],["1599940","0586543"],["0002335666899998311666320","0102345699999997200599630"]],rearLast:[["0645759910503891","0475657962203286"],["056665000","288637500"]],links:[["0444547986764","0211358995564"],["4356767558600130","3354865457755550"]],plate0:[["1544861265059658940","6653513976359654200"],["088743550","799525750"]],plate1:[["03325447857936870","53577579603406960"],["175379984440","899755521410"]],plate2:[["5847931545695","5408955621490"],["585562","356651"],["056665550","458755710"]],plate3:[["06854444315987899963482","67346576136355675554460"],["34359999852540","43765678853510"]],shoulderLong:[["773","563"],["698215405","686454007"],["9546898742333","9500355655989"],["7770","5860"]],shoulderShort:[["67552360","69562260"],["734569994","656656634"],["898500","389620"]],hook0:[["27479620","46589500"]],hook1:[["2977430","0656660"]],hook2:[["3346646640","2267546760"]],hook3:[["0347988773101","0002779896642"]],podTitle:[["009635459759","008965663454"]],podLong:[["45577666456334","36755763255355"],["00854425554577544798763414875767355","00442236465356665797665454786334373"],["5434456657620","5413645747564"]],podShort:[["495","595"],["66552654553465546336556547866664234554534","37553344554565634667523226655574686553454"],["900531575","400255666"]]},sp={warning:[[0,100]],bracket:[[0,53.575],[61.75,100]],edgeTop:[[0,54.056],[61.047,100]],edgeBase:[[0,100]],cautionUpper:[[0,68.623],[71.95,100]],cautionLower:[[0,43.021],[48.299,100]],stepLong:[[0,67.919],[72.243,100]],stepShort:[[0,42.853],[47.816,100]],ringLong:[[0,21.453],[26.396,36.172],[41.892,72.877],[78.519,100]],ringShort:[[0,24.024],[31.535,62.004],[68.119,100]],window:[[0,76.768],[82.434,100]],whiteLong:[[0,18.789],[22.667,62.489],[66.094,70.927],[74.838,100]],whiteShort:[[0,72.82],[76.765,100]],groundLong:[[0,23.973],[28.266,48.49],[55.667,100]],groundShort:[[0,100]],redLong:[[0,45.998],[55.793,100]],redShort:[[0,62.238],[77.457,100]],rearFirst:[[0,100]],rearMiddle:[[0,14.087],[17.802,32.419],[43.808,100]],rearLast:[[0,56.877],[66.866,100]],links:[[0,42.815],[48.394,100]],plate0:[[0,40.147],[81.747,100]],plate1:[[0,35.806],[75.111,100]],plate2:[[0,27.271],[30.875,43.751],[82.023,100]],plate3:[[0,48.908],[70.223,100]],shoulderLong:[[0,9.353],[14.638,40.405],[48.174,82.81],[89.531,100]],shoulderShort:[[0,27.859],[36.501,67.035],[77.949,100]],hook0:[[0,100]],hook1:[[0,100]],hook2:[[0,100]],hook3:[[0,100]],podTitle:[[0,100]],podLong:[[0,21.439],[24.037,76.987],[79.462,100]],podShort:[[0,5.422],[8.729,81.262],[83.893,100]]};var Xn={ア:12.06,イ:2.24,ウ:2.25,A:13.56,B:13.56,C:4.32,D:9.2,E:11.21,F:19.55,G:19.55,H:7.41,I:9.98,J:19.13,K:6.32,L:6.32,M:4.04,N:4.04,O:3.01,あ:2.95,い:2.95,う:2.96,え:2.43,お:2.43,か:2.43,き:2.88,く:2.88,け:3.99,こ:4.01,さ:3.99,し:3.84,す:3.84,せ:4.62,そ:4.62,た:3.84,ち:4.22,つ:3.9,て:2.32,と:2.32,な:2.32,に:2.06,ぬ:2.23,ね:2.68,の:3.04,は:3.13,ひ:1.92,ふ:1.92};var Xe=.933,bs=9.376,nu=Math.acos(bs/Xn.ア)*180/Math.PI,ro=n=>t=>t.map(([e,i])=>[n*e*Xn.ア/bs,i]),Ms=()=>1.229,ap=n=>n.map(([t,e])=>[t*bs/Xn.ア,Ms()-e/Xe]),Li=ap([[0,1.527],[1.42,2.51],[3.407,2.964],[6.03,2.483]]),ws=Li.slice(1).reverse().map(([n,t])=>[-n,t]).concat(Li),Ss=ap([[1.681,.966],[4.472,.961],[4.864,1.842],[2.784,2.457],[1.376,1.837]]),[,,K4,eu,J4]=Ss,tc=[J4,eu,K4,[eu[0]+.005,eu[1]+.046]];function oo(n){let t=Xn[n?"イ":"ウ"]/2,e=n?.959:.893,i=(n?.981:.957)/Xe;return[[-t,-i],[t,-i],[e,i],[-e,i]]}var cp=n=>oo(n).map(([t,e])=>[t/.982,e/.981]);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var yr=0,Yc=1,ju=2;var Ru=1;var Iu=100;var Pu=204,Du=205;var Ku=0,Ju=1,Qu=2,Fs=3,tf=4,ef=5,nf=6,rf=7,Rp=0;var of=300;var ku=1e3,Is=1001,Lu=1002;var Ip=1006;var Pp=1008;var Dp=1009;var kp=1015;var Lp=1023;var Us=2300,Sc=2301,Mc=2302,Fu=2400,Uu=2401,Nu=2402;var sf="",Un="srgb",Bu="srgb-linear",Ou="linear",wc="srgb";var xr=7680;var zu=519;var Hu=35044;var Ps=2e3,Vu=2001;var vr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let o=r.indexOf(e);o!==-1&&r.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let o=0,s=r.length;o<s;o++)r[o].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Iv=Math.PI/180,Q4=180/Math.PI;function To(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]).toLowerCase()}function $t(n,t,e){return Math.max(t,Math.min(e,n))}function tg(n,t){return(n%t+t)%t}function iu(n,t,e){return(1-e)*n+e*t}function Ts(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function cn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var dt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),o=this.x-t.x,s=this.y-t.y;return this.x=o*i-s*r+t.x,this.y=o*r+s*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tn=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,o,s,a){let c=i[r+0],l=i[r+1],u=i[r+2],f=i[r+3],h=o[s+0],d=o[s+1],p=o[s+2],m=o[s+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=h,t[e+1]=d,t[e+2]=p,t[e+3]=m;return}if(f!==m||c!==h||l!==d||u!==p){let x=1-a,g=c*h+l*d+u*p+f*m,_=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let b=Math.sqrt(v),S=Math.atan2(b,g*_);x=Math.sin(x*S)/b,a=Math.sin(a*S)/b}let y=a*_;if(c=c*x+h*y,l=l*x+d*y,u=u*x+p*y,f=f*x+m*y,x===1-a){let b=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=b,l*=b,u*=b,f*=b}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,r,o,s){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],f=o[s],h=o[s+1],d=o[s+2],p=o[s+3];return t[e]=a*p+u*f+c*d-l*h,t[e+1]=c*p+u*h+l*f-a*d,t[e+2]=l*p+u*d+a*h-c*f,t[e+3]=u*p-a*f-c*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,o=t._z,s=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),f=a(o/2),h=c(i/2),d=c(r/2),p=c(o/2);switch(s){case"XYZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"YZX":this._x=h*u*f+l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f-h*d*p;break;case"XZY":this._x=h*u*f-l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f+h*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],o=e[8],s=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],h=i+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(o-l)*d,this._z=(s-r)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(r+s)/d,this._z=(o+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(o-l)/d,this._x=(r+s)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(s-r)/d,this._x=(o+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,o=t._z,s=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+s*a+r*l-o*c,this._y=r*u+s*c+o*a-i*l,this._z=o*u+s*l+i*c-r*a,this._w=s*u-i*a-r*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,o=this._z,s=this._w,a=s*t._w+i*t._x+r*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=s,this._x=i,this._y=r,this._z=o,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*s+e*this._w,this._x=d*i+e*this._x,this._y=d*r+e*this._y,this._z=d*o+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-e)*u)/l,h=Math.sin(e*u)/l;return this._w=s*f+this._w*h,this._x=i*f+this._x*h,this._y=r*f+this._y*h,this._z=o*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*r,this.y=o[1]*e+o[4]*i+o[7]*r,this.z=o[2]*e+o[5]*i+o[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,o=t.elements,s=1/(o[3]*e+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*r+o[12])*s,this.y=(o[1]*e+o[5]*i+o[9]*r+o[13])*s,this.z=(o[2]*e+o[6]*i+o[10]*r+o[14])*s,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,o=t.x,s=t.y,a=t.z,c=t.w,l=2*(s*r-a*i),u=2*(a*e-o*r),f=2*(o*i-s*e);return this.x=e+c*l+s*f-a*u,this.y=i+c*u+a*l-o*f,this.z=r+c*f+o*u-s*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r,this.y=o[1]*e+o[5]*i+o[9]*r,this.z=o[2]*e+o[6]*i+o[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,o=t.z,s=e.x,a=e.y,c=e.z;return this.x=r*c-o*a,this.y=o*s-i*c,this.z=i*a-r*s,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ru.copy(this).projectOnVector(t),this.sub(ru)}reflect(t){return this.sub(ru.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($t(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ru=new L,lp=new Tn,Lt=class n{constructor(t,e,i,r,o,s,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,o,s,a,c,l)}set(t,e,i,r,o,s,a,c,l){let u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=o,u[5]=c,u[6]=i,u[7]=s,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,o=this.elements,s=i[0],a=i[3],c=i[6],l=i[1],u=i[4],f=i[7],h=i[2],d=i[5],p=i[8],m=r[0],x=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],S=r[5],M=r[8];return o[0]=s*m+a*_+c*b,o[3]=s*x+a*v+c*S,o[6]=s*g+a*y+c*M,o[1]=l*m+u*_+f*b,o[4]=l*x+u*v+f*S,o[7]=l*g+u*y+f*M,o[2]=h*m+d*_+p*b,o[5]=h*x+d*v+p*S,o[8]=h*g+d*y+p*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],o=t[3],s=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*s*u-e*a*l-i*o*u+i*a*c+r*o*l-r*s*c}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],o=t[3],s=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*s-a*l,h=a*c-u*o,d=l*o-s*c,p=e*f+i*h+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=f*m,t[1]=(r*l-u*i)*m,t[2]=(a*i-r*s)*m,t[3]=h*m,t[4]=(u*e-r*c)*m,t[5]=(r*o-a*e)*m,t[6]=d*m,t[7]=(i*c-l*e)*m,t[8]=(s*e-i*o)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,o,s,a){let c=Math.cos(o),l=Math.sin(o);return this.set(i*c,i*l,-i*(c*s+l*a)+s+t,-r*l,r*c,-r*(-l*s+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ou.makeScale(t,e)),this}rotate(t){return this.premultiply(ou.makeRotation(-t)),this}translate(t,e){return this.premultiply(ou.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ou=new Lt;function Fp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Gu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}var up={};function Wu(n){n in up||(up[n]=!0,console.warn(n))}var fp=new Lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hp=new Lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eg(){let n={enabled:!0,workingColorSpace:Bu,spaces:{},convert:function(r,o,s){return this.enabled===!1||o===s||!o||!s||(this.spaces[o].transfer===wc&&(r.r=gi(r.r),r.g=gi(r.g),r.b=gi(r.b)),this.spaces[o].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===wc&&(r.r=vo(r.r),r.g=vo(r.g),r.b=vo(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===sf?Ou:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,s){return r.copy(this.spaces[o].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,o){return Wu("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,o)},toWorkingColorSpace:function(r,o){return Wu("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Bu]:{primaries:t,whitePoint:i,transfer:Ou,toXYZ:fp,fromXYZ:hp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:t,whitePoint:i,transfer:wc,toXYZ:fp,fromXYZ:hp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),n}var Fn=eg();function gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var so,Tc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{so===void 0&&(so=Gu("canvas")),so.width=t.width,so.height=t.height;let r=so.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=so}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gu("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),o=r.data;for(let s=0;s<o.length;s++)o[s]=gi(o[s]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gi(e[i]/255)*255):e[i]=gi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ng=0,Ac=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=To(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let s=0,a=r.length;s<a;s++)r[s].isDataTexture?o.push(su(r[s].image)):o.push(su(r[s]))}else o=su(r);i.url=o}return e||(t.images[this.uuid]=i),i}};function su(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Tc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ig=0,au=new L,_o=class n extends vr{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Is,r=Is,o=Ip,s=Pp,a=Lp,c=Dp,l=n.DEFAULT_ANISOTROPY,u=sf){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=To(),this.name="",this.source=new Ac(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=s,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(au).x}get height(){return this.source.getSize(au).y}get depth(){return this.source.getSize(au).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==of)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ku:t.x=t.x-Math.floor(t.x);break;case Is:t.x=t.x<0?0:1;break;case Lu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ku:t.y=t.y-Math.floor(t.y);break;case Is:t.y=t.y<0?0:1;break;case Lu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_o.DEFAULT_IMAGE=null;_o.DEFAULT_MAPPING=of;_o.DEFAULT_ANISOTROPY=1;var bo=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,o=this.w,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r+s[12]*o,this.y=s[1]*e+s[5]*i+s[9]*r+s[13]*o,this.z=s[2]*e+s[6]*i+s[10]*r+s[14]*o,this.w=s[3]*e+s[7]*i+s[11]*r+s[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,o,c=t.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],p=c[9],m=c[2],x=c[6],g=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-m)<.01&&Math.abs(p-x)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+m)<.1&&Math.abs(p+x)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,y=(d+1)/2,b=(g+1)/2,S=(u+h)/4,M=(f+m)/4,T=(p+x)/4;return v>y&&v>b?v<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(v),r=S/i,o=M/i):y>b?y<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(y),i=S/r,o=T/r):b<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(b),i=M/o,r=T/o),this.set(i,r,o,e),this}let _=Math.sqrt((x-p)*(x-p)+(f-m)*(f-m)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(x-p)/_,this.y=(f-m)/_,this.z=(h-u)/_,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar($t(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Yt=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let s=0,a=o.count;s<a;s++)t.isMesh===!0?t.getVertexPosition(s,qn):qn.fromBufferAttribute(o,s),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ec.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ec.copy(i.boundingBox)),ec.applyMatrix4(t.matrixWorld),this.union(ec)}let r=t.children;for(let o=0,s=r.length;o<s;o++)this.expandByObject(r[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(As),nc.subVectors(this.max,As),ao.subVectors(t.a,As),co.subVectors(t.b,As),lo.subVectors(t.c,As),Fi.subVectors(co,ao),Ui.subVectors(lo,co),pr.subVectors(ao,lo);let e=[0,-Fi.z,Fi.y,0,-Ui.z,Ui.y,0,-pr.z,pr.y,Fi.z,0,-Fi.x,Ui.z,0,-Ui.x,pr.z,0,-pr.x,-Fi.y,Fi.x,0,-Ui.y,Ui.x,0,-pr.y,pr.x,0];return!cu(e,ao,co,lo,nc)||(e=[1,0,0,0,1,0,0,0,1],!cu(e,ao,co,lo,nc))?!1:(ic.crossVectors(Fi,Ui),e=[ic.x,ic.y,ic.z],cu(e,ao,co,lo,nc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fi=[new L,new L,new L,new L,new L,new L,new L,new L],qn=new L,ec=new Yt,ao=new L,co=new L,lo=new L,Fi=new L,Ui=new L,pr=new L,As=new L,nc=new L,ic=new L,mr=new L;function cu(n,t,e,i,r){for(let o=0,s=n.length-3;o<=s;o+=3){mr.fromArray(n,o);let a=r.x*Math.abs(mr.x)+r.y*Math.abs(mr.y)+r.z*Math.abs(mr.z),c=t.dot(mr),l=e.dot(mr),u=i.dot(mr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var rg=new Yt,Es=new L,lu=new L,Ns=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):rg.setFromPoints(t).getCenter(i);let r=0;for(let o=0,s=t.length;o<s;o++)r=Math.max(r,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Es.subVectors(t,this.center);let e=Es.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Es,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Es.copy(t.center).add(lu)),this.expandByPoint(Es.copy(t.center).sub(lu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hi=new L,uu=new L,rc=new L,Ni=new L,fu=new L,oc=new L,hu=new L,Ec=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){uu.copy(t).add(e).multiplyScalar(.5),rc.copy(e).sub(t).normalize(),Ni.copy(this.origin).sub(uu);let o=t.distanceTo(e)*.5,s=-this.direction.dot(rc),a=Ni.dot(this.direction),c=-Ni.dot(rc),l=Ni.lengthSq(),u=Math.abs(1-s*s),f,h,d,p;if(u>0)if(f=s*c-a,h=s*a-c,p=o*u,f>=0)if(h>=-p)if(h<=p){let m=1/u;f*=m,h*=m,d=f*(f+s*h+2*a)+h*(s*f+h+2*c)+l}else h=o,f=Math.max(0,-(s*h+a)),d=-f*f+h*(h+2*c)+l;else h=-o,f=Math.max(0,-(s*h+a)),d=-f*f+h*(h+2*c)+l;else h<=-p?(f=Math.max(0,-(-s*o+a)),h=f>0?-o:Math.min(Math.max(-o,-c),o),d=-f*f+h*(h+2*c)+l):h<=p?(f=0,h=Math.min(Math.max(-o,-c),o),d=h*(h+2*c)+l):(f=Math.max(0,-(s*o+a)),h=f>0?o:Math.min(Math.max(-o,-c),o),d=-f*f+h*(h+2*c)+l);else h=s>0?-o:o,f=Math.max(0,-(s*h+a)),d=-f*f+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(uu).addScaledVector(rc,h),d}intersectSphere(t,e){hi.subVectors(t.center,this.origin);let i=hi.dot(this.direction),r=hi.dot(hi)-i*i,o=t.radius*t.radius;if(r>o)return null;let s=Math.sqrt(o-r),a=i-s,c=i+s;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,o,s,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(i=(t.min.x-h.x)*l,r=(t.max.x-h.x)*l):(i=(t.max.x-h.x)*l,r=(t.min.x-h.x)*l),u>=0?(o=(t.min.y-h.y)*u,s=(t.max.y-h.y)*u):(o=(t.max.y-h.y)*u,s=(t.min.y-h.y)*u),i>s||o>r||((o>i||isNaN(i))&&(i=o),(s<r||isNaN(r))&&(r=s),f>=0?(a=(t.min.z-h.z)*f,c=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,c=(t.min.z-h.z)*f),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,i,r,o){fu.subVectors(e,t),oc.subVectors(i,t),hu.crossVectors(fu,oc);let s=this.direction.dot(hu),a;if(s>0){if(r)return null;a=1}else if(s<0)a=-1,s=-s;else return null;Ni.subVectors(this.origin,t);let c=a*this.direction.dot(oc.crossVectors(Ni,oc));if(c<0)return null;let l=a*this.direction.dot(fu.cross(Ni));if(l<0||c+l>s)return null;let u=-a*Ni.dot(hu);return u<0?null:this.at(u/s,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dt=class n{constructor(t,e,i,r,o,s,a,c,l,u,f,h,d,p,m,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,o,s,a,c,l,u,f,h,d,p,m,x)}set(t,e,i,r,o,s,a,c,l,u,f,h,d,p,m,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=r,g[1]=o,g[5]=s,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=m,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/uo.setFromMatrixColumn(t,0).length(),o=1/uo.setFromMatrixColumn(t,1).length(),s=1/uo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*s,e[9]=i[9]*s,e[10]=i[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,o=t.z,s=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(o),f=Math.sin(o);if(t.order==="XYZ"){let h=s*u,d=s*f,p=a*u,m=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=d+p*l,e[5]=h-m*l,e[9]=-a*c,e[2]=m-h*l,e[6]=p+d*l,e[10]=s*c}else if(t.order==="YXZ"){let h=c*u,d=c*f,p=l*u,m=l*f;e[0]=h+m*a,e[4]=p*a-d,e[8]=s*l,e[1]=s*f,e[5]=s*u,e[9]=-a,e[2]=d*a-p,e[6]=m+h*a,e[10]=s*c}else if(t.order==="ZXY"){let h=c*u,d=c*f,p=l*u,m=l*f;e[0]=h-m*a,e[4]=-s*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=s*u,e[9]=m-h*a,e[2]=-s*l,e[6]=a,e[10]=s*c}else if(t.order==="ZYX"){let h=s*u,d=s*f,p=a*u,m=a*f;e[0]=c*u,e[4]=p*l-d,e[8]=h*l+m,e[1]=c*f,e[5]=m*l+h,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=s*c}else if(t.order==="YZX"){let h=s*c,d=s*l,p=a*c,m=a*l;e[0]=c*u,e[4]=m-h*f,e[8]=p*f+d,e[1]=f,e[5]=s*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*f+p,e[10]=h-m*f}else if(t.order==="XZY"){let h=s*c,d=s*l,p=a*c,m=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=h*f+m,e[5]=s*u,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*u,e[10]=m*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(og,t,sg)}lookAt(t,e,i){let r=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Bi.crossVectors(i,Mn),Bi.lengthSq()===0&&(Math.abs(i.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Bi.crossVectors(i,Mn)),Bi.normalize(),sc.crossVectors(Mn,Bi),r[0]=Bi.x,r[4]=sc.x,r[8]=Mn.x,r[1]=Bi.y,r[5]=sc.y,r[9]=Mn.y,r[2]=Bi.z,r[6]=sc.z,r[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,o=this.elements,s=i[0],a=i[4],c=i[8],l=i[12],u=i[1],f=i[5],h=i[9],d=i[13],p=i[2],m=i[6],x=i[10],g=i[14],_=i[3],v=i[7],y=i[11],b=i[15],S=r[0],M=r[4],T=r[8],A=r[12],E=r[1],C=r[5],R=r[9],D=r[13],k=r[2],U=r[6],G=r[10],Z=r[14],ht=r[3],tt=r[7],at=r[11],et=r[15];return o[0]=s*S+a*E+c*k+l*ht,o[4]=s*M+a*C+c*U+l*tt,o[8]=s*T+a*R+c*G+l*at,o[12]=s*A+a*D+c*Z+l*et,o[1]=u*S+f*E+h*k+d*ht,o[5]=u*M+f*C+h*U+d*tt,o[9]=u*T+f*R+h*G+d*at,o[13]=u*A+f*D+h*Z+d*et,o[2]=p*S+m*E+x*k+g*ht,o[6]=p*M+m*C+x*U+g*tt,o[10]=p*T+m*R+x*G+g*at,o[14]=p*A+m*D+x*Z+g*et,o[3]=_*S+v*E+y*k+b*ht,o[7]=_*M+v*C+y*U+b*tt,o[11]=_*T+v*R+y*G+b*at,o[15]=_*A+v*D+y*Z+b*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],o=t[12],s=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],h=t[10],d=t[14],p=t[3],m=t[7],x=t[11],g=t[15];return p*(+o*c*f-r*l*f-o*a*h+i*l*h+r*a*d-i*c*d)+m*(+e*c*d-e*l*h+o*s*h-r*s*d+r*l*u-o*c*u)+x*(+e*l*f-e*a*d-o*s*f+i*s*d+o*a*u-i*l*u)+g*(-r*a*u-e*c*f+e*a*h+r*s*f-i*s*h+i*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],o=t[3],s=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],h=t[10],d=t[11],p=t[12],m=t[13],x=t[14],g=t[15],_=f*x*l-m*h*l+m*c*d-a*x*d-f*c*g+a*h*g,v=p*h*l-u*x*l-p*c*d+s*x*d+u*c*g-s*h*g,y=u*m*l-p*f*l+p*a*d-s*m*d-u*a*g+s*f*g,b=p*f*c-u*m*c-p*a*h+s*m*h+u*a*x-s*f*x,S=e*_+i*v+r*y+o*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/S;return t[0]=_*M,t[1]=(m*h*o-f*x*o-m*r*d+i*x*d+f*r*g-i*h*g)*M,t[2]=(a*x*o-m*c*o+m*r*l-i*x*l-a*r*g+i*c*g)*M,t[3]=(f*c*o-a*h*o-f*r*l+i*h*l+a*r*d-i*c*d)*M,t[4]=v*M,t[5]=(u*x*o-p*h*o+p*r*d-e*x*d-u*r*g+e*h*g)*M,t[6]=(p*c*o-s*x*o-p*r*l+e*x*l+s*r*g-e*c*g)*M,t[7]=(s*h*o-u*c*o+u*r*l-e*h*l-s*r*d+e*c*d)*M,t[8]=y*M,t[9]=(p*f*o-u*m*o-p*i*d+e*m*d+u*i*g-e*f*g)*M,t[10]=(s*m*o-p*a*o+p*i*l-e*m*l-s*i*g+e*a*g)*M,t[11]=(u*a*o-s*f*o-u*i*l+e*f*l+s*i*d-e*a*d)*M,t[12]=b*M,t[13]=(u*m*r-p*f*r+p*i*h-e*m*h-u*i*x+e*f*x)*M,t[14]=(p*a*r-s*m*r-p*i*c+e*m*c+s*i*x-e*a*x)*M,t[15]=(s*f*r-u*a*r+u*i*c-e*f*c-s*i*h+e*a*h)*M,this}scale(t){let e=this.elements,i=t.x,r=t.y,o=t.z;return e[0]*=i,e[4]*=r,e[8]*=o,e[1]*=i,e[5]*=r,e[9]*=o,e[2]*=i,e[6]*=r,e[10]*=o,e[3]*=i,e[7]*=r,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),o=1-i,s=t.x,a=t.y,c=t.z,l=o*s,u=o*a;return this.set(l*s+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*s,0,l*c-r*a,u*c+r*s,o*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,o,s){return this.set(1,i,o,0,t,1,s,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,o=e._x,s=e._y,a=e._z,c=e._w,l=o+o,u=s+s,f=a+a,h=o*l,d=o*u,p=o*f,m=s*u,x=s*f,g=a*f,_=c*l,v=c*u,y=c*f,b=i.x,S=i.y,M=i.z;return r[0]=(1-(m+g))*b,r[1]=(d+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(d-y)*S,r[5]=(1-(h+g))*S,r[6]=(x+_)*S,r[7]=0,r[8]=(p+v)*M,r[9]=(x-_)*M,r[10]=(1-(h+m))*M,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,o=uo.set(r[0],r[1],r[2]).length(),s=uo.set(r[4],r[5],r[6]).length(),a=uo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(o=-o),t.x=r[12],t.y=r[13],t.z=r[14],Yn.copy(this);let l=1/o,u=1/s,f=1/a;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=u,Yn.elements[5]*=u,Yn.elements[6]*=u,Yn.elements[8]*=f,Yn.elements[9]*=f,Yn.elements[10]*=f,e.setFromRotationMatrix(Yn),i.x=o,i.y=s,i.z=a,this}makePerspective(t,e,i,r,o,s,a=Ps,c=!1){let l=this.elements,u=2*o/(e-t),f=2*o/(i-r),h=(e+t)/(e-t),d=(i+r)/(i-r),p,m;if(c)p=o/(s-o),m=s*o/(s-o);else if(a===Ps)p=-(s+o)/(s-o),m=-2*s*o/(s-o);else if(a===Vu)p=-s/(s-o),m=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,o,s,a=Ps,c=!1){let l=this.elements,u=2/(e-t),f=2/(i-r),h=-(e+t)/(e-t),d=-(i+r)/(i-r),p,m;if(c)p=1/(s-o),m=s/(s-o);else if(a===Ps)p=-2/(s-o),m=-(s+o)/(s-o);else if(a===Vu)p=-1/(s-o),m=-o/(s-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},uo=new L,Yn=new Dt,og=new L(0,0,0),sg=new L(1,1,1),Bi=new L,sc=new L,Mn=new L,dp=new Dt,pp=new Tn,zi=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,o=r[0],s=r[4],a=r[8],c=r[1],l=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin($t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-$t(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin($t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-$t(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return dp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pp.setFromEuler(this),this.setFromQuaternion(pp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zi.DEFAULT_ORDER="XYZ";var Cc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ag=0,mp=new L,fo=new Tn,di=new Dt,ac=new L,Cs=new L,cg=new L,lg=new Tn,gp=new L(1,0,0),xp=new L(0,1,0),yp=new L(0,0,1),vp={type:"added"},ug={type:"removed"},ho={type:"childadded",child:null},du={type:"childremoved",child:null},xi=class n extends vr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=To(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new zi,i=new Tn,r=new L(1,1,1);function o(){i.setFromEuler(e,!1)}function s(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Dt},normalMatrix:{value:new Lt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fo.setFromAxisAngle(t,e),this.quaternion.multiply(fo),this}rotateOnWorldAxis(t,e){return fo.setFromAxisAngle(t,e),this.quaternion.premultiply(fo),this}rotateX(t){return this.rotateOnAxis(gp,t)}rotateY(t){return this.rotateOnAxis(xp,t)}rotateZ(t){return this.rotateOnAxis(yp,t)}translateOnAxis(t,e){return mp.copy(t).applyQuaternion(this.quaternion),this.position.add(mp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gp,t)}translateY(t){return this.translateOnAxis(xp,t)}translateZ(t){return this.translateOnAxis(yp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ac.copy(t):ac.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Cs,ac,this.up):di.lookAt(ac,Cs,this.up),this.quaternion.setFromRotationMatrix(di),r&&(di.extractRotation(r.matrixWorld),fo.setFromRotationMatrix(di),this.quaternion.premultiply(fo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vp),ho.child=t,this.dispatchEvent(ho),ho.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ug),du.child=t,this.dispatchEvent(du),du.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vp),ho.child=t,this.dispatchEvent(ho),ho.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,t,cg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,lg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];o(t.shapes,f)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));r.material=a}else r.material=o(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(o(t.animations,c))}}if(e){let a=s(t.geometries),c=s(t.materials),l=s(t.textures),u=s(t.images),f=s(t.shapes),h=s(t.skeletons),d=s(t.animations),p=s(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=r,i;function s(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};xi.DEFAULT_UP=new L(0,1,0);xi.DEFAULT_MATRIX_AUTO_UPDATE=!0;xi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=new L,pi=new L,pu=new L,mi=new L,po=new L,mo=new L,_p=new L,mu=new L,gu=new L,xu=new L,yu=new bo,vu=new bo,_u=new bo,Ke=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Zn.subVectors(t,e),r.cross(Zn);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(t,e,i,r,o){Zn.subVectors(r,e),pi.subVectors(i,e),pu.subVectors(t,e);let s=Zn.dot(Zn),a=Zn.dot(pi),c=Zn.dot(pu),l=pi.dot(pi),u=pi.dot(pu),f=s*l-a*a;if(f===0)return o.set(0,0,0),null;let h=1/f,d=(l*c-a*u)*h,p=(s*u-a*c)*h;return o.set(1-d-p,p,d)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,i,r,o,s,a,c){return this.getBarycoord(t,e,i,r,mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,mi.x),c.addScaledVector(s,mi.y),c.addScaledVector(a,mi.z),c)}static getInterpolatedAttribute(t,e,i,r,o,s){return yu.setScalar(0),vu.setScalar(0),_u.setScalar(0),yu.fromBufferAttribute(t,e),vu.fromBufferAttribute(t,i),_u.fromBufferAttribute(t,r),s.setScalar(0),s.addScaledVector(yu,o.x),s.addScaledVector(vu,o.y),s.addScaledVector(_u,o.z),s}static isFrontFacing(t,e,i,r){return Zn.subVectors(i,e),pi.subVectors(t,e),Zn.cross(pi).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Zn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,o){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,o)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,o=this.c,s,a;po.subVectors(r,i),mo.subVectors(o,i),mu.subVectors(t,i);let c=po.dot(mu),l=mo.dot(mu);if(c<=0&&l<=0)return e.copy(i);gu.subVectors(t,r);let u=po.dot(gu),f=mo.dot(gu);if(u>=0&&f<=u)return e.copy(r);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return s=c/(c-u),e.copy(i).addScaledVector(po,s);xu.subVectors(t,o);let d=po.dot(xu),p=mo.dot(xu);if(p>=0&&d<=p)return e.copy(o);let m=d*l-c*p;if(m<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(i).addScaledVector(mo,a);let x=u*p-d*f;if(x<=0&&f-u>=0&&d-p>=0)return _p.subVectors(o,r),a=(f-u)/(f-u+(d-p)),e.copy(r).addScaledVector(_p,a);let g=1/(x+m+h);return s=m*g,a=h*g,e.copy(i).addScaledVector(po,s).addScaledVector(mo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},cc={h:0,s:0,l:0};function bu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var De=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Fn.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=Fn.workingColorSpace){return this.r=t,this.g=e,this.b=i,Fn.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=Fn.workingColorSpace){if(t=tg(t,1),e=$t(e,0,1),i=$t(i,0,1),e===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+e):i+e-i*e,s=2*i-o;this.r=bu(s,o,t+1/3),this.g=bu(s,o,t),this.b=bu(s,o,t-1/3)}return Fn.colorSpaceToWorking(this,r),this}setStyle(t,e=Un){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,s=r[1],a=r[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=r[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Un){let i=Up[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=vo(t.r),this.g=vo(t.g),this.b=vo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Un){return Fn.workingToColorSpace(je.copy(this),t),Math.round($t(je.r*255,0,255))*65536+Math.round($t(je.g*255,0,255))*256+Math.round($t(je.b*255,0,255))}getHexString(t=Un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Fn.workingColorSpace){Fn.workingToColorSpace(je.copy(this),e);let i=je.r,r=je.g,o=je.b,s=Math.max(i,r,o),a=Math.min(i,r,o),c,l,u=(a+s)/2;if(a===s)c=0,l=0;else{let f=s-a;switch(l=u<=.5?f/(s+a):f/(2-s-a),s){case i:c=(r-o)/f+(r<o?6:0);break;case r:c=(o-i)/f+2;break;case o:c=(i-r)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Fn.workingColorSpace){return Fn.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=Un){Fn.workingToColorSpace(je.copy(this),t);let e=je.r,i=je.g,r=je.b;return t!==Un?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(cc);let i=iu(Oi.h,cc.h,e),r=iu(Oi.s,cc.s,e),o=iu(Oi.l,cc.l,e);return this.setHSL(i,r,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*r,this.g=o[1]*e+o[4]*i+o[7]*r,this.b=o[2]*e+o[5]*i+o[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new De;De.NAMES=Up;var fg=0,Rc=class extends vr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=To(),this.name="",this.type="Material",this.blending=Ru,this.side=yr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pu,this.blendDst=Du,this.blendEquation=Iu,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xr,this.stencilZFail=xr,this.stencilZPass=xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ru&&(i.blending=this.blending),this.side!==yr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Pu&&(i.blendSrc=this.blendSrc),this.blendDst!==Du&&(i.blendDst=this.blendDst),this.blendEquation!==Iu&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Fs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){let s=[];for(let a in o){let c=o[a];delete c.metadata,s.push(c)}return s}if(e){let o=r(t.textures),s=r(t.images);o.length>0&&(i.textures=o),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ic=class extends Rc{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Rp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Pe=new L,lc=new dt,hg=0,Se=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Hu,this.updateRanges=[],this.gpuType=kp,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)lc.fromBufferAttribute(this,e),lc.applyMatrix3(t),this.setXY(e,lc.x,lc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ts(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=cn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ts(e,this.array)),e}setX(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ts(e,this.array)),e}setY(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ts(e,this.array)),e}setZ(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ts(e,this.array)),e}setW(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),i=cn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),i=cn(i,this.array),r=cn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,o){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),i=cn(i,this.array),r=cn(r,this.array),o=cn(o,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Hu&&(t.usage=this.usage),t}};var Pc=class extends Se{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Dc=class extends Se{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var qt=class extends Se{constructor(t,e,i){super(new Float32Array(t),e,i)}},dg=0,Ln=new Dt,Mu=new xi,go=new L,wn=new Yt,Rs=new Yt,ze=new L,se=class n extends vr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=To(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fp(t)?Dc:Pc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new Lt().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,i){return Ln.makeTranslation(t,e,i),this.applyMatrix4(Ln),this}scale(t,e,i){return Ln.makeScale(t,e,i),this.applyMatrix4(Ln),this}lookAt(t){return Mu.lookAt(t),Mu.updateMatrix(),this.applyMatrix4(Mu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(go).negate(),this.translate(go.x,go.y,go.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,o=t.length;r<o;r++){let s=t[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new qt(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let o=t[r];e.setXYZ(r,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yt);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let o=e[i];wn.setFromBufferAttribute(o),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let o=0,s=e.length;o<s;o++){let a=e[o];Rs.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(wn.min,Rs.min),wn.expandByPoint(ze),ze.addVectors(wn.max,Rs.max),wn.expandByPoint(ze)):(wn.expandByPoint(Rs.min),wn.expandByPoint(Rs.max))}wn.getCenter(i);let r=0;for(let o=0,s=t.count;o<s;o++)ze.fromBufferAttribute(t,o),r=Math.max(r,i.distanceToSquared(ze));if(e)for(let o=0,s=e.length;o<s;o++){let a=e[o],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)ze.fromBufferAttribute(a,l),c&&(go.fromBufferAttribute(t,l),ze.add(go)),r=Math.max(r,i.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Se(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<i.count;T++)a[T]=new L,c[T]=new L;let l=new L,u=new L,f=new L,h=new dt,d=new dt,p=new dt,m=new L,x=new L;function g(T,A,E){l.fromBufferAttribute(i,T),u.fromBufferAttribute(i,A),f.fromBufferAttribute(i,E),h.fromBufferAttribute(o,T),d.fromBufferAttribute(o,A),p.fromBufferAttribute(o,E),u.sub(l),f.sub(l),d.sub(h),p.sub(h);let C=1/(d.x*p.y-p.x*d.y);isFinite(C)&&(m.copy(u).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(C),x.copy(f).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(C),a[T].add(m),a[A].add(m),a[E].add(m),c[T].add(x),c[A].add(x),c[E].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let T=0,A=_.length;T<A;++T){let E=_[T],C=E.start,R=E.count;for(let D=C,k=C+R;D<k;D+=3)g(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let v=new L,y=new L,b=new L,S=new L;function M(T){b.fromBufferAttribute(r,T),S.copy(b);let A=a[T];v.copy(A),v.sub(b.multiplyScalar(b.dot(A))).normalize(),y.crossVectors(S,A);let C=y.dot(c[T])<0?-1:1;s.setXYZW(T,v.x,v.y,v.z,C)}for(let T=0,A=_.length;T<A;++T){let E=_[T],C=E.start,R=E.count;for(let D=C,k=C+R;D<k;D+=3)M(t.getX(D+0)),M(t.getX(D+1)),M(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let r=new L,o=new L,s=new L,a=new L,c=new L,l=new L,u=new L,f=new L;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),m=t.getX(h+1),x=t.getX(h+2);r.fromBufferAttribute(e,p),o.fromBufferAttribute(e,m),s.fromBufferAttribute(e,x),u.subVectors(s,o),f.subVectors(r,o),u.cross(f),a.fromBufferAttribute(i,p),c.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),a.add(u),c.add(u),l.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(m,c.x,c.y,c.z),i.setXYZ(x,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)r.fromBufferAttribute(e,h+0),o.fromBufferAttribute(e,h+1),s.fromBufferAttribute(e,h+2),u.subVectors(s,o),f.subVectors(r,o),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u),d=0,p=0;for(let m=0,x=c.length;m<x;m++){a.isInterleavedBufferAttribute?d=c[m]*a.data.stride+a.offset:d=c[m]*u;for(let g=0;g<u;g++)h[p++]=l[d++]}return new Se(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=t(c,i);e.setAttribute(a,l)}let o=this.morphAttributes;for(let a in o){let c=[],l=o[a];for(let u=0,f=l.length;u<f;u++){let h=l[u],d=t(h,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let a=0,c=s.length;a<c;a++){let l=s[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let r={},o=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let d=l[f];u.push(d.toJSON(t.data))}u.length>0&&(r[c]=u,o=!0)}o&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(e))}let o=t.morphAttributes;for(let l in o){let u=[],f=o[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let l=0,u=s.length;l<u;l++){let f=s[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bp=new Dt,gr=new Ec,uc=new Ns,Mp=new L,fc=new L,hc=new L,dc=new L,wu=new L,pc=new L,wp=new L,mc=new L,Hi=class extends xi{constructor(t=new se,e=new Ic){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){let a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,s=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(o&&a){pc.set(0,0,0);for(let c=0,l=o.length;c<l;c++){let u=a[c],f=o[c];u!==0&&(wu.fromBufferAttribute(f,t),s?pc.addScaledVector(wu,u):pc.addScaledVector(wu.sub(e),u))}e.add(pc)}return e}raycast(t,e){let i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),uc.copy(i.boundingSphere),uc.applyMatrix4(o),gr.copy(t.ray).recast(t.near),!(uc.containsPoint(gr.origin)===!1&&(gr.intersectSphere(uc,Mp)===null||gr.origin.distanceToSquared(Mp)>(t.far-t.near)**2))&&(bp.copy(o).invert(),gr.copy(t.ray).applyMatrix4(bp),!(i.boundingBox!==null&&gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,gr)))}_computeIntersections(t,e,i){let r,o=this.geometry,s=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,u=o.attributes.uv1,f=o.attributes.normal,h=o.groups,d=o.drawRange;if(a!==null)if(Array.isArray(s))for(let p=0,m=h.length;p<m;p++){let x=h[p],g=s[x.materialIndex],_=Math.max(x.start,d.start),v=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let y=_,b=v;y<b;y+=3){let S=a.getX(y),M=a.getX(y+1),T=a.getX(y+2);r=gc(this,g,t,i,l,u,f,S,M,T),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{let p=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let x=p,g=m;x<g;x+=3){let _=a.getX(x),v=a.getX(x+1),y=a.getX(x+2);r=gc(this,s,t,i,l,u,f,_,v,y),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(s))for(let p=0,m=h.length;p<m;p++){let x=h[p],g=s[x.materialIndex],_=Math.max(x.start,d.start),v=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let y=_,b=v;y<b;y+=3){let S=y,M=y+1,T=y+2;r=gc(this,g,t,i,l,u,f,S,M,T),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{let p=Math.max(0,d.start),m=Math.min(c.count,d.start+d.count);for(let x=p,g=m;x<g;x+=3){let _=x,v=x+1,y=x+2;r=gc(this,s,t,i,l,u,f,_,v,y),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}}};function pg(n,t,e,i,r,o,s,a){let c;if(t.side===Yc?c=i.intersectTriangle(s,o,r,!0,a):c=i.intersectTriangle(r,o,s,t.side===yr,a),c===null)return null;mc.copy(a),mc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(mc);return l<e.near||l>e.far?null:{distance:l,point:mc.clone(),object:n}}function gc(n,t,e,i,r,o,s,a,c,l){n.getVertexPosition(a,fc),n.getVertexPosition(c,hc),n.getVertexPosition(l,dc);let u=pg(n,t,e,i,fc,hc,dc,wp);if(u){let f=new L;Ke.getBarycoord(wp,fc,hc,dc,f),r&&(u.uv=Ke.getInterpolatedAttribute(r,a,c,l,f,new dt)),o&&(u.uv1=Ke.getInterpolatedAttribute(o,a,c,l,f,new dt)),s&&(u.normal=Ke.getInterpolatedAttribute(s,a,c,l,f,new L),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new L,materialIndex:0};Ke.getNormal(fc,hc,dc,h.normal),u.face=h,u.barycoord=f}return u}var Bs=class n extends se{constructor(t=1,e=1,i=1,r=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:o,depthSegments:s};let a=this;r=Math.floor(r),o=Math.floor(o),s=Math.floor(s);let c=[],l=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,i,e,t,s,o,0),p("z","y","x",1,-1,i,e,-t,s,o,1),p("x","z","y",1,1,t,i,e,r,s,2),p("x","z","y",1,-1,t,i,-e,r,s,3),p("x","y","z",1,-1,t,e,i,r,o,4),p("x","y","z",-1,-1,t,e,-i,r,o,5),this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(f,2));function p(m,x,g,_,v,y,b,S,M,T,A){let E=y/M,C=b/T,R=y/2,D=b/2,k=S/2,U=M+1,G=T+1,Z=0,ht=0,tt=new L;for(let at=0;at<G;at++){let et=at*C-D;for(let nt=0;nt<U;nt++){let Q=nt*E-R;tt[m]=Q*_,tt[x]=et*v,tt[g]=k,l.push(tt.x,tt.y,tt.z),tt[m]=0,tt[x]=0,tt[g]=S>0?1:-1,u.push(tt.x,tt.y,tt.z),f.push(nt/M),f.push(1-at/T),Z+=1}}for(let at=0;at<T;at++)for(let et=0;et<M;et++){let nt=h+et+U*at,Q=h+et+U*(at+1),St=h+(et+1)+U*(at+1),bt=h+(et+1)+U*at;c.push(nt,Q,bt),c.push(Q,St,bt),ht+=6}a.addGroup(d,ht,A),d+=ht,h+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Np(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function nn(n){let t={};for(let e=0;e<n.length;e++){let i=Np(n[e]);for(let r in i)t[r]=i[r]}return t}var ln=class extends xi{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Su=new L,mg=new L,gg=new Lt,_r=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=Su.subVectors(i,e).cross(mg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Su),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return o<0||o>1?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||gg.getNormalMatrix(t),r=this.coplanarPoint(Su).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}};var Os=class n extends se{constructor(t=1,e=1,i=1,r=32,o=1,s=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:o,openEnded:s,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),o=Math.floor(o);let u=[],f=[],h=[],d=[],p=0,m=[],x=i/2,g=0;_(),s===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new qt(f,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(d,2));function _(){let y=new L,b=new L,S=0,M=(e-t)/i;for(let T=0;T<=o;T++){let A=[],E=T/o,C=E*(e-t)+t;for(let R=0;R<=r;R++){let D=R/r,k=D*c+a,U=Math.sin(k),G=Math.cos(k);b.x=C*U,b.y=-E*i+x,b.z=C*G,f.push(b.x,b.y,b.z),y.set(U,M,G).normalize(),h.push(y.x,y.y,y.z),d.push(D,1-E),A.push(p++)}m.push(A)}for(let T=0;T<r;T++)for(let A=0;A<o;A++){let E=m[A][T],C=m[A+1][T],R=m[A+1][T+1],D=m[A][T+1];(t>0||A!==0)&&(u.push(E,C,D),S+=3),(e>0||A!==o-1)&&(u.push(C,R,D),S+=3)}l.addGroup(g,S,0),g+=S}function v(y){let b=p,S=new dt,M=new L,T=0,A=y===!0?t:e,E=y===!0?1:-1;for(let R=1;R<=r;R++)f.push(0,x*E,0),h.push(0,E,0),d.push(.5,.5),p++;let C=p;for(let R=0;R<=r;R++){let k=R/r*c+a,U=Math.cos(k),G=Math.sin(k);M.x=A*G,M.y=x*E,M.z=A*U,f.push(M.x,M.y,M.z),h.push(0,E,0),S.x=U*.5+.5,S.y=G*.5*E+.5,d.push(S.x,S.y),p++}for(let R=0;R<r;R++){let D=b+R,k=C+R;y===!0?u.push(k,k+1,D):u.push(k+1,k,D),T+=3}l.addGroup(g,T,y===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),o=0;e.push(0);for(let s=1;s<=t;s++)i=this.getPoint(s/t),o+=i.distanceTo(r),e.push(o),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,o=i.length,s;e?s=e:s=t*i[o-1];let a=0,c=o-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-s,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===s)return r/(o-1);let u=i[r],h=i[r+1]-u,d=(s-u)/h;return(r+d)/(o-1)}getTangent(t,e){let r=t-1e-4,o=t+1e-4;r<0&&(r=0),o>1&&(o=1);let s=this.getPoint(r),a=this.getPoint(o),c=e||(s.isVector2?new dt:new L);return c.copy(a).sub(s).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new L,r=[],o=[],s=[],a=new L,c=new Dt;for(let d=0;d<=t;d++){let p=d/t;r[d]=this.getTangentAt(p,new L)}o[0]=new L,s[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),h<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),o[0].crossVectors(r[0],a),s[0].crossVectors(r[0],o[0]);for(let d=1;d<=t;d++){if(o[d]=o[d-1].clone(),s[d]=s[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos($t(r[d-1].dot(r[d]),-1,1));o[d].applyMatrix4(c.makeRotationAxis(a,p))}s[d].crossVectors(r[d],o[d])}if(e===!0){let d=Math.acos($t(o[0].dot(o[t]),-1,1));d/=t,r[0].dot(a.crossVectors(o[0],o[t]))>0&&(d=-d);for(let p=1;p<=t;p++)o[p].applyMatrix4(c.makeRotationAxis(r[p],d*p)),s[p].crossVectors(r[p],o[p])}return{tangents:r,normals:o,binormals:s}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Mo=class extends An{constructor(t=0,e=0,i=1,r=1,o=0,s=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=s,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new dt){let i=e,r=Math.PI*2,o=this.aEndAngle-this.aStartAngle,s=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(s?o=0:o=r),this.aClockwise===!0&&!s&&(o===r?o=-r:o=o-r);let a=this.aStartAngle+t*o,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},kc=class extends Mo{constructor(t,e,i,r,o,s){super(t,e,i,i,r,o,s),this.isArcCurve=!0,this.type="ArcCurve"}};function af(){let n=0,t=0,e=0,i=0;function r(o,s,a,c){n=o,t=a,e=-3*o+3*s-2*a-c,i=2*o-2*s+a+c}return{initCatmullRom:function(o,s,a,c,l){r(s,a,l*(a-o),l*(c-s))},initNonuniformCatmullRom:function(o,s,a,c,l,u,f){let h=(s-o)/l-(a-o)/(l+u)+(a-s)/u,d=(a-s)/u-(c-s)/(u+f)+(c-a)/f;h*=u,d*=u,r(s,a,h,d)},calc:function(o){let s=o*o,a=s*o;return n+t*o+e*s+i*a}}}var xc=new L,Tu=new af,Au=new af,Eu=new af,Lc=class extends An{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new L){let i=e,r=this.points,o=r.length,s=(o-(this.closed?0:1))*t,a=Math.floor(s),c=s-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%o]:(xc.subVectors(r[0],r[1]).add(r[0]),l=xc);let f=r[a%o],h=r[(a+1)%o];if(this.closed||a+2<o?u=r[(a+2)%o]:(xc.subVectors(r[o-1],r[o-2]).add(r[o-1]),u=xc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(u),d);m<1e-4&&(m=1),p<1e-4&&(p=m),x<1e-4&&(x=m),Tu.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,p,m,x),Au.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,p,m,x),Eu.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,p,m,x)}else this.curveType==="catmullrom"&&(Tu.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Au.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Eu.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return i.set(Tu.calc(c),Au.calc(c),Eu.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new L().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Sp(n,t,e,i,r){let o=(i-t)*.5,s=(r-e)*.5,a=n*n,c=n*a;return(2*e-2*i+o+s)*c+(-3*e+3*i-2*o-s)*a+o*n+e}function xg(n,t){let e=1-n;return e*e*t}function yg(n,t){return 2*(1-n)*n*t}function vg(n,t){return n*n*t}function ks(n,t,e,i){return xg(n,t)+yg(n,e)+vg(n,i)}function _g(n,t){let e=1-n;return e*e*e*t}function bg(n,t){let e=1-n;return 3*e*e*n*t}function Mg(n,t){return 3*(1-n)*n*n*t}function wg(n,t){return n*n*n*t}function Ls(n,t,e,i,r){return _g(n,t)+bg(n,e)+Mg(n,i)+wg(n,r)}var zs=class extends An{constructor(t=new dt,e=new dt,i=new dt,r=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new dt){let i=e,r=this.v0,o=this.v1,s=this.v2,a=this.v3;return i.set(Ls(t,r.x,o.x,s.x,a.x),Ls(t,r.y,o.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fc=class extends An{constructor(t=new L,e=new L,i=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new L){let i=e,r=this.v0,o=this.v1,s=this.v2,a=this.v3;return i.set(Ls(t,r.x,o.x,s.x,a.x),Ls(t,r.y,o.y,s.y,a.y),Ls(t,r.z,o.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hs=class extends An{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uc=class extends An{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vs=class extends An{constructor(t=new dt,e=new dt,i=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new dt){let i=e,r=this.v0,o=this.v1,s=this.v2;return i.set(ks(t,r.x,o.x,s.x),ks(t,r.y,o.y,s.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nc=class extends An{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,r=this.v0,o=this.v1,s=this.v2;return i.set(ks(t,r.x,o.x,s.x),ks(t,r.y,o.y,s.y),ks(t,r.z,o.z,s.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gs=class extends An{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let i=e,r=this.points,o=(r.length-1)*t,s=Math.floor(o),a=o-s,c=r[s===0?s:s-1],l=r[s],u=r[s>r.length-2?r.length-1:s+1],f=r[s>r.length-3?r.length-1:s+2];return i.set(Sp(a,c.x,l.x,u.x,f.x),Sp(a,c.y,l.y,u.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new dt().fromArray(r))}return this}},$u=Object.freeze({__proto__:null,ArcCurve:kc,CatmullRomCurve3:Lc,CubicBezierCurve:zs,CubicBezierCurve3:Fc,EllipseCurve:Mo,LineCurve:Hs,LineCurve3:Uc,QuadraticBezierCurve:Vs,QuadraticBezierCurve3:Nc,SplineCurve:Gs}),Bc=class extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $u[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),o=0;for(;o<r.length;){if(r[o]>=i){let s=r[o]-i,a=this.curves[o],c=a.getLength(),l=c===0?0:1-s/c;return a.getPointAt(l,e)}o++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,o=this.curves;r<o.length;r++){let s=o[r],a=s.isEllipseCurve?t*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?t*s.points.length:t,c=s.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new $u[r.type]().fromJSON(r))}return this}},br=class extends Bc{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Hs(this.currentPoint.clone(),new dt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let o=new Vs(this.currentPoint.clone(),new dt(t,e),new dt(i,r));return this.curves.push(o),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,o,s){let a=new zs(this.currentPoint.clone(),new dt(t,e),new dt(i,r),new dt(o,s));return this.curves.push(a),this.currentPoint.set(o,s),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Gs(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,o,s){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,r,o,s),this}absarc(t,e,i,r,o,s){return this.absellipse(t,e,i,i,r,o,s),this}ellipse(t,e,i,r,o,s,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,i,r,o,s,a,c),this}absellipse(t,e,i,r,o,s,a,c){let l=new Mo(t,e,i,r,o,s,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},wo=class extends br{constructor(t){super(t),this.uuid=To(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new br().fromJSON(r))}return this}};function Sg(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,o=Bp(n,0,r,e,!0),s=[];if(!o||o.next===o.prev)return s;let a,c,l;if(i&&(o=Rg(n,t,o,e)),n.length>80*e){a=1/0,c=1/0;let u=-1/0,f=-1/0;for(let h=e;h<r;h+=e){let d=n[h],p=n[h+1];d<a&&(a=d),p<c&&(c=p),d>u&&(u=d),p>f&&(f=p)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return Ws(o,s,e,a,c,l,0),s}function Bp(n,t,e,i,r){let o;if(r===zg(n,t,e,i)>0)for(let s=t;s<e;s+=i)o=Tp(s/i|0,n[s],n[s+1],o);else for(let s=e-i;s>=t;s-=i)o=Tp(s/i|0,n[s],n[s+1],o);return o&&So(o,o.next)&&(Xs(o),o=o.next),o}function Mr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(So(e,e.next)||ve(e.prev,e,e.next)===0)){if(Xs(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ws(n,t,e,i,r,o,s){if(!n)return;!s&&o&&Lg(n,i,r,o);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(o?Ag(n,i,r,o):Tg(n)){t.push(c.i,n.i,l.i),Xs(n),n=l.next,a=l.next;continue}if(n=l,n===a){s?s===1?(n=Eg(Mr(n),t),Ws(n,t,e,i,r,o,2)):s===2&&Cg(n,t,e,i,r,o):Ws(Mr(n),t,e,i,r,o,1);break}}}function Tg(n){let t=n.prev,e=n,i=n.next;if(ve(t,e,i)>=0)return!1;let r=t.x,o=e.x,s=i.x,a=t.y,c=e.y,l=i.y,u=Math.min(r,o,s),f=Math.min(a,c,l),h=Math.max(r,o,s),d=Math.max(a,c,l),p=i.next;for(;p!==t;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&Ds(r,a,o,c,s,l,p.x,p.y)&&ve(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ag(n,t,e,i){let r=n.prev,o=n,s=n.next;if(ve(r,o,s)>=0)return!1;let a=r.x,c=o.x,l=s.x,u=r.y,f=o.y,h=s.y,d=Math.min(a,c,l),p=Math.min(u,f,h),m=Math.max(a,c,l),x=Math.max(u,f,h),g=Xu(d,p,t,e,i),_=Xu(m,x,t,e,i),v=n.prevZ,y=n.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=d&&v.x<=m&&v.y>=p&&v.y<=x&&v!==r&&v!==s&&Ds(a,u,c,f,l,h,v.x,v.y)&&ve(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=d&&y.x<=m&&y.y>=p&&y.y<=x&&y!==r&&y!==s&&Ds(a,u,c,f,l,h,y.x,y.y)&&ve(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=d&&v.x<=m&&v.y>=p&&v.y<=x&&v!==r&&v!==s&&Ds(a,u,c,f,l,h,v.x,v.y)&&ve(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=m&&y.y>=p&&y.y<=x&&y!==r&&y!==s&&Ds(a,u,c,f,l,h,y.x,y.y)&&ve(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Eg(n,t){let e=n;do{let i=e.prev,r=e.next.next;!So(i,r)&&zp(i,e,e.next,r)&&$s(i,r)&&$s(r,i)&&(t.push(i.i,e.i,r.i),Xs(e),Xs(e.next),e=n=r),e=e.next}while(e!==n);return Mr(e)}function Cg(n,t,e,i,r,o){let s=n;do{let a=s.next.next;for(;a!==s.prev;){if(s.i!==a.i&&Ng(s,a)){let c=Hp(s,a);s=Mr(s,s.next),c=Mr(c,c.next),Ws(s,t,e,i,r,o,0),Ws(c,t,e,i,r,o,0);return}a=a.next}s=s.next}while(s!==n)}function Rg(n,t,e,i){let r=[];for(let o=0,s=t.length;o<s;o++){let a=t[o]*i,c=o<s-1?t[o+1]*i:n.length,l=Bp(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(Ug(l))}r.sort(Ig);for(let o=0;o<r.length;o++)e=Pg(r[o],e);return e}function Ig(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function Pg(n,t){let e=Dg(n,t);if(!e)return t;let i=Hp(e,n);return Mr(i,i.next),Mr(e,e.next)}function Dg(n,t){let e=t,i=n.x,r=n.y,o=-1/0,s;if(So(n,e))return e;do{if(So(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>o&&(o=f,s=e.x<e.next.x?e:e.next,f===i))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,u=1/0;e=s;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Op(r<l?i:o,r,c,l,r<l?o:i,r,e.x,e.y)){let f=Math.abs(r-e.y)/(i-e.x);$s(e,n)&&(f<u||f===u&&(e.x>s.x||e.x===s.x&&kg(s,e)))&&(s=e,u=f)}e=e.next}while(e!==a);return s}function kg(n,t){return ve(n.prev,n,t.prev)<0&&ve(t.next,n,n.next)<0}function Lg(n,t,e,i){let r=n;do r.z===0&&(r.z=Xu(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Fg(r)}function Fg(n){let t,e=1;do{let i=n,r;n=null;let o=null;for(t=0;i;){t++;let s=i,a=0;for(let l=0;l<e&&(a++,s=s.nextZ,!!s);l++);let c=e;for(;a>0||c>0&&s;)a!==0&&(c===0||!s||i.z<=s.z)?(r=i,i=i.nextZ,a--):(r=s,s=s.nextZ,c--),o?o.nextZ=r:n=r,r.prevZ=o,o=r;i=s}o.nextZ=null,e*=2}while(t>1);return n}function Xu(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Ug(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Op(n,t,e,i,r,o,s,a){return(r-s)*(t-a)>=(n-s)*(o-a)&&(n-s)*(i-a)>=(e-s)*(t-a)&&(e-s)*(o-a)>=(r-s)*(i-a)}function Ds(n,t,e,i,r,o,s,a){return!(n===s&&t===a)&&Op(n,t,e,i,r,o,s,a)}function Ng(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Bg(n,t)&&($s(n,t)&&$s(t,n)&&Og(n,t)&&(ve(n.prev,n,t.prev)||ve(n,t.prev,t))||So(n,t)&&ve(n.prev,n,n.next)>0&&ve(t.prev,t,t.next)>0)}function ve(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function So(n,t){return n.x===t.x&&n.y===t.y}function zp(n,t,e,i){let r=vc(ve(n,t,e)),o=vc(ve(n,t,i)),s=vc(ve(e,i,n)),a=vc(ve(e,i,t));return!!(r!==o&&s!==a||r===0&&yc(n,e,t)||o===0&&yc(n,i,t)||s===0&&yc(e,n,i)||a===0&&yc(e,t,i))}function yc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function vc(n){return n>0?1:n<0?-1:0}function Bg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&zp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function $s(n,t){return ve(n.prev,n,n.next)<0?ve(n,t,n.next)>=0&&ve(n,n.prev,t)>=0:ve(n,t,n.prev)<0||ve(n,n.next,t)<0}function Og(n,t){let e=n,i=!1,r=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&r<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Hp(n,t){let e=qu(n.i,n.x,n.y),i=qu(t.i,t.x,t.y),r=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function Tp(n,t,e,i){let r=qu(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Xs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function qu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zg(n,t,e,i){let r=0;for(let o=t,s=e-i;o<e;o+=i)r+=(n[s]-n[o])*(n[o+1]+n[s+1]),s=o;return r}var Yu=class{static triangulate(t,e,i=2){return Sg(t,e,i)}},Sn=class n{static area(t){let e=t.length,i=0;for(let r=e-1,o=0;o<e;r=o++)i+=t[r].x*t[o].y-t[o].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],o=[];Ap(t),Ep(i,t);let s=t.length;e.forEach(Ap);for(let c=0;c<e.length;c++)r.push(s),s+=e[c].length,Ep(i,e[c]);let a=Yu.triangulate(i,r);for(let c=0;c<a.length;c+=3)o.push(a.slice(c,c+3));return o}};function Ap(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ep(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var qs=class n extends se{constructor(t=new wo([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],o=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];s(l)}this.setAttribute("position",new qt(r,3)),this.setAttribute("uv",new qt(o,2)),this.computeVertexNormals();function s(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Hg,v,y=!1,b,S,M,T;g&&(v=g.getSpacedPoints(u),y=!0,h=!1,b=g.computeFrenetFrames(u,!1),S=new L,M=new L,T=new L),h||(x=0,d=0,p=0,m=0);let A=a.extractPoints(l),E=A.shape,C=A.holes;if(!Sn.isClockWise(E)){E=E.reverse();for(let O=0,W=C.length;O<W;O++){let K=C[O];Sn.isClockWise(K)&&(C[O]=K.reverse())}}function D(O){let K=10000000000000001e-36,ot=O[0];for(let J=1;J<=O.length;J++){let Et=J%O.length,gt=O[Et],H=gt.x-ot.x,X=gt.y-ot.y,_t=H*H+X*X,Mt=Math.max(Math.abs(gt.x),Math.abs(gt.y),Math.abs(ot.x),Math.abs(ot.y)),Bt=K*Mt*Mt;if(_t<=Bt){O.splice(Et,1),J--;continue}ot=gt}}D(E),C.forEach(D);let k=C.length,U=E;for(let O=0;O<k;O++){let W=C[O];E=E.concat(W)}function G(O,W,K){return W||console.error("THREE.ExtrudeGeometry: vec does not exist"),O.clone().addScaledVector(W,K)}let Z=E.length;function ht(O,W,K){let ot,J,Et,gt=O.x-W.x,H=O.y-W.y,X=K.x-O.x,_t=K.y-O.y,Mt=gt*gt+H*H,Bt=gt*_t-H*X;if(Math.abs(Bt)>Number.EPSILON){let Ut=Math.sqrt(Mt),ie=Math.sqrt(X*X+_t*_t),oe=W.x-H/Ut,jt=W.y+gt/Ut,me=K.x-_t/ie,ut=K.y+X/ie,I=((me-oe)*_t-(ut-jt)*X)/(gt*_t-H*X);ot=oe+gt*I-O.x,J=jt+H*I-O.y;let q=ot*ot+J*J;if(q<=2)return new dt(ot,J);Et=Math.sqrt(q/2)}else{let Ut=!1;gt>Number.EPSILON?X>Number.EPSILON&&(Ut=!0):gt<-Number.EPSILON?X<-Number.EPSILON&&(Ut=!0):Math.sign(H)===Math.sign(_t)&&(Ut=!0),Ut?(ot=-H,J=gt,Et=Math.sqrt(Mt)):(ot=gt,J=H,Et=Math.sqrt(Mt/2))}return new dt(ot/Et,J/Et)}let tt=[];for(let O=0,W=U.length,K=W-1,ot=O+1;O<W;O++,K++,ot++)K===W&&(K=0),ot===W&&(ot=0),tt[O]=ht(U[O],U[K],U[ot]);let at=[],et,nt=tt.concat();for(let O=0,W=k;O<W;O++){let K=C[O];et=[];for(let ot=0,J=K.length,Et=J-1,gt=ot+1;ot<J;ot++,Et++,gt++)Et===J&&(Et=0),gt===J&&(gt=0),et[ot]=ht(K[ot],K[Et],K[gt]);at.push(et),nt=nt.concat(et)}let Q;if(x===0)Q=Sn.triangulateShape(U,C);else{let O=[],W=[];for(let K=0;K<x;K++){let ot=K/x,J=d*Math.cos(ot*Math.PI/2),Et=p*Math.sin(ot*Math.PI/2)+m;for(let gt=0,H=U.length;gt<H;gt++){let X=G(U[gt],tt[gt],Et);Pt(X.x,X.y,-J),ot===0&&O.push(X)}for(let gt=0,H=k;gt<H;gt++){let X=C[gt];et=at[gt];let _t=[];for(let Mt=0,Bt=X.length;Mt<Bt;Mt++){let Ut=G(X[Mt],et[Mt],Et);Pt(Ut.x,Ut.y,-J),ot===0&&_t.push(Ut)}ot===0&&W.push(_t)}}Q=Sn.triangulateShape(O,W)}let St=Q.length,bt=p+m;for(let O=0;O<Z;O++){let W=h?G(E[O],nt[O],bt):E[O];y?(M.copy(b.normals[0]).multiplyScalar(W.x),S.copy(b.binormals[0]).multiplyScalar(W.y),T.copy(v[0]).add(M).add(S),Pt(T.x,T.y,T.z)):Pt(W.x,W.y,0)}for(let O=1;O<=u;O++)for(let W=0;W<Z;W++){let K=h?G(E[W],nt[W],bt):E[W];y?(M.copy(b.normals[O]).multiplyScalar(K.x),S.copy(b.binormals[O]).multiplyScalar(K.y),T.copy(v[O]).add(M).add(S),Pt(T.x,T.y,T.z)):Pt(K.x,K.y,f/u*O)}for(let O=x-1;O>=0;O--){let W=O/x,K=d*Math.cos(W*Math.PI/2),ot=p*Math.sin(W*Math.PI/2)+m;for(let J=0,Et=U.length;J<Et;J++){let gt=G(U[J],tt[J],ot);Pt(gt.x,gt.y,f+K)}for(let J=0,Et=C.length;J<Et;J++){let gt=C[J];et=at[J];for(let H=0,X=gt.length;H<X;H++){let _t=G(gt[H],et[H],ot);y?Pt(_t.x,_t.y+v[u-1].y,v[u-1].x+K):Pt(_t.x,_t.y,f+K)}}}Ft(),Xt();function Ft(){let O=r.length/3;if(h){let W=0,K=Z*W;for(let ot=0;ot<St;ot++){let J=Q[ot];Vt(J[2]+K,J[1]+K,J[0]+K)}W=u+x*2,K=Z*W;for(let ot=0;ot<St;ot++){let J=Q[ot];Vt(J[0]+K,J[1]+K,J[2]+K)}}else{for(let W=0;W<St;W++){let K=Q[W];Vt(K[2],K[1],K[0])}for(let W=0;W<St;W++){let K=Q[W];Vt(K[0]+Z*u,K[1]+Z*u,K[2]+Z*u)}}i.addGroup(O,r.length/3-O,0)}function Xt(){let O=r.length/3,W=0;Ht(U,W),W+=U.length;for(let K=0,ot=C.length;K<ot;K++){let J=C[K];Ht(J,W),W+=J.length}i.addGroup(O,r.length/3-O,1)}function Ht(O,W){let K=O.length;for(;--K>=0;){let ot=K,J=K-1;J<0&&(J=O.length-1);for(let Et=0,gt=u+x*2;Et<gt;Et++){let H=Z*Et,X=Z*(Et+1),_t=W+ot+H,Mt=W+J+H,Bt=W+J+X,Ut=W+ot+X;ne(_t,Mt,Bt,Ut)}}}function Pt(O,W,K){c.push(O),c.push(W),c.push(K)}function Vt(O,W,K){zt(O),zt(W),zt(K);let ot=r.length/3,J=_.generateTopUV(i,r,ot-3,ot-2,ot-1);rt(J[0]),rt(J[1]),rt(J[2])}function ne(O,W,K,ot){zt(O),zt(W),zt(ot),zt(W),zt(K),zt(ot);let J=r.length/3,Et=_.generateSideWallUV(i,r,J-6,J-3,J-2,J-1);rt(Et[0]),rt(Et[1]),rt(Et[3]),rt(Et[1]),rt(Et[2]),rt(Et[3])}function zt(O){r.push(c[O*3+0]),r.push(c[O*3+1]),r.push(c[O*3+2])}function rt(O){o.push(O.x),o.push(O.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Vg(e,i,t)}static fromJSON(t,e){let i=[];for(let o=0,s=t.shapes.length;o<s;o++){let a=e[t.shapes[o]];i.push(a)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new $u[r.type]().fromJSON(r)),new n(i,t.options)}},Hg={generateTopUV:function(n,t,e,i,r){let o=t[e*3],s=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[r*3],u=t[r*3+1];return[new dt(o,s),new dt(a,c),new dt(l,u)]},generateSideWallUV:function(n,t,e,i,r,o){let s=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],u=t[i*3+1],f=t[i*3+2],h=t[r*3],d=t[r*3+1],p=t[r*3+2],m=t[o*3],x=t[o*3+1],g=t[o*3+2];return Math.abs(a-u)<Math.abs(s-l)?[new dt(s,1-c),new dt(l,1-f),new dt(h,1-p),new dt(m,1-g)]:[new dt(a,1-c),new dt(u,1-f),new dt(d,1-p),new dt(x,1-g)]}};function Vg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let o=n[i];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ys=class n extends se{constructor(t=1,e=32,i=16,r=0,o=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:o,thetaStart:s,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(s+a,Math.PI),l=0,u=[],f=new L,h=new L,d=[],p=[],m=[],x=[];for(let g=0;g<=i;g++){let _=[],v=g/i,y=0;g===0&&s===0?y=.5/e:g===i&&c===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let S=b/e;f.x=-t*Math.cos(r+S*o)*Math.sin(s+v*a),f.y=t*Math.cos(s+v*a),f.z=t*Math.sin(r+S*o)*Math.sin(s+v*a),p.push(f.x,f.y,f.z),h.copy(f).normalize(),m.push(h.x,h.y,h.z),x.push(S+y,1-v),_.push(l++)}u.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let v=u[g][_+1],y=u[g][_],b=u[g+1][_],S=u[g+1][_+1];(g!==0||s>0)&&d.push(v,y,S),(g!==i-1||c<Math.PI)&&d.push(y,b,S)}this.setIndex(d),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(m,3)),this.setAttribute("uv",new qt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function _c(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Gg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var wr=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],o=e[i-1];n:{t:{let s;e:{i:if(!(t<r)){for(let a=i+2;;){if(r===void 0){if(t<o)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(o=r,r=e[++i],t<r)break t}s=e.length;break e}if(!(t>=o)){let a=e[1];t<a&&(i=2,o=a);for(let c=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=o,o=e[--i-1],t>=o)break t}s=i,i=0;break e}break n}for(;i<s;){let a=i+s>>>1;t<e[a]?s=a:i=a+1}if(r=e[i],o=e[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,r)}return this.interpolate_(i,o,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,o=t*r;for(let s=0;s!==r;++s)e[s]=i[o+s];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Oc=class extends wr{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fu,endingEnd:Fu}}intervalChanged_(t,e,i){let r=this.parameterPositions,o=t-2,s=t+1,a=r[o],c=r[s];if(a===void 0)switch(this.getSettings_().endingStart){case Uu:o=t,a=2*e-i;break;case Nu:o=r.length-2,a=e+r[o]-r[o+1];break;default:o=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Uu:s=t,c=2*i-e;break;case Nu:s=1,c=i+r[1]-r[0];break;default:s=t-1,c=e}let l=(i-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=o*u,this._offsetNext=s*u}interpolate_(t,e,i,r){let o=this.resultBuffer,s=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-e)/(r-e),m=p*p,x=m*p,g=-h*x+2*h*m-h*p,_=(1+h)*x+(-1.5-2*h)*m+(-.5+h)*p+1,v=(-1-d)*x+(1.5+d)*m+.5*p,y=d*x-d*m;for(let b=0;b!==a;++b)o[b]=g*s[u+b]+_*s[l+b]+v*s[c+b]+y*s[f+b];return o}},zc=class extends wr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let o=this.resultBuffer,s=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(i-e)/(r-e),f=1-u;for(let h=0;h!==a;++h)o[h]=s[l+h]*f+s[c+h]*u;return o}},Hc=class extends wr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},En=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_c(e,this.TimeBufferType),this.values=_c(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:_c(t.times,Array),values:_c(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Us:e=this.InterpolantFactoryMethodDiscrete;break;case Sc:e=this.InterpolantFactoryMethodLinear;break;case Mc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Us;case this.InterpolantFactoryMethodLinear:return Sc;case this.InterpolantFactoryMethodSmooth:return Mc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,o=0,s=r-1;for(;o!==r&&i[o]<t;)++o;for(;s!==-1&&i[s]>e;)--s;if(++s,o!==0||s!==r){o>=s&&(s=Math.max(s,1),o=s-1);let a=this.getValueSize();this.times=i.slice(o,s),this.values=this.values.slice(o*a,s*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,o=i.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let s=null;for(let a=0;a!==o;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,s),t=!1;break}s=c}if(r!==void 0&&Gg(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Mc,o=t.length-1,s=1;for(let a=1;a<o;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(r)c=!0;else{let f=a*i,h=f-i,d=f+i;for(let p=0;p!==i;++p){let m=e[f+p];if(m!==e[h+p]||m!==e[d+p]){c=!0;break}}}if(c){if(a!==s){t[s]=t[a];let f=a*i,h=s*i;for(let d=0;d!==i;++d)e[h+d]=e[f+d]}++s}}if(o>0){t[s]=t[o];for(let a=o*i,c=s*i,l=0;l!==i;++l)e[c+l]=e[a+l];++s}return s!==t.length?(this.times=t.slice(0,s),this.values=e.slice(0,s*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Sc;var Vi=class extends En{constructor(t,e,i){super(t,e,i)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Us;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vc=class extends En{constructor(t,e,i,r){super(t,e,i,r)}};Vc.prototype.ValueTypeName="color";var Gc=class extends En{constructor(t,e,i,r){super(t,e,i,r)}};Gc.prototype.ValueTypeName="number";var Wc=class extends wr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let o=this.resultBuffer,s=this.sampleValues,a=this.valueSize,c=(i-e)/(r-e),l=t*a;for(let u=l+a;l!==u;l+=4)Tn.slerpFlat(o,0,s,l-a,s,l,c);return o}},Zs=class extends En{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new Wc(this.times,this.values,this.getValueSize(),t)}};Zs.prototype.ValueTypeName="quaternion";Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends En{constructor(t,e,i){super(t,e,i)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Us;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var $c=class extends En{constructor(t,e,i,r){super(t,e,i,r)}};$c.prototype.ValueTypeName="vector";var Xc=class{constructor(t,e,i){let r=this,o=!1,s=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,o===!1&&r.onStart!==void 0&&r.onStart(u,s,a),o=!0},this.itemEnd=function(u){s++,r.onProgress!==void 0&&r.onProgress(u,s,a),s===a&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Vp=new Xc,qc=class{constructor(t){this.manager=t!==void 0?t:Vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,o){i.load(t,r,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};qc.DEFAULT_MATERIAL_NAME="__DEFAULT";var cf="\\[\\]\\.:\\/",Wg=new RegExp("["+cf+"]","g"),lf="[^"+cf+"]",$g="[^"+cf.replace("\\.","")+"]",Xg=/((?:WC+[\/:])*)/.source.replace("WC",lf),qg=/(WCOD+)?/.source.replace("WCOD",$g),Yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lf),Zg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lf),jg=new RegExp("^"+Xg+qg+Yg+Zg+"$"),Kg=["material","materials","bones","map"],Zu=class{constructor(t,e,i){let r=i||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=i.length;r!==o;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wg,"")}static parseTrackName(t){let e=jg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let o=i.nodeName.substring(r+1);Kg.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(o){for(let s=0;s<o.length;s++){let a=o[s];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,o=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let s=t[r];if(s===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=o}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=Zu;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pv=new Float32Array(1);var Cp=new L,bc=new L,xo=new L,yo=new L,Cu=new L,Jg=new L,Qg=new L,en=class{constructor(t=new L,e=new L){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Cp.subVectors(t,this.start),bc.subVectors(this.end,this.start);let i=bc.dot(bc),o=bc.dot(Cp)/i;return e&&(o=$t(o,0,1)),o}closestPointToPoint(t,e,i){let r=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(r).add(this.start)}distanceSqToLine3(t,e=Jg,i=Qg){let r=10000000000000001e-32,o,s,a=this.start,c=t.start,l=this.end,u=t.end;xo.subVectors(l,a),yo.subVectors(u,c),Cu.subVectors(a,c);let f=xo.dot(xo),h=yo.dot(yo),d=yo.dot(Cu);if(f<=r&&h<=r)return e.copy(a),i.copy(c),e.sub(i),e.dot(e);if(f<=r)o=0,s=d/h,s=$t(s,0,1);else{let p=xo.dot(Cu);if(h<=r)s=0,o=$t(-p/f,0,1);else{let m=xo.dot(yo),x=f*h-m*m;x!==0?o=$t((m*d-p*h)/x,0,1):o=0,s=(m*o+d)/h,s<0?(s=0,o=$t(-p/f,0,1)):s>1&&(s=1,o=$t((m-p)/f,0,1))}}return e.copy(a).add(xo.multiplyScalar(o)),i.copy(c).add(yo.multiplyScalar(s)),e.sub(i),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var a5=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c5=`#ifdef USE_ALPHAHASH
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
#endif`,l5=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u5=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f5=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h5=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d5=`#ifdef USE_AOMAP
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
#endif`,p5=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m5=`#ifdef USE_BATCHING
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
#endif`,g5=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x5=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y5=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v5=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_5=`#ifdef USE_IRIDESCENCE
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
#endif`,b5=`#ifdef USE_BUMPMAP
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
#endif`,M5=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T5=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A5=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,E5=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,C5=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,R5=`#if defined( USE_COLOR_ALPHA )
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
#endif`,I5=`#define PI 3.141592653589793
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
} // validated`,P5=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,D5=`vec3 transformedNormal = objectNormal;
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
#endif`,k5=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L5=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F5=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U5=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N5="gl_FragColor = linearToOutputTexel( gl_FragColor );",B5=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O5=`#ifdef USE_ENVMAP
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
#endif`,z5=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,H5=`#ifdef USE_ENVMAP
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
#endif`,V5=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G5=`#ifdef USE_ENVMAP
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
#endif`,W5=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$5=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X5=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q5=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y5=`#ifdef USE_GRADIENTMAP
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
}`,Z5=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j5=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J5=`uniform bool receiveShadow;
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
#endif`,Q5=`#ifdef USE_ENVMAP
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
#endif`,t6=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e6=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n6=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i6=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r6=`PhysicalMaterial material;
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
#endif`,o6=`struct PhysicalMaterial {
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
}`,s6=`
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
#endif`,a6=`#if defined( RE_IndirectDiffuse )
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
#endif`,c6=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l6=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u6=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f6=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h6=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d6=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p6=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m6=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g6=`#if defined( USE_POINTS_UV )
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
#endif`,x6=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y6=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v6=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_6=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b6=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M6=`#ifdef USE_MORPHTARGETS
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
#endif`,w6=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S6=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T6=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A6=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E6=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C6=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,R6=`#ifdef USE_NORMALMAP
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
#endif`,I6=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P6=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D6=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k6=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L6=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F6=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U6=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N6=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B6=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O6=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z6=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H6=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,V6=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G6=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W6=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$6=`float getShadowMask() {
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
}`,X6=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q6=`#ifdef USE_SKINNING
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
#endif`,Y6=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z6=`#ifdef USE_SKINNING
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
#endif`,j6=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K6=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J6=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q6=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t8=`#ifdef USE_TRANSMISSION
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
#endif`,e8=`#ifdef USE_TRANSMISSION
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
#endif`,n8=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i8=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r8=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o8=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,s8=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a8=`uniform sampler2D t2D;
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
}`,c8=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l8=`#ifdef ENVMAP_TYPE_CUBE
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
}`,u8=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f8=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h8=`#include <common>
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
}`,d8=`#if DEPTH_PACKING == 3200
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
}`,p8=`#define DISTANCE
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
}`,m8=`#define DISTANCE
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
}`,g8=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x8=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y8=`uniform float scale;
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
}`,v8=`uniform vec3 diffuse;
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
}`,_8=`#include <common>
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
}`,b8=`uniform vec3 diffuse;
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
}`,M8=`#define LAMBERT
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
}`,w8=`#define LAMBERT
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
}`,S8=`#define MATCAP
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
}`,T8=`#define MATCAP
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
}`,A8=`#define NORMAL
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
}`,E8=`#define NORMAL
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
}`,C8=`#define PHONG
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
}`,R8=`#define PHONG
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
}`,I8=`#define STANDARD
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
}`,P8=`#define STANDARD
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
}`,D8=`#define TOON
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
}`,k8=`#define TOON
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
}`,L8=`uniform float size;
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
}`,F8=`uniform vec3 diffuse;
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
}`,U8=`#include <common>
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
}`,N8=`uniform vec3 color;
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
}`,B8=`uniform float rotation;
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
}`,O8=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:a5,alphahash_pars_fragment:c5,alphamap_fragment:l5,alphamap_pars_fragment:u5,alphatest_fragment:f5,alphatest_pars_fragment:h5,aomap_fragment:d5,aomap_pars_fragment:p5,batching_pars_vertex:m5,batching_vertex:g5,begin_vertex:x5,beginnormal_vertex:y5,bsdfs:v5,iridescence_fragment:_5,bumpmap_pars_fragment:b5,clipping_planes_fragment:M5,clipping_planes_pars_fragment:w5,clipping_planes_pars_vertex:S5,clipping_planes_vertex:T5,color_fragment:A5,color_pars_fragment:E5,color_pars_vertex:C5,color_vertex:R5,common:I5,cube_uv_reflection_fragment:P5,defaultnormal_vertex:D5,displacementmap_pars_vertex:k5,displacementmap_vertex:L5,emissivemap_fragment:F5,emissivemap_pars_fragment:U5,colorspace_fragment:N5,colorspace_pars_fragment:B5,envmap_fragment:O5,envmap_common_pars_fragment:z5,envmap_pars_fragment:H5,envmap_pars_vertex:V5,envmap_physical_pars_fragment:Q5,envmap_vertex:G5,fog_vertex:W5,fog_pars_vertex:$5,fog_fragment:X5,fog_pars_fragment:q5,gradientmap_pars_fragment:Y5,lightmap_pars_fragment:Z5,lights_lambert_fragment:j5,lights_lambert_pars_fragment:K5,lights_pars_begin:J5,lights_toon_fragment:t6,lights_toon_pars_fragment:e6,lights_phong_fragment:n6,lights_phong_pars_fragment:i6,lights_physical_fragment:r6,lights_physical_pars_fragment:o6,lights_fragment_begin:s6,lights_fragment_maps:a6,lights_fragment_end:c6,logdepthbuf_fragment:l6,logdepthbuf_pars_fragment:u6,logdepthbuf_pars_vertex:f6,logdepthbuf_vertex:h6,map_fragment:d6,map_pars_fragment:p6,map_particle_fragment:m6,map_particle_pars_fragment:g6,metalnessmap_fragment:x6,metalnessmap_pars_fragment:y6,morphinstance_vertex:v6,morphcolor_vertex:_6,morphnormal_vertex:b6,morphtarget_pars_vertex:M6,morphtarget_vertex:w6,normal_fragment_begin:S6,normal_fragment_maps:T6,normal_pars_fragment:A6,normal_pars_vertex:E6,normal_vertex:C6,normalmap_pars_fragment:R6,clearcoat_normal_fragment_begin:I6,clearcoat_normal_fragment_maps:P6,clearcoat_pars_fragment:D6,iridescence_pars_fragment:k6,opaque_fragment:L6,packing:F6,premultiplied_alpha_fragment:U6,project_vertex:N6,dithering_fragment:B6,dithering_pars_fragment:O6,roughnessmap_fragment:z6,roughnessmap_pars_fragment:H6,shadowmap_pars_fragment:V6,shadowmap_pars_vertex:G6,shadowmap_vertex:W6,shadowmask_pars_fragment:$6,skinbase_vertex:X6,skinning_pars_vertex:q6,skinning_vertex:Y6,skinnormal_vertex:Z6,specularmap_fragment:j6,specularmap_pars_fragment:K6,tonemapping_fragment:J6,tonemapping_pars_fragment:Q6,transmission_fragment:t8,transmission_pars_fragment:e8,uv_pars_fragment:n8,uv_pars_vertex:i8,uv_vertex:r8,worldpos_vertex:o8,background_vert:s8,background_frag:a8,backgroundCube_vert:c8,backgroundCube_frag:l8,cube_vert:u8,cube_frag:f8,depth_vert:h8,depth_frag:d8,distanceRGBA_vert:p8,distanceRGBA_frag:m8,equirect_vert:g8,equirect_frag:x8,linedashed_vert:y8,linedashed_frag:v8,meshbasic_vert:_8,meshbasic_frag:b8,meshlambert_vert:M8,meshlambert_frag:w8,meshmatcap_vert:S8,meshmatcap_frag:T8,meshnormal_vert:A8,meshnormal_frag:E8,meshphong_vert:C8,meshphong_frag:R8,meshphysical_vert:I8,meshphysical_frag:P8,meshtoon_vert:D8,meshtoon_frag:k8,points_vert:L8,points_frag:F8,shadow_vert:U8,shadow_frag:N8,sprite_vert:B8,sprite_frag:O8},wt={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},Gp={basic:{uniforms:nn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:nn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new De(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:nn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:nn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:nn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new De(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:nn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:nn([wt.points,wt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:nn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:nn([wt.common,wt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:nn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:nn([wt.sprite,wt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:nn([wt.common,wt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:nn([wt.lights,wt.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Gp.physical={uniforms:nn([Gp.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Sr=(1+Math.sqrt(5))/2,Ao=1/Sr,gT=[new L(-Sr,Ao,0),new L(Sr,Ao,0),new L(-Ao,0,Sr),new L(Ao,0,Sr),new L(0,Sr,-Ao),new L(0,Sr,Ao),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];var xT=new Float32Array(16),yT=new Float32Array(9),vT=new Float32Array(4);var _T={[Ku]:Ju,[Qu]:nf,[tf]:rf,[Fs]:ef,[Ju]:Ku,[nf]:Qu,[rf]:tf,[ef]:Fs};var Wp={J:[10.18,"0,5.93 2.28,5.93 2.28,6.43 C2.28,7.74 2.66,8.02 4,8.02 6.1,8.02 C7.54,8.02 7.91,7.66 7.91,6.14 7.91,0 10.18,0 10.18,6.67 C10.18,9.16 9.12,10 6.47,10 3.82,10 C1.18,10 0,9.4 0,6.93"],A:[12.3,"0,10 4.62,0 7.76,0 12.3,10 9.83,10 8.85,7.81 3.42,7.81 2.44,10","4.29,5.9 8,5.9 6.19,1.91 6.1,1.91"],B:[11.38,"0,0 8.29,0 C10.39,0 10.99,.78 10.99,2.06 10.99,3.15 Q10.99,4.52 9.68,4.84 C10.84,5.02 11.38,5.58 11.38,6.99 11.38,7.67 C11.38,9.22 10.62,10 8.66,10 0,10","2.23,1.84 7.73,1.84 Q8.79,1.84 8.79,2.73 8.79,3.15 Q8.79,4.05 7.73,4.05 2.23,4.05","2.23,5.8 7.98,5.8 Q9.1,5.8 9.1,6.72 9.1,7.19 Q9.1,8.13 8.05,8.13 2.23,8.13"],C:[11.56,"11.52,3.41 9.2,3.41 C9.2,2.23 8.81,1.94 7.17,1.94 4.32,1.94 C2.68,1.94 2.31,2.41 2.31,4.18 2.31,5.92 C2.31,7.57 2.61,8.08 4.38,8.08 7.29,8.08 C8.99,8.08 9.23,7.75 9.23,6.5 11.56,6.5 C11.56,9.34 10.82,10 7.54,10 3.91,10 C.95,10 0,9.19 0,6.23 0,3.82 C0,.91 1.04,0 3.93,0 7.49,0 C10.41,0 11.52,.46 11.52,3.41"],D:[11.38,"0,0 7.49,0 C10.31,0 11.38,.95 11.38,3.72 11.38,6.31 C11.38,9.1 10.3,10 7.49,10 0,10","2.29,1.96 7,1.96 C8.69,1.96 9.04,2.46 9.04,4.18 9.04,5.86 C9.04,7.65 8.69,8.05 7.03,8.05 2.29,8.05"],E:[10,"0,0 10,0 10,1.94 2.28,1.94 2.28,4.11 9.6,4.11 9.6,5.98 2.28,5.98 2.28,8.04 10,8.04 10,10 0,10"],F:[10,"0,10 0,0 10,0 10,1.99 2.35,1.99 2.35,4.22 9.53,4.22 9.53,6.22 2.35,6.22 2.35,10"],G:[11.96,"11.78,3.09 9.41,3.09 C9.39,2.01 8.98,1.92 7.18,1.92 4.27,1.92 C2.74,1.92 2.32,2.38 2.32,4.09 2.32,5.97 C2.32,7.59 2.69,8.08 4.28,8.08 7.26,8.08 C9.34,8.08 9.66,7.79 9.66,6.75 9.66,6.06 5.45,6.06 5.45,4.35 11.96,4.35 11.96,6.82 C11.96,9.37 11.04,10 7.77,10 3.87,10 C.96,10 0,9.12 0,6.26 0,3.7 C0,.98 .96,0 3.85,0 7.76,0 C10.74,0 11.78,.57 11.78,3.09"],M:[14.8,"0,0 3.77,0 7.4,7.4 11.07,0 14.8,0 14.8,10 12.65,10 12.65,2.17 8.55,10 6.27,10 2.16,2.17 2.16,10 0,10"],N:[11.9,"0,0 3.35,0 9.68,7.94 9.68,0 11.9,0 11.9,10 8.53,10 2.21,2.06 2.21,10 0,10"],O:[11.92,"3.98,0 7.91,0 C10.84,0 11.92,1 11.92,3.88 11.92,6.14 C11.92,9.02 10.84,10 7.91,10 3.98,10 C1.01,10 0,9.02 0,6.14 0,3.88 C0,1 1.01,0 3.98,0","4.48,1.94 7.42,1.94 C9.17,1.94 9.61,2.33 9.61,4.15 9.61,5.9 C9.61,7.58 9.17,8.06 7.42,8.06 4.48,8.06 C2.81,8.06 2.31,7.58 2.31,5.9 2.31,4.15 C2.31,2.33 2.81,1.94 4.48,1.94"],P:[11,"0,0 7.92,0 C10.22,0 11,.76 11,2.92 11,4.05 C11,6.16 10.21,6.97 7.91,6.97 2.28,6.97 2.28,10 0,10","2.28,1.95 7.38,1.95 Q8.71,1.95 8.71,3.14 8.71,3.89 Q8.71,5.03 7.38,5.03 2.28,5.03"],R:[11,"0,0 7.99,0 C10.26,0 11,.77 11,2.68 11,3.88 Q11,5.83 9.42,6.06 C10.52,6.23 10.88,6.95 10.88,8.06 10.88,10 8.59,10 8.59,8.42 Q8.59,7.03 7.17,7.03 2.29,7.03 2.29,10 0,10","2.29,1.99 7.43,1.99 Q8.74,1.99 8.74,3.09 8.74,3.98 Q8.74,5.12 7.43,5.12 2.29,5.12"],S:[11.44,"11.17,2.73 8.86,2.73 C8.81,2.07 8.58,1.86 7.06,1.86 4.18,1.86 C2.74,1.86 2.43,2.09 2.43,2.97 C2.43,3.92 2.79,4.03 4.16,4.06 7.75,4.1 C10.76,4.15 11.44,4.8 11.44,6.99 C11.44,9.28 10.57,10 7.67,10 3.84,10 C.89,10 0,9.35 0,7.13 2.32,7.13 C2.36,7.85 2.66,8.13 4.16,8.13 7.39,8.13 C8.75,8.13 9.07,7.91 9.07,7 C9.07,6.15 8.77,5.97 7.26,5.94 3.43,5.88 C.98,5.84 .09,5.07 .09,3 C.09,.73 .99,0 3.85,0 7.4,0 C10.17,0 11.17,.63 11.17,2.73"],U:[11.55,"0,0 2.28,0 2.28,6.13 C2.28,7.67 2.62,8.04 4.34,8.04 7.19,8.04 C8.93,8.04 9.25,7.67 9.25,6.13 9.25,0 11.55,0 11.55,6.69 C11.55,9.21 10.39,10 7.73,10 3.81,10 C1.15,10 0,9.21 0,6.69"],1:[5.73,"0,2.98 3.54,0 5.73,0 5.73,10 3.44,10 3.44,2.49 .94,4.54"],2:[11.13,"0,3.31 C0,.76 1.14,0 3.72,0 7.55,0 C10.15,0 11.13,.86 11.13,3.11 11.13,3.53 C11.13,5.47 10.21,6.02 8.07,6.17 3.91,6.49 C2.83,6.58 2.37,6.78 2.37,7.58 2.37,8.01 11,8.01 11,10 0,10 0,7.56 C0,5.43 .95,4.81 3.12,4.64 7.19,4.31 C8.46,4.21 8.82,4.03 8.82,3.17 8.82,3.02 C8.82,2.2 8.42,1.92 7.11,1.92 4.18,1.92 C2.74,1.92 2.32,2.23 2.32,3.31"],7:[10.67,"0,0 10.67,0 10.67,1.93 4.37,10 1.48,10 7.79,1.98 0,1.98"],8:[11.08,"3.38,0 7.7,0 C10.08,0 10.87,.84 10.87,2.58 10.87,3.03 Q10.87,4.48 9.47,4.79 C10.57,5.07 11.08,5.57 11.08,7.01 11.08,7.44 C11.08,9.18 10.1,10 7.69,10 3.39,10 C.97,10 0,9.18 0,7.44 0,7.01 C0,5.57 .5,5.07 1.62,4.79 Q.21,4.48 .21,3.03 .21,2.58 C.21,.84 1,0 3.38,0","3.99,1.84 7.09,1.84 C8.2,1.84 8.63,2.08 8.63,2.9 8.63,3.02 C8.63,3.84 8.2,4.05 7.09,4.05 3.99,4.05 C2.88,4.05 2.45,3.84 2.45,3.02 2.45,2.9 C2.45,2.08 2.88,1.84 3.99,1.84","3.89,5.8 7.19,5.8 C8.45,5.8 8.83,6.03 8.83,6.9 8.83,7.03 C8.83,7.88 8.45,8.13 7.19,8.13 3.89,8.13 C2.63,8.13 2.25,7.88 2.25,7.03 2.25,6.9 C2.25,6.03 2.63,5.8 3.89,5.8"],0:[11.56,"3.78,0 7.78,0 C10.47,0 11.56,1.08 11.56,3.76 11.56,6.25 C11.56,8.92 10.47,10 7.78,10 3.78,10 C1.09,10 0,8.92 0,6.25 0,3.76 C0,1.08 1.09,0 3.78,0","4.24,1.97 7.31,1.97 C8.85,1.97 9.25,2.44 9.25,4.06 9.25,5.96 C9.25,7.56 8.85,8.03 7.31,8.03 4.24,8.03 C2.72,8.03 2.31,7.56 2.31,5.96 2.31,4.06 C2.31,2.44 2.72,1.97 4.24,1.97"],H:[11,"0,0 2.53,0 2.53,3.83 8.47,3.83 8.47,0 11,0 11,10 8.47,10 8.47,6.14 2.53,6.14 2.53,10 0,10"],I:[2.9,"0,0 2.9,0 2.9,10 0,10"],K:[11.9,"0,0 2.56,0 2.56,3.77 4.11,3.77 8.12,0 11.66,0 6.28,4.77 11.83,10 8.2,10 4.13,6 2.56,6 2.56,10 0,10"],L:[9.6,"0,0 2.51,0 2.51,7.72 9.6,7.72 9.6,10 0,10"],T:[11,"0,0 11,0 11,2.34 6.77,2.34 6.77,10 4.23,10 4.23,2.34 0,2.34"],W:[15.8,"0,0 2.78,0 4.78,7.51 6.6,0 9.22,0 11.06,7.51 13.03,0 15.8,0 12.71,10 9.24,10 7.9,4.15 6.55,10 3.09,10"],X:[11.9,"0,0 3.48,0 5.96,3.2 8.42,0 11.83,0 7.67,4.86 11.9,10 8.44,10 5.96,6.64 3.41,10 0,10 4.24,4.86"],Y:[11.9,"0,0 3.29,0 5.95,3.88 8.6,0 11.9,0 7.23,6.01 7.23,10 4.67,10 4.67,6.01"],Z:[10.7,"0,0 10.65,0 10.65,1.95 3.94,7.8 10.7,7.8 10.7,10 0,10 0,7.94 6.61,2.19 0,2.19"],4:[11.4,"0,5.62 6.89,0 9.95,0 9.95,5.43 11.4,5.43 11.4,7.56 9.95,7.56 9.95,10 7.5,10 7.5,7.56 0,7.56","3.34,5.43 7.5,2.29 7.5,5.43"],"-":[5.7,"0,4.24 5.7,4.24 5.7,6.05 0,6.05"],".":[2.6,"0,7.55 2.6,7.55 2.6,10 0,10"]," ":[4.93]};function z8(n){let t=[],e=n.split(" "),i=r=>r.split(",").map(Number);for(let r=0;r<e.length;r++){let o=e[r],s=o[0];if(s!=="Q"&&s!=="C"){t.push(i(o));continue}let a=t.at(-1),c=i(o.slice(1)),l=i(e[++r]),u=s==="C"?i(e[++r]):null,f=u?6:4;for(let h=1;h<=f;h++){let d=h/f,p=1-d;t.push([0,1].map(m=>u?p*p*p*a[m]+3*p*p*d*c[m]+3*p*d*d*l[m]+d*d*d*u[m]:p*p*a[m]+2*p*d*c[m]+d*d*l[m]))}}return t.at(-1).every((r,o)=>r===t[0][o])&&t.pop(),t}function Eo(n,t=[]){let e=a=>a.map(c=>new dt(...c)),i=e(n),r=t.map(e),o=Sn.triangulateShape(i,r),s=[...i,...r.flat()];return o.map(a=>a.map(c=>s[c].toArray()))}var ff=new Map;function $p(n){if(ff.has(n))return ff.get(n);if(!Wp[n])throw new Error("No outline for "+n);let[t,...e]=Wp[n],[i,...r]=e.map(z8),o={width:t,outer:i,holes:r,tri:i?Eo(i,r):[]};return ff.set(n,o),o}function Zc(n,t,e,i,r,o=.18,s=1.6){let a=Array.from(n,$p),c=r/10,l=r*o,u=(i-l)/(a.reduce((d,p)=>d+p.width,0)+s*(a.length-1)),f=[],h=t-i/2;for(let d of a){let p=m=>m.map(([x,g])=>[h+x*u+l*(1-g*.1),e+(5-g)*c]);d.outer&&f.push({edge:p(d.outer),holes:d.holes.map(p),tri:d.tri.map(p)}),h+=u*(d.width+s)}return f}var Xp=(...n)=>Zc(...n).flatMap(t=>t.tri);function qp(n,t,e,i,r,o,s){let a=r*o,c=(i-a)/s.at(-1)[1],l=t-i/2;if(s.length!==n.length)throw Error("Invalid fitted legend");let u=Array.from(n).flatMap((d,p)=>{let m=$p(d),[x,g]=s[p];return m.tri.map(_=>_.map(([v,y])=>[l+(x+(g-x)*v/m.width)*c+a*(1-y*.1),e+(5-y)*r*.1]))}),f=1/0,h=-1/0;for(let d of u)for(let[p]of d)f=Math.min(f,p),h=Math.max(h,p);return u.map(d=>d.map(([p,m])=>[l+(p-f)*i/(h-f),m]))}var Kc={ア:"双眼与黑色眼框",イ:"前摄影机红片",ウ:"后摄影机红片"},Jc={A:"白色 E.F.S.F.",B:"深色 E.F.S.F.",C:"白色锚徽",D:"弹仓 X4",E:"锚徽与 SUPER NAPALM X4",F:"BEAM RIFLE 与框线",G:"HYPER BAZOOKA 与下标",H:"锚徽 · WHITE BASE 102",I:"RX-78-2 GUNDAM",K:"右胸折角 · DANGER",L:"左胸折角 · DANGER",M:"垂尾左锚 · E.F.S.F. / WB",N:"垂尾右锚 · E.F.S.F. / WB",O:"左胸白色短标 · A.RAY"},Qc={あ:"右侧上指箭头 · CAUTION",い:"左侧上指箭头 · CAUTION",う:"黄色菱标 · DANGER",え:"灰色双行",お:"红色双行",か:"白色双行",き:"上指框标",く:"下指框标",け:"左侧成对边标",こ:"救援箭头 · PULL HANDLE",さ:"右侧成对边标",し:"灰色 CAUTION 三行",す:"白色 CAUTION 三行",せ:"CAUTION · 圆点在右",そ:"CAUTION · 圆点在左",た:"NO STEP",ち:"WINDOW 与上下箭头",つ:"白色横标",て:"深色上下箭头 · CAUTION",と:"白色上下箭头 · CAUTION",な:"黄色接地符号",に:"红色方框",ぬ:"黄色 E 形标",ね:"后腰双环 · CAUTION",の:"背包铭牌",は:"肩轴后方内向箭头",ひ:"红箭头朝左上",ふ:"红箭头朝右上"},Co=["成型色","箔贴","标记贴","干转印","作例加贴"],df={J:"E.F.S.F. · RX-78-2 · WHITE BASE"},yi=n=>Kc[n]||Jc[n]||Qc[n]||df[n],pf=n=>Kc[n]?1:Qc[n]?2:Jc[n]?3:0,Zp=ro(1)(ws),Yp=50/Zp.at(-1)[0],hf=n=>n.map(([t,e])=>[t*Yp,(e+.365)*Xe*Yp]);function jc(n){if(n==="ア")return hf(Zp.concat(ro(1)(ws.map(([i])=>[i,Ms(i)])).reverse()));let t=oo(n==="イ"),e=50/t[1][0];return t.map(([i,r])=>[i*e,r*Xe*e])}function tl(n){let t=[],e="snowInk",r="greyInk",o="paint",s="goldInk",a="ACDEFJKLMNO".includes(n)?e:"ink",c=(M,T=a)=>{for(let A of M)t.push({t:A,color:T})},l=(M,T,A)=>c(Eo(M,A),T),u=(M,T,A,E)=>[[M-A/2,T-E/2],[M+A/2,T-E/2],[M+A/2,T+E/2],[M-A/2,T+E/2]],f=(M,T,A,E,C)=>{let[R,D,k,U]=u(M,T,A,E);c([[R,D,k],[R,k,U]],C)},h=(M,T,A,E,C,R=a,D=.18,k=1.5)=>c(Xp(M,T,A,E,C,D,k),R),d=(M,T,A,E,C,R,D,k)=>c(qp(M,T,A,E,C,D,k),R),p=(M,T,A,E,C,R)=>l(u(M,T,A,E),R,[u(M,T,A-2*C,E-2*C)]);function m(M){let T=(A,E)=>[M*(38.8+Math.cos(E)*A),.08+Math.sin(E)*A];for(let A of[0,Math.PI]){let E=Array.from({length:20},(C,R)=>.846+A+R*(Math.PI-.28)/19);l([...E.map(C=>T(11.2,C)),...E.reverse().map(C=>T(7.03,C))])}l(Array.from({length:24},(A,E)=>T(3.34,Math.PI*E/12)))}let x=(M,T,A,E,C=1)=>l([[0,51],[5.36,9],[44,4],[5.65,.1],[2.08,-42],[42,-30],[0,-50],[-42,-30],[-2.08,-42],[-5.65,.1],[-44,4],[-5.36,9]].map(([R,D])=>[M+R*A*C/100,T+D*A/100]),E);function g(M,T,A,E,C,R){_(Oe[M],0,R,T,A,E,C,100,sp[M])}function _(M,T,A,E,C,R,D,k,U){for(let[G,Z]of U){let ht=M[T++],tt=ht[0].length,at=E+R*(G/k-.5),et=R*(Z-G)/(k*tt),nt=M===Oe.elbow,Q=M===Oe.I,St=M===Oe.G||M===Oe.KL,bt=St?.486:nt?.386:Q?T<=2?.429:.406:.449,Ft=(Xt,Ht)=>{let Pt=(rt,O=0)=>[at+rt*et,C+Ht*D*(bt-O)],Vt=rt=>Math.max(0,3-Number(Xt[rt]))*.039,ne=Math.min(.29,D*.064/et),zt=[Pt(0,Vt(0))];Vt(0)&&zt.push(Pt(ne));for(let rt=1;rt<tt-1;rt++){let O=+Xt[rt];if(O>=6||Xt[rt-1]<O||Xt[rt+1]<=O)continue;let W=rt;for(;W>1&&+Xt[W-1]===O;)W--;let K=+Xt[rt+1]-O,ot=+Xt[W-1]-O;if(ot<=0)continue;let J=(ot+K)/2,Et=Math.min(bt*.865,(St?.68:1)*(.102+.032*(5-O)+.024*J)),gt=.5*(rt-W)+Math.min(.705,D*((nt?.119:.095)+.012*J+.005*(5-O))/et),H=(rt+W+1)*.5,X=Math.min(.894,.51+.081*K),_t=Math.min(.894,.51+.081*ot);zt.push(Pt(H-gt),Pt(H-gt*_t,Et),Pt(H+gt*X,Et),Pt(H+gt))}return Vt(tt-1)&&zt.push(Pt(tt-ne)),zt.push(Pt(tt,Vt(tt-1))),zt};l(Ft(ht[1],-1).concat(Ft(ht[0],1).reverse()),A)}}function v(M,T,A,E,C){l([[-.5,.168],[0,.5],[.5,.168],[.345,.05],[.128,.203],[.128,-.203],[.345,-.05],[.5,-.168],[0,-.5],[-.5,-.168],[-.345,-.05],[-.128,-.203],[-.128,.203],[-.345,.05]].map(([R,D])=>[M+A*R,T+E*D]),C)}let y=[[0,90],[101,126],[143,232],[237,262],[276,381],[400,425],[441,530],[534,559]],b=[[0,9.97],[12.63,32.56],[35.77,55.41]],S=[[0,9.56],[10.87,22.04],[21.95,26.55],[25.39,35.27],[37.06,46.79],[48.39,53.12],[54.17,63.12]];switch(n){case"ア":{l(jc(n),"black");for(let M of[-1,1]){let T=ro(M);l(hf(T(Ss)),"eye"),l(hf(T(tc)),"foilEdge")}break}case"イ":case"ウ":l(jc(n),"lens");break;case"A":case"B":d("E.F.S.F.",0,0,100,16.32,a,.174,y);break;case"C":x(0,0,111);break;case"D":d("X4",32.42,0,35.16,13.05,e,.226,[[0,20.4],[22.94,41.04]]),g("podTitle",-21.37,5.76,9.94,2.45,e),g("podLong",-21.37,-1.45,57.26,2.92,e),g("podShort",-21.37,-5.33,48.69,2.87,e);break;case"E":x(-41.51,0,22.9,e,.842),h("SUPER",-1.68,6.57,39.39,6.72,e,.178,1.18),f(38.52,7.19,21.19,1.27),f(38.52,3.96,10.52,1.3),h("NAPALM",4.49,-5.75,51.9,6.88,e,.178,1.15),d("X4",40.95,-5.75,18.1,6.93,e,.218,[[0,20.4],[22.94,41.04]]);break;case"F":d("BEAMRIFLE",-15.665,0,68.67,6.414,e,.172,[[0,19.31],[21.044,39.08],[40.42,62.897],[64.24,92.925],[109.08,129.48],[131.86,137.142],[140.635,159.864],[161.1,177.47],[179.47,199.273]]);{let M=T=>T.map(([A,E])=>[A+.153*E+.061,E]);l(M(u(37.07,-.363,25.039,5.36)),e,[M(u(41.09,-.363,15.715,4.17))]);for(let[T,A,E,C]of[[41.03,.516,13.443,1.014],[37.443,-1.232,6.273,.897],[44.46,-1.232,6.245,.897]])l(M(u(T,A,E,C)),e)}break;case"G":{d("HYPERBAZOOKA",0,4.68,100,6.28,"ink",.214,[[0,17.84],[19.49,37.91],[40.07,58.15],[60.1,76.77],[78.48,96.7],[111.61,130.14],[130.98,152.11],[152.94,170.56],[172.32,192.29],[193.45,213.66],[215.89,234.17],[235.09,256.41]]),_(Oe.G,0,"ink",2.23,-.82,20.21,1.06,51.45,[[0,35.77],[37.62,51.45]]),_(Oe.G,2,"ink",1.99,-2.58,36.19,1.075,93.16,[[0,15.69],[17.5,82.05],[83.97,93.16]]);let M=T=>T.map(([A,E])=>[A+.19*(E+5.73),E]);l(M(u(.26,-5.73,68.14,3.8)),"ink",[M(u(3.81,-5.73,59.36,2.46))]),_(Oe.G,5,"ink",3.81,-5.73,56.78,.917,146.75,[[0,35.84],[37.92,50.96],[52.83,68.9],[70.5,134.59],[136.21,146.75]]);break}case"H":x(-36.11,.3,33.9,"ink",.932),h("WHITE BASE",17.6,10.92,61.7,5.37,"ink",.146,1.43),d("102",17.49,-7.07,64.38,19.45,"ink",.151,b);break;case"I":d("RX-78-2",0,14.69,86.62,12.19,"ink",.169,S),h("GUNDAM",0,.81,99.76,12.22,"ink",.169,1.27),_(Oe.I,0,"ink",0,-14.86,69,1.77,209,[[47.5,129.6],[131.4,163.2]]),_(Oe.I,2,"ink",0,-18.33,69,1.765,209,[[0,36],[39,81.5],[84.6,185.3],[188.4,209]]);break;case"J":d("E.F.S.F.",-1.34,19.43,70.47,11.04,e,.174,y),d("RX-78-2",-28.26,3.53,23.06,3.19,e,.169,S),h("GUNDAM",-28.26,-1.41,26.68,3.21,e,.169,1.27),d("102",18.67,.62,49.05,14.73,e,.151,b),p(0,-19.37,100,10.44,.697,e),h("WHITE BASE",-.09,-19.38,76.32,6.26,e,.152,1.49);break;case"K":case"L":{let M=n==="K"?-1:1;l([[-50,32.8],[21.87,9.76],[-19.38,-26.26],[-22.78,-20.2],[7.04,6.7],[-46.46,25.45]].map(([A,E])=>[M*A,E]));let T=M*21.88;h("DANGER",T,-13.99,35.09,5.73,e,.064,1.14),_(Oe.KL,0,e,T,-20.48,56.24,3.03,78.12,[[7.5,25.4],[28.35,40.58],[43.17,56.58],[59.27,73.45]]),_(Oe.KL,4,e,T,-25.4,56.24,3.15,78.12,[[0,13.08],[16.11,37.57],[39.99,64.51],[67.05,78.12]]),_(Oe.KL,8,e,T,-30.34,56.24,3.07,78.12,[[5.83,32.47],[35.81,43.8],[46.04,53.77],[56.89,71.22]]);break}case"M":case"N":{let M=n==="M"?-1:1;x(25.26*M,22.64,54.1,e,.918),d("E.F.S.F.",-24.18*M,-1.15,48.04,8.63,e,.171,y),d("WB",0,-29.53,100,31.45,e,.182,[[0,28.72],[33.83,50.98]]);break}case"O":{let M=C=>C.map(([R,D])=>[R+.195*(D+4.96),D]),T=[[0,3.77],[.94,4.42],[2.48,4.8],[9.04,4.8],[10.65,4.35],[11.52,3.31],[11.84,1.78],[11.84,-1.74],[11.38,-3.42],[10.35,-4.4],[8.86,-4.8],[2.67,-4.8],[1.28,-4.43],[.08,-3.36],[-.34,-1.79],[-.34,1.88]],A=[[2.89,1.14],[3.29,1.82],[4.1,2.01],[7.6,2.01],[8.45,1.75],[8.75,.99],[8.75,-1.04],[8.41,-1.77],[7.72,-1.99],[4.09,-1.99],[3.16,-1.69],[2.89,-.87]],E=(C,R)=>M(R.map(([D,k])=>[D+C,k-.16]));l(E(-50.2,T),e,[E(-50.2,A)]),l(E(-36.35,[[0,4.8],...T.slice(2,11),[3.12,-4.8],[3.12,-8.64],[0,-8.64]]),e,[E(-36.35,A)]),d("A.RAY",17.98,1.35,64.04,12.82,e,.194,[[0,10.47],[11.54,13.87],[15.42,25.67],[26.92,37.52],[36.1,46.36]]);break}case"あ":case"い":{let M=n==="あ"?1:-1;l([[30.6,-2.9],[45.42,-2.9],[41.4,14.96],[36.86,14.96],[40.44,29.06],[48.49,14.96],[45.04,14.96],[50,-6.95],[30.6,-6.95]].map(([T,A])=>[M*T,A])),h("CAUTION",-10.45*M,8.68,79.1,11.29,"ink",0,1.23),_(Oe.elbow,0,"ink",-17.45*M,-11.97,65.1,5.34,34.44,[[0,18.42],[20.49,34.44]]),_(Oe.elbow,2,"ink",-9.45*M,-23.48,81.1,5.13,1,[[0,1]]);break}case"う":{let M=[[-50,2.5],[-49.3,7.52],[-46,11.24],[-41.6,12.14],[43.9,12.14],[48.26,10.66],[50,7.8],[50,-5.8],[48.54,-9.3],[44,-11.07],[-41.7,-11.07],[-47,-9.6],[-49.34,-5.9]],T=[[-44.63,1.17],[-39.57,7.33],[-34.45,1.17],[-39.57,-4.99]],A=Zc("DANGER",7.81,.87,76.78,12.4,0,1.47);l(M,s,[T,...A.map(E=>E.edge)]),l(T,"ink");for(let E of A){for(let C of E.holes)l(C,s);c(E.tri,"ink")}g("warning",0,-21.83,82.78,7.9,s);break}case"え":case"お":case"か":{let M={え:r,お:o,か:e}[n];_(Oe.dual,0,M,.17,6.74,100,6.42,100,[[7.135,71.18],[75.54,92.865]]),_(Oe.dual,2,M,0,-6.43,100,6.61,100,[[0,21.83],[26.12,84.46],[88.57,100]]);break}case"き":case"く":{let M=n==="き"?1:-1;l([[-13.45,M*13.48],[0,M*27.22],[13.45,M*13.48]]);let T=[[-50,6.33],[-47.8,9.44],[47.82,9.44],[50,6.33],[50,-3.98],[37.42,-3.98],[33.74,4.52],[-33.34,4.52],[-37.4,-3.98],[-50,-3.98]];for(let A of[1,-1])l(T.map(([E,C])=>[E,M*(-8.44+A*(C+8.44))]));g("bracket",-.48,-8.37*M,66.91,6.87,"ink");break}case"け":case"さ":{let M=n==="け"?-1:1;l([[50,-10.55],[44.9,10.77],[37.8,10.77],[42.87,-10.55]].map(([T,A])=>[T*M,A]),e),l([[36.7,-2.66],[29.65,1.49],[29.65,-6.73]].map(([T,A])=>[T*M,A]),e),g("edgeTop",-7.37*M,.85,66.66,5.96,e),g("edgeBase",-17.62*M,-7.66,64.76,6.09,e);break}case"こ":{h("PULL HANDLE",-28.65,15.74,42.37,5.19,e,0,1.53),h("TO JETTISON",-28.65,7.64,38.07,5.09,e,0,1.59),h("CANOPIES",-28.65,-.46,30.53,5.13,e,0,1.41);let M=u(-28.65,-12.58,20.21,9.68);l(u(-28.65,-12.58,23.94,13.28),"ink",[M]),l(M,e);let T=25.29*Math.PI/180,A=Math.cos(T),E=Math.sin(T),C=([k,U])=>[23.53+k*A-U*E,.45+k*E+U*A];l([[-28.65,0],[-15.44,7.57],[-15.44,-7.57]].map(C),s);let R=[[-15.44,3.94],[27.39,3.94],[27.39,-3.94],[-15.44,-3.94]],D=Zc("RESCUE",7.03,.03,32.33,5.71,0,1.12);c(Eo(R,D.map(k=>k.edge)).map(k=>k.map(C)),s);for(let k of D){for(let U of k.holes)l(U.map(C),s);c(k.tri.map(U=>U.map(C)),"ink")}break}case"し":case"す":case"た":{let M=n==="し"?r:e;n==="た"?h("NO STEP",0,10,59,8.8,e,0,1.95):h("CAUTION",0,8.21,n==="し"?56.5:55.1,7.99,M,0,1.34),n==="た"?(g("stepLong",0,-2.19,100,4.84,M),g("stepShort",0,-10.93,72.3,4.68,M)):(g("cautionUpper",0,-1.97,100,5.38,M),g("cautionLower",0,-10.53,71.98,5.16,M));break}case"せ":case"そ":{let M=n==="せ"?1:-1;h("CAUTION",-15.38*M,7.54,50.1,7.33,"ink",0,1.04),m(M),g("ringLong",-13.39*M,-1.24,73.22,4.43,"ink"),g("ringShort",-15.42*M,-8.44,61.78,4.67,"ink");break}case"ち":v(-39.31,.02,21.38,29.11,"ink"),h("WINDOW",4.42,.53,53.76,7.55,"ink",0,1.32),g("window",23.56,-12.52,52.88,5.53,"ink");break;case"つ":g("whiteLong",0,4.48,100,5.57,e),g("whiteShort",0,-4.71,79.18,5.4,e);break;case"て":case"と":{let M=n==="て"?"ink":e;v(0,13.22,39.36,53.83,M),h("CAUTION",0,-32.68,100,15.53,M,0,1.16);break}case"な":l([[-5.17,46.54],[5.17,46.54],[5.17,22.4],[30.38,22.4],[30.38,14.11],[-30.38,14.11],[-30.38,22.4],[-5.17,22.4]],s),f(0,2.88,43.58,8.06,s),f(0,-10.56,28.27,7.87,s),g("groundLong",0,-27,95,9.15,e),g("groundShort",0,-40,30.34,9.18,e);break;case"に":l(u(0,15.66,81.83,40.2),o,[u(0,15.66,47.46,21.71)]),g("redLong",0,-17.83,100,11.06,o),g("redShort",0,-33.97,68.6,10.51,o);break;case"ぬ":l([[-27.27,46],[27.27,46],[27.27,38.21],[-3.81,38.21],[-3.81,20.63],[27.27,20.63],[27.27,12.37],[-3.81,12.37],[-3.81,-5.03],[14.08,-5.03],[14.08,-12.72],[-27.27,-12.72]],s),g("rearFirst",0,-23,68.3,7.77,e),g("rearMiddle",0,-33.9,96,8.46,e),g("rearLast",0,-44.6,61.45,7.38,e);break;case"ね":{let M=[[-36,3],[-36,24],[-21,38],[-5,38],[10,24],[10,1],[1,-7],[1,18],[-7,26],[-18,26],[-25,18],[-25,-6]];for(let T of[-1,1])l(M.map(([A,E])=>[A*T+T*1.7,T*E+17.4]),"ink");h("CAUTION",0,-36,80,11.12,"ink",0,1.3),g("links",0,-51.1,98,7.2,"ink");break}case"の":p(0,0,98,55.17,3.78,e);for(let M=0;M<4;M++)g("plate"+M,0,[15.49,5.08,-5.89,-16.28][M],76.12,5.89,e);break;case"は":for(let M of[-1,1])l([[26.15,26.67],[3.36,21.65],[3.36,.42],[26.15,-4.83],[26.15,.71],[9.06,4.48],[9.06,17.58],[26.15,21.46]].map(([T,A])=>[M*T,A]),e),l([[21.54,11.35],[32.18,19.83],[32.18,14.03],[43.48,14.03],[43.48,8.46],[32.18,8.46],[32.18,2.97]].map(([T,A])=>[M*T,A]),e);g("shoulderLong",0,-15.58,100,8.8,e),g("shoulderShort",0,-26.93,79.1,8.03,e);break;case"ひ":case"ふ":{let M=n==="ひ"?-1:1;l([[50,46.4],[-.65,46.4],[11.21,34.35],[-1.6,21.68],[25.2,-5.23],[38.46,7.47],[50,-4.65]].map(([T,A])=>[M*T,A]),o),g("hook0",-M*30.91,20.05,38.18,15.24,"ink"),g("hook1",-M*21.89,-4.26,33.07,12.83,"ink"),g("hook2",-M*21.62,-23.45,46.04,12.78,"ink"),g("hook3",-M*17.19,-42.26,57.61,12.34,"ink");break}default:throw Error("Not on the guide "+n)}return t}function Nn(n,t=Math.PI/3){let e=Math.cos(t),i=(1+1e-10)*100,r=[new L,new L,new L],o=new L,s=new L,a=new L,c=new L;function l(m){let x=~~(m.x*i),g=~~(m.y*i),_=~~(m.z*i);return`${x},${g},${_}`}let u=n.index?n.toNonIndexed():n,f=u.attributes.position,h={};for(let m=0,x=f.count/3;m<x;m++){let g=3*m,_=r[0].fromBufferAttribute(f,g+0),v=r[1].fromBufferAttribute(f,g+1),y=r[2].fromBufferAttribute(f,g+2);o.subVectors(y,v),s.subVectors(_,v);let b=new L().crossVectors(o,s).normalize();for(let S=0;S<3;S++){let M=r[S],T=l(M);T in h||(h[T]=[]),h[T].push(b)}}let d=new Float32Array(f.count*3),p=new Se(d,3,!1);for(let m=0,x=f.count/3;m<x;m++){let g=3*m,_=r[0].fromBufferAttribute(f,g+0),v=r[1].fromBufferAttribute(f,g+1),y=r[2].fromBufferAttribute(f,g+2);o.subVectors(y,v),s.subVectors(_,v),a.crossVectors(o,s).normalize();for(let b=0;b<3;b++){let S=r[b],M=l(S),T=h[M];c.set(0,0,0);for(let A=0,E=T.length;A<E;A++){let C=T[A];a.dot(C)>e&&c.add(C)}c.normalize(),p.setXYZ(g+b,c.x,c.y,c.z)}}return u.setAttribute("normal",p),u}var un=[],fe=[],Ot={},It={},ke="https://manual.bandai-hobby.net/pdf/557.pdf",el="https://manual.bandai-hobby.net/menus/detail/557",jp="https://www.bandaispirits.co.jp/products/search/detail.php?prd_id=4543112555205000&grp_id=5325",Ro=n=>String(n).toUpperCase().replace(/[\s·.－—\-_/]/g,"").replace(/^([A-K])0+(?=\d)/,"$1");function Je(n,t,e,i,r,o,s=""){let a={key:n,name:t,en:e,angle:i,dir:r,tags:o,side:s,parts:[],gear:o.includes("装备"),extra:o.includes("附件")};return un.push(a),It[n]=a,function(l,u,f,h){for(let d of h.split(/\s+/).filter(Boolean)){let[p,m]=d.split(":"),[x,g]=p.split("*"),_=x.startsWith("POM")?"":x,v=+(g||1);for(let y=1;y<=v;y++){let b=n+"-"+x.toLowerCase().replace(/[^0-9a-z]+/g,"-")+(v>1?"-"+y:""),S={key:b,group:n,code:_,raw:x,side:s,name:m+(v>1?" "+y:""),index:y,count:v,step:l,sub:u,print:f,page:Math.floor(f/2)+1,inside:/^(H[0-9]|I|J|PC|K)/.test(_),effect:x.startsWith("SB")||/^C[6789]/.test(x),ref:"557 · p."+f+" · "+l+(u?"〈"+u+"〉":""),joint:"按装配图嵌合，接合面简化",dir:[0,0,1]};a.parts.push(S),fe.push(S),Ot[b]=S}}}}var Tt=Je("head","头部","HEAD",[17,5],[0,47,3],"头盔 V形天线 传感器 面罩");Tt(3,1,10,"H15:头部前框 H16:头部后框 H12:颈部双缸 C4:双眼透明件 A19:面部红色内衬 D17:面罩");Tt(3,2,10,"D16:头部火神炮 C5:前后主摄影机 D14:头顶护罩 D20:右头盔 D19:左头盔 D18:帽檐");Tt(3,3,10,"H14:颈部球轴 G6:颈部护套 D15:V形天线 A18:额心红饰");Tt=Je("chest","胸部与座舱","TORSO",[24,10],[0,20,1],"躯干 胸甲 驾驶舱 进气口");Tt(2,1,8,"H9:胸部主框 H30*2:滑槽座");Tt(2,2,8,"H13*2:肩部连杆环头 H22:右肩缸体 H28:右肩活塞 H29*2:外侧连杆 H25:右肩接头 H23:左肩缸体 H27:左肩活塞 H24:左肩接头");Tt(2,3,9,"H7:胸前横梁 H2:右风门联片 A25*3:右进气格栅 H4:右外侧轴架 H5:右风道 H1:左风门联片 A24*3:左进气格栅 H3:左外侧轴架 H6:左风道");Tt(2,4,9,"H10:颈座上盖 PC3:颈关节软套 A13:上腹装甲");Tt(2,5,9,"A20:下腹装甲 H8:腹部内衬 B8:前胸装甲 B7:背部装甲");Tt(2,6,9,"H11:舱门滑座 B6:驾驶舱滑盖 B4:座舱翻盖");Tt(2,7,9,"B5:中央盖板 A5:领口");Tt=Je("core","核心战机","CORE FIGHTER",[32,22],[4,13,55],"核心块 飞机 飞行座舱 Core Block");Tt(1,1,7,"A10:主机身 D8:右发动机罩 D9:左发动机罩 A11:左折翼 A7:左机翼内片 A12:右折翼 A6:右机翼内片");Tt(1,2,7,"H39:左喷口 H38:右喷口 A9:尾部框架 D13:左发射舱盖 D12:右发射舱盖");Tt(1,3,7,"D7:坐姿驾驶员 H35:座椅转动座 D11:座椅底座 D10:驾驶舱下框 B2:机鼻 H42:仪表罩 H40:舱盖活动臂 C1:透明舱盖");Tt(1,4,7,"D6:机身腹板 B1:机头上罩");Tt(1,5,7,"H41:变形连杆");Tt(1,6,7,"A8:垂直尾翼 B3:尾翼联动座");Tt(1,8,8,"H37:左进气道 H36:右进气道");Tt(1,9,8,"C2:透明支柱 C3:三角底座");Tt=Je("backpack","背包","BACKPACK",[154,7],[-22,20,-42],"推进器 背囊 喷口");Tt(2,8,9,"I37:背包主框 I40:左剑座骨架 I39:右剑座骨架 I38*2:剑座球头 G11*2:剑座护盖 G9*2:推进喷口 G10:背包外盖");for(let[n,t]of[[-1,"右"],[1,"左"]]){let e=n<0,i=e?4:5;Tt=Je(e?"right-arm":"left-arm",t+"臂",(e?"RIGHT":"LEFT")+" ARM",[n*36,8],[n*51,16,4],"肩甲 上臂 手掌 手指 前臂 肘关节",t),Tt(i,1,e?10:11,(e?"I2:外肘侧框 I3:内肘侧框":"I1:外肘侧框 I4:内肘侧框")+" I36:上臂骨架 I32:前臂连杆 I35:上臂活塞"),Tt(i,2,e?10:11,"I34:前臂活塞 E7*2:肘部圆盖 E8:肘部后盖"),Tt(i,3,e?10:11,"I33:前臂骨架 E1:前臂上甲 E2:前臂下甲"),Tt(i,e?4:3,11,"F10:上臂套甲 PC4:腕关节软套 I20:腕圈"),Tt(i,e?5:4,11,e?"I16:三指根部 I11*4:指尖 I14:食指根部 I9:腕部球轴 I6:手掌 I7:指根座 I13:拇指 G3:手背":"I17:三指根部 I10*4:指尖 I15:食指根部 I9:腕部球轴 I5:手掌 I8:指根座 I12:拇指 G4:手背"),Tt(i,e?6:5,11,"PC1:肩关节软套 "+(e?"I22:肩轴外座 I25:肩轴内座":"I21:肩轴外座 I24:肩轴内座")+" I23:肩轴衬片 F11:肩根护套"),Tt(6,0,14,"I18:肩甲支座 I19:肩甲内架 F13:肩甲")}Tt=Je("waist","腰部与裙甲","WAIST",[26,37],[0,-9,0],"腰部 裙甲 胯部 耐热");Tt(10,1,17,"H31:髋框右板 H32:髋框左板 PC2:髋轴软套 H17:前中轴架 H18:后中轴架");Tt(10,2,17,"A26:耐热装置盖 A22:腰部V形徽记 H33:腰部上框 E15:前中央护甲 E14:后中央护甲");Tt(10,3,17,"A2:右前黄色饰块 E19:右前裙板 H43:右前裙内衬 H21:右前裙球头 A1:左前黄色饰块 E18:左前裙板 H44:左前裙内衬 H20:左前裙球头 A3:右后黄色饰块 E17:右后裙板 H45:右后裙内衬 H26*2:后裙球头 A4:左后黄色饰块 E16:左后裙板 H46:左后裙内衬");Tt(10,4,17,"H34:核心块锁座");Tt(10,5,17,"H47*2:侧裙内衬 E13*2:侧裙板 E20*2:侧裙饰块");for(let[n,t]of[[-1,"右"],[1,"左"]]){let e=n===-1,i=e?8:9,r=e?15:16;Tt=Je(e?"right-leg":"left-leg",t+"腿",(e?"RIGHT":"LEFT")+" LEG",[n*39,4],[n*21,-43,1],"大腿 膝关节 小腿 胫甲 髋关节",t),Tt(i,1,r,"J10:小腿主梁 J11:膝关节连片 J12:小腿活塞"),Tt(i,2,r,"J9:大腿活塞 J5:大腿框架 "+(e?"J15:膝外框 J16:膝内框":"J13:膝外框 J14:膝内框")),Tt(i,3,r,"E9:膝甲承片 E4*2:膝关节圆盖"),Tt(i,4,r,"G5:大腿后框 G7:胫骨后框 G8:胫骨前框 G1:小腿右内壳 G2:小腿左内壳"),Tt(i,5,r,"J3:髋部插销 J4:髋部转轴 F4:髋部球罩 "+(e?"F5:大腿前甲 F6:大腿后甲":"F7:大腿前甲 F8:大腿后甲")+" F12:胫骨前甲 F9:小腿后甲 E12:膝盖护甲 E5:腿肚左甲 E6:腿肚右甲")}for(let[n,t]of[[-1,"右"],[1,"左"]])Tt=Je(n<0?"right-foot":"left-foot",t+"脚",(n<0?"RIGHT":"LEFT")+" FOOT",[n*44,18],[n*26,-65,9],"足底 脚踝 踝关节 脚尖",t),Tt(7,1,14,"J18:脚掌主框 J24:后跟铰链 PC5:足底软套 J19:足底双环 F3:后跟上甲 A16:后跟底板"),Tt(7,2,14,"J21:前掌右轴板 J20:前掌左轴板 J22:前掌左夹板 J23:前掌右夹板"),Tt(7,3,14,"J25:脚尖支架 A14:脚尖前板 A15:前掌底板 F1:脚背甲 J2*2:踝部活塞"),Tt(7,4,14,"J6:踝部轴座 J8:踝部插销 J7:踝部开口环"),Tt(7,5,15,"J1*2:踝部缸体"),Tt(7,6,15,"E3:脚踝前护圈 J17:脚踝护圈内框 E10:踝部左圆盖 E11:踝部右圆盖 F2:脚踝后护圈");Tt=Je("shield","盾牌","SHIELD",[26,6],[96,16,14],"装备 手盾 观察窗 持盾");Tt(18,1,20,"D22:盾牌基板 D21:观察窗滑盖 A17:红色盾面 A21:十字徽章");Tt(18,2,20,"I29:握把 I30:握把滑座 I27:右侧挂钩 I26:左侧挂钩 I28:腕架卡块 I31:腕架旋座");Tt=Je("rifle","光束步枪","BEAM RIFLE",[71,15],[-94,12,15],"装备 来复枪 瞄准镜 副握把");Tt(13,1,18,"K18:枪身与主握把 K16:扳机架 K14:前握把芯 K13:前握把壳 K17:枪机内构 K12:枪身挂扣 K4:下挂接口");Tt(13,2,19,"K20:枪机护罩 K11:尾盖 K1:枪管 K15:瞄准镜框 A23:瞄准镜片");Tt=Je("napalm","超级凝固汽油弹","SUPER NAPALM",[58,20],[-96,-32,42],"装备 附件 燃烧弹 步枪下挂");Tt(14,0,19,"G12*2:双联弹体 G14:筒身 G13:吊架 G15:四孔前盖");Tt=Je("sabers","光束军刀","BEAM SABERS",[12,7],[9,55,-27],"装备 光剑 剑柄 透明件");Tt(6,0,14,"D3*2:光束剑柄");Tt(19,2,21,"SB1-1*2:光束刃");Tt=Je("bazooka","超级火箭筒","HYPER BAZOOKA",[72,12],[-84,33,-13],"装备 附件 巴祖卡 超级火箭炮");Tt(15,1,19,"K9:收纳扣 K5:收纳扣座 D1:后筒 K2:握把右框 K19:炮筒接圈 K3:握把左框 D2:前筒");Tt(15,2,19,"K7:后喷管 K21:弹仓内衬 K8:弹仓 K6:后导流片 K22:肩托");Tt(15,3,19,"D4:尾部支架 K10:上方瞄具");Tt=Je("javelin","光束标枪","BEAM JAVELIN",[34,6],[78,-1,41],"装备 附件 长矛 透明件");Tt(16,0,19,"D23:标枪长柄 C6:透明球前半 C7:透明球后半 C9:标枪长刃 C8*3:标枪侧刃");Tt=Je("hammer","高达流星锤","GUNDAM HAMMER",[12,8],[-65,-26,6],"装备 附件 链锤 铁球");Tt(17,0,20,"HM-1-4:锤体前半 HM-1-5:锤体后半 HM-1-1*9:锤刺 HM-1-2:连接栓 HM-1-3:锚形手柄 POM:塑料链 POMlink*2:链条接环");Tt=Je("accessories","展示附件","EXTRAS",[24,8],[38,-45,2],"附件 支架 人偶");Tt(19,5,22,"H19:支架转接件 D5:站姿人偶·驾驶服 D24:站姿人偶·便装");var js=new Map;function H8(n){if(js.has(n))return js.get(n);let t=new Set(fe.filter(e=>Ro(e.name).includes(n)||Ro(e.side+e.name).includes(n)));return js.size>=64&&js.clear(),js.set(n,t),t}function Io(n,t){let e=Ro(t);if(!e||e===Ro(n.key))return!0;if(e==="PC202")return n.code.startsWith("PC");if(/^步骤\d+$/.test(e))return+e.substring(2)===n.step;if(/^(?:[A-K]|PC|SB|HM)\d+$/.test(e))return Ro(n.code)===e||e==="SB1"&&n.code.startsWith("SB1")||e==="HM1"&&n.code.startsWith("HM-1");if(/^(?:[A-K]|PC|SB|HM)$/.test(e))return n.code.match(/^([A-Z]+)/)?.[1]===e;let i=H8(e);return i.size?i.has(n):Ro([n.name,n.side+n.name,n.code,n.raw,It[n.group].name,It[n.group].en,It[n.group].tags,n.key,"步骤"+n.step].join(" ")).includes(e)}function nl(n){return n.code?n.code.startsWith("PC")?"PE 聚乙烯":/^[HIJ]\d/.test(n.code)?"ABS 树脂":"PS 聚苯乙烯":"POM 聚甲醛"}var lt=Math.PI/180,mf=Math.PI,V8=mf*2,P=[-1,1],j=(n,t,e)=>new L(n,t,e),ii=n=>Array.isArray(n)?j(...n):n,ue=(n,t,e)=>new Dt().makeTranslation(n,t,e),Po=(n=0,t=0,e=0,i="XYZ")=>new Dt().makeRotationFromEuler(new zi(n*lt,t*lt,e*lt,i)),ae=(n,t,e,i=0,r=0,o=0,s)=>ue(n,t,e).multiply(Po(i,r,o,s)),gf=n=>typeof n=="string"?{x:j(1,0,0),y:j(0,1,0),z:j(0,0,1)}[n]:ii(n).clone().normalize();function Ar(n,t,e,i=[0,0,0]){return ue(...n.map((r,o)=>r+i[o])).multiply(new Dt().makeRotationAxis(gf(t),e*lt)).multiply(ue(...n.map(r=>-r)))}var ct=(n,t,e,i,r=[0,0,0],o=0,s=100)=>({key:n,pivot:t,axis:e,angle:i,shift:r,from:o,to:s}),Bn=(n,t,e,i)=>ct(n,[0,0,0],"x",0,t,e,i),Y=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),jn={white:15724523,snow:15921903,off:13882839,ceramic:15001319,whiteEdge:10660791,blue:1534660,sky:2589134,navy:1657236,blueEdge:1062248,deep:730443,red:14303025,vermilion:14959665,crimson:10624289,maroon:7476510,yellow:16758840,gold:16761649,amber:15241490,shade:11821067,eye:16762676,lens:14754356,graphite:4935771,carbon:3685703,gun:4738907,steel:7174537,nickel:9345707,alloy:5990523,iron:3818064,black:1186342,rubber:2436667,slot:1450549,void:725018,seam:7832724,crystal:15068143,facet:14739437,frost:12639732,glass:12179172,window:4678268,beam:16741807,beamcore:16760284,ink:2634564,paint:14563390,greyInk:5462374,snowInk:15856890,goldInk:16762412,clearEye:9545139,film:16054780,foilEdge:12548112,ruby:9308453},il=0,rl="";function Js(n,t=2,e=""){let i=il,r=rl;il=t,rl=e;try{n()}finally{il=i,rl=r}}function ol(){for(let n of un){n.node=new ln,n.node.name=n.key,n.node.matrixAutoUpdate=!1;for(let t of n.parts)t.node=null,t.idx=fe.indexOf(t)+1,t.motion=[],t.rest=new Dt}}function Gt(n,t=new Dt,e=[]){return(i,r,o={})=>{let s=It[n].parts.find(c=>c.raw===i&&!c.node);if(!s)throw Error("Missing or duplicate "+n+" / "+i);let a=new ln;return a.name=s.key,a.matrixAutoUpdate=!1,Object.assign(s,{node:a,dir:r,rest:t,motion:e},o),a.userData.p=s,It[n].node.add(a),a}}function $(n,t=[0,0,0],e=[0,0,0],i="XYZ"){let r=new ln;return r.position.set(...t),r.rotation.set(...e.map(o=>o*lt),i),n.add(r),r}function He(n,t,e,i=0,r=0,o=0,s){let a=new Hi(e,null);return a.position.set(i,r,o),s&&a.rotation.set(...s.map(c=>c*lt)),a.userData={color:t,layer:il,placement:rl},n.add(a),a}function Ks(n,t,e,i){n.push(...t,...e,...i)}function Wi(n,t,e,i,r){Ks(n,t,e,i),Ks(n,t,i,r)}function Kp(n,t,e,i="y",r){let o={x:u=>[u[2],u[1]],y:u=>[u[0],u[2]],z:u=>[u[0],u[1]]}[i],s=u=>u.map(f=>new dt(...o(f))),a=r?[s(r)]:[],c=Sn.triangulateShape(s(t),a),l=r?t.concat(r):t;for(let[u,f,h]of c)e?Ks(n,l[u],l[h],l[f]):Ks(n,l[u],l[f],l[h])}function xf(n,t=0){let e=new se;return e.setAttribute("position",new qt(n,3)),t>0?e=Nn(e,t*lt):e.computeVertexNormals(),e}function Do(n,t,e,i,r=0){let o=[];for(let s of i)for(let a=2;a<s.length;a++)Ks(o,e[s[0]],e[s[a-1]],e[s[a]]);return He(n,t,xf(o,r))}function rn(n,t,e,i=0,r=null,o=!0){let s=[];function a(c,l){for(let u=0;u<c.length-1;u++){let f=c[u],h=c[u+1];if(f.length!==h.length)throw Error("Inconsistent section lengths");for(let d=0;d<f.length;d++){let p=(d+1)%f.length;l?Wi(s,f[d],f[p],h[p],h[d]):Wi(s,f[d],h[d],h[p],f[p])}}}return a(e,!1),r&&a(r,!0),o&&(Kp(s,e[0],!1,"y",r?.[0]),Kp(s,e.at(-1),!0,"y",r?.at(-1))),He(n,t,xf(s,i))}var on=(n,t,e=.12)=>{let i=n/2,r=t/2,o=Math.min(i,r,Math.min(n,t)*e);return[[-i+o,-r],[i-o,-r],[i,-r+o],[i,r-o],[i-o,r],[-i+o,r],[-i,r-o],[-i,-r+o]]},kt=(n,t,e=2,i=24,r=0)=>Array.from({length:i},(o,s)=>{let a=s*V8/i+r,c=l=>Math.sign(l)*Math.abs(l)**(2/e);return[n*.5*c(Math.cos(a)),t*.5*c(Math.sin(a))]});function Jp([n,t,e,i=0,r=0,o=.12],s,a=0){return(s?kt(t-a*2,e-a*2,o<1?2:o,s):on(t-a*2,e-a*2,o)).map(([l,u])=>[r+l,n,i+u])}function Qt(n,t,e,{n:i=0,smooth:r=i?48:0,wall:o=0}={}){return rn(n,t,e.map(s=>Jp(s,i)),r,o>0?e.map(s=>Jp(s,i,o)):null)}function $i(n,t,e,i,r,o=.75,s=16,a=46,c){let l=[],u=e.map(([f,h,d,p=0,m=0,x=2],g)=>{let _=[],v=[];for(let y=0;y<=s;y++){let b=(i+(r-i)*y/s)*lt,S=E=>Math.sign(E)*Math.abs(E)**(2/x),M=S(Math.cos(b)),T=S(Math.sin(b)),A=c?c(M,T,y,g):0;_.push([m+h*M/2,f+A,p+d*T/2]),v.push([m+(h/2-o)*M,f+A,p+(d/2-o)*T])}return[_,v]});for(let f=1;f<u.length;f++){let[h,d]=u[f-1],[p,m]=u[f];for(let x=0;x<s;x++)Wi(l,h[x],p[x],p[x+1],h[x+1]),Wi(l,d[x],d[x+1],m[x+1],m[x]);Wi(l,h[0],d[0],m[0],p[0]),Wi(l,h[s],p[s],m[s],d[s])}for(let f=0;f<s;f++){let[h,d]=u[0],[p,m]=u.at(-1);Wi(l,h[f],h[f+1],d[f+1],d[f]),Wi(l,p[f],m[f],m[f+1],p[f+1])}return He(n,t,xf(l,a))}function w(n,t,e,i,r,o,s,a,c=0,l){if(!c)return He(n,t,new Bs(o,s,a),e,i,r,l);c=Math.min(o*.42,s*.42,a*.42,c);let f=[-s*.5,-s*.5+c,s*.5-c,s*.5].map((d,p)=>{let m=p==0||p==3?c*.78:0;return on(o-2*m,a-2*m,(c-.8*m)/Math.min(o-2*m,a-2*m)).map(([x,g])=>[x,d,g])}),h=rn(n,t,f,49);return h.position.set(e,i,r),l&&h.rotation.set(...l.map(d=>d*lt)),h}function st(n,t,e,i,r,o=0,s=[]){if(e.length+s.reduce((l,u)=>l+u.length,0)>80){let l=e.map(f=>new dt(...f));Sn.isClockWise(l)||l.reverse();let u=l.findIndex((f,h)=>["x","y"].every(d=>l.some((p,m)=>h!==m&&p[d]<=f[d])&&l.some((p,m)=>h!==m&&p[d]>=f[d])));u>=0&&(e=l.slice(u).concat(l.slice(0,u)).map(f=>f.toArray())),s=s.map(f=>Sn.isClockWise(f.map(h=>new dt(...h)))?f.slice().reverse():f)}let a=new wo(e.map(l=>new dt(...l)));for(let l of s)a.holes.push(new br(l.map(u=>new dt(...u))));o=Math.min(o,r*.35);let c=new qs(a,{depth:r-2*o,bevelEnabled:o>0,bevelSize:o,bevelThickness:o,bevelSegments:1,curveSegments:12});return c.translate(0,0,-r/2+o),He(n,t,c,0,0,i)}function N(n,t,e,i,r,o=0,s=[]){let a=st(n,t,e.map(([c,l])=>[-c,l]),0,r,o,s.map(c=>c.map(([l,u])=>[-l,u])));return a.rotation.y=mf/2,a.position.x=i,a}function Ct(n,t,e,i,r,o=0,s=[]){let a=st(n,t,e,0,r,o,s);return a.rotation.x=mf/2,a.position.y=i,a}function F(n,t,e,i,r,o,s,a="y",c=o,l=20,u=!1){let f=He(n,t,new Os(c,o,s,l,1,u),e,i,r);return f.quaternion.setFromUnitVectors(j(0,1,0),gf(a)),f}function Wt(n,t,e,i,r,o,s=o,a=o,c=20){let l=He(n,t,new Ys(1,c,Math.max(5,Math.floor(c*.6))),e,i,r);return l.scale.set(o,s,a),l}function Zt(n,t,e,i,r,o=r,s=12){let a=ii(e),c=ii(i),l=c.clone().sub(a);return F(n,t,...a.clone().lerp(c,.5).toArray(),r,l.length(),l,o,s)}function qe(n,t,e,i,r,o=r,s=.04){let a=ii(e),c=ii(i).clone().sub(a),l=w(n,t,...a.clone().addScaledVector(c,.5).toArray(),r,c.length(),o,s);return l.quaternion.setFromUnitVectors(j(0,1,0),c.normalize()),l}function V(n,t,e,i,r,o,s,a,c="y",l=28){let u=Qt(n,t,[[-a/2,2*o,2*o],[a/2,2*o,2*o]],{n:l,wall:o-s});return u.position.set(e,i,r),u.quaternion.setFromUnitVectors(j(0,1,0),gf(c)),u}function G8(n){let t=0;for(let f of n)t+=(f.geometry.index||f.geometry.attributes.position).count;let e=new Float32Array(t*3),i=new Float32Array(t*3),r=new Lt,o=j(),s=j(),a=j(),c=0;for(let f of n){let{attributes:{position:h,normal:d},index:p}=f.geometry,m=f.matrixWorld;r.getNormalMatrix(m);let x=m.elements,g=r.elements,_=h.array,v=d.array,y=(p||h).count;for(let b=0;b<y;b++){let S=3*(p?p.array[b]:b),M=_[S],T=_[S+1],A=_[S+2],E=v[S],C=v[S+1],R=v[S+2];e[c]=x[0]*M+x[4]*T+x[8]*A+x[12],e[c+1]=x[1]*M+x[5]*T+x[9]*A+x[13],e[c+2]=x[2]*M+x[6]*T+x[10]*A+x[14];let D=g[0]*E+g[3]*C+g[6]*R,k=g[1]*E+g[4]*C+g[7]*R,U=g[2]*E+g[5]*C+g[8]*R,G=1/(Math.sqrt(D*D+k*k+U*U)||1);i[c]=D*G,i[c+1]=k*G,i[c+2]=U*G,c+=3,c%9===0&&(o.fromArray(e,c-9),s.fromArray(e,c-6).sub(o),a.fromArray(e,c-3).sub(o),s.cross(a).lengthSq()||(c-=9))}}let l=new se,u=f=>new Se(c===f.length?f:f.slice(0,c),3);return l.setAttribute("position",u(e)),l.setAttribute("normal",u(i)),l.computeBoundingBox(),l}function Qp(){let n=0,t=0;for(let e of fe){let i=e.node;if(!i)continue;i.updateMatrixWorld(!0);let r=new Map;i.traverse(o=>{if(!o.isMesh)return;let{color:s,layer:a,placement:c}=o.userData;if(!jn[s])throw Error(e.key+" color "+s);let l=s+"/"+a+"/"+(c||"");r.has(l)||r.set(l,[]),r.get(l).push(o)}),i.clear(),e.box=new Yt;for(let[o,s]of r){let[a,c,l]=o.split("/"),u=G8(s);e.box.union(u.boundingBox);let f=new Hi(u,null);f.name=e.key,f.userData={color:a,layer:+c,p:e,placement:l},i.add(f),n++,t+=u.attributes.position.count/3}e.center=e.box.getCenter(j()),e.radius=e.box.getSize(j()).length()*.5}return{meshes:n,triangles:t}}var Er=[{name:"箔贴",ids:Object.keys(Kc),layer:1},{name:"干转印",ids:Object.keys({...Jc,...df}).sort(),layer:3},{name:"标记贴",ids:Object.keys(Qc),layer:2}],ri=Er.flatMap(n=>n.ids),yf=new Map,W8=n=>"#"+jn[n].toString(16).padStart(6,"0"),_e=n=>+n.toFixed(4);function Cr(n){if(yf.has(n))return yf.get(n);let t=tl(n),e=new Map,i=1/0,r=-1/0,o=1/0,s=-1/0;for(let{color:l,t:u}of t){for(let[y,b]of u)i=Math.min(i,y),r=Math.max(r,y),o=Math.min(o,b),s=Math.max(s,b);let[[f,h],[d,p],[m,x]]=u,g=(d-f)*(x-h)-(p-h)*(m-f);if(!g)continue;let v="M"+(g>0?u:u.slice().reverse()).map(([y,b])=>_e(y)+","+_e(-b)).join("L")+"Z";e.has(l)||e.set(l,[]),e.get(l).push(v)}let c={paths:[...e].map(([l,u])=>({key:l,d:u.join(""),fill:W8(l)})),bounds:[i,r,o,s],width:r-i,height:s-o,reverse:e.has("snowInk")||n==="う"};return yf.set(n,c),c}var Ve=[],xe=`
head-c4:ア head-c5:ウイ head-d20:え head-d19:え chest-a13:こ chest-a20:かすぬな
chest-b8:かKかLO chest-b7:はは chest-b4:とと backpack-g10:のうう backpack-g11-1:か
backpack-g11-2:か waist-e15:し waist-e14:ね right-arm-f13:IHく right-arm-f10:おせ
right-arm-e1:い right-arm-e2:き right-arm-g3:す left-arm-f13:BHIく left-arm-f10:おそ
left-arm-e1:あ left-arm-e2:き left-arm-g4:す right-leg-f6:し right-leg-f5:えそ
right-leg-f9:に right-leg-f12:きそ right-leg-e6:い left-leg-f8:し left-leg-f7:えせ
left-leg-f9:に left-leg-f12:きせ left-leg-e5:あ right-foot-a16:うさ right-foot-a14:つ
right-foot-a15:さぬな right-foot-e3:お right-foot-f2:あ left-foot-a16:うけ
left-foot-a14:つ left-foot-a15:け left-foot-e3:お left-foot-f2:い core-a12:た
core-d12:く core-a11:た core-d13:く core-a8:MN core-b1:こ shield-d22:ふひちて
rifle-k20:AF napalm-g14:E bazooka-d1:BG bazooka-k19:C bazooka-k8:D sabers-d3-1:お
sabers-d3-2:お shield-a17:A
`.trim().split(/\s+/).flatMap(n=>{let[t,e]=n.split(":"),i=new Map;return Array.from(e,r=>{let o=(i.get(r)||0)+1;return i.set(r,o),{part:t,id:r,key:t+"-"+r.toLowerCase()+(o>1?"-"+o:"")}})}),n0=new Map([["right-foot-f2-あ","right-foot-f2-い"],["left-foot-f2-い","left-foot-f2-あ"]]),t0=new Map(xe.map(({key:n},t)=>[n,t])),vf=new Map;function al(){Ve.length=0;for(let n of fe)n.markings=[],delete n.decals}function i0(n,t,e,i,r,o,s){let a=n;for(;a&&!a.userData.p;)a=a.parent;let c=a?.userData.p;if(!c||!pf(t))throw Error("Invalid placement "+t);let l=s.example?4:pf(t),u=c.markings.filter(d=>d.id===t).length,h={key:c.key+"-"+(l>=3?t.toLowerCase():t)+(u?"-"+(u+1):""),part:c.key,group:c.group,id:t,layer:l,location:e,name:yi(t),width:o,point:i,angles:r,...s};return c.markings.push(h),Ve.push(h),h.parent=n,h}function xt(n,t,e,i,r=[0,0,0],o={}){let s=o.fit??Xn[t];if(!(s>0))throw Error("No width for "+t);return i0(n,t,e,i,r,s,o)}function cl(n,t,e,i,r,o,s){let a=i0(n,t,e,i,o,r,{lens:!0});Js(s,1,a.key)}function Xi(n,t,e){return(t[0]-n[0])*(e[1]-n[1])-(t[1]-n[1])*(e[0]-n[0])}function _f(n,t,e=!1){if(!n.length)return n;let i=n.at(-1),r=t(i)*(e?-1:1),o=[];for(let s of n){let a=t(s)*(e?-1:1);if(a<0!=r<0){let c=r/(r-a);o.push([i[0]+c*(s[0]-i[0]),i[1]+c*(s[1]-i[1])])}a>=0&&o.push(s),i=s,r=a}return o}function $8(n,t){for(let e of t)if(n=_f(n,e),n.length<3)return[];return n}function X8(n,t){if(t.some(i=>n.every(r=>i(r)<=1e-8)))return[n];let e=[];for(let i of t){let r=_f(n,i,!0);if(r.length>2&&e.push(r),n=_f(n,i),n.length<3)break}return e}function sl(n){let t=1/0,e=1/0,i=-1/0,r=-1/0;for(let o of n)t=Math.min(t,o[0]),i=Math.max(i,o[0]),e=Math.min(e,o[1]),r=Math.max(r,o[1]);return[t,i,e,r]}var e0=([n,t,e,i],[r,o,s,a])=>n<o-1e-8&&r<t-1e-8&&e<a-1e-8&&s<i-1e-8;function q8(n,t,e,i){let r=[],o=t.clone().invert(),s=new Dt,a=j();return n.traverse(c=>{if(!c.isMesh||c.userData.layer||i.base&&!i.base.includes(c.userData.color))return;let{attributes:{position:l,normal:u},index:f}=c.geometry;s.multiplyMatrices(o,c.matrixWorld);let h=i.depth??3.5,d=c.geometry;d.boundingBox||d.computeBoundingBox();let p=d.boundingBox.clone().applyMatrix4(s);if(p.max.x<e[0]||p.min.x>e[1]||p.max.y<e[2]||p.min.y>e[3]||p.max.z<-h||p.min.z>h)return;let m=new Lt().getNormalMatrix(s),x=(b,S)=>b.fromBufferAttribute(l,f?f.getX(S):S).applyMatrix4(s),g=(b,S)=>(a.fromBufferAttribute(u,f?f.getX(S):S).applyMatrix3(m).normalize(),[b.x,b.y,b.z,a.x,a.y,a.z]),_=j(),v=j(),y=j();for(let b=0;b<(f||l).count;b+=3){if(x(_,b),x(v,b+1),x(y,b+2),Math.min(_.z,v.z,y.z)>h||Math.max(_.z,v.z,y.z)<-h)continue;let S=Math.min(_.x,v.x,y.x),M=Math.max(_.x,v.x,y.x);if(S>=e[1]-1e-8||e[0]>=M-1e-8)continue;let T=Math.min(_.y,v.y,y.y),A=Math.max(_.y,v.y,y.y);if(T>=e[3]-1e-8||e[2]>=A-1e-8)continue;let E=[S,M,T,A],C=g(_,b),R=g(v,b+1),D=g(y,b+2),k=Xi(C,R,D);if(Math.abs(k)<1e-8)continue;k<0&&([R,D]=[D,R],k=-k);let U=((R[2]-C[2])*(D[1]-C[1])-(D[2]-C[2])*(R[1]-C[1]))/k,G=((R[0]-C[0])*(D[2]-C[2])-(D[0]-C[0])*(R[2]-C[2]))/k;if(Math.hypot(U,G)>(i.slope||3.2))continue;let Z=([nt,Q])=>C[2]+(nt-C[0])*U+(Q-C[1])*G,ht=[nt=>Xi(C,R,nt),nt=>Xi(R,D,nt),nt=>Xi(D,C,nt),nt=>h-Z(nt),nt=>h+Z(nt)],tt=j(-U,-G,1).normalize(),at=[C,R,D].map(nt=>{let Q=j(...nt.slice(3));return Q.dot(tt)<0&&Q.negate(),Q.dot(tt)>.65?Q:tt}),et=nt=>{let Q=Xi(D,C,nt)/k,St=Xi(C,R,nt)/k;return at[0].clone().multiplyScalar(1-Q-St).addScaledVector(at[1],Q).addScaledVector(at[2],St).transformDirection(t)};r.push({z:Z,normal:et,axis:tt.clone().transformDirection(t),bounds:E,border:ht,order:r.length,color:c.userData.color})}}),r}function Y8(n,t,e){let{width:i,id:r,key:o,layer:s}=t;vf.has(r)||vf.set(r,tl(r));let a=vf.get(r),[c,l]=sl(a.flatMap(k=>k.t)),u=i/(l-c),f=a.map(({t:k,color:U})=>({color:U,t:k.map(([G,Z])=>[G*u,Z*u])})),h=sl(f.flatMap(k=>k.t));if(s===2){let{bounds:k,paper:U,cut:G}=op(o,r,h),Z=Qa(k,G);f.unshift(...Eo(Z).map(ht=>({t:ht,color:"film"}))),t.film={bounds:k,paper:U,cut:G}}if(t.wrapX||t.wrapY){let k=t.wrapX?0:1,U=t.wrapX||t.wrapY;for(let{t:G}of f)for(let Z of G)Z[k]=Math.sin(Z[k]/U)*U}let d=sl(f.flatMap(k=>k.t)),p=q8(n,e,d,t),m=new Map,x=new Set,g=.009,_=j(0,0,1).transformDirection(e),v=[j(),j(),j()],y=j(),b=j(),S=(k,U,G)=>{k.set(U[0],U[1],G).applyMatrix4(e),k.set(Math.fround(k.x),Math.fround(k.y),Math.fround(k.z))},M=0,T=0,A=0,E=0,C=1/0,R=-1/0;for(let{t:k,color:U}of f){let G=Xi(...k),Z=U==="film";Z?M+=Math.abs(G):A+=Math.abs(G),m.has(U)||m.set(U,{positions:[],normals:[]});let ht=m.get(U),tt=sl(k),at=p.filter(et=>e0(et.bounds,tt));for(let et of at){let nt=$8(k,et.border);if(nt.length<3)continue;let Q=[nt];for(let St of at){if(et===St||!e0(St.bounds,et.bounds))continue;let bt=St.order<et.order?1e-6:-1e-6,Ft=Ht=>St.z(Ht)-et.z(Ht)+bt;if(nt.every(Ht=>Ft(Ht)<=0))continue;let Xt=St.border.concat(Ft);if(Q=Q.flatMap(Ht=>X8(Ht,Xt)),!Q.length)break}for(let St of Q)for(let bt=2;bt<St.length;bt++){let Ft=St[0],Xt=St[bt-1],Ht=St[bt],Pt=Xi(Ft,Xt,Ht);if(Math.abs(Pt)<2e-9)continue;Pt<0&&([Xt,Ht]=[Ht,Xt]);let Vt=[Ft,Xt,Ht],ne=Vt.map(et.z);for(let rt=0;rt<3;rt++)S(v[rt],Vt[rt],ne[rt]+(Z?.004:g));y.subVectors(v[1],v[0]),b.subVectors(v[2],v[0]);let zt=y.cross(b);if(!(zt.dot(_)<=0||zt.dot(et.axis)<.1*zt.length())){Z?T+=Math.abs(Pt):(E+=Math.abs(Pt),x.add(et.color),C=Math.min(C,...ne),R=Math.max(R,...ne));for(let rt=0;rt<3;rt++)ht.positions.push(...v[rt].toArray()),ht.normals.push(...et.normal(Vt[rt]).toArray())}}}}let D=0;return Js(()=>{for(let[k,{positions:U,normals:G}]of m){if(!U.length)continue;k!=="film"&&(D+=U.length/9);let Z=new se;Z.setAttribute("position",new qt(U,3)),Z.setAttribute("normal",new qt(G,3)),He(n,k,Z)}},s,o),D||(C=R=0),t.coverage=E/A,t.faceCount=D,t.range=[C,R],t.baseColors=[...x],M&&(t.filmCoverage=T/M),t.height=h[3]-h[2],(C+R)/2+g}function r0(){Ve.sort((n,t)=>t0.get(n.key)-t0.get(t.key));for(let n of fe){if(!n.markings.length)continue;let t=n.node;t.updateMatrixWorld(!0);for(let i of n.markings){let{parent:r,point:o,angles:s}=i,a=r.matrixWorld.clone().multiply(new Dt().makeTranslation(...o)).multiply(Po(...s)),c=i.lens?0:Y8(t,i,a);i.center=j(0,0,c).applyMatrix4(a).toArray(),i.normal=j(0,0,1).transformDirection(a).toArray(),i.up=j(0,1,0).transformDirection(a).toArray(),delete i.parent}let e=n.markings.map(i=>i.id+" "+i.name+"（"+i.location+"）").join(" · ");n.decals=(n.markings[0].example?"作例加贴 · ":n.markings[0].layer===1?"p.10 箔贴 · ":"p.23 · ")+e}}var Z8=[["ア",76,66,257,161],["イ",440,65,501,149],["ウ",593,65,644,149]],j8=[["A",77,63,220,63,439,63,659,63],["B",77,129,220,130,439,130,659,130],["C",77,187,130,242],["D",227,193,336,197],["E",200,260,325,262],["F",437,191,616,196],["G",444,256,619,262],["H",77,335,180,335,320,335],["I",77,418,195,418,367,418],["J",472,331,620,390],["K",77,475,111,533],["L",273,475,240,533],["M",333,531,420,533],["N",491,531,571,533],["O",652,498,723,500]];function o0(n){let t=[],e=[];for(let[i,r,o,...s]of n){e.push({id:i,x:r,y:o});for(let a=0;a<s.length;a+=2)t.push({id:i,x:s[a],y:s[a+1]})}return{items:t,labels:e}}function K8(n){let t=[],e=[];return J1.forEach(([i,r,o],s)=>{let a=r*n,c=i+a/2,l=-1/0;for(let[u,f,h,d]of o){let p=h*n,m=Math.abs(d-l)<=1.25?l:d;l=m+f*p;let x=s===0||s===2;e.push({id:u,x:x?c:i-23.5,y:x?m-19.5:m+p*.46});for(let g=0;g<f;g++)t.push({id:u,x:c,y:m+p*(g+.5),w:a,h:p})}}),{items:t,labels:e}}var s0={1:{width:775,height:444,scale:22.115,r:25,...o0(Z8)},2:{width:772,height:608,scale:11.25,r:10.2,...K8(11.25)},3:{width:800,height:660,scale:13.2,r:12.4,...o0(j8)}};function a0(n,t){let{id:e,w:i,h:r}=t,o=Cr(e),s=Xn[e]/o.width,a=s*n.scale,[c,l,u,f]=o.bounds.map(x=>x*s);i&&([c,l,u,f]=tu(e,[c,l,u,f]));let h=t.x-(c+l)*.5*n.scale,d=t.y+(u+f)*.5*n.scale,p=i||o.width*a,m=r||o.height*a;return{x:h,y:d,scale:a,width:p,height:m}}var c0={cube:"m12 2 9.1 5.1v9.8l-9.1 5-9.1-5V7.1L12 2Zm0 20v-9.9L3.2 7.4m8.8 4.7 8.8-4.7",all:"m12 2 8.4 4.4-8.4 4.5-8.4-4.5L12 2ZM3.6 10v7.3l6.5 3.7v-7.5L3.6 10Zm16.8 0v7.3L13.9 21v-7.5l6.5-3.5Z",layers:"M2 7 12 2l10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5",flow:"m4 17 10.8-10.8 3 3L7 20l-4 .9L4 17Zm10.8-10.8L17 4a2.12 2.12 0 0 1 3 3l-2.2 2.2M11.3 5.6l-3-3-5.6 5.6 3 3M5.5 5.5 7 7m11.3 5.8 3 3-5.6 5.6-3-3m5.8.1L17 17",steps:"M8 5.5h12M8 12h12M8 18.5h12M3.5 5.5H4m-.5 13H4M3.5 12H4",book:"M12 5.2Q8 2.9 2 4v15q5.8-1.2 10 1.2 4.2-2.4 10-1.2V4Q16 2.9 12 5.2Zm0 0v15",manual:"M6 3h9l4 4v14H5V3h1Zm8 1v5h4m-10 4h8m-8 4h5",help:"M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM9 8.9C9.3 5 15.7 5.5 15 9.4c-.4 2.3-3 1.8-3 4.4m0 3.2v.2",search:"M17 10.5a6.9 6.9 0 1 1-13.8 0 6.9 6.9 0 1 1 13.8 0ZM15.5 15.5 21 21",x:"M6 6 18 18M18 6 6 18",collapse:"M3 4h18v16H3zM10 4v16",menu:"M3 5h18M3 12h18M3 19h18",down:"m6 9 6 6 6-6",next:"m9 6 6 6-6 6",prev:"m15 6-6 6 6 6",eye:"M2 12C7 3.3 17 3.3 22 12c-5 8.7-15 8.7-20 0Zm13.1 0a3.1 3.1 0 1 1-6.2 0 3.1 3.1 0 1 1 6.2 0Z",blind:"M3 3 21 21M9 6q8-2 13 6-1 2-3.4 4M6 7.4A14 14 0 0 0 2 12q5 8 13 6M10 10a3 3 0 0 0 4 4",focus:"M3 8V4h5m8 0h5v4M3 16v4h5m8 0h5v-4M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0Z",fit:"M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6M8 8h8v8H8z",zoomIn:"M17 10.5a6.9 6.9 0 1 1-13.8 0 6.9 6.9 0 1 1 13.8 0ZM15.5 15.5 21 21M7.3 10.5h5.8m-2.9-2.9v5.8",zoomOut:"M17 10.5a6.9 6.9 0 1 1-13.8 0 6.9 6.9 0 1 1 13.8 0ZM15.5 15.5 21 21M7.3 10.5h5.8",plus:"M5 12h14M12 5v14",minus:"M5 12h14",maximize:"M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6",restore:"M3 9h6V3m6 0v6h6m0 6h-6v6M9 21v-6H3",reset:"M4.5 9a8.3 8.3 0 1 1 .8 7.8M4.3 3.8V9h5.2",camera:"M2 7h5l2-3h6l2 3h5v13H2zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z",frame:"m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 0v5M3 17l4-2M21 17l-4-2m-5 2v5m5-12 4-3M7 10 3 7m4 2.8L12 7l5 2.8v5L12 17l-5-2.2v-5Z",wire:"M3 7 12 2l9 5v10l-9 5-9-5V7Zm0 0 9 5 9-5m-9 5v10M3 17 12 2l9 15-9-5-9 5Z",gear:"m12 2.5 8.5 3v6c0 4.8-3.8 7.8-8.5 10-4.7-2.2-8.5-5.2-8.5-10v-6l8.5-3Zm0 5v9m-4-5.5h8",joint:"M10 16a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM22 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 12.5l11.5-7.8M8.5 19 20 11.4M6 16h.1M18 8h.1",finish:"M21 12a9 9 0 1 1-9-9c6.2 0 9 4.4 9 7.5 0 2.7-1.3 3.6-3.2 3.6H15c-1.1 0-1.7.9-1.1 2 .8 1.5 2.6 4.3-1.9 4.9M7 12.5h.6M9 8.8h.6M13 7.3h.6M16.6 10h.6",settings:"M3 6h4m4 0h10M7 4v4h4V4H7ZM3 12h11m4 0h3m-7-2v4h4v-4h-4ZM3 18h5m4 0h9M8 16v4h4v-4H8Z",explode:"m3 6 9-4 9 4-9 4-9-4Zm0 5.7 4-1.9m10 0 4 1.9L12 16l-9-4.3Zm0 6.1 4-1.9m10 0 4 1.9-9 4.1-9-4.1Z",move:"M8.5 11V5a1.4 1.4 0 1 1 2.8 0v6m0-4V4a1.5 1.5 0 0 1 3 0v7m0-5a1.5 1.5 0 1 1 3 0v6m0-3a1.5 1.5 0 0 1 3 0v6a6 6 0 0 1-6 6H12q-3 0-5-3l-3.5-5.5Q3 10 5.3 10.9l3.2 3.4V10",mouse:"M5 10a7 7 0 1 1 14 0v4a7 7 0 1 1-14 0v-4ZM12 7v3",rotate:"M4 10c-4 3.5.5 7 8 7s12-3.5 8-7M12 14l3 3-3 3M8 13V6l4-2 4 2v7",pointer:"M5 3 9 21l3.2-8 8-3.2L5 3Zm7.2 10 5.8 6",link:"M9.5 14.5a4 4 0 0 1 0-5.7l4.4-4.4a4 4 0 0 1 5.7 5.7l-2 2m-8-1a4 4 0 0 1 5.7 5.7l-4.4 4.4a4 4 0 0 1-5.7-5.7l2-2",check:"M3.8 12.2 9 17.4 20.2 6.2",copy:"M8 8h12v13H8zM4 15V3h11",tree:"M9 3h6v5H9Zm-7 13h7v5H2Zm13 0h7v5h-7ZM12 8v4m-6 4v-4h12v4",ruler:"M3 16 16 3l5 5L8 21l-5-5Zm4-4 2 2m1-5 2 2m1-5 2 2",compare:"M12 2v20M8 5H3v14h5M16 5h5v14h-5",fold:"m3 10 18-7-7 18-3-7-8-4Zm8 4L21 3",info:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 11v5M12 8v.2",dot:"M18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0Z",grid:"M3 3h18v18H3zM3 9h18M3 15h18M9 3v18m6-18v18",light:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"},At=(n,t=20)=>'<svg class="icon" width="'+t+'" height="'+t+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(c0[n]||c0.cube)+'"/></svg>';var Kn=(n,t="assets")=>globalThis.__kitFiles?.[t+"/"+n+".png"]||t+"/"+n+".png",Ue=n=>String(n).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),Me=(n,t,e,i="",r=20)=>`<button type="button" class="icon-btn ${i}" data-action="${n}" aria-label="${e}" title="${e}">${At(t,r)}</button>`,pe=(n,t,e="")=>`<a class="${e}" href="${n}" target="_blank" rel="noopener noreferrer">${t}</a>`;var l0=[["gear","gear","装备"],["motion","joint","关节"],["finish","finish","外观"],["camera","camera","视角"]],mt=(n,t,e="",i="")=>`<button type="button" data-action="${n}" class="${e}"${i?' aria-label="'+Ue(i)+'" title="'+Ue(i)+'"':""}>${t}</button>`;function bf(n,t,e,i={}){let{start:r,end:o,min:s=0,max:a=100,off:c=!1,unit:l="%",mini:u=!1}=i,f=(u?"inline-":"range-")+n.replace(/[^a-zA-Z0-9-]/g,"-");return`<div class="range-row ${c?"dim":""} ${u?"mini":""}"><label for="${f}">${t}<output data-out="${n}">${e}${l}</output></label>
 <input type="range" id="${f}" data-range="${n}" style="--level:${(e-s)/(a-s)*100}%" min="${s}" max="${a}" step="1" value="${e}" ${c?"disabled":""} aria-label="${t}"/>
 ${r?`<div class="range-stops"><span>${r}</span><span>${o}</span></div>`:""}</div>`}function Mf(n){return n.paths.map(({fill:t,d:e})=>`<path fill="${t}" fill-rule="nonzero" d="${e}"/>`).join("")}var u0=n=>"art-"+n.codePointAt(0);function J8(n,t,e){let{x:i,y:r,scale:o,width:s,height:a}=a0(n,t),c=Cr(t.id),l=t.id===e,u=t.w?0:n.scale*.42,f=s+2*u,h=a+2*u,d=`x="${_e(t.x-f/2)}" y="${_e(t.y-h/2)}" width="${_e(f)}" height="${_e(h)}" rx="${t.w?0:_e(n.scale*.29)}"`;return`<g data-design="${t.id}" data-action="proof-pick:${t.id}" class="paper-cell${c.reverse?" white":""}${l?" picked":""}">
   <title>${Ue(t.id+" · "+yi(t.id))}</title>
   <rect class="paper-bed" ${d}/>
   <use href="#${u0(t.id)}" transform="translate(${_e(i)} ${_e(r)}) scale(${+o.toFixed(7)})"/>
   <rect class="paper-select" ${d}/>
 </g>`}function Q8(n,t){let e=t===1,i=e?5:10,r=n.height-(e?108:t===2?27:46),o=n.width-(i*n.scale+123),s=Array.from({length:i+1},(a,c)=>`M${_e(o+n.scale*c)} ${r-2}v${c%5?7:13}`).join("");return`<g fill="#39424b" font-family="sans-serif" font-weight="500" font-size="${e?25:19}" pointer-events="none">
 <text x="${e?70:38}" y="${r+7}" letter-spacing="1.2">MG  1/100   RX-78-2   Ver.2.0</text>
 <path d="M${_e(o)} ${r}h${_e(i*n.scale)}${s}" stroke="#38434e" stroke-width="2" fill="none"/>
 <text x="${n.width-105}" y="${r+7}">${i} mm</text>
 </g>`}function f0(n,t,e){let{layer:i,ids:r}=n,o=s0[i],{width:s,height:a,labels:c,items:l,r:u}=o,f=c.map(m=>`<g data-action="proof-pick:${m.id}" class="paper-id${m.id===t?" picked":""}" transform="translate(${_e(m.x)} ${_e(m.y)})">
     <circle r="${u}"/><text text-anchor="middle" y="${_e(u*.45)}" font-size="${_e(u*1.22)}">${m.id}</text>
   </g>`).join(""),h=m=>i!==1?"":`<polygon fill="none" stroke="#ffe3a1" stroke-width="${m==="ア"?.53:2.7}" stroke-linejoin="round" points="${jc(m).map(([x,g])=>_e(x)+","+_e(-g)).join(" ")}"/>`,d=r.map(m=>`<g id="${u0(m)}">${Mf(Cr(m))}${h(m)}</g>`).join(""),p=i===1?`<g class="paper-bleed">
  <path fill="#2b2320" d="M91 211V124Q91 94 121 94H393Q423 94 423 124V211L343 229Q311 232 276 216L257 204L239 216Q205 232 167 229Z"/>
  <path fill="#b72b33" d="M442 171L445 125Q448 91 478 91H521Q551 91 555 125L559 169Q559 201 527 201H474Q442 201 442 171Z"/>
  <path fill="#b72b33" d="M585 171L590 125Q594 91 624 91H666Q696 91 701 125L705 169Q705 201 673 201H617Q585 201 585 171Z"/>
 </g>`:"";return`<svg class="paper-map stock-${i}${e?" natural":""}" viewBox="-3 -3 ${s+6} ${a+6}" aria-label="${Ue(n.name+"排版示意，"+l.length+"枚，选中 "+t)}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
 <defs>${d}<linearGradient id="foil-paper" x1="0" x2=".78" y1="0" y2="1"><stop stop-color="#aa9986"/><stop offset=".45" stop-color="#ded2bc"/><stop offset="1" stop-color="#a89781"/></linearGradient></defs>
 <rect class="paper-base" width="${s}" height="${a}" rx="5" fill="${i===1?"url(#foil-paper)":i===3?"#dddcd8":"#e1e4df"}"/>
 ${p}
 ${l.map(m=>J8(o,m,t)).join("")}
 ${f}
 ${Q8(o,i)}
 </svg>`}var Sf={ア:"两块金色五边形随黑色眼框在鼻梁处折起。这里沿中缝展开，原纸切线外的黑色余料未计入。",イ:"前摄影机的红色箔片上窄下宽，下层是 C5 的透明导光件。",ウ:"后摄影机和前端共用 C5，后端的箔片稍矮，窄边朝上。",A:"白色字样有四个句点。说明书把 A 放在步枪上，盾牌正面的 A 仅在作例模式显示。",B:"四个句点各自独立。左肩正面上排和火箭筒的一侧使用深色版本。",C:"白色锚徽在发射筒中段的深色 K19 上。上下两道横臂都收成尖端。",D:"X4 在三行短字的右侧。左侧小字按行宽和疏密概括。",E:"锚徽右侧分两行。首行 SUPER，下行 NAPALM X4。右上角两行极小字以短笔表示。",F:"按枪身近照校正了倾角和字间距。右端细框内是一条长行和两段短行，微字无法逐字辨认。",G:"HYPER BAZOOKA 下方有两排微字，分别为两组和三组。再下方的细框内有五组，文字内容无法确认。",H:"左侧是锚徽，右侧从上到下是 WHITE BASE 和 102。数字 1 只有斜起笔和竖干。",I:"RX-78-2 的首个连字符收在 7 的顶横下方。底下注字上排两组、下排四组，按肩甲近照还原疏密，未逐字识读。",J:"随盒转印纸上的备用组合。说明书 P.23 没有指定位置，模型中不自动贴附。",K:"机体右胸。折角左下的 DANGER 下方有三行小字，每行四组。",L:"机体左胸。折角翻向另一侧，DANGER 与下方三行微字移到右下，仍然正读。",M:"垂尾的一面。左侧是锚徽，右侧有一行 E.F.S.F.，下方是较大的 WB。",N:"垂尾另一面的锚徽在右，E.F.S.F. 在左，两行文字都正读。",O:"右侧可辨为 A.RAY。首个 A 后的小点落在字底，末尾的 A 与 Y 各自独立。左边两个小形状只按轮廓描出，含义待核实。",あ:"上指箭头位于右侧，CAUTION 下方还有两行微字。用于左前臂、左小腿和右脚踝。",い:"上指箭头移到左侧，CAUTION 和下方两行小字仍然正读。用于右前臂、右小腿和左脚踝。",う:"黄色底上有深色菱形和 DANGER。字腔里能看到黄色，底下还有一行窄黄色小字。",え:"后脑近照中灰字上排两组、下排三组。与红白两款的间隔相近，小字无法逐字辨认。",お:"红字上排两组、下排三组。剑柄上的贴纸沿圆周弯曲，展开可查看底膜和字间留白。",か:"白字上排两组、下排三组。上排约为下排宽度的 86%，透明底膜保留一圈余边。",き:"实心三角位于上方。上下两道折边在左右两端留出缺口，框内保留两组微字。",く:"三角位于下方。框内仍保留两组微字，贴到肩甲顶面时三角朝向肩甲外缘。",け:"左侧的粗斜线旁有一枚向左的小三角。右边两行白色微字错开排列。",さ:"斜线和三角移到右侧。文字在左侧，下面一行的起点更靠左。",こ:"白字前两行为 PULL HANDLE 和 TO JETTISON。末行按近照暂读作 CANOPIES。黄色的 RESCUE 箭头指向深色边框内的白块。",し:"灰色 CAUTION 约占整行宽度的 57%。正文按三枚原贴的重复间隔分为两行，每行两组。",す:"上方白色 CAUTION 宽度约为整幅的 55%。下面两行微字保留分组。",せ:"圆点在右侧。圆环在右上和左下各留一道缺口。CAUTION 下方第一行较长，第二行稍短。",そ:"圆环移至左侧，缺口在左上和右下。CAUTION 保持正读。",た:"外翼顶面为 NO STEP。下方两行小字按原贴分组，末行约为上行宽度的 72%。",ち:"盾背观察窗下方有双向箭头和 WINDOW。箭头与滑窗结构分别制作。",つ:"上方较粗的白字分成四组，下面一行略窄。两行的中点对齐。",て:"盾背的深色上下箭头和 CAUTION 共用一片透明底膜。箭头宽度约为标题的四成。",と:"白色上下箭头位于 CAUTION 正上方，贴在蓝色舱盖上。",な:"黄色接地符号的三道横线依次缩短，白色小字分两行。",に:"红框中间镂空。框下的两行红色微字一长一短，最下一行较细。",ぬ:"黄色 E 形标的上、中两横等长，最下一横约为它们的四分之三。下方白色微字按三行概括。",ね:"后腰图案为两组相扣的折线，中部留出窄缝。下方是 CAUTION 和一行微字。",の:"背包铭牌白框内有两列四行微字，两列靠外侧对齐。左列第三行中间有一道空隙，原文无法逐字确认。",は:"两枚箭头从左右同时指向中央。两道折边在中间留有细缝，下方有两行白色小字。",ひ:"从盾背看，红箭头朝左上，指向挂钩。右侧细字只保留间隔与行宽。",ふ:"从盾背看，红箭头朝右上，指向另一只挂钩。左侧细字只保留间隔与行宽。"},Tf=(n,t)=>ri[(ri.indexOf(n)+t+ri.length)%ri.length],d0=n=>String(Ve.indexOf(n)+1).padStart(2,"0"),h0=n=>Number(n.toFixed(2)),wf=([n,t,e,i])=>h0(t-n)+" × "+h0(i-e)+" mm",Rr=(n,t,e,i="")=>`<button type="button" data-action="${n}" class="${e?"on":""}" aria-pressed="${e}"${i?' title="'+Ue(i)+'" aria-label="'+Ue(i)+'"':""}>${t}</button>`;function t7(n,t,e,i){let r=e?.film,o=t.width/e?.width,s=(p,m=0)=>Qa(p,m).map(([x,g])=>_e(x*o)+","+_e(-g*o)).join(" "),a=r?s(r.bounds,r.cut):"",[c,l,u,f]=r?(i?r.paper:r.bounds).map(p=>p*o):t.bounds,h=i?Math.max(l-c,f-u)*.073:6,d=[c-h,-f-h,l-c+2*h,f-u+2*h].map(_e).join(" ");return`<svg role="img" aria-label="${Ue(n+" "+yi(n))}" xmlns="http://www.w3.org/2000/svg" viewBox="${d}" preserveAspectRatio="xMidYMid meet">
    ${i&&r.cut?`<polygon class="proof-die" points="${s(r.paper)}"/>`:""}
    ${a?`<polygon class="proof-film" points="${a}"/>`:""}
    ${Mf(t)}
   </svg>`}function e7(n,t){let{bounds:e,paper:i,cut:r}=n.film;return`<div class="edge-note">
   <div class="site-choice" role="group" aria-label="选择留边位置">${t.map(s=>{let a=Ot[s.part],c="#"+d0(s)+" "+a.code;return Rr("proof-site:"+s.key,c,s===n,It[s.group].name+" · "+c+" "+s.location)}).join("")}</div>
   <div class="proof-metrics">
   ${r?`<span class="die">原纸约 ${wf(i)}</span><span>修边后约 ${wf(e)}</span>`:`<span>整片保留 · 约 ${wf(e)}</span>`}
   </div>
   <p>${It[n.group].name} · ${n.location}。${r?"只裁掉透明边，油墨的位置和大小不变。":"这处的透明膜按原预切线贴附。"}留边按模型表面估算。</p>
  </div>`}function n7(n,t){return`<div class="sheet-switch">
   <div class="site-choice" role="group" aria-label="切换原纸">
   ${Er.map(e=>Rr("proof-stock:"+e.layer,e.name+" "+e.ids.reduce((i,r)=>i+Q1(r),0),n===e)).join("")}
   </div>
   ${n.layer!==1?Rr("proof-tint",t.paperTone?"纸色":"反差底",!t.paperTone,"切换原纸底色与对比底色"):""}
 </div>
 <p class="paper-caption">橙框标出同款，点图案可放大。${n.layer===1?"黑色和红色外圈是裁下的余料。":"可切换底色辨认浅色油墨。"}按随盒实拍重排。底部尺条用于比对估算尺寸，省略商标和版记。</p>`}function p0(n){let t=ri.includes(n.proof)?n.proof:"H",e=Er.find(p=>p.ids.includes(t)),i=Cr(t),r=Ve.filter(p=>p.id===t),o=r.find(p=>p.key===n.imprint)||r.find(p=>p.key===n.mark)||r[0],s=n.proofMode==="sheet",a=n.proofMode==="trim"&&!!o?.film,c=n.inkZoom,l=r.filter(p=>!p.example).length,u=Q1(t),f=r.map(p=>{let m=Ot[p.part];return mt("proof-mark:"+p.key,`<b>#${d0(p)}</b><span><strong>${It[p.group].name} · ${m.code}${p.example?" · 作例":""}</strong>
      <small>${p.location}${p.film?" · "+(p.film.cut?"修边":"整片"):""}</small></span>${At("focus",15)}`,p===o?"current":"","查看 "+m.code+" 的"+p.location)}).join(""),h="https://zvw35.blog.fc2.com/blog-entry-591.html",d=Xn[t].toFixed(2).replace(/0$/,"");return`<div class="proof-toolbar">
   <b class="stamp layer-${e.layer}">${t}</b>
   <div class="proof-title" aria-live="polite"><strong>${yi(t)}</strong><small>${e.name} · ${e.layer===1?"展开":"印刷"}宽约 ${d} mm</small></div>
   ${mt("proof-step:prev","上一款","soft","上一款图案（[）")}${mt("proof-step:next","下一款","soft","下一款图案（]）")}
 </div>
 <div class="proof-tabs">
   <div class="site-choice" role="group" aria-label="查看方式">
     ${Rr("proof-mode:ink","图案",!s&&!a)}
     ${o?.film?Rr("proof-mode:trim","裁边",!!a):""}
     ${Rr("proof-mode:sheet","整张纸",s)}
   </div>
   <small>随盒 <b>${u}</b> 枚 · 说明书使用 <b>${l}</b> 枚 · 余 <b>${u-l}</b> 枚</small>
 </div>
 <div class="proof-window ${s?"sheet-full":i.reverse?"dark":""}${a?" cutting":""}" id="proof-window" tabindex="0" aria-label="查看图案，放大后可拖动" data-zoom="${c}">
   <div style="width:${c*100}%;height:${c*100}%">
    ${s?f0(e,t,n.paperTone):t7(t,i,o,a)}
   </div>
 </div>
 <div class="proof-tools">
   <div class="choice" role="group" aria-label="放大倍数">${[1,2,4].map(p=>Rr("proof-zoom:"+p,p+"×",c===p)).join("")}</div>
   <span>${c>1?"拖动查看局部":s?"按实拍排版":a?"留边估算":o?.film?"细边表示透明底膜":e.layer===1?"箔贴展开图":"干转印轮廓"}</span>
   ${Me("copy","link","复制当前图案链接")}
 </div>
 ${a?e7(o,r):s?n7(e,n):""}
 <p class="proof-caption">${Sf[t]}${t==="A"?"作例另用 1 枚，余 1 枚。":""}</p>
 <div class="proof-catalog">
   <div class="proof-index">
     ${Er.map(p=>`<div class="sheet-label">${p.name}<small>${p.ids.length} 款</small></div><div class="sheet-keys">
     ${p.ids.map(m=>`<button data-action="proof:${m}" aria-label="${Ue(m+" "+yi(m))}" title="${Ue(yi(m))}" aria-pressed="${t===m}">${m}</button>`).join("")}</div>`).join("")}
   </div>
   <div class="proof-sites">
    <div class="sheet-label">${f?"在模型中查看":"未指定贴附位置"}</div>
    ${f||'<p class="fine">J 仅供对照，不计入 91 处说明书标记。</p>'}
    <div class="proof-sources">${pe(ke+"#page="+(e.layer===1?6:12),At("book",14)+" P."+(e.layer===1?10:23),"cite")}
      ${pe(h,"原纸实拍"+At("link",13),"cite")}</div>
   </div>
 </div>
 <p class="fine">三张纸共 46 款、100 枚。贴完说明书指定的 91 枚，余 9 枚。图案与三维模型共用手绘轮廓。箔贴量展开裁线，其余宽度不计底膜。尺寸按原纸旁的刻度估算，未辨清的微字用短笔示意。</p>`}var vi={front:[0,0],left:[90,0],right:[-90,0],side:[90,0],rear:[180,0],top:[0,89.9],bottom:[0,-89.9],hero:[24,9]};function Ir(n,t){return new Dt().makeRotationX(t*lt).multiply(new Dt().makeRotationY(-n*lt))}function ll(n,t,e,i,r){let o=new Dt;return s=>{let a=s.geometry;a.boundingBox||a.computeBoundingBox();let{min:c,max:l}=a.boundingBox,u=o.multiplyMatrices(n,s.matrixWorld).elements,f=(c.x+l.x)*.5,h=(c.y+l.y)*.5,d=(c.z+l.z)*.5,p=(l.x-c.x)*.5,m=(l.y-c.y)*.5,x=(l.z-c.z)*.5,g=u[0]*f+u[4]*h+u[8]*d+u[12],_=Math.abs(u[0])*p+Math.abs(u[4])*m+Math.abs(u[8])*x;if(g+_<t||g-_>e)return!1;let v=u[1]*f+u[5]*h+u[9]*d+u[13],y=Math.abs(u[1])*p+Math.abs(u[5])*m+Math.abs(u[9])*x;return v+y>=i&&v-y<=r}}function ul(n,t,e){let i=n.center,r=Ir(n.yaw,n.pitch).multiply(new Dt().makeTranslation(-i.x,-i.y,-i.z)),o=n.scale;return{matrix:r,scale:o,dx:t/2+n.x,dy:e/2+n.y,w:t,h:e}}function i7(n,t=0,e=0,i=null,r=!1){let o=new Yt,s=Ir(t,e),a=new Dt,c=j(),l=new Yt;n.updateMatrixWorld(!0),n.traverseVisible(f=>{if(!(!f.isMesh||i&&!i(f.userData.p)))if(a.multiplyMatrices(s,f.matrixWorld),r){let h=f.geometry.attributes.position;for(let d=0;d<h.count;d++)o.expandByPoint(c.fromBufferAttribute(h,d).applyMatrix4(a))}else o.union(l.copy(f.geometry.boundingBox).applyMatrix4(a))});let u=o.getCenter(j()).applyMatrix4(s.clone().invert());return{box:o,size:o.getSize(j()),center:u}}function m0(n,t,e,i=[0,0],r=.88,o=[0,0,0,0],s=null,a=!0){let[c,l]=i,[u,f,h,d]=o,{size:p,center:m,box:x}=i7(n,c,l,s,a),g=Math.max(.001,Math.min((e-f-d)/Math.max(.1,p.y),(t-u-h)/Math.max(.1,p.x))*r);return{center:m,x:(u-h)/2,y:(f-d)/2,yaw:c,pitch:l,scale:g,box:x}}function ko(n,t,e,i){let r=t.clone().sub(n.center).applyMatrix4(Ir(n.yaw,n.pitch));return[r.x*n.scale+n.x+e/2,-r.y*n.scale+n.y+i/2,r.z]}function Qs(n,t,e,i,r=1,o=[0,0]){if(i==="rotate"&&(n.yaw=(n.yaw+540-t*.42)%360-180,n.pitch=Y(n.pitch+e*.38,-89.95,89.95)),i==="pan"&&(n.x+=t,n.y+=e),i==="zoom"){let s=n.scale;n.scale=Y(n.scale*r,.12,4e3),n.x=o[0]+(n.x-o[0])*n.scale/s,n.y=o[1]+(n.y-o[1])*n.scale/s}return n}var Ne=n=>n?Ve.find(t=>t.key===n):null;function fl(n){let t=Ot[n.part];t.node.updateWorldMatrix(!0,!1);let e=t.node.matrixWorld,i=j(...n.normal).transformDirection(e),r=j(...n.up).transformDirection(e),o=j(...n.center).applyMatrix4(e),s=Math.atan2(i.x,i.z)/lt,a=Math.asin(Math.min(1,Math.max(-1,i.y)))/lt;return(Math.abs(i.y)>.999||n.id==="く")&&(s=Math.atan2(-r.x*i.y,-r.z*i.y)/lt,a=Math.sign(i.y)*84),n.part==="waist-e15"&&(s=35,a=4),(n.id==="M"||n.id==="N")&&(a=5),n.id==="ア"&&(a=-6),n.id==="イ"&&(a=6),n.id==="ウ"&&(a=5),n.group==="sabers"&&(s=i.z>0?0:180),{center:o,yaw:s,pitch:a}}function g0(n,t,e,i=[0,0,0,0],r=null,o=!1){let{center:s,yaw:a,pitch:c}=fl(n),[l,u,f,h]=i;r&&([a,c]=r);let d=Math.max(o?4.4:11.4,n.width*(o?1.34:1.91));if(!o){if(n.part.endsWith("-f13")&&n.layer===3){d=21;let x=Ot[n.part],g=n.group==="left-arm"?1:-1;s=j(1.48*g,1.32,n.center[2]).applyMatrix4(x.node.matrixWorld)}n.group==="head"&&n.lens&&(d=n.id==="ア"?24.2:12.5),["F","A","G","E"].includes(n.id)&&(d=Math.max(d,n.id==="E"?23.7:32.5))}let p=Math.max(n.height||2.25,d*(o?.43:.47))*(o?1.15:1.36);if(o){let x=Ir(a,c),g=Ot[n.part],_=x.clone().multiply(g.node.matrixWorld),v=j(),y=1/0,b=1/0,S=-1/0,M=-1/0;for(let T of g.node.children){if(T.userData.placement!==n.key)continue;let A=T.geometry.attributes.position;for(let E=0;E<A.count;E++)v.fromBufferAttribute(A,E).applyMatrix4(_),y=Math.min(y,v.x),S=Math.max(S,v.x),b=Math.min(b,v.y),M=Math.max(M,v.y)}y<S&&b<M&&(s.applyMatrix4(x),s.x=.5*(y+S),s.y=.5*(b+M),s.applyMatrix4(x.invert()),d=Math.max(d,(S-y)*1.18),p=Math.max(p,(M-b)*1.16))}let m=Math.max(.01,Math.min((t-l-f)/d,(e-h-u)/p));return{center:s,yaw:a,pitch:c,x:(l-f)/2,y:(u-h)/2,scale:m}}function x0(n){let t=new Set(Ve.map(e=>e.group));for(let e of t){n(e,Ve.find(i=>i.group===e).key);for(let i of Ve)if(i.group===e){let{yaw:r,pitch:o}=fl(i);i.readingAngle=[r,o].map(s=>Math.round(s*10)/10)}}}var ta="left-arm-f13-h";function hl(n,t,e,i,r=["上一版","本次修订"]){let o=t.map(([a,c=""],l)=>`<img draggable="false" src="${a}" alt="${Ue(r[l]+" · "+i)}">${c}`),s=`<div class="comparison-mode" role="group" aria-label="对照方式">${["并排","滑动"].map((a,c)=>`<button type="button" data-action="comparison:${c}" aria-pressed="${n.wipe===!!c}">${a}</button>`).join("")}</div>`;return n.wipe?`<figure class="wipe-figure">
  <div id="wipe-box" style="--divider:${n.divider}%">
    <div class="wipe-first">${o[0]}</div>
    <div class="wipe-final">${o[1]}</div>
    <input id="wipe-range" type="range" min="0" max="100" step="1" value="${n.divider}"
      aria-label="拖动分界线，左侧${r[0]}，右侧${r[1]}" aria-valuetext="${n.divider}% 位置">
    <div class="wipe-line" aria-hidden="true"><span>‹ ›</span></div>
  </div>
  <figcaption><span>${r[0]}</span><span>拖动分界线</span><span>${r[1]}</span></figcaption>
 </figure>${s}`:`<div class="${e}">${o.map((a,c)=>`<figure>${e.startsWith("pair-images")?`<div class="pair-frame">${a}</div>`:a}<figcaption>${r[c]}</figcaption></figure>`).join("")}</div>${s}`}var y0={"1":[715,518,174,145,541,227,18005],"2":[640,540,485,164,512,204,912],"3":[660,576,270,94,312,130,1400],"4":[640,540,314,316,350,323,50],"5":[640,540,291,310,327,317,56],"6":[720,520,440,305,479,324,191],"7":[720,520,438,378,472,385,54],"8":[720,520,219,440,255,453,95],"9":[618,745,366,460,389,480,150],"10":[618,745,404,457,427,482,137],"11":[717,387,109,158,149,167,69],"12":[656,558,369,291,426,346,738],"13":[717,387,564,188,604,197,70],"14":[661,502,130,364,194,423,900],"15":[717,387,523,320,570,326,60],"16":[656,558,120,138,158,157,178],"17":[661,502,434,191,478,211,212],"18":[699,542,309,314,324,344,94],"19":[720,520,391,359,401,383,51],"20":[640,550,440,228,482,264,232],"21":[606,568,343,434,379,450,222],"22":[606,568,226,434,262,451,221],"23":[606,568,389,89,428,103,76],"24":[606,568,176,89,215,103,78],"25":[684,414,324,192,344,200,22],"26":[618,745,292,542,326,576,265],"27":[684,414,233,131,482,251,9125],"28":[684,414,310,112,504,189,4219],"29":[692,487,298,268,382,302,641],"30":[661,526,422,178,444,186,38],"31":[661,526,278,149,329,166,174],"32":[661,526,250,364,283,380,88],"33":[540,535,128,102,163,122,164],"34":[540,535,349,348,388,368,111],"35":[684,414,150,108,454,165,6630],"36":[684,414,272,178,464,249,4122],"37":[684,414,184,79,434,206,9253],"38":[692,487,310,268,394,302,636],"39":[661,526,217,178,239,186,38],"40":[661,526,332,149,383,166,174],"41":[661,526,378,364,411,380,80],"42":[540,535,377,102,412,122,165],"43":[540,535,152,347,191,369,108],"44":[713,452,493,88,530,100,43],"45":[550,872,361,117,374,123,14],"46":[550,872,234,122,268,134,74],"47":[557,794,289,652,310,669,130],"48":[550,872,297,539,317,553,70],"49":[550,872,165,771,197,790,85],"50":[557,794,310,107,346,120,76],"51":[713,452,183,88,217,100,49],"52":[550,872,175,117,190,123,18],"53":[550,872,285,122,316,133,77],"54":[557,794,247,652,268,670,133],"55":[550,872,233,539,253,553,68],"56":[550,872,352,771,385,790,84],"57":[557,794,211,107,247,120,82],"58":[684,414,286,378,327,387,250],"59":[684,414,198,309,237,322,88],"60":[684,414,474,332,520,344,92],"61":[684,414,410,327,452,340,80],"62":[692,471,293,309,316,331,163],"63":[692,471,337,304,359,331,165],"64":[684,414,461,172,478,179,19],"65":[684,414,343,164,386,183,127],"66":[684,414,357,378,398,387,249],"67":[684,414,447,309,485,322,81],"68":[684,414,164,332,211,343,90],"69":[684,414,233,327,274,339,76],"70":[684,414,206,173,223,178,15],"71":[684,414,298,164,341,183,120],"72":[698,566,179,111,220,127,88],"73":[698,566,307,147,321,173,78],"74":[698,566,558,210,599,227,87],"75":[698,566,434,180,448,206,74],"76":[684,414,202,120,281,192,1582],"77":[684,414,408,120,486,192,1597],"78":[684,414,291,248,345,278,314],"79":[676,487,477,358,538,395,644],"80":[676,487,138,358,199,395,637],"81":[676,487,280,98,396,129,828],"82":[540,730,319,532,338,550,66],"83":[684,414,214,212,378,239,1900],"84":[684,414,267,218,505,234,1900],"85":[684,426,397,308,531,347,1349],"86":[820,416,450,140,522,152,367],"87":[820,430,281,143,385,158,513],"88":[820,430,145,139,168,166,121],"89":[676,462,146,335,235,349,304],"90":[669,483,335,325,442,368,490],"91":[669,483,227,325,334,368,492]};var v0={"1":[715,518,186,146,532,226,21249],"2":[640,540,463,161,489,204,982],"3":[660,576,270,79,313,119,1605],"4":[640,540,286,321,336,331,218],"5":[640,540,306,315,356,325,230],"6":[720,520,432,306,485,329,324],"7":[720,520,439,378,471,385,115],"8":[720,520,216,440,255,454,219],"9":[618,745,363,455,392,484,308],"10":[618,745,400,454,430,483,213],"11":[717,387,110,157,148,167,140],"12":[656,558,360,284,453,345,1119],"13":[717,387,565,187,603,197,141],"14":[661,502,100,357,204,422,1372],"15":[717,387,523,319,570,326,124],"16":[656,558,117,133,161,160,417],"17":[661,502,431,185,481,215,489],"18":[699,542,306,312,328,350,156],"19":[720,520,388,358,403,389,102],"20":[640,550,442,230,481,262,350],"21":[606,568,339,432,385,461,687],"22":[606,568,221,432,266,461,686],"23":[606,568,386,110,425,121,151],"24":[606,568,180,110,218,122,160],"25":[684,414,315,202,344,217,140],"26":[618,745,302,555,336,595,388],"27":[684,414,254,145,536,262,9941],"28":[684,414,307,104,518,175,4294],"29":[692,487,292,254,387,305,1596],"30":[661,526,425,165,447,175,84],"31":[661,526,270,147,335,168,441],"32":[661,526,238,372,280,398,223],"33":[540,535,124,115,161,141,325],"34":[540,535,339,379,387,407,321],"35":[684,414,134,72,518,142,10272],"36":[684,414,261,163,468,239,4212],"37":[684,414,204,100,488,215,10115],"38":[692,487,305,254,400,305,1599],"39":[661,526,214,165,236,175,86],"40":[661,526,326,147,391,168,450],"41":[661,526,381,372,423,398,216],"42":[540,535,379,115,416,141,325],"43":[540,535,153,379,201,407,315],"44":[713,452,460,92,499,107,173],"45":[550,872,328,101,352,109,65],"46":[550,872,203,116,236,131,153],"47":[557,794,254,655,275,679,223],"48":[550,872,265,534,294,553,185],"49":[550,872,125,765,160,789,178],"50":[557,794,249,101,290,123,159],"51":[713,452,214,92,253,107,170],"52":[550,872,198,101,222,109,64],"53":[550,872,314,116,347,131,159],"54":[557,794,282,655,303,679,219],"55":[550,872,256,534,285,553,185],"56":[550,872,390,765,425,789,177],"57":[557,794,267,101,308,123,163],"58":[684,414,221,379,265,402,691],"59":[684,414,140,309,170,321,137],"60":[684,414,312,338,347,351,133],"61":[684,414,271,334,301,346,129],"62":[692,471,227,299,260,332,424],"63":[692,471,278,300,313,332,286],"64":[684,414,406,118,431,126,67],"65":[684,414,273,149,318,182,256],"66":[684,414,420,379,464,402,696],"67":[684,414,514,309,544,321,131],"68":[684,414,337,338,372,351,132],"69":[684,414,383,334,413,346,134],"70":[684,414,253,118,278,126,68],"71":[684,414,366,149,411,182,251],"72":[698,566,177,92,214,108,123],"73":[698,566,308,134,326,161,157],"74":[698,566,572,196,610,211,127],"75":[698,566,437,167,456,195,154],"76":[684,414,169,114,267,204,2226],"77":[684,414,417,114,515,204,2227],"78":[684,414,287,247,359,281,541],"79":[676,487,485,342,537,390,1056],"80":[676,487,139,342,191,390,1062],"81":[676,487,281,96,395,130,973],"82":[540,730,315,507,337,525,93],"83":[684,414,260,163,457,195,2732],"84":[684,414,183,170,468,188,2498],"85":[684,426,346,244,484,280,929],"86":[820,416,370,138,461,153,607],"87":[820,430,306,141,438,161,803],"88":[820,430,144,138,171,168,141],"89":[676,462,415,370,516,384,503],"90":[669,483,243,131,371,188,1765],"91":[669,483,298,131,426,188,1758],"92":[539,913,158,376,262,396,809]};var _0=["glass","helmet","face","helmet-right","helmet","cockpit","cockpit","cockpit","rear","rear","chest-high","right-vent","chest-high","bearing","chest-high","right-vent","bearing","hatch-side","cockpit","pack","pack-right","pack-left","pack-right","pack-left","waist","rear","right-armor","right-rear","right-top","upper-right","upper-right","upper-right","hand","hand","left-armor","left-armor","mark","shoulder-top","upper-left","upper-left","upper-left","hand-left","hand-left","thighs","leg","leg","calf-right","leg","leg","calf-right","thighs","leg-left","leg-left","calf","leg-left","leg-left","calf","heel","foot","foot","foot","arch","arch","foot","heel","cuff","foot-left","foot-left","foot-left","foot-left","cuff","fighter","fighter","fighter","fighter","rudder-other","rudder","seat","window","window","window","shield","reverse-gun","rifle","payload","tube","bazooka","bazooka","magazine","saber-right","saber-print","guard"];var pl=n=>It[n.group].name,ea=n=>Ot[n.part].code,dl=n=>n.normalize("NFKC").toUpperCase().replace(/[.\-_\s・]/g,""),qi=n=>String(n).padStart(2,"0"),Af="https://ameblo.jp/bunny-says/entry-12653402119.html",b0=n=>n.layer===1?[6,10]:[12,23],s7={こ:"TO JETTISON CANOPIES RESCUE",な:"GROUND 接地"};function kr(n){let t=n.query.trim().normalize("NFKC").split(/\s+/).map(dl).filter(Boolean);return Ve.filter((e,i)=>n.filter!=="all"&&e.layer!==Number(n.filter)?!1:t.every(r=>/^#\d{1,2}$/.test(r)?Number(r.slice(1))===i+1:/^[A-Z]$/.test(r)?r===e.id:r!=="X4"&&/^[A-Z]\d+$/.test(r)?ea(e)===r.replace(/^([A-Z])0+/,"$1"):[e.id,ea(e),s7[e.id]||"",e.location,Ot[e.part].name,e.name,pl(e),Co[e.layer],e.group].some(o=>dl(o).includes(r))))}function M0(n){return`<div class="pane-title"><h2>贴纸核对</h2><span class="count"><b>${Ve.length}</b> 处</span>${Me("collapse","collapse","收起侧栏","panel-collapse",18)}</div>
 <div class="search">${At("search",18)}<input id="query" type="text" autocomplete="off" spellcheck="false" aria-label="搜索标记编号、清单序号、零件或文字" maxlength="64" value="${Ue(n.query)}" placeholder="搜 H、し、F13 或 #36"/>${Me("clear","x","清空搜索","clear-search",15)}<kbd>/</kbd></div>`}function w0(n){return`<div class="mark-filters">${["全部","箔贴","标记贴","干转印","作例"].map((t,e)=>{let i=e?String(e):"all";return`<button data-action="ink-filter:${i}" aria-pressed="${n.filter===i}">${t}</button>`}).join("")}</div>`}function S0(n){let t="",e=kr(n);return e.length?(n.query||n.filter!=="all"?`<div class="mark-hits">找到 ${e.length} 处${mt("ink-clear","清除筛选")}</div>`:"")+'<div class="mark-list">'+e.map(r=>{let o=r.group!==t?`<h4>${r.example?"作例加贴 · ":""}${pl(r)}</h4>`:"";return t=r.group,o+`<button class="mark-row" data-action="mark:${r.key}" aria-pressed="${r.key===n.mark}">
     <span class="stamp layer-${r.layer}" title="${Co[r.layer]} · #${qi(Ve.indexOf(r)+1)}">${r.id}</span><span class="row-info"><strong>${r.name}</strong>
     <small><b>${ea(r)}</b> · ${r.location}</small></span>${At("next",15)}</button>`}).join("")+"</div>":`<div class="mark-nothing">${At("search",24)}<p>${dl(n.query.trim())==="J"?"第 23 页没有给 J 指定贴放位置。":"这个范围内没有匹配的标记。"}</p>${dl(n.query.trim())==="J"?mt("proof:J","查看 J 的组合图案","primary"):""}${mt("ink-clear","查看全部","soft")}</div>`}function T0(n){let t=Ne(n.mark),[e,i]=b0(t);return`<div class="mark-foot">
   <div>${mt("locate:"+t.part,At("cube",15)+"查看 "+ea(t))}${t.example?pe(Af,At("book",15)+"实拍"):pe(ke+"#page="+e,At("book",15)+"P."+i)}${Me("copy","link","复制这处标记的链接","",16)}</div>
   <section class="mark-actions">${mt("modal:prints",At("zoomIn",16)+"印花放大","soft")}${mt("modal:recheck",At("compare",16)+"修订对照","soft")}</section>
 </div>`}function A0(n){let t=Ne(n.mark),[e,i]=b0(t);return`<h1><b class="stamp layer-${t.layer}">${t.id}</b><span>${t.name}</span>${Me("modal:prints","zoomIn","放大查看 "+t.id+" 的印花轮廓","proof-launch",16)}</h1><div class="mark-meta"><span>${pl(t)} · ${ea(t)} · ${t.location}</span></div>
  <div class="mark-source">${t.example?pe(Af,At("book",13)+" 实拍"):pe(ke+"#page="+e,At("book",13)+" P."+i)}<i></i>${Co[t.layer]} · #${qi(Ve.indexOf(t)+1)}${n.peel?"<b>已揭下</b>":""}</div>`}function Ef(n){let t=kr(n),e=t.findIndex(o=>o.key===n.mark),i=e<0?"—":qi(e+1),r=(o,s,a)=>`<button data-action="ink-toggle:${o}" aria-pressed="${!!n[o]}">${At(s,17)}${a}</button>`;return`<div class="mark-nav"><button title="上一处（[）" aria-label="上一处标记" data-action="ink-step:prev" ${t.length?"":"disabled"}>${At("prev",19)}</button>
 ${mt("expand","<b>"+i+"</b> / "+qi(t.length),"mark-no","展开标记清单")}
 <button title="下一处（]）" aria-label="下一处标记" data-action="ink-step:next" ${t.length?"":"disabled"}>${At("next",19)}</button></div>
 <i></i>${r("context","focus",n.context?"近看":"定位")}${r("peel",n.peel?"eye":"blind",n.peel?"贴回":"揭下")}${r("macro",n.macro?"zoomOut":"zoomIn",n.macro?"近看":"特写")}
 ${Me("reset","reset","恢复核对视角","ink-reset",18)}`}var Cf=[["left-armor","左肩正面","left-arm-f13-h","左肩的 B 加宽到面板宽度的约 88%。H 的锚徽位于 102 左侧，WHITE BASE 紧靠数字上沿。"],["mark","左肩背面","left-arm-f13-i","从背后看，画面左侧是机体左肩。这里用 I，正面才是 B 与 H。两面文字分别朝外。"],["right-armor","右肩正面","right-arm-f13-i","I 分成 RX-78-2 和 GUNDAM 两行，下方两行小字按疏密简化。同一枚图案也出现在左肩背面。"],["face","头部箔贴","head-c4-ア","ア 沿着鼻梁弯折，左右金色小面改为五边形。イ 和 ウ 各自贴合前后摄影机的透明件。"],["rifle","步枪侧面","rifle-k20-f","枪口朝左能读到 F 的 BEAM RIFLE 与右端框线。K20 的三条纵槽与开窗由塑件本身形成。"],["reverse-gun","步枪另一侧","rifle-k20-a","从枪口朝右的一面看，K20 上是白色 E.F.S.F.。同一件上的两种干转印分别跟随各自的外表面。"],["payload","下挂燃烧弹","napalm-g14-e","E 只在 G14 的这一面。锚徽在左，SUPER 位于 NAPALM X4 上方。"],["bazooka","火箭筒","bazooka-d1-g","筒口朝左看 D1 上的 G。C 的白色锚徽位于 K19，D 的 X4 放在弹仓下缘。"],["tube","火箭筒另一侧","bazooka-d1-b","筒口朝右的一面改为 B 的深色 E.F.S.F.。两侧弹仓开槽属于塑件。"],["shield","盾牌背面","shield-d22-ち","D22 的 ひ 和 ふ 分居左右，ち 在观察窗下，て 位于滑轨一侧。背面的加强筋和滑窗按塑件处理。"],["fighter","核心战机","core-a12-た","外翼顶面各有一处 NO STEP，白色发射舱盖用 く。折叠时各标记跟随所属外壳。"],["rudder","垂直尾翼","core-a8-n","M、N 分居 A8 两面。锚徽和 E.F.S.F. 交换位置，两边的 WB 都正读。"],["pack","背包底部","backpack-g10-の","G10 背面的铭牌与侧面的黄色 DANGER 分开。重新对齐铭牌边线，避开凸起件。"],["foot","脚掌外侧","right-foot-a15-さ","前掌与脚跟用同向边标，脚尖为 つ。按图只在右前掌内侧保留黄色标记。"],["helmet","头盔侧后","head-d19-え","后摄影机的窄红箔贴在 C5 上，灰色双行 え 贴在 D19 外侧。头盔的通风口保留内壁。"],["cockpit","胸部与腹部","chest-b8-l","从机体左侧看，进气口外侧是 L，右侧是 K。两枚带有 DANGER 的折角逐面贴合到转角处。蓝色舱盖左侧还有上下箭头。"],["upper-left","上臂外侧","left-arm-f10-そ","按右臂另标 せ 的说明，左臂贴 そ。圆点在 CAUTION 左侧，另一边的字仍正读。"],["hand","手背与前臂","right-arm-g3-す","手背有白色三行 す。上方的 き 在前臂后侧，黑色方孔为独立的凹陷。"],["calf","小腿后上缘","left-leg-e5-あ","背视图的左腿为 あ，右腿为 い。两枚上指箭头靠近机体中线，CAUTION 位于外侧。"],["cuff","脚踝背面","left-foot-f2-い","背视图左脚踝用 い，右脚踝用 あ，箭头都朝外。上方两枚小腿贴的箭头朝内。两侧红色后跟都有黄色 DANGER 标记 う。"],["rear","后腰挂孔","waist-e14-ね","后腰的 ね 改成两道相扣的折线和 CAUTION。红色腹甲上并列的 ぬ 与 な 分别为 E 形标和接地符号。"],["right-rear","右肩背面","right-arm-f13-h","背视图右侧只有 H。白色肩甲背面的 102 紧靠锚徽，不加正面用的 E.F.S.F.。"],["glass","眼框与面罩","head-c4-ア","眼框在鼻梁折角处连成一片。眼下的红色来自 A19，面罩上的两道开槽由 D17 形成。"],["barrel","步枪枪口","rifle-k20-f","K1 枪口的四个开槽、枪管短槽及环纹都属于塑料件。K20 护罩侧面才有 F 和 A。"],["magazine","弹仓下沿","bazooka-k8-d","白色 X4 和左侧三行短字落在第五条开槽下方。右侧没有重复的 X4。"],["shell-open","下挂组件拆开","napalm-g14-e","两组 G12 先滑出再分开。G14 的阶梯接口与前盖咬合，E 转印紧贴筒壁。"],["window","观察窗下方","shield-d22-ち","从盾背看，WINDOW 左边为上下双头箭头。两枚红色箭头朝向各自的挂钩。"],["reverse","肩背总览","right-arm-f13-h","第 23 页的正视图和背视图都是画面左边为 I，右边为 H。对照机体本身，右肩背面是 102，左肩背面是 GUNDAM。"],["shoulder-top","肩甲顶面","left-arm-f13-く","两侧 F13 各有一枚 く，三角朝肩甲外缘。两旁短槽属于塑料件，揭下 く 后保留。"],["saber-print","收纳时的剑柄","sabers-d3-2-お","剑柄装入背包时，末端的 お 朝前，落在末端环槽与三道平行环槽之间。核对视角按收纳方向摆放，两支剑柄分别贴标。"],["guard","盾面作例","shield-a17-a","A17 盾面的白色 E.F.S.F. 只见于作例。新版把它独立到作例层，默认的说明书贴法仍保留红色空白。"],["seat","核心战机座舱","core-b1-こ","透明舱盖和外框沿同一轨道开合。侧面 こ 的黄箭头细节可在贴纸特写中查看。"],["waist","前裙甲","waist-e15-し","E15 侧面有一枚灰色 CAUTION。A26 被按下时，H17 上的横槽会露出来。"],["leg","右腿装甲","right-leg-f12-き","膝下 F12 正面的三角指向上方。脚踝外侧的 そ 在 CAUTION 左边留出带缺口的圆环。"],["helmet-right","头盔右后方",xe[3].key,"右侧 D20 后方只有两行灰色微字。下方的横槽是头盔上的凹槽，揭下贴纸后仍在。"],["chest-high","前胸俯视",xe[14].key,"两枚白色双行 か 靠近领口两侧。机体左边的进气口上缘还要贴 O，右侧的字样是 A.RAY。"],["right-vent","右肩轴与进气口",xe[11].key,"机体右侧是 K。折角的两端朝向胸前，三行小字在 DANGER 下方。肩轴后方另有白色的 は。"],["bearing","左肩轴与进气口",xe[16].key,"B7 上的两支白色箭头向内相对，中间留有窄缝。前方 B8 的折角是 L。"],["hatch-side","舱门右侧",xe[17].key,"B4 两侧壁各贴一枚白色上下箭头 と。舱盖升起时，CAUTION 与箭头会一起上移。"],["pack-right","背包右侧",xe[20].key,"右侧的 う 位于喷口上方，黄色 DANGER 下有一行更窄的小字。右侧剑座上贴 か。"],["pack-left","背包左侧",xe[21].key,"左侧剑座上的 か 保留两行白字。下方的黄色警告贴纸沿背包侧面倾斜。"],["right-top","右肩甲顶面",xe[28].key,"机体右肩上的 く 和左肩成对，向下的小三角朝外侧，左右两端各有缺口。"],["upper-right","右臂肘部",xe[30].key,"F10 外侧的圆点在 CAUTION 右侧，前缘是红色双行标记 お。下方 E1 上的箭头位于字组左侧。"],["hand-left","左前臂与手背",xe[41].key,"E2 背面的 き 朝上，两道折边之间有两组微字。手背 G4 上的 す 采用白色。"],["thighs","大腿后方",xe[43].key,"大腿背面各贴一枚灰色 CAUTION。左侧由 F8 承载，右侧由 F6 承载。"],["leg-left","左腿装甲",xe[54].key,"左侧大腿与胫甲外侧分别有一枚 せ。膝甲尖端下方的 き 朝上，左右两端留有缺口。"],["calf-right","右小腿后方",xe[49].key,"右侧小腿的 い 靠近腿肚上缘，近脚踝处 F9 上的红框 に 中空，框下有两行字组。"],["arch","右前掌内侧",xe[61].key,"黄色 E 形的 ぬ 靠近脚尖，接地符号 な 靠近后跟。说明书只在右前掌内侧标出这一组。"],["heel","右踝后方",xe[64].key,"右踝白甲 F2 改回右边带箭头的 あ，红色后跟 A16 上是黄色 DANGER。两处标记各自随塑件移动。"],["foot-left","左脚外侧",xe[68].key,"左前掌和后跟外侧使用左指的 け，脚尖另用 つ。白色踝甲前缘是红色的 お。"],["rudder-other","垂尾另一面",xe[75].key,"机鼻朝右时可见垂尾的 M。锚徽居左，E.F.S.F. 位于右侧，WB 在下方。"],["saber-right","右侧剑柄",xe[89].key,"机体右侧的剑柄也有一枚红色双行标记 お。圆周上的线条跟随剑柄末端弯曲。"]],Dr=Cf.concat(xe.map(({part:n,id:t,key:e},i)=>{let r=Ot[n],o=qi(i+1),s=n.endsWith("-foot-f2")?"第 23 页背视图中，左脚踝贴 い，右脚踝贴 あ。这一对的箭头靠近脚踝外侧。":"";return["print-"+o,"#"+o+" "+r.code+" · "+t,e,s+Sf[t]]})),Pr=Cf.length;function na(n){let t=xe.findIndex(e=>e.key===n);return t<0?0:Pr+t}function Lo(n){let t=_0[n-1];return Cf.findIndex(e=>e[0]===t)}function a7(n,t){let e=(t?v0:y0)[n];if(!e)return"";let[i,r,o,s,a,c]=e,l=o-12,u=s-12,f=a+12,h=c+12,d=`M${l+10} ${u}H${l}v10 M${f-10} ${u}H${f}v10 M${l+10} ${h}H${l}v-10 M${f-10} ${h}H${f}v-10`;return`<svg aria-hidden="true" class="pair-focus" viewBox="0 0 ${i} ${r}"><path d="${d}"/><path d="${d}"/></svg>`}function E0(n){let t=Dr[n.recheck]?n.recheck:0,[e,i,r,o]=Dr[t],s=t>=Pr,a=!s&&Lo(n.fromPrint)===t?n.fromPrint:0,c=a?xe[a-1].key:r,l=Ne(c),u=s?t-Pr:t,f=s?xe.length:Pr,h=v=>(s?Pr:0)+(u+v+f)%f,d=(v,y,b)=>`<span class="pair-label">${v}<small>${b}</small></span><div class="pair-menu">${Dr.slice(y,y+b).map(([,S],M)=>mt("ink-pair:"+(M+y),S,M+y===t?"on":"")).join("")}</div>`,p=s||a?`<span class="pair-owner">${a?"#"+qi(a)+" · ":""}${pl(l)} · ${l.location}</span>`:"",m=s?"ink-scene:"+(u+1):"ink-pair:"+na(c),x=s?"查看装配部位":a?"返回 #"+qi(a)+" 特写":"贴纸特写",g=s?"两版各以承载件为基准固定相机，隐去其他图案。":"两版使用固定机位。",_=l.example?"上一版没有这处加贴。新版显示作例模式。":"";return`<div class="pair-bar">
 <details class="pair-pick"><summary aria-label="选择对照部位或贴标编号"><strong>${i}</strong><span>${qi(u+1)} / ${f}</span>${At("down",15)}</summary>
 <div class="pair-index">${d("装配部位",0,Pr)}${d("逐处贴标",Pr,xe.length)}</div></details>
 <div class="pair-turn">${mt("ink-pair:"+h(-1),"上一组","soft")}${mt("ink-pair:"+h(1),"下一组","soft")}</div></div>
 ${hl(n,["old-","new-"].map((v,y)=>[Kn(v+e,"review"),a7(a,y)]),"pair-images "+(s?"ink-detail":""),i)}
 <p>${p}${o}</p>
 <div class="callouts">${mt("mark:"+c,At("focus",16)+"在模型中查看","primary")}${mt("proof:"+l.id,At("zoomIn",16)+"印花放大","soft")}${mt(m,x,"soft")}${mt("copy",At("link",15)+"复制对比链接","soft")}</div>
 <p class="fine">${a?"橙色角标标出当前印花的位置。":""}${g}两图均以本版灯光和材质渲染。${_}色值和尺寸由实拍估算。未辨清的微字按行分组示意。</p>
 <div class="callouts">${pe(ke+"#page="+(l.layer===1?6:12),At("book",14)+"万代说明书","cite")}${pe("https://www.dalong.net/reviews/mg/m111/m111_p.htm",At("link",14)+"同版细节实拍","cite")}${pe(l.example?Af:"https://schizophonic9.com/re9/mg_gundamver2.html",At("link",14)+(l.example?"盾面作例":"贴纸表与素组"),"cite")}</div>`}var Rf=[];function it(n,t,e,i,r,o,s={}){let{wall:a="seam",floor:c="iron",radius:l=Math.min(i,r)*.22,reach:u=.44,through:f=!1,profile:h=null}=s;n.updateMatrix();let d=ae(...t,...e),p=d.clone().invert().multiply(n.matrix),m=n.geometry,x=m.attributes.position,g=m.attributes.normal,_=[],v=[],y=[],b=[],S=h||c7(i,r,l),M=S.map(([rt,O],W)=>{let[K,ot]=S[(W+1)%S.length],J=Math.hypot(ot-O,K-rt);return Et=>((Et.y-O)*(K-rt)-(Et.x-rt)*(ot-O))/J}),T=(rt,O,W,K)=>{let ot=W/(W-K);return{uv:rt.uv.clone().lerp(O.uv,ot),p:rt.p.clone().lerp(O.p,ot),n:rt.n.clone().lerp(O.n,ot).normalize()}},A=(rt,O)=>{if(!rt.length)return[[],[]];let W=[],K=[],ot=rt.at(-1),J=O(ot.uv);for(let Et of rt){let gt=O(Et.uv);if(Math.abs(gt)<1e-7&&(gt=0),Math.abs(J)<1e-7&&(J=0),J*gt<0){let H=T(ot,Et,J,gt);W.push(H),K.push(H)}gt>=0&&W.push(Et),gt<=0&&K.push(Et),ot=Et,J=gt}return[W,K]},E=j(),C=j(),R=rt=>{let O=rt[0];for(let W=2;W<rt.length;W++){let K=rt[W-1],ot=rt[W];E.subVectors(K.p,O.p).cross(C.subVectors(ot.p,O.p)).lengthSq()<1e-17||(_.push(O.p.x,O.p.y,O.p.z,K.p.x,K.p.y,K.p.z,ot.p.x,ot.p.y,ot.p.z),v.push(O.n.x,O.n.y,O.n.z,K.n.x,K.n.y,K.n.z,ot.n.x,ot.n.y,ot.n.z))}},D=(rt,O)=>{let W=m.index?m.index.getX(O):O;rt.p.fromBufferAttribute(x,W),rt.n.fromBufferAttribute(g,W),rt.uv.copy(rt.p).applyMatrix4(p)},k=Array.from({length:3},()=>({p:j(),n:j(),uv:j()})),[U,G,Z]=k.map(rt=>rt.uv),ht=S.map(rt=>rt[0]),tt=S.map(rt=>rt[1]),at=Math.min(...ht)-1e-6,et=Math.max(...ht)+1e-6,nt=Math.min(...tt)-1e-6,Q=Math.max(...tt)+1e-6,St=s.stations||[[1,1,1]],bt=(rt,[O,W,K])=>{let ot=rt.uv;return j(ot.x*O,ot.y*W,ot.z*(1-K)-K*o).applyMatrix4(d)},Ft=rt=>bt(rt,St.at(-1)),Xt=rt=>rt.uv.clone().applyMatrix4(d),Ht=(rt,O,W,K)=>rt.push(O.x,O.y,O.z,W.x,W.y,W.z,K.x,K.y,K.z),Pt=0;for(let rt=0;rt<(m.index||x).count;rt+=3){let O=k;if(D(O[0],rt),D(O[1],rt+1),D(O[2],rt+2),Math.min(U.z,G.z,Z.z)>u||Math.max(U.z,G.z,Z.z)<-u||Math.max(U.x,G.x,Z.x)<at||Math.min(U.x,G.x,Z.x)>et||Math.max(U.y,G.y,Z.y)<nt||Math.min(U.y,G.y,Z.y)>Q||M.some(J=>J(U)<-1e-7&&J(G)<-1e-7&&J(Z)<-1e-7)){R(O);continue}let W=O,K=[],ot;for(let J of M)if([W,ot]=A(W,J),ot.length>=3&&K.push(ot),W.length<3)break;if(W.length<3||W.some(J=>J.uv.z>u||J.uv.z<-u)){R(O);continue}for(let J of K)R(J);for(let J=2;J<W.length;J++){let Et=W[0],gt=W[J-1],H=W[J],X=gt.uv.clone().sub(Et.uv).cross(H.uv.clone().sub(Et.uv)).z;Pt+=Math.abs(X)*.5,!f&&Math.abs(X)>1e-10&&Ht(b,Ft(Et),Ft(X>0?gt:H),Ft(X>0?H:gt))}for(let J=0;J<W.length;J++){let Et=W[J],gt=W[(J+1)%W.length];if(!(Et.p.distanceToSquared(gt.p)<1e-14)&&M.some(H=>Math.abs(H(Et.uv))<3e-7&&Math.abs(H(gt.uv))<3e-7)){let H=Xt(Et),X=Xt(gt);for(let _t of St){let Mt=bt(Et,_t),Bt=bt(gt,_t);Ht(y,H,X,Mt),Ht(y,X,Bt,Mt),H=Mt,X=Bt}}}}let Vt=new se;Vt.setAttribute("position",new qt(_,3)),Vt.setAttribute("normal",new qt(v,3)),n.geometry=Vt;function ne(rt,O){if(!rt.length)return;let W=new se;W.setAttribute("position",new qt(rt,3)),W.computeVertexNormals(),s.softWall&&rt===y&&(W=Nn(W,Math.PI*.43)),He(n.parent,O,W)}ne(b,c),ne(y,a);let zt=S.reduce((rt,[O,W],K)=>{let[ot,J]=S[(K+1)%S.length];return rt+(O*J-W*ot)/2},0);return Rf.push({center:t,width:i,height:r,depth:o,coverage:Pt/zt}),Math.abs(Pt/zt-1)>.001&&console.warn("Pocket bounds",t,Pt/zt),n}function c7(n,t,e,i=4){let r=n/2,o=t/2;return e=Math.min(e,r*.999,o*.999),[[r-e,o-e],[-r+e,o-e],[-r+e,-o+e],[r-e,-o+e]].flatMap(([s,a],c)=>Array.from({length:i+1},(l,u)=>{let f=(c+u/i)*Math.PI*.5;return[s+e*Math.cos(f),a+e*Math.sin(f)]}))}var vt=(n,t,e)=>n+(t-n)*e,Te=(n,t,e)=>n.map((i,r)=>vt(i,t[r],e)),Rt=n=>Array.from({length:n+1},(t,e)=>e/n);function ce(n,t=3,e=.48){let i=(o,s)=>Math.hypot(...o.map((a,c)=>a-s[c])),r=(o,s,a)=>{let c=n[a-1]??o,l=n[a+2]??s,u=i(o,s),f=e*2*u/(u+i(c,o)||1),h=e*2*u/(u+i(l,s)||1);return Rt(t).slice(0,-1).map(d=>o.map((p,m)=>{let x=1-d;return vt(p,s[m],d*d*(3-2*d))+d*x*(x*f*(s[m]-c[m])-d*h*(l[m]-p))}))};return n.slice(0,-1).flatMap((o,s)=>r(o,n[s+1],s)).concat([n.at(-1)])}var C0=n=>n[0].map((t,e)=>n.map(i=>i[e])),If=(n,t,e)=>C0(C0(n).map(i=>ce(i,t,e)));function pt(n,t,e,{flip:i=!1,back:r,hole:o=()=>!1,wall:s=t,inner:a=t,flat:c=!1,smoothSides:l=!1}={}){let u=e.length,f=e[0].length;if(f<2||u<2||e.some(A=>A.length!==f))throw Error("Invalid panel grid");let h=typeof r=="function"?e.map((A,E)=>A.map((C,R)=>r(C,E,R))):r,d=[],p=[],m=[],x=[],g=(A,E)=>A>=0&&E>=0&&A<u-1&&E<f-1&&!o(A,E),_=(A,E)=>A*f+E,v=(A,E,C,R,D,k)=>k?A.push(E,D,R,E,R,C):A.push(E,C,R,E,R,D),y=e.flat(),b=h?.flat(),S=(A,E)=>v(l&&Math.abs(E-A)===f?p:d,A,A+y.length,E+y.length,E,i);for(let A=0;A<u-1;A++)for(let E=0;E<f-1;E++){if(!g(A,E))continue;let C=_(A,E),R=C+1,D=C+f,k=D+1;v(m,C,D,k,R,i),h&&(v(x,C,D,k,R,!i),g(A,E-1)||S(C,D),g(A+1,E)||S(D,k),g(A,E+1)||S(k,R),g(A-1,E)||S(R,C))}let M=(A,E,C,R)=>{let D=new se;D.setAttribute("position",new qt(A.flat(),3)),D.setIndex(E);let k=R?D:D.toNonIndexed();return k.computeVertexNormals(),He(n,C,k)},T=M(y,m,t,!c);return h&&(T.lining=M(b,x,a,!c),d.length&&M(y.concat(b),d,s,!1),p.length&&M(y.concat(b),p,s,!0)),T}function yt(n,t,e,i,r,o=40){let s=j(...i).normalize(),a=j(0,0,1).applyQuaternion(new Tn().setFromUnitVectors(j(0,1,0),s)),c=j().crossVectors(s,a),l=Array.from({length:o},(g,_)=>a.clone().multiplyScalar(Math.cos(_*2*Math.PI/o)).addScaledVector(c,Math.sin(_*2*Math.PI/o))),u=r.slice(1).map(([g,_],v)=>{let[y,b]=r[v];return new dt(_-b,y-g).normalize()}),f=(g,_)=>_&&g.dot(_)>.62?g.clone().add(_).normalize():g,h=[],d=[],p=[];function m([g,_],v){let y=h.length/3,b=g===0?1:o;for(let S=0;S<b;S++){let M=l[S],T=j(...e).addScaledVector(s,_).addScaledVector(M,g),A=s.clone().multiplyScalar(v.y).addScaledVector(M,g?v.x:0).normalize();h.push(T.x,T.y,T.z),d.push(A.x,A.y,A.z)}return y}for(let g=0;g<u.length;g++){let _=u[g],v=m(r[g],f(_,u[g-1])),y=m(r[g+1],f(_,u[g+1])),b=!r[g][0],S=!r[g+1][0];for(let M=0;M<o;M++){let T=(M+1)%o;b||p.push(v+M,v+T,y+(S?0:M)),S||p.push(y+M,v+(b?0:T),y+T)}}let x=new se;return x.setAttribute("position",new qt(h,3)),x.setAttribute("normal",new qt(d,3)),x.setIndex(p),He(n,t,x)}function fn(n,t,e){let{index:i,attributes:{position:r}}=n.geometry,o=l=>j().fromBufferAttribute(r,i?i.getX(l):l),s=[],a=(l,u)=>{let f=[],h=[],d=l.at(-1),p=u(d);for(let m of l){let x=u(m);if(x*p<0){let g=d.clone().lerp(m,p/(p-x));f.push(g),h.push(g)}x>=0&&f.push(m),x<=0&&h.push(m),d=m,p=x}return[f,h].filter(m=>m.length>=3)};for(let l=0;l<(i||r).count;l+=3){let u=[[o(l),o(l+1),o(l+2)]];for(let f of t)u=u.flatMap(h=>h.every(d=>f(d)<=0)||h.every(d=>f(d)>=0)?[h]:a(h,f));for(let f of u){let h=f.map(d=>e(d.clone()).toArray());for(let d=2;d<h.length;d++)s.push(...h[0],...h[d-1],...h[d])}}let c=new se;return c.setAttribute("position",new qt(s,3)),c.computeVertexNormals(),n.geometry=c,n}var Pf=11.316;function R0(n){let t=(o,s)=>yt(n,o,[0,0,0],[0,1,0],s,48),e=[-5.422,-.982,1.021,3.027],i=[[0,-6.585],[1.268,-6.585],[1.432,-6.565],[1.546,-6.487],[1.628,-6.37],[1.658,-6.17],[1.666,-5.719],[1.711,-5.63],[1.899,-5.558]];for(let o of e){let s=o===e[0]?1.905:1.924;i.push([s,o-.087],[s-.034,o-.051],[s-.093,o-.045]),t("white",i),t("off",[[s-.093,o-.045],[s-.126,o-.034],[s-.126,o+.036],[s-.093,o+.045]]),i=[[s-.093,o+.045],[s-.021,o+.053],[1.918,o+.087]]}let r=t("white",[...i,[1.934,17.952],[1.912,17.985],[1.871,18.016]]);it(r,[0,Pf,1.927],[0,0,0],1.066,3.947,.882,{radius:.152,wall:"ceramic",floor:"off",stations:[[.898,.968,.066],[.863,.949,.934],[.772,.911,1]]}),w(n,"white",0,16.253,-1.919,1.231,3.351,.182,.083),t("off",[[1.871,18.016],[1.854,18.051],[1.86,18.132],[1.925,18.162]]),t("white",[[1.925,18.162],[2.46,18.163],[2.573,18.204],[2.634,18.388],[2.637,21.126],[2.601,21.294],[2.489,21.396],[2.135,21.436],[2.063,21.508],[2.054,22.806],[2.018,22.934],[1.97,22.983],[1.569,22.998],[1.53,23.084],[1.508,26.025],[1.465,26.117],[1.393,26.16],[1.116,26.16]]),t("ceramic",[[1.116,26.16],[1.065,26.128],[1.049,26.017],[1.047,22.314],[.984,22.241],[0,22.24]]),xt(n,"お","收纳时朝前的剑柄末端",[0,-3.098,-1.919],[0,180,180],{wrapX:1.918})}var I0=159.462,ml=5.784,l7=45;function P0(){let n=Gt("sabers");for(let t of P){let e=n("D3",[t*9,-17,0],{side:t>0?"左":"右",joint:"端部窄孔套在背包剑座上，拔出后可接 SB1-1 或 D23"});R0(e);let i=n("SB1-1",[t*16,19,1],{side:t>0?"左":"右",effect:!0,joint:"透明粉红刃，根部圆销插入 D3。远端细长，末端有很小的圆角"});yt(i,"beam",[0,0,0],[0,1,0],[[0,22.528],[.768,22.528],[.92,22.744],[.964,25.91],[.973,26.201],[1.183,26.34],[1.723,26.839],[2.022,27.392],[2.198,27.923],[2.313,28.647],[2.348,29.722],[2.312,31.044],[2.237,32.111],[2.02,34.394],[1.903,36.441],[1.702,43.751],[1.558,54.568],[1.327,80.964],[1.049,113.624],[.698,157.862],[.694,158.522],[.629,158.809],[.436,159.051],[.247,159.151],[0,159.181]],40)}}var D0=(n=3)=>{let t=n===3?0:l7*lt,e=(n*120+18.4)*lt;return j(Math.sin(t)*Math.sin(e),Math.cos(t),Math.sin(t)*Math.cos(e))};function u7(n){let t=(i,r)=>yt(n,i,[0,0,0],[0,1,0],r,44),e=[[0,22.565],[.762,22.565],[.946,22.781],[.946,26.218],[1.46,26.226],[1.639,26.312],[1.727,26.489]];for(let i=1;i<6;i++){let r=26.226+i*22.178;t("white",[...e,[1.754,r-.137],[1.731,r-.088],[1.684,r-.066]]),t("off",[[1.684,r-.066],[1.662,r-.041],[1.662,r+.044],[1.684,r+.07]]),e=[[1.684,r+.07],[1.733,r+.096],[1.754,r+.126]]}t("white",[...e,[1.743,152.826],[1.81,152.912],[1.764,153.268],[1.718,153.558],[1.655,153.839],[1.655,158.913],[1.514,159.054],[0,159.054]])}function f7(n){let t=[0,I0,0],e=(o,s,a)=>Rt(a).map(c=>o+(s-o)*c).map(c=>[ml*Math.cos(c*lt),ml*Math.sin(c*lt)]),i=n("C7",[0,-8,-5],{effect:!0,joint:"透明球靠长柄一侧。中央通孔朝向 D23，端面的小台阶对准前半球"});yt(i,"crystal",t,[0,-1,0],[[4.914,.061],[5.562,.061],[5.742,.11],...e(1.89,70.73,24),[1.826,5.452],[1.762,5.376],[1.762,.185],[1.831,.071],[2.495,.071],[2.543,.179],[2.543,3.886],...Rt(16).map(o=>[4.933*Math.cos((51-49.9*o)*lt),4.933*Math.sin((51-49.9*o)*lt)]),[4.914,.061]],60),i=n("C6",[0,8,5],{effect:!0,joint:"透明球带孔一侧。顶孔接 C9，其余三个孔按等角间距接 C8"});let r=yt(i,"crystal",t,[0,1,0],[[0,.072],[5.583,.072],[5.74,.122],...e(1.925,87.45,36),[0,ml]],72);yt(i,"crystal",t,[0,1,0],[[4.64,-.67],[4.777,-.67],[4.856,-.582],[4.856,.112],[4.633,.112],[4.64,-.67]],48);for(let o=0;o<4;o++){let s=o===3,a=D0(o),c=j(...t).addScaledVector(a,ml),l=s?2.536:1.936;it(r,c.toArray(),[s?-90:-45,o*120+18.4,0,"YXZ"],l,l,s?3.94:2.448,{profile:kt(l,l,2,36),reach:.504,wall:"crystal",floor:"crystal",softWall:!0,stations:[[.951,.951,.036],[.945,.945,.938],[.895,.895,1]]})}}var h7=n=>n?{radius:2.545,stem:1.013,root:2.164,waist:12.76,length:31.395,tip:.732}:{radius:1.963,stem:.794,root:3.602,waist:10.392,length:17.619,tip:.64};function d7(n,t){let e=t===3,i=t*120+18.4,r=$(n,[0,I0,0],[e?0:45,i,0],"YXZ"),{radius:o,stem:s,root:a,waist:c,length:l,tip:u}=h7(e);yt(r,"crystal",[0,0,0],[0,1,0],[[0,a],[s-.11,a],[s,a+.11],[s,5.934],[0,5.934]],28);let f=$(r,[0,0,0],[0,e?25.98:7.34,0]),h=(d,p,m=.063)=>{let x=p*m,g=p-x;return[[g,x],[x,g],[-x,g],[-g,x],[-g,-x],[-x,-g],[x,-g],[g,-x]].map(([_,v])=>[_,d,v])};rn(f,"facet",[h(5.86,o*.578),h(6.059,o*.621),h(c-.083,o),h(c+.12,o),h(l-.187,u),h(l-.053,u*.956),h(l,u*.837)],11)}function k0(){let n=Gt("javelin");u7(n("D23",[0,-22,0],{joint:"长柄凹槽等距，短销接一支 D3，长销插入 C7"})),f7(n);for(let t of[3,0,1,2]){let e=n(t===3?"C9":"C8",D0(t).multiplyScalar(t===3?23:15).toArray(),{effect:!0,joint:t===3?"主刃菱形截面沿长轴，底销对准 C6 顶孔":"保留短刃的定位销。菱形截面外侧有四道极窄倒角"});d7(e,t)}}var p7=35,m7=4.392,gl=11.437,Df=n=>{let t=Math.min(n/5,1)*90*lt,e=Y((n-19)/15)*162.55*lt,i=61*lt;return j(-Math.sin(i)*Math.sin(e),-Math.sin(t)*Math.cos(e),Math.cos(t)+Math.cos(i)*Math.sin(e))};function g7(){let n=[],t=j(0,0,17.615),e=j(1,0,0);for(let i=0;i<=p7+1;i++){let r=Df(i);i&&(t.addScaledVector(Df(i-.5),m7),e.applyQuaternion(new Tn().setFromUnitVectors(Df(i-1),r)));let o=i%2?e.clone().cross(r):e.clone(),s=o.clone().cross(r);n.push({mid:t.clone(),axis:r,across:o,perp:s})}return n}var x7=({mid:n,axis:t,across:e,perp:i},r)=>({mid:n.clone().addScaledVector(t,r),axis:t.clone(),across:i.clone(),perp:e.clone().negate()}),y7={mid:j(0,0,13.242),axis:j(0,0,1),across:j(0,1,0),perp:j(1,0,0)},kf=g7(),Lr=x7(kf.at(-1),4.339),L0=Lr.mid.clone().addScaledVector(Lr.axis,15.334);function Lf(n,t,e=!1,i=!1){let{mid:r,axis:o,across:s,perp:a}=t,c=i?1.239:1.334,l=i?2.65:2.745,u=i?.821:1.049,f=i?.421:e?.501:.454,h=[],d=(y,b,S,M=1)=>h.push([y,b,Math.cos(S),Math.sin(S),M]);e&&(d(c,.071,0,.867),d(c,.152,0));for(let y=0;y<4;y++){let b=(y===0||y===3?1:-1)*(c-u),S=(y<2?1:-1)*(l-u);for(let M of Rt(6)){let T=(y+M)*Math.PI/2;d(b+u*Math.cos(T),S+u*Math.sin(T),T)}}e&&(d(c,-.152,0),d(c,-.071,0,.867));let p=[],m=[],x=[],g=10,_=h.length;if(h.forEach(([y,b,S,M,T],A)=>{let E=r.clone().addScaledVector(s,y).addScaledVector(o,b),C=s.clone().multiplyScalar(S).addScaledVector(o,M);for(let R=0;R<g;R++){let D=R*2*Math.PI/g,k=C.clone().multiplyScalar(Math.cos(D)).addScaledVector(a,Math.sin(D));p.push(...E.clone().addScaledVector(k,T*f).toArray()),m.push(...k.toArray());let U=A*g+R,G=A*g+(R+1)%g,Z=(A+1)%_*g;(!e||A<_-1)&&x.push(U,Z+R,G,Z+R,Z+(R+1)%g,G)}}),e)for(let y of[0,_-1]){let b=p.length/3,S=o.clone().multiplyScalar(y?1:-1);p.push(...p.slice(y*g*3,(y+1)*g*3));for(let M=0;M<g;M++)m.push(S.x,S.y,S.z);for(let M=2;M<g;M++)y?x.push(b,b+M,b+M-1):x.push(b,b+M-1,b+M)}let v=new se;return v.setAttribute("position",new qt(p,3)),v.setAttribute("normal",new qt(m,3)),v.setIndex(x),He(n,i?"graphite":"gun",v)}function v7(n){let t=(a,c)=>yt(n,a,[0,0,0],[0,0,1],c,40),e=t("graphite",[[0,-12.727],[1.38,-12.727],[1.611,-12.6],[1.601,-6.8],[1.579,-2.65],[1.581,2.82],[1.617,7.75],[1.6,7.869],[1.494,7.937]]);it(e,[-1.585*Math.cos(21*lt),-1.585*Math.sin(21*lt),-.096],[0,-90,21,"ZXY"],4.108,1.045,.922,{radius:.121,wall:"graphite",floor:"iron",stations:[[.971,.887,.061],[.949,.846,.948],[.933,.776,1]]}),t("iron",[[1.494,7.937],[1.41,8.024],[1.411,8.244],[1.49,8.294]]),t("graphite",[[1.49,8.294],[1.594,8.379],[1.632,8.472],[1.63,10.609],[1.579,10.753],[1.391,10.882],[.704,10.93],[.643,11.038],[.656,11.591],[.524,11.734],[0,11.734]]),Lf(n,y7,!1,!0);let i=[[-15.184,0],[-14.977,.798],[-11.019,8.395],[-10.198,10.124],[-9.436,10.497],[-8.674,10.281],[-7.016,9.107],[-6.021,8.093],[-6.135,7.938],[-8.392,8.368],[-8.996,8.31],[-9.514,7.547],[-10.544,4.382],[-11.738,1.03],[-12.05,0]],r=(a,c)=>i.concat(i.slice(1,-1).reverse().map(([l,u])=>[l,-u])).map(([l,u])=>[a*(1-.036*Math.abs(u)),u*(1-c*.014),l+c*(l<-14?.573:l<-10.8?-.516:0)]),o=$(n,[0,0,0],[0,0,-90]),s=[[-1.538,1],[-1.31,.491],[0,0],[1.31,.491],[1.538,1]].map(([a,c])=>r(a,c).map(([l,u,f])=>[-u,l,f]));rn(o,"graphite",s,22)}var N0=n=>{let t=n===8?-90:n===9?90:n<4?25.568:-25.568,e=n===8||n===9?0:n*90+(n<4?27.77:72.77);return[-t,e,0,"YXZ"]},F0=n=>{let[t,e]=N0(n);return t*=-lt,e*=lt,j(Math.sin(e)*Math.cos(t),Math.sin(t),Math.cos(e)*Math.cos(t))},U0=new Dt().makeBasis(Lr.across,Lr.axis.clone().negate(),Lr.perp.clone().negate());function _7(n){let t=e=>F0(e).transformDirection(U0);for(let e of P){let i=n(e>0?"HM-1-4":"HM-1-5",Lr.axis.clone().multiplyScalar(-e*15).toArray(),{joint:"锤体赤道接缝垂直于接栓，环状止口朝向另一半球。两半编号朝向按外形推定"}),r=$(i,L0.toArray());r.quaternion.setFromRotationMatrix(U0);let o=yt(r,"graphite",[0,0,0],[0,e,0],[[0,.056],[11.151,.056],[11.336,.078],[11.411,.176],...Rt(34).map(s=>s*(Math.PI/2-.064)+.032).map(s=>[gl*Math.cos(s),gl*Math.sin(s)]),[0,gl]],76);e>0?yt(r,"iron",[0,0,0],[0,1,0],[[9.251,-.926],[9.923,-.925],[10.049,-.713],[10.057,.198],[9.206,.214],[9.251,-.926]],56):it(o,[0,-.056,0],[-90,0,0],20.48,20.48,1.234,{profile:kt(20.48,20.48,2,56),reach:.13,wall:"iron",floor:"graphite"});for(let s of e<0?[4,5,6,7,8]:[0,1,2,3,9]){let a=s===9?6.776:7.962;it(o,F0(s).multiplyScalar(gl).toArray(),N0(s),a,a,4.845,{profile:kt(a,a,2,40),reach:.894,wall:"iron",floor:"iron",softWall:!0,stations:[[.976,.976,.029],[.974,.974,.245],[.934,.934,.268],[.466,.466,.268],[.428,.428,.3],[.423,.423,1]]})}}for(let e=0;e<10;e++){let i=t(e),r=n(e===9?"HM-1-2":"HM-1-1",i.clone().multiplyScalar(14.978).toArray(),{joint:e===9?"锤顶接栓穿过独立接环":"圆柱底销插入锤体的两级沉孔，锥底留一圈窄缝"});yt(r,"graphite",L0.toArray(),i.toArray(),e===9?[[0,7.168],[.998,7.168],[1.232,7.392],[1.234,10.355],[2.821,10.365],[3.112,10.467],[3.145,10.764],[3.113,11.263],[3.022,11.439],[2.102,12.475],[1.914,12.619],[.867,12.691],[.82,13.242],[0,13.242]]:[[0,7.107],[1.196,7.107],[1.421,7.427],[1.427,10.387],[3.422,10.387],[3.642,10.52],[3.689,10.681],[3.703,10.943],[3.665,11.071],[3.517,11.243],[.394,15.272],[.241,15.384],[.124,15.425],[0,15.437]],44),e===9&&Lf(r,Lr,!1,!0)}}function B0(){let n=Gt("hammer");_7(n),v7(n("HM-1-3",[0,3,-14],{joint:"锚形柄带有手掌卡槽，末端穿接环"}));let t=n("POM",[0,-9,9],{joint:"塑料链整条选取。按实拍估计 35 环，走向是固定展示姿势"});kf.forEach((e,i)=>{let r=i===0||i===kf.length-1;Lf(r?n("POMlink",[0,i?15:-12,i?9:-3],{joint:"独立接环，窄缝朝外。无流道编号"}):t,e,r)})}var te="white",Ff="ceramic";function hn(n,t,e=18,i=te,r=2){let o=t.map(([s,a,c,l,u=l,f=2])=>[s,l,u,c,a,f]);return Qt(n,i,ce(o,r,.366),{n:e,smooth:56})}function xl(n,t,e,i,r){let o=j(...t),s=j(...e).sub(o),a=s.length(),c=$(n,t);c.quaternion.setFromUnitVectors(j(0,1,0),s.normalize()),hn(c,[[0,0,0,1.8*i],[.28*a,0,0,2.06*i],[.68*a,0,0,1.066*(i+r)],[a,0,0,2*r]],14)}function O0(n,t,e,i){let r=$(n,[t,0,0],[0,e,0]);hn(r,[[.028,0,.414,1.021,2.178,2.744],[.081,0,.426,1.081,2.241,2.734],[.191,0,.443,1.101,2.277,2.498],[.336,0,.392,1.036,2.152,2.237],[.484,0,.22,.994,1.793],[.716,0,.047,.974,1.332],[1.021,0,-.024,.955,1.166],[1.433,0,-.062,i?1.081:.928,1.024]])}function yl(n,t,e=0){let i=$(n,t,[0,e,0]);hn(i,[[-.41,.014,.063,.347,.481],[-.256,0,0,.647,.811],[.032,0,-.012,.714,.822],[.337,.032,.021,.571,.669],[.452,.047,-.011,.428,.549]],14);for(let r=0;r<3;r++)Wt(i,te,.11,-.256+r*.172,.301,.227,.117,.134,9);Zt(i,te,[-.247,.187,.186],[-.204,-.089,.327],.147,.137,12)}function b7(n){let t=$(n,[0,12.682,.053],[-1,6,0]);hn(t,[[.228,0,.221,1.44,1.414],[.474,0,.142,1.921,1.973],[1.057,0,.018,2.446,2.252],[1.695,0,-.057,2.492,2.316],[2.196,0,-.054,2.267,2.221],[2.519,0,-.014,1.724,1.766],[2.762,0,.011,.911,1.014],[2.835,0,.046,.298,.287]],22);let e=Rt(20).map(i=>{let r=(i-.5)*2.715,o=Math.sin(r),s=Math.cos(r);return[[1.199*o,1.827+.053*s,.104+1.177*s],[1.187*o,1.949+.098*s,.079+1.166*s],[1.131*o,2.083+.078*s,.045+1.059*s]]});pt(t,te,e,{back:([i,r,o])=>[.91*i,r-.031,o-.096]}),hn(t,[[.552,0,1.027,.539,.447],[.663,0,.928,1.14,.804],[.935,0,.874,1.868,.964],[1.477,0,.788,2.154,1.081],[1.881,0,.742,2.234,.925]],19,Ff),hn(t,[[.179,0,.665,.573,.629],[.342,0,.788,1.248,.908,2.573],[.554,0,.871,1.552,.913,2.493],[.69,0,.888,1.424,.822,2.419]],15);for(let i of P)F(t,te,1.142*i,1.283,-.084,.429,.25,"x",.429,18),Zt(t,te,[i*1.077,1.217,.281],[i*.623,.526,1.119],.134,.142,12)}function z0(n){let t=$(n,[-12.66,0,0]);hn(t,[[7.678,0,0,1.742,1.399],[8.278,0,0,2.785,1.837],[9.045,0,-.019,2.586,1.773],[9.817,0,0,2.476,1.676],[10.536,0,0,2.462,1.77],[11.669,0,.124,3.313,2.106],[12.277,0,.157,3.552,1.895],[12.62,0,.114,2.598,1.736],[12.771,0,.083,1.749,1.46]],20),F(t,te,0,12.946,.12,.789,.921,"y",.791,20),F(t,Ff,0,12.729,.065,.985,.198,"y",.998,22),b7(t),hn(t,[[9.12,0,.056,2.944,1.963,2.57],[9.21,0,.011,3.117,2.198,2.75],[9.71,0,.015,3.101,2.219,2.756],[9.782,0,.03,2.891,1.973,2.554]],16),w(t,te,0,9.437,1.151,.794,.593,.19,.091);for(let e of P){let i=[[.242,9.733,.871],[.196,10.63,.901],[.222,11.846,1.123],[.768,12.429,.85]];for(let l=1;l<i.length;l++)Zt(t,te,...[i[l-1],i[l]].map(([u,f,h])=>[u*e,f,h]),.082,.083,10);w(t,te,e*1.335,9.477,.424,.888,.953,1.051,.192),Zt(t,te,[.067*e,10.344,-.754],[1.363*e,12.286,-.578],.124,.163,11);let r=e>0?1.21:-.796;hn(t,[[.947,r,0,.927,1.124],[2.182,e>0?1.141:-.842,-.053,.991,1.15],[3.143,e>0?1.052:-.815,-.114,1.061,1.287],[4.853,e*.834,.024,.964,1.081],[5.286,e*.817,.065,1.053,1.176],[6.734,e*.711,.036,1.205,1.285],[8.221,e*.673,.036,1.389,1.679],[8.938,e*.663,.029,1.412,1.461]]),O0(t,r,e>0?56:-9,!1);let o=[1.414*e,12.014,.126],s=e<0?[-2.548,10.135,.261]:[2.115,10.065,.295],a=e<0?[-1.542,9.523,1.257]:[2.745,8.238,.601];xl(t,o,s,.588,.423),xl(t,s,a,.464,.318),Wt(t,te,...o,.611,.646,.647,14),Wt(t,te,...s,.467,.466,.478,13);let c=j(...s).lerp(j(...a),.894);Zt(t,te,c.toArray(),a,.457,.463,14)}w(t,te,-1.351,8.448,.215,.796,1.943,.994,.161,[0,0,2.7]),yl(t,[-1.058,9.378,1.357],-7),yl(t,[2.871,7.953,.574],17),Zt(t,te,[2.912,7.839,.516],[3.563,6.692,.575],.324,.224,12),Wt(t,te,3.563,6.692,.575,.22,.216,.221,12),Zt(t,te,[2.909,7.721,.611],[2.626,7.191,.705],.247,.114,12)}function M7(n){let t=$(n,[0,12.645,.021],[-5,-6,0]);hn(t,[[.32,0,.531,.549,.672],[.41,0,.439,.913,.994],[.647,0,.191,1.52,1.572],[1.061,0,.19,1.745,1.721],[1.617,0,.101,1.792,1.791],[2.098,0,.024,1.422,1.494]],20),hn(t,[[.763,0,-.383,1.441,1.096],[1.021,0,-.334,1.929,1.298],[1.537,0,-.137,2.152,1.684],[2.055,0,.047,2.053,1.943],[2.442,0,.089,1.426,1.531],[2.602,0,.059,.738,.837],[2.641,0,.046,.287,.447]],21);for(let e=0;e<12;e++){let i=Math.PI*e/6,r=Math.sin(i),o=Math.cos(i),s=$(t,[.765*r,1.78+.146*o,.844*o+.093],[r*19,i*180/Math.PI,14*Math.cos(3.8*i)]);Wt(s,te,0,0,0,.376,.548+Math.sin(9.63*i)*.066,.322,14)}for(let e of P)Wt(t,te,e*.798,.933,.039,.166,.264,.205,11),Zt(t,te,[e*.12,1.224,1.015],[e*.547,1.317,.911],.07,.074,9);Wt(t,te,0,.977,1.012,.132,.226,.17,14),Wt(t,te,0,.683,.971,.206,.051,.06,10)}function H0(n){let t=$(n,[12.66,0,0]);hn(t,[[7.538,0,0,1.931,1.366],[7.882,0,0,2.753,1.758],[8.557,0,-.014,2.779,1.824],[9.113,0,0,2.656,1.78],[9.672,0,-.021,2.697,1.834],[10.888,0,.026,2.971,1.937],[11.812,0,.045,3.276,2.029],[12.122,0,.059,3.321,1.735],[12.52,0,.043,1.713,1.334]]),w(t,te,0,8.974,.497,2.624,.413,1.165,.137),w(t,te,.013,8.963,1.024,.592,.397,.243,.069),F(t,te,0,12.658,.042,.599,1.129,"y",.629,16),M7(t);for(let i of P){let r=.625*i;hn(t,[[1.013,r,.029,1.298,1.438,2.276],[1.146,r,.014,1.376,1.421,2.328],[1.721,r,0,1.254,1.392],[3.481,.615*i,-.058,1.202,1.328],[4.888,.614*i,.056,1.088,1.248],[5.338,.62*i,.086,1.141,1.282],[7.573,.676*i,.024,1.399,1.533],[8.498,.658*i,.041,1.452,1.64]]),O0(t,r,i*45,!0),hn(t,[[8.415,.942*i,.187,1.103,1.718,2.831],[8.699,.936*i,.196,1.082,1.854,2.831],[10.139,.91*i,.163,1.006,1.88,2.763],[11.437,1.016*i,.173,1.202,1.909,2.769],[11.997,1.036*i,.174,1.187,1.715,2.651],[12.365,.731*i,.064,1.021,1.261]],15),w(t,te,.959*i,11.066,1.092,.721,.763,.146,.051),w(t,te,.959*i,11.402,1.126,.782,.207,.158,.029),w(t,te,.47*i,9.881,1.079,.14,2.323,.139,.041,[0,0,-i*2.663]),st(t,te,[[.211,12.056],[.53,11.529],[1.013,12.299],[.713,12.989]].map(([l,u])=>[l*i,u]),.719,.506,.055),w(t,te,1.472*i,12.064,.047,.751,.343,1.618,.093,[0,0,-17.01*i]);let o=[i*1.499,11.693,.071],s=i<0?[-1.839,9.996,.074]:[2.128,10.092,.279],a=i<0?[-1.797,8.246,.471]:[1.685,9.373,1.552];xl(t,o,s,.61,.514),xl(t,s,a,.563,.459),Wt(t,te,...o,.62,.651,.752,15),Wt(t,te,...s,.555,.527,.54,14);let c=j(...s).lerp(j(...a),.676);Zt(t,te,c.toArray(),a,.597,.586,16)}let e=$(t,[1.131,10.435,1.463],[4,-5,1.439]);w(e,te,0,0,0,.773,2.398,1.836,.083),w(e,Ff,0,.048,.056,.599,2.329,1.841,.048);for(let i of P)w(e,te,.344*i,0,0,.095,2.454,1.938,.024);yl(t,[1.228,9.164,1.789],22),yl(t,[-1.802,7.827,.553],-8)}function w7(n){let t=Ct(n,"graphite",on(5.131,5.144,.083),3.658,6.506,.134);for(let i of P){for(let r of P)for(let o=0;o<2;o++)it(t,[r*1.372,1.979+o*3.011,i*2.572],[0,90-90*i,0],1.198,1.909,.969,{wall:"iron",floor:"carbon",radius:.08,reach:.209,stations:[[.94,.973,.099],[.885,.936,1]]});w(n,"graphite",0,3.815,i*2.604,1.822,6.709,.832,.088),w(n,"gun",0,3.776,i*2.952,.388,6.38,.301,.057)}N(n,"graphite",[[-4.191,6.887],[-4.338,7.226],[-4.173,9.314],[-3.472,12.279],[-2.397,12.279],[-2.263,11.819],[-2.638,11.454],[-3.018,9.306],[-2.763,8.342],[2.763,8.342],[3.018,9.306],[2.638,11.454],[2.263,11.819],[2.397,12.279],[3.472,12.279],[4.173,9.314],[4.338,7.226],[4.191,6.887]],0,6.631,.14);for(let i of P){let r=N(n,"graphite",[[i*4.251,7.103],[i*4.442,7.679],[i*4.366,9.55],[i*3.555,12.322],[i*3.097,12.219],[i*3.165,10.908],[i*3.54,8.247]],0,5.883,.142);it(r,[0,9.015,i*4.472],[0,i===1?0:180,0],1.07,1.07,.237,{wall:"graphite",floor:"iron",radius:.532,reach:.218}),F(n,"graphite",0,9.015,i*4.265,.356,.121,"z",.359,28),w(n,"graphite",0,7.679,3.511*i,5.086,1.312,.519,.179)}}function S7(){let n=Gt("accessories");w7(n("H19",[0,-8,-4],{joint:"上端开口卡在胯下，下方带筋的方榫接入另售的展示支架 1。仅展示转接件"})),z0(n("D5",[-12,3,6],{joint:"独立的白色站姿驾驶员，右手屈肘，左臂斜垂。按板件轮廓推定编号"})),H0(n("D24",[12,3,6],{joint:"独立的白色站姿人偶，穿短夹克，左臂夹住文件夹。按板件轮廓推定编号"}))}function V0(){P0(),k0(),B0(),S7()}var vl=[0,3.125,6.623],Uf=[0,-4.207,-12.474],Fo=[-5.936,10.54,-25.384],T7=-38.2,Cn=10.54;function A7(n){let t=n("D1",[0,0,-12],{joint:"后筒插进 K19，右侧开口朝向 K5"}),e=[[-67.048,3.33],[-64.606,3.33],[-64.471,4.617],[-62.952,4.617],[-62.878,4.563],[-62.658,4.563],[-62.571,4.617],[-52.56,4.619],[-37.384,4.619],[-26.824,4.617],[-19.49,4.617],[-12,4.616],[-5.116,4.616],[-4.976,4.423],[.068,4.423]],i=Rt(56).map(o=>o*Math.PI*2),r=o=>e.map(([s,a])=>i.map(c=>[(a-o)*Math.cos(c),Cn-(a-o)*Math.sin(c),s]));pt(t,"white",r(0),{back:r(.922),inner:"ceramic",hole:(o,s)=>o===9&&s>=24&&s<32}),N(t,"white",[[-45.085,6.432],[-40.154,2.202],[-36.266,2.795],[-35.13,6.234],[-34.435,6.331]],0,6.692,.104),w(t,"white",0,6.548,-52.724,4.542,1.172,21.615,.154);for(let o of P){for(let a of P)w(t,"ceramic",o*4.576,Cn+.631*a,-62.751,.133,.398,.701,.056);xt(t,o>0?"G":"B",o>0?"筒口朝左的一面":"筒口朝右的一面",[o*4.619,10.54,o>0?-29.468:-34.207],[0,90*o,0],{wrapY:4.617})}}function E7(n){let[t,e,i]=Fo,r=n("K5",[-7,5,-6],{inside:!1,joint:"内侧方舌嵌入 D1 上的长孔，叉耳容纳 K9 竖销"});w(r,"graphite",-3.988,e,-23.161,1.318,2.689,6.716,.329);for(let o of P)V(r,"gun",t,e+1.647*o,i,1.209,.679,.669,"y",28),w(r,"gun",-5.33,e+1.676*o,-22.201,1.966,.671,4.563,.164);r=n("K9",[-13,5,-6],{inside:!1,joint:"绕 K5 轴销翻出，接后腰方孔",motion:[ct("bazClip",Fo,"y",-90)]}),F(r,"iron",t,e,i,.617,4.036,"y",.616,32),F(r,"gun",t,e,i,1.022,2.366,"y",1.02,32),w(r,"graphite",t,e,i+2.326,1.789,2.39,4.981,.164),w(r,"iron",t,e,i+4.857,2.32,2.438,2.744,.137)}function C7(n){let t=n("D2",[0,0,25],{joint:"前筒插进 K19 前端，开口端略向外扩"}),e=$(t,[0,Cn,0],[90,0,0]);Qt(e,"white",[[.236,8.791,8.791],[9.81,8.791,8.791],[10.02,9.365,9.365],[12.026,9.381,9.381],[40.973,9.298,9.298],[46.61,9.37,9.37],[50.91,9.683,9.683],[53.522,10.156,10.156],[55.441,10.641,10.641],[55.693,10.694,10.694],[55.889,10.53,10.53]],{n:56,wall:.964}),V(t,"ceramic",0,Cn,16.242,3.39,3.01,29.681,"z",40)}function R7(n){let t=n("K7",[0,0,-31],{inside:!1,joint:"十道浅槽朝外，内腔套在 K6 上"}),e=$(t,[0,Cn,0],[90,0,0]),i=Qt(e,"gun",[[-97.615,9.963,9.963],[-97.458,10.243,10.243],[-90.502,10.251,10.251],[-89.811,10.127,10.127],[-89.622,9.79,9.79],[-89.425,8.59,8.59],[-85.693,7.11,7.11],[-83.822,7.059,7.059],[-83.466,6.91,6.91]],{n:60,wall:1.012});for(let r=0;r<10;r++){let o=r*36*lt;it(i,[5.124*Math.sin(o),-94.349,5.124*Math.cos(o)],[0,36*r,0],.937,4.968,.281,{radius:.351,wall:"iron",floor:"graphite",reach:.38})}t=n("K6",[0,-4,-22],{inside:!1,joint:"六枚导流片插入 K7 的后部内孔"}),V(t,"iron",0,Cn,-93.992,3.914,3.23,5.896,"z",48);for(let r=0;r<6;r++){let o=$(t,[0,Cn,-93.967],[0,0,60*r]);w(o,"graphite",0,1.724,0,.583,3.354,4.552,.088)}F(t,"iron",0,Cn,-93.572,.834,5.253,"z",.875,32),F(t,"graphite",0,Cn,-87.03,1.702,8.712,"z",1.473,32)}function I7(n){let t=n("K22",[0,-11,3],{inside:!1,joint:"卡在 D1 下方，长边沿后筒延伸，短边靠近弹仓"});N(t,"gun",[[-64.044,5.517],[-64.133,-1.617],[-63.154,-1.877],[-62.816,-1.646],[-62.408,3.391],[-46.794,3.39],[-40.641,-2.576],[-40.436,-2.61],[-40.432,.771],[-45.803,5.616],[-63.33,5.646]],0,7.157,.138);for(let e of[-58.368,-49.833])w(t,"iron",0,4.294,e,7.21,.846,.635,.089)}function G0(n,t,e,i){let r=i*.497;return[1,-1].flatMap(o=>Rt(6).map(s=>[n+o*((e-i)*.5+r*Math.sin(s*Math.PI)),t-o*r*Math.cos(s*Math.PI)]))}function P7(n){let t=n("K21",[-6,-10,-8],{inside:!0,joint:"从后侧推入 K8 弹仓"});for(let s=0;s<5;s++){let a=4.951-4.442*s,c=-85.097+s*1.141,l=17.683-s*1.141;F(t,"graphite",0,a,c+l/2,1.886,l,"z",1.886,36),V(t,"iron",0,a,c+.12,1.973,1.655,1.132,"z",32),F(t,"alloy",0,a,c+.031,1.616,.394,"z",1.618,32),F(t,"graphite",0,a,c-.213,.721,.201,"z",.609,28)}w(t,"iron",0,-3.842,-68.217,4.253,21.028,2.622,.243),t=n("K8",[0,-16,-3],{inside:!1,joint:"左侧下缘印 X4，五条逐渐收短的圆头凹槽位于两侧"});let e=Array.from({length:5},(s,a)=>G0(-75.282+.555*a,4.99-a*4.442,12.318-a*1.108,1.586)),i=[[-64.913,11.244],[-66.521,12.618],[-82.503,12.618],[-85.798,7.929],[-86.024,6.832],[-80.008,-17.529],[-79.726,-17.84],[-67.469,-17.84],[-66.797,-17.46],[-65.097,-15.633],[-64.837,-15.121]],r=[[-66.537,6.824],[-67.653,8.128],[-80.868,8.178],[-81.956,5.138],[-77.378,-16.233],[-68.127,-16.233],[-66.537,-14.398]],o=[[-66.408,6.907],[-67.593,8.257],[-80.976,8.31],[-82.092,5.139],[-77.473,-16.369],[-68.047,-16.369],[-66.408,-14.445]];for(let s of P){N(t,"gun",i,s*4.587,1.712,.103,[o]),N(t,"graphite",r,s*4.908,.721,.072,e),N(t,"iron",r,s*4.428,.25,.032);for(let c=0;c<5;c++)N(t,"carbon",G0(-75.282+.555*c,4.99-c*4.442,12.333-c*1.108,1.601),s*4.589,.106,.029);let a=N(t,"gun",i,s*3.932,.612,.063);V(t,"gun",s*5.422,10.083,-67.432,1.097,.742,.174,"x",32),F(t,"iron",s*5.463,10.083,-67.432,.684,.113,"x",.651,32),s>0&&xt(t,"D","弹仓左侧下缘",[5.269,-14.991,-72.711],[0,90,0],{base:["graphite"],depth:.166})}N(t,"graphite",[[-66.426,6.814],[-66.711,-15.431],[-68.093,-17.71],[-67.293,-17.688],[-64.967,-14.867],[-65.071,6.812]],0,8.113,.15),w(t,"gun",0,-17.082,-73.604,8.899,1.586,11.71,.26);for(let s=0;s<5;s++)w(t,"iron",0,2.761-s*4.442,-84.596+1.14*s,7.413,.279,1.238,.071,[-6,0,0]);$i($(t,[0,Cn,0],[90,0,0]),"gun",[[-83.342,10.312,10.312],[-65.018,10.312,10.312]],159,381,.77,38,32),V(t,"graphite",0,Cn,-79.392,3.442,1.846,4.912,"z",36)}var Yi=[0,16.911,-76.321];function D7(n){let t=n("K10",[0,14,-5],{inside:!1,joint:"窄端朝筒口，后端两耳夹住白色支架"});w(t,"graphite",0,16.716,-63.146,4.716,1.681,25.396,.252),N(t,"gun",[[-82.429,15.961],[-82.429,17.267],[-69.204,17.267],[-67.189,16.737],[-67.189,15.921],[-71.228,15.961],[-71.228,15.961]],0,4.478,.08),w(t,"iron",0,16.21,-47.284,3.394,1.809,21.535,.33),w(t,"graphite",0,16.436,-45.984,4.112,2.241,3.057,.257);for(let e of P)V(t,"iron",e*2.081,16.776,-45.998,1.146,.77,.163,"x",24),F(t,"graphite",e*2.091,16.775,-45.998,.721,.127,"x",.718,24),w(t,"gun",e*3.044,16.36,-73.783,1.152,1.803,3.447,.156),V(t,"gun",e*3.071,Yi[1],Yi[2],1.143,.797,1.034,"x",28);N(t,"gun",[[-44.144,15.612],[-44.144,17.69],[-39.912,17.69],[-38.536,16.416],[-38.536,15.579]],0,3.558,.123),t=n("D4",[0,17,-16],{motion:[ct("sight",Yi,"x",-17.691)],joint:"套住 K10 两侧的轴孔，上翻后留出喷口"});for(let e of P){let i=[[e*4.44,Yi[1],Yi[2]],[e*4.44,Yi[1],-81.948],[e*4.44,16.733,-82.741],[e*4.44,20.19,-87.314],[e*4.44,20.377,-88.116],[e*3.75,20.372,-88.765]];i.forEach((r,o)=>{o&&Zt(t,"white",i[o-1],r,.769,.769,24),Wt(t,"white",...r,.769,.769,.769,24)}),F(t,"white",3.486*e,Yi[1],Yi[2],.641,2.116,"x",.647,24)}F(t,"white",0,20.372,-88.765,.785,7.508,"x",.783,32)}function W0(){let n=Gt("bazooka");A7(n),E7(n);let t=n("K19",[0,6,9],{inside:!1,joint:"连接白色前后两筒，底部的长架支承握把横销"});V(t,"gun",0,Cn,2.36,5.57,4.58,14.27,"z",48),V(t,"iron",0,Cn,9.174,5.591,4.603,.685,"z",48),xt(t,"C","前后筒连接箍，筒口朝左的一侧",[5.57,10.54,2.31],[0,90,0],{base:["gun"],depth:.792,wrapY:5.57});let e=[[2.831,5.267],[3.616,5.143],[4.161,5.39],[5.162,7.376],[5.098,7.588],[4.464,7.584],[3.348,6.671]],i=[[3.767,5.32],[4.121,5.316],[4.358,5.492],[5.273,7.308],[5.17,7.455],[4.959,7.443],[3.757,5.565]];for(let r of P)for(let o of[-.083,4.721]){let s=a=>a.map(([c,l])=>[r*c,l]);st(t,"carbon",s(e),o,2.077,.055),st(t,"gun",s(i),o,1.649,.052)}k7(n,t),C7(n),R7(n),P7(n),I7(n),D7(n)}function k7(n,t){let e=ct("bazGrip",vl,"x",T7),i=Array.from({length:24},(r,o)=>{let s=o*Math.PI/12;return[9.424+.702*Math.cos(s),1.917+.702*Math.sin(s)]});N(t,"gun",[[-2.85,5.499],[9.682,5.499],[9.682,3.659],[10.782,2.808],[10.782,1.079],[10.361,.662],[7.781,.662],[6.859,1.513],[-.833,1.513],[-2.361,1.992]],0,1.348,.11,[i]),F(t,"iron",...vl,.544,3.163,"x",.54,28);for(let r of P){for(let c of[.144,4.214])w(t,"graphite",r*3.784,6.005,c,.836,1.629,1.85,.124,[0,0,25*r]);let o=n(r>0?"K3":"K2",[r*9,-9,2],{motion:[e],inside:!1,joint:"夹住 K19 长滑架，前端为横轴，侧槽与掌心定位榫配合"}),s=$(o,Uf);N(s,"gun",[[-5.234,7.468],[-4.975,8.39],[4.127,8.39],[4.63,7.693],[5.933,7.693],[6.238,7.337],[6.193,4.984],[2.41,4.894],[1.625,4.052],[-1.219,-9.191],[12.502,-9.191],[13.319,-8.502],[14.424,-8.502],[15.33,-8.502],[21.914,-15.447],[21.611,-15.877],[17.997,-15.872],[12.701,-10.584],[7.34,-10.584],[-4.04,-10.584],[-5.121,-9.695],[-4.771,-7.798],[-2.099,4.42],[-2.748,5.263],[-5.212,5.263]],r*.986,1.904,.109,[[[-2.849,-4.582],[-1.406,-4.582],[-.59,-.871],[-2.024,-.871]]]);let a=Array.from({length:28},(c,l)=>{let u=l*Math.PI/14;return[vl[2]+.726*Math.cos(u),vl[1]+.726*Math.sin(u)]});N(o,"gun",[[-7.035,4.653],[-4.122,4.652],[-3.991,4.2],[-1.861,4.212],[-1.451,3.968],[2.875,3.968],[3.245,4.281],[5.064,4.281],[5.612,4.008],[7.452,4.008],[7.601,3.719],[7.601,1.982],[2.006,1.982],[1.758,1.721],[.524,1.721],[.318,1.983],[-7.035,1.997]],r*1.358,1.138,.071,[a]),N(s,"graphite",[[2.059,4.847],[4.07,4.811],[3.617,3.277],[3.014,3.12],[2.813,2.869],[1.191,2.754]],r*.821,1.561,.068),w(s,"graphite",r*1.962,-10.295,14.623,.107,.374,2.77,.045,[-18,0,0])}}var Rn=[-.56,9.934,2.593],Bf=[-.56,9.934,-5.014],L7=[0,8.204,11.072],_i=14.145,Nf=[0,_i,22.75],_l=[0,3.355,4.12],$0=(n,t,e)=>kt(2*e,2*e,2,32).map(([i,r])=>[i+n,r+t]);function F7(n){let t=n("K18",[0,-8,-3],{inside:!0,joint:"主握把侧槽接掌心凸榫，上沿嵌入 K17 底部"});N(t,"gun",[[-15.362,8.746],[-15.047,10.289],[-7.697,10.256],[-7.312,8.813],[7.224,8.813],[7.224,7.721],[3.487,7.132],[2.463,6.469],[2.103,5.751],[1.312,3.128],[-.664,-6.572],[.411,-7.802],[.068,-8.054],[-4.11,-7.933],[-4.78,-7.09],[-3.814,-2.441],[-1.914,6.823],[-2.703,7.194],[-3.105,7.612]],0,3.824,.107,[[[-2.13,-1.858],[-.709,-1.858],[.13,1.858],[-1.306,1.858]]]),F(t,"graphite",0,10.538,-13.306,.739,.747,"y",.697,28),t=n("K16",[0,-14,4],{inside:!1,joint:"扳机框前端有一根短轴，供 K14 侧转"}),N(t,"graphite",[[1.573,2.352],[7.533,1.993],[8.424,2.092],[9.087,2.614],[9.524,3.465],[9.608,4.021],[9.608,7.547],[8.728,7.547],[8.736,4.093],[8.542,3.383],[8.106,2.866],[7.487,2.417],[1.585,2.613]],0,2.089,.035),w(t,"graphite",0,8.304,9.117,3.797,3.967,3.274,.16);for(let c of P)V(t,"iron",c*1.891,8.475,8.334,.714,.553,.239,"x",28),F(t,"gun",c*1.919,8.475,8.334,.542,.148,"x",.548,28),w(t,"alloy",c*2.004,8.39,8.367,.081,.166,1.094,.031,[42,0,0]);F(t,"iron",0,8.204,12.645,.923,4.313,"z",.921,32);let e=ct("grip",L7,"z",-86.5);t=n("K14",[6,-11,2],{motion:[e],inside:!0,joint:"上孔套在 K16 的前向轴销上，后缘向下收斜"});let r=st(t,"iron",[[-2.044,10.264],[1.836,10.264],[1.84,5.349],[2.196,5.154],[2.196,-8.814],[1.734,-9.206],[-1.738,-9.206],[-2.168,-8.747],[-2.168,5.151],[-2.044,5.324]],13.027,4.126,.136,[$0(0,8.204,1.168)]),o=r.geometry.attributes.position;for(let c=0;c<o.count;c++)o.setZ(c,o.getZ(c)+Math.max(0,4.81-o.getY(c))*.115);r.geometry.computeVertexNormals(),V(t,"graphite",0,8.204,11.033,1.549,1.02,.226,"z",36);for(let c=0;c<4;c++){let l=3.582-3.246*c;w(t,"gun",0,l,14.819+.089*(10.466-l),4.366,1.055,.857,.119)}t=n("K13",[-6,-18,6],{motion:[e],inside:!1,joint:"四道凹槽朝外，包住 K14 的前缘"});let a=N(t,"gun",[[15.451,10.466],[19.152,10.466],[19.664,-7.03],[21.361,-8.449],[21.273,-9.638],[17.244,-9.63]],0,4.976,.122);for(let c=0;c<4;c++){let l=3.582-3.246*c,u=10.466-l,f=17.299+.059*u;for(let h of P)it(a,[h*2.488,l,f],[0,h*90,0],3.109-.0612*u,.399,.189,{radius:.096,wall:"iron",floor:"carbon",stations:[[.973,.796,.36],[.944,.758,1]]})}}function U7(n){let t=n("K17",[0,7,0],{inside:!0,joint:"后段支承 K11 和 K12，三枚卡齿露在 K20 侧窗内"});w(t,"iron",0,11.966,-2.273,4.641,1.825,25.581,.193),F(t,"iron",0,14.396,-1.92,1.947,26.828,"z",1.947,36),F(t,"graphite",0,16.631,1.708,2.537,8.833,"z",2.424,40),F(t,"gun",0,16.637,-6.381,2.522,6.795,"z",2.611,40),F(t,"iron",0,16.616,-2.804,2.019,.91,"z",2.034,36);for(let a of[-9.311,-8.336,-4.747,-3.343,-2.18,2.446,5.133])V(t,"alloy",0,16.644,a,2.612,2.28,.288,"z",36);for(let a of P){for(let c=0;c<3;c++)w(t,"steel",2.101*a,15.663+.697*c,5.63,.855,.462,2.081,.068),w(t,"iron",2.343*a,14.938,2.418-c*1.735,.834,1.938,.841,.111);w(t,"iron",a*2.146,14.471,-6.973,1.013,1.691,3.738,.171),w(t,"graphite",a*2.282,14.641,-6.888,.783,1.711,2.043,.083),w(t,"iron",a*2.073,15.733,3.209,1.061,1.862,1.848,.102,[25,0,0]),V(t,"alloy",2.627*a,15.687,3.287,.454,.218,.193,"x",20),F(t,"carbon",2.644*a,15.687,3.287,.215,.109,"x")}F(t,"graphite",0,_i,14.275,1.772,10.956,"z",1.765,32),F(t,"iron",0,_i,23.372,1.683,10.832,"z",1.679,36),F(t,"alloy",0,_i,22.75,1.839,3.419,"z",1.842,36),F(t,"carbon",0,_i,-17.413,1.373,5.338,"z",1.342,32),F(t,"gun",Rn[0],10.202,Rn[2],.773,2.348,"y",.772,32),t=n("K12",[8,3,-7],{inside:!1,joint:"套住 K17 下方立销，翻出后接后腰或盾背",motion:[ct("rackClip",Rn,"y",90)]});let[e,i,r]=Rn,o=$0(e,r,.976),s=[[e-1.145,r-7.911],[e+1.145,r-7.911],[e+1.145,r-4.997],[e+1.293,r-4.579],[e+1.293,r+.483],[e+.981,r+1.106],[e+.543,r+1.32],[e-.586,r+1.32],[e-1.288,r+.536],[e-1.288,r-4.617],[e-1.145,r-4.963]];Ct(t,"graphite",s,i,1.587,.096,[o]),V(t,"iron",e,i,r,1.352,.859,1.686,"y",40),w(t,"gun",e,i,r-4.283,1.884,1.786,1.224,.126),w(t,"iron",e,i,r-6.349,1.421,1.738,.782,.098)}function N7(n){let t=n("K20",[0,15,-3],{inside:!1,joint:"从上方罩住 K17，两侧保留观察口和三条纵槽"}),e=[[-16.009,8.239],[-16.009,18.541],[-10.949,21.663],[9.808,21.663],[9.808,14.491],[19.748,14.491],[19.748,11.158],[10.562,11.158],[10.562,7.742],[5.944,7.742],[4.688,11.238],[-5.634,11.238],[-6.737,8.239]],i=[[-9.359,15.408],[-9.359,18.311],[-6.707,20.307],[6.565,20.307],[6.565,15.408]];for(let o of P){let s=Array.from({length:3},(a,c)=>{let l=-14.301+c*1.191;return[[l-.406,12.007],[l-.338,14.998],[l-.259,15.178],[l+.275,15.178],[l+.387,15.053],[l+.391,12.009],[l+.296,11.856],[l-.259,11.856]]});N(t,"gun",e,o*3.527,1.261,.084,[i,...s]),w(t,"carbon",o*2.819,13.451,-13.134,.177,3.799,3.753,.065);for(let a=0;a<3;a++)w(t,"graphite",o*2.947,13.448,-14.301+a*1.191,.146,2.974,.361,.055);xt(t,o>0?"F":"A",o>0?"枪口朝左的一面":"枪口朝右的一面",[o*4.1575,13.164,-.878],[0,90*o,0])}N(t,"gun",[[-15.992,18.578],[-10.959,21.64],[9.837,21.64],[9.837,20.453],[-10.49,20.453],[-15.965,17.111]],0,6.476,.082),w(t,"graphite",0,17.326,-12.917,6.005,1.533,4.744,.188),$i($(t,[0,_i,0],[90,0,0]),"gun",[[9.7,5.676,10.419],[10.08,5.69,10.059],[18.529,5.83,5.688],[19.619,5.78,5.48]],182,358,.691,30,38);for(let o of[20.13,24.938])V(t,"gun",0,_i,o,3.139,1.939,.588,"z",36);w(t,"graphite",0,10.979,22.534,4.757,.51,5.193,.199),t=n("K11",[0,0,-15],{inside:!1,joint:"空心尾盖压入 K17 的细轴"});let r=Qt($(t,[0,_i,0],[90,0,0]),"gun",[[-24.059,5.186,5.186],[-23.948,5.558,5.558],[-17.877,5.952,5.952],[-17.371,5.944,5.944],[-16.844,5.422,5.422]],{n:52,wall:.927});for(let o=0;o<8;o++){let s=o*45;it(r,[2.889*Math.sin(s*lt),-21.497,2.889*Math.cos(s*lt)],[0,s,0],.547,4.296,.196,{radius:.181,wall:"iron",floor:"graphite",reach:.39})}F(t,"graphite",0,_i,-23.857,1.898,.347,"z",1.929,36)}function B7(n){let t=ct("scope",Nf,"z",89.8),[e,i,r]=Nf,o=n("K15",[0,13,5],{inside:!1,motion:[t],joint:"C 形座卡住 K17 的细轴，镜框随座转动"});$i($(o,Nf,[90,0,0]),"gun",[[-1.758,5.574,5.574],[1.758,5.574,5.574]],134,406,.816,42,32),w(o,"graphite",0,17.876,r,3.143,3.176,3.142,.264);let s=24.196,a=$(o,[0,s,r],[90,0,0]);Qt(a,"gun",[[-2.728,9.556,9.556],[-2.4,10.003,10.003],[1.582,10.063,10.063],[1.712,10.206,10.206],[2.433,10.181,10.181],[2.518,9.919,9.919]],{n:60,wall:.776}),F(o,"graphite",0,s,r-2.267,4.443,.812,"z",4.447,48),yt(o,"iron",[0,s,r-2.428],[0,0,-1],[[2.494,.099],[2.492,.301],[1.463,.364],[1.356,.467],[1.341,1.144],[1.197,1.214],[.898,1.211],[.834,.992],[0,.992]],48),o=n("A23",[0,14,13],{inside:!1,motion:[t],joint:"一体黄色件压入 K15，中心凸镜与三道径向细槽同向"});let c=$(o,[0,s,r],[90,0,0]),l=Qt(c,"yellow",[[-1.447,7.949,7.949],[-1.362,8.139,8.139],[1.931,8.183,8.183],[2.031,8.054,8.054],[2.074,7.896,7.896]],{n:64});for(let u=0;u<3;u++){let f=60+120*u;it(l,[2.488*Math.sin(f*lt),2.074,2.488*Math.cos(f*lt)],[-90,0,f-180],.131,2.623,.119,{radius:.064,wall:"amber",floor:"amber"})}yt(o,"gold",[0,s,r+2.017],[0,0,1],[[1.32,0],[1.301,.148],[1.212,.208],[1.096,.208],[1.043,.134],[0,.131]],48),Wt(o,"yellow",0,s,r+2.122,1.049,1.049,.446,36)}function O7(n){let t=n("K4",[0,-9,16],{inside:!1,joint:"枪管下方的定位销，G13 横眼套住上方的 K17 细轴"}),e=$(t,_l);w(e,"gun",0,5.996,18.631,6.682,2.618,5.096,.468),F(e,"graphite",0,5.97,24.53,1.069,9.061,"z",1.06,32),V(e,"gun",0,5.97,28.173,1.338,1.116,2.967,"z",36),F(e,"graphite",0,5.97,29.485,1.172,.421,"z",1.074,32);for(let i of P)w(e,"iron",2.974*i,7.241,18.568,.947,.909,4.216,.103),w(e,"gun",3.057*i,7.789,18.568,.579,.984,3.548,.094)}function z7(n){let t=n("K1",[0,0,20],{inside:!1,joint:"阶梯枪管插进枪机前端，枪口开槽"}),e=$(t,_l),i=$(e,[0,10.79,0],[90,0,0]),r=Qt(i,"gun",[[22.73,6.82,6.82],[23.19,7.08,7.08],[24.05,7.08,7.08],[32.25,6.53,6.53],[35.91,6.26,6.26],[36.05,5.97,5.97],[39.13,5.83,5.83],[39.59,4.29,4.29],[43.18,4.29,4.29],[43.34,4.93,4.93],[47.58,5.24,5.24],[47.82,5.58,5.58],[52.77,5.56,5.56]],{n:40,wall:.76});for(let s of P)for(let a of[25.93,30.02]){let c=3.531-(a-24.05)*.033;it(r,[s*c,a,0],[0,90*s,90],2.99,.531,.163,{radius:.238,wall:"carbon",floor:"graphite"})}for(let s of[40.03,41.42,42.58])V(e,"alloy",0,10.79,s,2.38,1.66,.49,"z",32);let o=[[52.77,5.56,5.56],[52.924,5.56,5.56],[53.235,5.56,5.56],[54.11,5.56,5.56],[60.96,5.09,5.09],[61.57,4.96,4.96],[61.89,4.63,4.63]];for(let s=0;s<4;s++){let a=$i(i,"gun",o,90*s+.009,90*s+89.991,.745,14,35),c=a.geometry.attributes.position;for(let l=0;l<c.count;l++){let u=c.getX(l),f=c.getZ(l),h=c.getY(l),d=Math.atan2(f,u),p=Math.hypot(u,f),m=Math.max(0,Math.min(1,(h-52.77)/.511)),x=h>61.48?(h-61.48)*.188:0,g=(d/(Math.PI/2)-s+4+4)%4,_=d+(Math.sqrt(1-(1-m)**2)*.175+x)*(1-2*g);c.setXYZ(l,Math.cos(_)*p,h,Math.sin(_)*p)}a.geometry=Nn(a.geometry,34*lt)}}function X0(){let n=Gt("rifle");F7(n),U7(n),O7(n),N7(n),z7(n),B7(n)}function q0(){X0(),G7(),W0()}var H7=-1.34,V7=6.145,Be=H7,Ge=V7,bl=2.39,Uo=(n,t,e,i,r=0)=>Array.from({length:i},(o,s)=>{let a=r+s*Math.PI*2/i;return[n+Math.cos(a)*e,t+Math.sin(a)*e]});function G7(){let n=Gt("napalm",ae(..._l));for(let t of P)W7(n,t);$7(n),X7(n),q7(n)}function W7(n,t){let e=n("G12",[t*8.42,0,10.42],{inside:!0,joint:"两件双联件并排装入 G14，细端朝四孔盖。先退出筒身再向两侧分开"}),i=t*bl;for(let r of P){let o=r*bl+Be,s=$(e,[i,o,0],[90,0,0]);Qt(s,"graphite",[[22.79,1.49,1.49],[27.82,1.49,1.49],[28.03,1.74,1.74],[29.53,1.77,1.77],[29.66,1.63,1.63],[29.76,1.84,1.84],[35.12,2.58,2.58],[40.7,3.076,3.076],[42.18,3.116,3.116],[42.3,2.93,2.93],[42.44,3.11,3.11],[44.67,3.06,3.06],[44.79,2.91,2.91],[44.93,3.045,3.045],[47.23,2.714,2.714],[49.93,1.928,1.928],[51.68,1.245,1.245],[52.19,.907,.907],[52.33,.682,.682]],{n:28});for(let a=0;a<6;a++){let c=$(e,[i,o,0],[0,0,a*60]);N(c,"gun",[[22.811,.48],[22.811,1.123],[22.963,1.247],[27.318,1.247],[27.81,.754],[27.81,.48]],0,.334,.046)}}w(e,"gun",i,Be,40.018,.832,3.672,4.26,.072)}function Y0(n,t){let e=t?[[42.706,Ge],[43.587,Ge],[45.44,Ge],[45.606,Ge],[51.817,Ge],[52.246,Ge]]:[[21.363,Ge-.227],[21.555,Ge],[22.256,Ge],[32.225,Ge],[42.608,Ge],[43.489,Ge]],i=[60,33,17,-17,-33,-57,-78,-102,-123,-147,-163,-197,-213,-240],r=[60],o=[];for(let c=1;c<i.length;c++){let l=c%2===0,u=t?-.34:.34,f=i[c]+(c===i.length-1?0:l?-u:u),h=r.at(-1),d=Math.ceil((h-f)/4.5);for(let p=1;p<=d;p++)r.push(h+(f-h)*p/d),o.push(l)}let s=(c,l,u)=>[l*Math.cos(lt*u),Be+l*Math.sin(lt*u),c],a=c=>e.map(([l,u])=>r.map(f=>s(l,u-c,f)));if(pt(n,"gun",a(0),{back:a(.764),inner:"iron",hole:(c,l)=>t?c===0&&!o[l]:c===4&&o[l]}),t){let c=l=>e.slice(1).map(([u,f])=>Rt(16).map(h=>{let[d,p]=s(u,f-l,120-60*h);return[d,u<45.5?Be+(f-l)*Math.sin(60*lt):p,u]}));pt(n,"gun",c(0),{back:c(.764),inner:"iron"})}}function $7(n){let t=n("G14",[0,0,-17.41],{inside:!1,joint:"十字筋与中间的八角套筒夹住 G12。顶面是纵槽，端部齿口与 G15 互补"});Y0(t,!1);let e=Uo(0,Be,Ge-.102,72).map(([i,r])=>[i,Math.min(4.064,r)]);st(t,"gun",e,21.826,.916,.066);for(let i of P){let r=o=>[[21.525,1.39],[32.434,1.39],[32.851,.598],[43.459,.598]].map(([s,a])=>[[a*i,Be+4.285-o,s],[(a+.16)*i,Be+4.285-o,s],[(a+.41)*i,Be+5.21-o,s],[i*(Ge-o)*.5,Be+(Ge-o)*Math.sin(60*lt),s]]);pt(t,"gun",r(0),{back:r(.764),inner:"iron",flip:i<0})}w(t,"graphite",0,2.647,27.138,3.535,.601,11.459,.033),w(t,"gun",0,3.312,32.586,3.43,1.464,.801,.083),st(t,"gun",Uo(0,Be,1.712,8,Math.PI/8),32.6,20.889,.052,[Uo(0,Be,.92,28)]);for(let i=0;i<4;i++){let r=$(t,[0,Be,0],[0,0,i*90]),o=i===0?3.996:5.62;N(r,"graphite",[[22.16,1.4],[28.167,1.4],[31.03,3.008],[42.388,3.008],[42.388,o],[22.16,o]],0,.598,.041)}xt(t,"E","四孔筒口朝左的一面",[Ge,Be,31.846],[0,90,0],{wrapY:Ge,base:["gun"]})}function X7(n){let t=n("G13",[0,10.24,0],{inside:!1,joint:"后端闭环套在 K17 的细轴上，前叉卡在 K1 的细颈，底板嵌入 G14 纵槽"});Ct(t,"graphite",[[-2.823,21.27],[-1.615,21.27],[-1.615,30.5],[1.615,30.5],[1.615,21.27],[2.823,21.27],[2.823,43.899],[2.312,44.715],[-2.312,44.715],[-2.823,43.899]],4.526,.783,.072,[[[-.935,36.483],[.935,36.483],[.935,42.788],[-.935,42.788]]]),w(t,"iron",0,3.748,34.59,.925,1.23,2.85,.083);for(let i of P)N(t,"gun",[[21.32,4.315],[43.41,4.315],[43.82,5.57],[40.41,5.57],[40.41,6.63],[33.34,6.63],[32.99,5.94],[21.32,5.94]],2.49*i,.94,.081),N(t,"gun",[[39.58,5.47],[42.98,5.47],[42.98,9.24],[42.64,9.61],[40.07,9.61],[39.58,9.3]],i*2.477,.838,.095),st(t,"gun",[[1.784,8.871],[2.172,8.752],[2.581,8.965],[2.43,9.606],[2.154,9.606],[1.782,9.084]].map(([r,o])=>[r*i,o]),41.251,2.795,.046);for(let i=0;i<4;i++){let r=30.911+i*1.723;st(t,"gun",[[-2.374,4.81],[2.374,4.81],[2.374,5.994],[1.851,5.639],[.772,5.363],[0,5.326],[-.772,5.363],[-1.851,5.639],[-2.374,5.994]],r,.44,.048)}st(t,"gun",[[-2.827,4.335],[2.827,4.335],[2.714,5.447],[1.233,5.674],[0,5.746],[-1.233,5.674],[-2.714,5.447]],44.327,1.389,.114);let e=(i,r=!1)=>Rt(20).map(o=>[(r?-1:1)*i*Math.cos(Math.PI*o),10.79+i*Math.sin(Math.PI*o)]);st(t,"gun",[[2.85,5.11],...e(2.85),[-2.85,5.11],[-1.94,5.11],...e(1.94,!0),[1.94,5.11]],21.93,1.08,.083)}function q7(n){let t=n("G15",[0,0,21.726],{inside:!1,joint:"四孔前盖最后套入。按 P.19 背视图旋转到位，内侧定位柱插进 G14 中心孔"});Y0(t,!0);let e=[Uo(0,Be,.638,28)];for(let i of P)for(let r of P)e.push(Uo(i*bl,Be+r*bl,1.699,36));st(t,"gun",Uo(0,Be,Ge-.07,80),53.012,1.923,.155,e),F(t,"gun",0,Be,46.687,.79,10.892,"z",.81,28),V(t,"graphite",0,Be,48.531,1.019,.708,7.403,"z",28);for(let i=0;i<4;i++){let r=$(t,[0,Be,0],[0,0,i*90]);w(r,"gun",0,i?2.976:2.605,48.05,.587,i?5.053:4.277,8.363,.038)}}var Fr=43.36,oi=6.37,Zi=31.69,Hf=12.047,ye=(n,t,e,i,r=.12)=>on(e,i,r/Math.min(e,i)).map(([o,s])=>[n+o,t+s]),Ur=(n,t,e,i=40)=>kt(2*e,2*e,2,i).map(([r,o])=>[n+r,t+o]),Of=[[13.197,-54.643],[22.046,oi],[13.593,54.61],[-13.593,54.61],[-22.046,oi],[-13.197,-54.643]],Z0=7.401,Nr=[0,-2.156,-6.171],zf=[9.219,Nr[1],-7.879],Vf=[7.021,Nr[1],-16.641],ia=[0,-19.583,-6.208],j0=[0,Nr[1]-19.173,-18.705],Y7=12.756,Ml=Bn("rail",[0,-Y7,0]),K0=ct("bracket",Nr,"z",180),Z7=ct("brace",zf,"y",-90),J0=ye(0,Fr,14.407,5.787,.375);function j7(n){let t=n("D22",[0,0,-8],{joint:"D21 在上下导槽里升降，中央长槽容纳 I30，两个侧孔从背面插 I26、I27"}),e=ye(0,-15.584,5.141,41.831,.281),r=[...P.map(s=>Ur(s*Hf,Zi,2.266)),e],o=ye(0,29.218,3.023,11.481,.329);st(t,"white",Of,-.962,.546,.068,[J0,o,...r]),st(t,"white",Of,.959,.55,.069,[J0,...r]),st(t,"white",Of,0,1.374,.041,[[[-7.934,32.212],[-2.327,32.212],[-2.327,21.496],[2.327,21.496],[2.327,32.212],[7.934,32.212],[7.934,47.024],[-7.934,47.024]],...r]),st(t,"white",ye(0,Fr,16.952,8.175,.521),3.102,3.698,.171,[ye(0,Fr,14.653,6.034,.464)]),st(t,"white",ye(0,Fr,16.138,7.433,.467),-1.578,.736,.146,[ye(0,Fr,14.79,6.129,.386)]),st(t,"ceramic",ye(0,29.22,5.7,14.022,.624),-1.337,.282,.06,[ye(0,29.22,5.391,13.67,.521)]),st(t,"white",ye(0,-15.42,10.209,44.721,.724),-1.853,1.363,.11,[ye(0,-15.42,8.753,43.309,.431)]);for(let s of P){let a=(c,l=.413,u=.553,f="white")=>{for(let h=1;h<c.length;h++){let d=c[h-1],p=c[h],m=-1.212-u*.465;qe(t,f,[s*d[0],d[1],m],[s*p[0],p[1],m],l,u,.063)}};for(let[c,l]of[[12.812,-54.13],[13.212,54.131]])qe(t,"white",[s*c,l,-1.61],[s*21.612,oi,-1.61],.879,1.608,.128);a([[5.34,54.02],[4.19,50.02]],.876,.8),a([[3.29,48.982],[3.29,47.59]],.865,.761),a([[11.483,49.681],[11.991,49.681],[13.548,38.34],[14.864,35.67]]),a([[11.723,47.51],[9.933,47.51],[9.382,46.79],[9.382,39.62],[10.08,38.85],[13.224,38.85]]),a([[4.98,36.443],[13.886,36.443]],1.025,.745),a([[5.128,26.543],[14.753,26.543]],1.012,.727),a([[15.94,24.331],[9.657,24.331],[8.612,23.349],[8.612,13.44],[9.628,12.386],[18.26,12.386]]),a([[8.71,10.421],[18.972,10.421]],.924,.804),a([[3.014,19.633],[3.014,7.112],[4.183,6.324]],.774,.763),a([[5.237,.866],[19.643,.866]],.786,.841),a([[18.918,-1.762],[10.382,-1.762],[9.315,-2.937],[9.315,-13.529],[10.386,-14.638],[17.075,-14.638]]),a([[8.961,-17.012],[16.53,-17.012]],.811,.863),a([[15.932,-20.883],[9.69,-20.883],[8.781,-21.893],[8.781,-42.83],[9.838,-43.975],[12.469,-43.975]]),a([[3.31,-38.431],[3.31,-48.36]],.772,.722),a([[11.76,-50.128],[4.829,-50.128],[3.387,-53.483]],.763,.703);for(let c=0;c<28;c++)w(t,"ceramic",s*3.491,-35.11+c*1.461,-1.398,1.632,.612,.478,.076);V(t,"ceramic",s*6.216,-46.722,-1.437,1.16,.858,.54,"z",28),yt(t,"white",[s*9.224,5.953,-1.23],[0,0,-1],[[2.548,-.06],[2.496,.403],[2.376,.562],[2.213,.597],[0,.592]],48);for(let c of[-39.2,-34.8,-29.7,-12.32,-5.94,17.563,43.554]){let l=c<-15||c>30?11.164:13.36;w(t,"white",s*l,c,-1.631,1.05,1.038,1.023,.116)}for(let c of P){let l=$(t,[s*5.331,51.83*c,1.228]);st(l,"ceramic",ye(0,0,.967,3.516,.124),.012,.057,.017,[ye(0,0,.686,3.311,.117)]);for(let u of P)w(l,"off",0,.816*u,.139,.546,1.487,.263,.075)}xt(t,s>0?"ひ":"ふ",s>0?"从盾背看左挂钩下方":"从盾背看右挂钩下方",[s*6.391,28.54,-1.235],[0,180,0])}for(let s of P)w(t,"white",0,s*54.081,-1.633,25.78,1.076,1.49,.133),w(t,"white",0,s*49.831,-1.502,23.197,.688,.838,.069);xt(t,"ち","盾背观察窗下方",[0,37.907,-1.235],[0,180,0]),xt(t,"て","从盾背看滑轨右侧，仅一处",[-5.711,8.718,-1.235],[0,180,0])}function K7(n){let t=n("D21",[0,-8,-16],{motion:[Bn("visor",[0,Z0,0])],joint:"沿背面的长孔推上，完全遮住观察窗"}),e=Fr-Z0;st(t,"white",[[-7.574,e+3.267],[-7.574,e-3.244],[-1.956,e-3.244],[-1.956,22.19],[1.956,22.19],[1.956,e-3.244],[7.574,e-3.244],[7.574,e+3.267]],0,.918,.099),w(t,"off",0,25.49,-.861,2.478,2.657,1.976,.163);let i=w(t,"white",0,25.49,-1.84,2.666,3.14,1.181,.292);it(i,[0,25.49,-2.43],[0,180,0],2.29,.36,.222,{floor:"whiteEdge",radius:.097});for(let r of P)w(t,"ceramic",0,e,r*.519,9.831,.259,.189,.049)}var Q0=n=>n>oi?-.0406:.0389,No=n=>5.528+Q0(n)*(n-oi);function J7(n){let t=n("A17",[0,0,9],{joint:"从正面嵌入白色外框，侧翼绕过两枚轴帽，中线开槽安装 A21"}),e=[[-11.826,-48.86],[11.826,-48.86],[19.829,oi],[15.933,28.71],[15.49,28.938],[14.651,34.555],[14.862,34.763],[12.269,49.076],[-12.269,49.076],[-14.862,34.763],[-14.651,34.555],[-15.49,28.938],[-15.933,28.71],[-19.829,oi]],i=[-12.054,-35.794],r=st(t,"red",e,0,4.26,.117,[ye(0,Fr,17.754,8.983,.59),...i.map(d=>ye(0,d,1.247,5.664,.183)),...P.map(d=>Ur(Hf*d,Zi,2.028))]),o=(d,p)=>p*d.x-(15.373+(d.y-oi)*(d.y>oi?-.118:.101)),s=d=>Math.max(0,Math.abs(d.y-Zi)-2.599)*12;fn(r,[d=>d.y-oi,...P.map(d=>p=>o(p,d)),...P.flatMap(d=>[p=>p.y-Zi-2.599*d,p=>p.y-Zi-2.966*d]),...P.map(d=>p=>o(p,d)-s(p))],d=>{let p=No(d.y),m=Math.min(Math.max(0,o(d,Math.sign(d.x))),s(d));return d.z=1.269+(d.z+2.13)/4.26*(p-1.269-.594*m),d});let a=9.84;xt(t,"A","盾面星徽左上方（作例）",[-6.079,a,No(a)],[Math.atan(Q0(a))/lt,0,0],{base:["red"],depth:.451,example:!0});let c=n("A21",[0,-5,18],{joint:"四尖徽章的两枚舌片插入 A17 中线"}),u=[[0,6.353],[2.146,-14.602],[12.871,-16.731],[2.111,-18.946],[0,-49.755],[-2.111,-18.946],[-12.871,-16.731],[-2.146,-14.602]].map(([d,p])=>[d,p,No(p)+.042]),f=u.map(([d,p,m])=>[d,p,m+.456]),h=[];for(let d=0;d<8;d++){let p=(d+1)%8;h.push([p,d,16],[d,p,p+8,d+8],[8+d,8+p,17])}Do(c,"gold",[...f,...u,[0,-16.731,6.869],[0,-16.731,No(-16.731)+.042]],h);for(let d of i){let p=No(d),m=1.547;w(c,"yellow",0,d,(p+m+.247)*.5,.786,5.049,p-m+.247,.078)}}function Q7(n){for(let t of P){let e=Hf*t,i=n(t>0?"I26":"I27",[t*12,7,-12],{side:t>0?"左":"右",joint:"从盾背穿过 D22 和 A17 的圆孔，外侧方孔接 K12",motion:[ct("hooks",[e,Zi,0],"z",t*65)]}),r=$(i,[e,Zi,0]);V(r,"graphite",0,0,.661,1.579,.924,5.469,"z",40);let o=$(r,[0,0,No(Zi)-.143],[0,0,51*t]);F(o,"carbon",0,0,-.621,1.769,1.027,"z",1.744,44);for(let s of P){let a=Array.from({length:21},(c,l)=>{let u=.114+(Math.PI-.228)*l/20;return[1.637*Math.cos(u),s*1.637*Math.sin(u)]});st(o,"graphite",a,-.122,.369,.062)}st(r,"graphite",ye(0,0,4.891,5.064,.463),-3.664,4.46,.154,[ye(0,0,2.938,2.946,.083)]),st(r,"gun",ye(.092*t,0,3.939,5.374,.13),-1.968,.588,.088,[ye(0,0,2.951,2.979,.078)]),w(r,"carbon",-2.101*t,0,-3.743,.792,5.537,4.95,.104);for(let[s,a,c,l]of[[2.438,6.766,1.63,1.539],[6.766,6.932,1.409,1.409],[6.932,8.084,1.535,1.507],[8.084,8.42,1.48,1.337]])F(r,"gun",-t*(s+a)/2,0,-3.537,c,a-s,[-t,0,0],l,32)}}function tx(n){let t=n("I30",[0,-4,-19],{inside:!1,motion:[Ml],joint:"夹在 D22 齿轨上，圆孔承托 I31，底端横轴接 I29"}),[,e]=Nr;st(t,"graphite",ye(0,e,8.37,8.429,1.14),-4.427,3.321,.189,[Ur(0,e,2.097)]),w(t,"graphite",0,e+5.041,-2.739,4.66,2.321,2.135,.273),V(t,"iron",0,e,-2.155,2.41,1.934,1.781,"z",36),w(t,"gun",0,-7.149,-3.618,4.743,4.561,2.812,.177),st(t,"graphite",ye(0,-14.851,8.073,11.486,.942),-3.993,2.45,.18,[ye(0,-14.83,3.371,9.321,.67)]);for(let i of P){w(t,"carbon",i*2.134,-3.255,-.907,.419,12.119,3.657,.072),w(t,"carbon",i*2.023,-14.11,-.907,.782,12.119,3.657,.072),w(t,"gun",i*2.012,-8.613,.189,.89,23.159,.871,.17);let[,r,o]=ia;N(t,"graphite",[[o-1.464,r+.182],[o-1.352,r+1.684],[o-.965,r+2.415],[-5.254,-14.067],[-3.537,-14.113],[-3.431,-20.241],[-4.729,r-1.262],[o-.47,r-1.377],[o-1.284,r-.798]],i*2.928,2.717,.124,[Ur(o,r,1.023,28)]),V(t,"iron",i*4.382,r,o,1.392,.936,.876,"x",32)}}function ex(n){let[,t,e]=ia,[,i,r]=j0,o=n("I29",[0,-12,-26],{inside:!1,motion:[ct("shieldGrip",ia,"x",-78),Ml],joint:"横轴插入 I30。腕挂时穿过左掌，背挂时向下折回"});F(o,"iron",...ia,.808,13.759,"x",.819,30),F(o,"gun",...j0,1.587,14.661,"x",1.587,36);let s=[[5.167,e+.607],[5.167,e-1.392],[6.923,e-2.409],[6.923,r+.461],[8.279,r+.353],[8.279,e-1.627],[6.478,e-.322],[6.478,e+.64]];for(let a of P){V(o,"gun",a*5.878,t,e,1.563,.784,1.656,"x",32),F(o,"graphite",a*7.604,i,r,1.986,1.606,"x",1.98,32);let c=$(o,ia,[-7.967,0,0]);Ct(c,"graphite",s.map(([l,u])=>[a*l,u-e]),0,2.971,.155);for(let[l,u,f]of[[6.469,.456,1.67],[6.872,.198,1.591]])F(o,"graphite",a*l,i,r,f,u,"x",f,36)}}function nx(n){let[,t]=Nr,[e,,i]=zf,r=n("I31",[0,3,-25],{inside:!1,motion:[K0,Ml],joint:"圆柱插入 I30。外侧槽口随转座改变方向，两片支耳夹住 I28"}),o=$(r,Nr);V(o,"gun",0,0,2.476,1.827,.87,4.861,"z",44),V(o,"graphite",0,0,2.129,1.873,1.596,.731,"z",44),st(o,"graphite",Ur(0,0,4.128,60),-1.511,2.91,.213,[Ur(0,0,.857),...P.map(u=>Array.from({length:22},(f,h)=>{let d=.243+2.653*h/21;return[2.852*Math.cos(d),u*2.943*Math.sin(d)]}).concat([[-1.747,.701*u],[0,1.849*u],[1.747,.701*u]]))]);let s=F(o,"gun",0,0,-2.947,3.869,.673,"z",4.037,56);it(s,[0,0,-3.2835],[0,180,24],7.712,.561,.391,{floor:"carbon",wall:"iron",radius:.206,reach:.377});for(let u of P){let f=$(r,[0,t,0]),h=2.678*u;Ct(f,"graphite",[[2.476,-6.371],[e+.533,-6.371],[e+1.459,-7.218],[e+1.454,-8.53],[e+.624,-9.252],[2.543,-9.252]],h,1.291,.119,[Ur(e,i,1.059,28)]),w(f,"gun",5.721,h+.61*u,-7.767,4.748,.173,.682,.079)}r=n("I28",[0,9,-31],{inside:!1,motion:[Z7,K0,Ml],joint:"横向方榫接 E2。将两截拉直，再旋转 I31，对准 I37 背包插口"});let a=$(r,zf);F(a,"iron",0,0,0,.869,6.842,"y",.864,34);for(let u of P)F(a,"graphite",0,u*1.193,0,1.669,1.305,"y",1.683,34),w(a,"graphite",.211,u*1.447,-4.565,1.914,.781,7.382,.112);w(a,"graphite",.828,0,-4.53,.727,3.446,7.117,.139),w(a,"gun",.186,0,-1.752,2.713,3.801,.996,.127);let[c,,l]=Vf;N(r,"graphite",ye(l,t,5.779,5.629,1.056),c+2.528,1.148,.171),N(r,"gun",ye(l,t,3.945,3.957,.494),c+1.051,2.102,.156);for(let u of P)w(r,"graphite",c-1.504,t+u*.714,l,3.243,1.097,2.501,.124);w(r,"iron",c-2.573,t,l,.938,2.461,2.511,.118)}function t2(){let n=Gt("shield");j7(n),K7(n),J7(n),Q7(n),tx(n),ex(n),nx(n)}var Bo=[0,-.68,20.14],wl=[0,3.361,19.84];function e2(){let n=ct("canopy",Bo,"x",-56.15),t=ct("canopy",wl,"x",24.72),e=ct("blockDoor",Bo,"x",-37),i=ct("blockDoor",wl,"x",18.74);return{arm:[n,e],lid:[t,n,i,e]}}function n2(n){let[t,e,i]=Bo,[,r,o]=wl;F(n,"carbon",0,e,i,.398,4.17,"x",.398,24),N(n,"graphite",[[i+.44,e],[i+.31,r-.476],[o+.36,r+.17],[o+.218,r+.45],[o-.412,r+.406],[o-.568,r+.186],[i-.697,e+.014],[i-.43,e-.34]],0,1.25,.065);for(let s of P)Zt(n,"carbon",[s*.64,e,i-.315],[s*.64,r-.02,o-.26],.109,.124);F(n,"steel",0,r,o,.289,3.69,"x",.289,24)}function i2(n){let t=ce([[20.77,2.082,4.68,2.19,2.348,2.63],[21.01,2.083,4.754,2.12,2.15,2.659],[22.93,2.06,4.83,1.878,1.87,2.792],[23.58,2.057,4.817,1.85,1.793,2.862],[24.83,2.039,4.716,1.436,1.454,2.921],[25.39,2.021,4.61,1.394,1.41,2.92],[27.25,1.991,4.17,1.369,1.405,2.916],[29.44,1.951,3.284,1.327,1.349,2.768],[29.8,1.945,3.017,1.301,1.336,2.681]],3),e=(o,s,a)=>{let[c,l,u,f,h,d]=o;return[a*(d+(l+.084-d)*s),h+.136+(u-.258-h)*s,c]},i=t.map(([o,s,a])=>Rt(10).map(c=>[(2*c-1)*s,a-.061*(2*c-1)**2,o]));pt(n,"glass",i,{back:([o,s,a])=>[o*.978,s-.201,a+.015],wall:"frost"});for(let o of P){let s=t.map(u=>Rt(3).map(f=>e(u,f,o)));pt(n,"glass",s,{flip:o>0,back:([u,f,h])=>[u-o*.166,f-.063,h+.015],wall:"frost"});let a=t.map(u=>[[u[1]*o,u[2]-.061,u[0]],e(u,1,o)]);pt(n,"glass",a,{flip:o<0,back:([u,f,h],d,p)=>[u-(p?.166:.043)*o,f-(p?.063:.201),h+.015],wall:"frost"});for(let u=1;u<t.length;u++){let f=([,x,g],_)=>[o*(x+.032),g-.074,t[_][0]],h=f(t[u-1],u-1),d=f(t[u],u);Zt(n,"frost",h,d,.041,.041,8);let p=e(t[u-1],0,o),m=e(t[u],0,o);Zt(n,"frost",p,m,.049,.049,8)}let[,c,l]=wl;N(n,"glass",[[l-.624,c-.293],[l-.615,c+.42],[l+.51,c+.786],[20.86,4.588],[21.11,4.401],[21.076,3.067],[20.61,2.886],[l-.326,c-.53]],o*1.33,.873,.047,[kt(.759,.759,2,22).map(([u,f])=>[l+u,c+f])]),V(n,"frost",o*1.747,c,l,.486,.323,.176,"x",22)}let r=Rt(8).map(o=>{let s=o*2-1;return[[s*1.95,2.983-.052*s*s,29.799],[s*2.189,2.616,29.949],[s*2.403,1.534,29.899]]});pt(n,"glass",r,{flip:!0,hole:(o,s)=>s===1&&o>0&&o<7,back:([o,s,a])=>[o*.989,s,a-.131]});for(let o of[0,t.length-1]){let[s,a,c,l,u,f]=t[o],h=Rt(10).map(d=>[a*(2*d-1),c-.061*(2*d-1)**2,s]);pt(n,"glass",[h,h.map(([d,p])=>[d,p-(o?.384:.208),s+(o?.18:-.036)])],{flip:!o,back:([d,p,m])=>[d,p,m+(o?-.159:.135)],wall:"frost"})}}var Gf=[0,-.137,25.143],ix=ct("fold",Gf,"x",-90,[0,0,0],11,30);function rx(n){let t=$(n,[0,-.468,24.766]);Qt(t,"white",[[-.447,1.467,1.414,.167,0,.231],[-.168,1.837,1.49,.04,0,.294],[.688,1.634,1.113,-.011,0,.189],[1.747,1.984,1.221,.069,0,.273],[2.23,1.742,1.191,.088,0,.3],[2.441,1.238,.994,.133,0,.295]],{n:16}),F(t,"white",0,2.555,.121,.423,.373,"y",.449,20),Wt(t,"white",0,3.131,.171,.771,.756,.72,27);let e=Rt(13).map(i=>{let r=(2*i-1)*1.161;return[[.799*Math.sin(r),3.209,.218+.739*Math.cos(r)],[.791*Math.sin(r),3.358,.224+.716*Math.cos(r)]]});pt(t,"white",e,{flip:!1,back:([i,r,o])=>[i*.936,r-.052,o-.096]}),Wt(t,"ceramic",0,3.075,.769,.622,.31,.199,18),w(t,"white",0,2.784,.773,.947,.211,.272,.077);for(let i of P){F(t,"white",i*.734,3.022,.133,.218,.187,"x",.202,14),w(t,"white",i*.693,1.888,.492,.221,.721,.361,.057,[-17,0,i*17]);let r=[i*.979,2.007,.211],o=[i*1.228,.783,.833],s=[i*.919,1.046,1.921];Zt(t,"white",r,o,.396,.328,14),Zt(t,"white",o,s,.339,.226,14),Wt(t,"white",...r,.388,.39,.399,14),Wt(t,"ceramic",...s,.297,.322,.299,14);let a=[i*.507,-.089,.172],c=[i*.703,.254,1.478];Zt(t,"white",a,c,.483,.456,14),Wt(t,"white",...c,.428,.428,.407,16),Zt(t,"white",c,[i*.674,-.41,1.739],.404,.333,14)}w(t,"ceramic",0,1.598,.661,.766,.572,.262,.079);for(let i of[-.211,.211])w(t,"white",i,1.616,.798,.166,.371,.061,.024)}function ox(n,t){let[,e,i]=Gf,r=n("D11",[0,3,15],{motion:t,joint:"两侧白销卡进 D10，底板和靠背随座椅转动，交替封住舱底方孔"});N(r,"white",[[22.156,-3.133],[27.217,-3.133],[27.217,-2.686],[22.624,-2.686],[22.624,2.007],[22.156,2.007]],0,4.436,.044);for(let s of P)N(r,"white",[[22.231,-2.989],[26.211,-2.989],[26.211,-1.902],[26.379,-1.832],[26.379,.426],[26.078,1.138],[24.695,1.139],[24.117,.671],[22.208,.67]],s*2.031,.399,.043),F(r,"white",s*2.437,e,i,.587,.938,"x",.581,28),F(r,"white",s*2.891,e,i,.527,.098,"x",.53,28);r=n("H35",[0,6,17],{motion:t,inside:!0,joint:"座椅嵌进 D11，背靠和下部仪表随白色框架同步转向"}),w(r,"graphite",0,-1.792,24.856,3.521,1.461,4.277,.186),N(r,"graphite",[[22.764,-1.878],[23.642,-1.878],[23.777,.229],[23.661,1.962],[23.414,2.363],[22.791,2.363]],0,3.377,.078),w(r,"graphite",0,2.496,23.098,1.883,1.33,.626,.149),w(r,"iron",0,2.732,23.427,1.529,.742,.218,.069);for(let s of P)w(r,"carbon",s*1.431,1.714,23.553,.523,1.324,.753,.116),w(r,"iron",s*1.514,-.47,24.391,.491,1.314,1.137,.103),w(r,"iron",s*1.489,-.652,25.583,.489,.993,1.094,.093),w(r,"carbon",s*1.379,-1.116,26.591,.603,.812,1.433,.13);N(r,"graphite",[[26.861,-2.481],[27.367,-2.357],[27.767,.374],[27.472,.498],[27.051,.41],[27.28,-1.122]],0,2.317,.079),w(r,"iron",0,.281,27.372,1.444,.249,.496,.053),r=n("D7",[0,11,19],{motion:t,joint:"座姿驾驶员放入 H35。模型只到小腿上段，头盔与手套同为白色"}),rx(r)}function r2(n,t){let e=[ix,...t],[,i,r]=Gf,o=n("D10",[0,-4,13],{motion:t,joint:"两侧孔座扣住 D11，经方孔翻转。后方短柱连接 H40 下轴"}),s=[[19.413,-3.316],[28.179,-3.316],[29.961,1.13],[29.493,1.201],[25.04,1.211],[23.53,1.567],[22.23,1.613],[21.58,1.313],[20.16,.91]],a=kt(1.503,1.503,2,28).map(([c,l])=>[r+c,i+l]);for(let c of P)N(o,"white",s,2.672*c,.636,.053,[a]),V(o,"white",2.674*c,i,r,1.007,.668,.611,"x",28),N(o,"white",[[19.628,-3.243],[25.154,-3.243],[25.064,1.183],[23.472,1.504],[22.2,1.516],[20.204,.86]],c*3.038,.12,.027),N(o,"white",[[25.292,-3.243],[28.151,-3.243],[29.918,1.092],[25.171,1.178]],c*3.038,.12,.028),V(o,"white",c*1.948,Bo[1],Bo[2],.829,.44,.81,"x",26),w(o,"white",c*2.237,-1.503,20.392,.285,.736,.745,.057),w(o,"ceramic",c*2.293,-2.352,20.621,.337,1.516,1.33,.087);w(o,"white",0,-3.067,20.644,5.448,.571,2.443,.119);for(let c of P)w(o,"white",c*2.489,-3.083,24.724,.37,.501,6.437,.043);ox(n,e)}var ji=[[0,-2.018,7.388],[0,-2.018,12.417]],Wf=8.475,$f=-.071,o2=n=>[n*16.446,-2.743,-3.899],sx=5.564,ax=n=>[n*5.167,3.137,-2.031],si=(n,t)=>t.map(([e,i])=>[e*n,i]),Sl=-10.454;function cx(n,t){let[e,i,r]=o2(t),o=t>0?"左":"右",s=Bn("fold",[-t*sx,0,0],14,31),a=ct("fold",o2(t),"z",t*90,[0,0,0],0,14),c=n(t>0?"A7":"A6",[t*11,-4,-1],{side:o,motion:[s],joint:"中间轴耳接外翼，两条边导轨滑入发动机罩下方"});Ct(c,"red",si(t,[[9.072,-8.983],[15.556,-8.983],[15.556,-6.531],[16.014,-6.531],[16.014,-1.149],[15.556,-1.149],[15.556,1.241],[9.072,1.241]]),i,.857,.067);for(let p of[-8.742,1.016])w(c,"red",t*12.149,i-.065,p,6.642,1.184,.558,.065);w(c,"red",t*9.338,i-.106,-3.871,1.229,1.269,10.397,.091),V(c,"red",e,i,-3.829,.678,.359,5.492,"z",36);for(let p of[-6.496,-1.153])V(c,"vermilion",e,i,p,.695,.353,.176,"z",32);c=n(t>0?"A11":"A12",[t*18,-3,3],{side:o,motion:[a,s],joint:"两端轴耳夹住内翼，先绕纵轴翻起，随后一起回收"});let u=Ct(c,"red",si(t,[[16.435,-8.998],[22.947,-9.963],[23.549,-9.852],[23.549,1.3],[16.44,1.3],[16.44,-.954],[17.338,-.954],[17.338,-6.702],[16.435,-6.702]]),i,.991,.079);for(let p of[-7.823,.149])V(c,"red",e,i,p,.672,.351,2.244,"z",32);F(c,"red",e,i,r,.298,10.242,"z",.301,24);for(let p of[-8.748,1.072])F(c,"vermilion",e,i,p,.394,.504,"z",.391,28);let h=N(c,"red",[[5.921,5.826],[2.874,-2.874],[-10.682,-2.874],[-10.745,-2.618],[-10.793,5.874],[-10.665,6.073],[5.786,6.073]],t*23.605,.663,.082),d=(p,m,x,g,_,v)=>it(p,x,m,v?_:g,v?g:_,.101,{radius:.042,reach:.116,wall:"crimson",floor:"crimson"});d(h,[0,90*t,0],[t*23.936,.829,-7.252],6.237,.123,!1),d(h,[0,90*t,0],[t*23.936,-.986,-4.087],3.461,.125,!0),d(u,[90,0,0],[t*20.621,i-.495,-6.715],5.411,.145,!1);for(let p of[-8.244,.669])w(c,"red",t*17.195,i+.14,p,.514,.793,.933,.063);xt(c,"た","外翼上表面",[t*20.315,i+.495,-7.784],[-90,0,180])}function lx(n,t,e){let i={side:e},r=t*7.078,o=n(t>0?"D9":"D8",[t*7,5,1],{...i,joint:"斜边对准主机身，夹住内翼滑轨，顶面露出发射舱"}),s=si(t,[[4.236,-.571],[10.13,5.354],[10.13,-10.441],[4.236,-10.441]]),a=si(t,[[4.578,-.625],[8.859,3.556],[8.859,-8.201],[4.578,-8.201]]),c=Ct(o,"white",s,3.129,1.056,.069,[a]);it(c,[t*9.111,3.657,-3.014],[-90,0,0],.106,8.745,.174,{wall:"whiteEdge",floor:"whiteEdge",radius:.033,reach:.145});for(let u of[1.397,-1.499,-4.499,-7.439])it(c,[t*9.669,3.657,u],[-90,0,0],.917,.124,.179,{wall:"whiteEdge",floor:"whiteEdge",radius:.023,reach:.11});w(o,"ceramic",t*9.577,.55,-2.399,.972,4.722,15.923,.088);for(let u of[-6.024,-3.009,-.081])w(o,"white",t*9.764,.889,u,1.018,5.33,2.892,.089),w(o,"white",t*9.538,2.705,u,1.351,1.854,2.859,.078);for(let[u,f]of[[-9.087,2.667],[3.033,2.982]])w(o,"white",t*9.709,.871,u,1.173,5.386,f,.075);w(o,"ceramic",t*9.577,-1.782,-3.942,.921,.309,10.981,.048);for(let[u,f]of[[-9.853,1.227],[3.119,2.909]])w(o,"white",t*9.709,-2.558,u,1.169,2.151,f,.086);for(let u of[-7.503,-1.4])V(o,"ceramic",t*5.167,3.137,u,.539,.312,.841,"z",24),w(o,"white",t*4.593,3.059,u,.491,.981,.914,.051);Ct(o,"off",si(t,[[4.433,-8.796],[4.433,-.097],[8.898,4.439],[9.36,4.37],[9.36,-8.796]]),1.016,.292,.063),o=n(t>0?"D13":"D12",[t*7,11,-3],{...i,motion:[ct("missiles",ax(t),"z",t*55)],joint:"沿机身纵向短轴翻起，盖板背面的两个发射孔随动"});let l=si(t,[[5.924,-.096],[8.514,2.408],[8.514,-7.936],[5.904,-7.936],[5.904,-6.921],[5.087,-6.921],[5.087,-2.065],[5.896,-2.065]]);Ct(o,"white",l,3.317,.683,.052),F(o,"white",t*5.167,3.137,-4.516,.226,6.704,"z",.226,24),F(o,"white",t*5.167,3.137,-4.516,.461,4.764,"z",.461,28),w(o,"ceramic",t*6.654,3.169,-4.468,3.487,.77,4.833,.059),w(o,"white",t*7.216,2.669,-4.373,2.391,.923,4.158,.061);for(let u of[-5.646,-3.49])F(o,"white",7.294*t,2.664,u,.827,1.028,"y",.817,28),V(o,"white",t*7.294,2.129,u,.824,.44,1.156,"y",28),V(o,"off",t*7.294,1.544,u,.688,.446,.272,"y",28),F(o,"carbon",t*7.294,2.046,u,.433,.063,"y",.433,24);xt(o,"く","发射舱盖上表面",[t*6.852,3.658,-3.666],[-90,0,t*90])}function ux(n,t,e){let i=n(t>0?"H37":"H36",[t*10,2,9],{side:e,inside:!0,joint:"进气栅槽向前，深色叶片根部嵌入红罩"}),r=$(i,[t*7.631,-.143,8.864],[0,23*t,0]);st(r,"carbon",[[-3.033,-2.81],[-2.621,-3.29],[2.628,-3.29],[3.043,-2.831],[3.043,2.931],[2.698,3.246],[-2.612,3.246],[-3.033,2.971]],-.167,1.12,.077);for(let l=0;l<4;l++){let u=(l-1.5)*1.458;N(r,"graphite",[[-.315,-3.129],[.453,-3.129],[1.196,-1.447],[1.198,-1.2],[.448,3.131],[-.353,3.131]],u,1.259,.064)}i=n(t>0?"H39":"H38",[t*6,0,-13],{side:e,inside:!0,joint:"三孔喷口，外侧大孔在核心块状态接 H34 的定位销"});let s=(l,u,f,h)=>{yt(i,"graphite",[t*l,u,-13.716],[0,0,1],[[h,.114],[h+.075,.012],[f-.125,.012],[f,.104],[f,.296],[f-.09,.426],[f-.095,1.321],[f-.137,1.989],[h-.111,1.967],[h-.04,1.52],[h,.411],[h,.114]],36),V(i,"carbon",t*l,u,-11.88,f-.108,h,1.376,"z",32),V(i,"gun",t*l,u,-12.654,f-.041,h+.071,.113,"z",32),F(i,"void",t*l,u,-10.935,f-.263,.562,"z",f-.268,28)},a=[[Wf,$f,1.986,1.441],[5.83,-1.876,1.156,.682],[5.83,1.748,1.161,.692]],c=si(t,[[4.584,-3.376],[10.299,-3.376],[10.299,2.657],[4.584,3.095]]);st(i,"carbon",c,-11.232,1.001,.066,a.map(([l,u,,f])=>kt(f*2+.253,f*2+.253,2,30).map(([h,d])=>[t*l+h,u+d])));for(let l of a)s(...l);for(let l of P)V(i,"iron",t*9.368,l*2.352,-12.179,.456,.216,1.445,"z",20),F(i,"carbon",t*9.368,l*2.352,-11.126,.376,.975,"z");w(i,"iron",t*6.631,-.517,-10.338,4.075,3.826,1.483,.203),F(i,"graphite",7.339*t,-.507,-9.166,1.111,1.584,"z",1.074,22)}function s2(n){let t=n("A10",[0,0,-5],{inside:!0,joint:"红色主机身设有贯通翼轨，中央的两个耳座接 H41"});for(let s of P){let a=si(s,[[.957,Sl],[4.004,Sl],[4.004,-.211],[10.376,6.272],[10.792,6.049],[10.792,8.076],[4.418,10.882],[4.418,6.667],[.957,6.667]]);Ct(t,"red",a,3.724,.715,.063);let c=si(s,[[2.156,Sl],[10.757,Sl],[10.757,8.174],[4.719,10.716],[4.719,5.761],[2.156,5.761]]),l=Ct(t,"red",c,-4.08,.734,.083);for(let h of[5.672,7.042])it(l,[s*7.011,-4.447,h],[90,0,0],3.852,.177,.262,{wall:"crimson",floor:"maroon",radius:.05});w(t,"red",s*10.996,-.19,7.138,.638,8.385,2.409,.081),w(t,"crimson",s*7.158,-.202,6.34,6.166,7.601,.881,.068),w(t,"red",s*4.178,-.1,7.795,.344,7.993,3.01,.061),w(t,"crimson",s*3.319,.871,-2.414,1.496,5.046,15.584,.084),w(t,"red",s*1.692,.239,-2.759,1.526,6.856,15.343,.063),w(t,"red",s*1.757,-3.93,-3.09,.932,.988,14.662,.108),w(t,"red",s*4.734,-1.269,-4.361,2.301,.768,10.168,.089),w(t,"crimson",s*6.375,-2.908,1.856,5.469,1.935,.614,.077),w(t,"red",s*3.576,-2.711,3.378,2.303,2.314,3.972,.099);let[,u,f]=ji[0];V(t,"red",s*2.392,u,f,1.368,.759,1.964,"x",32),w(t,"red",s*2.576,u-.014,5.799,1.976,2.166,2.981,.124),F(t,"red",s*1.793,u,f,.633,3.499,"x",.608,28)}for(let s of[-8.87,1.625])w(t,"red",0,-2.376,s,3.16,2.863,1.541,.082);for(let s of P){let a=s>0?"左":"右";lx(n,s,a),cx(n,s),ux(n,s,a)}let e=n("A9",[0,1,-21],{joint:"夹住两个三孔喷口，顶部豁口让出尾翼摆动空间"}),i=[[-11.146,-4.282],[-4.018,-4.282],[-4.018,-2.383],[4.018,-2.383],[4.018,-4.282],[11.146,-4.282],[11.146,3.616],[1.032,4.414],[1.032,1.712],[-1.032,1.712],[-1.032,4.414],[-11.146,3.616]],r=P.map(s=>si(s,[[4.393,-3.614],[10.571,-3.614],[10.571,2.923],[4.393,3.441]])),o=st(e,"red",i,-12.352,2.837,.091,r);for(let s of P)it(o,[s*1.997,.826,-13.77],[0,180,0],2.835,.279,.333,{floor:"maroon",wall:"crimson",radius:.05});it(o,[0,-.461,-13.77],[0,180,0],6.169,.364,.38,{floor:"maroon",wall:"crimson",radius:.071})}function a2(n,t){let e=n("D6",[0,-9,6],{motion:t,joint:"底板中央留槽给 H41，挡住上方的 B1，侧壁朝机头方向变薄"}),[,i,r]=ji[1],s=Ct(e,"white",[[-3.69,11.033],[-1.452,11.033],[-1.362,11.18],[-1.362,13.904],[1.362,13.904],[1.362,11.18],[1.452,11.033],[3.69,11.033],[3.838,11.332],[3.838,19.47],[-3.838,19.47],[-3.838,11.332]],-3.767,.62,.074);it(s,[0,-4.077,16.75],[90,0,0],5.561,4.735,.122,{wall:"ceramic",floor:"white",stations:[[.959,.96,.7],[.949,.953,1]],reach:.103,radius:.344});for(let u of P)N(e,"white",[[10.961,-2.444],[11.128,-3.67],[11.311,-3.903],[19.472,-3.903],[20.68,1.144],[20.72,1.26],[12.677,1.26],[11.145,1.15]],u*3.526,.673,.064),N(e,"white",[[11.138,-3.679],[14.074,-3.716],[14.074,.593],[13.61,1.134],[11.141,1.134]],u*2.339,1.937,.063),V(e,"ceramic",u*2.331,i,r,1.188,.777,2.064,"x",28),F(e,"white",u*3.797,i,r,.731,.944,"x",.749,32),F(e,"white",u*4.331,i,r,.665,.247,"x",.664,30);F(e,"white",0,i,r,.615,6.324,"x",.615,32),w(e,"ceramic",0,.566,12.61,3.727,1.297,2.878,.066),e=n("B1",[0,12,6],{motion:t,joint:"开口罩住机鼻，D6 插入下端蓝框内，留出透明舱盖后移的通道"});let a=[[7.014,2.557],[9.683,4.344],[14.23,5.604],[19.963,5.712],[20.147,5.447],[22.668,1.625],[22.528,1.482],[11.097,1.482],[9.518,2.452]];for(let u of P){let f=N(e,"blue",a,u*3.561,.701,.065);N(e,"blue",[[19.684,-3.99],[21.272,-3.99],[22.647,1.579],[21.093,1.747]],u*3.661,.912,.096),N(e,"blue",[[19.714,-4.039],[21.336,-4.039],[21.394,-3.411],[19.837,-3.411]],u*3.652,.896,.067),it(f,[u*3.9115,2.611,10.869],[0,u*90,0],3.58,1.589,.209,{profile:u>0?[[-2.067,-.335],[1.451,-.006],[.006,1.26]]:[[2.067,-.335],[-.006,1.26],[-1.451,-.006]],wall:"navy",floor:"blue",stations:[[.89,.813,.582],[.888,.806,1]]}),u>0&&xt(e,"こ","机鼻朝左可见的座舱侧面",[u*3.9115,2.568,18.703],[0,u*90,0],{depth:.127,base:["blue"]})}w(e,"blue",0,-3.827,20.501,7.925,.696,1.564,.118);let l=[[7.016,2.877,3.751],[7.426,3.158,3.763],[10.18,4.891,3.789],[13.976,5.923,3.809],[14.372,5.951,3.803],[19.719,5.99,3.772],[20.042,5.909,3.706]].map(([u,f,h],d)=>{let p=d<3?.48:.24;return[[-h,f-p,u],[-h+.545,f-.037,u],[-h+.786,f,u],[0,f,u],[h-.786,f,u],[h-.545,f-.037,u],[h,f-p,u]]});pt(e,"blue",l,{flat:!0,back:([u,f,h])=>[u,f-.508,h]}),N(e,"blue",[[8.137,2.569],[10.139,4.579],[12.507,4.868],[12.491,1.414],[11.097,1.407],[9.623,2.597]],0,6.709,.073);for(let u of P)Zt(e,"navy",[u*.777,3.058,7.36],[u*.437,5.114,10.977],.074,.074,10);N(e,"blue",[[7.114,2.519],[7.134,3.162],[9.973,5.161],[11.048,5.18],[10.761,4.692],[9.646,4.301]],0,1.212,.19)}var c2=[0,2.581,-2.984],l2=(n,t,e,i=32)=>kt(2*e,2*e,2,i).map(([r,o])=>[n+r,t+o]),Xf=ct("fold",ji[0],"x",99.6,[0,0,0],45,100),u2=ct("fold",ji[1],"x",80.4,[0,0,0],45,100);function f2(n){let t=Bn("fold",[0,0,5.952],54,98),e=ct("fold",c2,"x",-48.176,[0,0,0],54,98),i=n("A8",[0,13,-10],{motion:[e,t],joint:"一体垂尾由 B3 前拉，向后倒入两侧发动机之间的中槽"}),[,r,o]=c2,a=N(i,"red",[[-3.338,3.296],[-3.338,4.312],[-9.886,15.302],[-10.876,15.928],[-14.244,15.928],[-14.451,15.674],[-14.239,15.282],[-13.677,15.281],[-13.995,14.452],[-14.112,14.317],[-12.998,13.941],[-11.272,7.937],[-9.226,4.528],[-7.702,3.398],[-6.821,3.419],[-5.648,2.678],[-3.639,2.601]],0,.937,.064);V(i,"red",0,r,o,.871,.439,.816,"x",32),N(i,"red",[[o-.549,r+.432],[o-.491,r+.853],[o-2.702,r+.945],[o-2.461,r-.22],[o-.688,r-.526]],0,.773,.027,[l2(o-1.281,r+.118,.295)]),F(i,"red",0,r-.153,o-2.133,.353,1.667,"x",.353,24),Zt(i,"vermilion",[0,15.848,-14.312],[0,15.848,-10.886],.641,.641,20),Zt(i,"red",[0,14.496,-14.01],[0,14.496,-11.193],.514,.518,16);for(let d of P)it(a,[d*.468,10.946,-10.927],[0,d*90,0],.117,5.733,.094,{radius:.043,reach:.126,wall:"crimson",floor:"crimson"}),xt(i,d>0?"N":"M",d>0?"机鼻朝左的一面":"机鼻朝右的一面",[.4685*d,7.989,-8.063],[0,90*d,0],{depth:.078,base:["red"]});i=n("B3",[0,9,-6],{motion:[t],joint:"横销穿入 A8 的根部圆孔。上侧窄臂随折叠向机头方向前移"});for(let d of P)N(i,"blue",[[o-.61,r-.171],[o-.39,r-.607],[o+.09,r-.655],[o+1.225,r-.186],[o+1.537,r+.885],[o+.677,r+1.114],[o-.447,r+.511]],.678*d,.284,.036),V(i,"navy",d*.692,r,o,.701,.394,.309,"x",26);F(i,"blue",0,r,o,.357,1.609,"x",.357,24),N(i,"blue",[[o+1.002,2.017],[o+1.863,1.884],[o+4.654,1.884],[o+5.207,2.445],[o+5.207,3.454],[o+1.074,3.571],[o+1.013,3.294]],0,1.377,.073),w(i,"blue",0,3.882,o+3.708,1.581,1.021,6.042,.145),F(i,"blue",0,2.728,o+4.868,.41,1.711,"x",.41,24),i=n("H41",[0,-4,7],{inside:!0,motion:[Xf],joint:"闭合圆孔套在 A10 横轴，开口端由下方扣住 D6 的白色横销"});let[,c,l]=ji[0],u=ji[1][2],f=Rt(36).map(d=>{let p=3.938-4.734*d;return[u+.797*Math.cos(p),c+.797*Math.sin(p)]}),h=[[l-1.089,c-.435],[l-.734,c-.937],[l-.208,c-1.165],[l+.277,c-1.112],[l+.793,c-.795],[u-1.374,c-.795],[u-1.289,c-1.112],[u-1.094,c-1.205],[u-.748,c-1.168],[u-.529,c-.904],[u-.514,c-.688],...f,[u+.514,c-.682],[u+.521,c-.938],[u+.652,c-1.046],...Rt(16).map(d=>{let p=-.831+2.411*d;return[u+1.153*Math.cos(p),c+1.151*Math.sin(p)]}),[l-.484,c+1.095],[l-1.113,c+.476]];N(i,"graphite",h,0,1.998,.056,[l2(l,c,.846)]),V(i,"iron",0,c,l,1.198,.738,2.327,"x",36);for(let d of P)w(i,"carbon",d*1.031,c+.119,(l+u)/2-.089,.225,.542,u-l-2.001,.064)}function h2(n){let t=n("C2",[0,-11,-6],{support:!0,joint:"斜杆上端对准 A10 腹部，窄脚插入 C3 尖角方孔"}),e=-10.523;N(t,"glass",[[e-2.207,-29.054],[e+2.096,-29.045],[2.36,-6.678],[2.103,-4.526],[-2.963,-4.526],[-3.126,-5.781]],0,1.494,.112);for(let o of[-1,1])qe(t,"glass",[0,-28.994,e+1.863*o],[0,-5.763,-.491+o*2.411],2.662,.77,.094);w(t,"glass",0,-29.121,e,3.57,.558,4.178,.113),w(t,"glass",0,-30.107,e,1.863,1.983,2.133,.098),w(t,"glass",0,-5.014,-.563,6.04,.83,5.173,.161),w(t,"glass",0,-4.015,-.585,1.783,1.511,2.841,.112);for(let o of P)w(t,"glass",o*2.285,-5.431,-.563,.693,.551,4.979,.066);t=n("C3",[0,-17,0],{support:!0,joint:"尖角朝机尾，底边向两侧展开"});let i=[[-1.541,-12.858],[1.541,-12.858],[21.699,20.841],[21.385,21.777],[20.073,21.998],[.384,14.129],[-.384,14.129],[-20.073,21.998],[-21.385,21.777],[-21.699,20.841]],r=[[-1.192,e-1.298],[1.192,e-1.298],[1.192,e+1.298],[-1.192,e+1.298]];Ct(t,"glass",i,-30.843,1.004,.117,[r]),Ct(t,"glass",[[-1.671,e-1.918],[1.671,e-1.918],[2.753,e+2.371],[-2.753,e+2.371]],-30.018,1.023,.073,[r]),F(t,"glass",0,-31.431,e,1.695,.545,"y",1.796,28);for(let o of P)F(t,"glass",o*20.362,-31.424,20.627,1.078,.589,"y",1.081,28),qe(t,"glass",[o*2.268,-30.317,e+1.93],[o*20.081,-30.317,20.275],.756,.727,.101),qe(t,"glass",[o*.168,-30.32,13.531],[o*20.351,-30.32,21.04],.797,.691,.134)}var qf=()=>ae(0,133.14,.167,-90,0,0);function d2(){let n=Gt("core"),t=Bn("fold",[0,0,-4.92],5,43),e=e2(),i={...Bn("blockDoor",[0,0,4.26]),follow:"shutter"},r=[u2,Xf],o=[i,t,...r];s2(n),f2(n),h2(n),a2(n,r),r2(n,o);let s=n("B2",[0,0,24],{motion:o,joint:"装入 D10 前端，顶面凹槽接 H42 仪表罩"}),a=$(s,[0,0,0],[90,0,0]),c=Qt(a,"blue",[[29.96,6.32,4.483,.9,0,.098],[30.35,6.418,4.436,.92,0,.103],[36.93,5.13,2.37,1.59,0,.09],[37.4,4.75,2.02,1.59,0,.085]]),l=c.geometry.attributes.position;for(let u=0;u<l.count;u++)l.getY(u)<30&&l.setY(u,30.205-.408*(l.getZ(u)+1.234));c.geometry.computeVertexNormals();for(let u of P)for(let f=0;f<2;f++)it(c,[u*3.11,31.79,.28+f*.87],[0,u*90,0],.259,1.924,.34,{radius:.041,wall:"blueEdge",floor:"deep",stations:[[.87,.98,.108],[.78,.953,1]]});it(c,[0,31.626,-.968],[14.501,180,0],1.913,1.686,1.205,{reach:.21,radius:.086,wall:"navy",floor:"blueEdge"}),s=n("H42",[0,8,25],{motion:o,inside:!0,joint:"前仪表板压入 B2"}),N(s,"carbon",[[30.198,1.529],[33.557,.632],[34.046,.607],[33.782,.933],[32.654,1.977],[30.339,2.921],[30.176,2.811]],0,4.135,.099),w(s,"carbon",0,.963,31.568,1.445,1.325,1.181,.092,[-14,0,0]),w(s,"carbon",0,1.769,29.394,2.868,.864,1.594,.131,[-14,0,0]),w(s,"iron",0,1.693,28.946,2.04,.762,.521,.121,[-14,0,0]),s=n("H40",[0,7,13],{motion:[...e.arm,...o],joint:"下轴嵌入 D10，上轴接 C1，开舱时向后摆"}),n2(s),s=n("C1",[0,13,22],{motion:[...e.lid,...o],joint:"由 H40 托起并后移，核心块状态沿机鼻退入蓝罩"}),i2(s)}function Zf(n,t){let e=Y(((t[n.key]??0)-n.from)/(n.to-n.from));if(!n.follow)return e;let i=n.followFrom||0,r=n.followTo||100;return Math.max(e,Y(((t[n.follow]||0)-i)/(r-i))*(n.followRate??1))}function bi(n,t,e){for(let i of t){let r=Zf(i,e),o=i.track?i.track(r,e):(i.base||0)+i.angle*r;(r||o)&&n.premultiply(Ar(i.pivot,i.axis,o,i.shift.map(s=>s*r)))}return n}var ee=n=>n===1?"left":"right",Jn=n=>ae(n*26.19,151.31,1.13,0,0,n*7.89),jf=n=>[17.404*n,150.64,1.13],Kf=n=>ii(jf(n)).applyMatrix4(Jn(n).invert()).toArray(),El=6.051,Jf=.752,Qf=n=>({follow:ee(n)+"Pitch",followFrom:10,followRate:.284}),Cl=n=>({key:ee(n)+"Shoulder",from:0,to:100,follow:ee(n)+"Arm",followTo:15,followRate:.184}),th=(n,t=!1)=>[[ee(n)+"Arm",El],[ee(n)+"Shoulder",Jf]].map(([e,i],r)=>({...ct(e,[0,0,0],"x",0,t?[i*n*Math.cos(7.89*lt),-i*Math.sin(7.89*lt),0]:[n*i,0,0]),...r?Cl(n):Qf(n)})),eh=n=>[ct(ee(n)+"Arm",Kf(n),"z",n*47),...th(n,!0)],Rl=n=>[ct(ee(n)+"Pitch",[0,0,0],"x",-68),...eh(n)],Oo=2.259,Tl=n=>[-4.943*n,4.179+Oo,0],p2=n=>[ct(ee(n)+"Arm",Tl(n),"z",-4.03*n,[0,0,0],0,6),{...ct(ee(n)+"Shoulder",Tl(n),"z",n*25.92),...Cl(n),base:-7.89*n},...Rl(n)],Br=[[0,-20.741,3.755],[0,-27.426,3.755]],Or=(n,t=2)=>{let e=ee(n),i=Rl(n),r=ct(e+"Elbow",Br[0],"x",-85.038),o={...ct(e+"Elbow",Br[1],"x",-73.228),base:-11.2},s=ct(e+"Twist",[0,-7.742,0],"y",-93*n),a=ct(e+"Out",s.pivot,"y",32*n);return[o,r,s,a,...i].slice(2-t)},Il=n=>[n*2.398,-52.857,0],Al=[0,-48.161,0],nh=n=>[ct(ee(n)+"Tilt",Al,"x",17.5),ct(ee(n)+"Lean",Al,"z",-n*18),...Or(n)],Pl=n=>[ct(ee(n)+"Wrist",Il(n),"z",n*72),...nh(n)],fx=n=>[-n*1.53,-56.531,.21],ih=(n,t)=>Jn(n).multiply(bi(ae(...fx(n)),Pl(n),t)),m2=(n,t)=>Jn(n).multiply(bi(ae(0,-37.34,-6.76),Or(n),t)),oa=n=>ae(18.37*n,70.24,-1.57,3,n*6,n*9.5,"ZXY"),Yf=[0,26.658,-.536],g2=20.8,sa=n=>oa(n).multiply(Ar(Yf,"y",n*g2)),On=[[0,4.047,-4.76],[0,-4.07,-4.76]],ra=[72.5,78],Ki=(n,t=2)=>{let e=ee(n),i=ct(e+"Knee",On[0],"x",ra[0]),r=ct(e+"Knee",On[1],"x",ra[1]),o=ct(e+"Knee",Yf,"y",-n*g2,[0,0,0],0,31),s=ct(e+"Knee",Yf,"y",-n*15.987,[0,0,0],38,94);return[r,i,o,s].slice(2-t)};var Dl=n=>ae(28.719*n,0,-5.166,0,28.674*n,0);function rh(n,t){let e=sa(n);return e.clone().multiply(bi(ae(0,0,0),Ki(n),t)).multiply(e.invert())}var Mi=[0,8.305,.418],wi=[0,15.151,.418],Ll=12.236,kl=[0,21.319,.418],y2=n=>[0,27.898,n>0?4.682:-5.254],Fl=n=>[0,8.426,n>0?9.368:-7.874],v2=-40.135,Ul=.147,Nl=5.187,MR=[-1,1].map(n=>[n*Nl,v2-3.384,Ul]),oh=12.473,hx=11.534,dx=2.279,sh=1.848,[px,ah,zo]=Mi,mx=9.78,_2=n=>Ar(Mi,"z",n*mx),aa=n=>Dl(n).multiply(_2(n)),b2=(n,t)=>j(...y2(n)).applyMatrix4(_2(t)).toArray();function x2(n,t,e=1){let[i,r,o]=Fl(n),[s,a,c]=b2(n,e),l=t*Ll*lt,u=a-ah-Math.cos(l)*(r-ah)+Math.sin(l)*(o-zo),f=c-zo-Math.sin(l)*(r-ah)-Math.cos(l)*(o-zo),h=Math.hypot(u,f);return{deg:Math.atan2(f,u)/lt,roll:Math.atan2(i-s,h)/lt,len:Math.hypot(h,s-i)}}function ch(n,t,e,i,r,o,s,a){let c=Rt(15).map(l=>{let u=a+(s-a)*l;return[Math.sqrt(Math.max(0,r*r-u*u)),u]});yt(n,t,e,i,[[0,s-.39],[o-.125,s-.39],[o,s-.23],[o,a-.096],[o-.093,a],...c,[0,s]],40)}var lh=(n,t,e=0)=>e?i=>x2(n,i,e).roll:i=>x2(n,i).deg-t*i;function gx(n,t,e){for(let i of[1,-1]){let r=b2(i,n),o=Fl(i),s=(l,u)=>[n,0].map(f=>({...ct(ee(n)+"Ankle",l,f?"z":"x",0),solver:["ankle",i,u,f],track:lh(i,u,f)})),a=t("J2",[0,9,12*i],{joint:(i>0?"脚背":"脚跟")+"双杆，球头朝下压入 J18。两支圆杆各自进入 J1 的空心缸套",motion:[...s(o,Ll),e]}),c=$(a,o);Wt(c,"gun",0,0,0,1.648,1.648,1.648,32),F(c,"iron",0,1.939,0,.928,1.992,"y",.868,32),w(c,"gun",0,2.957,0,sh*2+.239,.784,2.143,.229);for(let l of P)yt(c,"alloy",[l*sh,0,0],[0,1,0],[[0,2.587],[1.126,2.587],[1.167,2.679],[1.167,3.207],[1.011,3.397],[.993,oh-.147],[.876,oh],[0,oh]],36);a=t("J1",[0,14,12*i],{joint:(i>0?"前":"后")+"双缸，上球头压入 J6。侧边的两道短横筋连着左右套筒",motion:s(r,0)}),c=$(a,r),Wt(c,"alloy",0,0,0,1.636,1.636,1.636,32),F(c,"iron",0,-1.908,0,.843,1.881,"y",.751,28);for(let l of P){let u=sh*l,f=hx,h=dx;yt(c,"graphite",[u,0,0],[0,1,0],[[0,-h-.046],[1.122,-h-.046],[1.122,-f+.121],[1.203,-f],[1.478,-f],[1.572,-f+.118],[1.572,-f+.637],[1.655,-f+.779],[1.655,-4.121],[1.595,-4.057],[1.595,-h-.209],[1.43,-h],[0,-h]],36)}w(c,"graphite",0,-3.043,0,2.882,1.343,2.857,.156),w(c,"iron",0,-7.055,0,1.376,8.891,.417,.093);for(let l=0;l<2;l++)w(c,"gun",0,-6.184-l*2.185,0,1.321,.583,2.97,.099)}}function xx(n,t){let e=t("J6",[0,14,0],{joint:"中间的方口接 J10，小腿外侧的两排横格对准 U 形窗口。前后弧口收 J1 双缸的上球头"}),i=$(e);aa(n).invert().multiply(sa(n)).decompose(i.position,i.quaternion,i.scale);let s=$(i,[0,v2,Ul]);Ct(s,"graphite",[[-4.047,-3.274],[4.047,-3.274],[4.047,3.274],[-4.047,3.274]],-1.148,2.256,.132,[[[-3.569,-2.371],[3.569,-2.371],[3.569,2.371],[-3.569,2.371]]]);for(let l of P)N(s,"graphite",[[-3.701,-.267],[-3.414,-.148],[-2.309,-.148],[-2.258,-6.939],[2.257,-6.939],[2.301,-.148],[3.421,-.148],[3.74,-.327],[3.786,-3.391],[3.541,-4.399],[3.455,-8.003],[3.189,-8.281],[-3.239,-8.281],[-3.504,-8.013],[-3.532,-4.469],[-3.771,-3.416]],5.068*l,1.708,.095),w(s,"iron",3.796*l,-4.11,0,.561,5.147,5.664,.104),w(s,"graphite",3.975*l,-7.01,0,1.037,2.768,5.697,.184),w(s,"gun",5.064*l,-1.737,2.965,1.973,3.171,1.372,.15),w(s,"gun",5.064*l,-1.737,-2.965,1.973,3.171,1.372,.15);w(s,"iron",0,-6.892,0,7.775,1.393,6.046,.181),F(e,"iron",...kl,1.215,10.257,"x",1.214,40),V(e,"graphite",...kl,2.023,1.018,2.802,"x",36);let[,a,c]=kl;for(let l of P)N(e,"graphite",[[c-2.534,a+2.285],[c-2.448,a-.647],[c-1.243,a-1.763],[c+1.509,a-1.763],[c+2.425,a-.672],[c+2.346,a+2.284]],4.398*l,1.445,.155),V(e,"steel",5.064*l,a,c,1.769,1.216,.304,"x",32),yx(e,l)}function yx(n,t){let e=$(n,y2(t)),i=o=>[-.689,-.62,-.447,-.203,0,.222,.514,.826,1.008,1.18,1.369,1.503,1.601].map((s,a)=>Rt(36).map(c=>{let l=(62.5+c*235)*lt,u=o?Math.sqrt(1.751**2-s*s):Math.min(2.196,2.176-.139*s)-.076*+(a===0);return[u*Math.sin(l),s,t*u*Math.cos(l)]}));pt(e,"graphite",i(!1),{back:i(!0),inner:"iron",flip:t>0});let r=Rt(24).map(o=>[-1.994*Math.cos(o*Math.PI),1.994*Math.sin(o*Math.PI)]);st(e,"graphite",[[-2.824,-.523],[-2.634,-.692],[-2.103,-.692],[-1.994,-.414],...r,[1.994,-.513],[2.162,-.693],[2.643,-.693],[2.811,-.391],[2.811,1.928],[2.54,2.453],[2.26,2.836],[-2.476,2.835],[-2.824,2.136]],1.073*t,.876,.103),Ct(e,"graphite",[[-4.077,-1.636],[4.077,-1.636],[4.077,.149],[2.418,1.428],[2.178,1.461],[-2.148,1.461],[-4.077,.169]],2.496,1.041,.114,[kt(5.12,1.725,2.762,26).map(([o,s])=>[o,s-.207])]).rotation.z=t>0?0:Math.PI;for(let o of P)w(e,"graphite",3.149*o,1.18,-.872*t,1.493,3.478,1.745,.181),Ct(e,"gun",[[2.514,-1.523],[4.482,-1.519],[5.129,-1.047],[5.133,.511],[4.679,.896],[3.508,1.053],[2.803,1.332]].map(([s,a])=>[s*o,a*t]),.937,.703,.146)}function vx(n,t){let e=t("PC5",[0,9,1],{joint:"球座压入 J18 中孔，凹面朝上接 J8"});ch(e,"rubber",Mi,[0,1,0],2.717,3.854,-2.692,1.586),V(e,"rubber",px,9.642,zo,4.021,3.411,.519,"y",44),e=n("J8",[0,9,-4],{joint:"上叉与 J6 横销扣合，下端球头置入 PC5。中段的窄颈用来卡住 J7"}),Wt(e,"iron",...Mi,2.584,2.584,2.584,40),yt(e,"gun",[0,0,zo],[0,1,0],[[0,9.342],[1.597,9.342],[1.597,10.767],[2.868,10.872],[3.04,11.104],[3.049,11.81],[2.528,11.99],[2.528,12.351],[3.203,12.533],[3.262,13.428],[3.112,13.557],[2.375,13.558],[2.375,16.473],[2.83,16.56],[2.831,16.794],[0,16.794]],44);for(let s of P){let[,a,c]=kl,l=[[-1.481,16.728],[-1.457,18.007],[-2.12,a-.871],[-2.179,a+.412],[-2.01,a+1.152],[-1.753,a+1.663],[-1.362,a+1.691],[-1.144,a+1.09],[-1.251,a+.82]],u=Rt(28).map(f=>{let h=(-213.8+247.6*f)*lt;return[Math.cos(h)*1.507,a+Math.sin(h)*1.507]});N(e,"graphite",[...l.slice(0,-1),...u,...l.slice(0,-1).reverse().map(([f,h])=>[-f,h])].map(([f,h])=>[c+f,h]),2.429*s,1.554,.089),w(e,"gun",1.994*s,17.413,c,1.167,1.534,2.239,.154)}e=n("J7",[0,5,11],{joint:"开口朝后，扣住 J8 窄颈。左右两只短轴支承 J17"});let i=Rt(52).map(s=>-2.315+s*4.63),r=3.657,o=(s,a)=>[Math.sin(s)*a,zo+a*Math.cos(s)];Ct(e,"graphite",[...i.map(s=>o(s,r)),...i.reverse().map(s=>o(s,2.591))],wi[1],2.538,.102);for(let s of P)yt(e,"gun",wi,[s,0,0],[[0,3.405],[1.463,3.405],[1.534,3.436],[1.544,5.67],[2.491,5.827],[2.49,6.619],[1.798,6.787],[1.781,9.937],[1.623,10.133],[0,10.133]],36)}function M2(n,t,e,i){vx(t,e),xx(n,t),gx(n,e,i)}var zl=[0,5.551,10.65],Bl=[0,6.226,16.266],Hl=[0,5.471,-5.267],Ol=(n,t,e)=>kt(e*2,e*2,2,32).map(([i,r])=>[n+i,t+r]),w2=[8.576,-1.428],S2=[8.865,5.941],uh={front:S2,back:w2};function _x(n){let t=n("J19",[0,-12,2],{joint:"双环朝向地面，前后红板的内缘都给它留出开口"});Ct(t,"iron",[[-3.66,-6.794],[3.66,-6.794],[5.129,-5.419],[4.377,12.39],[4.218,14.176],[-4.218,14.176],[-4.377,12.39],[-5.129,-5.419]],2.634,1.457,.167);for(let i of[-1.075,8.918]){let r=(o,s)=>yt(t,o,[0,0,i],[0,-1,0],s,48);r("graphite",[[0,-2.372],[4.937,-2.372],[5.045,-2.218],[5.045,-1.155],[4.916,-.836],[4.706,-.743],[4.477,-.74],[4.378,-.863],[4.364,-1.737],[0,-1.737]]),r("alloy",[[3.954,-1.946],[4.052,-1.934],[4.244,-1.695],[4.247,-.862],[4.187,-.591],[4.088,-.514],[3.865,-.527],[3.664,-.618],[3.276,-1.828],[3.954,-1.946]]),r("carbon",[[0,-1.858],[3.534,-1.858],[3.108,-1.222],[2.765,-1.121],[2.532,-1.177],[0,-1.177]]),r("gun",[[0,-1.306],[2.263,-1.306],[2.23,-1.061],[2.026,-.849],[1.654,-.849],[1.587,-1.233],[0,-1.233]]),r("iron",[[0,-1.343],[1.477,-1.343],[1.325,-1.146],[0,-1.146]]);for(let o=0;o<12;o++){let s=$(t,[0,0,i],[0,o*30,0]);w(s,"iron",0,1.397,2.787,.295,.746,1.147,.092,[0,0,0])}}for(let i of P){for(let r of[-5.919,4.383,13.442])w(t,"graphite",3.102*i,1.952,r,2.613,1.167,.731,.103);w(t,"alloy",2.774*i,1.544,4.255,.473,.646,.715,.079)}}function bx(n){let t=n("J18",[0,3,4],{joint:"中央圆孔承装 PC5。前后球窝各接 J2，前后横销分别支承掌部与后跟"});Ct(t,"graphite",[[-3.594,-9.969],[3.594,-9.969],[4.581,-8.951],[4.581,-3.348],[5.247,-2.152],[5.247,3.019],[4.349,4.174],[4.349,11.837],[3.122,12.84],[-3.122,12.84],[-4.349,11.837],[-4.349,4.174],[-5.247,3.019],[-5.247,-2.152],[-4.581,-3.348],[-4.581,-8.951]],4.222,1.374,.116,[Ol(0,Mi[2],3.312)]);let[,i,r]=Mi;V(t,"graphite",0,6.965,r,5.354,4.166,4.682,"y",48),V(t,"gun",0,9.253,r,5.172,4.203,.562,"y",48),V(t,"iron",0,4.946,r,4.362,3.58,.427,"y",48);for(let o of P){let s=Fl(o);ch(t,"graphite",s,[0,1,0],1.79,2.473,-1.761,.514),w(t,"gun",0,5.52,s[2],4.354,1.883,4.816,.367);for(let a of P)w(t,"graphite",3.373*a,6.244,s[2],1.634,3.58,4.756,.178),w(t,"gun",3.627*a,7.423,o*5.521+.465,.999,2.453,3.307,.183),F(t,"alloy",3.542*a,7.933,o*6.321+.44,.829,1.644,"y",.808,28),w(t,"graphite",2.99*a,6.136,4.356*o+.456,2.046,3.143,2.039,.233)}F(t,"alloy",...Hl,1.122,14.587,"x",1.113,36),F(t,"alloy",...zl,1.36,16.811,"x",1.362,36),N(t,"graphite",[[11.337,3.823],[11.378,7.604],[11.987,9.543],[12.41,9.559],[13.925,8.505],[13.975,4.951],[13.726,3.961]],0,6.221,.191)}function Mx(n){let t=n("J24",[0,1,-13],{joint:"后跟铰链套在 J18 横销两端。后两孔让 F3 插入，下面的小柱朝向 A16"}),[,e,i]=Hl;for(let r of P){N(t,"graphite",[[i-1.337,e-1.362],[i-2.681,4.779],[i-2.814,6.732],[i-.551,7.343],[i+.798,7.261],[i+1.873,6.383],[i+1.974,4.473],[i+.584,e-1.723]],r*5.992,2.411,.14,[Ol(i,e,1.387)]),V(t,"iron",7.132*r,e,i,1.8,1.25,.649,"x",36),w(t,"graphite",r*7.317,3.637,-5.068,2.056,1.177,4.548,.267),w(t,"graphite",r*8.611,3.822,-3.991,2.12,1.162,6.487,.211);for(let a of[-1,1])N(t,"gun",[[-6.44,4.251],[-3.67,6.016],[-2.526,6.016],[-1.917,5.448],[-1.768,4.084]],(8.447+.716*a)*r,.412,.082);let[o,s]=w2;V(t,"gun",o*r,2.574,s,1.178,.574,3.146,"y",32),F(t,"iron",o*r,1.172,s,.793,.576,"y",.784,28)}Ct(t,"graphite",[[-7.201,-7.748],[-5.145,-11.421],[5.145,-11.421],[7.201,-7.748],[6.226,-7.282],[4.418,-10.74],[-4.418,-10.74],[-6.226,-7.282]],4.267,1.234,.11)}function wx(n,t){let[,e,i]=zl,[,r,o]=Bl,s=[Ol(i,e,1.595),Ol(o,r,1.363)],a=[[8.446,3.697],[8.182,5.418],[8.416,6.68],[9.015,7.425],[9.939,7.915],[11.527,7.982],[16.898,8.026],[18.068,7.209],[18.267,5.029],[17.485,3.523],[14.023,3.538],[9.537,3.599]];for(let l of P){let u=n(l>0?"J20":"J21",[l*11,3,10],{joint:"前掌轴板包住 J18 的横销，大孔在后。两个轴心之间的间距固定"});N(u,"graphite",a,5.305*l,1.243,.126,s),w(u,"gun",l*5.22,5.318,7.016,1.068,3.658,3.785,.193),w(u,"gun",l*6.496,4.016,6.556,1.747,1.27,2.46,.211),u=n(l>0?"J22":"J23",[l*15,1,9],{joint:"前掌外夹板。双孔露出两根短销的端部，底柱嵌到 A15 的孔里"}),N(u,"graphite",a,6.863*l,1.43,.12,s),V(u,"gun",7.678*l,e,i,2.158,1.479,1.186,"x",36),V(u,"gun",7.767*l,r,o,1.904,1.296,.832,"x",36),N(u,"iron",[[3.816,3.473],[4.052,5.972],[4.598,6.372],[5.99,6.372],[5.99,4.571],[8.742,4.571],[9.642,3.364],[16.734,3.305],[16.753,2.597],[6.602,2.577]],l*8.487,2.077,.104),w(u,"graphite",l*8.193,5.071,4.374,2.775,1.913,1.035,.151);let[f,h]=S2;V(u,"gun",f*l,2.348,h,1.207,.546,2.629,"y",32),F(u,"iron",f*l,.938,h,.791,.477,"y",.789,28),F(u,"graphite",f*l,2.114,14.734,.686,2.064,"y",.709,28)}let c=t("J25",[0,3,15],{joint:"前销嵌入掌侧小孔，末端双齿承接 A14，独立抬起脚尖"});F(c,"alloy",...Bl,1.119,16.873,"x",1.124,36),V(c,"graphite",0,r,o,1.545,1.083,8.287,"x",36);for(let l of P)w(c,"graphite",2.996*l,5.703,18.942,1.679,1.811,6.012,.29),w(c,"gun",3.062*l,4.35,21.271,2.046,2.756,3.152,.359),w(c,"graphite",4.488*l,4.409,21.322,4.463,1.251,2.571,.203);w(c,"graphite",0,4.611,20.112,6.259,1.778,2.467,.254)}function T2(n,t,e,i){bx(n),_x(n),Mx(t),wx(e,i)}var zr=(n,t,e)=>kt(2*e,2*e,2,32).map(([i,r])=>[n+i,t+r]),Ho=(n,t)=>n.map(([e,i])=>[e*t,i]);function Vl(n,t,e,i,r=.114,o=!1){let s=[[0,r],[.027,0],[.972,0],[1,.72*r]],a=e.concat(e.slice().reverse().map(l=>l.concat(1))),c=s.map(([l,u])=>a.map(([f,h,d,p,m,x,g,_,v=0])=>{let y=v?i-u*.52:u;return[vt(f,d,l)+g*y,vt(t==="red"?.138:m,x,l),vt(h,p,l)+_*y]}));rn(n,t,o?c.map(l=>l.reverse()):c,31)}var fh=n=>n.slice().reverse().map(([t,e,i,r,o,s,a,c])=>[-t,e,-i,r,o,s,-a,c]).concat(n);function Sx(n,t){let[e,i]=uh.back,o=Ct(n,"red",[[5.493,1.41],[11.248,1.41],[10.985,-9.735],[7.853,-12.482],[-7.853,-12.482],[-10.985,-9.735],[-11.248,1.41],[-5.493,1.41],[-5.493,-7.107],[5.493,-7.107]],.858,.948,.093,P.map(a=>zr(e*a,i,1.513)));Vl(n,"red",fh([[7.751,-12.968,7.529,-12.212,.384,4.944,-.229,1],[8.289,-12.818,8.035,-12.117,.384,4.867,-.473,.922],[11.184,-10.193,10.59,-9.936,.379,4.482,-.791,.695],[11.457,-9.636,10.786,-9.246,.373,4.396,-.959,.16],[11.546,-5.391,10.822,-5.342,.367,4.142,-1,.025],[11.736,1.463,10.971,1.187,.366,4.024,-1,.026]]),.571);for(let a of P){let c=Ho([[6.02,1.352],[11.436,1.352],[11.375,-3.534],[6.02,-3.534]],a);Ct(n,"red",c,.323,.643,.063,[zr(e*a,i,1.535)]),Ct(n,"red",Ho([[6.015,-3.917],[11.312,-3.917],[11.16,-9.488],[8.167,-12.346],[4.703,-12.346],[4.703,-7.623],[6.015,-7.623]],a),.344,.66,.077,[zr(a*8.413,-8.053,.865)]),V(n,"crimson",a*8.413,.602,-8.053,.843,.711,.569,"y",32),w(n,"red",a*3.963,.344,-9.965,.487,.644,3.47,.06),w(n,"red",a*7.311,1.801,-10.339,1.94,1.483,2.469,.217)}let s=Ct(n,"red",[[-3.69,-12.408],[3.69,-12.408],[3.69,-7.665],[2.468,-7.665],[2.468,-10.99],[-2.468,-10.99],[-2.468,-7.665],[-3.69,-7.665]],.323,.646,.069);xt(n,"う","红色后跟正后方",[0,1.891,-12.705],[9.39,180,0,"YXZ"]),xt(n,t>0?"け":"さ","红色后跟外侧",[t*11.412,1.716,-2.142],[-11.28,t*90,0,"YXZ"])}function Tx(n,t){let[e,i]=uh.front,r=[[5.671,2.473],[11.722,2.473],[12.144,17.348],[9.116,17.362],[8.688,18.429],[-8.688,18.429],[-9.116,17.362],[-12.144,17.348],[-11.722,2.473],[-5.671,2.473],[-5.671,15.679],[5.671,15.679]],o=P.flatMap(a=>[zr(e*a,i,1.574),zr(a*e,14.734,.963)]);Ct(n,"red",r,.825,.983,.106,o);for(let a of P)Vl(n,"red",[[12.185*a,2.274,11.149*a,2.195,.354,4.293,-a,0],[12.361*a,6.204,11.422*a,6.204,.354,4.587,-a,.032],[12.508*a,12.734,11.591*a,12.734,.354,5.584,-a,.013],[12.534*a,18.464,11.522*a,18.509,.354,6.213,-a,.035]],.743,.117,a===-1),Ct(n,"red",Ho([[6.149,2.506],[11.871,2.506],[12.044,8.294],[6.149,8.294]],a),.322,.644,.088,[zr(e*a,i,1.595)]),Ct(n,"red",Ho([[6.111,8.723],[12.138,8.723],[12.249,16.364],[11.133,17.393],[7.402,17.393],[6.085,16.328]],a),.336,.672,.073,[zr(e*a,14.734,.952)]),V(n,"crimson",a*e,.578,14.734,.865,.799,.657,"y",32),w(n,"red",10.965*a,2.13,10.296,.801,2.853,15.992,.131),w(n,"red",9.713*a,2.437,17.921,4.248,3.571,.883,.167),w(n,"red",5.824*a,1.347,17.217,2.475,1.582,2.186,.196);let s=Ct(n,"red",[[-5.384,15.928],[5.384,15.928],[5.384,17.989],[3.711,17.989],[3.711,18.516],[-3.711,18.516],[-3.711,17.989],[-5.384,17.989]],.369,.738,.091);it(s,[0,0,17.192],[90,0,0],2.036,1.553,.183,{wall:"crimson",floor:"red",radius:.171}),n.traverse(a=>{if(!a.isMesh)return;a.updateMatrix();let c=a.matrix.clone().invert(),l=a.geometry.attributes.position;for(let u=0;u<l.count;u++){let f=j().fromBufferAttribute(l,u).applyMatrix4(a.matrix);f.z+=.663*Y((3.742-f.z)/1.21)*Y((1.561-f.y)/1.337),f.applyMatrix4(c),l.setXYZ(u,...f.toArray())}a.geometry.computeVertexNormals()}),xt(n,t>0?"け":"さ","前掌外侧",[t*12.266,1.636,15.976],[-10.19,t*90,0,"YXZ"]),t<0&&(xt(n,"ぬ","右前掌内侧靠脚尖",[12.134,2.014,11.74],[-10.31,91,0,"YXZ"]),xt(n,"な","右前掌内侧靠脚跟",[11.96,1.897,8.259],[-11.52,91,0,"YXZ"]))}function Ax(n,t){Ct(n,"red",[[12.158,18.853],[11.49,23.534],[8.428,29.121],[7.148,29.367],[-7.148,29.367],[-8.428,29.121],[-11.49,23.534],[-12.158,18.853]],.846,.932,.115),Vl(n,"red",fh([[7.782,30.207,7.526,26.85,.412,6.614,-.119,-1],[8.762,29.867,8.427,26.562,.416,6.561,-.607,-.921],[9.474,28.973,8.919,25.951,.404,6.516,-.811,-.673],[12.325,23.219,11.227,21.851,.372,6.311,-.943,-.223],[12.528,22.575,11.462,21.211,.361,6.248,-1,-.093],[12.554,18.787,11.506,18.824,.358,6.176,-1,-.004]]),.647,.109,!0);for(let i of P)Ct(n,"red",Ho([[2.326,18.943],[4.606,18.943],[4.606,20.473],[5.025,20.473],[5.025,18.943],[10.551,18.943],[10.551,24.132],[8.357,28.588],[7.548,28.836],[2.326,28.836]],i),.349,.698,.073),Ct(n,"red",Ho([[2.412,29.212],[7.854,29.212],[7.225,29.604],[2.412,29.886]],i),.362,.621,.066),w(n,"vermilion",i*7.997,2.152,20.511,1.195,2.692,2.766,.215),w(n,"red",i*4.053,1.795,23.035,6.385,1.754,1.073,.226),w(n,"red",i*9.142,1.368,19.509,4.288,1.541,1.137,.216);Ct(n,"red",[[-1.871,19.454],[1.871,19.454],[1.871,29.647],[-1.871,29.647]],.331,.662,.069),w(n,"red",0,2.346,26.996,13.271,.677,1.053,.151),xt(n,"つ","红色脚尖外侧",[t*12.369,1.691,21.205],[-10.23,t*91.472,1.771*t,"YXZ"])}function A2(n,t,e,i){Sx(t("A16",[0,-10,-9],{joint:"U 形后底板，两侧长孔对准 J24，中央留出足底后环"}),n),Tx(e("A15",[0,-10,9],{joint:"前掌底板。透过后方两个大孔可见深色定位柱，中间露出 J19"}),n),Ax(i("A14",[0,-6,17],{joint:"脚尖套在 J25 双齿上，沿前掌小销抬起"}),n)}function Ex(n){let t=n("F1",[0,9,13],{joint:"脚背上方的缺口给 J2 留出行程。脚背跟随前掌，脚尖抬起时从两侧包住白甲"}),i=ce([[2.214,4.482,10.991,6.391,10.521,8.299,8.641,8.713,6.064],[3.997,4.581,11.146,7.072,10.43,9.087,8.737,9.67,5.968],[6.266,4.823,11.319,8.026,10.383,11.539,8.115,12.015,5.052],[8.491,5.156,11.402,9.31,10.294,13.26,7.598,13.515,4.183],[10.837,5.506,11.489,9.809,9.963,13.977,7.032,14.326,4.142],[12.678,5.791,11.483,9.683,9.787,13.695,6.891,14.041,3.773],[14.077,5.967,11.467,9.678,9.551,13.377,6.783,13.574,3.532],[15.641,6.112,11.401,9.462,9.371,12.826,6.714,12.988,3.532],[17.371,6.278,11.086,9.051,9.152,12.047,6.663,12.168,3.532],[18.201,6.339,10.802,8.785,8.977,11.695,6.597,11.84,3.532],[18.724,5.946,10.639,8.657,8.845,11.482,6.531,11.623,3.532],[21.278,5.839,10.093,8.247,8.227,10.3,6.281,10.451,3.532],[23.324,5.81,8.892,7.69,7.804,9.34,6.068,9.517,3.532],[24.311,5.81,8.219,7.329,7.38,8.694,5.931,8.832,3.532],[25.259,5.846,7.62,7.048,7.087,7.704,5.857,7.83,3.532],[26.002,5.847,7.152,6.313,6.837,6.71,5.873,6.734,3.532]],3,.337).map(([s,a,c,l,u,f,h,d,p])=>{let m=[[c-.089,a,s],[c,a+.126,s]],x=Math.min(1.011,(f-a)*.115);for(let g=1;g<=7;g++){let _=g/7,v=vt(c,h,_)+_*(1-_)*x;m.push([v,vt(a+.126,f,_),s])}return m.push([h-.146,f+.034,s],[p,d-.021,s]),m.map(([g,_,v])=>[-g,_,v]).concat([[0,d,s]],m.reverse())}),o=pt(t,"white",i,{hole:(s,a)=>s<24&&a>=10&&a<12,back:([s,a,c],l,u)=>{let f=Math.min(u,22-u),h=f<2?.674:f<=8?.674-.034*(f-1):f===9?.369:.025,d=f<2?0:f<=8?.063*(f-1):f===9?.457:.729;return[s-Math.sign(s)*h,a-d,c-(l===i.length-1?.235:0)]},inner:"ceramic"});for(let s of P){let a=5.348*s,c=[-65.108,s*1.706,0,"YXZ"];for(let l of P)it(o,[a+l*.503,11.341-s*l*.026,19.18],c,.166,1.143,.217,{radius:.03,reach:.435,floor:"off",wall:"whiteEdge"});it(o,[a,11.034,19.819],c,1.187,.177,.202,{radius:.028,reach:.435,floor:"off",wall:"whiteEdge"})}}function Cx(n){let t=n("F3",[0,5,-14],{joint:"从后跟上方套入，两侧留空。后边缘的短脚对准 J24"});Vl(t,"white",fh([[7.447,-12.148,6.633,-12.156,5.072,8.051,-.127,1],[7.895,-11.924,7.239,-11.986,5.018,8.029,-.421,.89],[10.411,-9.697,9.228,-9.546,4.604,7.888,-.816,.618],[10.602,-9.158,9.377,-9.196,4.547,7.883,-1,.204],[10.726,-5.383,9.515,-5.392,4.321,7.929,-1,.019],[10.849,1.292,9.744,1.047,4.168,8.321,-1,.015]]),.753,.127);for(let e of P)w(t,"ceramic",6.654*e,5.122,-11.279,1.04,1.521,.71,.103),w(t,"white",e*9.34,.5*(4.283+7.831),.907,1.434,3.548,.972,.126)}function E2(n,t){Cx(n),Ex(t)}var[,Si,Ti]=wi;function Rx(n,t){let e=Rt(37).map(o=>.358+o*5.567),i=(o,s)=>[Ti+o*Math.sin(s),Si+o*Math.cos(s)],r=e.map(o=>i(3.727,o)).concat(e.slice().reverse().map(o=>i(1.976,o)));N(n,"graphite",r,t*9.136,2.13,.124),V(n,"iron",t*8.104,Si,Ti,3.636,1.945,.324,"x",44),F(n,"graphite",t*10.471,Si,Ti,3.873,.412,[t,0,0],3.834,40),w(n,"gun",10.683*t,Si,Ti,.221,.596,6.346,.061),w(n,"gun",10.66*t,Si,Ti,.238,6.745,1.365,.061)}var C2=n=>n.slice().reverse().map(([t,e,i,r,o,s])=>[-t,e,i,-r,o,s]).concat(n),R2=(n,t,e=.111)=>{let i=n.map(([a,c,l,u,f,h],d)=>{let p=n[Math.max(d-1,0)],m=n[Math.min(d+1,n.length-1)],x=j(m[0]-p[0]+m[3]-p[3],0,m[2]-p[2]+m[5]-p[5]);return j(x.z,0,-x.x).normalize()}),r=(a,c)=>a.map(([l,u,f],h)=>[l+c*i[h].x,u,f+c*i[h].z]),o=a=>n.map(([c,l,u,f,h,d])=>[vt(c,f,a),vt(l,h,a),vt(u,d,a)]),s=[r(o(0),e),o(.024),o(.973),r(o(1),e)];return[s,s.map((a,c)=>r(a,t-(c===0||c===3?e:0)))]};function Ix(n,t){let e=(c,l)=>yt(t,c,wi,[n,0,0],l,56),i=e("white",[[3.891,8.106],[4.441,8.106],[4.65,8.205],[4.772,8.405],[4.826,8.622],[4.809,12.502],[4.776,13.025],[4.722,13.324],[4.571,13.503],[4.388,13.622],[4.179,13.644],[4.081,13.606],[4.014,13.508],[4.014,13.146],[3.906,13.146],[3.915,10.841],[3.918,8.193],[3.891,8.106]]),r=i.geometry.attributes.position;for(let c=0;c<r.count;c++){let l=r.getZ(c)-Ti,u=r.getY(c)-Si,f=Y(((l+Math.max(0,-u)*.61)/Math.hypot(l,u)-.449)/.123);n*r.getX(c)<9&&r.setX(c,r.getX(c)+n*2.101*f)}i.geometry.computeVertexNormals(),e("ceramic",[[0,10.893],[4.319,10.893],[4.319,13.117],[3.995,13.117],[3.747,13.157],[0,13.157]]),e("seam",[[3.718,13.082],[4.014,13.082],[4.014,13.193],[3.718,13.193],[3.718,13.082]]);let o=e("white",[[0,13.129],[3.755,13.129],[3.826,13.3],[3.827,13.777],[3.751,13.872],[3.621,13.927],[3.512,13.933],[0,13.933]]),s=[0,90*n,49.55*n,"YXZ"];it(o,[13.933*n,Si,Ti],s,7.326,.911,.379,{floor:"off",wall:"whiteEdge",radius:.122,reach:.227,stations:[[.995,.931,.096],[.966,.924,.927],[.947,.874,1]]});let a=$(t,[13.561*n,Si,Ti],s.slice(0,3),"YXZ");for(let c of P)w(a,"ceramic",2.315*c,0,.046,.153,.726,.177,.024)}function Px(n,t){let e=t("J17",[0,4,14],{joint:"轴套上方有缺口，内孔扣住 J7。罩上 E3 后，内框的纵筋和横纹会被遮住"});for(let c of P)Rx(e,c);let i=C2([[6.871,13.548,15.986,6.416,20.327,13.953],[7.379,13.534,15.732,6.78,20.317,13.774],[10.322,13.44,11.973,9.918,19.462,10.436],[10.398,13.231,11.188,10.039,19.286,9.862],[10.084,13.107,4.612,10.103,17.825,4.076],[9.92,13.166,2.737,9.982,17.069,2.825]]),[r,o]=R2(i,.447,.069);pt(e,"graphite",r,{flip:!0,back:o,inner:"gun"});for(let c of[-5.551,-2.797,0,2.797,5.551]){let l=$(e,[c,17.081,14.804],[-16.465,0,0]);w(l,"gun",0,.246,.2,1.277,7.583,.546,.11);for(let u=0;u<3;u++)w(l,"graphite",0,-2.472+u*2.044,.449,1.252,1.804,.19,.073)}for(let c of P){let l=$(e,[c*9.941,15.905,8.016],[9.663,c*5,1.31*c],"YXZ");for(let u=0;u<2;u++){w(l,"graphite",.119*c,.059,-1.283+2.655*u,.628,5.71,1.228,.108);for(let f=0;f<2;f++)w(l,"gun",.414*c,-1.36+2.155*f,-1.283+2.655*u,.138,1.94,1.171,.065)}}e=t("E3",[0,9,21],{joint:"白色开口罩从前面包住 J17。下沿偏左或偏右印有红色警示"});let[s,a]=R2(C2([[7.622,12.786,17.65,6.871,21.632,14.664],[8.038,12.798,17.536,7.348,21.521,14.543],[8.388,12.795,17.273,7.631,21.424,14.333],[11.359,12.848,12.305,10.649,20.767,10.935],[11.706,12.847,11.688,10.985,20.572,10.348],[11.772,12.82,11.363,11.131,20.475,9.893],[11.393,12.537,6.044,11.173,18.409,5.692],[11.321,12.675,5.451,11.143,18.123,5.399]]),.641,.137);pt(e,"white",s,{flip:!0,back:a,inner:"ceramic"}),xt(e,"お","踝甲前缘",[n*2.299,13.984,17.225],[-16.35,0,0]);for(let c of P)Ix(c,t(c>0?"E10":"E11",[c*18,0,0],{joint:"圆盖扣住 J17 外侧。斜槽朝外，与踝甲一起抬起"}))}function Dx(n,t){let e=t("F2",[0,6,-19],{joint:"开口朝前，两侧卡爪扣住 J7 的横轴。抬起后跟时绕横轴上让，顶边凹口露出后活塞"}),i=[[3.676,-10.046,3.676,-9.085,9.901,15.111],[3.928,-10.046,3.928,-9.085,9.901,15.158],[4.126,-10.046,4.126,-9.085,9.902,15.314],[4.237,-10.046,4.237,-9.085,9.908,15.583],[4.273,-10.046,4.273,-9.085,9.912,16.016],[4.369,-10.046,4.369,-9.085,9.917,16.307],[4.62,-10.046,4.62,-9.085,9.926,16.397],[6.385,-10.046,6.31,-9.085,9.992,16.397],[6.743,-10.014,6.472,-9.059,10.015,16.412],[7.075,-9.926,6.587,-8.982,10.044,16.444],[7.42,-9.666,6.702,-8.844,10.115,16.581],[7.678,-9.326,6.783,-8.665,10.197,16.695],[7.837,-9.009,6.812,-8.531,10.238,16.792],[7.888,-8.657,6.823,-8.369,10.252,16.9],[7.888,-7.34,6.823,-7.324,10.203,17.431],[7.888,-5.8,6.823,-5.8,9.96,18.134]],r=i.slice().reverse().map(([a,c,l,u,f,h])=>[-a,c,-l,u,f,h]).concat(i),o=a=>[0,.027,.97,1].map((c,l)=>r.map(([u,f,h,d,p,m])=>{let x=l===0||l===3?.118:0,g=a?1-x:x;return[vt(u,h,g),vt(p,m,c),vt(f,d,g)]})),s=pt(e,"white",o(!1),{back:o(!0),inner:"ceramic",smoothSides:!0});xt(e,n>0?"い":"あ","后踝护甲开口下方",[n*2.737,13.759,-10.061],[0,180,0]);for(let a of P){let c=(d,p,m,x)=>it(s,[a*d,p,-10.0465],[0,180,0],m,x,.217,{floor:"off",wall:"whiteEdge",radius:.032,reach:.225});c(6.051,13.423,.162,2.326);for(let d of P)c(5.754,13.423+1.241*d,.688,.15);N(e,"white",[[-9.899,16.385],[-8.707,16.85],[-7.231,17.41],[-5.935,17.966],[-5.934,17.117],[-7.071,16.523],[-8.491,15.841],[-9.202,15.189],[-9.703,15.047]],a*5.654,2.547,.081);let f=Rt(31).map(d=>.392-d*3.927).map(d=>[Ti+1.947*Math.sin(d),Si+1.947*Math.cos(d)]),h=[[-6.129,10.203],[-6.129,17.717],[-5.522,18.056],[-3.631,19.632],[-2.463,19.771],[.311,19.771],[1.422,19.321],[2.192,18.219],[2.394,17.125],[1.679,16.811],...f,[1.962,13.526],[2.216,13.411],[2.216,12.142],[1.264,10.839],[-.049,10.173],[-5.509,9.931],[-5.966,10.058]];N(e,"white",h,a*7.355,1.058,.092)}}function I2(n,t,e){Px(n,t),Dx(n,e)}var Hr={arch:21.085,toe:-24.817,heel:21.173,cuff:-16.892,lift:-10.908,rearPitch:10.852,rearHeel:11.346};function P2(){for(let n of P){let t=ee(n),e=Dl(n),i=t+"-foot",r=ct(t+"Ankle",Mi,"x",Ll),o=[r],s={...ct(t+"Cuff",wi,"x",Hr.cuff),base:Hr.lift},a=ct(t+"Arch",zl,"x",Hr.arch),c=ct(t+"Heel",Hl,"x",Hr.heel),l=ct(t+"Toe",Bl,"x",Hr.toe),u=Gt(i,aa(n)),f=Gt(i,e,o),h=Gt(i,e,[c,...o]),d=Gt(i,e,[a,...o]),p=Gt(i,e,[l,a,...o]),m=Gt(i,aa(n),[s]);T2(f,h,d,p),A2(n,h,d,p),E2(h,d),M2(n,u,f,r);let x=Gt(i,aa(n),[ct(t+"Ankle",wi,"x",Hr.rearPitch),ct(t+"Heel",wi,"x",Hr.rearHeel)]);I2(n,m,x)}}var Gl=[0,7.576,4.221],Wl=[0,13.678,4.954],la=[0,-7.68,4.04],ua=[0,-12.667,-2.718],Ji=12.385,dh=7.829,D2=([n,t,e],i,r)=>{let o=t-i[1],s=e-i[2],a=Math.cos(r*lt),c=Math.sin(r*lt);return[n,i[1]+a*o-c*s,i[2]+c*o+a*s]},hh=(n,t)=>Math.atan2(t[2]-n[2],t[1]-n[1])/lt,kx=(n,t)=>(n-t+540)%360-180;function L2(n){let t=ra[1]*n,[,e,i]=la,r=D2(ua,On[1],t),o=r[1]-e,s=r[2]-i,a=Math.hypot(o,s),c=(Ji*Ji-dh*dh+a*a)/(2*a),l=Math.sqrt(Ji*Ji-c*c),u=[0,e+(c*o+l*s)/a,i+(c*s-l*o)/a],f=D2(Wl,On[0],-ra[0]*n);return{C:u,top:hh(Gl,f),outer:hh(la,u),bar:hh(r,u)-t}}var ca=L2(0),mh=n=>t=>kx(L2(t)[n],ca[n]),sI=ca.C,k2=(n,t,e,i=32)=>kt(2*e,2*e,2,i).map(([r,o])=>[r+n,o+t]);function Lx(n,t,e){let i=(l,u)=>({...ct(ee(n)+"Knee",l,"x",0),solver:["knee",u],track:mh(u)}),r=(l,u)=>[i(u,l),...Ki(n,1)],o=t("J9",[0,1,10],{joint:"下端短销夹在膝框内，双活塞沿 J5 正面导道伸缩",motion:r("top",Gl)}),s=$(o,Gl,[ca.top,0,0]);F(s,"iron",0,0,0,.841,8.949,"x",.847,36),F(s,"graphite",0,0,0,1.298,5.056,"x",1.299,36);for(let l of P){for(let[u,f,h,d]of[[5.074,.756,9.193,"alloy"],[13.847,1.168,9.252,"graphite"]]){let p=F(s,d,1.382*l,u,0,f,h,"y",f,28),{position:m,normal:x}=p.geometry.attributes;for(let g=0;g<m.count;g++)m.getZ(g)<-.28*f&&(m.setZ(g,-.28*f),Math.abs(x.getY(g))<.1&&x.setXYZ(g,0,0,-1))}w(s,"iron",1.382*l,10.072,.168,2.195,.671,1.068,.141)}w(s,"graphite",0,17.473,.131,4.926,1.876,.913,.235),o=t("J12",[0,-3,13],{joint:"上销嵌入两侧膝框，下销穿过 J11 的叉口。屈膝时从折叠位向外张开",motion:r("outer",la)}),s=$(o,la,[ca.outer,0,0]),F(s,"iron",0,0,0,.832,8.91,"x",.827,32),F(s,"gun",0,0,0,1.284,4.474,"x",1.276,32),F(s,"iron",0,Ji,0,.712,5.447,"x",.707,32);for(let l of P){let u=l*1.911;F(s,"graphite",u,0,0,1.485,1.448,"x",1.486,32),F(s,"graphite",u,Ji,0,1.716,1.438,"x",1.724,32),N(s,"graphite",[[-1.285,-.015],[-1.024,1.104],[-1.031,8.438],[-1.459,9.067],[-1.497,Ji],[1.551,Ji],[1.551,9.264],[1.087,8.544],[1.087,.526]],u,1.392,.116),w(s,"alloy",u+l*.653,5.96,0,.226,5.829,.474,.068)}o=e("J11",[-n*8,1,2],{motion:[i(ua,"bar"),...Ki(n,2)],joint:"两端开口分别扣在 J10 与 J12 横销上。中间两个小窗随板转动"}),s=$(o,ua,[ca.bar,0,0]);let a=dh,c=[[.635,1.326],[.982,.691],[.911,-.233],[.663,-1.583],[1.116,-1.583],[1.562,-.962],[1.562,1.344],[1.301,1.816],[1.301,a-1.736],[1.561,a-1.161],[1.561,a+.909],[1.128,a+1.406],[.599,a+1.406],[.964,a+.235],[.88,a-.481],[.581,a-.779],[-.581,a-.779],[-.88,a-.481],[-.964,a+.235],[-.599,a+1.406],[-1.128,a+1.406],[-1.561,a+.909],[-1.561,a-1.161],[-1.301,a-1.736],[-1.301,1.816],[-1.562,1.344],[-1.562,-.962],[-1.116,-1.583],[-.663,-1.583],[-.911,-.233],[-.982,.691],[-.635,1.326]];N(s,"alloy",c,0,1.861,.062,[[[-.754,2.058],[.731,2.058],[.731,3.399],[-.754,4.837]],[[-.754,5.665],[.731,4.172],[.731,6.09],[-.754,6.09]]])}var ph=n=>[0,n*90,n*46];function Fx(n,t){let e=[0,0,0];yt(n,"gun",e,[t,0,0],[[0,4.381],[4.263,4.381],[4.385,4.52],[4.374,4.673],[4.321,4.815],[4.211,4.912],[3.398,4.912],[3.264,4.858],[2.996,4.857],[2.932,4.922],[2.868,5.094],[2.826,7.396],[2.803,7.442],[0,7.442]],56);let r=$(n,e,ph(t)),o=2.765,s=Math.asin(.611/o),a=Array.from({length:29},(l,u)=>{let f=s+(Math.PI-2*s)*u/28;return[o*Math.cos(f),o*Math.sin(f)]}),c=[[1.313,.096],[1.399,.162],[1.421,.489],[1.553,.611],...a,[-1.553,.611],[-1.421,.489],[-1.399,.162],[-1.313,.096]];for(let l of P)st(r,"gun",c.map(u=>u.map(f=>f*l)),7.83,.865,.047);w(r,"iron",0,0,8.001,2.818,.284,.22,.028)}function Ux(n,t){let e=n("E4",[t*20,0,0],{joint:"白色圆盖从外侧套上膝框凸轴。盖背两键对准斜槽，斜线方向见说明书第 15、16 页"});yt(e,"white",[0,0,0],[t,0,0],[[3.178,5.042],[3.874,5.042],[4.198,5.22],[4.342,5.584],[4.296,7.773],[4.18,8.755],[4.019,9.362],[3.786,9.571],[3.543,9.728],[3.139,9.733],[3.015,9.682],[2.963,9.531],[2.962,8.973],[2.805,8.763],[0,8.763],[0,8.554],[2.842,8.554],[2.984,8.395],[3.042,5.178],[3.178,5.042]],56);let i=$(e,[0,0,0],ph(t));for(let o of P)st(i,"off",[[1.606,-.339],[1.694,-.408],[3.133,-.464],[3.133,.464],[1.694,.408],[1.606,.339]].map(s=>s.map(a=>a*o)),8.145,1.045,.037);F(e,"seam",t*8.853,0,0,2.947,.441,"x",2.944,56);let r=yt(e,"white",[0,0,0],[t,0,0],[[0,8.801],[2.856,8.801],[2.832,9.371],[2.8,9.452],[2.714,9.4985],[0,9.4985]],56);it(r,[9.4985*t,0,0],ph(t),5.289,.797,.37,{floor:"ceramic",wall:"whiteEdge",reach:.235,radius:.096,stations:[[.986,.861,.154],[.977,.823,1]]}),w(i,"white",0,0,9.167,2.711,.688,.196,.046)}function $l(n,[,t,e],i){let r=i;yt(n,"graphite",[0,t,e],[1,0,0],[[1.398,-2.486],[r-.148,-2.486],[r-.041,-2.442],[r,-2.353],[r,-.741],[r-.119,-.622],[2.383,-.622],[2.383,.622],[r-.119,.622],[r,.741],[r,2.353],[r-.041,2.442],[r-.148,2.486],[1.398,2.486],[1.398,-2.486]],40),V(n,"iron",0,t,e,2.479,2.311,1.052,"x",40)}function Nx(n,t,e){N(n,"graphite",[[-9.535,1.398],[-9.43,3.289],[-9.233,5.166],[-8.498,6.906],[-7.934,8.305],[-6.977,8.036],[-7.534,5.917],[-7.855,4.101],[-7.802,-4.071],[-7.49,-5.989],[-7.193,-8.483],[-7.972,-8.875],[-9.026,-5.521],[-9.298,-3.164],[-9.439,-1.27]],t*3.319,1.356,.086);let r=3.22*t,o=e?t*1.034:t*2.983;if(e)V(n,"graphite",o,0,-6.293,1.027,.683,5.185,"x",32),V(n,"gun",t*1.07,1.127,-1.38,1.098,.673,5.146,"x",32),V(n,"gun",t*1.07,-1.127,-1.38,1.098,.673,5.146,"x",32),N(n,"graphite",[[-6.947,.396],[-8.095,.443],[-8.068,2.243],[-8.454,2.725],[-9.333,2.482],[-9.709,2.27],[-9.724,-.551],[-9.271,-.851],[-9.128,-1.484],[-8.562,-1.429],[-7.996,-1.154],[-7.196,-.875]],0,4.927,.144),w(n,"gun",0,-1.131,-9.196,4.667,1.115,.816,.075),w(n,"gun",t*2.954,.446,-8.535,1.567,3.059,1.552,.096),w(n,"graphite",t*.715,0,-3.651,5.941,1.304,3.672,.103);else for(let[s,a]of[[0,-6.293],[1.127,-1.38],[-1.127,-1.38]])F(n,"graphite",r,s,a,.986,1.089,"x",1.002,32),F(n,"iron",1.591*t,s,a,.525,3.092,"x",.523,28)}function Bx(n,t){for(let e of P)N(n,"gun",[[-1.004,4.994],[.21,5.084],[1.677,4.92],[3.276,4.159],[5.017,3.584],[5.22,5.006],[3.381,5.446],[2.913,6.242],[2.342,6.974],[-.172,7.955],[-2.861,8.137],[-4.215,8.031],[-4.362,7.423],[-6.035,6.665],[-6.593,5.724],[-6.116,6.056],[-5.315,6.373],[-4.414,6.396],[-3.251,5.962],[-2.494,5.054]].map(([r,o])=>[r,o*e]),4.537*t,.321,.075)}function F2(n,t,e){Lx(n,t,e);let i=n<0;for(let l of P){let u=l===n,f=t(i?u?"J15":"J16":u?"J13":"J14",[l*12,2,1],{joint:"两个后孔分别夹住 J5 和 J10。两侧小孔收进 J9 与 J12 的短销"}),d=N(f,"graphite",[[-9.361,1.393],[-9.256,3.271],[-8.993,5.971],[-7.936,8.192],[-5.961,9.234],[-3.649,10.835],[.47,10.228],[5.733,8.551],[5.721,6.361],[5.315,4.823],[4.193,1.336],[4.238,-1.321],[5.422,-4.982],[5.686,-6.431],[5.687,-7.891],[5.324,-8.861],[.164,-10.743],[-3.221,-10.999],[-6.704,-9.706],[-7.876,-8.872],[-8.862,-5.625],[-9.139,-3.113],[-9.286,-1.32]],l*4.034,1.106,.135,[...On.map(([,p,m])=>k2(m,p,2.097)),...[Gl,la].map(([,p,m])=>k2(m,p,1.125,24))]);fn(d,[p=>p.x-6.981,p=>p.x-7.614],p=>{let m=Math.max(0,Math.min(1,(p.x-6.981)/.633));return p.z-=l*.562*m*(.5+l*p.z/1.106),p}),it(d,[l*4.025,0,-8.069],[0,l*90,0],.702,2.182,.185,{floor:"iron",wall:"graphite",radius:.096,reach:.167,stations:[[.801,.938,.235],[.766,.897,1]]}),Fx(f,l),Nx(f,l,u),Bx(f,l),w(f,"iron",1.817*l,0,1.087,3.527,2.944,2.374,.254),w(f,"graphite",1.742*l,0,2.772,3.314,7.982,2.971,.335),Ux(t,l)}let r=t("E9",[0,6,13],{joint:"白色五角承片随膝框转动，弯膝时从 E12 下方露出"}),o=[[-8.385,3.203,7.043,6.492],[-8.213,3.38,7.468,6.048],[-6.072,4.384,8.458,6.067],[-4.914,4.799,8.982,5.845],[-2.612,5.107,10.086,5.084],[-1.124,5.241,10.799,4.542],[.154,5.307,10.991,4.493],[1.328,5.232,10.751,4.57],[2.331,5.114,10.27,4.919],[4.932,4.792,9.018,5.829],[6.41,4.26,8.308,6.089],[8.123,3.434,7.484,6.104],[8.444,3.286,6.813,6.368]],s=l=>o.map(([u,f,h,d])=>{let p=l?d:h,m=l?1:-1,x=[[0,u,p],[f-.26,u,p],[f-.122,u,p+.053*m],[f-.019,u,p+.141*m],[f,u,p+.194*m]];return x.slice(1).reverse().map(([g,_,v])=>[-g,_,v]).concat(x)}),a=pt(r,"white",s(!1),{flip:!0,back:s(!0),smoothSides:!0});it(a,[0,6.312,8.355],[-25.68,0,0],1.099,2.985,.211,{floor:"ceramic",wall:"whiteEdge",radius:.117,reach:.47});let c=$(r,[0,6.125,8.484],[-25.68,0,0]);w(c,"ceramic",0,0,-.133,1.018,.138,.217,.037)}var Vr=(n,t,e,i,r=.18)=>on(e,i,r/Math.min(e,i)).map(([o,s])=>[o+n,s+t]),U2=(n,t,e)=>kt(2*e,2*e,2,28).map(([i,r])=>[i+n,r+t]),gh=(n,t)=>[n*10.077,113.276,8.33*t],N2=n=>[18.379*n,117.53,0],Xl={front:{x:6.36,z:2.8375,a:.191,b:.633,rx:.499,rz:.741,t:.752},side:{x:10.48,z:2.3295,a:.112,b:.456,rx:.519,rz:.65,t:.86}};function B2(n,t,e){let{x:i,z:r,a:o,b:s,rx:a,rz:c,t:l}=t,u=(h,d)=>h.x*d-i,f=h=>r-h.z-n.position.z;fn(n,e.flatMap(h=>[d=>u(d,h),d=>u(d,h)*l-f(d)*c]),h=>{let d=Math.sign(h.x);if(!e.includes(d))return h;let p=Math.max(0,u(h,d)),m=Math.min(Math.max(0,f(h))*c,p*l);return h.x-=d*(p*o+m*a),h.z-=p*s-m,h})}function O2(n,t,e,i,r){let{x:o,z:s,a,b:c}=t,l=Math.atan2(c,1-a),u=Math.cos(l),f=Math.sin(l),h=m=>[e*(i-(i-o)*a-m*u),r,s-(i-o)*c+m*f],d=[0,e*l*180/Math.PI,0],p={floor:"off",wall:"whiteEdge",radius:.035,reach:.34};it(n,h(0),d,.184,1.981,.18,p);for(let m of P){let x=h(.366);x[1]+=m*.907,it(n,x,d,.547,.163,.171,p)}}function Ox(n,t,e){let i=e>0,r=t<0,o=i?r?["A2","E19","H43","H21"]:["A1","E18","H44","H20"]:r?["A3","E17","H45","H26"]:["A4","E16","H46","H26"],s=t*e,a=[12.579*t,109.068,15.648*e],c=[-8.257,(i?0:180)+s*8.24,0],l=E=>$(E,a,c,"YXZ"),u=ae(...a,...c,"YXZ"),f=j(0,9.121,-2.369).applyMatrix4(u).toArray(),h=j(1,0,0).transformDirection(u).toArray(),d=gh(t,e),m=ct(i?"skirt":"rearSkirt",f,h,i?-44:-31),x=r?"右":"左",g={motion:[m],side:x},_=n(o[3],[t*6,7,e*9],{side:x,joint:i?"内侧短轴接 H33，另一端的耳轴卡在前裙内衬中":"弯臂同时支承后裙板和 H47 侧裙座。两片各自有转轴"}),v=i?d:[t*13.726,d[1],d[2]];F(_,"graphite",...v,.926,3.977,"x",.924,32);let y=l(_);F(y,"gun",0,9.121,-2.369,.835,8.21,"x",.837,32),V(y,"graphite",0,9.121,-2.369,1.236,.716,3.842,"x",36);let b=[v[0],v[1],10.335*e],S=[f[0],v[1],10.99*e];if(Zt(_,"iron",v,b,.73,.679),Zt(_,"iron",b,S,.568,.612),Zt(_,"iron",S,f,.649,.761),!i){let E=N2(t);Ct(_,"graphite",[[13.468,-9.286],[14.852,-9.286],[14.851,-6.121],[17.81,-5.381],[17.81,.694],[16.466,.694],[16.466,-4.465],[13.599,-5.792]].map(([C,R])=>[t*C,R]),113.374,1.695,.113),Wt(_,"gun",...E,1.39),w(_,"gun",t*17.382,115.577,0,1.086,4.544,1.454,.195),F(_,"iron",17.914*t,E[1],0,.704,1.93,"x",.703,28)}_=n(o[2],[t*9,-4,e*11],{...g,joint:"上沿两端的轴耳夹住横销。透过下方长孔可见外甲背面"}),y=l(_),st(y,"graphite",[[-5.671,-6.781],[-4.965,-7.241],[5.32,-5.929],[5.702,-5.483],[5.702,7.249],[5.156,7.738],[-5.323,7.738],[-5.671,7.244]].map(([E,C])=>[s*E,C]),-.577,.902,.119,[Vr(0,-4.051,5.475,1.174,.24),...P.map(E=>Vr(E*4.172,.54,.847,2.975,.212))]);for(let E of P)N($(y,[0,4.86,.261]),"iron",[[-1.97,2.882],[-3.442,2.882],[-3.829,3.601],[-3.829,4.932],[-3.452,5.495],[-1.139,5.495],[-.965,2.904]],E*3.116,1.394,.095,[U2(-2.63,4.261,1.079)]),F(y,"gun",E*4.397,-3.988,-1.031,.734,.365,"z",.727,28),F(y,"steel",E*4.397,-3.988,-1.236,.426,.134,"z",.424,24),w(y,"iron",E*4.958,.944,-1.032,.399,5.511,.54,.084);w(y,"iron",0,-5.147,-1.071,5.873,.533,.49,.118);let T=[[-7.307,-10.872],[-6.631,-11.322],[-5.334,-11.303],[6.516,-7.743],[11.359,-7.566],[11.754,-6.891],[10.608,.336],[9.582,1.173],[8.493,8.291],[8.194,9.173],[6.265,9.519],[-6.243,9.519],[-7.132,8.637],[-7.253,6.178]];_=n(o[1],[t*14,-5,e*18],{...g,joint:"窄槽供饰块的方榫穿入，内侧四边包住灰色衬板"}),y=l(_);let A=st(y,"white",T.map(([E,C])=>[E*s,C]),1.446,2.783,.178,[Vr(0,1.346,5.194,2.48,.337)]);B2(A,Xl.front,[s]),O2(A,Xl.front,s,7.863,4.149);for(let E of P)w(y,"white",E*6.228,1.073,-.008,.546,11.849,1.963,.171),F(y,"off",E*5.787,-6.421,.067,.291,.225,"z",.391,24);for(let E of P)w(y,"white",0,8.485*E+(E<0?.058:0),E<0?-.086:.085,10.471,.507,E<0?1.112:.535,.097,E<0?[0,0,s*14.29]:null);_=n(o[0],[t*19,4,e*27],{...g,joint:"方榫穿入裙甲。四周拔模面收窄到正面"}),y=l(_),Qt($(y,[0,1.346,0],[90,0,0]),"yellow",[[2.891,10.371,10.285,0,0,.048],[3.214,10.56,10.504,0,0,.052],[5.642,10.162,10.193,0,0,.055],[6.055,9.423,9.431,0,0,.037]],{smooth:33}),w(y,"amber",0,1.346,1.685,4.371,1.558,2.582,.124)}function zx(n,t){let e={side:t>0?"左":"右",motion:[ct("sideSkirt",N2(t),"z",t*29.217)]},i=c=>$(c,[t*21.67,109.64,0],[-9.38,t*90,0],"YXZ"),r=n("H47",[t*11,-6,1],{...e,joint:"背面夹口扣在 H26 球头上，可单独抬起"}),o=i(r);st(o,"graphite",Vr(0,1.528,14.416,16.691,.846),-.903,1.238,.156,[U2(0,8.231,1.634),Vr(0,-4.612,7.652,1.303),...P.map(c=>Vr(c*5.339,1.031,1.199,4.83))]);for(let c of P)w(o,"iron",c*3.813,5.621,-1.481,2.028,2.571,1.388,.327),w(o,"iron",c*5.883,-4.266,-1.498,1.842,2.631,.518,.192),F(o,"steel",c*5.883,-4.245,-1.846,.532,.222,"z",.512,28);r=n("E13",[t*20,-1,0],{...e,joint:"上下交错的边缘对齐前后裙甲的侧缺口"}),o=i(r);let s=st(o,"white",[[-14.157,-7.61],[-13.507,-8.282],[13.507,-8.282],[14.157,-7.61],[14.087,-.469],[14.639,.459],[14.031,7.895],[13.811,8.924],[-13.811,8.924],[-14.031,7.895],[-14.639,.459],[-14.087,-.469]],1.133,2.393,.163,[Vr(0,2.718,5.416,3.322)]);B2(s,Xl.side,P);for(let c of P)w(o,"white",c*8.977,-.878,-.194,1.253,13.364,2.311,.309),O2(s,Xl.side,c,13.117,-3.314);r=n("E20",[t*27,2,0],{...e,joint:"方榫从外侧嵌入 E13，纵向凹口靠上"}),o=i(r);let a=w(o,"white",0,3.458,3.774,8.946,11.633,2.737,.352);w(o,"off",0,2.718,1.451,4.531,2.451,2.232,.204),it(a,[0,7.768,5.14],[0,0,0],.848,2.477,.262,{floor:"whiteEdge",wall:"seam",radius:.089}),w(o,"white",0,7.876,4.94,.386,1.978,.207,.057)}function z2(n){for(let t of[1,-1])for(let e of P)Ox(n,e,t);for(let t of P)zx(n,t)}var fa=[0,105.1,.42],Ai=[0,107.216,-18.988],ql=[0,118.134,13.661],H2=(n,t,e,i=40)=>kt(e*2,e*2,2,i).map(([r,o])=>[r+n,o+t]),Yl=(n,t,e,i,r)=>on(e,i,r/Math.min(e,i)).map(([o,s])=>[n+o,t+s]);function Hx(n){let[,t,e]=fa,i=n("PC2",[0,-10,2],{joint:"两侧软套共用一个通孔。两枚 J3 从两端插入"});yt(i,"rubber",fa,[1,0,0],[[-4.38,2.442],[-4.38,3.371],[-4.077,3.604],[-3.28,3.604],[-3.28,3.261],[3.28,3.261],[3.28,3.604],[4.077,3.604],[4.38,3.371],[4.38,2.442],[4.123,2.128],[-4.123,2.128],[-4.38,2.442]].map(([u,f])=>[f,u]),44);let r=[[-7.03,112.281],[-6.963,100.05],[-4.557,97.644],[4.638,97.644],[6.471,99.418],[6.471,112.46],[5.046,114.105],[1.537,114.105],[1.537,112.55],[-1.628,112.55],[-1.628,114.105],[-5.624,114.105]];for(let u of P){i=n(u>0?"H32":"H31",[u*9,-3,0],{side:u>0?"左":"右",joint:"圆孔包住 PC2。上端卡位接 H33，前后立边分别接 H17 与 H18"}),N(i,"graphite",r,u*1.623,3.14,.156,[H2(e,t,3.929)]),V(i,"iron",u*3.512,t,e,4.806,3.723,1.613,"x",44),V(i,"gun",u*4.314,t,e,4.348,3.714,.421,"x",44);for(let f of P){let h=$(i,[u*3.321,0,e],[0,0,0]);w(h,"iron",0,109.713,f*4.33,.607,6.818,1.391,.119),w(h,"iron",0,100.311,f*3.441,.602,1.631,3.423,.142),w(h,"steel",.24*u,111.72,f*4.317,.405,1.719,.814,.117)}F(i,"graphite",3.221*u,111.13,0,1.382,.749,"x"),F(i,"alloy",3.595*u,111.13,0,1.123,.134,"x");for(let f=0;f<3;f++)w(i,"iron",u*(.821+f*.968),97.892,-.315,.526,.794,6.145,.126)}i=n("H17",[0,-3,8],{joint:"耐热装置后方的内框。上凹口留给向内压下的 A26"});let o=[0,106.315,15.574],s=-66.018,a=N(i,"graphite",[[6.784,101.6],[9.948,100.614],[17.933,101.107],[20.489,103.528],[20.489,104.053],[10.587,108.458],[9.337,109.731],[7.806,114.718],[6.827,114.718]],0,6.336,.069);it(a,o,[s,0,0],5.42,9.486,.52,{wall:"gun",floor:"iron",radius:.132,reach:.391});let c=$(i,o,[s,0,0]);for(let u=0;u<6;u++)w(c,"graphite",0,3.391-u*1.303,-.351,5.464,.359,.433,.069);for(let u of[-1,0,1])N(i,"graphite",[[7.276,114.354],[8.346,114.301],[10.388,108.336],[8.531,108.198]],2.177*u,.737,.093);for(let u of P)N(i,"gun",[[12.813,104.742],[13.039,105.478],[15.719,104.039],[15.488,103.439]],u*3.203,.264,.074),w(i,"graphite",u*2.725,101.242,11.375,.63,.852,4.257,.096);i=n("H18",[0,-3,-10],{joint:"后腰方孔内衬。H18 凹位承托横挂的 K12 或 K9"});let l=$(i,[0,0,0],[0,180,0]);N(l,"graphite",[[7.337,102.545],[13.592,102.545],[15.026,103.967],[15.026,112.852],[12.427,114.606],[7.308,114.606]],0,6.574,.117),st(l,"iron",Yl(0,Ai[1],5.493,5.387,.513),16.349,2.533,.113,[Yl(0,Ai[1],3.442,3.661,.192)]),w(l,"rubber",0,Ai[1],16.237,3.191,3.405,2.282,.122);for(let u=0;u<3;u++)w(l,"gun",0,111.17+.764*u,15.249,5.891,.421,.916,.101);i=n("H33",[0,8,-2],{joint:"腰框接入两块髋板。前槽、侧槽分别容纳前裙球轴和后裙弯臂"}),Ct(i,"iron",[[-16.555,-7.633],[-15.15,-9.828],[-4.663,-9.828],[-4.663,-7.19],[4.663,-7.19],[4.663,-9.828],[15.15,-9.828],[16.555,-7.633],[16.555,7.633],[15.613,9.415],[4.763,9.415],[4.763,5.493],[-4.763,5.493],[-4.763,9.415],[-15.613,9.415],[-16.555,7.633]],116.614,2.476,.145),w(i,"graphite",0,114.568,0,7.362,1.449,2.62,.163);for(let u of P){w(i,"graphite",u*10.823,114.934,.286,9.726,1.817,9.933,.412);for(let f of P){let[h,d,p]=gh(u,f),m=f>0?h:13.726*u;for(let x of P)V(i,"graphite",m+x*1.853,d,p,1.804,1.084,.786,"x",32),w(i,"iron",m+x*1.853,115.126,p,.812,1.215,2.089,.119)}for(let f of P)w(i,"alloy",15.661*u,115.788,f*5.617,1.744,1.867,1.852,.151)}i=n("H34",[0,15,0],{joint:"前开口避开机鼻，两个定位销分别插入 H38 和 H39 外侧的大喷口"}),Ct(i,"graphite",[[-15.073,-7.612],[-13.736,-9.281],[13.736,-9.281],[15.073,-7.612],[15.073,7.71],[13.481,9.168],[5.517,9.168],[5.517,6.032],[9.424,6.032],[9.424,-6.558],[-9.424,-6.558],[-9.424,6.032],[-5.517,6.032],[-5.517,9.168],[-13.481,9.168],[-15.073,7.71]],118.588,1.197,.078);for(let u of P){let f=Wf*u,h=.167-$f;Ct(i,"graphite",[[4.993,2.986],[5.746,4.175],[9.946,4.175],[10.316,3.462],[10.316,-5.293],[9.577,-6.738],[5.462,-6.738],[4.993,-5.749]].map(([m,x])=>[u*m,x]),118.616,1.107,.082);let p=[[-1.373,-.358],[1.373,-.358],[1.373,.358],[-1.373,.358]];for(let m of P)Ct(i,"carbon",Yl(u*7.508,h+m*2.614,4.638,1.576,.221),119.103,.378,.064,[p.map(([x,g])=>[u*7.508+x,g+h+m*2.614])]);w(i,"iron",u*7.466,119.017,h,5.462,.512,2.563,.088),yt(i,"graphite",[f,119.133,h],[0,1,0],[[0,0],[1.503,0],[1.446,.192],[1.201,.241],[1.163,.33],[1.163,2.078],[1.076,2.266],[.966,2.314],[0,2.314]],32),w(i,"carbon",u*13.599,119.224,0,1.922,.871,11.761,.224),F(i,"steel",u*13.623,119.572,.312,.814,.434,"y",.772,28)}}function Vx(n){let t=n("E15",[0,-5,17],{joint:"护甲两侧卡住 A26 的上耳轴。下方的白框包住耐热装置的底缘"});for(let h of P)N(t,"white",[[-4.923,96.061],[-4.923,97.163],[6.963,97.163],[6.963,101.394],[9.932,105.391],[9.932,117.902],[11.582,120.063],[15.122,120.063],[16.416,111.472],[22.226,107.849],[22.226,97.732],[17.327,93.941],[11.178,93.941]],4.012*h,1.003,.163,[H2(ql[2],ql[1],1.269,28)]),F(t,"ceramic",h*4.354,118.134,13.661,1.101,.291,"x",1.099,32);N(t,"white",[[-4.93,96.07],[-4.93,97.141],[7.874,97.141],[12.576,99.185],[18.816,100.183],[20.857,102.516],[20.857,107.995],[22.226,107.995],[22.226,97.746],[17.324,93.944],[11.18,93.944]],0,8.775,.152),w(t,"white",0,119.742,13.385,8.278,.933,3.796,.178),xt(t,"し","中央腰框左侧前角",[4.5135,106.657,20.098],[0,90,0]);let e=ct("heat",ql,"x",20.37);t=n("A26",[0,2,22],{motion:[e],joint:"上端横销装入 E15。压入红盖，可从下缘看到斜面的横槽"});let i=N(t,"red",[[12.296,112.171],[12.296,117.819],[13.313,118.962],[14.665,119.023],[15.711,111.548],[20.489,108.707],[20.489,108.023],[16.815,109.523],[12.862,111.046]],0,6.666,.124);F(t,"crimson",...ql,.819,8.29,"x",.807,32);let r=[0,116.085,15.223],o=[-7.96,0,0];it(i,r,o,1.477,1.821,.647,{wall:"crimson",floor:"red",radius:.234,reach:.247}),t=n("A22",[0,7,26],{motion:[e],joint:"背面榫接入红盖，V 形中脊随盖内翻"});let s=$(t,r,o);w(s,"gold",0,-.124,-.174,1.282,1.474,.689,.158);let a=[[0,.71],[-2.629,1.796],[-2.836,1.811],[-2.973,1.706],[-3.05,1.518],[-3.031,1.385],[-.189,-2.238],[0,-2.344],[.189,-2.238],[3.031,1.385],[3.05,1.518],[2.973,1.706],[2.836,1.811],[2.629,1.796]],l=[[1,.042,0],[1,.412,.776],[.982,.527,.782],[.947,.593,.784]].flatMap(([h,d,p])=>a.map(([m,x])=>[h*m,h*x,d+p*(1-Math.abs(m)/3.05)])),u=a.length,f=[];for(let h=0;h<u;h++){let d=(h+1)%u;for(let p=0;p<3;p++)f.push([u*p+h,u*p+d,u*(p+1)+d,u*(p+1)+h]);h>0&&d>0&&f.push([0,d,h],[3*u,3*u+h,3*u+d])}Do(s,"gold",l,f,27)}function Gx(n){let t=n("E14",[0,-6,-19],{joint:"方孔与 H18 的孔套贯通。孔上方贴 ね，凹字底膜沿平面铺开"}),e=$(t,[0,0,-19.118],[0,180,0]);st(e,"white",[[-4.282,104.971],[4.282,104.971],[4.282,118.678],[3.611,119.537],[-3.611,119.537],[-4.282,118.678]],0,1.628,.171,[Yl(0,Ai[1],3.763,3.831,.288)]),N(e,"white",[[-.491,104.741],[.638,104.741],[.638,97.414],[-2.539,94.443],[-13.081,95.832],[-13.081,97.172],[-4.174,97.172]],0,8.541,.152);for(let r of P)N(e,"white",[[-12.691,97.101],[-5.123,97.101],[-1.026,100.321],[-.416,104.653],[-.56,118.963],[-5.912,119.079],[-8.916,116.821],[-8.916,102.624],[-12.691,99.124]],r*3.841,.892,.142);w(e,"white",0,119.057,-2.985,7.782,1.198,5.645,.254),xt(e,"ね","后腰挂孔正上方",[0,114.716,.814])}function V2(){let n=Gt("waist");Hx(n),Vx(n),Gx(n),z2(n)}function xh(n,t){return j(t*n,fa[1],fa[2]).applyMatrix4(oa(n).invert()).toArray()}function G2(n,t){let e=[0,35.404,-.346],i=6.572,r=t("J3",[-n*12,7,0],{joint:"球头前半，与 J4 对合。外露的短横销水平穿进 PC2"});yt(r,"graphite",e,[0,0,1],[[0,-3.033],[5.601,-3.033],...Rt(19).slice(0,-1).map(l=>{let u=-.469+l*(Math.PI/2+.469);return[i*Math.cos(u),i*Math.sin(u)]}),[0,i]],52);let o=xh(n,0),s=j(...xh(n,1)).sub(j(...o)).toArray();yt(r,"gun",o,s,[[0,.268],[1.72,.268],[1.977,.491],[2.016,1.079],[2.016,2.632],[1.764,2.881],[1.764,3.589],[1.934,3.662],[1.958,4.795],[2.637,4.795],[2.721,5.091],[2.721,7.247],[2.756,7.319],[2.756,8.286],[0,8.286]],40),yt(r,"steel",o,s,[[2.102,5.492],[2.804,5.492],[2.804,6.102],[2.102,6.102],[2.102,5.492]],40);let a=xh(n,18.477);yt(r,"iron",a,s,[[0,-.673],[2.287,-.673],[2.32,.232],[2.126,.33],[1.936,.33],[1.936,.094],[0,.094]],40),r=t("J4",[0,15,-2],{joint:"球头后半，下销插入 J5，背面包覆 F4"}),yt(r,"graphite",e,[0,0,-1],[[0,3.136],[5.426,3.136],[5.181,3.563],[4.846,3.739],[4.146,4.771],[3.065,5.435],[1.978,5.931],[0,6.061]],48),N(r,"graphite",[[-3.822,32.781],[-3.954,29.25],[-2.461,28.657],[1.623,28.657],[1.784,28.736],[-2.419,28.826],[-3.53,29.436],[-3.53,32.61]],0,4.16,.062),F(r,"iron",0,26.853,-.536,2.072,3.863,"y",2.056,40),V(r,"graphite",0,28.696,-.536,2.36,1.92,.218,"y",36),r=t("F4",[n*10,10,-6],{joint:"罩在球头后侧，前部和插销一侧露出灰色骨架"});let c=Rt(14).map(l=>.619+.95175*l);yt(r,"white",e,[0,0,-1],[...c.map(l=>[7.095*Math.cos(l),7.095*Math.sin(l)]),[0,7.095],[0,6.427],...c.slice().reverse().map(l=>[6.427*Math.cos(l),6.427*Math.sin(l)+.339]),[7.095*Math.cos(.619),7.095*Math.sin(.619)]],52)}function W2(n,t){let e=t("J5",[0,10,-2],{joint:"上口接 J4，前方留出 J9 的伸缩导槽。下端圆耳对准膝框后上孔"}),[,i,r]=On[0];F(e,"iron",0,i,r,1.824,9.032,"x",1.822,40),$l(e,On[0],3.122),N(e,"graphite",[[-6.94,4.266],[-5.051,11.18],[-4.594,15.96],[1.236,15.96],[1.79,12.963],[-1.058,5.897],[-1.933,3.694]],0,4.651,.19);for(let o of P)N(e,"graphite",[[-7.671,4.914],[-6.761,7.189],[-5.248,11.975],[-4.572,12.572],[-4.841,10.432],[-6.43,5.248]],o*1.488,1.529,.119);w(e,"graphite",0,18.685,-1.827,8.804,12.233,5.681,.663),V(e,"graphite",0,26.658,-.536,4.696,2.248,3.533,"y",44),V(e,"iron",0,28.246,-.536,4.238,2.216,.477,"y",44);for(let o of P){let s=4.503*o;w(e,"gun",s,20.212,1.047,2.401,15.495,8.481,.525),w(e,"iron",s,19.897,4.347,2.716,15.438,3.457,.252),w(e,"graphite",o*4.123,19.575,5.834,1.847,14.28,1.352,.255),w(e,"alloy",o*5.87,18.885,2.728,.639,13.51,3.641,.122);for(let a=0;a<2;a++)w(e,"carbon",o*6.216,14.824+a*2.174,2.676,.32,1.062,2.734,.184);for(let a=0;a<3;a++)w(e,"gun",o*5.553,22.512+a*2.278,-.663,1.977,1.671,6.143,.237);F(e,"iron",o*4.199,13.432,5.162,.674,.719,"z",.681,26)}w(e,"gun",0,Wl[1],3.884,6.441,1.533,1.021,.216),w(e,"graphite",0,Wl[1],2.439,6.256,1.552,2.482,.293),e=t("G5",[0,6,-12],{inside:!0,joint:"从后面搭上大腿主框，两侧各有四段加强筋"}),w(e,"graphite",0,20.831,-5.788,6.799,13.817,.635,.234);for(let o=0;o<4;o++){let s=14.662+3.727*o;w(e,"gun",0,s,-6.431,9.844,3.278,1.409,.373),w(e,"iron",0,s,-7.125,3.068,.511,.292,.142);for(let a of P)w(e,"graphite",5.647*a,s,-5.152,1.276,3.117,2.433,.484)}}var q2=[[-15.446,.875],[-22.936,-2.208]];function Y2(n,t){let e=t("J10",[0,-10,0],{joint:"上端后孔配膝框，横杆配 J11。两侧圆销接 G1、G2。下端中央扁榫和两排横格分别插进 J6 的中间方口和两侧窗口"}),[,i,r]=On[1];F(e,"iron",0,i,r,1.813,8.99,"x",1.814,40),$l(e,On[1],3.079);let o=[[-7.564,-4.268],[-7.638,-6.659],[-7.702,-8.079],[-7.914,-8.711],[-9.598,-9.815],[-10.134,-10.112],[-10.084,-10.801],[-8.263,-10.889],[-7.271,-11.736],[-6.639,-11.916],[-5.368,-7.134],[-5.611,-5.18],[-6.846,-4.291]];for(let u of P)N(e,"graphite",o,1.654*u,1.768,.102);N(e,"graphite",o.slice(2,10).concat([[-6.281,-7.657],[-7.365,-7.579]]),0,1.792,.102),N(e,"iron",[[-7.057,-5.019],[-7.209,-8.24],[-6.298,-8.357],[-5.648,-6.216]],0,1.98,.062),F(e,"iron",...ua,.739,8.265,"x",.743,32);for(let u of P){let f=N(e,"graphite",[[-7.338,-4.176],[-6.067,-12.678],[-5.542,-19.215],[-4.047,-24.12],[3.729,-24.12],[3.729,-20.427],[.21,-13.762],[-1.865,-5.823]],3.111*u,.624,.125);fn(f,[m=>m.y+10.143,m=>m.y+11.894],m=>(m.z-=u*.918*Math.max(0,Math.min(1,(m.y+11.894)/1.751)),m));let h=N(e,"graphite",[[-6.194,-12.536],[-6.874,-13.936],[-6.968,-15.293],[-6.998,-17.359],[-6.689,-18.496],[-5.614,-20.941],[-4.472,-24.871],[-4.852,-25.864],[-4.574,-26.971],[-4.13,-27.247],[3.691,-27.247],[4.368,-26.571],[4.721,-24.822],[4.775,-18.01],[4.747,-15.413],[4.321,-14.076],[3.535,-13.674],[3.398,-13.132],[3.122,-12.601],[1.741,-12.363],[-1.421,-12.288],[-2.134,-13.531],[-3.581,-13.661],[-4.033,-12.391]],3.406*u,.903,.124);fn(h,[m=>m.x-4.94,m=>m.x-6.63],m=>(m.z-=u*.489*Y((m.x-4.94)/1.69)*Y(.5+u*m.z/.903),m));let d=3.858*u,p=(m,x,g,_,v,y)=>{let b=(1-v)*_*.5,S=(1+v)*_*.5,M=[[-g/2,-b],[g/2,-S],[g/2,S],[-g/2,b]];it(h,[d,m,x],[0,u*90,0],g,_,y,{profile:M,reach:.558,wall:"gun",floor:"iron",stations:[[.923,.81,.227],[.902,.781,1]]})};for(let m of[-18.188,-23.888])p(m,3.965,1.115,1.494,-u*.174,.146);p(-16.274,-5.067,3.196,1.398,u*.376,.565);for(let m of P)it(h,[d,-20.809+.635*m,1.636],[0,u*90,-m*u*16.7],2.253,.217,.109,{floor:"iron",wall:"gun",radius:.036,reach:.159});for(let[m,x]of q2)yt(e,"gun",[0,m,x],[u,0,0],[[0,3.523],[1.234,3.523],[1.219,3.914],[1.128,4.032],[.999,4.032],[.996,5.405],[.969,5.512],[.821,5.673],[0,5.673]],36)}w(e,"iron",0,-23.069,-2.876,7.511,3.124,4.346,.536);let s=w(e,"graphite",0,-24.736,1.013,7.544,5.658,4.118,.345);it(s,[0,-23.654,3.072],[0,0,0],2.485,2.158,1.521,{floor:"iron",wall:"gun",radius:.237,reach:.27,stations:[[.929,.918,.069],[.915,.907,1]]});let a=$(e,[0,0,Ul]);for(let u of P){w(a,"iron",u*2.938,-29.887,-.973,1.051,8.208,4.879,.116),w(a,"gun",u*2.771,-30.113,-2.83,1.183,8.649,1.472,.146);for(let f of[-26.373,-32.713])w(a,"graphite",u*3.352,f,-.213,2.116,.973,5.051,.126);N(a,"gun",[[-2.319,-26.052],[-2.257,-32.121],[-2.041,-32.598],[1.934,-32.598],[2.248,-32.435],[2.356,-26.056],[1.908,-25.227],[-1.711,-25.227]],u*4.041,.894,.172),F(a,"alloy",u*4.173,-35.948,0,.894,7.267,"y",.881,28);for(let f of[-27.642,-29.767,-31.967])w(a,"graphite",u*2.902,f,2.142,1.518,2.087,3.697,.139);for(let f of[-34.799,-36.993])Ct(a,"gun",[[2.357,-5.116],[4.866,-5.121],[5.311,-4.557],[5.341,3.546],[4.832,4.138],[3.617,4.879],[2.982,5.121],[2.417,5.072]].map(([h,d])=>[h*u,d]),f,.817,.129);N(a,"graphite",[[-3.156,-32.634],[-3.352,-34.619],[-3.408,-35.791],[-5.309,-36.901],[-5.624,-38.937],[-5.123,-39.608],[5.011,-39.608],[5.695,-39.131],[5.451,-36.213],[3.784,-32.513]],u*2.528,1.215,.134)}for(let u of P)w(a,"gun",u*1.874,-30.055,3.721,.936,7.499,2.996,.112);w(a,"iron",0,-33.863,3.562,4.474,1.963,2.313,.143),w(a,"gun",0,-26.473,3.919,4.512,1.147,3.367,.103);let c=st(a,"graphite",[[-2.626,-33.756],[-1.686,-33.756],[-1.686,-37.582],[-1.473,-37.858],[1.427,-37.858],[1.741,-37.577],[1.741,-33.756],[2.631,-33.756],[2.632,-39.526],[-2.631,-39.526]],4.531,2.348,.11),l=w(a,"gun",0,-36.477,4.181,3.839,4.886,2.472,.326);for(let u of[c,l])fn(u,[f=>f.y+u.position.y+36.978],f=>(f.z-=.343*Y((f.y+u.position.y+36.978)/3.222)*3.222,f));w(a,"graphite",0,-32.677,.316,6.637,13.802,5.545,.512),w(a,"iron",0,-37.228,.144,6.367,5.141,7.017,.169),w(a,"gun",0,-38.361,0,6.311,2.809,10.847,.316);for(let u of P){w(a,"gun",u*2.534,-42.373,0,1.036,5.98,3.773,.149),w(a,"graphite",u*3.925,-38.846,0,3.619,1.665,4.046,.216),w(a,"gun",u*Nl,-38.632,0,1.376,2.013,4.026,.154);let f=u*Nl;w(a,"graphite",f,-42.745,0,1.033,7.176,1.012,.152);for(let h=0;h<4;h++){let d=-39.698-h*2.062;w(a,"gun",f+u*.099,d,0,1.192,1.128,3.817,.136)}}w(a,"gun",0,-42.365,0,.987,6.031,3.779,.121),w(a,"graphite",0,-45.029,0,5.973,.899,3.584,.145),$x(t),Xx(t),Wx(t)}function Wx(n){let t=n("G8",[0,-9,14],{inside:!0,joint:"中央长窗朝前，两侧托臂插向胫梁。下方一对斜筋从白色 E12 与 F12 之间露出"}),e=ce([[-25.05,1.102,8.527,1.228],[-24.67,1.381,8.681,1.513],[-23.946,1.515,8.932,1.71],[-23.46,1.932,9.163,1.931],[-21.221,2.253,10.338,2.58],[-19.256,2.591,11.213,3.123],[-17.765,2.981,11.668,3.592],[-15.557,3.355,12.311,3.887],[-13.461,3.558,12.726,4.231],[-10.089,3.759,13.062,4.716],[-8.033,3.834,13.158,4.835],[-6.261,3.734,13.101,3.987],[-4.129,3.447,12.667,2.273],[-3.239,3.328,12.062,1.629],[-3.012,3.159,11.557,1.111]],3,.422),i=f=>{let h=e.findIndex(m=>m[0]>=f);if(h<=0)return e[h===0?0:e.length-1];let d=e[h-1],p=e[h];return d.map((m,x)=>vt(m,p[x],(f-d[0])/(p[0]-d[0])))},r=[...new Set([...e.filter((f,h)=>h%3===0).map(f=>f[0]),-23.799,-22.67,-22.018,-20.33,-19.32,-19.166,-18.979,-16.464,-16.367,-16.205,-16.161,-16.094,-15.01,-14.946,-14.381,-14.181,-13.987,-13.916,-13.168,-13.026,-12.975,-12.78,-12.693,-11.282,-10.929,-9.048,-8.303,-7.998,-7.89,-7.418,-7.364,-6.192,-6.102,-5.591,-4.876,-3.552])];for(let[f]of e)r.some(h=>Math.abs(h-f)<.091)||r.push(f);r.sort((f,h)=>f-h);let o=12,s=f=>r.map(h=>{let[,d,p,m]=i(h),x=Math.min(d/3.4,1),g=h>=-13.916&&h<=-7.998,v=h<-19.166||h>=-16.367&&h<-13.916||h>-7.998?.089:0,y=f?Math.min(.704,m*.314):0,b=f?.535*Y(d/2.444):0,S=p-y,M=(E,C)=>[E,h,S-C],T=h>=-13.026&&h<=-12.78?.13:0,A=[M(0,v),M(.049,v),M(.121,0),M(.561*(g?1:x),.017),M(.692*x,.013),M(1.094*x,.017),M(1.326*x,.119+T),M(d*.642-b*.427,.157+T),M(d*.815-b*.726,.214+T),M(d*.889-b*.888,.393*Y(m/2.412)),[d-b,h,p-m*.473-y*.294],[d+.121-b,h,p-m*.786-y*.071],[d+.117-b,h,p-m]];return A.slice(1).reverse().map(([E,C,R])=>[-E,C,R]).concat(A)}),a=(f,h)=>{let d=r[f],p=h<o?o-h-1:h-o;return p<3&&d>=-13.916&&d<-7.998||p===10&&(d>=-16.094&&d<-15.01||d>=-7.364&&d<-6.192)},c=pt(t,"graphite",s(!1),{back:s(!0),flip:!0,inner:"iron",hole:a,wall:"iron"});c.geometry=Nn(c.geometry,.713);for(let f of P){let h=[f*2.136,-10.136,12.903];it(c,h,[4,f*3,0],1.182,1.182,.286,{profile:kt(1.182,1.182,2,24),reach:.345,floor:"iron",wall:"graphite",softWall:!0,stations:[[.918,.918,.19],[.621,.621,.874],[.413,.413,1]]})}let l=-17.764,u=11.627;it(c,[0,l,u],[16.46,0,0],2.326,2.326,.293,{profile:kt(2.326,2.326,2,40),wall:"iron",floor:"iron",reach:.407,softWall:!0}),yt(t,"gun",[0,l,u],[0,-.2834,.959],[[0,-.384],[1.018,-.384],[1.042,-.062],[.991,.018],[.913,.053],[0,.053]],40);for(let f of P){let h=N(t,"gun",[[3.769,-12.908],[3.789,-11.03],[4.296,-10.351],[5.777,-9.682],[7.191,-8.75],[8.791,-8.436],[11.286,-9.746],[11.302,-12.394],[7.142,-12.624]],f*4.663,2.856,.154);it(h,[f*6.091,-10.747,8.771],[0,90*f,0],2.441,.495,.202,{floor:"graphite",wall:"gun",radius:.076,reach:.15}),N(t,"carbon",[[5.362,-18.966],[6.34,-16.714],[8.317,-16.584],[11.076,-16.977],[10.271,-19.344],[9.579,-20.673],[7.492,-20.679]],f*3.113,.758,.131);let p=[[1.318,-25.248,8.169,8.531],[1.685,-24.606,7.837,8.799],[3.099,-21.183,7.17,10.178],[3.656,-18.762,6.688,10.922],[3.804,-17.676,6.293,11.313],[3.869,-17.236,5.911,11.274]].map(([m,x,g,_])=>[[f*m,x,g],[f*(m+.154),x,_]]);pt(t,"carbon",p,{flip:f<0,back:([m,x,g])=>[m-f*.824,x,g]})}N(t,"iron",[[4.269,-21.827],[4.092,-20.952],[5.464,-18.913],[8.411,-18.408],[9.228,-21.298],[8.29,-23.87],[7.323,-24.54],[5.111,-24.371]],0,2.889,.126),w(t,"gun",0,-23.654,4.306,1.967,1.677,4.906,.152)}var Vo=[-21.906,-17.101,-12.427],ha=ce([[-29.446,5.494,6.482,-1.216,.379],[-27.25,6.21,7.029,-1.38,.529],[-24.742,6.933,7.562,-1.673,.921],[-19.533,8.491,9.051,-2.08,1.128],[-14.351,9.103,9.56,-1.985,1.066],[-11.182,8.731,9.022,-1.939,1.022],[-9.037,8.127,8.586,-1.852,.985],[-6.286,7.845,7.825,-1.772,.921]],8,.417);function Go(n){let t=ha.findIndex(r=>r[0]>=n);if(t<1)return ha[t<0?ha.length-1:0];let e=ha[t-1],i=ha[t];return e.map((r,o)=>vt(r,i[o],(n-e[0])/(i[0]-e[0])))}function $2(n,t){let[,e,i,r]=Go(t);return r-i*Math.sqrt(Math.max(.053,1-(n/e)**2))}function $x(n){let t=n("G7",[0,-10,-12],{inside:!0,joint:"长叉向下插在胫梁背面，上方两排共六个卡耳留给 G1、G2 的分段凹口"}),e=o=>[-28.326,-28.204,-28.01,-27.58,-26.821,-26.018,-25.215,-24.771,-23.721,-22.921,-21.133,-19.533,-18.243,-16.84,-15.423,-13.531,-12.67,-11.131,-11.027].map(s=>{let a=Y((-27.827-s)/.49)+Y((s+11.194)/.167),c=3.102-.165*a-.192*Y((-24.842-s)/2.971);return[-1,-.963,-.871,-.61,-.31,0,.31,.61,.871,.963,1].map(l=>{let u=c*l;return[u,s,$2(u,s)+(o?1.252:.049+.116*a+.093*Y((Math.abs(l)-.949)/.051))]})}),i=pt(t,"graphite",e(!1),{back:e(!0),inner:"iron"});it(i,[0,-25.673,-8.998],[-17,180,0],2.529,2.454,.225,{floor:"iron",wall:"gun",radius:.16,reach:.761,stations:[[.917,.916,.38],[.888,.889,1]]});for(let o of P)for(let s of Vo){let a=c=>[-1,-.841,0,.841,1].map(l=>[[2.051,.466],[2.13,.57],[3.058,.915],[3.317,.915],[4.618,.496],[4.75,.351]].map(([u,f])=>{let h=u*o,d=s+l*f,p=c?1.368:-.128+.087*Math.max(0,(Math.abs(l)-.841)/.159)+.09*Y((u-4.571)/.179);return[h,d,$2(h,d)+p]}));pt(t,"gun",a(!1),{back:a(!0),flip:o<0,inner:"iron"})}N(t,"graphite",[[-9.814,-12.528],[-9.411,-19.784],[-8.056,-26.717],[-6.089,-26.964],[-5.955,-19.743],[-6.926,-12.655]],0,3.716,.191);let r=[[-8.57,-27.164],[-7.557,-30.565],[-6.542,-32.658],[-6.391,-34.375],[-4.576,-34.375],[-4.405,-32.615],[-4.238,-26.935]];for(let o of P)N(t,"graphite",r,o*1.334,1.286,.142);w(t,"iron",0,-27.671,-6.133,4.21,1.744,3.06,.127),w(t,"gun",0,-33.433,-5.472,3.924,2.166,2.347,.224),w(t,"graphite",0,-31.168,-4.129,4.491,6.383,1.378,.137)}var X2=[0,.018,.06,.121,.173,.226,.28,.34,.4,.455,.514,.57,.61,.646,.686,.725,.767,.802,.84,.883,.925,.97,.986,1];function Xx(n){let t=[[-28.529,.163],[-28.316,.018],[-27.512],[-26.979,.016],[-26.874,.281],[-26.558,.284],[-26.422],[-25.421]];for(let[e,i]of Vo.entries()){for(let[r,o=0]of[[-1.679],[-1.024],[-.638],[-.519],[-.421,.092],[-.35,.481],[.35,.481],[.421,.092],[.519],[.638],[1.024],[1.681]])t.push([i+r,o,e]);e<2&&t.push([(i+Vo[e+1])/2,0,e])}t.push([-10.434,0,2],[-9.998,0,2],[-9.612,.041,2],[-9.532,.191,2]);for(let e of P){let i=n(e>0?"G2":"G1",[e*11,-1,-6],{inside:!0,joint:"压入 J10 的两个侧销。后缘三个凹口避开 G7 上的卡耳，侧面两条缝贯通，四个短槽有底"}),r=a=>t.map(([c,l=0,u=1])=>X2.map(f=>{let h=[.57,.64,.725][u],d=Y((f-h+.042)/.083)*Y((c+28.47)/2.12),p=Y((c+10.741)/1.209),m=Y((f-.034)/.3),x=.803*Y((c+27.533)/15.1)*Y((f-.354)/.176),g=c+x-.775*d+p*(2.112*m*m*(3-2*m)-.223),[,_,v,y,b]=Go(g),S=a?1.322-.354*Y((-c-26.76)/1.652):l+.136*(Y((.021-f)/.021)+Y((f-.984)/.016)),M=_-S,T=3.294-.147*Y((-24.64-g)/3.26),A=Math.min(...Vo.map(k=>Math.abs(k-c))),E=Y((1.153-A)/.54)*1.846,C=Math.asin(T/M),R=Math.asin((T+E)/M),D=vt(C,Math.PI*.5+b*.593,f)+(R-C)*Y(1-f/.385);return[e*M*Math.sin(D),g,y-(v-S)*Math.cos(D)]})),o=(a,c)=>{let[l]=t[a],u=X2[c];return Math.abs(l-Vo[0]+.35)<.001&&u>=.61&&u<.84||Math.abs(l-Vo[2]+.35)<.001&&u>=.28&&u<.514},s=pt(i,"gun",r(!1),{back:r(!0),flip:e<0,inner:"iron",hole:o});s.geometry=Nn(s.geometry,.738);for(let[a,c]of[[-9.591,2.39],[-14.347,2.71],[-19.249,2.388],[-23.999,1.751]]){let[,l,u,f]=Go(a),h=1.062,d=.429,p=[e*l*Math.sin(h),a,f-u*Math.cos(h)],m=(Go(a+d)[1]-Go(a-d)[1])/(2*d);it(s,p,[Math.atan(m)*180/Math.PI,e*(180-h*180/Math.PI),0,"YXZ"],c,.467,.204,{wall:"gun",floor:"iron",radius:.097,reach:.452,stations:[[.985,.781,.31],[.97,.71,1]]})}N(i,"graphite",[[-5.938,-11.661],[-5.747,-8.711],[-4.91,-5.376],[-4.311,-4.431],[-3.227,-3.861],[-2.011,-4.411],[-.907,-4.716],[.421,-4.785],[1.794,-4.459],[2.701,-4.192],[3.086,-5.113],[3.343,-9.461],[2.797,-11.762]],e*6.371,1.435,.158),N(i,"graphite",[[-5.726,-10.931],[-5.262,-8.652],[-4.153,-6.989],[-3.297,-6.18],[-1.778,-6.86],[-.157,-7.09],[.873,-6.932],[1.738,-6.658],[2.694,-6.291],[2.908,-9.881],[2.957,-10.966]],e*6.917,.995,.099);for(let[a,c]of q2){let l=V(i,"graphite",e*5.446,a,c,1.546,1.127,2.746,"x",36),u=l.geometry.attributes.position;for(let f=0;f<u.count;f++)if(e*u.getY(f)>0){let[,h,d,p]=Go(a-u.getX(f)),m=(c+u.getZ(f)-p)/d;u.setY(f,e*(Math.max(5.867,h*Math.sqrt(1-m*m)-.814)-5.446))}l.geometry=Nn(l.geometry,.61)}}}var yh=(n,t,e)=>Y((e-n)/(t-n)),dn=(n,t,e)=>{let i=yh(n,t,e);return i*i*(3-2*i)};function Z2(n,t){for(let e of P){let i=e>0,r=t(n<0?i?"F5":"F6":i?"F7":"F8",[0,6,17*e],{joint:"前后两片沿折线对合。上口给髋球让位，下方缺口包住膝框和活塞"}),o=ce([[0,7.992,8.532,.08,3.21],[.165,8.197,8.776,.171,3.273],[.488,8.663,9.013,.131,3.146],[.746,8.886,9.008,.107,2.984],[1,8.451,8.97,.092,2.793]],3),s=[0,1.5,3.5,6,9,12,15,18,21,25,29,33,37,41,45,49,52,55,57,59,61,63,65,67,69,71,73,75,77,79,81,83,86,90],a=s.concat(s.slice(0,-1).reverse().map(f=>180-f)),c=(f,h,d,p,m,x,g,_=0)=>{let v=Math.cos(f*lt),y=Math.abs(v)**(2/x),b=Math.max(0,Math.sin(f*lt))**(2/x),S=Math.sign(v)*y*(d-g),M=Math.sqrt(Math.max(0,4.626**2-(b*7.588)**2)),T=dn(0,.367,h),A=i?3.057+5.627*(1-dn(.677,.813,y)):3.617+vt(5.486,7.971,T)*(1-dn(vt(.628,.679,T),vt(.754,.776,T),y)),E=Math.max(M,A),C=i?30.99+.298*b:30.99+1.851*dn(.285,.586,b),R=vt(E,C,h)+_,D=1-dn(.041,.503,b),k=D*(-1.051+1.301*yh(16.122,17.713,R)-.777*yh(29.104,30.675,R));return S-=Math.sign(S)*(.489*dn(27.5,31,R)*(1-dn(.11,.545,b))),i||(S-=Math.sign(S)*.965*dn(27.81,31.282,R)*dn(.726,.91,y)*(1-dn(.65,.855,b))),!i&&n*S<0&&(S+=n*.268*dn(23.198,27.624,R)*dn(.671,.854,y)*dn(.197,.41,b)*(1-dn(.651,.802,b))),b<.042&&(S-=Math.sign(S)*.015),[S,R,(m+k)*D+e*((p+e*m-g)*b+.04*D)]},l=f=>{let h=o.map(([p,m,x,g,_])=>a.map(v=>c(v,p,m,x,g,_,f))),d=p=>a.map(m=>c(m,...o[p?o.length-1:0],f?f-(p?.092:.143):.109,p?.128:-.133));return[d(!1),...h,d(!0)]},u=pt(r,"white",l(0),{back:l(.801),inner:"ceramic",flip:!i});if(i){xt(r,"え","大腿前甲膝盖上方",[0,10.355,8.754]),xt(r,n<0?"そ":"せ","大腿外侧",[n*8.21,7.44,2.641],[0,87*n,0]);for(let f of P)it(u,[f*8.605,16.145,.942],[0,f*90,0],1.078,.383,.206,{floor:"whiteEdge",wall:"seam",radius:.093,reach:.535})}else xt(r,"し","大腿背面",[0,23.522,-8.895],[0,180,0])}}var vh=[[.045,-26.661,-9.788],[1.943,-26.707,-9.61],[3.484,-26.877,-8.919],[4.671,-27.425,-7.841],[5.664,-29.214,-6.413],[6.724,-31.141,-4.683],[7.164,-31.834,-2.934],[7.397,-32.061,-1.07]],j2=[[7.526,-31.567,.673],[7.488,-30.047,2.211],[7.082,-26.839,3.314],[6.812,-23.615,4.418],[6.531,-20.82,5.44],[6.131,-19.103,6.051]],qx=[...vh,...j2];var da=([n,t,e],i,r=0)=>{let o=i/Math.hypot(n,e-r);return[n*(1-o),t,e-(e-r)*o]},_h=(n,t)=>n.map((e,i)=>e.map((r,o)=>t(r,i,o))),K2=(n,t=0)=>n.slice(1).reverse().map(([e,i,r])=>[-e,i,r]).concat(n),Zl=(n,t,e)=>n.map(i=>{let[r,o,s]=da(i,e);return[r,o+t,s]});function Yx(n,t){for(let e of P){let i=e>0,r=t(i?"F12":"F9",[0,-12,18*e],{joint:i?"中间的低口容纳 E12 尖端。两边斜口与 G8 之间保留开窗":"后缘有一道窄槽。上口沿两片腿肚的弧形底边扣合"}),o=i?[[0,-25.947,8.274],[1.773,-25.941,8.136],[2.147,-25.646,8.042],[3.695,-22.175,7.584],[4.949,-18.955,7.071],[5.442,-18.842,6.79],...j2.slice().reverse(),vh[7]]:vh.map(d=>d.slice());o[0][0]=0;let s=K2(ce(o.map(([d,p,m],x)=>[d,p-(i&&x<6?0:.279),m+(x===o.length-1?e*.049:i&&x>=6?.187:0)]),4,.386)),a=s.map(([d,p,m],x)=>x===0?-Math.PI*.5:x===s.length-1?Math.PI*.5:Math.atan2(d,Math.abs(m+1.07))),c=ce([[-50.31,8.933,9.512,.055,3.424],[-47.425,8.61,9.145,-.062,3.49],[-43.671,7.994,8.473,-.123,3.369],[-39.787,7.52,7.976,-.375,3.198],[-35.016,7.231,7.553,-.756,2.868]],4),l=(d,p,m,x,g,_)=>{let v=Math.sign(d)*Math.abs(Math.sin(d))**(2/_),y=Math.max(0,Math.cos(d))**(2/_),b=Math.abs(v),S=p+Y((-44.775-p)/5.535)**2*(i?.516-1.751*y:.512-.151*y),M=.83*Y((-37.934-p)/2.146);return[v*m,S,g+M*(1-y)**4+e*(y*x+.05)]},u=c.map(d=>a.map(p=>l(p,...d))),f=s.map(([d,p,m],x)=>{let g=u.at(-1)[x],_=i?Y((m-1)/5.79):0;return[vt(g[0],d,.58)+.191*_*Math.sin(a[x]),vt(g[1],p,.56),vt(g[2],m,.58)+_*.311]});u.push(...If([u.at(-1),f,s],3,.346).slice(1)),u.unshift(Zl(u[0],-.124,.108)),u.push(Zl(u.at(-1),.049,.069));let h=pt(r,"white",u,{flip:i,back:([d,p,m],x)=>da([d,p,m],.823,-1.885*Y((x-16)/6)),inner:"ceramic"});if(i){it(h,[0,-45.396,8.719],[4,0,0],.572,2.372,.237,{wall:"whiteEdge",floor:"ceramic",radius:.093,reach:.547});for(let d of P)it(h,[d*7.485,-39.46,1.238],[0,d*88,0],1.239,.391,.206,{wall:"whiteEdge",floor:"ceramic",radius:.076});xt(r,"き","膝甲尖端下方",[0,-27.543,8.332],[5,0,0]),xt(r,n<0?"そ":"せ","胫甲下缘外侧",[n*8.372,-48.924,4.182],[0,n*81,12*n])}else it(h,[0,-48.35,-9.284],[-4,180,0],.48,2.861,.235,{wall:"seam",floor:"off",radius:.083}),xt(r,"に","小腿背面近踝口",[-n*2.39,-48.18,-9.237],[-4.5,180+1.47*n,0,"YXZ"],{base:["white"],depth:.293})}}var Zx=[qx,[[.044,-23.252,-10.924],[2.535,-23.279,-10.721],[4.638,-23.342,-10.047],[6.328,-23.677,-8.919],[7.461,-24.308,-7.211],[8.157,-25.449,-5.413],[8.527,-26.106,-3.563],[8.625,-26.448,-1.588],[8.522,-26.368,.386],[8.242,-25.443,1.794],[7.943,-23.779,3.122],[7.434,-21.805,4.395],[6.976,-19.988,5.479],[6.362,-18.261,6.389]],[[.043,-18.472,-12.598],[2.953,-18.471,-12.279],[5.509,-18.524,-11.407],[7.544,-18.847,-10.076],[8.863,-19.33,-8.253],[9.665,-19.813,-6.218],[10.063,-20.03,-4.07],[10.215,-20.19,-2.013],[10.104,-20.168,.325],[9.73,-19.913,2.092],[9.224,-19.326,3.402],[8.588,-18.353,4.564],[7.667,-17.203,5.728],[6.716,-16.188,6.811]],[[.043,-13.269,-13.142],[3.061,-13.269,-12.842],[5.83,-13.284,-11.901],[7.994,-13.363,-10.551],[9.467,-13.526,-8.694],[10.418,-13.681,-6.653],[10.932,-13.768,-4.323],[11.126,-13.822,-1.98],[10.973,-13.767,.605],[10.551,-13.641,2.343],[9.964,-13.325,3.827],[9.185,-12.851,5.048],[8.192,-12.376,6.189],[7.135,-11.648,7.038]],[[.044,-9.666,-12.374],[2.831,-9.694,-12.139],[5.498,-9.704,-11.364],[7.491,-9.621,-10.295],[8.964,-9.491,-8.474],[9.837,-9.333,-6.48],[10.397,-9.121,-4.134],[10.568,-9.01,-1.999],[10.401,-8.861,.371],[10.035,-8.611,2.249],[9.516,-8.369,3.792],[8.904,-8.094,4.965],[8.137,-7.664,6.076],[7.314,-7.287,6.954]]],J2=[[.044,-8.738,-11.452],[1.009,-8.74,-11.402],[2.047,-8.737,-11.257],[3.174,-8.71,-11.096],[3.939,-8.668,-10.812],[4.359,-8.505,-10.712],[4.559,-8.182,-10.423],[4.735,-6.798,-9.968],[4.913,-6.347,-9.745],[5.23,-5.931,-9.424],[5.689,-5.652,-9.219],[6.129,-5.29,-8.977],[6.692,-4.963,-8.569],[7.316,-4.558,-8.041],[7.898,-4.279,-7.448],[8.373,-4.065,-6.761],[8.709,-3.982,-5.955]],jx=ce([J2.at(-1),[9.133,-4.197,-4.681],[9.367,-4.448,-3.284],[9.314,-4.584,-1.62],[9.126,-4.691,-.077],[8.764,-4.586,1.703],[8.334,-3.824,3.126],[8.055,-3.412,4.042],[7.764,-3.008,5.312],[7.469,-2.61,6.336]],4,.395);function Kx(){let n=J2.concat(jx.slice(1)),t=[[0,.511,0],[6,.502,0],[7,.475,.132],[9,.392,1],[12,.647,1],[14,.819,1],[16,1.192,1],[21,1.008,1],[26,.941,1],[32,.815,1],[39,.621,1],[46,.411,1],[49,.394,.335],[50,.398,0],[52,.439,0]],e=n.map((f,h)=>{let d=t.findIndex(g=>g[0]>h);if(d<1)return t.at(-1).slice(1);let p=t[d-1],m=t[d],x=(h-p[0])/(m[0]-p[0]);return[1,2].map(g=>vt(p[g],m[g],x))}),i=(f,h,d=0)=>{let[p,m,x]=n[f],g=Y((f-6)/4)*Y((51-f)/22);return h*=.405+.595*Y((f-4)/3),da([p,m-h,x],d-h*(.294+.166*g),-1.885)},r=n.map((f,h)=>i(h,e[h][0]+.289)),o=Zx.map(f=>ce(f,4,.474));[.044,1.029,2.104,3.254,4.017,4.448,4.731,4.946,5.158,5.524,5.984,6.521,7.071,7.604].forEach((f,h)=>o.at(-1)[h][0]=f);let a=If(o.concat([r]),4,.438),c=a.slice(),l=a.map(()=>0);for(let[f,h]of[[.123,0],[.074,.022],[.046,.166],[-.036,.166],[-.074,.021],[-.118,0]]){let d=p=>n.map((m,x)=>i(x,e[x][0]+f,p*e[x][1]));a.push(d(h)),c.push(d(0)),l.push(h)}a.push(n),c.push(n),l.push(0);let u=(f,h)=>_h(f,([d,p,m],x,g)=>{let _=(p+13.478)/10,v=11.071-_*(.57+1.296*_),y=11.158-_*(1.059+3.738*_),b=2.312+_*(.236+.506*_),S=m+1.981,M=Y((p+13.279)/2.97)*Y((32-g)/8);if(!M)return[d,p,m];let T=((d/v)**b+Math.abs(S/y)**b)**(-1/b),A=d*vt(1,T,Y((g-8)/7)),E=M*M*(3-2*M),C=g<15?-y*Math.max(0,1-(A/v)**b)**(1/b):S*T,R=[vt(d,A,E),p,vt(S,C,E)-1.981];return h?da(R,e[g][1]*l[x],-1.885):R});return{mesh:u(c,!0),inside:u(c,!1)}}function Jx(n,t){let{mesh:e,inside:i}=Kx();for(let r of P){let o=t(r>0?"E5":"E6",[r*19,-3,-4],{joint:"两片沿后侧纵缝对合。上口的双尖角避让 E4，两侧凹线与小腿肚一体成型，后方各有一个窄槽"}),s=l=>{let u=_h(l,([f,h,d])=>[f*r,h,d]);return[Zl(u[0],-.053,.064),...u,Zl(u.at(-1),.094,.088)]},a=_h(s(i),l=>da(l,.841,-1.885)),c=pt(o,"white",s(e),{flip:r<0,back:a,inner:"ceramic"});c.geometry=Nn(c.geometry,.743),it(c,[r*7.622,-14.483,-10.734],[2,180-r*37.37,0,"YXZ"],3.085,.484,.34,{floor:"graphite",wall:"seam",radius:.137,reach:.496}),r===n&&xt(o,n<0?"い":"あ","外侧小腿肚上缘",[n*6.601,-8.15,-10.307],[-21,180-n*30,-n*8,"YXZ"])}}function Qx(n){let t=n("E12",[0,1,29],{joint:"一体中空护甲，从前面嵌进 G8。尖端两侧留空，可见深灰内框"}),i=ce([[-25.428,1.563,9.536,9.347,8.604],[-24.874,1.84,9.978,9.691,8.826],[-21.271,3.618,11.662,11.311,8.201],[-18.537,4.928,12.816,12.367,6.69],[-14.564,6.213,14.088,13.727,7.122],[-10.063,7.079,14.876,14.437,7.244],[-6.047,7.387,14.997,14.713,7.095],[-2.694,7.32,14.793,14.419,7.227],[1.997,6.954,13.931,13.683,8.728],[4.804,6.267,12.93,12.746,9.166],[8.686,4.162,11.134,11.037,9.712]],4,.37),r=[[-6.047,7.095],[-4.04,6.91],[-2.68,6.624],[-2.498,6.553],[-2.341,6.02],[-2.022,4.116],[-1.91,3.996],[-1.554,4.08],[-.925,4.293],[-.32,4.375],[.405,4.366],[1.146,4.238],[1.321,4.215],[1.573,4.332],[2.954,7.755],[3.34,7.976],[4.804,8.574],[8.686,9.396]],o=i.slice();for(let[f]of r){let h=i.findIndex(m=>m[0]>f);if(h<1||i.some(m=>Math.abs(m[0]-f)<.001))continue;let d=i[h-1],p=i[h];o.push(d.map((m,x)=>vt(m,p[x],(f-d[0])/(p[0]-d[0]))))}o.sort((f,h)=>f[0]-h[0]);for(let f of o){let h=f[0],d=r.findIndex(x=>x[0]>=h);if(d<1)continue;let p=r[d-1],m=r[d];f[4]=vt(p[1],m[1],(h-p[0])/(m[0]-p[0]))}let s=([f,h,d,p,m],x,g)=>{let _=(g?.132:1.021)*Y((4-Math.abs(12-x))/4),v=x<=12?Math.min(p-.241,10.216+.184*(f+23.616)):vt(p-.137,m,.316),y=g?.714-.336*Y((-f-22.1)/3.328):0,b=h-y*.719,S=p-y;return K2([[0,f,d-y],[.56*b,f,vt(d,p,.39)-y],[.873*b,f,S+.068],[.963*b,f,S-.006],[b,f,S-.137],[b+.012,f+_,x<=12?Math.min(v,S-.238):v-y*.68],[b-.134+Y((7.151-m)/2)*.436+Y((-f-8)/7)*Y((23+f)/5)*.853,f,m]])},a=o.map((f,h)=>s(f,h,0)),c=o.map((f,h)=>s(f,h,1)),l=pt(t,"white",a,{back:c,flip:!0,inner:"ceramic",flat:!1,hole:(f,h)=>f<12&&(h===0||h===11)});it(l,[0,6.932,11.952],[-24.737,0,0],1.075,2.655,.251,{wall:"whiteEdge",floor:"ceramic",radius:.093,reach:.427});let u=$(t,[0,6.676,12.074],[-24.737,0,0]);w(u,"ceramic",0,0,-.163,1.013,.155,.218,.035)}function Q2(n,t){Yx(n,t),Jx(n,t),Qx(t)}function tm(){for(let n of P){let t=ee(n)+"-leg",e=sa(n),i=Gt(t,e,Ki(n,0)),r=Gt(t,e,Ki(n,1)),o=Gt(t,e,Ki(n));G2(n,Gt(t,oa(n))),W2(n,i),F2(n,r,o),Y2(n,o),Z2(n,i),Q2(n,o)}}var em=(n,t,e,i=36)=>kt(e*2,e*2,2,i).map(([r,o])=>[r+n,o+t]),jl=(n,t,e,i,r)=>on(e,i,r/Math.min(e,i)).map(([o,s])=>[o+n,s+t]);function t9(n,t){let e=[[-4.961,6.58,-10.594,-6.94,8.729,0,!0],[-5.086,6.675,-10.452,-6.734,8.88,0],[-5.094,6.758,-10.124,-6.431,8.88,0],[-5.143,10.272,5.481,5.481,8.88,0],[-5.138,10.33,5.887,5.887,8.88,0]],i=.713;for(let u of Rt(9)){let f=u*Math.PI/2,h=7.095-i+i*Math.sin(f);e.push([-5.138,10.33,h,h,8.88-i+i*Math.cos(f),f])}for(let u of[7.917,6.36,3.812,1.444])e.push([-5.138,10.33,7.095,7.095,u,Math.PI/2]);let r=[0,.155,.334,.558,-.558,-.334,-.155,0],o=(u,f)=>e.map(([h,d,p,m,x,g,_])=>r.map((v,y)=>{let b=y<4?h+v:d+v,S=(b-h)/(d-h),M=y===0||y===7,T=M?.145:0,A=vt(p,m,S);return f?g===0&&A<=5.887?[b*t,A>0?A-.641:A,u*7.276]:[b*t,5.516+.318*Math.sin(g),u*(6.958+.318*Math.cos(g))]:[b*t,A-T*Math.sin(g)+(_&&M?y===0?.102:.046:0),u*(x-T*Math.cos(g))]})),s=u=>o(1,u).concat(o(-1,u).reverse()),a=pt(n,"white",s(!1),{flip:t>0,back:s(!0),inner:"ceramic"}),c=a.geometry.attributes.normal,l=2*e.length;for(let u=0;u<l;u++){let f=u<l/2?1:-1,h=f>0?u:l-1-u,[,,,,,d,p]=e[h];for(let m=0;m<r.length;m++){let x=m===0?-.935:m===r.length-1?.935:0,g=p?-.931:Math.sin(d),_=f*Math.cos(d),v=1/Math.hypot(x,g,_);c.setXYZ(u*r.length+m,x*t*v,g*v,_*v)}}for(let u of P){w(n,"white",t*-5.074,-1.713,u*7.421,.359,16.413,.652,.121),w(n,"white",t*8.131,-.292,u*7.415,.494,12.215,.479,.106,[0,0,-16.122*t]),w(n,"white",t*2.421,6.222,u*7.136,15.168,.729,.621,.095);for(let f of P)it(a,[t*8.571,7.095,u*4.868+f*.555],[-90,0,0],2.227,.242,.219,{floor:"off",wall:"whiteEdge",radius:.062,reach:.31});it(a,[t*8.049,7.095,u*4.868],[-90,0,0],.276,.867,.214,{floor:"off",wall:"whiteEdge",radius:.049,reach:.31})}}function nm(n){let t=ee(n)+"-arm",e=n<0,i=Jn(n),r=Gt(t,i,Rl(n)),o=Gt(t,i,p2(n)),[s,a]=Tl(n),c=a-Oo,l=r("PC1",[-n*10,4,1],{joint:"内侧孔接 H24 或 H25，外圈夹在肩座内"});V(l,"rubber",n*-.341,0,0,2.338,1.601,6.418,"x",40),V(l,"rubber",n*-2.939,0,0,2.396,2.247,1.144,"x",36);for(let b of P){let S=b===n;l=r(S?e?"I22":"I21":e?"I25":"I24",[b*9,3,4*b],{joint:S?"套住 PC1 外侧，纵向插销接入 I36":"夹住 PC1，外缘定位 I23"});let M=b*1.753;V(l,"graphite",M,0,0,3.914,2.674,3.457,"x",48);for(let T of P)w(l,"gun",M,-2.633,T*2.873,3.241,2.51,1.857,.213),w(l,"iron",M,-3.806,T*1.813,3.305,1.129,1.771,.193),w(l,"graphite",M,-.712,3.875*T,3.354,2.687,.541,.106),V(l,"iron",M,-.093,T*3.337,.826,.486,3.415,"x",28);if(w(l,"graphite",M,-3.678,0,3.327,1.303,4.997,.133),S){let T=[n*3.443,0,0];yt(l,"graphite",T,[n,0,0],[[3.831,0],[3.751,.252],[3.607,.437],[3.413,.497],[2.778,.496],[2.663,.407],[2.657,.241],[0,.241]],48),F(l,"iron",n*3.753,0,0,1.224,.261,"x",1.267,36);for(let A of P)F(l,"gun",n*3.709,-.172,A*1.787,.376,.235,"x",.375,24);F(l,"graphite",0,-4.913,0,3.242,1.004,"y",3.177,40),F(l,"gun",0,-5.554,0,3.347,.307,"y",3.293,40),F(l,"carbon",0,-7.821,0,1.973,4.558,"y",1.973,32),F(l,"iron",0,-10.018,0,2.069,.497,"y",2.067,36)}}l=r("I23",[0,7,-5],{joint:"方形衬片遮住肩轴内缘，圆孔对准 PC1"}),N(l,"graphite",jl(0,-.731,8.36,7.191,.818),-n*3.927,.776,.104,[em(0,0,2.797)]),V(l,"gun",-n*4.867,0,0,2.356,1.877,1.379,"x",48),V(l,"graphite",-n*4.135,0,0,2.833,2.054,.362,"x",36);for(let b of P)for(let S of P)V(l,"iron",-n*4.326,2.597*b,2.604*S,.566,.363,.176,"x",24);l=r("F11",[n*9,2,10],{joint:"U 形护套罩在肩关节外缘，沿背面缺口定位"});let u=[[-5.17,-4.921],[-5.171,3.873],[-5.099,4.359],[-4.886,4.735],[-4.446,4.917],[4.423,4.917],[4.874,4.723],[5.097,4.328],[5.167,3.916],[5.167,-4.921]],f=[...u,[4.429,-4.921],[4.424,3.762],[4.196,4.034],[3.998,4.136],[-3.993,4.136],[-4.244,4.007],[-4.417,3.729],[-4.429,-4.921]];N(l,"white",f,n*.589,8.095,.121);let h=N(l,"white",u,n*4.634,.977,.119);it(h,[n*5.1225,-3.497,.07],[0,n*90,0],.846,2.311,.215,{radius:.108,wall:"whiteEdge",floor:"off"}),w(l,"white",n*5.012,-3.875,.07,.178,1.438,.359,.048),l=r("I18",[-n*7,11,0],{joint:"从内侧套住 I23 的外圆，顶部横轴支承 I19"}),N(l,"graphite",jl(0,-.565,8.307,7.049,.988),-n*4.912,.943,.128,[em(0,0,2.557)]),V(l,"graphite",-n*5.547,0,0,3.069,2.477,.398,"x",48),V(l,"iron",-n*5.742,0,0,2.764,2.408,.188,"x",40);for(let b of P){for(let S of P){let M=2.807*S,T=2.72*b;V(l,"iron",-n*5.424,T,M,.572,.398,.233,"x",24),F(l,"graphite",-n*5.462,T,M,.379,.099,"x",.378,24)}w(l,"iron",-n*4.965,3.273+.5*Oo,b*3.271,.962,1.326+Oo,1.498,.174),V(l,"graphite",s,a,b*3.231,1.057,.646,2.065,"z",32),V(l,"gun",s,a,b*2.375,1.084,.651,.337,"z",32)}F(l,"iron",s,a,0,.593,10.683,"z",.594,28);let d=(...b)=>$(o(...b),[0,Oo,0]);l=d("I19",[n*4,16,-1],{joint:"三孔桁架的一端扣入 I18，另一端托起 F13 顶板"});let p=b=>b.map(([S,M])=>[n*S,M]),m=[[-4.927,-9.361],[-4.997,3.788],[-4.778,4.612],[-4.187,5.079],[-.768,5.079],[-.678,4.374],[.529,4.374],[.756,5.401],[6.144,5.401],[6.612,4.841],[7.186,4.841],[7.265,4.121],[6.697,4.011],[6.718,2.694],[7.323,2.624],[6.764,-4.416],[6.031,-4.468],[5.938,-5.638],[6.144,-5.749],[6.048,-6.616]],x=[[-3.416,3.029],[-.012,3.029],[-.217,1.165],[-3.188,.688],[-3.416,.854]],g=[[1.455,3.003],[5.669,3.003],[5.256,-4.493],[4.326,-4.566],[.647,.351]],_=[[-3.499,-1.057],[-.603,-.487],[3.214,-5.637],[-3.452,-7.852]];for(let b of P){st(l,"graphite",p(m),6.611*b,.782,.105,[x,g,_].map(p));let S=$(l,[n*1.436,-7.673,b*6.831],[0,0,15.566*n]);w(S,"iron",0,-.072,0,9.504,.389,.424,.086),V(l,"gun",s,c,b*5.145,1.064,.678,1.593,"z",32),w(l,"graphite",-n*4.589,4.45,b*5.831,1.254,1.362,.771,.179),w(l,"graphite",n*6.707,4.852,b*5.435,1.365,.943,2.092,.135)}V(l,"gun",s,c,0,1.023,.684,3.982,"z",32),Ct(l,"graphite",jl(1.35*n,0,11.329,12.491,.4),5.433,.639,.097,[jl(1.49*n,0,6.825,8.049,.19)]);for(let b of P)w(l,"iron",n*5.766,5.417,b*4.727,2.03,.714,.511,.091);l=d("F13",[n*6,26,0],{joint:"前后两片在顶端连成一体，开口朝外压入 I19"}),t9(l,n);let v=[0,0,0],y=[0,180,0];e?(xt(l,"I","右肩前面",[-.918,.758,8.88],v),xt(l,"H","右肩背面",[-3.519,1.467,-8.88],y)):(xt(l,"B","左肩前面上缘",[2.183,4.317,8.88],v),xt(l,"H","左肩前面",[3.511,.984,8.88],v),xt(l,"I","左肩背面",[.918,.758,-8.88],y)),xt(l,"く",(e?"右":"左")+"肩顶面",[n*6.01,7.095,.03],[-90,0,n*90],{depth:.25,base:["white"]})}var bh=[[0,-19.031,-3.11],[0,-29.136,-3.11]],Mh=[[0,-16.781,-3.11],[0,-31.673,-3.11]],Wo=[0,-23.841,-.433],e9=3.155,n9=[12.994,13.382],i9=(n,t,e)=>kt(2*e,2*e,2,32).map(([i,r])=>[n+i,t+r]);function wh(n,t){let e=Or(n)[1-t],i=bh[t],r=t?-1:1;return{...ct(ee(n)+"Elbow",i,"x",0),solver:["elbow",n,t],track:o=>{let s=((e.base||0)+e.angle*o)*(t?1:-1),{y:a,z:c}=ii(Mh[t]).applyMatrix4(Ar(Br[t],"x",s)).sub(ii(i));return Math.atan2(c*r,a*r)/lt}}}function r9(n,t){let[,e,i]=bh[t],r=t?-1:1,o=n9[t];F(n,"gun",0,e,i,.664,7.494,"x",.665,32);for(let s of P){let a=e9*s;F(n,"graphite",a,e,i,1.043,1.361,"x",1.034,36),F(n,"alloy",3.848*s,e,i,.789,.113,[s,0,0],.723,32),F(n,"iron",3.899*s,e,i,.428,.052,"x",.429,28),w(n,"graphite",a,e+r*1.006,i,1.304,1.755,1.475,.206),w(n,"steel",a,e+r*(o+.8)*.5,i,1.056,o-.913,1.009,.165);let c=t?1.993:2.123;w(n,"graphite",a,e+r*(o-c*.5),i,1.317,c,1.358,.172),w(n,"gun",a,e+(t?-1:1)*2.619,i,1.351,1.628,1.278,.125)}}function o9(n,t){let[,e,i]=Wo,r=[3.309*t,e,i];V(n,"gun",3.643*t,e,i,3.74,2.336,.417,"x",48),yt(n,"iron",r,[t,0,0],[[3.66,.18],[3.664,.493],[3.575,.606],[2.727,.606],[2.58,.548],[0,.548]],48);let o=$(n,[4.136*t,e,i],[0,90*t,-41*t]);V(o,"graphite",0,0,-.017,2.301,1.949,.589,"z",44);for(let s of P){let a=Rt(16).map(c=>{let l=.246+c*(Math.PI-.492);return[1.986*Math.cos(l),s*1.986*Math.sin(l)]});st(o,"graphite",[...a,[-1.27,.52*s],[-.928,.183*s],[.934,.183*s],[1.205,.52*s]],0,.599,.053)}}function s9(n,t){let[,e,i]=Wo,r=[4.026*t,e,i];yt(n,"white",r,[t,0,0],[[2.472,.631],[2.487,.081],[2.546,.008],[3.101,.008],[3.219,.083],[3.27,.193],[3.266,2.722],[3.247,2.931],[3.166,3.089],[3.03,3.195],[2.878,3.244],[2.204,3.248],[2.099,3.204],[2.009,3.094],[1.977,2.996],[1.976,2.767],[1.921,2.719],[0,2.719]],64),F(n,"ceramic",4.831*t,e,i,2.496,.342,"x",2.511,44);let o=$(n,[6.807*t,e,i],[0,t*90,-42*t]);for(let s of P){let a=Rt(27).map(c=>{let l=.051+c*(Math.PI-.102);return[1.904*Math.cos(l),s*1.904*Math.sin(l)]});st(o,"white",a,0,.184,.023)}}function a9(n,t){let[e,i]=Br,[r,o]=bh,s=[[-3.917,-20.52],[-3.917,-27.673],[-1.759,-27.687],[-1.254,-28.844],[1.314,-28.852],[3.412,-29.879],[4.607,-29.126],[4.811,-28.657],[4.808,-25.452],[4.277,-25.208],[4.277,-22.875],[4.817,-22.599],[4.818,-19.375],[4.177,-18.531],[1.705,-19.271],[-1.184,-19.293],[-1.939,-20.517]],a=[e,i].map(([,l,u])=>i9(u,l,.797));N(n,"graphite",s,t*2.883,1.476,.081,a);for(let[,l,u]of[e,i])F(n,"iron",t*1.874,l,u,.704,3.676,"x",.705,32),V(n,"iron",t*3.504,l,u,1.053,.743,.355,"x",32),F(n,"alloy",t*3.652,l,u,.699,.094,"x",.697,28),w(n,"graphite",2.643*t,l,5.069,1.119,2.351,1.357,.211);for(let[,l,u]of[r,o]){let f=l>Wo[1]?1:-1;V(n,"graphite",t*1.746,l,u,1.294,.746,1.212,"x",32),w(n,"gun",t*1.749,l-1.857*f,u-.224,1.156,1.622,1.502,.163),w(n,"iron",t*2.184,l-2.099*f,u,1.977,1.093,1.365,.129)}let c=$(n,[1.881*t,-24.084,5.227]);w(c,"graphite",0,0,0,2.241,3.861,1.314,.16),w(c,"iron",-.631*t,0,.642,2.31,3.162,.695,.182);for(let l of P)w(c,"gun",-.741*t,l*.782,1.005,2.067,1.306,.156,.084);w(n,"iron",t*1.12,-23.945,-2.77,2.113,4.831,2.698,.211);for(let l of[-21.486,-26.731])w(n,"iron",t*3.585,l,-2.72,.121,.216,1.711,.052);o9(n,t)}function im(n,t){let e=n<0;for(let r of P){let o=r===n,s=t(e?o?"I2":"I3":o?"I1":"I4",[r*9,1,-5],{joint:"两轴分别穿入 I36 和 I32，后侧套合滑杆横销"});a9(s,r),s=t("E7",[r*16,0,-2],{joint:"卡入肘部中央凸台，外面带圆形浅凹和斜槽"}),s9(s,r)}let i=t("E8",[0,0,-13],{joint:"包住肘部后侧，两端让开滑杆横销"});N(i,"white",[[-6.324,-20.963],[-7.234,-23.478],[-7.251,-24.414],[-6.383,-27.217],[-4.848,-27.227],[-4.361,-26.749],[-4.36,-21.398],[-4.827,-20.909]],0,6.546,.198);for(let r=0;r<2;r++){let o=[wh(n,r),...Or(n,1)],s=t(r?"I34":"I35",[0,r?-3:3,r?-8:8],{motion:o,joint:r?"横销装在下端，双杆穿过前臂导槽":"横销装在上端，双杆穿过上臂导槽"});r9(s,r)}}var c9=Rt(128).map(n=>[(n*360-90)*lt]),pa=(n,t,e)=>c9.map(([i])=>{let r=Math.cos(i),o=Math.sin(i),s=(Math.abs(r)**e+Math.abs(o)**e)**(-1/e);return[r*n*s*.5,o*t*s*.5]}),Sh=(n,t)=>t>0?Y((3.593-Math.abs(n))/.749)*1.816:0;function ma(n,t){return n.map(([e,i])=>[e,t(e,i),i])}function rm(n,t,e){let i=e?Wo[2]:.346,r=Math.min(Math.abs(t-i),Math.abs(t*.861-i)),o=e?3.588:3.705,s=Math.sqrt(Math.max(0,o*o-r*r)),a=t<0?Y((4.826-Math.abs(n))/.711):Y((4.959-Math.abs(n))/.662);return e?Math.max(Wo[1]+s,-22.513+(t>0?.634:.17)*(Math.abs(t)/5)**2+(t>0?3.721:3.139)*a):Math.min(-23.077-s,-25.493-.239*(Math.abs(t)/5)**2-(t>0?4.427:2.499)*a)}var sm=(n,t)=>n.map(([e,i,r])=>[e*(1-t),i,r*(1-t)]);function om(n,t){let e=(s,a,c,l)=>ma(pa(a,c,l),()=>s),i=t?ma(pa(11.577,11.857,4.229),(s,a)=>rm(s,a,!0)):ma(pa(11.772,12.242,3.984),(s,a)=>rm(s,a,!1)),r=(s,a,c)=>s.map(([l,u,f])=>[l*a,u+c,f*a]),o=t?[r(i,.982,0),r(i,.998,.106),e(-17.546,11.938,12.147,5.901),e(-14.977,11.924,12.083,5.299),e(-11.284,11.822,11.837,3.234),e(-9.649,11.737,11.762,2.192),e(-6.196,11.559,11.542,2.219),e(-6.022,11.251,11.211,2.216)]:[ma(pa(13.221,13.489,5.187),(s,a)=>-32.616-Sh(s,a)),ma(pa(13.429,13.713,5.28),(s,a)=>-32.433-Sh(s,a)),e(-30.519,13.106,13.514,4.946),r(i,1.001,-.159),r(i,.975,0)];return pt(n,"white",o,{back:o.map((s,a)=>sm(s,t?a>3?.086:.114:.121)),inner:"ceramic"})}function l9(n){let r=Array.from({length:128},(d,p)=>(p-64)*Math.PI/64),o=1.736,s=(1-(o/6.708)**5.28)**(1/5.28),a=Math.atan(o/(s*6.708)),c=[-Math.PI,-Math.PI+a,...r.filter(d=>Math.abs(d)<Math.PI-a-.021),Math.PI-a,Math.PI],l=(d,p=1)=>c.map(m=>{let x=Math.abs(m)===Math.PI?0:-Math.sin(m),g=Math.cos(m),_=p*(Math.abs(x)**5.28+Math.abs(g)**5.28)**(-1/5.28),v=6.708*_*x,y=6.8595*_*g;return[v,d-(d>-34?Sh(v,y):0),y]}),u=[l(-48.244,.941),l(-48.035,.983),l(-47.723),l(-39.061),l(-35.61),l(-33.014),l(-32.764,.984)],f=u.map((d,p)=>sm(d,p<3?.087:.117)),h=pt(n,"white",u,{inner:"ceramic",back:f,hole:(d,p)=>d===3&&(p===0||p===c.length-2)});for(let d of P)it(h,[6.704*d,-46.641,0],[0,90*d,0],.844,2.564,.14,{radius:.156,wall:"ceramic",floor:"ceramic",stations:[[.736,.924,.48],[.688,.889,1]]})}function am(n,t,e){let i=e<0,r=n("F10",[e*14,2,1],{joint:"从臂根套向肘部，两侧月牙口避让 E7"});om(r,!0),xt(r,"お","上臂前下缘",[0,-16.546,6.056]),xt(r,i?"せ":"そ","上臂外侧",[e*5.933,-16.42,.34],[0,90*e,0]),r=t("E1",[e*10,1,10],{joint:"前面的小舌朝腕部，嵌进 E2 的上缘"}),om(r,!1),xt(r,i?"い":"あ","前臂肘盖下方",[e*6.348,-29.24,-1.77],[0,e*94,7*e]),r=t("E2",[e*15,-5,3],{joint:"从腕部套入，后方方孔接盾牌组件"}),l9(r),xt(r,"き","前臂背面方孔下方",[0,-40.729,-6.859],[0,180,0])}var Kl=[4.443,1.204,-1.542,-4.288],ga=(n,t)=>[n*2.25,-59.53,Kl[t]],xa=n=>[n*.667,-52.989,4.515],Th=5.376,ya=80.43,Ah=(n,t)=>{let[e,i,r]=ga(n,t);return[e-n*Math.sin(ya*lt)*Th,i-Math.cos(ya*lt)*Th,r]};function u9(n,t){let[e,i]=Il(t);Wt(n,"graphite",...Al,2.185,2.185,2.185,26),F(n,"graphite",0,-50.062,0,1.456,1.871,"y",1.342,28),qe(n,"iron",[0,-50.72,0],[t*1.984,-51.254,0],1.132,3.361,.212);for(let r of P){let o=r*1.148;V(n,"graphite",e,i,o,1.285,.749,1.198,"z",24),qe(n,"graphite",[t*.462,-50.719,o],[t*2.05,-51.749,o],1.237,1.138,.201)}}function f9(n,t){let[e,i]=Il(t);N(n,"graphite",[[-5.354,-58.021],[-5.627,-57.41],[-5.639,-52.363],[-5.261,-51.777],[-1.962,-51.777],[-1.962,-54.58],[1.962,-54.58],[1.962,-51.777],[3.221,-51.777],[3.221,-54.531],[4.617,-54.531],[5.577,-55.368],[5.577,-57.51],[5.355,-58.021]],t*1.938,2.456,.095);for(let o of P)F(n,"iron",e,i,o*1.412,.683,2.103,"z",.675,24),w(n,"iron",t*2.864,-53.246,o*3.066,.948,2.665,1.789,.195);w(n,"graphite",t*2.667,-53.038,4.529,1.138,2.629,2.331,.179),yt(n,"graphite",xa(t),[t,0,0],[[1.163,.461],[1.271,.452],[1.314,.511],[1.313,1.381],[1.272,1.74],[0,1.74]],28),yt(n,"iron",xa(t),[t,0,0],[[0,1.224],[.507,1.122],[.892,.862],[1.163,.461]],28),w(n,"gun",t*.889,-53.239,-3.758,.788,2.746,2.788,.204);let r=N(n,"iron",[[-5.323,-57.487],[-4.934,-57.849],[-2.541,-57.849],[-1.994,-57.641],[2.013,-57.641],[2.554,-57.849],[4.934,-57.849],[5.334,-57.387],[5.334,-56.082],[4.973,-55.676],[2.634,-55.676],[2.066,-55.113],[-2.059,-55.113],[-2.584,-55.676],[-4.973,-55.676],[-5.323,-56.082]],t*.779,.52,.084);for(let o of P)it(r,[t*.519,-56.707,o*3.97],[0,-t*90,0],1.125,1.125,.334,{wall:"carbon",floor:"graphite",radius:.56,reach:.27,stations:[[.878,.878,.26],[.826,.826,1]]});w(n,"graphite",t*.271,-56.384,.112,.667,.853,3.085,.109,[8.45,0,0]),w(n,"alloy",-t*.133,-56.384,.112,.216,.69,2.929,.076,[8.45,0,0]);for(let o of Kl){let s=[t*.653,.757,0],a=[[1.397,.434],[1.292,1.075],[.957,1.537],[0,1.54]];yt(n,"graphite",[t*2.25,-59.53,o],s,a,24),yt(n,"iron",[t*2.25,-59.53,o],s,[[0,1.206],[.421,1.143],[.761,.953],[1.051,.637],[1.146,.417],[1.397,.434]],24)}}function h9(n,t){N(n,"iron",[[-5.443,-58.353],[-5.443,-52.381],[-5.073,-52.044],[-2.011,-52.044],[-2.011,-54.553],[2.011,-54.553],[2.011,-52.044],[4.917,-52.044],[5.443,-52.381],[5.443,-58.353]],t*3.664,.546,.086),w(n,"graphite",t*4.174,-58.223,0,.304,2.73,10.843,.128);for(let e of Kl)w(n,"iron",t*4.164,-58.469,e,.231,1.929,.927,.112);V(n,"carbon",t*4.006,-55.877,0,1.091,.561,.502,"x")}function d9(n,t){let i=N(n,"gun",[[-5.612,-60.159],[-6.242,-59.429],[-6.345,-53.836],[-5.657,-52.287],[-4.47,-51.693],[4.473,-51.693],[5.647,-52.287],[6.354,-53.836],[6.255,-59.429],[5.545,-60.159]],t*4.871,.962,.183);for(let r of P){let o=[t*5.352,-59.108,4.257*r],s=[0,90*t,0];it(i,o,s,.824,1.798,.237,{wall:"iron",floor:"carbon",radius:.162,stations:[[.826,.956,.25],[.775,.944,1]]}),w(n,"graphite",t*5.206,-59.367,4.257*r,.135,1.036,.484,.059),st(n,"gun",[[1.539,-59.034],[1.755,-53.484],[2.392,-52.566],[4.793,-52.267],[5.088,-53.813],[5.088,-59.296],[3.579,-60.016],[2.007,-59.703]].map(([a,c])=>[t*a,c]),r*6.158,.597,.12)}xt(n,"す","手背两道凹口之间",[t*5.352,-58.841,0],[0,t*90,0],{base:["gun"],depth:.13})}function p9(n,t,e){let i=ga(t,e),r=$(n,i,[0,0,-t*ya]);Wt(r,"graphite",0,0,0,1.101,1.101,1.101,20),F(r,"iron",0,-1.142,0,.645,1.07,"y",.638,18),Qt(r,"graphite",[[-3.944,2.255,2.389,0,0,.207],[-3.819,2.536,2.56,0,0,.168],[-1.926,2.529,2.564,0,0,.164],[-1.677,2.416,2.421,0,0,.156],[-1.596,2.268,2.286,0,0,.149]],{smooth:46});for(let o of P){let s=o*.933;w(r,"graphite",0,-4.149,s,1.824,1.257,.592,.139),V(r,"iron",0,-Th,s,.956,.422,.586,"z",24)}e===1&&w(r,"graphite",0,-2.316,-2.742,1.093,.673,5.435,.126)}function m9(n,t,e){let i=Ah(t,e),r=$(n,i,[0,0,-t*136]),o=[3.12,3.48,3.205,2.486][e];F(r,"iron",0,0,0,.855,1.166,"z",.856,24),F(r,"graphite",0,0,0,.361,2.48,"z",.366,20),w(r,"iron",0,-.874,0,1.665,1.518,1.045,.105),Qt(r,"gun",[[-3.3,1.893,2.11,0,t*.081,.22],[-3.186,2.075,2.29,0,0,.18],[-1.551,2.247,2.35,0,0,.166],[-1.306,2.211,2.337,0,0,.19],[-1.202,1.924,2.164,0,0,.19]],{smooth:34});let s=$(r,[0,-3.162,0],[0,0,-t*34.2]);Qt(s,"graphite",[[-o,1.39,1.647,0,-.195*t,.225],[-o+.125,1.59,1.919,0,-.196*t,.193],[-o+.79,1.994,2.246,0,-.078*t,.165],[-.417,2.219,2.36,0,0,.181],[-.136,2.104,2.258,0,0,.164],[-.017,1.921,2.015,0,0,.226]],{smooth:37}),w(r,"iron",t*.291,-3.21,0,1.479,.546,1.783,.087)}function g9(n,t){let e=xa(t);Wt(n,"graphite",...e,1.138,1.138,1.138,22);let r=[[-.42,-52.84,4.473],[-2.227,-52.338,4.363],[-5.54,-52.411,3.728],[-7.636,-54.025,2.729]].map(([o,s,a])=>[o*t,s,a]);Zt(n,"iron",e,r[0],.716,.686,20),qe(n,"graphite",r[0],r[1],2.359,2.451,.392),qe(n,"gun",r[1],r[2],2.416,2.499,.349),Wt(n,"iron",...r[1],1.064,1.071,1.162,18),Wt(n,"iron",...r[2],1.053,1.098,1.104,18),qe(n,"graphite",r[2],r[3],2.339,2.396,.374)}function cm(n,t){let e=Gt(ee(t)+"-arm",Jn(t),Pl(t)),i=t<0,r=ee(t)+"Hand",o=Pl(t);u9(n("I9",[0,-6,4],{motion:nh(t),joint:"腕球嵌入 PC4，叉形座接掌根横轴"}),t),f9(e(i?"I6":"I5",[-t*5,-8,0],{joint:"掌心斜榫贴合武器握把，四个球窝容纳指根"}),t),h9(e(i?"I7":"I8",[t*5,-10,-4],{joint:"从手背侧夹住指根"}),t),d9(e(i?"G3":"G4",[t*12,-9,2],{inside:!1,joint:"从外侧盖住指根座"}),t);let s=ee(t)+"Index",a=ee(t)+"Grip",c=[ct(s,ga(t,0),"z",t*31.5),ct(a,ga(t,1),"z",t*8.21)],l=ct(r,ga(t,0),"z",t*ya),u;for(let d=0;d<4;d++){let p=Kl[d];d<2&&(u=e(d===0?i?"I14":"I15":i?"I16":"I17",[-t*5,-14,d?-3:6],{motion:[c[d],l,...o],joint:d?"三指根部一体成型":"食指单独成型"})),p9(u,t,d);let m=ct(r,Ah(t,d),"z",t*(136-ya)),x=ct(d?a:s,Ah(t,d),"z",t*(d?5.6:-14.71));m9(e(i?"I11":"I10",[-t*(13+d*1.36),-16-d*1.57,p*2.66],{motion:[x,m,c[d?1:0],l,...o],joint:["食指","中指","无名指","小指"][d]+"末节，短轴夹在叉形指根之间"}),t,d)}let f=ct(r,xa(t),"y",t*62),h=ct(r,xa(t),"z",t*41);g9(e(i?"I13":"I12",[-t*12,-6,11],{motion:[h,f,...o],joint:"拇指经球头接到掌根的单独球窝"}),t)}function lm(n,t){let[,e,i]=Br[t],r=t?-1:1;V(n,"graphite",0,e,i,1.622,.788,4.081,"x",36);let o=[[i-1.332,e+r*1.04],[i+1.101,e+r*1.352],[i+1.114,e+r*5.966],[i-.401,e+r*6.592],[-2.841,e+r*6.553],[-2.478,e+r*3.325],[i-1.339,e+r*2.926]];N(n,"iron",o,0,3.844,.091),w(n,"graphite",0,e+r*2.289,i+1.151,3.891,1.616,.23,.133);for(let s of P){let[,a]=Mh[t];w(n,"graphite",s*2.252,a,-2.454,.296,.754,3.935,.065),w(n,"graphite",s*3.089,a,-4.551,1.799,.69,.508,.075),w(n,"graphite",s*4.068,a,-3.014,.319,.724,3.462,.114),w(n,"graphite",s*3.211,a,-1.364,1.851,.699,.5,.097)}}function x9(n){let t=n("I36",[0,-2,-7],{joint:"上接 I21 或 I22 立轴，后方开有滑杆导槽"});lm(t,0),V(t,"graphite",0,-8.185,0,3.026,2.177,4.611,"y",40),V(t,"iron",0,-6.268,0,3.182,2.578,.659,"y",40),w(t,"graphite",0,-13.094,1.316,7.936,4.874,5.21,.334),w(t,"iron",0,-13.397,-1.515,4.333,6.018,4.911,.216);for(let e of P){w(t,"iron",e*3.472,-10.207,.991,.984,8.639,4.23,.169);for(let i=0;i<2;i++){let r=-8.352-4.873*i;N(t,"graphite",[[-1.117,r+1.977],[2.644,r+1.977],[3.398,r+1.307],[3.398,r-1.717],[-1.107,r-1.717]],e*3.808,.718,.081,[[[.099,r+.981],[2.91,r+.981],[2.91,r+.229],[2.181,r+.229],[2.181,r-.816],[1.044,r-.816],[1.044,r+.211],[.099,r+.211]]])}}w(t,"graphite",0,-10.31,3.625,5.337,8.565,1.088,.311);for(let e of[-8.554,-12.268])w(t,"iron",0,e,4.18,5.919,1.422,.371,.105)}function y9(n,t){let e=n("I32",[-t*9,3,5],{joint:"连接第二肘轴，伸入前臂架的前端"});lm(e,1),w(e,"graphite",0,-36.624,2.454,5.214,5.975,4.212,.349);for(let i of P)N(e,"gun",[[-1.079,-31.533],[-1.079,-39.254],[4.55,-39.253],[4.55,-36.72],[3.033,-36.72],[1.686,-31.44]],i*3.094,1.738,.109,[[[.313,-33.55],[1.609,-36.889],[.311,-36.898]]]);e=n("I33",[0,-4,-4],{joint:"锁合 I32，后部方孔连通 E2，下端承托腕部软套"}),st(e,"iron",[[-2.198,-39.42],[2.198,-39.42],[2.198,-35.26],[-2.198,-35.26]],-3.75,3.78,.115,[[[-1.596,-38.938],[1.596,-38.938],[1.596,-35.742],[-1.596,-35.742]]]),w(e,"carbon",0,-37.34,-1.602,3.814,3.811,.458,.087),w(e,"iron",0,-42.71,1.385,8.152,5.915,5.658,.311);for(let i of P){w(e,"graphite",i*4.794,-40.43,-.2,1.164,10.83,7.216,.306),w(e,"graphite",i*4.439,-39.009,-4.177,.983,8.519,1.516,.211),w(e,"graphite",i*3.061,-39.227,-5.085,2.084,8.716,.844,.154);for(let r=0;r<3;r++)w(e,"carbon",5.286*i,-38.464-r*2.636,.015,.613,1.922,7.729,.174)}V(e,"iron",0,-46.043,0,5.114,3.61,2.353),e=n("PC4",[0,-12,-1],{joint:"承托 I9 腕部球轴"}),V(e,"rubber",0,-47.578,0,3.383,2.309,3.62),e=n("I20",[0,-16,0],{joint:"套住 PC4，方边与 E2 对齐"}),Qt(e,"graphite",[[-49.393,10.34,10.69,0,0,3.4],[-48.71,11.49,11.677,0,0,3.63],[-47.45,11.527,11.644,0,0,3.91]],{wall:1.54,n:32})}function um(){for(let n of P){let t=ee(n)+"-arm",e=Jn(n),[i,r,o]=[0,1,2].map(s=>Gt(t,e,Or(n,s)));nm(n),x9(i),im(n,r),y9(o,n),am(i,o,n),cm(o,n)}}var hm=(n,t,e,i=32)=>kt(e*2,e*2,2,i).map(([r,o])=>[r+n,o+t]),Jl=n=>[n*4.816,153.047,-6.71],Ql=n=>[n*13.153,153.047,1.13],Gr=(n,t=0)=>Math.atan2(Ql(n)[0]+n*t-Jl(n)[0],Ql(n)[2]-Jl(n)[2])/lt,Eh=n=>{let t=Cl(n);return(e,i)=>Gr(n,e*El+Zf(t,i)*Jf)-Gr(n)},fm=(n,t)=>({...ct(ee(n)+"Arm",t,"y",Gr(n,El)-Gr(n)),...Qf(n),solver:["slide",n],track:Eh(n)});function dm(n){let t=P.map(i=>hm(i*4.816,-6.71,.923));Ct(n,"graphite",[[-10.072,-8.752],[10.072,-8.752],[10.072,-1.659],[8.477,3.904],[5.674,6.066],[-5.674,6.066],[-8.477,3.904],[-10.072,-1.659]],150.273,2.213,.156,t),w(n,"iron",0,146.753,-8.257,21.877,9.847,1.507,.281),V(n,"graphite",0,151.81,-.51,4.545,3.804,1.432,"y",48);for(let i of P){V(n,"iron",i*4.816,151.281,-6.71,1.431,.779,.653,"y",36),V(n,"graphite",i*7.569,151.361,2.86,1.549,.81,2.472);for(let r of P){let o=148.228+1.053*r;w(n,"graphite",i*12.909,o,-3.17,8.342,.747,1.615,.099),w(n,"iron",i*16.552,o,-3.17,.718,.803,1.633,.096)}w(n,"carbon",i*12.879,148.227,-4.094,8.359,2.361,.667,.166),w(n,"graphite",i*6.283,147.157,1.419,3.769,4.92,5.78,.347)}}function pm(n,t){let e=th(t),i={side:t>0?"左":"右",motion:e},[r,o,s]=Ql(t),[a,c,l]=Jl(t),[u,f]=jf(t),h=n("H30",[t*6,5,-8],{...i,joint:"下舌滑入 H9，立柱穿过 H29 与 H13 的环孔"});w(h,"graphite",r-t*1.232,148.217,-2.183,5.655,1.205,2.917,.097),w(h,"iron",r,148.326,.525,3.261,1.469,4.554,.223),F(h,"iron",r,148.818,s,1.843,1.309,"y",1.82,36),F(h,"graphite",r,151.729,s,1.024,5.107,"y",1.017,40),F(h,"steel",r,154.265,s,1.04,.205,"y",.952,40),h=n("H29",[t*18,-3,1],{...i,joint:"环孔套在 H30 下层，横销穿入 H24 或 H25 的侧孔"}),V(h,"iron",r,f,s,1.936,1.119,2.101,"y",40);for(let b of P)V(h,"graphite",r,f+.683*b,s,1.967,1.356,.417,"y",40);let d=$(h,[r,f,s]);w(d,"graphite",t*1.896,0,-2.692,5.873,1.953,1.238,.197),w(d,"graphite",0,0,-1.948,2.249,1.918,1.468,.184),F(h,"carbon",u,f,-1.392,1.341,1.121,"z",1.418,32),F(h,"iron",u,f,1.073,.917,4.358,"z",.914,32),F(h,"steel",u,f,3.176,.922,.275,"z",.812,32);let p={...i,motion:[fm(t,Ql(t)),...e]};h=n("H13",[t*14,4,3],{...p,joint:"环孔套在 H30 上层，短销插入缸耳"}),V(h,"graphite",r,o,s,1.919,1.137,2.216,"y",40),V(h,"iron",r,o+.951,s,1.951,1.317,.357,"y",40);let m=$(h,[r,o,s],[0,Gr(t),0]);w(m,"iron",0,0,-2.301,1.413,1.247,1.688,.185),F(m,"graphite",0,0,-2.974,.811,1.301,"y",.814,32),F(m,"steel",0,0,-2.974,.504,2.378,"y",.507,28),h=n(t>0?"H23":"H22",[t*8,9,6],{...p,joint:"两耳夹住 H13，缸壁开纵槽露出活塞杆"}),m=$(h,[r,o,s],[0,Gr(t),0]);for(let b of P)V(m,"iron",0,b*.973,-2.974,.884,.557,.568,"y",32),w(m,"graphite",0,b*1.061,-4.106,1.357,.491,1.066,.072);let x=$(m,[0,0,0],[90,0,0]);V(x,"graphite",0,-4.337,0,1.306,.869,.766,"y",40);for(let b of[-78,102])$i(x,"gun",[[-9.473,2.623,2.623],[-4.569,2.623,2.623]],b,b+156,.406,20,43);V(x,"iron",0,-9.642,0,1.344,.858,.784,"y",40),V(x,"alloy",0,-10.004,0,1.302,.828,.153,"y",40),h=n(t>0?"H27":"H28",[t*16,10,7],{...i,motion:[fm(t,Jl(t))],joint:"立销入 H9，长杆沿同侧缸体内壁伸缩"});let g=$(h,[a,c,l],[0,Gr(t),0]);F(g,"graphite",0,-1.66,0,.686,3.531,"y",.713,32),F(g,"iron",0,0,0,1.036,2.131,"y",1.066,32),F(g,"steel",0,1.073,0,.87,.161,"y",.81,32),F(g,"nickel",0,0,4.062,.682,6.716,"z",.695,32),F(g,"alloy",0,0,7.159,.745,.548,"z",.743,32),h=n(t>0?"H24":"H25",[t*26,0,0],{...i,rest:Jn(t),motion:eh(t),joint:"侧孔接 H29 横销，长轴插入肩部 PC1"});let[_,v]=Kf(t),y=[[-1.897,-.985],[-1.181,-2.02],[1.604,-2.02],[2.115,-1.47],[2.115,1.273],[1.598,1.869],[-1.163,1.869],[-1.897,.939]].map(([b,S])=>[t*b+_,S+v]);st(h,"graphite",y,.011,3.626,.087,[hm(_,v,1.193)]);for(let b of P)V(h,"iron",_,v,b*1.772,1.567,1.046,.162,"z",40);F(h,"iron",t*-3.613,0,0,1.391,6.773,"x",1.383,32),F(h,"graphite",t*-1.187,0,0,1.513,.973,"x",1.512,32),F(h,"steel",t*-.145,0,0,1.361,.365,[t,0,0],1.217,32)}var xm=22.71,mm=xm*lt,gm=7.708,t1=n=>$(n,[0,121.48,13.765],[xm,0,0]),Qi=[0,146.158,16.444];function ym(n){let t=ct("hatch",Qi,"x",-75),e=Bn("shutter",[0,gm*Math.cos(mm),gm*Math.sin(mm)]),i=n("H11",[0,2,18],{motion:[t],joint:"双侧卡脚扣入 B4，长孔承托 B6 的 T 形滑舌"}),r=t1(i),o=[[-1.527,8.693],[1.527,8.693],[1.527,19.397],[-1.527,19.397]],s=P.map(c=>[[c*2.81,13.18],[c*3.67,13.18],[c*3.67,15.26],[c*2.81,15.26]]);st(r,"graphite",[[-2.147,8.041],[2.147,8.041],[2.147,12.43],[4.133,12.43],[4.133,15.938],[2.147,15.938],[2.147,19.773],[-2.147,19.773],[-2.147,15.938],[-4.133,15.938],[-4.133,12.43],[-2.147,12.43]],-1.376,.621,.052,[o,...s]);for(let c of P)w(r,"carbon",c*2.029,12.689,-1.702,.42,8.94,.356,.068),w(r,"iron",c*2.143,18.647,-1.772,.41,1.788,.511,.069);i=n("B6",[0,-11,24],{motion:[e,t],joint:"将窄舌穿过 H11，沿长孔滑到 B5 后方"}),r=t1(i),st(r,"blue",[[-3.971,.791],[3.971,.791],[3.971,8.914],[1.349,8.914],[1.349,10.903],[-1.349,10.903],[-1.349,8.914],[-3.971,8.914]],-.21,1.218,.072),w(r,"blue",0,1.244,.544,4.19,.53,.389,.059),w(r,"blue",0,10.135,-1.537,2.631,1.38,1.56,.083);for(let c of P)w(r,"blue",c*.936,10.076,.44,.703,1.597,.32,.056);w(r,"blue",0,10.188,-2.278,3.748,1.334,.299,.055),i=n("B4",[0,1,30],{motion:[t],joint:"两侧短轴接在胸口，H11 与 B5 扣在框内"});for(let c of P){let l=N(i,"blue",[[11.592,121.517],[12.451,121.137],[14.93,121.137],[22.169,138.41],[22.16,138.73],[16.435,146.64],[14.544,146.64],[13.661,141.81],[12.499,138.86]],c*4.756,1.014,.083);fn(l,[u=>u.y-138.81],u=>(u.z+=c*(Math.max(0,u.y-138.81)*.055+(u.y-138.81)*.0091+.343*Math.max(0,1-Math.abs(u.y-138.81)/7.865)*(c*u.z+.52)),u)),F(i,"blue",c*5.603,Qi[1],Qi[2],.356,.739,"x",.348,24),xt(i,"と",c>0?"舱门左侧壁":"舱门右侧壁",[5.232*c,127.41,14.84],[0,90*c,-22*c])}rn(i,"blue",[[138.686,5.419,22.116,21.477],[138.812,5.575,22.209,21.42],[139.103,5.612,22.122,21.357],[146.507,5.728,16.638,15.479],[146.641,5.593,16.471,15.455],[146.726,5.412,16.332,15.576]].map(([c,l,u,f])=>[[-l+.128,f],[l-.128,f],[l,f+.134],[l,u-.138],[l-.129,u],[-l+.129,u],[-l,u-.138],[-l,f+.134]].map(([h,d])=>[h,c,d])),25),r=t1(i),w(r,"blue",0,.193,-.089,8.936,.776,2.54,.121),w(r,"blue",0,19.098,.715,8.89,.245,1.312,.061);for(let c of P)w(r,"blue",c*3.274,14.234,-2.019,.68,1.797,1.252,.065),w(r,"blue",c*3.733,14.234,-2.49,1.548,1.797,.578,.071);i=n("B5",[0,5,34],{motion:[t],joint:"扣入 B4 上方，滑盖收在其后"}),r=t1(i),w(r,"blue",0,14.099,1.062,8.227,9.614,.635,.1);for(let c of P)w(r,"blue",c*4.046,14.112,.81,.187,9.263,.533,.039)}function vm(n){let i=Ct(n,"yellow",[[-8.76,-7.22],[8.76,-7.22],[9.84,-5.78],[9.84,5.7],[8.01,7.711],[-8.01,7.711],[-9.84,5.7],[-9.84,-5.78]],156.743,1.542,.106,[[[-4.19,-6.128],[4.19,-6.128],[6.39,-3.92],[6.39,3.34],[4.367,5.894],[-4.367,5.894],[-6.39,3.34],[-6.39,-3.92]]]);for(let l of[-5.77,5.77])for(let u of[-5.556,5.42])it(i,[l,157.514,u],[-90,0,0],.825,.825,.44,{profile:kt(.825,.825,2,24),reach:.203,wall:"amber",floor:"shade",stations:[[.852,.852,.147],[.81,.81,1]],softWall:!0});let r=(l,u,f=0)=>{let h=1-l*l;return[l*(5.46+2.07*u),152.417+u*5.097+.136*h-f*.648,13.32-5.67*u+.48*h+.235*u*(1-u)-f*.762]},o=(l,u=.081)=>[[l-.009,0],[l,.018],[l+.006,u],[l+.015,u],[l+.021,.013],[l+.026,0]],s=[[0,.026],[.017,0],[.064,0],...o(.29),[.48,0],...o(.607),[.805,0],[.96,0],[.992,.02],[1,.131]],a=Rt(16).map(l=>l*2-1);pt(n,"yellow",s.map(([l,u])=>a.map(f=>r(f,l,u))),{flip:!0,back:([l,u,f])=>[l,u-.79,f-.962],wall:"amber",inner:"gold"});let c=Rt(5).map(l=>a.map(u=>{let[f,h,d]=r(u,0);return[f*(1-.023*l),h-.641*(1-l)-.047,d+.52*(1-l)-.062]}));pt(n,"yellow",c,{flip:!0,back:([l,u,f])=>[l,u-.631,f-.754]});for(let l of P){let u=Rt(12).map(p=>{let[m,x,g]=r(l,p);return[[m-l*.08,x-.16,g-.047],[m+l*.051,x-.043,g-.063],[m+l*(.56+.71*p),x-.041+p*1.42,g+.037-.524*p],[m+l*(.61+.77*p),x-.113+p*1.353,g-.014-.572*p],[m+l*(.88+1.36*p),x-.46-.227*p,g-.728]]}),h=ce([[7.04,158.866,9.48,157.012],[6.47,158.987,9.67,157.012],[4.52,159.128,9.789,157.006],[.267,159.02,9.846,157.012],[-4.81,158.45,9.806,157.017],[-7.072,157.975,9.4,157.014]],4).slice(1).map(([p,m,x,g])=>[[l*7.45,157.354,p+.614],[l*7.657,157.475,p+.562],[l*(x-1.637),m,p+.11],[l*(x-1.493),m-.083,p],[l*x,g,p-.112]]),d=u[0].map(([p,m,x],g)=>[p-l*.21,m-.63,x+.49]);pt(n,"yellow",[d,...u,...h],{flip:l>0,flat:!0,back:([p,m,x],g,_)=>[p,m-(g<6?.689:1.01),x-(g<14?.96:.134)],inner:"gold"})}}var _m=54,Ch=-44,va=[-.627,-1.283],e1=_m*lt,v9=va[0]*Math.cos(e1)-va[1]*Math.sin(e1),_9=va[0]*Math.sin(e1)+va[1]*Math.cos(e1),b9=n=>[0,1,2].map(t=>{let e=11.57*n,i=140.346+t*2.115,r=13.426;return{pivot:[e,i,r],pin:[e-n*3.16,i+v9,r+_9]}});function bm(n,t){let e=t>0?"左":"右",i=b9(t),[r]=i[0].pivot,o=m=>({side:e,joint:m}),s=i.map(({pivot:[,m,x]})=>kt(.932,.932,2,20).map(([g,_])=>[x+g,m+_]));function a(m,x){let g=r+x*4.997;N(m,"graphite",[[11.208,138.382],[13.439,138.382],[14.032,139.358],[14.088,144.88],[13.987,145.762],[11.178,145.762]],g,.629,.031,s);for(let{pivot:[,_,v]}of i)V(m,"carbon",g-x*.31,_,v,.762,.438,.366,"x",24)}let c=n(t>0?"H6":"H5",[t*10,-3,7],o("风道后壁与外侧孔板合成 U 形支架"));w(c,"graphite",r,142.105,10.638,10.53,8.097,.932,.118),w(c,"carbon",r,138.061,12.138,10.63,.394,2.845,.061),w(c,"carbon",r,146.134,12.439,10.63,.497,3.406,.071);for(let m of[138.438,145.644])w(c,"graphite",r+t*4.97,m,11.297,.632,.752,1.013,.083);a(c,t),c=n(t>0?"H3":"H4",[t*17,-3,14],o("合拢风道，三孔支承格栅共轴端")),a(c,-t);for(let m of[138.881,145.271])F(c,"graphite",r-t*5.038,m,11.794,.432,.936,"x",.406,20);let{pivot:l,pin:u}=i[0];c=n(t>0?"H1":"H2",[t*9.46,-16.43,27.161],{...o("三孔分别套入格栅后侧短轴，平行联动"),motion:[ct("vents",u,"x",-Ch),ct("vents",l,"x",Ch)]});let f=i.map(({pin:[,m,x]})=>kt(.754,.754,2,20).map(([g,_])=>[x+g,m+_])),[h,d,p]=u;N(c,"graphite",[[p-.53,d-.684],[p+.357,d-.684],[p+.476,d-.392],[p+.476,d+4.477],[p+.376,d+4.741],[p-.53,d+4.741]],h,.674,.035,f);for(let{pin:m}of i)V(c,"carbon",...m,.548,.352,.879,"x",24);for(let[m,{pivot:x}]of i.entries()){c=n(t>0?"A24":"A25",[t*(11+m*1.28),8.34*(m-1),20-m],{...o("主轴两端嵌入风道孔板，偏心短轴扣入联动片"),motion:[ct("vents",x,"x",Ch)]});let g=$(c,x,[_m,0,0]);N(g,"yellow",[[-.763,.011],[-.606,-.236],[-.12,-.466],[.31,-.324],[.57,-.242],[2.04,-.108],[2.109,-.059],[2.109,.058],[2.049,.122],[.565,.247],[.255,.434],[-.21,.448],[-.558,.318],[-.714,.145]],0,8.727,.045),F(g,"yellow",0,0,0,.456,8.849,"x",.456,24);for(let _ of P)F(g,"yellow",_*4.781,0,0,.351,.833,"x",.351,24),F(g,"gold",_*5.222,0,0,.352,.083,[_,0,0],.289,24);for(let _ of[-3.98,-2.38])N(g,"yellow",[[.14,.29],[-.369,.39],[-1.197,-.356],[-1.408,-.42],[-1.417,-.861],[-1.325,-1.078],[-.97,-1.01],[-.04,-.398]],t*_,.555,.062);F(g,"yellow",-t*3.16,...va,.311,2.046,"x",.311,22)}}var Ei=(n,t,e,i)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([r,o])=>[n+r*e/2,t+o*i/2]),i1=n=>[n*14.86,152.909,-15.175],Mm=n=>[n*7.71,142.698,-15.28],M9=n=>[n*10.42,151.379,-15.28],Ph=n=>[n*7.4,132.484,-14.062],Rh=[0,-1,0],n1=[0,0,0],Ih=(n,t)=>(n>0?"left":"right")+t;function w9(n){w(n,"iron",0,149.01,-13.99,10.91,10.84,1.642,.16),w(n,"graphite",0,147.05,-11.862,4.56,2.321,3.172,.132);let t=(r,o,s,a,c)=>on(s,a,c/Math.min(s,a)).map(([l,u])=>[r+l,o+u]),e=st(n,"graphite",t(0,148.963,19.53,6.68,.305),-20.303,1.758,.128,[t(0,148.949,2.947,2.946,.204)]);st(n,"carbon",t(0,148.969,20.882,8.081,.28),-20.08,.311,.08,[Ei(0,148.949,17.737,5.516)]),it(e,[0,152.068,-21.182],[0,180,0],2.488,.327,.151,{profile:[[-1.061,-.15],[1.061,-.15],[1.244,.15],[-1.244,.15]],reach:.158,wall:"graphite",floor:"iron"}),st(n,"carbon",Ei(0,148.88,4.302,4.207),-16.993,5.509,.095,[Ei(0,148.949,2.953,2.954)]),w(n,"slot",0,148.949,-14.431,3.33,3.32,.44,.043),st(n,"graphite",Ei(0,148.28,10.841,7.902),-18.63,1.193,.123,[Ei(0,148.949,3.024,3.024)]),F(n,"graphite",0,153.55,-17.395,1.29,5.603,"x",1.29,32);for(let r of P){st(n,"iron",Ei(r*4.009,153.545,2.807,2.234),-17.134,4.352,.116,[Ei(r*4.009,153.611,2.337,1.333)]),F(n,"iron",r*1.951,153.58,-17.385,1.328,.197,"x",1.328,32),w(n,"iron",r*7.316,144.083,-19.64,5.289,3.912,.942,.168);let[o,s]=Mm(r);F(n,"graphite",o,s,-15.625,.942,7.721,"z",.917,32),F(n,"carbon",o,s,-11.717,1.394,.382,"z",1.382,32);let a=$(n,[r*6.604,148.993,-21.298],[0,0,r*45]);F(a,"rubber",0,0,-.017,2.993,.561,"z",2.976,56),yt(a,"graphite",n1,[0,0,-1],[[2.859,.196],[2.827,.472],[2.81,.51],[2.75,.545],[2.683,.546]],56);let c=F(a,"graphite",0,0,.026,2.693,1.144,"z",2.7,56);it(c,[0,0,-.546],[0,180,0],4.801,.517,.409,{wall:"iron",floor:"rubber",radius:.181,stations:[[.98,.817,.118],[.959,.797,.949],[.95,.666,1]]});let l=7.4*r;w(n,"graphite",l,139.576,-14.733,5.539,2.356,6.075,.246);let u=w(n,"gun",l,141.128,-19.427,5.535,3.502,1.249,.162);it(u,[l-.97*r,141.61,-20.049],[0,180,0],.829,.829,.243,{radius:.409,wall:"iron",floor:"carbon"});let f=Ph(r),h=$(n,f);F(h,"graphite",0,4.958,0,2.421,5.267,"y",2.624,32);for(let[d,p,m]of[[2.99,2.574,.744],[3.95,2.655,.928],[6.11,2.626,.193]])F(h,"iron",0,d,0,p,m,"y",p,32);for(let d=-1;d<=1;d++){let p=$(h,[0,0,0],[0,53*d,0]);w(p,"gun",0,5.413,-2.354,.408,3.92,.821,.067)}F(h,"graphite",0,1.778,0,.582,2.582,"y",.711,32),Wt(h,"graphite",0,0,0,1.253,1.253,1.253,32)}for(let r of P)w(n,"iron",r*4.45,140.71,-16.02,1.087,6.641,4.927,.194);for(let r of P)for(let o of[0,1])w(n,"graphite",r*(o+.499),144.711,-19.676,.908,2.241,1.346,.139);F(n,"graphite",0,144.152,-18.332,.497,11.659,"x",.516,32);let i=$(n,[0,142.54,-17.684],[-32,0,0]);st(i,"graphite",Ei(0,-4.535,5.498,9.382),0,1.416,.102,P.map(r=>Ei(r*1.325,-4.724,1.487,7.334)));for(let r of P)w(i,"iron",r*1.344,-4.722,-.248,.59,7.753,1.546,.173);w(i,"iron",0,-8.844,.412,5.498,1.708,1.542,.26)}function S9(n,t){let e=$(n,Ph(t),[2.5,0,0]),i=[[1.069,-.909],[1.203,-.934],[1.849,-.934],[2.004,-.901],[2.083,-.799],[2.204,-.138]];for(let o of[0,.404,.805]){let s=2.235+o*.182;i.push([s,o],[s-.041,o+.044],[s-.027,o+.107],[s+.026,o+.132])}i.push([2.996,3.924],[3.019,4.112],[3.015,4.195],[2.985,4.237],[2.932,4.264],[2.731,4.264]),yt(e,"gun",n1,Rh,i,48),yt(e,"iron",n1,Rh,[[2.731,4.264],[2.698,4.238],[2.67,4.173],[2.644,3.891],[1.855,1.102],[1.819,1.006],[1.703,.861],[1.594,.818],[1.111,.813]],48);let r=Array.from({length:17},(o,s)=>{let a=.813-1.722*s/16;return[Math.sqrt(1.39**2-a*a),a]});yt(e,"carbon",n1,Rh,[[1.111,.813],...r,[1.069,-.909]],48)}function T9(n){let i=st(n,"gun",[[-12.11,141.09],[-12.05,155.78],[-11.61,156.18],[11.61,156.18],[12.05,155.78],[12.11,141.09],[3.03,141.09],[3,143.31],[-3,143.31],[-3.03,141.09]].map(([r,o])=>[r,o-148.954]),-21.14,1.42,.16,[on(20.64,7.548,.052)]);i.position.y=148.954,w(n,"gun",0,156.046,-16.489,23.99,.736,10.384,.126),it(i,[0,155.787,-21.85],[0,180,0],6.14,.448,.163,{profile:[[-2.847,-.216],[2.847,-.216],[3.098,.212],[-3.098,.212]],stations:[[.961,.714,.235],[.954,.632,1]],reach:.211,wall:"gun",floor:"graphite"});for(let r of P){N(n,"gun",[[-19.534,155.92],[-20.83,155.96],[-21.462,154.83],[-21.532,141.15],[-18.997,130.021],[-18.882,129.42],[-18.28,128.97],[-11.63,128.97],[-11.13,129.49],[-11.19,141.236],[-19.521,142.304]],r*11.53,1.13,.137);let s=N(n,"gun",[[-21.76,141.206],[-20.844,141.36],[-17.972,130.058],[-18.071,129.794],[-18.795,129.794],[-18.926,130.029]],r*7.621,8.731,.092);N(n,"gun",[[-12.04,143.27],[-21.58,143.31],[-21.508,140.94],[-18.73,129.504],[-18.368,128.97],[-11.89,128.97],[-11.54,129.48]],r*3.38,.94,.13),it(s,[r*7.5,132.059,-19.536],[-14.22,180,0],.684,2.432,.152,{wall:"iron",floor:"graphite",radius:.289,stations:[[.761,.924,.485],[.678,.892,1]]}),it(i,[r*10.31,142.84,-21.85],[0,180,0],1.139,1.139,.216,{radius:.569,wall:"graphite",floor:"iron",stations:[[.87,.87,.388],[.79,.79,1]]}),F(n,"iron",r*10.31,142.84,-21.654,.339,.106,"z",.357,24)}xt(n,"の","从背面看主盖右上铭牌",[-7.55,143.68,-21.85],[0,180,0],{depth:.43});for(let r of P)xt(n,"う",r>0?"左喷口外侧":"右喷口外侧",[r*12.11,132.32,-15.47],[0,r*90,-19*r]);N(n,"gun",[[-21.64,143.37],[-20.589,143.41],[-11.74,130.63],[-11.74,129.32],[-12.71,129.32]],0,6.31,.146),w(n,"iron",0,129.43,-12.23,1.33,.47,.92,.107),w(n,"gun",0,129.23,-12.29,.88,.24,.51,.056)}function A9(n,t){let e=Mm(t),i=M9(t),r={side:t>0?"左":"右"},o=ct(Ih(t,"Rack"),e,"z",t*18.48),s=ct(Ih(t,"Rack"),i,"z",-t*17.43),[a,c,l]=e,[u,f,h]=i,d=n(t>0?"I40":"I39",[t*11,5,2],{...r,motion:[o],joint:"下方圆孔套入 I37 轴销，上端卡住 I38 球头"});V(d,"iron",a,c,l,1.818,1.042,6.671,"z",36);for(let y of P){let b=[[6.637,143.932],[9.1,143.844],[11.858,151.086],[11.695,151.957],[11.032,152.652],[9.541,152.566],[9.359,151.955]].map(([S,M])=>[S*t,M]);st(d,"iron",b,l+y*1.636,.683,.076),F(d,"graphite",u,f,l+y*1.187,.884,.228,"z",.859,26),qe(d,"graphite",[7.32*t,144.435,l+y*1.934],[9.212*t,151.052,l+y*1.934],.532,.386,.063),qe(d,"graphite",[9.08*t,144.105,l+y*1.934],[11.254*t,150.493,l+y*1.934],.493,.365,.061)}qe(d,"iron",[8.9*t,145.235,l],[10.336*t,149.904,l],1.731,3.228,.114),w(d,"graphite",t*11.239,148.289,l,3.876,1.971,2.804,.189),d=n("I38",[t*6,12,4],{...r,motion:[s,o],joint:"圆头夹在剑座上端，短销插入 D3 的剑口"}),Wt(d,"graphite",u,f,h,1.03,1.03,1.03,24);let p=i1(t),m=$(d,p,[4,0,-15*t],"ZXY"),x=[p[0]-.336*t,p[1]-1.253,p[2]-.087];Zt(d,"graphite",i,x,.689,.786,28),Wt(d,"graphite",...x,1.245,1.238,1.245,30),F(m,"carbon",0,.299,0,.721,2.424,"y",.704,32),F(m,"carbon",0,1.574,0,.703,.131,"y",.609,32),d=n("G11",[t*17,2,-6],{...r,motion:[o],joint:"套上剑座。先取下 D3，再将空座转入背包侧面"});let g=[[12.436,142.473],[13.788,142.485],[14.109,142.706],[17.389,152.316],[17.3,152.635],[12.756,153.811],[12.386,153.641]].map(([y,b])=>[t*y,b]);for(let y of P)st(d,"gun",g,l+y*3.097,.643,.115);w(d,"gun",t*13.194,142.649,l,1.584,.44,5.806,.088);let _=$(d,[t*15.568,147.628,l],[0,0,-t*18.834]),v=w(_,"gun",0,0,0,.52,10.619,6.057,.123);it(v,[t*.26,-3.189,.012],[0,t*90,0],.504,2.159,.159,{wall:"iron",floor:"graphite",radius:.215,reach:.22}),xt(_,"か","剑座外侧",[t*.26,2.77,.128],[0,90*t,0],{depth:.193}),w(d,"gun",t*13.541,147.369,l,.486,3.959,5.793,.108)}function Dh(){let n=Gt("backpack");w9(n("I37",[0,0,8],{joint:"前方矩形插头穿过 B7，接入 H9 背孔"})),T9(n("G10",[0,-3,-14],{inside:!1,joint:"扣合 I37，露出两枚斜槽圆盘与中央挂孔"}));for(let t of P){A9(n,t);let e=ct(Ih(t,"Bell"),Ph(t),"x",8.1);S9(n("G9",[t*4,-15,-4],{side:t>0?"左":"右",motion:[e],inside:!0,joint:"喷口套在 I37 球头。演示从朝下到稍向后的俯仰分量"}),t)}}function wm(){let n=Gt("chest"),t=n("H9",[0,3,-10],{joint:"胸腔上层，双侧滑槽接 H30"});dm(t),st(t,"carbon",[[-4.948,144.507],[4.948,144.507],[4.948,149.739],[-4.948,149.739]],-11.226,2.817,.097,[[[-2.594,145.587],[2.594,145.587],[2.594,148.494],[-2.594,148.494]]]),w(t,"rubber",0,147.05,-10.028,4.936,2.75,.226,.049);for(let f of P)pm(n,f);t=n("H7",[0,1,9],{joint:"卡在 H9 前面，支承风道和舱门横轴"}),w(t,"carbon",0,149.522,8.319,28.35,3.164,3.781,.223);for(let f of P){N(t,"graphite",[[7.051,150.471],[7.051,146.865],[9.453,145.945],[9.453,138.71],[11.674,138.71],[12.397,143.984],[12.397,146.325],[10.029,148.822],[9.163,150.471]],f*5.169,1.241,.094),w(t,"carbon",f*10.936,147.439,8.553,6.332,1.263,3.469,.123),N(t,"iron",[[10.471,145.06],[13.191,145.06],[15.716,145.596],[16.891,145.596],[16.891,146.674],[12.083,146.674],[10.473,146.574]],f*5.932,.166,0,[kt(.837,.837,2,24).map(([h,d])=>[h+Qi[2],d+Qi[1]])]),V(t,"iron",f*5.932,Qi[1],Qi[2],.584,.403,.197,"x",28),w(t,"graphite",f*5.752,145.957,11.091,.382,1.238,1.226,.068);for(let h=0;h<4;h++)w(t,"alloy",f*(1.02+h*1.29),148.682,10.34,.635,1.057,.703,.093)}for(let f of P)bm(n,f);t=n("H10",[0,10,-3],{joint:"覆盖 H9 并锁住 PC3"});let e=154.583;Ct(t,"iron",[[-8.358,-6.217],[-7.473,-7.005],[-6.247,-7.005],[6.247,-7.005],[7.473,-7.005],[8.358,-6.217],[8.358,3.265],[7.072,4.588],[4.443,4.588],[3.589,5.227],[-3.589,5.227],[-4.443,4.588],[-7.072,4.588],[-8.358,3.265]],155.314,1.067,.078,[kt(7.152,7.152,2,48).map(([f,h])=>[f,h-.5])]),V(t,"steel",0,155.923,-.5,4.249,3.498,.255,"y",48);for(let f of P)F(t,"graphite",f*7.569,153.215,2.86,.691,3.29,"y",.715,24);t=n("PC3",[0,16,0],{joint:"下托 H14 的球头，窝口收窄，外缘嵌入 H10"});let r=Rt(17).map(f=>{let h=(54.33-144.33*f)*lt;return[f===1?0:Math.cos(h)*2.577,Math.sin(h)*2.577]});yt(t,"rubber",[0,e,-.5],[0,1,0],[[0,-3.133],[2.965,-3.133],[3.149,-3.117],[3.309,-2.928],[3.309,1.302],[3.08,1.442],[3.07,1.49],[3.07,1.926],[3.012,2.032],[2.89,2.095],[1.741,2.095],[1.608,2.095],...r],48);function o(f,h,d){let p=n(f,d,{joint:"红色腹甲从后向前套在核心块两侧"}),m=h.map(([x,g,_,v,y,b])=>[[-g+3,-_],[g-3,-_],[g,-_+3],[g,v-3],[g-3,v],[y,v],[y,v-b],[g-3.75,v-b],[g-b,v-3.65],[g-b,-_+3.65],[g-3.74,b-_],[-g+3.74,b-_],[-g+b,-_+3.65],[-g+b,v-3.65],[-g+3.75,v-b],[-y,v-b],[-y,v],[-g+3,v],[-g,v-3],[-g,-_+3]].map(([M,T])=>[M,x,T]));rn(p,"red",m,24);for(let x of P)w(p,"crimson",x*11.67,h[1][0]+2.341,-5.81,.97,3.29,2.25,.11);return p}t=o("A13",[[129.14,14.04,9.8,10.74,4.57,1.03],[129.6,14.51,10.15,11.12,4.57,1.18],[136.631,16.07,10.63,12.19,4.57,1.44],[136.886,15.97,10.49,12.07,4.57,1.44]],[0,-3,-12]),xt(t,"こ","左上腹救援标",[8.1,131.05,11.31],[7,0,0]),t=o("A20",[[120.54,14.04,10.14,10.82,4.73,1.2],[121.01,14.49,10.4,11.21,4.73,1.16],[122,14.57,10.43,11.22,4.73,1.2],[128.46,13.58,9.73,10.43,4.73,1.1],[129,13.62,9.8,10.54,4.73,1.1]],[0,-13,-13]),xt(t,"か","左下腹上缘",[7.44,126.77,10.61],[-7,0,0]),xt(t,"す","右下腹下缘",[-8.23,122.63,11.12],[-7,0,0]),xt(t,"ぬ","后腰右侧内标",[-6.37,122.42,-10.4],[5,180,0]),xt(t,"な","后腰右侧外标",[-9.31,122.42,-10.4],[5,180,0]),t=n("H8",[0,-12,-2],{joint:"套合 A20 下缘，导向核心块"}),Ct(t,"graphite",[[-12,-6.4],[-10.1,-8.41],[10.1,-8.41],[12,-6.4],[12,6.7],[9.72,8.82],[5.16,8.82],[5.16,7.44],[9.83,7.44],[11.516,6.3],[11.516,-6.16],[9.49,-7.22],[-9.49,-7.22],[-11.516,-6.16],[-11.516,6.3],[-9.83,7.44],[-5.16,7.44],[-5.16,8.82],[-9.72,8.82],[-12,6.7]],120.43,2.2,.055);for(let f of P)w(t,"iron",f*12.027,124.24,0,.728,7.41,7.47,.112);t=n("B8",[0,7,21],{joint:"两窗框抱合左右进气道，顶部衔接 B7"});let s=[],a=(f,h,d,p,m=0,x=0)=>{let g=m,v=[[d,h],[d+.926-g*.062,h-.03],[16.218+.126*g,h-p+.062],[17.808,h-p-.017],[18.036,h-p-.093],[18.173,h-p-.212],[18.224,h-p-.366]].map(([y,b],S)=>[y,f-x*Math.max(0,y-7.12)/10.46,b]);s.push([...v.slice().reverse().map(([y,b,S])=>[-y,b,S]),[0,f,h],...v])};a(137.391,15.461,6.245,.684,0,.38),a(137.526,15.617,6.172,.684,0,.384),a(137.675,15.69,6.152,.676,0,.387),a(138.519,15.768,6.152,.658,.47,.367),a(138.663,15.781,6.152,.66,0,.362),a(145.269,16.312,6.152,.629,0,.271),a(145.398,16.321,6.152,.63,.47,.261),a(146.87,16.441,6.152,.629,1,.209),a(147.003,16.445,6.083,.631,1,.204),a(147.119,16.413,5.947,.631,1,.197),a(147.236,16.334,5.762,.628,1,.187);for(let f of P){let h=N(t,"blue",[[.25,137.04],[12.22,137.04],[14.394,138.1],[15.077,146.88],[6.31,156.82],[.195,156.82],[.195,155.34],[3.7,155.34],[5.65,153.51],[5.65,147.32],[3.65,145.28],[.29,145.28]],f*18.534,1.322,.11);fn(h,[m=>m.x+8],m=>(m.z-=f*Math.max(0,-m.x-8)*.125,m));let d=[[-.723,-.73],[.628,-.276],[.602,.275],[-.677,.786]];it(h,[18.596*f,140.854,12.84],[0,f*83,0],1.35,1.52,.208,{profile:f>0?d:d.map(([m,x])=>[-m,x]).reverse(),wall:"blueEdge",floor:"navy",stations:[[.883,.89,.32],[.794,.822,1]]}),rn(t,"blue",[[137.01,18.53,14.28],[137.581,19.25,14.41],[137.772,19.25,14.6]].map(([m,x,g])=>[[6.226,m,10.17],[x-1,m,.29],[x,m,1.1],[x-1.227,m,g],[6.234,m,g+.645]].map(([_,v,y])=>[_*f,v,y])),26),w(t,"blue",f*14.605,156.24,3.648,9.063,1.39,7.09,.15)}let l=[[147.395,18.329,16.238,5.811,.163],[150.191,18.731,13.811,6.168,.075],[150.552,18.774,13.466,6.566,.025],[151.802,18.894,12.292,6.848,0],[154.411,19.076,9.821,9.042,0],[155.061,19.13,9.194,10.043,0],[155.86,19.19,8.43,10.071,0],[156.812,19.121,7.256,10.071,0],[156.934,19.094,7.034,10.071,0]].map(([f,h,d,p,m])=>{let g=[[p,d+.493*(6.07-p)/(h-7.11)],[p+.826,d+.493*(5.24-p)/(h-7.11)],[h-2.071,d-.496],[h-.492,d-.639],[h-.212,d-.708],[h-.067,d-.824],[h,d-.991]].map(([_,v])=>[_,f-m*Math.max(0,_-7.12)/10.46,v]);return g.slice().reverse().map(([_,v,y])=>[-_,v,y]).concat([[0,f,d+.07]],g)}),u=s.concat(l);pt(t,"blue",u,{flip:!0,hole:(f,h)=>(f<9||f>=13)&&(h===6||h===7)||(h===4||h===9)&&f>=3&&f<6,back:([f,h,d],p,m)=>{let x=Math.abs(m-7),_=x>=5?1.542:x===4?1.451:1.367;return p>9&&(_+=.114),p>=3&&p<=6&&(x===3&&(f+=Math.sign(f)*(p===4||p===5?.859:.788),_=1.044),x===2&&(f-=Math.sign(f)*(p===4||p===5?.365:.094)),(x===2||x===3)&&(h+=p===3||p===4?-.187:.277)),[f,h,d-_]},inner:"navy",flat:!0});for(let f of P)xt(t,"か",f>0?"左胸斜面上缘":"右胸斜面上缘",[14.52*f,154.34,9.52],[-43,f*2,0]),xt(t,f>0?"L":"K",f>0?"左胸进气口外侧":"右胸进气口外侧",[f*18.745,140.803,11.416],[0,83*f,0],{depth:.394});xt(t,"O","左进气口上方",[12.65,148.22,15.43],[-42,2,0]),t=n("B7",[0,5,-20],{joint:"从背部闭合，背包插头穿过中央方孔"}),st(t,"blue",[[-18.47,137.13],[18.47,137.13],[19.09,138.01],[19.09,155.65],[18.27,156.88],[-18.27,156.88],[-19.09,155.65],[-19.09,138.01]],-9.95,1.49,.16,[[[-5.33,144.13],[5.33,144.13],[5.33,150.22],[-5.33,150.22]]]);for(let f of P)N(t,"blue",[[-9.92,137.19],[-.141,137.13],[-.141,145.15],[-3.95,145.14],[-5.3,146.54],[-5.3,153.39],[-3.88,155.41],[-.145,155.41],[-.145,156.85],[-9.91,156.85]],f*18.44,1.61,.1),w(t,"blue",f*14.605,156.15,-4.499,9.063,1.55,8.822,.14),w(t,"blue",f*15.329,137.92,-4.485,7.486,1.55,8.795,.12);for(let f of P)xt(t,"は",f>0?"左肩轴后方":"右肩轴后方",[19.245*f,151.86,-7.32],[0,90*f,0]);w(t,"blue",0,156.02,-8.901,20.744,1.77,2.728,.17),ym(n),t=n("A5",[0,17,6],{joint:"围绕 H10 嵌入胸甲的上方凹位"}),vm(t)}function tr(n,t,e,i,r,o=0,s=!0){let a=st(n,t,e,i,r,o),c=a.geometry,{position:l,normal:u}=c.attributes,f=[],h=[];function d(x,g,_,v,y,b){let S=s?.0187:.014,M=s?.0161:.013,T=s?x-Math.sign(x)*3.067:x,A=Xe*g+(s?.46:0),E=(s?.074:.037)-S*T*T-M*A*A,C=t==="lens"||t==="eye"||t==="foilEdge",R=C?1:_/r+.5,D=b/(C?1:1+E/r);f.push(x,g,_+R*E),h.push(v+2*S*T*R*D,y+2*M*A*R*Xe*D,D)}let p=s?6:4,m=x=>[l.getX(x),l.getY(x),l.getZ(x),u.getX(x),u.getY(x),u.getZ(x)];for(let x=0;x<l.count;x+=3){let g=m(x),_=m(x+1),v=m(x+2),y=(b,S)=>d(...g.map((M,T)=>((p-b-S)*M+_[T]*b+v[T]*S)/p));for(let b=0;b<p;b++)for(let S=0;b+S<p;S++)y(b,S),y(b+1,S),y(b,S+1),b+S+1<p&&(y(b+1,S),y(b+1,S+1),y(b,S+1))}return a.geometry=new se,a.geometry.setAttribute("position",new qt(f,3)),a.geometry.setAttribute("normal",new qt(h,3)),c.dispose(),a}var E9=[[8.335,7.53],[8.335,9.443],[7.812,9.486],[4.923,9.772],[2.445,9.932],[-.449,9.926],[-1.923,9.614],[-4.678,8.356],[-5.562,7.548],[-7.746,6.516],[-7.79,4.427],[-6.394,4.394],[-5.928,5.922],[-4.553,6.933],[-2.844,7.674],[2.774,8.104],[5.553,7.81],[6.989,7.517]];function Sm(n){N(n,"glass",E9,0,2.08,.052);for(let t of P){let e=t===1,i=cp(e),r=$(n,[0,e?8.587:5.438,e?8.372:-7.848],[0,e?0:180,0]);tr(r,"clearEye",i,0,.257,.041,!1),cl(r,e?"イ":"ウ",e?"前端窄边朝上":"后端窄边朝上",[0,0,.152],oo(e)[1][0]*2,[0,0,0],()=>{tr(r,"lens",oo(e),.148,.027,.008,!1)})}for(let[t,e]of[[4.722,7.618],[1.111,7.727],[-2.348,7.548]])w(n,"glass",0,e,t,1.936,.677,1.218,.114)}function Tm(n){let t=ce([[8.982,10.031,9.955,7.151,2.091],[8.952,10.52,10.004,7.112,2.13],[8.857,10.838,10.096,7.089,2.153],[8.697,10.996,10.16,7.076,2.156],[8.421,11.062,10.183,7.082,2.157],[6.077,11.354,10.385,7.18,2.157],[3.586,11.682,10.72,7.461,2.147],[.704,11.866,10.981,7.662,2.144],[-1.19,11.967,11.107,7.562,2.139],[-1.763,11.926,11.01,7.485,2.132],[-2.149,11.723,10.768,7.371,2.131],[-3.651,10.732,9.739,6.832,2.117],[-5.628,9.12,8.19,5.755,2.091],[-6.342,8.531,7.881,4.634,2.095],[-7.741,7.465,6.831,3.591,2.112],[-8.071,7.212,6.645,3.448,2.12],[-8.24,7.033,6.595,3.427,2.122],[-8.293,6.708,6.582,3.464,2.085]],3,.33),e=t.map(([r,o,s,a,c])=>{let l=[[c,a],[c-.059,a+.149],[c-.236,o-.368],[c-.265,o-.204],[c-.326,o-.109],[c-.411,o-.039],[c-.491,o]];return l.map(([u,f])=>[-u,f,r]).concat([[0,o+.004,r]],l.reverse().map(([u,f])=>[u,f,r]))}),i=t.map(([r,o,s,a])=>{let c=[[1.335,a],[1.29,a+.116],[1.27,s-.167],[1.253,s-.109],[1.22,s-.052],[1.166,s-.014],[1.062,s]];return c.map(([l,u])=>[-l,u,r]).concat([[0,s,r]],c.reverse().map(([l,u])=>[l,u,r]))});pt(n,"white",e,{flip:!0,back:i}),w(n,"white",0,7.22,8.289,3.329,.381,1.332,.068),w(n,"white",0,3.849,-7.646,3.584,.791,1.263,.063)}function Am(n,t,e,i,r=4){let o=i.map(([d,p,m,x])=>{let g=j(d,p,m);return{distance:x/g.length(),normal:g.normalize(),loop:[]}}),s=[];for(let[d,p]of o.entries())for(let m=d+1;m<o.length;m++)for(let x=m+1;x<o.length;x++){let g=o[m],_=o[x],v=j().crossVectors(g.normal,_.normal),y=p.normal.dot(v);if(Math.abs(y)<1e-7)continue;let b=v.multiplyScalar(p.distance).addScaledVector(j().crossVectors(_.normal,p.normal),g.distance).addScaledVector(j().crossVectors(p.normal,g.normal),_.distance).divideScalar(y);if(o.some(M=>M.normal.dot(b)>M.distance+1e-6)||s.some(M=>b.distanceToSquared(M.p)<1e-9))continue;let S={p:b,arcs:[]};for(let M of o)Math.abs(M.normal.dot(b)-M.distance)<1e-6&&M.loop.push(S);s.push(S)}let a=[],c=[],l=new Map;function u(d,p,m){let x=j().crossVectors(j().subVectors(p.p,d.p),j().subVectors(m.p,d.p));for(let g of x.dot(d.n)>0?[d,p,m]:[d,m,p])a.push(g.p.x,g.p.y,g.p.z),c.push(g.n.x,g.n.y,g.n.z)}let f=(d,p)=>({p:d.p.clone().addScaledVector(p,e),n:p});for(let{normal:d,loop:p}of o){if(p.length<3)continue;let m=p.reduce((v,y)=>v.add(y.p),j()).divideScalar(p.length),x=j().subVectors(p[0].p,m).normalize(),g=j().crossVectors(d,x),_=v=>{let y=j().subVectors(v.p,m);return Math.atan2(y.dot(g),y.dot(x))};p.sort((v,y)=>_(v)-_(y));for(let v=2;v<p.length;v++)u(f(p[0],d),f(p[v-1],d),f(p[v],d));for(let v=0;v<p.length;v++){let y=p[v],b=p[(v+1)%p.length],S=[s.indexOf(y),s.indexOf(b)].sort().join("/");if(!l.has(S)){l.set(S,d);continue}let M=l.get(S),T=M;for(let A=1;A<=r;A++){let E=M.clone().lerp(d,A/r).normalize();u(f(y,T),f(b,T),f(y,E)),u(f(b,T),f(b,E),f(y,E)),y.arcs.push([T,E]),b.arcs.push([T,E]),T=E}l.delete(S)}}if(l.size||s.length<4)throw Error("Unclosed facet");for(let d of s){let p=d.arcs.reduce((m,[x,g])=>m.add(x).add(g),j()).normalize();for(let[m,x]of d.arcs){let g=m.clone().add(p).normalize(),_=x.clone().add(p).normalize();u(f(d,m),f(d,x),f(d,g)),u(f(d,g),f(d,_),f(d,x)),u(f(d,g),f(d,_),f(d,p))}}let h=new se;return h.setAttribute("position",new qt(a,3)),h.setAttribute("normal",new qt(c,3)),He(n,t,h)}var Lh=2.205,Em=8.236,C9=7.166,Cm=.506,kh=Math.acos(Lh/Em);function r1(n,t){let e=Em*Math.cos(t),i=n*Math.acos(Math.min(1,Lh/e)),r=Cm+(i>0?9.708:8.031)*Math.cos(t)*Math.sin(i);return[e*Math.cos(i),2.216-.19*r+C9*Math.sin(t),r]}function Rm(n){let t=0;for(let e=0;e<8;e++){let[i,r,o]=r1(n,t),s=o>7.049?.765+.726*(o-7.049):2.104-.19*o;t+=(s-r)/7.79}return[n,t]}var Im=Math.asin((7.049-Cm)/9.708)/kh,R9=Rt(41).slice(0,-1).map(n=>Rm(vt(-1,Im,n))),Pm=Rt(21).map(n=>Rm(vt(Im,1,n))),I9=R9.concat(Pm),Fh=Pm.map(([n,t])=>r1(n,t)).reverse(),Dm=Rt(28).map(n=>I9.map(([t,e])=>{let i=vt(e,kh,1-(1-n)**1.58);if(n!==1)return r1(t,i);let r=r1(t,vt(e,kh,1-(.62/28)**1.58));return[Lh,r[1],r[2]]}));var Nh=2.257,Bh=-2.79,P9=n=>{let t=Li.findIndex(([s])=>s>=n);if(t<1)return n===0?Li[0][1]:Li.at(-1)[1];let[e,i]=Li[t-1],[r,o]=Li[t];return vt(i,o,(n-e)/(r-e))},Uh=n=>10.972-Math.tan(nu*lt)*Math.abs(n);function km(n){let e=Lm().at(-1).map(([u,f,h])=>[u,f+.064,h-.062]),i=e.map(([u])=>[u,P9(Math.abs(u))-.072,Uh(u)-.022]),r=(i.length-1)/2,o=[0,r-4,r-1,r,r+1,r+4,i.length-1];for(let u=1;u<o.length;u++){let f=[e,e.map((h,d)=>Te(h,i[d],.14)),i].map(h=>h.slice(o[u-1],o[u]+1));pt(n,"red",f,{flip:!0,back:([h,d,p])=>[h*.985,d,p-.536]})}let a=[[-5.829,.02],[-5.72,.139],[-5.494,.139],[-5.417,.014],...[-5.077,-4.627,-4.164,-3.702].flatMap(u=>[[u-.152,0],[u-.082,.072],[u+.059,.074],[u+.135,0]]),[-3.374,0],[-3.293,.094],[-3.146,.096],[-3.07,.055]].map(([u,f])=>{let h=Y((u+5.773)/.938),d=Y((u+3.718)/.588),p=[[0,f],[1.116,f],[1.202,f+.007],[1.243,.067+.339*f],[1.286,.122+.18*f],[1.515,.109],[1.589,.055],[1.618,-.063]].map(([m,x])=>{let g=m*(.891+.109*h),_=d*(.43-.269*g),v=10.237+(u+2.753)*.187-.142*g;return[g,u+_,v+x+.103*_]});return p.slice(1).reverse().map(([m,x,g])=>[-m,x,g]).concat(p)}),c=a.at(-1).map(([u])=>{let f=Math.abs(u),[h,d,p]=f<=1.146?Te(e[r],e[r+1],f/1.146):Te(e[r+1],e[r+2],(f-1.146)/(e[r+2][0]-1.146));return[u,d+.083,p-.409]});a.push(a.at(-1).map((u,f)=>{let[h,d,p]=Te(u,c[f],.673);return[h,d,p-.139]}),c),pt(n,"red",a,{flip:!0,back:([u,f,h],d)=>{let p=Y((d-(a.length-4))/3);return[u*.975,f,h-vt(.201,.333,p)]}});for(let u of P){yt(n,"red",[u*Nh,Bh,0],[0,0,1],[[0,3.956],[.676,3.956],[.787,4.058],[.839,4.133],[.853,6.34],[.969,6.452],[0,6.452]],28);let f=$(n,[u*1.563,0,0]);N(f,"red",[[6.116,-2.516],[6.116,-4.2],[6.67,-5.52],[8.301,-5.986],[9.561,-3.43],[9.27,-2.781],[9.052,-2.382]],0,1.889,.054),N(n,"red",[[6.132,-2.567],[6.132,-4.325],[6.488,-4.734],[6.695,-3.378],[7.736,-2.685],[7.883,-2.454]],u*2.851,1.321,.04);for(let[h,d]of[[-3.876,7.522],[-5.267,7.059]]){let p=Rt(5).map(m=>{let x=u*vt(1.457,3.445,m),g=vt(h<-5?9.316:9.625,d,m),_=h-.158*Math.sin(m*3.14)+.066*m;return[[x,_-.273,g],[x,_-.223,g+.036],[x,_+.213,g+.046],[x,_+.273,g]]});pt(n,"red",p,{flip:u<0,back:([m,x,g])=>[m,x,g-.487]})}w(n,"red",u*1.01,-3.614,9.537,.342,.525,.376,.039),w(n,"red",u*.913,-4.689,8.599,.72,2.669,.726,.099)}w(n,"red",0,-5.365,8.565,2.878,1.067,1.585,.129);for(let u of P)N(n,"red",[[7.869,-9.855],[7.853,-6.19],[7.119,-5.397],[7.583,-4.631],[8.755,-4.581],[9.345,-6.706],[9.432,-9.934]],u*.545,.621,.057);Qt(n,"red",[[-10.729,1.604,1.358,8.72,0,3.8],[-10.664,2.062,1.683,8.799,0,3.86],[-10.495,2.427,2.089,8.891,0,4.04],[-10.231,2.594,2.492,9.06,0,4.19],[-9.715,2.727,2.934,9.238,0,4.33],[-9.136,2.784,3.184,9.337,0,4.52],[-8.912,2.753,3.284,9.371,0,4.69],[-8.753,2.706,3.309,9.376,0,4.73],[-8.596,2.658,3.319,9.358,0,4.8],[-8.483,2.603,3.289,9.326,0,4.81],[-7.12,1.963,2.803,9.001,0,4.64],[-6.853,1.825,2.716,8.901,0,4.32],[-6.762,1.718,2.671,8.845,0,4.26],[-6.67,1.593,2.519,8.746,0,4.14],[-6.621,1.413,2.469,8.731,0,4.07],[-6.578,1.063,2.325,8.608,0,3.91],[-6.512,.915,2.089,8.409,0,3.77]],{n:40})}function Lm(){return[[-9.184,1.502,8.804,1.858,8.554,1.982,8.293,-9.163],[-9.031,1.466,9.018,1.989,8.757,2.264,8.167,-8.99],[-8.146,1.342,9.49,2.317,9.122,3.236,7.898,-8.133],[-7.189,1.095,9.997,2.541,9.557,3.782,7.85,-7.252],[-6.878,1.052,10.147,2.581,9.66,3.86,7.863,-6.892],[-6.67,.985,10.266,2.63,9.733,3.88,7.885,-6.655],[-6.516,.77,10.415,2.648,9.799,3.907,7.9,-6.508],[-6.042,1.105,10.65,2.768,10.022,3.978,7.946,-6.077],[-5.081,1.127,10.94,2.862,10.293,4.034,7.98,-5.218],[-4.663,1.129,11.055,2.891,10.37,4.059,7.988,-4.599],[-3.913,1.132,11.142,2.917,10.44,4.076,8.017,-3.831],[-3.489,1.135,11.174,2.934,10.464,4.081,8.044,-3.415],[-2.738,1.146,11.161,2.955,10.397,4.09,8.06,-2.761],[-2.534,1.146,11.139,2.957,10.346,4.092,8.056,-2.442]].map(([t,e,i,r,o,s,a,c],l)=>{let u=l<=4?.02:l<8?.063:l<12?.364:.323,f=[.035,-.007,-.216,-.298,-.314,-.328,-.343,-.388,-.476,-.483,-.491,-.51,-.614,-.663][l],h=[0,t,i],d=[e,t-u,i-e*.241],p=[r,t+f,o],m=[s,c,a],x=l===0||l===13?.018:l===1?.031:.05,g=l===0||l===13?0:l===1?.011:l===2?.041:.058,_=[d,Te(d,p,.47),Te(d,p,.77)];for(let[v,y]of[[-1.4,0],[-1,0],[-.56,1],[.51,1],[1,0],[1.35,0]])_.push([r+x*v-g*.48*y,t+f,o-.522*x*v-g*y]);for(let v of[.17,.34,.53,.71,.848,.942,1]){let y=Te(p,m,v);y[0]=vt(r,s,v*(1.78-.78*v)),y[2]+=(s-r)*.19*Math.sin(v*Math.PI),_.push(y)}return[..._.slice().reverse().map(([v,y,b])=>[-v,y,b]),h,..._]})}function Fm(n){let t=Lm(),e=(t[0].length-1)/2;pt(n,"white",t,{flip:!0,back:([i,r,o])=>[i*.976,r,o-.646+.312*Y((-r-7)/1.03)*Y((Math.abs(i)-1.55)/.994)],hole:(i,r)=>(r===e-1||r===e)&&(i<6||i===8||i===10),wall:"ceramic"})}function Um(n){N(n,"glass",[[8.724,-4.105],[8.68,-.011],[9.212,.33],[10.487,.362],[10.216,-.189],[9.512,-.63],[9.442,-4.102]],0,.923,.067),w(n,"glass",0,-3.926,9.177,.967,.664,.841,.063);let t=ws.map(([r,o])=>[r,o,Uh(r)]),e=t.map(([r,,o])=>[r,Ms(r),o]),i=[t,e];pt(n,"clearEye",i,{flip:!0,back:([r,o,s])=>[r*.972,o,s-.843+.082*Math.abs(r)/4.688],flat:!0}),cl(n,"ア","双眼与中央折线",[0,-.436,10.976],bs,[0,0,0],()=>{pt(n,"black",i.map(r=>r.map(([o,s,a])=>[o,s,a+.023])),{flip:!0,flat:!0});for(let r of P){let o=$(n,[0,0,Uh(0)],[0,r*nu,0]),s=ro(r),a=s(Ss);Js(()=>tr(o,"glass",a,.071,.139,.016),0),tr(o,"black",a,.089,.144,.032),tr(o,"eye",a,.178,.027,.007),tr(o,"foilEdge",s(tc),.197,.01)}})}function Nm(n){let e=[[0,3.254,10.001],[.92,3.148,9.908],[1.468,2.964,9.754],[1.816,2.752,9.613],...Fh].map(([s,a,c])=>{let l=s/Fh.at(-1)[0],u=[s,a-.018,c+.064];return[[s,-.158+.575*l*l+.139*l**4,12.768-3.801*l*l-1.618*l**6],u]}),i=[0,.026,.078,.251,.514,.736,.917,.978,1],r=i.map((s,a)=>{let c=e.map(([l,u])=>{let f=Te(l,u,s),h=Y((u[1]-l[1])*.901);return f[2]+=(.198*Math.sin(Math.PI*s)-(a===0?.041:a===8?.014:0))*h,f});return[...c.slice(1).reverse().map(([l,u,f])=>[-l,u,f]),...c]});pt(n,"snow",r,{flip:!0,back:([s,a,c],l)=>{let u=Y((Math.abs(s)-3.12)/2.15);return[s,a-vt(.049,.157,Y(i[l]/.514))*(1-.716*u)+.031*u,c-(.453-.37*u)]}});let o=N(n,"white",[[7.342,2.5],[9.881,2.49],[9.881,5.677],[9.73,6.782],[8.529,6.895],[7.476,6.867],[7.201,5.63]],0,2.646,.103);for(let s of P)N(n,"white",[[7.951,1.937],[9.516,2.312],[9.792,3.208],[9.792,4.643],[9.416,6.92],[8.379,6.905],[7.209,6.949],[5.75,7.069],[5.751,5.22],[6.867,3.784]],s*1.724,.777,.064);it(o,[0,4.494,9.984],[0,0,0],1.267,1.871,1.744,{radius:.113,reach:.2,wall:"ceramic",floor:"off",stations:[[.923,.959,.037],[.912,.952,.945],[.842,.902,1]]})}function Bm(n){for(let t of P){let e=[[.874,5.26,10.145],[.913,5.417,10.358],[1.134,4.725,10.418],[1.336,3.57,10.519],[1.359,3.402,10.116]],i=[[13.237,13.577,4.446],[13.281,13.601,4.672],[13.433,13.501,4.732],[13.619,13.304,4.747],[13.581,13.124,4.363]],o=[[0,0],[.048,.239],[.083,.329],[.171,.307],[.847,.096],[.992,.003],[1,0]].map(([s,a])=>{let c=e.map((u,f)=>Te(u,i[f],s));c=c.map(([u,f,h],d)=>[u,f,h+a*(d<1||d===4?.786:1.13)]),s===1&&(c=c.map(u=>Te(u,[13.466,13.379,4.577],.442)));let l=c.map(([u,f,h])=>[u*t,f,h]);return t>0?l:l.reverse()});rn(n,"snow",o,21)}st(n,"white",[[-1.123,3.595],[-.967,3.49],[.967,3.49],[1.123,3.595],[1.17,5.382],[1.012,5.596],[-1.012,5.596],[-1.17,5.382]],10.273,.294,.043,[[[-.623,3.62],[.623,3.62],[.623,5.37],[-.623,5.37]]])}function Om(n){Am(n,"red",.102,[[0,1,0,7.194],[0,.616,1,15.236],[0,-.858,-1,-13.119],[0,-.094,-1,-11.153],...P.flatMap(t=>[[.665*t,-.387,1,12.253],[t,.271,0,3.021],[.814*t,-1,0,-1.12]])]),w(n,"red",0,4.494,9.674,.994,1.454,2.711,.128)}var Hh=[[-8.03,-6.555,7.865,1.32],[-5.938,-4.444,7.88,1.422],[-3.725,-2.719,8.019,1.354],[-1.977,-.799,8.149,1.397],[-.249,.831,8.082,1.344]],Xo=-8.748,o1=1.416,$o=.074,D9=(n,t=0)=>2+n*6+t,er=[Xo,Xo+.103,...Hh.flatMap(([n,t])=>[n-$o,n+.044,vt(n,t,.353),vt(n,t,.647),t-.044,t+$o]),o1-.105,o1],k9=[[Xo,8.903,4.844,6.478,5.934],[-7.318,9.295,5.082,6.532,6.048],[-5.224,9.605,5.254,6.608,6.232],[-4.311,9.679,5.386,6.58,6.353],[-3.96,9.697,5.36,6.583,6.311],[-3.72,9.715,4.881,6.668,5.706],[-2.759,9.667,4.345,6.845,5.151],[-2.049,9.624,3.791,6.89,4.572],[-.921,9.511,3.808,6.892,4.68],[.329,9.298,3.708,6.864,4.57],[o1,9.061,3.905,6.743,4.489]],Oh=ce(k9,6,.369);function qo(n){let t=Math.max(1,Oh.findIndex(([c])=>c>=n-1e-7)),e=Oh[t-1],i=Oh[t],[,r,o,s,a]=Te(e,i,Y((n-e[0])/(i[0]-e[0])));return{x:r,z:o,innerX:s,innerZ:a}}var L9=(n,t,e)=>{let{x:i,z:r,innerX:o,innerZ:s}=qo(n),a=n===Xo||n===o1;return[e*(vt(o,i,t)-(a?.055:0)*t),n,vt(s,r,t)+.211*t*(1-t)+(a?.023*t-.035:0)]};function zh(n,t,e){let i=qo(n);return L9(n,(t-i.innerX)/(i.x-i.innerX),e)}function zm(n,t){let e=([s,a,c])=>[s,a,c-.43];for(let[s,[a,c,l,u]]of Hh.entries()){let f=zh((a+c)*.5,l,t)[2]-1.03,h=vt(a,c,s===0?.56:.478),d=(g,_,v=0,y=0)=>{let b=vt(l-u*.665+y,Math.min(qo(g).x-.549,l+u*(s===2?.527:.548)),_),S=zh(g,b,t);return[b*t,g,vt(S[2]-1.042,f,.36)+v]},p=(g,_)=>{let v=g.map(([y,b,S])=>[0,.07,.56,1].map(M=>d(y,M,b+(M>0?0:-.078),S)));pt(n,_,v,{flip:t>0,back:e})};p([[a-.17,-.171],[a,0],[h,0],[c,0],[c+.128,-.117]],"rubber");let m=s<2?.128:.068,x=s===2?.056:.082;for(let[g,_]of[[a-.051,h-x],[h+x,c+.023]])p([[g,.022,m+.032],[g+.035,.154,m],[g+.089,.194,m],[_-.092,.195,m],[_-.032,.169,m],[_,.021,m+.021]],"steel")}let r=ce([[-8.201,7.679,3.74],[-8.072,7.879,3.831],[-7.812,8.023,3.992],[-7.368,8.125,4.163],[-6.352,8.274,4.298],[-5.795,8.336,4.343],[-4.432,8.394,4.556],[-4.057,8.421,4.502],[-3.802,8.416,4.043],[-3.092,8.39,3.658],[-2.605,8.417,3.048],[-2.172,8.405,2.831],[-1.95,8.381,2.765],[-1.121,8.342,2.742],[.197,8.209,2.718],[.977,8.049,2.673],[1.063,7.881,2.576],[1.135,7.634,2.414]],2,.341).map(([s,a,c])=>{let u=Y((s+.033)/2.09),f=Y((-s-6.877)/1.199),h=vt(.122,1.465,f**2);return[[6.291,c+.277],[a-.48,c+.199],[a-.143,c+.131],[a-.035,c+.031],[a,c-.139],[a-.212,vt(h,c,.457)],[a-.457,h+.153],[a-.523,h+.073],[a-.741,h+.029],[6.291+.234,h],[6.291,h+.058]].map(([d,p])=>[t*(d-.074*u),s,p])});pt(n,"graphite",r,{flip:t>0,back:([s,a,c],l,u)=>{let f=r[l][0],h=r[l].at(-1);return[t*6.047,a,vt(f[2]-.547,h[2]+.164,u/10)]}});let o=er.slice(0,-2).map(s=>{let{innerX:a,innerZ:c}=qo(s);return[[t*6.109,s,.903],[t*6.569,s,1.133],[t*(a+.73),s,c-1.54],[t*(a+.427),s,c-1.22],[t*(a+.122),s,c-1.364]]});pt(n,"graphite",o,{flip:t<0,back:([s,a,c])=>[s-.196*t,a,c-.267]})}function F9(n,t){let i=ce([[.026,-8.478,.026,-7.754,3.251,.026,-7.628,-9.781],[.255,-8.477,.255,-7.761,3.247,.255,-7.627,-9.783],[1.23,-8.418,1.208,-7.713,3.245,1.201,-7.564,-9.798],[2.242,-8.29,2.147,-7.611,3.241,2.131,-7.452,-9.811],[2.306,-8.277,2.217,-7.603,3.414,2.191,-7.445,-9.815],[2.498,-8.234,2.3,-7.425,5.211,2.393,-7.414,-9.817],[2.731,-8.175,2.424,-7.361,5.468,2.559,-7.386,-9.832],[4.563,-7.604,4.259,-6.782,5.282,4.362,-6.938,-9.915],[6.708,-6.51,6.119,-5.776,4.781,6.19,-6.084,-10.214],[7.824,-5.434,7.143,-4.575,4.406,6.805,-5.332,-10.319],[8.882,-3.888,8.154,-3.145,3.914,7.705,-3.781,-10.041],[9.524,-2.172,8.761,-1.612,3.308,8.544,-2.151,-9.658],[9.782,-.302,9.113,.259,2.692,9.047,-.25,-9.323],[9.717,1.499,9.241,1.831,2.182,9.216,1.4,-9.283],[9.666,2.846,9.177,3.023,1.751,9.212,2.753,-9.116],[9.64,4.604,9.103,3.562,1.431,9.119,3.901,-8.626]],3,.481),r=x=>Math.atan2(i[x][0],-i[x][1]),o=er.map((x,g)=>{let _=qo(x),v=g===0||g===er.length-1,y=Y((x+3.23)/(3.23+er.at(-1))),b=Y((-3.23-x)/(-Xo-3.23));return i.map(([S,M,T,A,E,C,R,D],k)=>{let U=S+(T-S)*y**1.91+(C-S)*b**1.86,G=M+(A-M)*y**1.87+(R-M)*b**1.97,Z=Math.max(E,5.599-.0152*S*S-.45*Y((S-3.7)/1.39)),ht=Y((30-k)/9),tt=ht*ht*(3-2*ht),at=x+(vt(E,Z,tt)-er.at(-1))*y**1.23+(D-Xo)*b**1.36;at+=(E-Z)*tt*Y((x+.51)/1.952);let et=Y((at+3.17)/8.746),nt=Y((-3.17-at)/7.155),Q=Y((1.48-M)/1.5),St=Q*Q*(3-2*Q),bt=2.134,Ft=((S/9.791)**bt+(Math.abs(M)/8.474)**bt)**(-1/bt),Ht=9.791-(.614+.663*(S/9.791)**2)*et**2-.754*nt**2,Pt=8.474-.969*et**2-.948*nt**2;U=vt(U,S*Ht*Ft/9.791,St),G=vt(G,M*Pt*Ft/8.474,St);let Vt=Y((k-34)/(i.length-1-34));U=vt(U,_.x,Vt**2);let ne=i.at(-1),zt=ne[1]+(ne[3]-ne[1])*y**1.87+(ne[6]-ne[1])*b**1.97;G+=(_.z-zt)*Vt*Vt*(3-2*Vt),at=vt(at,x,Vt**4.32);let rt=r(k);v&&(U-=.063*Math.sin(rt),G+=.063*Math.cos(rt));let O=k===0?.013:k===1?.01:0;return[t*(U+O),at,G+O*1.06]})}),s=([x,g,_],v,y)=>{let b=r(y),S=Y((y-29)/(i.length-1-29)),M=Y((25-y)/7)*Y((g+.29)/2.41),T=vt(.741-.356*S,.108,M);return[t*Math.max(.024,Math.abs(x)-T*Math.sin(b)),g+(v===0?.054:v===o.length-1?-.054:0),_+.74*Math.cos(b)]},a=pt(n,"white",o,{flip:t<0,back:s}),c=[t*7.819,-2.008,-5.343],l=[0,t*130.8,0];it(a,c,l,2.944,.263,.245,{wall:"off",floor:"off",radius:.082,reach:.755,stations:[[.975,.782,.34],[.94,.534,1]]}),xt(n,"え",t>0?"左后盔缝上方":"右后盔缝上方",[t*7.832,-1.25,-5.312],[1,130.8*t,0],{base:["white"],depth:.24});let u=er.map((x,g)=>{let{innerX:_,x:v}=qo(x),y=Y(Math.floor((g-2)/6),0,4),[b,S,M,T]=Hh[y],A=y<2?-.041:y===2?.081:y===3?.017:-.065,E=Y((x-b)/(S-b))-.5,C=M+A*E,R=C-T/2-$o-.04*E,D=C+T/2+$o+.123+.04*E;return[_,vt(_,R,.45),R,R+.124,vt(R,D,.5),D-.124,D,vt(D,v,.6),v].map(k=>zh(x,k,t))});for(let[x,g]of u.entries())g[8]=o[x].at(-1);let f=u.map((x,g)=>x.map(([_,v,y],b)=>b===8?s([_,v,y],g,i.length-1):[_-t*.123,v,y-.611]));for(let[x,g]of f.entries()){if(x<2||x>=32)for(let _=1;_<=6;_++)g[_]=Te(g[0],g[8],[0,.119,.259,.332,.556,.798,.901][_]);g[7]=Te(g[6],g[8],.58)}let h=(x,g)=>x>=2&&x<32&&(x-2)%6<5&&g>=2&&g<6;pt(n,"white",u,{flip:t>0,hole:h}),pt(n,"white",f,{flip:t<0,hole:h});for(let x=0;x<5;x++){let g=[[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[5,3],[5,4],[5,5],[5,6],[4,6],[3,6],[2,6],[1,6],[0,6],[0,5],[0,4],[0,3],[0,2]],_=(b,S,M)=>g.map(([T,A])=>{let E=D9(x,T),[C,R,D]=Te(u[E][A],f[E][A],b),k=T===0?1:T===5?-1:0,U=A===2?1:A===6?-1:0,G=S+Math.abs(U*k)*M;return[C+t*U*G,R+k*G,D]}),v=[_(0,0,0),_(.032,.039,.008),_(.108,$o,.018)],y=[v[2],_(.84,$o,.021),_(.948,.056,.018),_(1,0,0)];pt(n,"white",v,{flip:t<0}),pt(n,"ceramic",y,{flip:t<0})}let d=er.map((x,g)=>{let _=Y((x+3.178)/2.071),v=Y((x-.416)/1),y=Y((-x-6.763)/1.985),b=4.176+1.011*_-.068*v,S=8.953-1.735*_+.029*v-.086*Math.max(0,-x-3.06),M=6.019-.217*y+.073*_,T=S-.551+.337*_,[A,E,C]=u[g][0],R=Math.abs(A),D=x-.93*y-.77*v,k=.949*y+.677*v,U=g===0||g===er.length-1?.071:0;return[[b,D,S-.059],[b+.061,D,S+.003],[b+.141,D-.042*y,S-.012],[M-.138,x-k+.057*y,T+.037],[M-.056,x-k+.023*y,T+.013],[M,x-k,T-.035],[M+.026,x-k,T-.103],[R-.276,E-1.366*y-.36*v,C+.429],[R-.167,E-1.262*y-.125*v,C+.157],[R-.06,E-.716*y-.047*v,C+.058],[R,E,C]].map(([Z,ht,tt],at)=>[t*Z,ht,tt-U*Y((9-at)/5)])}),p=d.map((x,g)=>{let[_,v,y]=x.at(-1),[b,S,M]=x[0],T=Math.abs(b),A=Y((-v-6.53)/2.2),E=Y((v+3.183)/2.083);return x.map(([C,R,D],k)=>{if(k===10)return f[g][0];let U=k/10,G=Y((k-2)/8),Z=Math.abs(_)-.123-T;return[t*(T+Z*U),vt(S,v,G)-.713*A*Math.sin(U*Math.PI)+.063*A,vt(M-.953+.187*E,y-.611,G)-.748*Math.sin(G*Math.PI)]})});pt(n,"white",d,{flip:t>0,back:p});let m=(x,g)=>{let _=o.at(x).slice(-7).reverse(),v=u.at(x),y=_.map(([S,M,T],A)=>{let E=A/(_.length-1),C=g?[t*6.856,1.708,2.728]:[t*6.407,-9.476,2.963],R=g?Te(v[0],C,E):[v[0],[t*6.439,-9.368,5.806],[t*6.321,-10.018,5.512],[t*6.197,-10.304,4.942],[t*6.219,-10.23,4.249],[t*6.31,-9.798,3.538],C][A];return v.map((D,k)=>{let U=k/(v.length-1),G=Te(R,[S,M,T],U),Z=Te(v[0],v.at(-1),U);return G.map((ht,tt)=>ht+(D[tt]-Z[tt])*(1-E))})}),b=y.map((S,M)=>S.map((T,A)=>{if(!M)return f.at(x)[A];let E=A/(S.length-1),C=M/(y.length-1),R=f.at(x),D=R[A],k=Te(R[0],R.at(-1),E),U=s(_[M],g?o.length-1:0,i.length-1-M),[G,Z,ht]=y[M][0];return Te([G-t*.123,Z+(g?-.192:.254)*C,ht-.611+.377*C],U,E).map((at,et)=>at+(D[et]-k[et])*(1-C))}));if(pt(n,"white",y,{flip:g?t>0:t<0,back:b}),!g){let S=d[0].slice(-4).reverse(),M=p[0].slice(-4).reverse(),T=y.slice(1,4).map(k=>k[0]),A=b.slice(1,4).map(k=>k[0]),E=S.concat(T,M,A),C=[[0,1,4],[1,2,5,4],[2,3,6,5]],R=[[3,10,13,6]],D=C.concat(C.map(k=>k.map(U=>U+7).reverse()),R);Do(n,"white",E,t>0?D:D.map(k=>k.reverse()),47)}};m(0,!1),m(-1,!0)}function U9(n,t){let e=Dm.map(a=>a.map(([c,l,u])=>[t*c,l,u])),i=pt(n,"white",e,{flip:t<0,back:([a,c,l],u)=>{let f=Y(u/6);return[t*Math.max(2.201,Math.abs(a)*.927),c-.056-.458*f,l*.941]}}),r=[t*5.123,4.301,6.741],o=[-2,12*t,0,"YXZ"],s={wall:"white",through:!0,softWall:!0,reach:3.79,profile:kt(3.631,2.184,2,44)};it(i,r,o,3.631,2.184,1.227,{...s,stations:[[.881,.973,.051],[.748,.932,.19],[.67,.9,.414],[.596,.868,.693],[.579,.861,1]]}),it(i.lining,r,o,3.631,2.184,1.227,{...s,stations:[[.579,.861,1]]})}function Hm(n,t){F9(n,t),U9(n,t)}function Vm(n){let t=$(n,[0,4.166,0],[90,0,0]),e=ce([[1.955,-2.839],[2.561,-2.731],[3.808,-2.263],[4.679,-1.466],[5.037,-.647],[5.104,.127],[5.113,.793]],3,.479),i=ce([[3.121,1.826],[3.07,1.026],[2.718,.162],[2.069,-.501],[1.164,-.902],[.578,-.994],[0,-1.017]],3,.493),r=[[0,-2.514],[1.716,-2.514],[1.763,-2.804],...e,[5.251,.848],[5.253,4.241],[3.264,4.228],[3.113,4.111],...i],o=r.concat(r.slice(1,-1).reverse().map(([s,a])=>[-s,a]));st(t,"white",o,0,1.174,.052);for(let s of[-1,1])yt(n,"white",[s*5.003,4.271,0],[0,0,1],[[0,2.58],[.709,2.58],[.748,2.653],[.773,6.289],[.771,6.408],[.751,6.509],[.707,6.575],[.654,6.625],[.594,6.655],[.505,6.661],[0,6.661]],36)}var _a=.804,ba=-4.511,s1=-13.417,Yo=[0,-5.986,5.131],N9=[0,_a+Xe*Yo[1],Yo[2]],B9=-45.5,$h=29,Vh=[[0,14.45,6.65],[2,12.82,6.65],[5,10.56,6.65],[8,8.83,6.65],[12,6.93,6.65],[16,5.42,6.65],[18,4.94,6.65],[19,4.68,6.5],[20,4.52,6.08],[21,4.36,4.65],[22,4.22,3.25],[23,4.11,2.51],[24,3.93,1.89],[25,3.79,1.63],[29,3.31,1.59]];function O9({head:n=0,headPitch:t=50}={}){let e=$h*Y(Math.abs(n)/100),i=1-Y(t/100)*2,r=i>0?2:1,o=Vh.findIndex((c,l)=>l&&e<=c[0]),s=Vh[o-1],a=Vh[o];return i*(s[r]+(a[r]-s[r])*(e-s[0])/(a[0]-s[0]))}var Gh=.861,Xh=n=>(t,e)=>{let i=O9(e);return n==="fork"?e.releaseFork?B9:-.59*Gh*i:(n==="lower"?1-Gh:Gh)*i};function Wh(n,t){return{...ct("headPitch",t,"x",0),solver:["neck",n],track:Xh(n)}}function Ma(n="helmet"){let t={...ct("head",[0,s1,0],"y",$h*2,[0,0,0],-100,100),base:-$h},e=[Wh("lower",[0,s1,0]),t];return n!=="post"&&e.unshift(Wh("upper",[0,ba,0])),n==="fork"&&e.unshift(Wh("fork",N9)),e}var Rk=168+ba,qh=2.166,Yh=2.48;function Gm(n){let t=Ma("post"),e=n("H14",[0,-12,0],{motion:t,joint:"上球接 H15 / H16，下球接 PC3。横台两端滑入 G6 内侧的窄槽"});Wt(e,"graphite",0,ba,0,qh,qh,qh,36);let i=Rt(27).slice(1).map(l=>{let u=(-90+151.9*l)*lt;return[Yh*Math.cos(u),Yh*Math.sin(u)]});yt(e,"graphite",[0,s1,0],[0,0,-1],[[0,-Yh],...i,[1.093,2.199],[1.029,2.192],[.971,2.148],[.917,2.062],[.873,.203],[.796,.106],[0,.106]],44),yt(e,"graphite",[0,0,0],[0,1,0],[[0,-11.917],[1.109,-11.917],[1.115,-10.912],[1.246,-10.711],[1.85,-10.622],[1.973,-10.471],[1.966,-7.774],[1.719,-7.633],[1.115,-7.584],[1.072,-5.949],[0,-5.949]],32);let r=[[-3.902,-10.946],[3.902,-10.946],[4.082,-10.738],[4.031,-8.018],[3.744,-7.687],[0,-7.496],[-3.744,-7.687],[-4.031,-8.018],[-4.082,-10.738]],o=P.map(l=>[[.867,-10.434],[3.526,-10.434],[3.443,-8.443],[3.309,-8.271],[.872,-8.128]].map(([u,f])=>[l*u,f]));st(e,"graphite",r,0,3.194,.071,o),w(e,"graphite",0,-9.269,0,7.775,.661,3.282,.057);for(let l of P)w(e,"graphite",l*4.191,-9.388,0,.702,3.158,1.006,.067),w(e,"graphite",l*3.835,-9.33,0,.492,3.219,2.298,.082);e=n("G6",[0,-7,-5],{inside:!0,motion:t,joint:"较高的开口朝前，上缘中央有缺口，双杆从上方穿入"});let s=[[-11.534,5.234,-4.082,4.974,1.927],[-11.434,5.278,-4.16,5.024,1.941],[-10.596,5.407,-4.291,5.161,2.051],[-10.293,5.456,-4.389,5.287,2.082],[-10.063,5.513,-4.444,5.575,2.09],[-9.711,5.617,-4.518,5.956,2.054],[-9.56,5.681,-4.528,6.055,2.066],[-8.726,5.645,-4.486,6.099,1.991],[-7.522,5.443,-4.371,6.187,1.828],[-7.302,5.372,-4.349,6.211,1.826],[-7.229,5.299,-4.263,6.153,1.792]];function a([l,u,f,h,d],p=0){let m=Y((l+8.738)/1.509),x=Y((l+9.56)/2.331),g=u-p,_=f+p,v=h-p,y=d-p*.55,S=[[0,_],[g-y-.1,_],[g-y+.038,_+.041],[g-.036,_+y-.042],[g,_+y+.069],[g,-.345],[g-.018,-.262],[g-.018,-.196],[g,-.115],[g,v-y-.078],[g-.044,v-y+.044],[g-y+.049,v-.04],[g-y-.083,v],[1.591,v],[1.463,v],[1.29,v],[1.168,v],[0,v]].map(([M,T],A)=>{let E=.549*m*Y((T-3.217)/3.013),C=A>=16?1.297:A===15?1.2:A===14?.064:0;return[M,l+E-C*x,T]});return S.concat(S.slice(0,-1).reverse().map(([M,T,A])=>[-M,T,A]))}let c=s.map(l=>a(l));pt(e,"graphite",c,{back:s.map(l=>a(l,.662)),flat:!0});for(let l of P){for(let u of[-.949,.949])w(e,"graphite",l*4.511,-9.599,u,.626,4.026,.728,.061);w(e,"graphite",l*4.48,-7.594,0,.704,.35,2.017,.054)}}function Wm(n,t){let e=$(n,[0,(ba-_a)/Xe,0]);e.scale.y=1/Xe;let r=[[0,3.079],[1.504,3.079],[2.327,2.713],[2.947,1.958],[3.205,.736],[3.208,-.897],[2.964,-1.543],[2.607,-1.997],[1.654,-1.997],[1.581,-1.762],...Rt(17).map(o=>{let s=(-44.23+130.83*o)*lt;return[2.213*Math.cos(s),2.213*Math.sin(s)]}),[0,2.213]].map(([o,s])=>Rt(24).map(a=>[o*Math.cos(a*Math.PI),s,t*(.032+o*Math.sin(a*Math.PI))]));pt(e,"carbon",r,{flip:t>0});for(let o of[0,24]){let s=r.map(c=>c[o]),a=s.map(([c,l])=>[c,l]);st(e,"carbon",a,t*.069,.06)}}function z9(n){Wm(n,1);let t=o=>kt(1.892,1.945,2,29).map(([s,a])=>[o*Nh+s,Bh+a]);st(n,"graphite",[[-4.117,-4.295],[-3.808,-4.749],[3.808,-4.749],[4.117,-4.295],[4.117,2.656],[3.647,3.053],[-3.647,3.053],[-4.117,2.656]],4.656,2.47,.045,P.map(t)),w(n,"carbon",0,-2.784,3.084,7.39,2.424,.61,.087),w(n,"graphite",0,.296,1.762,8.462,6.074,3.249,.132),N(n,"graphite",[[3.597,-7.884],[5.466,-7.831],[5.873,-7.521],[5.932,-6.976],[5.616,-7.101],[5.222,-7.212],[3.513,-7.186]],0,1.942,.061);let r=ce([[.288,5.664],[1.052,6.138],[2.426,6.292],[3.493,5.996],[4.521,5.493],[5.465,4.71],[6.385,3.64],[7.01,2.725],[7.47,1.882],[7.838,.971]],3).map(([o,s],a)=>{let c=2.572+.362*Y((o-.276)/1.995)-.43*Y((o-5.985)/1.833),l=[[0,s-.631],[.891,s-.61],[1.227,s-.511],[1.368,s-.438],[1.445,s-.092],[1.501,s+.013],[1.651,s+.059],[2.109,s+.036],[2.291,s-.051],[2.33,s-.174],[2.433,s-.241],[c-.066,s-.538],[c,s-.81]];return l.slice(1).reverse().map(([u,f])=>[-u,f,o]).concat(l.map(([u,f])=>[u,f,o]))});pt(n,"graphite",r,{flip:!1,back:([o,s,a])=>{let c=Y((a-3.275)/4.51);return[o*.936,2.965-2.244*c-.184*Math.abs(o),a-.047-.633*c]}}),N(n,"carbon",[[.389,3.157],[.364,5.864],[.907,6.211],[3.08,6.181],[4.378,5.689],[5.574,4.474],[6.51,3.391],[6.889,2.681],[6.774,2.509],[6.151,2.96],[4.439,4.337],[2.879,3.122]],0,.947,.073),w(n,"graphite",0,5.689,1.737,1.242,3.239,1.238,.076),N(n,"graphite",[[1.877,5.592],[1.934,6.863],[2.713,7.073],[4.179,7.081],[5.68,6.975],[6.824,6.942],[7.055,6.855],[7.046,6.167],[6.479,4.844],[5.293,4.235],[4.501,4.561],[3.403,5.616]],0,1.257,.073);for(let o of P){let s=Rt(22).map(c=>{let l=vt(.061,Math.PI,c),u=1.158;return[Yo[2]-u*Math.sin(l),Yo[1]+u*Math.cos(l)/Xe]});N(n,"graphite",[[2.791,-7.823],[2.817,-4.306],[5.251,-4.306],...s,[5.237,-7.661],[4.786,-7.901]],o*1.259,.837,.054),N(n,"graphite",[[.108,-5.356],[2.264,-7.731],[2.603,-8.056],[2.678,-7.898],[2.671,-4.592],[2.46,1.789],[2.265,3.182],[.12,3.135]],o*4.727,3.611,.061),N(n,"graphite",[[.109,2.444],[.112,3.314],[.364,3.247],[3.689,3.335],[5.284,3.129],[5.866,2.986],[6.241,2.322],[6.244,1.977],[5.865,1.633],[2.156,2.321]],o*4.294,2.418,.048),N(n,"graphite",[[.109,-4.245],[.108,1.709],[1.933,1.798],[2.661,1.849],[3.114,.978],[3.124,.256],[3.06,-.497],[2.639,-.955],[2.487,-6.579],[2.257,-6.701]],o*5.936,1.146,.074),w(n,"graphite",o*3.746,-4.13,4.827,.662,1.024,1.841,.087),N(n,"graphite",[[2.125,2.224],[3.112,2.519],[5.552,2.158],[6.116,1.329],[6.158,-1.502],[6.566,-2.541],[6.651,-2.833],[6.155,-6.726],[6.014,-6.995],[5.433,-7.031],[3.625,-7.286],[2.157,-6.423]],o*4.517,.872,.051),N(n,"graphite",[[2.198,1.891],[4.296,1.984],[4.557,1.402],[4.649,-1.488],[4.824,-2.643],[5.094,-6.823],[4.986,-7.059],[3.906,-7.024],[2.539,-5.986]],o*5.233,.634,.065),N(n,"graphite",[[.184,2.679],[.183,1.083],[.703,.836],[2.522,.859],[2.401,1.125],[2.104,2.209],[1.915,2.7]],o*6.289,1.133,.044),zm(n,o),N(n,"graphite",[[.374,-6.579],[.238,.417],[.568,.877],[1.679,.85],[1.884,-2.004],[2.367,-3.751],[2.438,-6.469],[1.781,-6.872],[.648,-6.841]],o*8.054,.391,.064),N(n,"alloy",[[.67,-6.098],[.66,-.209],[.919,.073],[1.2,.048],[1.423,-2.01],[1.976,-3.999],[1.912,-5.585],[1.555,-6.227],[.967,-6.251]],o*8.243,.109,.019)}}function H9(n){Wm(n,-1);let t=[[-7.061,0],[-6.996,0],[-6.862,0],[-6.092,0],[-6.055,-.045],[-5.987,-.324],[-5.818,-.465],[-5.641,-.474],[-5.588,-.218],[-5.527,-.153],[-5.292,-.153],[-5.211,-.443],[-4.955,-.461],[-4.884,-.181],[-4.832,-.123],[-4.579,-.123],[-4.491,-.464],[-4.204,-.466],[-4.071,-.14],[-3.885,-.072],[-3.563,-.068],[-3.345,-.089],[-2.466,-.65],[-2.189,-.717],[-1.993,-.428],[-1.843,-.182],[-1.433,-.181],[-1.36,-.454],[-1.107,-.455],[-1.037,-.156],[-.778,-.149],[-.696,-.443],[-.488,-.417],[-.374,-.146],[-.113,-.121],[-.045,-.394],[.224,-.404],[.376,-.309],[.465,-.041],[.512,0],[.939,0],[1.524,0],[1.715,0],[1.823,0],[1.882,0]],e=[[0,0],[.009,0],[.017,-.018],[.027,0],[.169,0],[.302,0],[.379,0],[.396,.04],[.401,.18],[.416,.92],[.444,1],...Rt(12).slice(1).map(l=>[vt(.444,1.146,l),1]),[1.187,.96],[1.211,.56],[1.239,.15],[1.294,0],[1.421,0],[1.542,0],[Math.PI*.5,0]],i=e.slice(1).reverse().map(([l,u])=>[-l,u]).concat(e),r=(l,u,f=0)=>{let h=Math.min(1,Math.abs(u+2.638)/4.514),d=Y((u-.712)/1.16),p=Y((-6.92-u)/.141)+Y((u-1.717)/.165),m=8.23-.304*h*h-.324*d*d-.089*p,x=7.017-.458*h*h-.936*d*d-.11*p;return[(m+f)*Math.sin(l),u,-.114-(x+f)*Math.cos(l)]},o=t.map(([l,u])=>i.map(([f,h])=>{let d=h<0?h:h*u,p=Y((Math.abs(l+2.753)-2.737)/.714),m=Y((1.468-Math.abs(f))/.26);return r(Math.sign(f)*(Math.abs(f)+p*m*.021*Math.max(0,h)),l,d)})),s=t.map(([l])=>i.map(([u])=>r(u,l,-1.523)));pt(n,"graphite",o,{back:s,hole:(l,u)=>{let f=Math.abs((i[u][0]+i[u+1][0])/2),h=(t[l][0]+t[l+1][0])/2;return f>.775&&f<1.421&&(h>-5.987&&h<-4.579||h>-1.433&&h<-.113)||f>.424&&f<.799&&h>-3.563&&h<-2.189}});for(let l of[0,o.length-1]){let u=s[l],f=u.map(([h,d,p],m)=>{let x=i[m][0],g=l?.128:2.584;return[g*Math.sin(x),d+(l?-.033:.024),-.115-g*Math.cos(x)]});pt(n,"graphite",[u,f],{flip:!l,back:([h,d,p])=>[h,d+(l?-.464:.554),p]})}for(let l of P){w(n,"graphite",l*4.589,-1.903,-1.868,1.947,7.152,3.486,.082);let u=$(n,[l*3.783,1.633,-5.058],[0,-l*24,0]);st(u,"graphite",[[-.849,-.743],[-.777,.198],[-.446,.814],[.427,.834],[.739,.232],[.821,-.747]],0,.849,.054),yt(u,"graphite",[0,.041,0],[0,0,-1],[[0,.351],[.412,.351],[.416,.462],[.371,.576],[.32,.602],[0,.602]],20)}let c=[[-4.753,.941,-6.497],[-4.654,1.169,-6.598],[-4.491,1.233,-6.683],[-2.336,1.242,-6.777],[-.952,1.211,-6.702],[-.105,.785,-6.536],[.045,.688,-6.423]].map(([l,u,f])=>[[-u,l,f-.467],[-u+.085,l,f-.571],[u-.085,l,f-.571],[u,l,f-.467]]);pt(n,"graphite",c,{back:([l,u,f])=>[l,u,f+.525]}),w(n,"graphite",0,-6.438,-6.63,3.071,1.013,.518,.107),w(n,"carbon",0,-6.453,-6.867,2.773,.58,.144,.053),Qt(n,"graphite",[[1.432,12.367,4.878,-2.926,0,.363],[1.884,12.289,4.68,-2.979,0,.345],[2.301,11.88,4.451,-3.035,0,.398],[2.569,10.798,4.13,-3.173,0,.393],[2.655,10.573,3.977,-3.126,0,.406]]),Qt(n,"graphite",[[2.518,10.342,4.075,-2.819,0,.276],[2.878,10.061,3.749,-2.76,0,.272],[3.294,9.613,3.452,-2.685,0,.247],[3.427,9.416,3.296,-2.682,0,.273]]),Qt(n,"graphite",[[3.24,8.194,1.707,-3.838,0,.219],[3.657,7.697,1.594,-3.761,0,.23],[4.926,6.81,1.27,-3.616,0,.218],[5.156,6.672,1.279,-3.569,0,.281]]),Qt(n,"graphite",[[4.981,7.488,3.605,-1.955,0,.274],[5.223,7.373,3.719,-1.993,0,.252],[5.863,6.15,3.607,-2.034,0,.216],[6.269,4.519,3.392,-1.887,0,.231],[6.478,3.248,3.143,-1.816,0,.187]]);for(let l of[2.241,2.953,3.653])w(n,"graphite",0,l,-5.204+(l-2.241)*.444,2.737,.547,.487,.069);w(n,"carbon",0,6.486,-2.282,1.506,1.107,1.723,.114)}function $m(n){let t=n("H12",[0,-6,5],{motion:Ma("fork"),joint:"双杆朝下，横轴卡在 H15 正面下缘，贴近下巴背面"}),e=$(t,Yo);e.scale.y=1/Xe,yt(e,"graphite",[0,0,0],[1,0,0],[[0,-3.973],[.749,-3.973],[.999,-3.776],[1.041,-3.088],[1.041,3.088],[.993,3.801],[.743,3.973],[0,3.973]],32);for(let i of P)yt(t,"graphite",[i*2.77,-5.99,5.128],[0,-.946,-.324],[[0,0],[1.018,0],[1.058,.538],[1.047,.901],[.926,1.184],[.925,5.54],[.916,5.743],[.858,5.931],[.795,6.056],[.719,6.109],[0,6.109]],32);z9(n("H15",[0,0,6],{joint:"双孔接 A19 的红色销柱，头顶两条窄肋分在 C5 两侧"})),H9(n("H16",[0,1,-9],{joint:"与 H15 前后夹合，中央半圆缺口夹紧上球头"}))}function Xm(){let n=Gt("head",ae(0,168,-.5),Ma());Gm(n),$m(n);let t=n("D16",[0,7,2],{inside:!0,joint:"一体成型的双炮，U 形后端从上方套入头框"});Vm(t),t=n("A19",[0,-1,5],{inside:!0,joint:"C4 与 D17 之间的红色基体"}),km(t),t=n("C4",[0,1.9,9],{inside:!0,joint:"插入 A19 眉线下方"}),Um(t),t=n("D17",[0,-2.6,13],{joint:"扣入 A19，露出下巴和眼下红边"}),Fm(t),t=n("C5",[0,10,0],{inside:!0,joint:"前后摄影机共用透明导光件"}),Sm(t);for(let e of P)t=n(e>0?"D19":"D20",[e*11,2,-2],{side:e===1?"左":"右",joint:"与对侧头盔夹住头框和主摄影机"}),Hm(t,e);t=n("D14",[0,15,-2],{joint:"覆盖 C5，保留两端摄影窗"}),Tm(t),t=n("D18",[0,5,13],{joint:"横跨双眼上沿，中央为天线座"}),Nm(t),t=n("D15",[0,10,16],{joint:"一体固定天线，中央压入 D18"}),Bm(t),t=n("A18",[0,10,22],{joint:"压住 D15 中央基座"}),Om(t);for(let e of It.head.parts){if(["G6","H14"].includes(e.raw))continue;let i=e.node,r=$(i);r.add(...i.children.filter(o=>o!==r)),r.scale.y=Xe,r.position.y=_a;for(let o of e.markings)o.parent===i&&(o.parent=r)}}function qm(){ol(),al(),Rf.length=0,Xm(),wm(),Dh(),V2(),um(),tm(),P2(),d2(),t2(),q0(),V0(),r0();let n=Qp(),t=new ln;for(let e of un)t.add(e.node);return{root:t,stats:n}}function Ym(){let n=new ln,t=i=>{let r=$(n);return r.name=i,r},e=t("head");Wt(e,"white",0,168,0,10,11.5,10.1),w(e,"white",0,164,3,18,12,15,1.1),w(e,"white",0,175,2,4,10,17,1),F(e,"graphite",0,158,0,5.5,8),e=t("chest"),Qt(e,"blue",[[137,36,27,1],[147,40,30,3],[157,38,21,-1]]),w(e,"red",0,129,0,31,18,23,2),w(e,"yellow",0,156,4,19,6,17,1),w(e,"blue",0,134,15,12,25,12,1),e=t("waist"),w(e,"white",0,110,0,42,22,33,2),w(e,"white",0,107,16,10,25,7,1),e=t("backpack"),w(e,"graphite",0,141,-16,28,27,13,1.5);for(let i of P){let r=i===1?"left":"right";e=t(r+"-arm"),w(e,"white",i*27,149,0,16,15,20,.85),w(e,"white",i*28,136,0,11,20,13,.9,[0,0,i*8]),w(e,"white",i*31,114,2,13,22,14,1,[-7,0,i*7]),Wt(e,"graphite",i*30,126,1,6),w(e,"graphite",i*33,94,5,11,14,14,1.8),e=t(r+"-leg"),Zt(e,"white",[i*19,72,0],[i*12,105,0],7.5,10.8,16),Wt(e,"off",i*19,70,0,7.9),Zt(e,"white",[i*27,18,-2],[i*19,70,-.5],8.4,9.6,16),Wt(e,"white",i*21,55,-.6,11.6,16,12),e=t(r+"-foot");let o=$(e,[i*27,0,-3],[0,i*8,0]);w(o,"white",0,13,2,21,11,20,1),Qt(o,"red",[[0,24,42,9],[6,22,38,8]]),Qt(o,"white",[[6,22,38,8],[12,19,24,2]])}return n.children.forEach((i,r)=>i.traverse(o=>{o.isMesh&&(o.userData.p={group:i.name,key:"block-"+r,idx:1e3+r},o.geometry.computeBoundingBox(),o.geometry.computeBoundingSphere(),o.geometry.index&&(o.geometry=o.geometry.toNonIndexed()),o.geometry.computeBoundingBox(),o.geometry.computeBoundingSphere())})),n}var Zh={offsets:{"head-d20":[-13.5,2,-2],"head-d19":[13.5,2,-2],"head-h15":[0,0,1.88],"head-h16":[0,1.2,-11],"head-d15":[0,10,19.25],"head-g6":[0,-10.75,-12.86],"head-d18":[0,5.48,16],"head-h14":[0,-16.25,0],"head-a19":[0,-2.18,8.06],"head-c4":[0,2.1,13.19],"head-d17":[0,-3.32,18.66],"head-h12":[0,-9.6,6.35],"head-a18":[0,10,25.56],"chest-h8":[0,-15.94,-9.87],"chest-b6":[0,-10.12,22.24],"chest-h5":[-11.66,-6.32,7],"chest-h6":[11.66,-6.32,7],"chest-pc3":[0,16,-3.18],"chest-a25-3":[-17.64,8.34,18],"chest-a24-3":[17.64,8.34,18],"chest-a25-2":[-12.28,-2.33,19],"chest-a24-2":[12.28,-2.33,19],"chest-h4":[-18.65,-3,14.82],"chest-h3":[18.65,-3,14.82],"core-h41":[0,-2.62,7],"right-arm-i19":[12.73,24.36,-1],"right-arm-e1":[-7.31,-1.69,4.61],"right-arm-i33":[16.5,-4,-4],"right-arm-i36":[.9,-2.9,-8.8],"right-arm-i32":[22.85,7.62,12.69],"right-arm-f11":[-11.25,6.49,7.75],"right-arm-i22":[-9,3,-9.5],"right-arm-i2":[-17.94,-3.47,-9.47],"right-arm-i18":[8.12,12.12,-.56],"right-arm-i20":[0,-30.13,0],"right-arm-i25":[8.07,3.93,4.93],"right-arm-i34":[-.33,-3.33,-8.66],"right-arm-i35":[0,2.29,6.58],"right-arm-i9":[1.88,-7.88,.24],"right-arm-i16":[10.35,-11.33,-8.35],"right-arm-pc4":[5.25,-17.25,-11.49],"right-arm-pc1":[12.8,1.2,-4.61],"right-arm-e7-1":[-21.34,0,-2.67],"right-arm-i23":[-.22,7.44,-5.44],"right-arm-i7":[-5.32,-10.32,-4.32],"right-arm-i11-3":[15.9,-19.5,-4.46],"right-arm-i11-4":[17.08,-21.17,-11.63],"left-arm-i19":[4,16.49,-.02],"left-arm-i33":[-2.69,-5.35,-5.35],"left-arm-i36":[-.45,-2.45,-7.9],"left-arm-f11":[9,2,17.7],"left-arm-i21":[11.69,4.35,2.65],"left-arm-i1":[9.95,1.11,-5.53],"left-arm-i20":[0,-9.35,0],"left-arm-i24":[-7.29,3,-5.71],"left-arm-i34":[0,-4.41,-11.76],"left-arm-i35":[-.33,3.33,8.65],"left-arm-i9":[1.28,-8.56,1.44],"left-arm-pc4":[6.19,-18.19,-4.09],"left-arm-pc1":[-10,1.09,3.91],"left-arm-i23":[1.62,8.62,-1.76],"left-arm-i8":[6.37,-10.68,-4.68],"right-leg-j3":[13.9,8.11,0],"right-leg-g1":[-11.96,-1.09,-6.53],"right-leg-g2":[11.96,-1.09,-6.53],"right-leg-j4":[0,16.09,-2.15],"left-leg-j3":[-13.9,8.11,0],"left-leg-g1":[-11.96,-1.09,-6.53],"left-leg-g2":[11.96,-1.09,-6.53],"left-leg-j4":[0,16.09,-2.15],"right-foot-j17":[0,6.95,15.48],"right-foot-j7":[0,3.52,8.05],"right-foot-pc5":[-7.84,12.92,-2.92],"right-foot-j2-1":[0,8.24,12.38],"right-foot-j2-2":[0,7.8,-13.2],"left-foot-j17":[0,6.95,15.48],"left-foot-j7":[0,3.52,8.05],"left-foot-pc5":[7.84,12.92,-2.92],"left-foot-j2-1":[0,8.24,12.38],"left-foot-j2-2":[0,7.8,-13.2],"shield-i31":[0,3.13,-26.09],"bazooka-k21":[-10.92,-12.46,-8],"bazooka-k6":[0,-.06,-29.87]},folded:{"core-b1":[0,20.85,10.43],"core-d8":[-6.27,5.73,1.37],"core-d9":[6.27,5.73,1.37],"core-d10":[0,-.77,14.61],"core-b2":[0,5.92,26.96],"core-c1":[0,13,29.07],"core-d11":[-2.01,.99,10.98],"core-h35":[7.34,6,17],"core-h42":[-7.52,8,28.76],"core-h41":[0,-8.53,9.26],"core-d7":[-6.44,11,19],"core-b3":[0,9.38,-6.26],"core-h40":[0,2.89,10.94]}};var G9=[["rightElbow",48,51,["bazooka-k8","right-arm-f13"],["bazooka-k22","right-arm-f13"]],["rightArm",0,28,null,["bazooka-k10","sabers-d3-1"]],["leftArm",0,98,null,["sabers-d3-2","shield-d22"]],["rightPitch",27,100,["bazooka-d4","sabers-d3-1"],null],["rightShoulder",0,29,null,["bazooka-k22","right-arm-f13"]],["rightHand",0,41,null,["bazooka-k3","right-arm-i13"]],["leftHand",0,41,null,["shield-i29","left-arm-i12"]],["rightWrist",0,2,null,["bazooka-k8","right-arm-f13"]],["leftWrist",0,19,null,["shield-i29","left-arm-i12"]],["rightTilt",10,39,["bazooka-k22","right-arm-f13"],["bazooka-k8","right-arm-f13"]],["leftTilt",0,10,null,["shield-i29","left-arm-g4"]],["bazGrip",79,100,["bazooka-k22","right-arm-f13"],null],["rightKnee",0,67,null,["shield-d22","right-leg-f9"]],["leftKnee",0,93,null,["shield-d22","left-leg-f9"]],["rearSkirt",0,23,null,["shield-i29","waist-a3"]],["leftElbow",0,49,null,["bazooka-d2","shield-d22"]],["rightKnee",0,85,null,["bazooka-k22","right-leg-f9"]],["leftKnee",0,69,null,["bazooka-k2","left-leg-e5"]],["rightElbow",0,92,null,["sabers-sb1-1-1","shield-d22"]],["leftElbow",0,98,null,["sabers-d3-2","left-arm-f13"]],["rightKnee",0,96,null,["shield-a17","right-foot-f3"]],["leftKnee",0,69,null,["shield-d22","left-leg-f9"]],["rearSkirt",0,27,null,["shield-i29","waist-e16"]],["rightHand",0,48,null,["sabers-d3-1","right-arm-i13"]],["leftHand",0,48,null,["sabers-d3-2","left-arm-i12"]],["rightElbow",0,98,null,["sabers-d3-1","right-arm-f13"]],["rightElbow",0,96,null,["hammer-hm-1-3","right-arm-f13"]],["rightHand",0,53,null,["hammer-hm-1-3","right-arm-i13"]],["rightWrist",7,100,["hammer-hm-1-3","right-arm-e2"],null],["rightTilt",0,42,null,["hammer-hm-1-3","right-arm-e2"]],["rightElbow",0,94,null,["javelin-d23","right-arm-f13"]],["rightHand",0,57,null,["javelin-d23","right-arm-i13"]],["rightElbow",0,89,null,["javelin-d23","shield-d22"]],["rightElbow",0,71,null,["rifle-k11","right-arm-f13"]],["rightHand",0,27,null,["rifle-k18","right-arm-i13"]],["leftElbow",0,45,null,["rifle-k1","shield-d22"]],["rightKnee",0,94,null,["rifle-k20","right-leg-f9"]],["leftKnee",0,79,null,["rifle-k13","left-leg-f9"]],["scope",0,30,null,["rifle-k15","waist-a4"]],["grip",0,34,null,["rifle-k14","waist-e16"]],["leftElbow",0,87,null,["shield-i29","left-arm-f13"]],["leftWrist",0,44,null,["shield-i29","left-arm-g4"]],["rightKnee",0,86,null,["shield-d22","right-leg-f9"]],["rearSkirt",0,97,null,["shield-i29","waist-a3"]]],W9=[["combine","head","headPitch","hatch","shutter","blockDoor","vents","rightElbow","leftElbow","rightArm","leftArm","rightPitch","leftPitch","rightShoulder","leftShoulder","skirt","heat","rightKnee","leftKnee","sideSkirt","rearSkirt","rightCuff","rightAnkle","rightArch","rightToe","rightHeel","leftCuff","leftAnkle","leftArch","leftToe","leftHeel","rightHand","leftHand","rightWrist","leftWrist","rightTilt","leftTilt","rightRack","leftRack","rightBell","leftBell","visor","rail","sight","bazGrip"],["combine","head","headPitch","hatch","shutter","blockDoor","vents","rightElbow","leftElbow","rightArm","leftArm","rightPitch","leftPitch","rightShoulder","leftShoulder","skirt","heat","rightKnee","leftKnee","sideSkirt","rearSkirt","rightCuff","rightAnkle","rightArch","rightToe","rightHeel","leftCuff","leftAnkle","leftArch","leftToe","leftHeel","rightHand","leftHand","rightWrist","leftWrist","rightTilt","leftTilt","rightRack","leftRack","rightBell","leftBell","sight","bazGrip"],["combine","head","headPitch","hatch","shutter","blockDoor","vents","rightElbow","leftElbow","rightArm","leftArm","rightPitch","leftPitch","rightShoulder","leftShoulder","skirt","heat","rightKnee","leftKnee","sideSkirt","rightCuff","rightAnkle","rightArch","rightToe","rightHeel","leftCuff","leftAnkle","leftArch","leftToe","leftHeel","rightHand","leftHand","rightWrist","leftWrist","rightTilt","leftTilt","rightRack","leftRack","rightBell","leftBell","visor","rail","sight","bazGrip"],["combine","head","headPitch","hatch","shutter","blockDoor","vents","rightElbow","leftElbow","rightArm","leftArm","rightPitch","leftPitch","rightShoulder","leftShoulder","skirt","heat","rightKnee","leftKnee","sideSkirt","rightCuff","rightAnkle","rightArch","rightToe","rightHeel","leftCuff","leftAnkle","leftArch","leftToe","leftHeel","rightHand","leftHand","rightWrist","leftWrist","rightTilt","leftTilt","rightRack","leftRack","rightBell","leftBell","sight","bazGrip"],["combine","head","headPitch","hatch","shutter","blockDoor","vents","rightElbow","leftElbow","rightArm","leftArm","rightPitch","leftPitch","rightShoulder","leftShoulder","skirt","heat","rightKnee","leftKnee","sideSkirt","rearSkirt","rightCuff","rightAnkle","rightArch","rightToe","rightHeel","leftCuff","leftAnkle","leftArch","leftToe","leftHeel","rightHand","leftHand","rightWrist","leftWrist","rightTilt","leftTilt","rightRack","leftRack","rightBell","leftBell","visor","rail"],["combine","head","headPitch","hatch","shutter","blockDoor","vents","rightElbow","leftElbow","rightArm","leftArm","rightPitch","leftPitch","rightShoulder","leftShoulder","skirt","heat","rightKnee","leftKnee","sideSkirt","rearSkirt","rightCuff","rightAnkle","rightArch","rightToe","rightHeel","leftCuff","leftAnkle","leftArch","leftToe","leftHeel","rightHand","leftHand","rightWrist","leftWrist","rightTilt","leftTilt","rightRack","leftRack","rightBell","leftBell"],["combine","head","headPitch","hatch","shutter","blockDoor","vents","rightElbow","leftElbow","rightArm","leftArm","rightPitch","leftPitch","rightShoulder","leftShoulder","skirt","heat","rightKnee","leftKnee","sideSkirt","rearSkirt","rightCuff","rightAnkle","rightArch","rightToe","rightHeel","leftCuff","leftAnkle","leftArch","leftToe","leftHeel","rightHand","leftHand","rightWrist","leftWrist","rightTilt","leftTilt","rightRack","leftRack","rightBell","leftBell","visor","rail","scope","grip"],["combine","head","headPitch","hatch","shutter","blockDoor","vents","rightElbow","leftElbow","rightArm","leftArm","rightPitch","leftPitch","rightShoulder","leftShoulder","skirt","heat","rightKnee","leftKnee","sideSkirt","rearSkirt","rightCuff","rightAnkle","rightArch","rightToe","rightHeel","leftCuff","leftAnkle","leftArch","leftToe","leftHeel","rightHand","leftHand","rightWrist","leftWrist","rightTilt","leftTilt","rightRack","leftRack","rightBell","leftBell","scope","grip"],["combine","head","headPitch","hatch","shutter","blockDoor","vents","rightElbow","leftElbow","rightArm","leftArm","rightPitch","leftPitch","rightShoulder","leftShoulder","skirt","heat","rightKnee","leftKnee","sideSkirt","rightCuff","rightAnkle","rightArch","rightToe","rightHeel","leftCuff","leftAnkle","leftArch","leftToe","leftHeel","rightHand","leftHand","rightWrist","leftWrist","rightTilt","leftTilt","rightRack","leftRack","rightBell","leftBell","visor","rail","scope","grip"],["combine","head","headPitch","hatch","shutter","blockDoor","vents","rightElbow","leftElbow","rightArm","leftArm","rightPitch","leftPitch","rightShoulder","leftShoulder","skirt","heat","rightKnee","leftKnee","sideSkirt","rightCuff","rightAnkle","rightArch","rightToe","rightHeel","leftCuff","leftAnkle","leftArch","leftToe","leftHeel","rightHand","leftHand","rightWrist","leftWrist","rightTilt","leftTilt","rightRack","leftRack","rightBell","leftBell","scope","grip"]],$9={"bazooka/hand/arm":[0,[0,1,2,3,4,5,6,7,8,9,10,11]],"bazooka/hand/back":[0,[0,1,3,4,12,13,14,5,7,9,11]],"bazooka/hand/none":[1,[0,1,3,4,5,7,9,11]],"bazooka/hip/arm":[2,[15,2,16,17,6,8,10]],"bazooka/hip/back":[2,[16,17]],"bazooka/hip/none":[3,[16,17]],"dual/hand/back":[4,[18,19,20,21,22,23,24]],"dual/hand/none":[5,[25,19,23,24]],"hammer/hand/arm":[4,[26,2,27,6,28,8,29,10]],"hammer/hand/back":[4,[26,20,21,22,27,28,29]],"hammer/hand/none":[5,[26,27,28,29]],"javelin/hand/arm":[4,[30,2,31,6,8,10]],"javelin/hand/back":[4,[32,20,21,22,31]],"javelin/hand/none":[5,[30,31]],"napalm/hand/arm":[6,[33,2,34,6,8,10]],"napalm/hand/back":[6,[33,20,21,22,34]],"napalm/hand/none":[7,[33,34]],"none/hand/arm":[4,[2,6,8,10]],"none/hand/back":[4,[20,21,22]],"none/hand/none":[5,[]],"rifle/hand/arm":[6,[33,2,34,6,8,10]],"rifle/hand/back":[6,[33,20,21,22,34]],"rifle/hand/none":[7,[33,34]],"rifle/hip/arm":[8,[35,2,36,37,6,8,10,38,39]],"rifle/hip/back":[8,[36,37,38,39]],"rifle/hip/none":[9,[36,37,38,39]],"rifle/shield/arm":[4,[40,41]],"rifle/shield/back":[4,[42,43]],"saber/hand/arm":[4,[25,2,23,6,8,10]],"saber/hand/back":[4,[18,20,21,22,23]],"saber/hand/none":[5,[25,23]]},Zm=Object.fromEntries(Object.entries($9).map(([n,[t,e]])=>{let i=Object.fromEntries(W9[t].map(r=>[r,null]));for(let r of e){let[o,...s]=G9[r];i[o]=s}return[n,i]}));var jm=Math.pow(2,-24),a1=Symbol("SKIP_GENERATION");function X9(n){return n.index?n.index.count:n.attributes.position.count}function pn(n){return X9(n)/3}function q9(n,t=ArrayBuffer){return n>65535?new Uint32Array(new t(4*n)):new Uint16Array(new t(2*n))}function Km(n,t){if(!n.index){let e=n.attributes.position.count,i=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,r=q9(e,i);n.setIndex(new Se(r,1));for(let o=0;o<e;o++)r[o]=o}}function jh(n,t){let e=pn(n),i=t||n.drawRange,r=i.start/3,o=(i.start+i.count)/3,s=Math.max(0,r),a=Math.min(e,o)-s;return[{offset:Math.floor(s),count:Math.floor(a)}]}function Kh(n,t){if(!n.groups||!n.groups.length)return jh(n,t);let e=[],i=new Set,r=t||n.drawRange,o=r.start/3,s=(r.start+r.count)/3;for(let c of n.groups){let l=c.start/3,u=(c.start+c.count)/3;i.add(Math.max(o,l)),i.add(Math.min(s,u))}let a=Array.from(i.values()).sort((c,l)=>c-l);for(let c=0;c<a.length-1;c++){let l=a[c],u=a[c+1];e.push({offset:Math.floor(l),count:Math.floor(u-l)})}return e}function Jm(n,t){let e=pn(n),i=Kh(n,t).sort((s,a)=>s.offset-a.offset),r=i[i.length-1];r.count=Math.min(e-r.offset,r.count);let o=0;return i.forEach(({count:s})=>o+=s),e!==o}function c1(n,t,e,i,r){let o=1/0,s=1/0,a=1/0,c=-1/0,l=-1/0,u=-1/0,f=1/0,h=1/0,d=1/0,p=-1/0,m=-1/0,x=-1/0;for(let g=t*6,_=(t+e)*6;g<_;g+=6){let v=n[g+0],y=n[g+1],b=v-y,S=v+y;b<o&&(o=b),S>c&&(c=S),v<f&&(f=v),v>p&&(p=v);let M=n[g+2],T=n[g+3],A=M-T,E=M+T;A<s&&(s=A),E>l&&(l=E),M<h&&(h=M),M>m&&(m=M);let C=n[g+4],R=n[g+5],D=C-R,k=C+R;D<a&&(a=D),k>u&&(u=k),C<d&&(d=C),C>x&&(x=C)}i[0]=o,i[1]=s,i[2]=a,i[3]=c,i[4]=l,i[5]=u,r[0]=f,r[1]=h,r[2]=d,r[3]=p,r[4]=m,r[5]=x}function Qm(n,t=null,e=null,i=null){let r=n.attributes.position,o=n.index?n.index.array:null,s=pn(n),a=r.normalized,c;t===null?c=new Float32Array(s*6):c=t,e=e||0,i=i||s;let l=r.array,u=r.offset||0,f=3;r.isInterleavedBufferAttribute&&(f=r.data.stride);let h=["getX","getY","getZ"];for(let d=e;d<e+i;d++){let p=d*3,m=d*6,x=p+0,g=p+1,_=p+2;o&&(x=o[x],g=o[g],_=o[_]),a||(x=x*f+u,g=g*f+u,_=_*f+u);for(let v=0;v<3;v++){let y,b,S;a?(y=r[h[v]](x),b=r[h[v]](g),S=r[h[v]](_)):(y=l[x+v],b=l[g+v],S=l[_+v]);let M=y;b<M&&(M=b),S<M&&(M=S);let T=y;b>T&&(T=b),S>T&&(T=S);let A=(T-M)/2,E=v*2;c[m+E+0]=M+A,c[m+E+1]=A+(Math.abs(M)+A)*jm}}return c}function he(n,t,e){return e.min.x=t[n],e.min.y=t[n+1],e.min.z=t[n+2],e.max.x=t[n+3],e.max.y=t[n+4],e.max.z=t[n+5],e}function Jh(n){let t=-1,e=-1/0;for(let i=0;i<3;i++){let r=n[i+3]-n[i];r>e&&(e=r,t=i)}return t}function Qh(n,t){t.set(n)}function td(n,t,e){let i,r;for(let o=0;o<3;o++){let s=o+3;i=n[o],r=t[o],e[o]=i<r?i:r,i=n[s],r=t[s],e[s]=i>r?i:r}}function wa(n,t,e){for(let i=0;i<3;i++){let r=t[n+2*i],o=t[n+2*i+1],s=r-o,a=r+o;s<e[i]&&(e[i]=s),a>e[i+3]&&(e[i+3]=a)}}function Zo(n){let t=n[3]-n[0],e=n[4]-n[1],i=n[5]-n[2];return 2*(t*e+e*i+i*t)}var Ci=32,Z9=(n,t)=>n.candidate-t.candidate,nr=new Array(Ci).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),l1=new Float32Array(6);function n3(n,t,e,i,r,o){let s=-1,a=0;if(o===0)s=Jh(t),s!==-1&&(a=(t[s]+t[s+3])/2);else if(o===1)s=Jh(n),s!==-1&&(a=j9(e,i,r,s));else if(o===2){let c=Zo(n),l=1.25*r,u=i*6,f=(i+r)*6;for(let h=0;h<3;h++){let d=t[h],x=(t[h+3]-d)/Ci;if(r<Ci/4){let g=[...nr];g.length=r;let _=0;for(let y=u;y<f;y+=6,_++){let b=g[_];b.candidate=e[y+2*h],b.count=0;let{bounds:S,leftCacheBounds:M,rightCacheBounds:T}=b;for(let A=0;A<3;A++)T[A]=1/0,T[A+3]=-1/0,M[A]=1/0,M[A+3]=-1/0,S[A]=1/0,S[A+3]=-1/0;wa(y,e,S)}g.sort(Z9);let v=r;for(let y=0;y<v;y++){let b=g[y];for(;y+1<v&&g[y+1].candidate===b.candidate;)g.splice(y+1,1),v--}for(let y=u;y<f;y+=6){let b=e[y+2*h];for(let S=0;S<v;S++){let M=g[S];b>=M.candidate?wa(y,e,M.rightCacheBounds):(wa(y,e,M.leftCacheBounds),M.count++)}}for(let y=0;y<v;y++){let b=g[y],S=b.count,M=r-b.count,T=b.leftCacheBounds,A=b.rightCacheBounds,E=0;S!==0&&(E=Zo(T)/c);let C=0;M!==0&&(C=Zo(A)/c);let R=1+1.25*(E*S+C*M);R<l&&(s=h,l=R,a=b.candidate)}}else{for(let v=0;v<Ci;v++){let y=nr[v];y.count=0,y.candidate=d+x+v*x;let b=y.bounds;for(let S=0;S<3;S++)b[S]=1/0,b[S+3]=-1/0}for(let v=u;v<f;v+=6){let S=~~((e[v+2*h]-d)/x);S>=Ci&&(S=Ci-1);let M=nr[S];M.count++,wa(v,e,M.bounds)}let g=nr[Ci-1];Qh(g.bounds,g.rightCacheBounds);for(let v=Ci-2;v>=0;v--){let y=nr[v],b=nr[v+1];td(y.bounds,b.rightCacheBounds,y.rightCacheBounds)}let _=0;for(let v=0;v<Ci-1;v++){let y=nr[v],b=y.count,S=y.bounds,T=nr[v+1].rightCacheBounds;b!==0&&(_===0?Qh(S,l1):td(S,l1,l1)),_+=b;let A=0,E=0;_!==0&&(A=Zo(l1)/c);let C=r-_;C!==0&&(E=Zo(T)/c);let R=1+1.25*(A*_+E*C);R<l&&(s=h,l=R,a=y.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${o} used.`);return{axis:s,pos:a}}function j9(n,t,e,i){let r=0;for(let o=t,s=t+e;o<s;o++)r+=n[o*6+i*2];return r/e}var jo=class{constructor(){this.boundingData=new Float32Array(6)}};function i3(n,t,e,i,r,o){let s=i,a=i+r-1,c=o.pos,l=o.axis*2;for(;;){for(;s<=a&&e[s*6+l]<c;)s++;for(;s<=a&&e[a*6+l]>=c;)a--;if(s<a){for(let u=0;u<3;u++){let f=t[s*3+u];t[s*3+u]=t[a*3+u],t[a*3+u]=f}for(let u=0;u<6;u++){let f=e[s*6+u];e[s*6+u]=e[a*6+u],e[a*6+u]=f}s++,a--}else return s}}function r3(n,t,e,i,r,o){let s=i,a=i+r-1,c=o.pos,l=o.axis*2;for(;;){for(;s<=a&&e[s*6+l]<c;)s++;for(;s<=a&&e[a*6+l]>=c;)a--;if(s<a){let u=n[s];n[s]=n[a],n[a]=u;for(let f=0;f<6;f++){let h=e[s*6+f];e[s*6+f]=e[a*6+f],e[a*6+f]=h}s++,a--}else return s}}function be(n,t){return t[n+15]===65535}function Ae(n,t){return t[n+6]}function Le(n,t){return t[n+14]}function We(n){return n+8}function $e(n,t){return t[n+6]}function u1(n,t){return t[n+7]}var o3,Sa,f1,s3,K9=Math.pow(2,32);function h1(n){return"count"in n?1:1+h1(n.left)+h1(n.right)}function a3(n,t,e){return o3=new Float32Array(e),Sa=new Uint32Array(e),f1=new Uint16Array(e),s3=new Uint8Array(e),ed(n,t)}function ed(n,t){let e=n/4,i=n/2,r="count"in t,o=t.boundingData;for(let s=0;s<6;s++)o3[e+s]=o[s];if(r)if(t.buffer){let s=t.buffer;s3.set(new Uint8Array(s),n);for(let a=n,c=n+s.byteLength;a<c;a+=32){let l=a/2;be(l,f1)||(Sa[a/4+6]+=e)}return n+s.byteLength}else{let s=t.offset,a=t.count;return Sa[e+6]=s,f1[i+14]=a,f1[i+15]=65535,n+32}else{let s=t.left,a=t.right,c=t.splitAxis,l;if(l=ed(n+32,s),l/4>K9)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return Sa[e+6]=l/4,l=ed(l,a),Sa[e+7]=c,l}}function J9(n,t){let e=(n.index?n.index.count:n.attributes.position.count)/3,i=e>2**16,r=i?4:2,o=t?new SharedArrayBuffer(e*r):new ArrayBuffer(e*r),s=i?new Uint32Array(o):new Uint16Array(o);for(let a=0,c=s.length;a<c;a++)s[a]=a;return s}function Q9(n,t,e,i,r){let{maxDepth:o,verbose:s,maxLeafTris:a,strategy:c,onProgress:l,indirect:u}=r,f=n._indirectBuffer,h=n.geometry,d=h.index?h.index.array:null,p=u?r3:i3,m=pn(h),x=new Float32Array(6),g=!1,_=new jo;return c1(t,e,i,_.boundingData,x),y(_,e,i,x),_;function v(b){l&&l(b/m)}function y(b,S,M,T=null,A=0){if(!g&&A>=o&&(g=!0,s&&(console.warn(`MeshBVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`),console.warn(h))),M<=a||A>=o)return v(S+M),b.offset=S,b.count=M,b;let E=n3(b.boundingData,T,t,S,M,c);if(E.axis===-1)return v(S+M),b.offset=S,b.count=M,b;let C=p(f,d,t,S,M,E);if(C===S||C===S+M)v(S+M),b.offset=S,b.count=M;else{b.splitAxis=E.axis;let R=new jo,D=S,k=C-S;b.left=R,c1(t,D,k,R.boundingData,x),y(R,D,k,x,A+1);let U=new jo,G=C,Z=M-k;b.right=U,c1(t,G,Z,U.boundingData,x),y(U,G,Z,x,A+1)}return b}}function c3(n,t){let e=n.geometry;t.indirect&&(n._indirectBuffer=J9(e,t.useSharedArrayBuffer),Jm(e,t.range)&&!t.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),n._indirectBuffer||Km(e,t);let i=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,r=jh(e,t.range),o=Qm(e,null,r[0].offset,r[0].count),s=t.indirect?r:Kh(e,t.range);n._roots=s.map(a=>{let c=Q9(n,o,a.offset,a.count,t),l=h1(c),u=new i(32*l);return a3(0,c,u),u})}var mn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let i=1/0,r=-1/0;for(let o=0,s=t.length;o<s;o++){let c=t[o][e];i=c<i?c:i,r=c>r?c:r}this.min=i,this.max=r}setFromPoints(t,e){let i=1/0,r=-1/0;for(let o=0,s=e.length;o<s;o++){let a=e[o],c=t.dot(a);i=c<i?c:i,r=c>r?c:r}this.min=i,this.max=r}isSeparated(t){return this.min>t.max||t.min>this.max}};mn.prototype.setFromBox=(function(){let n=new L;return function(e,i){let r=i.min,o=i.max,s=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let u=0;u<=1;u++){n.x=r.x*c+o.x*(1-c),n.y=r.y*l+o.y*(1-l),n.z=r.z*u+o.z*(1-u);let f=e.dot(n);s=Math.min(f,s),a=Math.max(f,a)}this.min=s,this.max=a}})();var XL=(function(){let n=new mn;return function(e,i){let r=e.points,o=e.satAxes,s=e.satBounds,a=i.points,c=i.satAxes,l=i.satBounds;for(let u=0;u<3;u++){let f=s[u],h=o[u];if(n.setFromPoints(h,a),f.isSeparated(n))return!1}for(let u=0;u<3;u++){let f=l[u],h=c[u];if(n.setFromPoints(h,r),f.isSeparated(n))return!1}}})();var ty=(function(){let n=new L,t=new L,e=new L;return function(r,o,s){let a=r.start,c=n,l=o.start,u=t;e.subVectors(a,l),n.subVectors(r.end,r.start),t.subVectors(o.end,o.start);let f=e.dot(u),h=u.dot(c),d=u.dot(u),p=e.dot(c),x=c.dot(c)*d-h*h,g,_;x!==0?g=(f*h-p*d)/x:g=0,_=(f+g*h)/d,s.x=g,s.y=_}})(),Aa=(function(){let n=new dt,t=new L,e=new L;return function(r,o,s,a){ty(r,o,n);let c=n.x,l=n.y;if(c>=0&&c<=1&&l>=0&&l<=1){r.at(c,s),o.at(l,a);return}else if(c>=0&&c<=1){l<0?o.at(0,a):o.at(1,a),r.closestPointToPoint(a,!0,s);return}else if(l>=0&&l<=1){c<0?r.at(0,s):r.at(1,s),o.closestPointToPoint(s,!0,a);return}else{let u;c<0?u=r.start:u=r.end;let f;l<0?f=o.start:f=o.end;let h=t,d=e;if(r.closestPointToPoint(f,!0,t),o.closestPointToPoint(u,!0,e),h.distanceToSquared(f)<=d.distanceToSquared(u)){s.copy(h),a.copy(f);return}else{s.copy(u),a.copy(d);return}}}})(),l3=(function(){let n=new L,t=new L,e=new _r,i=new en;return function(o,s){let{radius:a,center:c}=o,{a:l,b:u,c:f}=s;if(i.start=l,i.end=u,i.closestPointToPoint(c,!0,n).distanceTo(c)<=a||(i.start=l,i.end=f,i.closestPointToPoint(c,!0,n).distanceTo(c)<=a)||(i.start=u,i.end=f,i.closestPointToPoint(c,!0,n).distanceTo(c)<=a))return!0;let m=s.getPlane(e);if(Math.abs(m.distanceToPoint(c))<=a){let g=m.projectPoint(c,t);if(s.containsPoint(g))return!0}return!1}})();var ey=["x","y","z"],Ri=1e-15,u3=Ri*Ri;function zn(n){return Math.abs(n)<Ri}var Ye=class extends Ke{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new L),this.satBounds=new Array(4).fill().map(()=>new mn),this.points=[this.a,this.b,this.c],this.plane=new _r,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new en,this.needsUpdate=!0}intersectsSphere(t){return l3(t,this)}update(){let t=this.a,e=this.b,i=this.c,r=this.points,o=this.satAxes,s=this.satBounds,a=o[0],c=s[0];this.getNormal(a),c.setFromPoints(a,r);let l=o[1],u=s[1];l.subVectors(t,e),u.setFromPoints(l,r);let f=o[2],h=s[2];f.subVectors(e,i),h.setFromPoints(f,r);let d=o[3],p=s[3];d.subVectors(i,t),p.setFromPoints(d,r);let m=l.length(),x=f.length(),g=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,m<Ri?x<Ri||g<Ri?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(i)):x<Ri?g<Ri?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):g<Ri&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(i),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};Ye.prototype.closestPointToSegment=(function(){let n=new L,t=new L,e=new en;return function(r,o=null,s=null){let{start:a,end:c}=r,l=this.points,u,f=1/0;for(let h=0;h<3;h++){let d=(h+1)%3;e.start.copy(l[h]),e.end.copy(l[d]),Aa(e,r,n,t),u=n.distanceToSquared(t),u<f&&(f=u,o&&o.copy(n),s&&s.copy(t))}return this.closestPointToPoint(a,n),u=a.distanceToSquared(n),u<f&&(f=u,o&&o.copy(n),s&&s.copy(a)),this.closestPointToPoint(c,n),u=c.distanceToSquared(n),u<f&&(f=u,o&&o.copy(n),s&&s.copy(c)),Math.sqrt(f)}})();Ye.prototype.intersectsTriangle=(function(){let n=new Ye,t=new mn,e=new mn,i=new L,r=new L,o=new L,s=new L,a=new en,c=new en,l=new L,u=new dt,f=new dt;function h(v,y,b,S){let M=i;!v.isDegenerateIntoPoint&&!v.isDegenerateIntoSegment?M.copy(v.plane.normal):M.copy(y.plane.normal);let T=v.satBounds,A=v.satAxes;for(let R=1;R<4;R++){let D=T[R],k=A[R];if(t.setFromPoints(k,y.points),D.isSeparated(t)||(s.copy(M).cross(k),t.setFromPoints(s,v.points),e.setFromPoints(s,y.points),t.isSeparated(e)))return!1}let E=y.satBounds,C=y.satAxes;for(let R=1;R<4;R++){let D=E[R],k=C[R];if(t.setFromPoints(k,v.points),D.isSeparated(t)||(s.crossVectors(M,k),t.setFromPoints(s,v.points),e.setFromPoints(s,y.points),t.isSeparated(e)))return!1}return b&&(S||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),b.start.set(0,0,0),b.end.set(0,0,0)),!0}function d(v,y,b,S,M,T,A,E,C,R,D){let k=A/(A-E);R.x=S+(M-S)*k,D.start.subVectors(y,v).multiplyScalar(k).add(v),k=A/(A-C),R.y=S+(T-S)*k,D.end.subVectors(b,v).multiplyScalar(k).add(v)}function p(v,y,b,S,M,T,A,E,C,R,D){if(M>0)d(v.c,v.a,v.b,S,y,b,C,A,E,R,D);else if(T>0)d(v.b,v.a,v.c,b,y,S,E,A,C,R,D);else if(E*C>0||A!=0)d(v.a,v.b,v.c,y,b,S,A,E,C,R,D);else if(E!=0)d(v.b,v.a,v.c,b,y,S,E,A,C,R,D);else if(C!=0)d(v.c,v.a,v.b,S,y,b,C,A,E,R,D);else return!0;return!1}function m(v,y,b,S){let M=y.degenerateSegment,T=v.plane.distanceToPoint(M.start),A=v.plane.distanceToPoint(M.end);return zn(T)?zn(A)?h(v,y,b,S):(b&&(b.start.copy(M.start),b.end.copy(M.start)),v.containsPoint(M.start)):zn(A)?(b&&(b.start.copy(M.end),b.end.copy(M.end)),v.containsPoint(M.end)):v.plane.intersectLine(M,i)!=null?(b&&(b.start.copy(i),b.end.copy(i)),v.containsPoint(i)):!1}function x(v,y,b){let S=y.a;return zn(v.plane.distanceToPoint(S))&&v.containsPoint(S)?(b&&(b.start.copy(S),b.end.copy(S)),!0):!1}function g(v,y,b){let S=v.degenerateSegment,M=y.a;return S.closestPointToPoint(M,!0,i),M.distanceToSquared(i)<u3?(b&&(b.start.copy(M),b.end.copy(M)),!0):!1}function _(v,y,b,S){if(v.isDegenerateIntoSegment)if(y.isDegenerateIntoSegment){let M=v.degenerateSegment,T=y.degenerateSegment,A=r,E=o;M.delta(A),T.delta(E);let C=i.subVectors(T.start,M.start),R=A.x*E.y-A.y*E.x;if(zn(R))return!1;let D=(C.x*E.y-C.y*E.x)/R,k=-(A.x*C.y-A.y*C.x)/R;if(D<0||D>1||k<0||k>1)return!1;let U=M.start.z+A.z*D,G=T.start.z+E.z*k;return zn(U-G)?(b&&(b.start.copy(M.start).addScaledVector(A,D),b.end.copy(M.start).addScaledVector(A,D)),!0):!1}else return y.isDegenerateIntoPoint?g(v,y,b):m(y,v,b,S);else{if(v.isDegenerateIntoPoint)return y.isDegenerateIntoPoint?y.a.distanceToSquared(v.a)<u3?(b&&(b.start.copy(v.a),b.end.copy(v.a)),!0):!1:y.isDegenerateIntoSegment?g(y,v,b):x(y,v,b);if(y.isDegenerateIntoPoint)return x(v,y,b);if(y.isDegenerateIntoSegment)return m(v,y,b,S)}}return function(y,b=null,S=!1){this.needsUpdate&&this.update(),y.isExtendedTriangle?y.needsUpdate&&y.update():(n.copy(y),n.update(),y=n);let M=_(this,y,b,S);if(M!==void 0)return M;let T=this.plane,A=y.plane,E=A.distanceToPoint(this.a),C=A.distanceToPoint(this.b),R=A.distanceToPoint(this.c);zn(E)&&(E=0),zn(C)&&(C=0),zn(R)&&(R=0);let D=E*C,k=E*R;if(D>0&&k>0)return!1;let U=T.distanceToPoint(y.a),G=T.distanceToPoint(y.b),Z=T.distanceToPoint(y.c);zn(U)&&(U=0),zn(G)&&(G=0),zn(Z)&&(Z=0);let ht=U*G,tt=U*Z;if(ht>0&&tt>0)return!1;r.copy(T.normal),o.copy(A.normal);let at=r.cross(o),et=0,nt=Math.abs(at.x),Q=Math.abs(at.y);Q>nt&&(nt=Q,et=1),Math.abs(at.z)>nt&&(et=2);let bt=ey[et],Ft=this.a[bt],Xt=this.b[bt],Ht=this.c[bt],Pt=y.a[bt],Vt=y.b[bt],ne=y.c[bt];if(p(this,Ft,Xt,Ht,D,k,E,C,R,u,a))return h(this,y,b,S);if(p(y,Pt,Vt,ne,ht,tt,U,G,Z,f,c))return h(this,y,b,S);if(u.y<u.x){let zt=u.y;u.y=u.x,u.x=zt,l.copy(a.start),a.start.copy(a.end),a.end.copy(l)}if(f.y<f.x){let zt=f.y;f.y=f.x,f.x=zt,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<f.x||f.y<u.x?!1:(b&&(f.x>u.x?b.start.copy(c.start):b.start.copy(a.start),f.y<u.y?b.end.copy(c.end):b.end.copy(a.end)),!0)}})();Ye.prototype.distanceToPoint=(function(){let n=new L;return function(e){return this.closestPointToPoint(e,n),e.distanceTo(n)}})();Ye.prototype.distanceToTriangle=(function(){let n=new L,t=new L,e=["a","b","c"],i=new en,r=new en;return function(s,a=null,c=null){let l=a||c?i:null;if(this.intersectsTriangle(s,l))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let u=1/0;for(let f=0;f<3;f++){let h,d=e[f],p=s[d];this.closestPointToPoint(p,n),h=p.distanceToSquared(n),h<u&&(u=h,a&&a.copy(n),c&&c.copy(p));let m=this[d];s.closestPointToPoint(m,n),h=m.distanceToSquared(n),h<u&&(u=h,a&&a.copy(m),c&&c.copy(n))}for(let f=0;f<3;f++){let h=e[f],d=e[(f+1)%3];i.set(this[h],this[d]);for(let p=0;p<3;p++){let m=e[p],x=e[(p+1)%3];r.set(s[m],s[x]),Aa(i,r,n,t);let g=n.distanceToSquared(t);g<u&&(u=g,a&&a.copy(n),c&&c.copy(t))}}return Math.sqrt(u)}})();var we=class{constructor(t,e,i){this.isOrientedBox=!0,this.min=new L,this.max=new L,this.matrix=new Dt,this.invMatrix=new Dt,this.points=new Array(8).fill().map(()=>new L),this.satAxes=new Array(3).fill().map(()=>new L),this.satBounds=new Array(3).fill().map(()=>new mn),this.alignedSatBounds=new Array(3).fill().map(()=>new mn),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),i&&this.matrix.copy(i)}set(t,e,i){this.min.copy(t),this.max.copy(e),this.matrix.copy(i),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};we.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,i=this.max,r=this.points;for(let l=0;l<=1;l++)for(let u=0;u<=1;u++)for(let f=0;f<=1;f++){let h=1*l|2*u|4*f,d=r[h];d.x=l?i.x:e.x,d.y=u?i.y:e.y,d.z=f?i.z:e.z,d.applyMatrix4(t)}let o=this.satBounds,s=this.satAxes,a=r[0];for(let l=0;l<3;l++){let u=s[l],f=o[l],h=1<<l,d=r[h];u.subVectors(a,d),f.setFromPoints(u,r)}let c=this.alignedSatBounds;c[0].setFromPointsField(r,"x"),c[1].setFromPointsField(r,"y"),c[2].setFromPointsField(r,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();we.prototype.intersectsBox=(function(){let n=new mn;return function(e){this.needsUpdate&&this.update();let i=e.min,r=e.max,o=this.satBounds,s=this.satAxes,a=this.alignedSatBounds;if(n.min=i.x,n.max=r.x,a[0].isSeparated(n)||(n.min=i.y,n.max=r.y,a[1].isSeparated(n))||(n.min=i.z,n.max=r.z,a[2].isSeparated(n)))return!1;for(let c=0;c<3;c++){let l=s[c],u=o[c];if(n.setFromBox(l,e),u.isSeparated(n))return!1}return!0}})();we.prototype.intersectsTriangle=(function(){let n=new Ye,t=new Array(3),e=new mn,i=new mn,r=new L;return function(s){this.needsUpdate&&this.update(),s.isExtendedTriangle?s.needsUpdate&&s.update():(n.copy(s),n.update(),s=n);let a=this.satBounds,c=this.satAxes;t[0]=s.a,t[1]=s.b,t[2]=s.c;for(let h=0;h<3;h++){let d=a[h],p=c[h];if(e.setFromPoints(p,t),d.isSeparated(e))return!1}let l=s.satBounds,u=s.satAxes,f=this.points;for(let h=0;h<3;h++){let d=l[h],p=u[h];if(e.setFromPoints(p,f),d.isSeparated(e))return!1}for(let h=0;h<3;h++){let d=c[h];for(let p=0;p<4;p++){let m=u[p];if(r.crossVectors(d,m),e.setFromPoints(r,t),i.setFromPoints(r,f),e.isSeparated(i))return!1}}return!0}})();we.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();we.prototype.distanceToPoint=(function(){let n=new L;return function(e){return this.closestPointToPoint(e,n),e.distanceTo(n)}})();we.prototype.distanceToBox=(function(){let n=["x","y","z"],t=new Array(12).fill().map(()=>new en),e=new Array(12).fill().map(()=>new en),i=new L,r=new L;return function(s,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(s))return(c||l)&&(s.getCenter(r),this.closestPointToPoint(r,i),s.closestPointToPoint(i,r),c&&c.copy(i),l&&l.copy(r)),0;let u=a*a,f=s.min,h=s.max,d=this.points,p=1/0;for(let x=0;x<8;x++){let g=d[x];r.copy(g).clamp(f,h);let _=g.distanceToSquared(r);if(_<p&&(p=_,c&&c.copy(g),l&&l.copy(r),_<u))return Math.sqrt(_)}let m=0;for(let x=0;x<3;x++)for(let g=0;g<=1;g++)for(let _=0;_<=1;_++){let v=(x+1)%3,y=(x+2)%3,b=g<<v|_<<y,S=1<<x|g<<v|_<<y,M=d[b],T=d[S];t[m].set(M,T);let E=n[x],C=n[v],R=n[y],D=e[m],k=D.start,U=D.end;k[E]=f[E],k[C]=g?f[C]:h[C],k[R]=_?f[R]:h[C],U[E]=h[E],U[C]=g?f[C]:h[C],U[R]=_?f[R]:h[C],m++}for(let x=0;x<=1;x++)for(let g=0;g<=1;g++)for(let _=0;_<=1;_++){r.x=x?h.x:f.x,r.y=g?h.y:f.y,r.z=_?h.z:f.z,this.closestPointToPoint(r,i);let v=r.distanceToSquared(i);if(v<p&&(p=v,c&&c.copy(i),l&&l.copy(r),v<u))return Math.sqrt(v)}for(let x=0;x<12;x++){let g=t[x];for(let _=0;_<12;_++){let v=e[_];Aa(g,v,i,r);let y=i.distanceToSquared(r);if(y<p&&(p=y,c&&c.copy(i),l&&l.copy(r),y<u))return Math.sqrt(y)}}return Math.sqrt(p)}})();var ir=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var nd=class extends ir{constructor(){super(()=>new Ye)}},sn=new nd;var id=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=i=>{e&&t.push(e),e=i,this.float32Array=new Float32Array(i),this.uint16Array=new Uint16Array(i),this.uint32Array=new Uint32Array(i)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},re=new id;var rr,Jo,Ko=[],p1=new ir(()=>new Yt);function f3(n,t,e,i,r,o){rr=p1.getPrimitive(),Jo=p1.getPrimitive(),Ko.push(rr,Jo),re.setBuffer(n._roots[t]);let s=rd(0,n.geometry,e,i,r,o);re.clearBuffer(),p1.releasePrimitive(rr),p1.releasePrimitive(Jo),Ko.pop(),Ko.pop();let a=Ko.length;return a>0&&(Jo=Ko[a-1],rr=Ko[a-2]),s}function rd(n,t,e,i,r=null,o=0,s=0){let{float32Array:a,uint16Array:c,uint32Array:l}=re,u=n*2;if(be(u,c)){let h=Ae(n,l),d=Le(u,c);return he(n,a,rr),i(h,d,!1,s,o+n,rr)}else{let E=function(R){let{uint16Array:D,uint32Array:k}=re,U=R*2;for(;!be(U,D);)R=We(R),U=R*2;return Ae(R,k)},C=function(R){let{uint16Array:D,uint32Array:k}=re,U=R*2;for(;!be(U,D);)R=$e(R,k),U=R*2;return Ae(R,k)+Le(U,D)},h=We(n),d=$e(n,l),p=h,m=d,x,g,_,v;if(r&&(_=rr,v=Jo,he(p,a,_),he(m,a,v),x=r(_),g=r(v),g<x)){p=d,m=h;let R=x;x=g,g=R,_=v}_||(_=rr,he(p,a,_));let y=be(p*2,c),b=e(_,y,x,s+1,o+p),S;if(b===2){let R=E(p),k=C(p)-R;S=i(R,k,!0,s+1,o+p,_)}else S=b&&rd(p,t,e,i,r,o,s+1);if(S)return!0;v=Jo,he(m,a,v);let M=be(m*2,c),T=e(v,M,g,s+1,o+m),A;if(T===2){let R=E(m),k=C(m)-R;A=i(R,k,!0,s+1,o+m,v)}else A=T&&rd(m,t,e,i,r,o,s+1);return!!A}}var Ea=new L,sd=new L;function h3(n,t,e={},i=0,r=1/0){let o=i*i,s=r*r,a=1/0,c=null;if(n.shapecast({boundsTraverseOrder:u=>(Ea.copy(t).clamp(u.min,u.max),Ea.distanceToSquared(t)),intersectsBounds:(u,f,h)=>h<a&&h<s,intersectsTriangle:(u,f)=>{u.closestPointToPoint(t,Ea);let h=t.distanceToSquared(Ea);return h<a&&(sd.copy(Ea),a=h,c=f),h<o}}),a===1/0)return null;let l=Math.sqrt(a);return e.point?e.point.copy(sd):e.point=sd.clone(),e.distance=l,e.faceIndex=c,e}var m1=parseInt("180")>=169,iy=parseInt("180")<=161,Wr=new L,$r=new L,Xr=new L,g1=new dt,x1=new dt,y1=new dt,d3=new L,p3=new L,m3=new L,Ca=new L;function ry(n,t,e,i,r,o,s,a){let c;if(o===Yc?c=n.intersectTriangle(i,e,t,!0,r):c=n.intersectTriangle(t,e,i,o!==ju,r),c===null)return null;let l=n.origin.distanceTo(r);return l<s||l>a?null:{distance:l,point:r.clone()}}function oy(n,t,e,i,r,o,s,a,c,l,u){Wr.fromBufferAttribute(t,o),$r.fromBufferAttribute(t,s),Xr.fromBufferAttribute(t,a);let f=ry(n,Wr,$r,Xr,Ca,c,l,u);if(f){if(i){g1.fromBufferAttribute(i,o),x1.fromBufferAttribute(i,s),y1.fromBufferAttribute(i,a),f.uv=new dt;let d=Ke.getInterpolation(Ca,Wr,$r,Xr,g1,x1,y1,f.uv);m1||(f.uv=d)}if(r){g1.fromBufferAttribute(r,o),x1.fromBufferAttribute(r,s),y1.fromBufferAttribute(r,a),f.uv1=new dt;let d=Ke.getInterpolation(Ca,Wr,$r,Xr,g1,x1,y1,f.uv1);m1||(f.uv1=d),iy&&(f.uv2=f.uv1)}if(e){d3.fromBufferAttribute(e,o),p3.fromBufferAttribute(e,s),m3.fromBufferAttribute(e,a),f.normal=new L;let d=Ke.getInterpolation(Ca,Wr,$r,Xr,d3,p3,m3,f.normal);f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1),m1||(f.normal=d)}let h={a:o,b:s,c:a,normal:new L,materialIndex:0};if(Ke.getNormal(Wr,$r,Xr,h.normal),f.face=h,f.faceIndex=o,m1){let d=new L;Ke.getBarycoord(Ca,Wr,$r,Xr,d),f.barycoord=d}}return f}function Qo(n,t,e,i,r,o,s){let a=i*3,c=a+0,l=a+1,u=a+2,f=n.index;n.index&&(c=f.getX(c),l=f.getX(l),u=f.getX(u));let{position:h,normal:d,uv:p,uv1:m}=n.attributes,x=oy(e,h,d,p,m,c,l,u,t,o,s);return x?(x.faceIndex=i,r&&r.push(x),x):null}function de(n,t,e,i){let r=n.a,o=n.b,s=n.c,a=t,c=t+1,l=t+2;e&&(a=e.getX(a),c=e.getX(c),l=e.getX(l)),r.x=i.getX(a),r.y=i.getY(a),r.z=i.getZ(a),o.x=i.getX(c),o.y=i.getY(c),o.z=i.getZ(c),s.x=i.getX(l),s.y=i.getY(l),s.z=i.getZ(l)}function g3(n,t,e,i,r,o,s,a){let{geometry:c,_indirectBuffer:l}=n;for(let u=i,f=i+r;u<f;u++)Qo(c,t,e,u,o,s,a)}function x3(n,t,e,i,r,o,s){let{geometry:a,_indirectBuffer:c}=n,l=1/0,u=null;for(let f=i,h=i+r;f<h;f++){let d;d=Qo(a,t,e,f,null,o,s),d&&d.distance<l&&(u=d,l=d.distance)}return u}function y3(n,t,e,i,r,o,s){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=n,f=t+n;u<f;u++){let h;if(h=u,de(s,h*3,c,l),s.needsUpdate=!0,i(s,h,r,o))return!0}return!1}function v3(n,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=n.geometry,i=e.index?e.index.array:null,r=e.attributes.position,o,s,a,c,l=0,u=n._roots;for(let h=0,d=u.length;h<d;h++)o=u[h],s=new Uint32Array(o),a=new Uint16Array(o),c=new Float32Array(o),f(0,l),l+=o.byteLength;function f(h,d,p=!1){let m=h*2;if(a[m+15]===65535){let g=s[h+6],_=a[m+14],v=1/0,y=1/0,b=1/0,S=-1/0,M=-1/0,T=-1/0;for(let A=3*g,E=3*(g+_);A<E;A++){let C=i[A],R=r.getX(C),D=r.getY(C),k=r.getZ(C);R<v&&(v=R),R>S&&(S=R),D<y&&(y=D),D>M&&(M=D),k<b&&(b=k),k>T&&(T=k)}return c[h+0]!==v||c[h+1]!==y||c[h+2]!==b||c[h+3]!==S||c[h+4]!==M||c[h+5]!==T?(c[h+0]=v,c[h+1]=y,c[h+2]=b,c[h+3]=S,c[h+4]=M,c[h+5]=T,!0):!1}else{let g=h+8,_=s[h+6],v=g+d,y=_+d,b=p,S=!1,M=!1;t?b||(S=t.has(v),M=t.has(y),b=!S&&!M):(S=!0,M=!0);let T=b||S,A=b||M,E=!1;T&&(E=f(g,d,b));let C=!1;A&&(C=f(_,d,b));let R=E||C;if(R)for(let D=0;D<3;D++){let k=g+D,U=_+D,G=c[k],Z=c[k+3],ht=c[U],tt=c[U+3];c[h+D]=G<ht?G:ht,c[h+D+3]=Z>tt?Z:tt}return R}}}function Hn(n,t,e,i,r){let o,s,a,c,l,u,f=1/e.direction.x,h=1/e.direction.y,d=1/e.direction.z,p=e.origin.x,m=e.origin.y,x=e.origin.z,g=t[n],_=t[n+3],v=t[n+1],y=t[n+3+1],b=t[n+2],S=t[n+3+2];return f>=0?(o=(g-p)*f,s=(_-p)*f):(o=(_-p)*f,s=(g-p)*f),h>=0?(a=(v-m)*h,c=(y-m)*h):(a=(y-m)*h,c=(v-m)*h),o>c||a>s||((a>o||isNaN(o))&&(o=a),(c<s||isNaN(s))&&(s=c),d>=0?(l=(b-x)*d,u=(S-x)*d):(l=(S-x)*d,u=(b-x)*d),o>u||l>s)?!1:((l>o||o!==o)&&(o=l),(u<s||s!==s)&&(s=u),o<=r&&s>=i)}function _3(n,t,e,i,r,o,s,a){let{geometry:c,_indirectBuffer:l}=n;for(let u=i,f=i+r;u<f;u++){let h=l?l[u]:u;Qo(c,t,e,h,o,s,a)}}function b3(n,t,e,i,r,o,s){let{geometry:a,_indirectBuffer:c}=n,l=1/0,u=null;for(let f=i,h=i+r;f<h;f++){let d;d=Qo(a,t,e,c?c[f]:f,null,o,s),d&&d.distance<l&&(u=d,l=d.distance)}return u}function M3(n,t,e,i,r,o,s){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=n,f=t+n;u<f;u++){let h;if(h=e.resolveTriangleIndex(u),de(s,h*3,c,l),s.needsUpdate=!0,i(s,h,r,o))return!0}return!1}function w3(n,t,e,i,r,o,s){re.setBuffer(n._roots[t]),ad(0,n,e,i,r,o,s),re.clearBuffer()}function ad(n,t,e,i,r,o,s){let{float32Array:a,uint16Array:c,uint32Array:l}=re,u=n*2;if(be(u,c)){let h=Ae(n,l),d=Le(u,c);g3(t,e,i,h,d,r,o,s)}else{let h=We(n);Hn(h,a,i,o,s)&&ad(h,t,e,i,r,o,s);let d=$e(n,l);Hn(d,a,i,o,s)&&ad(d,t,e,i,r,o,s)}}var sy=["x","y","z"];function S3(n,t,e,i,r,o){re.setBuffer(n._roots[t]);let s=cd(0,n,e,i,r,o);return re.clearBuffer(),s}function cd(n,t,e,i,r,o){let{float32Array:s,uint16Array:a,uint32Array:c}=re,l=n*2;if(be(l,a)){let f=Ae(n,c),h=Le(l,a);return x3(t,e,i,f,h,r,o)}else{let f=u1(n,c),h=sy[f],p=i.direction[h]>=0,m,x;p?(m=We(n),x=$e(n,c)):(m=$e(n,c),x=We(n));let _=Hn(m,s,i,r,o)?cd(m,t,e,i,r,o):null;if(_){let b=_.point[h];if(p?b<=s[x+f]:b>=s[x+f+3])return _}let y=Hn(x,s,i,r,o)?cd(x,t,e,i,r,o):null;return _&&y?_.distance<=y.distance?_:y:_||y||null}}var v1=new Yt,ts=new Ye,es=new Ye,Ra=new Dt,T3=new we,_1=new we;function A3(n,t,e,i){re.setBuffer(n._roots[t]);let r=ld(0,n,e,i);return re.clearBuffer(),r}function ld(n,t,e,i,r=null){let{float32Array:o,uint16Array:s,uint32Array:a}=re,c=n*2;if(r===null&&(e.boundingBox||e.computeBoundingBox(),T3.set(e.boundingBox.min,e.boundingBox.max,i),r=T3),be(c,s)){let u=t.geometry,f=u.index,h=u.attributes.position,d=e.index,p=e.attributes.position,m=Ae(n,a),x=Le(c,s);if(Ra.copy(i).invert(),e.boundsTree)return he(n,o,_1),_1.matrix.copy(Ra),_1.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:_=>_1.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(i),_.b.applyMatrix4(i),_.c.applyMatrix4(i),_.needsUpdate=!0;for(let v=m*3,y=(x+m)*3;v<y;v+=3)if(de(es,v,f,h),es.needsUpdate=!0,_.intersectsTriangle(es))return!0;return!1}});{let g=pn(e);for(let _=m*3,v=(x+m)*3;_<v;_+=3){de(ts,_,f,h),ts.a.applyMatrix4(Ra),ts.b.applyMatrix4(Ra),ts.c.applyMatrix4(Ra),ts.needsUpdate=!0;for(let y=0,b=g*3;y<b;y+=3)if(de(es,y,d,p),es.needsUpdate=!0,ts.intersectsTriangle(es))return!0}}}else{let u=n+8,f=a[n+6];return he(u,o,v1),!!(r.intersectsBox(v1)&&ld(u,t,e,i,r)||(he(f,o,v1),r.intersectsBox(v1)&&ld(f,t,e,i,r)))}}var b1=new Dt,ud=new we,Ia=new we,ay=new L,cy=new L,ly=new L,uy=new L;function E3(n,t,e,i={},r={},o=0,s=1/0){t.boundingBox||t.computeBoundingBox(),ud.set(t.boundingBox.min,t.boundingBox.max,e),ud.needsUpdate=!0;let a=n.geometry,c=a.attributes.position,l=a.index,u=t.attributes.position,f=t.index,h=sn.getPrimitive(),d=sn.getPrimitive(),p=ay,m=cy,x=null,g=null;r&&(x=ly,g=uy);let _=1/0,v=null,y=null;return b1.copy(e).invert(),Ia.matrix.copy(b1),n.shapecast({boundsTraverseOrder:b=>ud.distanceToBox(b),intersectsBounds:(b,S,M)=>M<_&&M<s?(S&&(Ia.min.copy(b.min),Ia.max.copy(b.max),Ia.needsUpdate=!0),!0):!1,intersectsRange:(b,S)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:T=>Ia.distanceToBox(T),intersectsBounds:(T,A,E)=>E<_&&E<s,intersectsRange:(T,A)=>{for(let E=T,C=T+A;E<C;E++){de(d,3*E,f,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let R=b,D=b+S;R<D;R++){de(h,3*R,l,c),h.needsUpdate=!0;let k=h.distanceToTriangle(d,p,x);if(k<_&&(m.copy(p),g&&g.copy(x),_=k,v=R,y=E),k<o)return!0}}}});{let M=pn(t);for(let T=0,A=M;T<A;T++){de(d,3*T,f,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let E=b,C=b+S;E<C;E++){de(h,3*E,l,c),h.needsUpdate=!0;let R=h.distanceToTriangle(d,p,x);if(R<_&&(m.copy(p),g&&g.copy(x),_=R,v=E,y=T),R<o)return!0}}}}}),sn.releasePrimitive(h),sn.releasePrimitive(d),_===1/0?null:(i.point?i.point.copy(m):i.point=m.clone(),i.distance=_,i.faceIndex=v,r&&(r.point?r.point.copy(g):r.point=g.clone(),r.point.applyMatrix4(b1),m.applyMatrix4(b1),r.distance=m.sub(r.point).length(),r.faceIndex=y),i)}function C3(n,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=n.geometry,i=e.index?e.index.array:null,r=e.attributes.position,o,s,a,c,l=0,u=n._roots;for(let h=0,d=u.length;h<d;h++)o=u[h],s=new Uint32Array(o),a=new Uint16Array(o),c=new Float32Array(o),f(0,l),l+=o.byteLength;function f(h,d,p=!1){let m=h*2;if(a[m+15]===65535){let g=s[h+6],_=a[m+14],v=1/0,y=1/0,b=1/0,S=-1/0,M=-1/0,T=-1/0;for(let A=g,E=g+_;A<E;A++){let C=3*n.resolveTriangleIndex(A);for(let R=0;R<3;R++){let D=C+R;D=i?i[D]:D;let k=r.getX(D),U=r.getY(D),G=r.getZ(D);k<v&&(v=k),k>S&&(S=k),U<y&&(y=U),U>M&&(M=U),G<b&&(b=G),G>T&&(T=G)}}return c[h+0]!==v||c[h+1]!==y||c[h+2]!==b||c[h+3]!==S||c[h+4]!==M||c[h+5]!==T?(c[h+0]=v,c[h+1]=y,c[h+2]=b,c[h+3]=S,c[h+4]=M,c[h+5]=T,!0):!1}else{let g=h+8,_=s[h+6],v=g+d,y=_+d,b=p,S=!1,M=!1;t?b||(S=t.has(v),M=t.has(y),b=!S&&!M):(S=!0,M=!0);let T=b||S,A=b||M,E=!1;T&&(E=f(g,d,b));let C=!1;A&&(C=f(_,d,b));let R=E||C;if(R)for(let D=0;D<3;D++){let k=g+D,U=_+D,G=c[k],Z=c[k+3],ht=c[U],tt=c[U+3];c[h+D]=G<ht?G:ht,c[h+D+3]=Z>tt?Z:tt}return R}}}function R3(n,t,e,i,r,o,s){re.setBuffer(n._roots[t]),fd(0,n,e,i,r,o,s),re.clearBuffer()}function fd(n,t,e,i,r,o,s){let{float32Array:a,uint16Array:c,uint32Array:l}=re,u=n*2;if(be(u,c)){let h=Ae(n,l),d=Le(u,c);_3(t,e,i,h,d,r,o,s)}else{let h=We(n);Hn(h,a,i,o,s)&&fd(h,t,e,i,r,o,s);let d=$e(n,l);Hn(d,a,i,o,s)&&fd(d,t,e,i,r,o,s)}}var fy=["x","y","z"];function I3(n,t,e,i,r,o){re.setBuffer(n._roots[t]);let s=hd(0,n,e,i,r,o);return re.clearBuffer(),s}function hd(n,t,e,i,r,o){let{float32Array:s,uint16Array:a,uint32Array:c}=re,l=n*2;if(be(l,a)){let f=Ae(n,c),h=Le(l,a);return b3(t,e,i,f,h,r,o)}else{let f=u1(n,c),h=fy[f],p=i.direction[h]>=0,m,x;p?(m=We(n),x=$e(n,c)):(m=$e(n,c),x=We(n));let _=Hn(m,s,i,r,o)?hd(m,t,e,i,r,o):null;if(_){let b=_.point[h];if(p?b<=s[x+f]:b>=s[x+f+3])return _}let y=Hn(x,s,i,r,o)?hd(x,t,e,i,r,o):null;return _&&y?_.distance<=y.distance?_:y:_||y||null}}var M1=new Yt,ns=new Ye,is=new Ye,Pa=new Dt,P3=new we,w1=new we;function D3(n,t,e,i){re.setBuffer(n._roots[t]);let r=dd(0,n,e,i);return re.clearBuffer(),r}function dd(n,t,e,i,r=null){let{float32Array:o,uint16Array:s,uint32Array:a}=re,c=n*2;if(r===null&&(e.boundingBox||e.computeBoundingBox(),P3.set(e.boundingBox.min,e.boundingBox.max,i),r=P3),be(c,s)){let u=t.geometry,f=u.index,h=u.attributes.position,d=e.index,p=e.attributes.position,m=Ae(n,a),x=Le(c,s);if(Pa.copy(i).invert(),e.boundsTree)return he(n,o,w1),w1.matrix.copy(Pa),w1.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:_=>w1.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(i),_.b.applyMatrix4(i),_.c.applyMatrix4(i),_.needsUpdate=!0;for(let v=m,y=x+m;v<y;v++)if(de(is,3*t.resolveTriangleIndex(v),f,h),is.needsUpdate=!0,_.intersectsTriangle(is))return!0;return!1}});{let g=pn(e);for(let _=m,v=x+m;_<v;_++){let y=t.resolveTriangleIndex(_);de(ns,3*y,f,h),ns.a.applyMatrix4(Pa),ns.b.applyMatrix4(Pa),ns.c.applyMatrix4(Pa),ns.needsUpdate=!0;for(let b=0,S=g*3;b<S;b+=3)if(de(is,b,d,p),is.needsUpdate=!0,ns.intersectsTriangle(is))return!0}}}else{let u=n+8,f=a[n+6];return he(u,o,M1),!!(r.intersectsBox(M1)&&dd(u,t,e,i,r)||(he(f,o,M1),r.intersectsBox(M1)&&dd(f,t,e,i,r)))}}var S1=new Dt,pd=new we,Da=new we,hy=new L,dy=new L,py=new L,my=new L;function k3(n,t,e,i={},r={},o=0,s=1/0){t.boundingBox||t.computeBoundingBox(),pd.set(t.boundingBox.min,t.boundingBox.max,e),pd.needsUpdate=!0;let a=n.geometry,c=a.attributes.position,l=a.index,u=t.attributes.position,f=t.index,h=sn.getPrimitive(),d=sn.getPrimitive(),p=hy,m=dy,x=null,g=null;r&&(x=py,g=my);let _=1/0,v=null,y=null;return S1.copy(e).invert(),Da.matrix.copy(S1),n.shapecast({boundsTraverseOrder:b=>pd.distanceToBox(b),intersectsBounds:(b,S,M)=>M<_&&M<s?(S&&(Da.min.copy(b.min),Da.max.copy(b.max),Da.needsUpdate=!0),!0):!1,intersectsRange:(b,S)=>{if(t.boundsTree){let M=t.boundsTree;return M.shapecast({boundsTraverseOrder:T=>Da.distanceToBox(T),intersectsBounds:(T,A,E)=>E<_&&E<s,intersectsRange:(T,A)=>{for(let E=T,C=T+A;E<C;E++){let R=M.resolveTriangleIndex(E);de(d,3*R,f,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let D=b,k=b+S;D<k;D++){let U=n.resolveTriangleIndex(D);de(h,3*U,l,c),h.needsUpdate=!0;let G=h.distanceToTriangle(d,p,x);if(G<_&&(m.copy(p),g&&g.copy(x),_=G,v=D,y=E),G<o)return!0}}}})}else{let M=pn(t);for(let T=0,A=M;T<A;T++){de(d,3*T,f,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let E=b,C=b+S;E<C;E++){let R=n.resolveTriangleIndex(E);de(h,3*R,l,c),h.needsUpdate=!0;let D=h.distanceToTriangle(d,p,x);if(D<_&&(m.copy(p),g&&g.copy(x),_=D,v=E,y=T),D<o)return!0}}}}}),sn.releasePrimitive(h),sn.releasePrimitive(d),_===1/0?null:(i.point?i.point.copy(m):i.point=m.clone(),i.distance=_,i.faceIndex=v,r&&(r.point?r.point.copy(g):r.point=g.clone(),r.point.applyMatrix4(S1),m.applyMatrix4(S1),r.distance=m.sub(r.point).length(),r.faceIndex=y),i)}function L3(){return typeof SharedArrayBuffer<"u"}var ka=new re.constructor,T1=new re.constructor,or=new ir(()=>new Yt),rs=new Yt,os=new Yt,md=new Yt,gd=new Yt,xd=!1;function F3(n,t,e,i){if(xd)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");xd=!0;let r=n._roots,o=t._roots,s,a=0,c=0,l=new Dt().copy(e).invert();for(let u=0,f=r.length;u<f;u++){ka.setBuffer(r[u]),c=0;let h=or.getPrimitive();he(0,ka.float32Array,h),h.applyMatrix4(l);for(let d=0,p=o.length;d<p&&(T1.setBuffer(o[d]),s=Qn(0,0,e,l,i,a,c,0,0,h),T1.clearBuffer(),c+=o[d].length,!s);d++);if(or.releasePrimitive(h),ka.clearBuffer(),a+=r[u].length,s)break}return xd=!1,s}function Qn(n,t,e,i,r,o=0,s=0,a=0,c=0,l=null,u=!1){let f,h;u?(f=T1,h=ka):(f=ka,h=T1);let d=f.float32Array,p=f.uint32Array,m=f.uint16Array,x=h.float32Array,g=h.uint32Array,_=h.uint16Array,v=n*2,y=t*2,b=be(v,m),S=be(y,_),M=!1;if(S&&b)u?M=r(Ae(t,g),Le(t*2,_),Ae(n,p),Le(n*2,m),c,s+t,a,o+n):M=r(Ae(n,p),Le(n*2,m),Ae(t,g),Le(t*2,_),a,o+n,c,s+t);else if(S){let T=or.getPrimitive();he(t,x,T),T.applyMatrix4(e);let A=We(n),E=$e(n,p);he(A,d,rs),he(E,d,os);let C=T.intersectsBox(rs),R=T.intersectsBox(os);M=C&&Qn(t,A,i,e,r,s,o,c,a+1,T,!u)||R&&Qn(t,E,i,e,r,s,o,c,a+1,T,!u),or.releasePrimitive(T)}else{let T=We(t),A=$e(t,g);he(T,x,md),he(A,x,gd);let E=l.intersectsBox(md),C=l.intersectsBox(gd);if(E&&C)M=Qn(n,T,e,i,r,o,s,a,c+1,l,u)||Qn(n,A,e,i,r,o,s,a,c+1,l,u);else if(E)if(b)M=Qn(n,T,e,i,r,o,s,a,c+1,l,u);else{let R=or.getPrimitive();R.copy(md).applyMatrix4(e);let D=We(n),k=$e(n,p);he(D,d,rs),he(k,d,os);let U=R.intersectsBox(rs),G=R.intersectsBox(os);M=U&&Qn(T,D,i,e,r,s,o,c,a+1,R,!u)||G&&Qn(T,k,i,e,r,s,o,c,a+1,R,!u),or.releasePrimitive(R)}else if(C)if(b)M=Qn(n,A,e,i,r,o,s,a,c+1,l,u);else{let R=or.getPrimitive();R.copy(gd).applyMatrix4(e);let D=We(n),k=$e(n,p);he(D,d,rs),he(k,d,os);let U=R.intersectsBox(rs),G=R.intersectsBox(os);M=U&&Qn(A,D,i,e,r,s,o,c,a+1,R,!u)||G&&Qn(A,k,i,e,r,s,o,c,a+1,R,!u),or.releasePrimitive(R)}}return M}var A1=new we,U3=new Yt,gy={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},La=class n{static serialize(t,e={}){e={cloneBuffers:!0,...e};let i=t.geometry,r=t._roots,o=t._indirectBuffer,s=i.getIndex(),a;return e.cloneBuffers?a={roots:r.map(c=>c.slice()),index:s?s.array.slice():null,indirectBuffer:o?o.slice():null}:a={roots:r,index:s?s.array:null,indirectBuffer:o},a}static deserialize(t,e,i={}){i={setIndex:!0,indirect:!!t.indirectBuffer,...i};let{index:r,roots:o,indirectBuffer:s}=t,a=new n(e,{...i,[a1]:!0});if(a._roots=o,a._indirectBuffer=s||null,i.setIndex){let c=e.getIndex();if(c===null){let l=new Se(t.index,1,!1);e.setIndex(l)}else c.array!==r&&(c.array.set(r),c.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(e=Object.assign({...gy,[a1]:!1},e),e.useSharedArrayBuffer&&!L3())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=t,this._roots=null,this._indirectBuffer=null,e[a1]||(c3(this,e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new Yt))),this.resolveTriangleIndex=e.indirect?i=>this._indirectBuffer[i]:i=>i}refit(t=null){return(this.indirect?C3:v3)(this,t)}traverse(t,e=0){let i=this._roots[e],r=new Uint32Array(i),o=new Uint16Array(i);s(0);function s(a,c=0){let l=a*2,u=o[l+15]===65535;if(u){let f=r[a+6],h=o[l+14];t(c,u,new Float32Array(i,a*4,6),f,h)}else{let f=a+32/4,h=r[a+6],d=r[a+7];t(c,u,new Float32Array(i,a*4,6),d)||(s(f,c+1),s(h,c+1))}}}raycast(t,e=yr,i=0,r=1/0){let o=this._roots,s=this.geometry,a=[],c=e.isMaterial,l=Array.isArray(e),u=s.groups,f=c?e.side:e,h=this.indirect?R3:w3;for(let d=0,p=o.length;d<p;d++){let m=l?e[u[d].materialIndex].side:f,x=a.length;if(h(this,d,m,t,a,i,r),l){let g=u[d].materialIndex;for(let _=x,v=a.length;_<v;_++)a[_].face.materialIndex=g}}return a}raycastFirst(t,e=yr,i=0,r=1/0){let o=this._roots,s=this.geometry,a=e.isMaterial,c=Array.isArray(e),l=null,u=s.groups,f=a?e.side:e,h=this.indirect?I3:S3;for(let d=0,p=o.length;d<p;d++){let m=c?e[u[d].materialIndex].side:f,x=h(this,d,m,t,i,r);x!=null&&(l==null||x.distance<l.distance)&&(l=x,c&&(x.face.materialIndex=u[d].materialIndex))}return l}intersectsGeometry(t,e){let i=!1,r=this._roots,o=this.indirect?D3:A3;for(let s=0,a=r.length;s<a&&(i=o(this,s,t,e),!i);s++);return i}shapecast(t){let e=sn.getPrimitive(),i=this.indirect?M3:y3,{boundsTraverseOrder:r,intersectsBounds:o,intersectsRange:s,intersectsTriangle:a}=t;if(s&&a){let f=s;s=(h,d,p,m,x)=>f(h,d,p,m,x)?!0:i(h,d,this,a,p,m,e)}else s||(a?s=(f,h,d,p)=>i(f,h,this,a,d,p,e):s=(f,h,d)=>d);let c=!1,l=0,u=this._roots;for(let f=0,h=u.length;f<h;f++){let d=u[f];if(c=f3(this,f,o,s,r,l),c)break;l+=d.byteLength}return sn.releasePrimitive(e),c}bvhcast(t,e,i){let{intersectsRanges:r,intersectsTriangles:o}=i,s=sn.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?p=>{let m=this.resolveTriangleIndex(p);de(s,m*3,a,c)}:p=>{de(s,p*3,a,c)},u=sn.getPrimitive(),f=t.geometry.index,h=t.geometry.attributes.position,d=t.indirect?p=>{let m=t.resolveTriangleIndex(p);de(u,m*3,f,h)}:p=>{de(u,p*3,f,h)};if(o){let p=(m,x,g,_,v,y,b,S)=>{for(let M=g,T=g+_;M<T;M++){d(M),u.a.applyMatrix4(e),u.b.applyMatrix4(e),u.c.applyMatrix4(e),u.needsUpdate=!0;for(let A=m,E=m+x;A<E;A++)if(l(A),s.needsUpdate=!0,o(s,u,A,M,v,y,b,S))return!0}return!1};if(r){let m=r;r=function(x,g,_,v,y,b,S,M){return m(x,g,_,v,y,b,S,M)?!0:p(x,g,_,v,y,b,S,M)}}else r=p}return F3(this,t,e,r)}intersectsBox(t,e){return A1.set(t.min,t.max,e),A1.needsUpdate=!0,this.shapecast({intersectsBounds:i=>A1.intersectsBox(i),intersectsTriangle:i=>A1.intersectsTriangle(i)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,i={},r={},o=0,s=1/0){return(this.indirect?k3:E3)(this,t,e,i,r,o,s)}closestPointToPoint(t,e={},i=0,r=1/0){return h3(this,t,e,i,r)}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(i=>{he(0,new Float32Array(i),U3),t.union(U3)}),t}};var N3=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`;var B3=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int ptr = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( ptr > - 1 && ptr < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ ptr ];
		ptr --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			ptr ++;
			stack[ ptr ] = c2;

			ptr ++;
			stack[ ptr ] = c1;

		}

	}

	return found;

}
`;var UN=`
	${N3}
	${B3}
`;var O3=new WeakMap;function yy(n){let t=O3.get(n.node);return t||(t={p:n,world:new Dt,box:new Yt,seen:new WeakMap},O3.set(n.node,t)),t}function z3(n){if(n.mesh)return n.mesh;let t=new se,e=n.p.node.children.map(o=>o.geometry.attributes.position.array),i=new Float32Array(e.reduce((o,s)=>o+s.length,0)),r=0;for(let o of e)i.set(o,r),r+=o.length;return t.setAttribute("position",new Se(i,3)),t.boundsTree=new La(t,{maxLeafTris:10}),n.mesh=t}function vy(n,t){for(let e=0;e<16;e++)if(Math.abs(n.elements[e]-t.elements[e])>1e-11)return!1;return!0}var ss=new Dt,_y=new Yt;function by(n,t){if(!n.box.intersectsBox(t.box))return!1;ss.copy(n.world).invert().multiply(t.world);let e=n.seen.get(t);if(e&&vy(e.pose,ss))return e.contact;if(!_y.copy(t.p.box).applyMatrix4(ss).intersectsBox(n.p.box))return!1;let i=z3(n).boundsTree.intersectsGeometry(z3(t),ss);return e?(e.pose.copy(ss),e.contact=i):n.seen.set(t,{pose:ss.clone(),contact:i}),i}function My(n,t){if(n.box.intersectsBox(t.box)){for(let e of n.parts)if(e.box.intersectsBox(t.box)){for(let i of t.parts)if(by(e,i))return[e.p,i.p]}}}function G3(n){let t=[];for(let e of un){if(e.extra&&!e.gear||e.gear&&!n.arms.includes(e.key))continue;let i=()=>({name:e.key,parts:[],box:new Yt,moving:e.gear||e.key.endsWith("-arm")}),r=i(),o=e.key==="sabers"?i():null;for(let s of e.parts){if(s.support)continue;let a=yy(s);if(!n.place(a.world,s))continue;let c=o&&s.index===2?o:r;c.box.union(a.box.copy(s.box).applyMatrix4(a.world)),c.parts.push(a)}t.push(r),o&&t.push(o)}for(let e=t.length-1;e>0;e--){let i=t[e];for(let r=e-1;r>=0;r--){let o=t[r];if(!i.moving&&!o.moving)continue;let s=My(i,o);if(s)return s}}}var as=new Map,H3;function wy(n,t,e){if(!e)return null;let i=Object.keys(n).filter(r=>n[r]!==t[r]);return{moves:t,pair:e.map(r=>Ot[r]),changed:i}}function E1(n,t,e){let i=n?.[t];if(i){if(e[t]<i[0])return e[t]=i[0],i[2];if(e[t]>i[1])return e[t]=i[1],i[3]}}function Sy(n,t,e,i){let r;return n.carry==="hand"&&(r=E1(e,"rightHand",i),n.weapon==="dual"&&(r=E1(e,"leftHand",i)||r)),n.weapon==="bazooka"&&n.carry==="hand"&&!t.some(o=>/^right(Arm|Pitch|Out|Twist|Shoulder|Lean|Wrist|Tilt)$|^bazGrip$/.test(o))&&(r=E1(e,"rightElbow",i)||r),r}var V3=/^(right|left)(Arm|Elbow|Tilt|Twist|Wrist|Shoulder|Hand|Lean|Out|Pitch|Index|Grip)$/;function Ty(n,t,e){let i=t(n);if(!i)return;let r=Object.keys(n).filter(h=>n[h]!==(e[h]??0)),o=new Set;for(let h of i){let d=h.group;(d==="shield"||d==="left-arm"||d==="sabers"&&h.index===2)&&o.add("left"),(d==="right-arm"||d==="sabers"&&h.index===1||["napalm","rifle","bazooka","javelin","hammer"].includes(d))&&o.add("right")}let s=r.filter(h=>V3.test(h)&&[...o].some(d=>h.startsWith(d))),a=s.filter(h=>h.endsWith("Elbow")),c=s.filter(h=>h.endsWith("Arm")),l=s.filter(h=>!h.endsWith("Shoulder")),u=r.filter(h=>V3.test(h)||/^(scope|grip|sight|bazGrip|bracket|rail|visor|hooks)$/.test(h)),f=new Set;for(let h of[a,c,l,s,u,r]){if(!h.length||f.has(h.join()))continue;f.add(h.join());let d=Math.max(...h.map(v=>Math.abs(n[v]-(e[v]||0))));if(!d)continue;let p,m=i,x=v=>{let y={...n};for(let S of h){let M=e[S]||0;y[S]=M+Math.trunc((n[S]-M)*v/d)}let b=t(y);return b?(m=b,!1):(p=y,!0)};if(!x(0))continue;let g=0,_=d;for(;_-g>1;){let v=g+Math.floor((_-g)/2);x(v)?g=v:_=v}return Object.assign(n,p),m.map(v=>v.key)}for(let h of Object.keys(n))delete n[h];return i.map(h=>h.key)}function W3(n,t,e,i){let r=n.motions;if(t.noArm||!r||!fe[0].node)return t;let o=Object.keys(r);if(!o.length)return t;H3!==fe[0].node&&(H3=fe[0].node,as.clear());let s=[t.weapon,t.carry,t.armShield?"arm":t.backShield?"back":"none"].join("/"),a=s+JSON.stringify(r);if(!as.has(a)){let l={...r},u=Zm[s],f=o[0],h;o.length===1&&u&&Object.prototype.hasOwnProperty.call(u,f)&&Number.isInteger(r[f])?h=E1(u,f,l):(h=Sy(t,o,u,l),h=Ty(l,p=>G3(i(e(p))),e({}).values)||h),as.size>=192&&as.clear(),as.set(a,wy(r,l,h))}let c=as.get(a);return c?{...e(c.moves),limit:c}:t}var yd=["head","chest","backpack","right-arm","left-arm","sabers"],vd=["waist","right-leg","left-leg","right-foot","left-foot"],Ay=[["核心战机","7–8",["core"],[29,25],"将两侧发动机罩装入机身。外翼绕短轴翻起，翼根随即滑入。座椅转向后机鼻回缩下折，垂尾联动收平。","fold"],["胸部与背包","8–9",["chest","backpack"],[26,9],"左右风道各装三片黄色格栅。先把短轴嵌入联动片，再合拢前后蓝甲，最后扣上背包。","vents"],["头部","10",["head"],[18,4],"先将双杆 H12 装在头框下缘，依次合上面部、双炮、摄影机和头盔。把 H14 嵌入颈甲 G6，双杆收入前侧。最后装天线和额心红饰。","head"],["右臂","10–11",["right-arm"],[-43,5],"上臂与前臂靠两根横轴连接。把四枚 I11 分别装到指根上，注意食指和其余三指的分件。","rightElbow"],["左臂","11",["left-arm"],[39,5],"按机体自身方向识别左臂。左肘改用 I1、I4，手指末节为四枚 I10。","leftHand"],["上半身合装","14",yd,[18,5],"把肩甲内架嵌入 F13，再将两臂、头部装到胸部。两支 D3 剑柄插入背包的左右剑座。","leftArm"],["双脚","14–15",["right-foot","left-foot"],[25,19],"脚底双环朝下，夹住前掌两根横轴。前后各有一对活塞，合上踝部护圈前可以观察伸缩。","leftCuff"],["右腿","15",["right-leg","right-foot"],[-34,4],"将两段腿架装入 J15、J16，再按顺序套入大腿和胫骨外甲。最后合上膝甲与腿肚。","rightKnee"],["左腿","16",["left-leg","left-foot"],[34,4],"左腿用 J13、J14 和 F7、F8。腿肚后侧形成纵向接缝，膝甲下缘保留两处开口。","leftKnee"],["腰部与裙甲","17",["waist"],[-29,46],"夹住 PC2 软套，装好前后腰甲和六片裙甲。按下红色 A26，从上方看 H17 露出的横槽。","heat"],["下半身合装","17",vd,[23,6],"左右髋销从两侧插入腰架。将裙甲放回大腿上方，核对两脚的前后方向。","skirt"],["上下机体合体","18",[...yd,"core",...vd],[22,7],"将折叠的核心块插入腰座，机鼻向下、座舱朝前。上半身从上方合入，蓝色翻盖位于座舱前。","combine"],["光束步枪","18–19",["rifle"],[64,13],"先把枪机和握把装在一起，再套上带观察窗的护罩。枪管、瞄准镜和黄色镜片从前方装入。","scope"],["步枪下挂组件","19",["rifle","napalm"],[67,7],"两组 G12 装入 G14，先装 G13，再合上 G15。按 P.22，拔下 K1，压进吊架后把两者一起装回。","scope"],["超级火箭筒","19",["bazooka"],[-70,9],"用 K19 接合前后两段白色炮筒。后部弹仓容纳 K21，再安装肩托、后部喷管和上方瞄具。","bazGrip"],["光束标枪","19",["javelin","sabers"],[44,6],"从背包取下一支 D3 剑柄接到长柄末端。透明球由两半合成，顶部装一枚长刃和三枚短刃。",""],["高达流星锤","20",["hammer"],[25,8],"两半锤体合拢后装上九枚锤刺。塑料链的两端分别用接环连接握把和锤体。",""],["盾牌","20",["shield"],[18,5],"先在白色基板装入观察窗滑盖，再扣上红色盾面和黄色徽章。背面的滑座连接握把与腕架。","visor"],["装备与展示","20–22",null,[17,6],"选择手持装备，也可把盾牌移到背部。手册的展示转接件和两枚站姿人偶在“展示附件”中单独查看。",""]],qr=Ay.map(([n,t,e,i,r,o],s)=>{let a=Math.floor(parseInt(t)/2)+1;return{num:s+1,name:n,pages:t,page:a,groups:e,angle:i,note:r,driver:o,url:ke+"#page="+a}}),Qe=n=>qr[n-1],$3=n=>Qe(n)?.groups?.length===1?Qe(n).groups[0]:"full",X3=yd,q3=vd,cs=n=>n==="head"?-100:0,Vn={head:["头部转向","右转","左转"],headPitch:["头部俯仰 · 50% 平视","低头","抬头"],hatch:["驾驶舱翻盖","闭合","翻开"],shutter:["舱门滑盖","闭合","上推"],vents:["进气格栅","收拢","打开"],fold:["战机折叠","飞行","核心块"],canopy:["战机舱盖","闭合","掀开"],blockDoor:["核心块内舱盖","收回","滑开"],missiles:["发射舱盖","收起","掀起"],heat:["耐热装置","闭合","内翻"],skirt:["前裙甲","放下","抬起"],sideSkirt:["侧裙甲","放下","抬起"],rearSkirt:["后裙甲","放下","抬起"],combine:["上下机体","合体","分离"],visor:["盾牌观察窗","通透","遮挡"],hooks:["背面双挂钩","收起","转出"],rail:["盾牌滑座","上端","下端"],shieldGrip:["盾牌握把","伸出","折回"],brace:["腕架方榫","直角","拉直"],bracket:["盾牌转座","腕挂向","背挂向"],grip:["步枪前握把","竖直","侧转"],scope:["圆形瞄准镜","正上","侧转"],rackClip:["枪身挂扣","收起","翻出"],bazGrip:["火箭筒握把","放下","侧倾"],bazClip:["收纳扣","收起","翻出"],sight:["尾部支架","立起","收平"]},In={head:["head","headPitch"],backpack:["rightRack","leftRack","rightBell","leftBell"],chest:["hatch","shutter","vents","rightArm","leftArm"],core:["fold","canopy","blockDoor","missiles"],waist:["heat","skirt","sideSkirt","rearSkirt"],shield:["visor","rail","shieldGrip","brace","bracket","hooks"],rifle:["scope","grip","rackClip"],bazooka:["bazGrip","bazClip","sight"]};for(let n of["right","left"]){let t=n==="right"?"右":"左";for(let[e,i,r,o]of[["Rack","剑座","外展","空座内收"],["Bell","喷口","朝下","后倾"],["Shoulder","肩甲","贴合","上翻"],["Pitch","臂前举","放下","向前"],["Arm","臂外展","放下","抬起"],["Elbow","肘","伸展","屈曲"],["Hand","手","握拳","张开"],["Index","食指","并拢","扣姿"],["Grip","后三指","收紧","放松"],["Tilt","腕球","平直","内倾"],["Lean","腕球侧偏","平直","侧偏"],["Wrist","腕","中立","后翻"],["Twist","上臂内旋","原位","内旋"],["Out","上臂外旋","原位","外旋"],["Knee","膝","伸展","屈曲"],["Ankle","脚掌俯仰","平放","下压"],["Arch","前掌","平放","屈曲"],["Toe","脚尖","平放","上抬"],["Heel","后跟","平放","抬起"],["Cuff","踝部护圈","放下","抬起"]])Vn[n+e]=[t+i,r,o];In[n+"-arm"]=[n+"Elbow",n+"Shoulder",n+"Hand",n+"Index",n+"Grip",n+"Wrist",n+"Tilt",n+"Lean",n+"Arm",n+"Pitch",n+"Twist",n+"Out"],In[n+"-leg"]=[n+"Knee"],In[n+"-foot"]=[n+"Cuff",n+"Ankle",n+"Arch",n+"Toe",n+"Heel"]}var C1={rifle:"光束步枪",napalm:"步枪＋下挂组件",bazooka:"超级火箭筒",saber:"单把光束军刀",dual:"双持光束军刀",javelin:"光束标枪",hammer:"高达流星锤",none:"不持武器"},R1={arm:"左臂",back:"背部",none:"卸下"};var I1={plain:[0],foil:[0,1],sticker:[0,1,2],transfer:[0,1,3],guide:[0,1,2,3],example:[0,1,2,3,4]};function D1(){return{view:"full",part:"",only:!1,hidden:new Set,detach:new Set,spread:new Set,motions:{},explode:0,mode:"solid",gear:!0,weapon:"rifle",carry:"hand",shield:"arm",decals:"guide",effects:"auto",light:0,metal:!1,stand:!0,step:0}}function Gn(n){let t=Y3(n);return W3(n,t,e=>Y3({...n,motions:e}),e=>Dy(n,e))}function Y3(n){let t=Ot[n.part],e=!!(n.only&&t),i=e?It[t.group]:It[n.view],r=e?0:+n.step||0,o=Qe(r)?.groups,s=!!(i||o&&r!==12&&r!==6&&r!==11),a={headPitch:50,...n.motions};!e&&(i?.key==="head"||r===3)&&n.hidden.has("head-g6")&&(a.releaseFork=!0);let c=i?.key==="core"||r===1;c||(a.fold=100),a.fold>0&&(a.canopy=0,a.missiles=0),a.fold!==100&&(a.blockDoor=0),c&&(a.shutter=0),a.blockDoor&&!c&&(a.hatch=100);let l=r===16?"javelin":n.weapon,u=!!(i||o||!n.gear||n.mode==="frame"),f=!u&&n.shield==="arm"&&l!=="dual",h=!u&&n.shield==="back",d=l==="rifle"||l==="bazooka"?n.carry:"hand",p=!u&&d==="hip",m=!u&&d==="shield"&&l==="rifle"&&(f||h);if(f&&(a.leftTwist=0,a.leftArm??(a.leftArm=m?15:7),a.brace=0,a.bracket=m?32.5/1.8:0,a.shieldGrip=m?100:0),f&&!m){let g=Y(((a.rail||0)-24)/32);g&&(a.leftShoulder=Math.max(a.leftShoulder||0,43*g*g*(3-2*g)))}if(h&&(a.shieldGrip=a.brace=100,a.bracket=(m?175.5:p?76:l==="bazooka"?82.5:105.5)/1.8),m&&(a.hooks=f?29.5/.65:0,a.scope=a.grip=0),(p||m)&&(a.rackClip=100,a.bazClip=100),!u&&d==="hand"){let _={rifle:[6,16],napalm:[6,16],bazooka:[0,49],saber:[10,12],dual:[10,12],javelin:[18,24],hammer:[6,0]}[l];_&&(a.rightArm??(a.rightArm=_[0]),a.rightElbow??(a.rightElbow=_[1])),l==="dual"&&(a.leftArm??(a.leftArm=10),a.leftElbow??(a.leftElbow=12),a.leftIndex??(a.leftIndex=15)),(l==="saber"||l==="dual")&&(a.rightIndex??(a.rightIndex=15)),(l==="rifle"||l==="napalm")&&(a.rightIndex??(a.rightIndex=88),a.rightGrip??(a.rightGrip=35),a.rightTilt??(a.rightTilt=97)),l==="hammer"&&(a.rightWrist??(a.rightWrist=14)),l==="bazooka"&&(a.rightIndex??(a.rightIndex=78),a.rightGrip??(a.rightGrip=54),a.bazGrip??(a.bazGrip=82),a.rightPitch??(a.rightPitch=59),a.rightOut??(a.rightOut=77),a.rightLean??(a.rightLean=98),a.rightTilt??(a.rightTilt=23))}if(!i&&(!o||r===12)){p&&(a.rearSkirt=0);for(let g of["left","right"]){let _=g+"Arm";l==="bazooka"&&d==="hand"&&!u&&g==="right"||(a[_]=Math.max(a[_]??6,5.6+.125*(a.sideSkirt||0)))}}for(let g of["left","right"]){let _=(a[g+"Hand"]||0)*.01,v=a[g+"Wrist"]||0;if(v>25&&a[g+"Tilt"]&&(a[g+"Tilt"]*=Y((90-v)/65)**2),_)for(let y of["Index","Grip"])a[g+y]=(a[g+y]||0)*(1-_)}let x=i?null:o||!n.gear?[]:[...f||h?["shield"]:[],"sabers",...l==="napalm"?["rifle","napalm"]:[l]];return{active:t,only:e,focus:i,step:r,list:o,free:s,values:a,openCore:c,weapon:l,noArm:u,armShield:f,backShield:h,hipCarry:p,onShield:m,carry:d,currentArms:x}}function k1(n){let t=Gn(n);if(t.only)return[];if(t.focus)return In[t.focus.key]||[];if(t.step===2)return[...In.chest,...In.backpack];if(t.step===7)return[...In["right-foot"],...In["left-foot"]];if(t.step===14)return["scope","grip"];let e=[];return(t.step===12||!t.list)&&e.push("combine"),t.step!==11&&e.push(...In.head,"hatch","shutter","blockDoor","vents","rightElbow","leftElbow","rightArm","leftArm","rightPitch","leftPitch","rightShoulder","leftShoulder"),t.step!==6&&e.push("skirt","heat","rightKnee","leftKnee","sideSkirt",...t.hipCarry?[]:["rearSkirt"],...In["right-foot"],...In["left-foot"]),t.step!==11&&e.push("rightHand","leftHand","rightWrist","leftWrist","rightTilt","leftTilt",...In.backpack),t.noArm||((t.armShield||t.backShield)&&e.push("visor","rail"),!t.onShield&&(t.weapon==="rifle"||t.weapon==="napalm")&&e.push("scope","grip"),t.weapon==="bazooka"&&e.push("sight","bazGrip")),e}function j3(n){let{values:t,weapon:e,armShield:i,backShield:r,onShield:o,hipCarry:s,free:a}=n,c=j(...Vf).applyMatrix4(bi(ue(0,0,0),Ot["shield-i28"].motion,t)),l=r?ae(0,148.949,-21.987,0,180,o?4.5:s?-76:e==="bazooka"?7.5:-15.5):m2(1,t).multiply(ae(0,0,-.261,0,90,o?-32.5:0));if(l.multiply(ue(-c.x,-c.y,-c.z)),a)return{shield:ue(0,0,0)};let u=ih(-1,t),f=ih(1,t),h=(v,y)=>v.clone().multiply(ae(-y*.39,.149,-.098,98.45,y*90,0)).multiply(ue(0,-Pf,0)),d=u.clone().multiply(ae(.421,-.849,-.028,86,0,0)),p=u.clone().multiply(ae(.45,-1.381,2.725,86,0,0)).multiply(ue(...Uf.map(v=>-v))).multiply(bi(ue(0,0,0),Ot["bazooka-k2"].motion,t).invert()),m=u.clone().multiply(ae(.53,.112,-.07,2,0,-21)),x=u.clone().multiply(ae(.525,.111,-.09,95,0,0)).multiply(ue(0,-61,0));s&&(d=ae(-Rn[2],Ai[1]-Rn[1],Ai[2]+Rn[0]+Bf[2]-Rn[2],0,90,0),p=ae(-Fo[2],Ai[1]-Fo[1],Ai[2]+Fo[0]-6.229,0,90,0)),o&&(d=l.clone().multiply(bi(ue(0,0,0),Ot["shield-i26"].motion,t)).multiply(ae(12.047-Rn[1],31.69+Rn[2],-3.766+Rn[0]+Bf[2]-Rn[2],90,0,-90,"XYZ")));let g=h(u,-1),_=h(f,1);return{rifle:d,napalm:d,bazooka:p,hammer:m,javelin:x,shield:l,R:g,L:_}}var Ey=n=>n==="saber"||n==="dual",P1={head:[0,79,6],chest:[0,25,3],core:[49,0,50],backpack:[-52,36,-37],"left-arm":[65,13,-5],"right-arm":[-62,9,-8],waist:[0,-14,6],"right-leg":[-27,-61,2],"left-leg":[27,-61,2],"right-foot":[-32,-109,8],"left-foot":[32,-109,8],shield:[134,-11,10],rifle:[-128,6,19],napalm:[-111,-20,12],bazooka:[-133,2,-3],javelin:[-130,12,14],hammer:[-130,-17,15],sabers:[-52,48,-38]};function _d(n){return!n.focus&&(n.step===14||!n.list&&n.currentArms.includes("napalm"))}var ti=(n,t,e)=>Y((n-t)/(e-t)),K3=n=>10.62*ti(n,0,.187),Z3={"napalm-g14":-24.21,"napalm-g13":-22.51,"rifle-k4":-16.95,"rifle-k1":-10.88,"rifle-k13":-12.39};function Cy(n){return n*(1+.84*(1-n))}function Ry(n,t=0){let e=Zh.offsets[n.key]||n.dir;if(n.group!=="core"||!t)return e;let i=Zh.folded[n.key]||n.dir;return t===100?i:e.map((r,o)=>r+(i[o]-r)*t*.01)}function Iy(n,t){let[e,i,r]=n.dir;if(t>=1)return ue(e*t,i*t,r*t);if(n.code==="G15")return ue(0,0,r*ti(t,0,.57));if(n.code==="G13")return ue(0,i*ti(t,.119,.603),0);let o=ti(t,.341,.837);return ue(e*ti(t,.742,1),0,r*o)}function Py(n,t,e,i){let{focus:r,only:o,values:s,openCore:a,step:c,free:l}=e,u=!!r||o,f=t.explode/100,h=u?[0,0,0]:P1[n.key]||n.dir;e.backShield&&n.key==="shield"&&!u&&(h=[92,-21,-92]),e.hipCarry&&(n.key==="rifle"||n.key==="bazooka")&&!u&&(h=[-28,-32,-89]),e.onShield&&n.key==="rifle"&&!u&&(h=e.backShield?[10,-91,-77]:[115,-28,-96]),c===2&&n.key==="chest"&&(h=[0,0,19]),c===14?h=[0,9,0]:n.key==="napalm"&&_d(e)&&(h=P1.rifle),c===16&&(h=[0,0,0]);let d=u?0:(s.combine||0)*.01,p=X3.includes(n.key)||n.gear?41*d:q3.includes(n.key)?-12*d:0,m=n.node.matrix.copy(ue(h[0]*f,h[1]*f+p,h[2]*f));if(n.key.endsWith("-foot")&&!u&&c!==7&&m.multiply(rh(n.key==="right-foot"?-1:1,s)),!a&&n.key==="core"&&m.multiply(qf()),!u&&i[n.key]&&m.multiply(i[n.key]),!u&&n.key==="napalm"&&c!==14&&i.napalm==null&&i.rifle&&m.multiply(i.rifle),n.key==="napalm"&&_d(e)){let g=t.spread.has("rifle"),_=g||t.spread.has("napalm"),v=g&&c!==14?-23.38*(1-ti(f,0,.53)):0,y=g?47.16:32.61+(c===14?0:14.55*ti(f,.465,.61));m.multiply(ue(v,-y*ti(_?1:f,.187,.465),K3(_?1:f)))}n.key==="sabers"&&m.copy(ue(0,p,0)),n.node.matrixWorldNeedsUpdate=!0;let x=o?e.active.group===n.key:r?r===n:e.list?e.list.includes(n.key):n.gear?e.currentArms.includes(n.key):!n.extra;n.key==="sabers"&&r?.key==="javelin"&&!o&&(x=!0),!l&&n.gear&&t.mode==="frame"&&(x=!1),n.node.visible=!!x}function J3(n,t,e,i){let r=n.index===1?-1:1,o=t.explode/100,s=ue(0,0,0),a=!0;if(e.only)return{show:a,m:s};if(e.focus?.key==="sabers")s=ae(r*8.21,0,0,0,0,-r*3),t.mark&&s.multiply(ue(0,26.44,0)).multiply(Po(180,0,0));else if(e.step===16||e.focus?.key==="javelin")a=r===-1&&!n.effect,s=ue(0,-13*o,0);else if(!e.noArm&&(r<0?Ey(e.weapon)||e.weapon==="javelin":e.weapon==="dual")){let l=e.weapon==="javelin";l&&n.effect&&(a=!1),s=ue(...(l?P1.javelin:[r*104,8,12]).map(u=>u*o)).multiply(l?i.javelin:r<0?i.R:i.L)}else(n.effect||e.values[r<0?"rightRack":"leftRack"]>0)&&(a=!1),s=ue(...P1.sabers.map(l=>l*o)).multiply(ae(...i1(r),4,0,-15*r,"ZXY")).multiply(ue(0,26.44,0)).multiply(Po(180,0,0));return{show:a,m:s}}function Dy(n,t){let e=j3(t),{values:i}=t,r={...n,explode:0},o={core:qf(),...e};for(let s of["left-foot","right-foot"])o[s]=rh(s==="right-foot"?-1:1,i);return{arms:t.currentArms,place(s,a){let c=a.rest;if(a.group==="sabers"){let u=J3(a,r,t,e);if(!u.show)return!1;c=u.m}bi(s.identity(),a.motion,i).premultiply(c);let l=o[a.group];return l&&s.premultiply(l),!0}}}function Fa(n){let t=Gn(n),e=j3(t),{only:i,focus:r,active:o,step:s,values:a,free:c}=t,{mode:l,hidden:u,detach:f,spread:h,decals:d}=n,p=g=>g.parts.some(_=>_.inside),m=n.explode/100,x=_d(t);for(let g of un){Py(g,n,t,e);let _=l==="frame"&&(p(g)||!c);for(let v of g.parts){if(!v.node)continue;let y=!_||v.inside;v.support&&(y=t.openCore&&n.stand&&!a.fold&&l!=="frame"),(s===4||s===5)&&(y=y&&v.step<=s),v.effect&&n.effects==="hide"&&(y=!1);let b=v.rest;if(g.key==="sabers"){let E=J3(v,n,t,e);b=E.m,y=y&&E.show}u.has(v.key)&&(y=!1),i&&(y=o===v),v.node.visible=!!y;for(let E of v.node.children){let{layer:C,placement:R}=E.userData;E.visible=(I1[d]||I1.guide).includes(C)&&!(n.peel&&R&&R===n.mark)}let S=v.node.matrix.identity();bi(S,v.motion,a);let M=h.has(g.key)||v.effect&&n.effects==="spread",T=r||s===16?m:ti(m,.61,1),A=i?0:M?1:g.key==="napalm"||g.key==="backpack"||g.key==="sabers"||g.key==="javelin"||g.key==="hammer"?T:Cy(T);if(x&&!M&&g.key==="napalm"&&(A=ti(m,.465,1)),x&&!M&&g.key==="rifle"&&s===14&&(A=0),!i&&f.has(v.key)&&(A=Math.max(1.16,A+.72)),v.key==="rifle-k1"&&x){let E=K3(m)+9.38*ti(m,.473,1);S.premultiply(ue(0,0,Math.max(E,A*v.dir[2])))}else A&&S.premultiply(g.key==="napalm"?Iy(v,A):ue(...Ry(v,a.fold).map(E=>E*A)));x&&f.has(v.key)&&Z3[v.key]&&S.premultiply(ue(Z3[v.key],0,0)),S.premultiply(b),v.node.matrixWorldNeedsUpdate=!0}}return t}var ei=n=>!!(n?.node?.visible&&It[n.group].node.visible);var Wn=[{name:"确认套件版本",tag:"说明书 557",icon:"book",angle:[19,6],text:"先锁定 2008 年发售的 MG 1/100 Ver.2.0。核对封面、板件表与同版素组，排除其他版本的装甲分色和刻线。",hint:"557 是说明书库编号，封面印有 0155520，目录品番为 2028924。再版条码变化不作为换模依据。",sources:["manual","bandai","plain"],panels:[["refs","查看取材记录"],["guide","打开原说明书"]]},{name:"按图拆分零件",tag:"板件与实例",icon:"tree",angle:[39,14],preset:{view:"head",explode:92},text:"把板件表和每步的引线交叉核对。每个实体分配一个实例键，重复件按机体左右或安装次序区分。试着点选露出的天线。",hint:"头部有 16 件。D15 是 V 形天线，两端与中段作为一件移动，额心的红色 A18 单独拆装。贴纸附着在塑料件上。",sources:["pdf","parts"],panels:[["ledger","板件统计"],["antenna","查看 D15"]]},{name:"建立比例草模",tag:"毫米坐标",icon:"ruler",angle:[0,0],study:!0,preset:{gear:!1,decals:"plain"},text:"按 18.0 米的设定头顶高除以 100，先定足底和头顶两条基准线。将末页示意图换算到毫米坐标，用简单体块检查肩、髋、膝和踝。",hint:"180 mm 是推算值，量到头顶白色护罩，排除天线、剑柄和支架。可切换正面、侧面和背面检查体块。",sources:["pdf","scale"],panels:[["ortho","三视图对照"]]},{name:"搭建内架与关节",tag:"局部轴心",icon:"joint",angle:[39,6],preset:{mode:"frame",gear:!1,decals:"plain"},text:"分开建立大腿、膝框、小腿与脚掌。把两根膝轴分别放进局部坐标，再让脚掌跟随小腿，避免每次调整都累积旋转误差。",hint:"试着弯曲左膝，观察 J13、J14 内的两根横轴和膝盖下的连杆。两轴转角合计约 151°，是这套模型的演示范围。",driver:"leftKnee",sources:["parts","axis"],panels:[["side","观察侧面"],["ortho","对照外甲"]]},{name:"制作装甲与开口",tag:"实体网格",icon:"cube",angle:[28,7],preset:{view:"head",decals:"plain"},text:"用多层横截面收出头盔的圆弧，在两侧分别留出通风孔。面罩按轮廓做出双开口，黑色内框和红色内衬另建实体。",hint:"展开后检查外壳厚度、留白和内外侧。切到线框，可看见曲面细分和面罩边界。每个零件都有独立的装配方向。",sources:["photo","parts"],panels:[["burst","拆开头盔"],["mesh","查看线框"]]},{name:"实拍比对与修形",tag:"固定机位",icon:"compare",angle:[33,6],preset:{view:"head",decals:"guide"},text:"在相同方向复拍三维模型。先排除姿势与透视差，再修正面罩折角、下巴位置和腿部接缝。拆开膝踝内架，沿穿销方向检查 J10 侧孔和 J6 叉口。",hint:"拖动分界线，沿同一条边看改动。整机三视图固定比例，每组局部图共用相机，腿和脚先消去站姿外旋。画面不能用来推算实体公差。",sources:["plain","tools","bench2"],panels:[["compare","查看修形前后"],["ortho","整机对照"]]},{name:"验证收纳机构",tag:"核心战机",icon:"fold",angle:[32,23],preset:{view:"core",stand:!1},text:"先核对展开和收纳两端，再补入中间位置。机翼先滑入再折叠，机鼻收起时座椅换向，尾翼折入核心块。",hint:"从侧面检查舱盖连杆。收纳前要合上舱盖并卸下透明支架。折叠到位后，可用“核心块内舱盖”伸出机鼻。机构和内部间隙为估算。",sources:["joint","cockpit"],driver:"fold",panels:[["back","观察背面"],["mechanism","更多机构"]]},{name:"调材质与贴花",tag:"表面处理",icon:"finish",angle:[-19,8],preset:{view:"chest",decals:"guide"},text:"从素组开始，分别加上头部箔贴、标记贴与干转印。核对肩甲前后、武器两面和盾背的方向。比较无色标枪和透明粉红剑刃时，固定视角、改变灯位，检查切面的高光和透底。",hint:"在“贴纸核对”里切换图案、裁边和整张纸。检查双脚 F2 的箭头和 CAUTION 字向。极小副文按字组示意。透明件按厚度估算透色，未模拟真实折射。",sources:["sheets","printmacro","pdf"],panels:[["marks","贴纸核对"],["recheck","印花前后"],["surface","材质前后"],["light","转灯对照"],["blade","光束军刀"],["spear","透明标枪"],["finish","外观设置"]]},{name:"总装与复核",tag:"整机检查",icon:"check",angle:[23,9],preset:{explode:53},text:"合拢 3D 模型，核对两支剑柄、腕架、后腰挂点和盾牌，再用拆解滑杆检查各组的去向。点选任意零件即可追到装配页。",hint:"清单包含 364 个带板号实例、1 条塑料链和 2 个接环。替换装备、支架及人偶按需显示。内构卡扣、链节和人偶细节经过简化。",sources:["joint","pdf"],panels:[["assembled","合拢检查"],["report","查看复核说明"]]}],Q3=[["A",33,"多色外甲与战机"],["B",8,"蓝色胸甲及机头"],["C",11,"透明件与支架"],["D",25,"白甲、武器与人偶"],["E",38,"四肢及裙甲"],["F",22,"肩、腿和足部"],["G",23,"深色外装与下挂组件"],["H",52,"头、胸、腰和战机内构"],["I",57,"上肢、背包与盾牌内构"],["J",50,"腿、足内架"],["K",22,"步枪与火箭筒"],["PC",8,"PC-202 软套"],["HM-1",13,"流星锤"],["SB1",2,"透明粉红剑刃"],["POM",3,"塑料链与接环，无板号"]],ls=[{key:"head",title:"眼框、面罩与通风孔",note:"眼箔按原纸折起，黑框的下沿露出金色五边形。两侧开孔按素组近照重排，下两格稍高。转到斜前方看面罩折线和下巴接缝。",paths:["head-0_0","head-33_6","head-90_0","head-180_8"],views:["正面","斜前","侧面","背面"],source:"plain"},{key:"leg",title:"小腿前缘与膝甲",note:"对齐膝框后，观察膝甲下缘、侧面两根转轴以及胫骨前侧的接缝。新版把膝盖连杆和后侧内架分开，弯曲时可见各段的相对移动。",paths:["left-leg-0_0","left-leg-33_4","left-leg-90_0","left-leg-180_0"],views:["正面","斜前","侧面","背面"],source:"axis"},{key:"shin",title:"膝盖到脚踝的内架",source:"bench2",paths:["shinFull","shinKnee","shinFront","shinSlot","shinSeat","shinPlug","shinRods","shinRig"],views:["胫骨","膝轴","前板","后板","踝座","插接","双缸","装合"],notes:["右腿卸下白色外甲，能看到沿小腿前后延伸的两片护板。J10 下端的两排横格在装合后会从踝座的窗口露出来。","膝轴外侧的圆盘有一条斜槽。新版把圆盖背后的定位键、轴端和衬套分开，两侧的小圆孔也按各自的深度处理。","单看 G8。板面中间有一条纵向的长槽，侧面的小窗会随转动露出，底部的舌片朝向踝部。","从后侧看 G7 和 J10。后板由六个挂耳定位，装合后留出窄槽，底端横向加强筋围住中间的插舌。","从斜上方单看 J6。顶面开有供 J10 插入的方口，前后各有一道收纳活塞头部的弧口。","看 J10 接入 J6 的位置。新版保留了内层插舌和两侧的横格，透过踝座两侧的开口可以直接看见。","脚掌俯仰到展示行程末端。前后两组 J1 和 J2 分别随轴转动，银灰色杆件在筒内伸缩，球头保持对接。","膝盖下沿到脚底的装合状态。对齐右腿 J10 后，比较踝部轴座、脚背支撑与前后活塞的相对位置。"]},{key:"foot",title:"脚跟与踝部",note:"用双环与切割垫的相对尺寸修正前掌宽度。踝甲围绕球座倾斜，两对活塞分别接入前掌和后跟。仰视可见分段鞋底和环内细节。",paths:["left-foot-0_1","left-foot-36_12","left-foot-95_2","left-foot-184_11","left-foot-8_-87"],views:["正面","斜前","侧面","背面","足底"],source:"tools"},{key:"chest",title:"格栅与领口",note:"左右各三片黄色格栅绕各自的横轴转动。蓝甲上缘围住领口，正中舱盖增加导轨。注意胸前白字的间距和腹部的救援箭头。",paths:["chest-0_0","chest-26_15","chest-90_0","chest-171_21"],views:["正面","斜前","侧面","斜后"],source:"bench"},{key:"body",title:"整机轮廓与站姿",source:"plain",paths:["portrait","lateral","reverse","diagonal"],views:["正面","侧面","背面","持盾"],notes:["卸下武器和盾牌比较站姿，先看头肩宽度，再沿裙甲下缘找到膝盖和两脚的落点。","从机体左侧观察胸甲前缘、背包和脚底。可以沿同一条竖线对照小腿与脚踝之间的倾角。","背面能看到剑柄、背包喷口和两侧手肘。往下比较膝窝与后踝护甲的间隙。","装回步枪和盾牌，观察肩甲、左肘和腕架之间的距离。盾面采用说明书方案，不加白色转印。"]},{key:"surface",title:"表面质感与分色",source:"plain",paths:["bust","foil","nozzles","boot"],views:["肩胸","眼贴","喷口","脚踝"],notes:["沿肩甲上缘看白色塑料的细微反光。胸甲、黄色格栅和腹部红甲有各自的折角和接缝。","金色眼片分成左右两面。沿黑框下缘看箔面反光和红色内衬，它们随各自的塑件运动。","从斜下方看喷口边缘、内壁和后盖。留意暗灰色塑料的亮边与凹槽中的阴影。","红色前掌的亮带沿倒角移动，踝甲与鞋面之间留出一段能看见活塞的位置。"]},{key:"light",title:"两侧灯位下的表面",source:"lens",paths:["dome","foil","shoulder","nozzles","hatch","nose","beam","spike"],views:["头盔","眼贴","肩章","喷口","舱门","机鼻","剑刃","标枪"],notes:["看额头到盔侧的亮带。每侧五个开口的内壁在转灯时仍有暗部，孔缘各自受光。","沿鼻梁折起的箔贴分成两个朝向。改变灯位，观察哪一边的金色更亮。","左肩 B 和 H 分开转印。白甲上的高光会跟着光源移动，深色墨层保留较弱的反光。","比较背包两侧喷口的内缘，顺着加强筋观察曲面由亮到暗的变化。","蓝色舱门打开后会挡住部分腹甲。两栏保持相同的开合角度，便于看翻盖的内面与侧边。","透明舱盖下能看到座椅。侧面的白字和黄色救援箭头保留各自的色调。","透明粉红剑刃在根部较厚。两边的细亮带贴着外轮廓，中央仍能透出底色。","顶端一枚长刃，侧面三枚短刃。换一侧打光时，斜切面和中间的透明球分别反光。"]}];var L1=[19,6],gn=(n,t=0,e=100)=>Y(Number(n)||0,t,e),Md=()=>({...D1(),tab:"parts",mark:"",filter:"all",context:!1,macro:!1,peel:!1,recheck:0,fromPrint:0,proof:"H",inkZoom:1,proofMode:"ink",imprint:"",paperTone:!1,flow:0,study:!1,query:"",expanded:"",angle:L1,engine:"auto",grid:!0,measure:!1,modal:"",tool:"",compare:"head",compareAngle:0,ortho:0,wipe:!1,divider:50}),us=(n,t)=>Object.prototype.hasOwnProperty.call(n,t);function Yr(n,t){let e={engine:n.engine,grid:n.grid};Object.assign(n,Md(),e,t)}function $n(n,t,e=!1){let i=It[t],r={metal:n.metal,decals:n.decals,light:n.light,weapon:n.weapon,shield:n.shield,carry:n.carry,gear:n.gear,stand:n.stand},o=e?{hidden:n.hidden,spread:n.spread,detach:n.detach,motions:n.motions,mode:n.mode,effects:n.effects}:{};Yr(n,{...r,...o,view:i?t:"full",expanded:i?t:"",angle:i?.angle||Sd(n)})}function fs(n,t=ta,e=!0){let i=Ne(t);if(!i)return;let r=e&&n.mark?{filter:n.filter,query:n.query,context:n.context,macro:n.macro}:{};Yr(n,{...r,tab:"marks",decals:i.example?"example":"guide",mark:i.key,view:i.group,stand:!1,effects:"hide",angle:i.readingAngle||[0,0],metal:n.metal,light:n.light})}function Zr(n,t){let e=Qe(t);e&&Yr(n,{tab:"steps",step:t,view:$3(t),angle:e.angle,decals:n.decals,metal:n.metal,light:n.light,weapon:n.weapon,shield:n.shield,carry:n.carry})}function hs(n,t){let e=Wn[t-1];e&&Yr(n,{tab:"flow",flow:t,study:!!e.study,measure:!!e.study,angle:e.angle,...e.preset})}function wd(n){n.weapon==="dual"&&n.shield==="arm"&&(n.shield="back"),(n.carry==="shield"&&(n.weapon!=="rifle"||n.shield==="none")||n.carry==="hip"&&!["rifle","bazooka"].includes(n.weapon))&&(n.carry="hand")}var Sd=n=>n.gear&&n.mode!=="frame"&&n.carry==="hand"&&n.weapon==="bazooka"?[27,-3]:L1;function Ua(n){return Ne(n.mark)?.readingAngle||It[n.view]?.angle||Qe(n.step)?.angle||Wn[n.flow-1]?.angle||Sd(n)}var Pn=(n,t,e)=>t.includes(n)?n:e,ky=n=>gn(n,-85,85);function bd(n,t){let e=n.get(t)||"";if(us(vi,e))return vi[e];if(/^-?[0-9.]+,-?[0-9.]+$/.test(e)){let[i,r]=e.split(",");return[gn(i,-180,180),gn(r,-89.9,89.9)]}}var Ly=new Map(Array.from(n0,([n,t])=>[t,n]));function Td(n){let t=new URLSearchParams(n),e=Md(),i=t.get("view"),r=t.get("part");if(t.has("flow")&&Wn[+t.get("flow")-1]?hs(e,+t.get("flow")):t.has("step")&&Qe(+t.get("step"))&&Zr(e,+t.get("step")),us(It,i)?(e.view=i,e.angle=It[i].angle,!e.flow&&!e.step&&(e.expanded=i)):i==="frame"?e.mode="frame":t.has("effects")&&!t.has("weapon")&&!t.has("step")&&!t.has("flow")&&!r&&!t.has("view")&&t.get("effects")==="spread"&&$n(e,"sabers"),r&&us(Ot,r)){let a=Ot[r];!i&&!e.step&&!e.flow&&$n(e,a.group),e.part=r,e.only=t.get("only")==="1",e.only&&!i&&(e.angle=It[a.group].angle)}for(let a of["gear","metal","stand","grid","measure"])t.has(a)&&(e[a]=!["0","false","off","hide"].includes(t.get(a)));e.mode=Pn(t.get("mode"),["frame","wire","solid"],e.mode),e.weapon=Pn(t.get("weapon"),Object.keys(C1),e.weapon),e.shield=Pn(t.get("shield"),Object.keys(R1),e.shield),e.carry=Pn(t.get("carry"),["hand","hip","shield"],e.carry),wd(e),e.decals=Pn(t.get("decals"),Object.keys(I1),e.decals),e.effects=Pn(t.get("effects"),["auto","hide","spread"],e.effects),e.engine=t.get("engine")==="software"?"software":"auto",e.light=ky(t.get("light")),t.has("explode")&&(e.explode=gn(t.get("explode"))),e.angle=bd(t,"angle")||bd(t,"view")||(e.view==="full"&&!e.flow&&!e.step&&!e.part?Sd(e):e.angle);let o=t.get("driver")||Qe(e.step)?.driver||Wn[e.flow-1]?.driver||k1(e)[0];t.has("motion")&&us(Vn,o)&&(e.motions[o]=gn(t.get("motion"),cs(o)));for(let a of Object.keys(Vn))t.has(a)&&(e.motions[a]=gn(t.get(a),cs(a)));for(let a of["detach","hidden","spread"])for(let c of(t.get(a)||"").split(","))us(a==="spread"?It:Ot,c)&&e[a].add(c);e.part&&e.only&&e.hidden.delete(e.part),t.has("search")&&(e.query=t.get("search").slice(0,64));let s=Ly.get(t.get("mark"))||t.get("mark");if(Ne(s)){let a=e.query;fs(e,s),e.macro=t.get("macro")==="1",e.context=!e.macro&&t.get("context")==="1",e.peel=t.get("peel")==="1",e.angle=bd(t,"angle")||e.angle,e.query=a,e.mode=t.get("mode")==="wire"?"wire":"solid",e.filter=Pn(t.get("filter"),["all","1","2","3","4"],"all")}if(e.tool=Pn(t.get("tool"),["gear","motion","finish","camera"],""),e.mark&&!["camera","finish"].includes(e.tool)&&(e.tool=""),e.recheck=t.has("pair")?Math.round(gn(t.get("pair"),0,Dr.length-1)):na(e.mark),e.modal=Pn(t.get("panel"),["prints","recheck","help","refs","ledger","compare","ortho","report","guide"],""),(e.modal==="compare"||e.modal==="recheck")&&(e.wipe=t.has("split"),e.wipe&&(e.divider=Math.round(gn(t.get("split"))))),e.modal==="compare"){let a=ls.find(c=>c.key===t.get("zone"))||ls[0];e.compare=a.key,e.compareAngle=Math.round(gn(t.get("shot"),0,a.paths.length-1))}if(e.modal==="ortho"&&(e.ortho=Pn(+t.get("ortho"),[0,90,180,24],0)),e.modal==="recheck"){let a=Number(t.get("item"));Number.isInteger(a)&&Lo(a)===e.recheck&&(e.fromPrint=a)}if(e.modal==="prints"){e.proof=Pn(t.get("print"),ri,Ne(e.mark)?.id||"H"),e.inkZoom=Pn(+t.get("inkZoom"),[1,2,4],1),e.proofMode=Pn(t.get("layout"),io[e.proof]?["ink","trim","sheet"]:["ink","sheet"],"ink");let a=Ne(t.get("imprint"));a?.id===e.proof&&a.film&&(e.imprint=a.key),e.paperTone=t.get("tint")==="paper"}return e}function Ad(n,t=null){let e=new URLSearchParams,i=Md();n.mark&&(e.set("mark",n.mark),fs(i,n.mark),n.macro&&e.set("macro","1"),n.context&&e.set("context","1"),n.peel&&e.set("peel","1"),n.filter!=="all"&&e.set("filter",n.filter)),n.flow&&(e.set("flow",n.flow),hs(i,n.flow)),n.step&&(e.set("step",n.step),Zr(i,n.step)),(n.view!==i.view||n.part&&n.view==="full")&&e.set("view",n.view),n.part&&e.set("part",n.part),n.only&&n.part&&e.set("only","1");for(let c of["gear","metal","stand","grid","measure","decals","weapon","carry","shield","effects","explode","mode","light","engine"])n[c]!==i[c]&&e.set(c,typeof n[c]=="boolean"?+n[c]:n[c]);let[r,o]=t?[t.yaw,t.pitch]:n.angle,s=[r,o].map(c=>Math.round(c*10)/10).join(","),a=n.mark?i.angle:It[n.view]?.angle||i.angle;s!==a.join(",")&&e.set("angle",Object.keys(vi).find(c=>vi[c].join(",")===s)||s);for(let[c,l]of Object.entries(n.motions))e.set(c,l);for(let c of["detach","spread","hidden"])n[c].size&&e.set(c,[...n[c]].join(","));return n.query&&e.set("search",n.query),n.tool&&e.set("tool",n.tool),n.modal&&e.set("panel",n.modal),["compare","recheck"].includes(n.modal)&&n.wipe&&e.set("split",n.divider),n.modal==="compare"&&(n.compare!=="head"&&e.set("zone",n.compare),n.compareAngle&&e.set("shot",n.compareAngle)),n.modal==="ortho"&&n.ortho&&e.set("ortho",n.ortho),n.modal==="recheck"&&(e.set("pair",n.recheck),n.fromPrint&&Lo(n.fromPrint)===n.recheck&&e.set("item",n.fromPrint)),n.modal==="prints"&&(e.set("print",n.proof),n.inkZoom!==1&&e.set("inkZoom",n.inkZoom),n.proofMode!=="ink"&&e.set("layout",n.proofMode),n.imprint&&e.set("imprint",n.imprint),n.paperTone&&n.proofMode==="sheet"&&e.set("tint","paper")),e.size?"?"+e:""}function t4(n,t,e){us(Vn,t)&&(n.motions={...n.motions,[t]:gn(e,cs(t))},n.motions.fold>0&&(n.motions.canopy=0,n.motions.missiles=0),(t==="fold"&&n.motions.fold<100||t==="hatch"&&n.motions.hatch<100)&&(n.motions.blockDoor=0),t==="blockDoor"&&n.motions.blockDoor>0&&!Gn(n).openCore&&(n.motions.hatch=100))}function Na(n,t,e){for(let i of t.parts)e?n.hidden.delete(i.key):n.hidden.add(i.key);n.part&&Ot[n.part].group===t.key&&!e&&(n.only=!1,n.part="")}function e4(n){let t=Gn(n);return!t.only&&(t.focus?["sabers","javelin"].includes(t.focus.key):t.step===16||!t.noArm&&["saber","dual","javelin"].includes(t.weapon))}var Ed=[{id:"manual",name:"万代说明书库 · 557",url:el,note:"核对原版封面、品番、初版发行日和装配页。"},{id:"pdf",name:"MG Ver.2.0 原说明书",url:ke,note:"板件表和步骤图决定分件，末页三视图提供比例参照。"},{id:"bandai",name:"BANDAI SPIRITS",url:jp,note:"核对活动内架、核心战机的收纳结构和武器配置。"},{id:"photo",name:"ガンプラ父ちゃん",url:"https://ganpura-t.com/mg-gundam-ver2/",note:"从正侧背实拍校正头盔、肩宽、腿肚和脚掌。"},{id:"bench",name:"ぷらもっち · W23",url:"https://pla-mochi.com/11-gallery/0W/W23-MG-GUNDAM-V2/",note:"装配近照显示三片联动格栅、舱门滑轨和腰部翻盖。"},{id:"parts",name:"Dalong · MG 111 分件",url:"https://www.dalong.net/reviews/mg/m111/m111_i.htm",note:"逐组比对装前零件和开口位置。"},{id:"joint",name:"Dalong · MG 111 机构",url:"https://www.dalong.net/reviews/mg/m111/m111_p.htm",note:"核对左右肩背面、步枪、火箭筒和盾背的图案及战机折叠。渗线及额外加贴仅作观察。"},{id:"cockpit",name:"ガンプラ ポッチ",url:"https://gunplapocchi.com/mg-gundam-ver2/",note:"核对驾驶舱两种开法、手指和足底双环。"},{id:"plain",name:"ガンプラの山を崩せ",url:"https://schizophonic9.com/re9/mg_gundamver2.html",note:"同版素组的白甲、透明标枪与粉红剑刃。已排除对比图里的其他版本。"},{id:"placement",name:"P.23 · 标记位置与正反面",url:ke+"#page=12",note:"前后两图的左边都是 I，右边都是 H。换成机体自身的左右，每块 F13 肩甲前后图案不同。另查武器反面、腿甲与盾背引线。"},{id:"paper",name:"同版附属贴纸与干转印实拍",url:"https://schizophonic9.com/re9/mg_gundamver2002.jpg",note:"比对箔贴、英文字母编号的干转印和平假名编号的标记贴。J 有印刷但图中没有指定位置。"},{id:"lens",name:"Robot Watch · 透明件和箔贴",url:"https://robot.watch.impress.co.jp/cda/column/2009/04/09/1702.html",note:"结合 P.10 确认眼框连同金色双眼、前后摄影机箔贴和下面的透明塑件。"},{id:"sheets",name:"随盒原纸与方格垫",url:"https://zvw35.blog.fc2.com/blog-entry-591.html",note:"分别读出标记贴、箔贴和干转印的外缘。依据旁边的网格估算印刷宽度，箔面取刀线内侧。"},{id:"tools",name:"gunmod88 · 分总成近照",url:"https://gunmod88.blogspot.com/2017/10/gundam-review-mg-1100-rx-78-2-gundam.html",note:"用切割垫估计头宽、足底双环、肩甲和剑柄尺寸。拍摄角度和零件离垫高度存在误差。"},{id:"bench2",name:"Robot Watch · 四肢与装备",url:"https://robot.watch.impress.co.jp/cda/column/2009/04/15/1711.html",note:"分步图核对肩部、膝部、盾牌背架及瞄准镜。直尺旁的 D5、D24 用于校准站姿人偶。"},{id:"axis",name:"SNAPFIT · 机构剖析",url:"https://snapfit.web.fc2.com/a-column/2008/a-000262.htm",note:"复查肩架、裙甲开合、双膝轴、脚踝与机翼的连动顺序。可动行程按照片估算。"},{id:"printmacro",name:"ptmask · 局部贴标实拍",url:"https://m.blog.naver.com/ptmask/222185974609",note:"参照胸口的 A.RAY、腹部的 RESCUE 和肩甲底行。作例另有改涂和反光膜，只采用可与原纸对上的图案。"},{id:"custom",name:"同版盾面加贴作例",url:"https://ameblo.jp/bunny-says/entry-12653402119.html",note:"参考盾面额外的 E.F.S.F.、肩部 WHITE BASE 和后腰标记。做旧和涂装不计入素组。"},{id:"scale",name:"RX-78-2 机设资料",url:"https://ja.wikipedia.org/wiki/ガンダム_(架空の兵器)",note:"仅用 18.0 米头顶高换算比例，未取得同版成品量尺数据。"}],jr=n=>Ed.find(t=>t.id===n),Fy={head:["plain","P.10 · 步骤 3","每侧五个通风孔，能从白甲开口看到 H15。面罩留两道通孔。C4 金色双眼与 C5 前后摄影机可切换箔贴。"],chest:["bench","P.8–9 · 步骤 2","风道、领口、上下腹甲和蓝色舱门分件。滑盖沿轨道移动，翻盖绕顶端横轴旋转。"],core:["joint","P.7–8 · 步骤 1","机翼先缩进再翻折，机鼻收拢时座椅换向。联动顺序参照图解，转角与行程为估算。"],backpack:["plain","P.9 · 步骤 2","背包双圆盖、中央盾牌挂孔、两枚小喷口和左右剑座。"],arm:["bench2","P.10–11、14 · 步骤 4–6","肩架转接件、双轴肘关节与腕球分开。拇指和食指独立，其余三指共用根部。握持间隙为估算。"],waist:["axis","P.17 · 步骤 10","六片裙甲各有内衬。按入中央红盖 A26，露出 H17 上的七道凹槽。后侧方孔可接武器挂扣。"],leg:["axis","P.15–16 · 步骤 8–9","大腿和胫骨分别绕两根横轴折叠。左右膝框编号不同。留意膝甲内连杆以及腿肚合缝。"],foot:["tools","P.14–15 · 步骤 7","脚尖、前掌和后跟可分别活动。仰视可见双环，侧面可看踝球与前后两对活塞。"],shield:["joint","P.20–21 · 步骤 18–19","观察窗可闭合。背后有握把、腕架、滑座和收纳步枪的挂钩。"],rifle:["bench","P.18–19 · 步骤 13","保留护罩侧窗、枪机、前握把和可转动的圆形镜片。"],napalm:["parts","P.19、22 · 步骤 14、19","两件双联件置于同一筒身，四孔前盖与吊架分开。"],bazooka:["bench","P.19–20 · 步骤 15、19","前后两段白色筒体、弹仓与内衬分开。收纳扣可以翻出。"],sabers:["plain","P.14、21 · 步骤 6、19","两支白色 D3 剑柄和两枚透明粉红 SB1-1 剑刃。剑柄可转接标枪。"],javelin:["plain","P.19 · 步骤 16","无色透明球由两半组成，顶部有一长三短四枚透明刃。复用背包内的一支 D3。"],hammer:["parts","P.20 · 步骤 17","九枚独立锤刺、两半锤体及接栓。POM 链的中段按照片估作 35 环，整段一起选取。弯曲形状为示意。"],accessories:["bench2","P.22 · 步骤 19","H19 接上展示架。两枚站姿人偶参照直尺照片估作约 15.5 和 15.3 mm。外购支架未计入。"]},Cd=n=>Fy[n.replace(/^(right|left)-/,"")];var sr=n=>String(n).padStart(2,"0"),n4=(n,t)=>n===t?"on":"",Uy=At("next",16),i4=(n,t="")=>`<div class="pane-title"><h2>${n}</h2>${t}${Me("collapse","collapse","收起侧栏","panel-collapse",18)}</div>`;function r4(n){return i4("零件目录",'<span class="count"><b>367</b> 件</span>')+`<div class="search">${At("search",18)}<input id="query" type="text" autocomplete="off" spellcheck="false" aria-label="搜索零件名或板号" maxlength="64" value="${Ue(n.query)}" placeholder="搜索零件名称或板号"/>${Me("clear","x","清空搜索","clear-search",15)}<kbd>/</kbd></div>`}function o4(n){let t=n.hidden.size;return t?`<div class="hidden-info">${At("blind",15)}<span>已隐藏 ${t} 件</span>${mt("restore-hidden","全部显示")}</div>`:""}function s4(n){let t=n.query.trim();return t?`<div class="results-label"><span>搜索结果</span><b>${fe.filter(r=>Io(r,t)).length} 件</b></div>`:`<div class="root-row ${n.view==="full"&&!n.only?"active":""}">
 ${mt("full",At("all",20)+"<strong>整机总览</strong><span>19 组</span>","root-button")}
 ${Me("modal:ledger","tree","查看板件统计","root-info",18)}</div>`}function Ny(n,t){let e=n.hidden.has(t.key),i=n.detach.has(t.key),r=It[t.group];return`<div class="part-row ${n4(n.part,t.key)} ${e?"muted":""}" data-part="${t.key}">
 ${mt("part:"+t.key,`<span class="code">${t.code||"POM"}</span><span class="part-name">${t.name}</span>${i?At("explode",14):""}`,"part-select",r.name+" · "+(t.code||"无编号")+" "+t.name)}
 ${Me("hide:"+t.key,e?"blind":"eye",(e?"显示":"隐藏")+t.name,"part-eye "+(e?"hid":""),16)}
 </div>`}var a4=(n,t)=>t.map(e=>Ny(n,e)).join(""),By=(n,t)=>t.parts.every(e=>n.hidden.has(e.key));function Oy(n,t){let e=n.view===t.key&&!n.only,i=n.expanded===t.key,r=By(n,t),o=(t.node?.visible??(!t.gear&&!t.extra||t.key==="shield"||t.key==="rifle"||t.key==="sabers"))&&!r;return`<div class="group ${i?"open":""} ${e?"current":""}" data-group="${t.key}">
   <div class="group-row">
     ${mt("expand-group:"+t.key,At(i?"down":"next",15),"tree-toggle",(i?"收起":"展开")+t.name+"零件列表")}
     ${mt("group:"+t.key,`<span class="thumb"><img src="${Kn(t.key)}" alt="" draggable="false"></span><span class="group-title">${t.name}</span><span class="total">${t.parts.length}</span>`,"group-select","查看"+t.name+"，共"+t.parts.length+"件")}
     ${Me("eye-group:"+t.key,o?"eye":"blind",(o?"隐藏":"显示")+t.name,"eye-btn "+(o?"":"dim"),17)}
   </div>
   ${i?`<div class="children"><div class="group-controls">
     ${mt("group:"+t.key,At("focus",14)+"特写",e?"accent":"")}
     ${mt("spread:"+t.key,At(n.spread.has(t.key)?"all":"explode",15)+(n.spread.has(t.key)?"合拢本组":"拆开本组"))}
     ${Me("source:"+t.key,"info","查看依据与装配位置","group-info",16)}
   </div>${a4(n,t.parts)}</div>`:""}
 </div>`}function c4(n){return n.query.trim()?un.map(e=>{let i=e.parts.filter(r=>Io(r,n.query));return i.length?`<div class="search-section">
      ${mt("group:"+e.key,`<img src="${Kn(e.key)}" alt=""><span>${e.name}</span><span class="total">${i.length}</span>${Uy}`,"result-group")}
      ${a4(n,i)}</div>`:""}).join("")||`<div class="no-results">${At("search",28)}<strong>未找到匹配零件</strong><p>试试板号 D15、PC1，或名称「面罩」。</p>${mt("clear","查看全部","soft")}</div>`:`<div class="tree-list">${un.map(t=>Oy(n,t)).join("")}</div>`}function Rd(n){let t=Ot[n.part];if(!t)return"";let e=It[t.group],i=t.code||"POM",r=n.detach.has(t.key),o=n.hidden.has(t.key);return`<section class="selected-panel">
  <div class="selected-name"><b class="code">${i}</b><h3>${t.name}</h3>${Me("deselect","x","取消选择","",17)}</div>
  <div class="meta">${mt("source:"+e.key,e.name,"source-btn")}<i>·</i>${nl(t)}<i>·</i>${pe(ke+"#page="+t.page,"P."+t.print+" "+At("book",14))}</div>
  <div class="part-options">
   ${mt("only",At("focus",16)+(n.only?"返回":"单件"),n.only?"on":"",n.only?"退出单件特写":"只显示当前零件")}
   ${mt("detach:"+t.key,At(r?"all":"explode",16)+(r?"装回":"拆下"),r?"on":"")}
   ${mt("hide:"+t.key,At(o?"eye":"blind",16)+(o?"显示":"隐藏"))}
   ${Me("part-info:"+t.key,"info","查看零件详情","",17)}
  </div>
 </section>`}var l4=n=>{let t=Qe(n.step),e=It[n.view],i=Ot[n.part],r=!!(n.only&&i),o=r?i.name:t?t.name:e?e.name:n.study?"比例草模":"",s=r?(i.code||"POM")+"  /  "+zy(i.group):t?"STEP "+sr(t.num)+"  /  19":e?e.en+"  /  "+e.parts.length+" 件":n.study?"1/100  ·  180 mm（估算）":"";return`<h1>${o?Ue(o):'<span class="designation">RX-78-2</span><span class="zh-name">高达</span>'}</h1><div class="sub-title">${o?Ue(s):"<b>MG</b><span>1/100</span><i></i><span>Ver.2.0</span>"}</div>
 ${(r||e)&&n.tab==="parts"?mt(r?"only":"full",At("all",14)+(r?"退出单件":"返回整机"),"return-all"):""}`},zy=n=>It[n].name;function u4(n,t,e=!1){let i=Gn(n).values,[r,o,s]=Vn[t],a=t==="blockDoor"?i.fold!==100:(t==="canopy"||t==="missiles")&&!!i.fold;return bf("motion:"+t,r,Math.round(i[t]||0),{start:o,end:s,mini:e,off:a,min:cs(t)})}function f4(n){let t=n.tab==="flow",e=t?Wn.length:qr.length,i=t?n.flow:n.step,r=t?Wn:qr,o=r[i-1];return{top:i4(t?"建模流程":"装配步骤",`<div class="step-number"><b>${sr(i)}</b> / ${sr(e)}</div>`)+`<div class="study-progress"><i style="width:${i/e*100}%"></i></div>`,body:`<div class="guide-list">${r.map((s,a)=>{let c=a+1===i;return`<div class="guide-item ${c?"current":""}" data-index="${a+1}">
      ${mt("visit:"+(a+1),`<span class="step-no">${sr(a+1)}</span><strong>${s.name}</strong>${t?At(s.icon,17):`<span class="page-label">P.${s.pages}</span>`}`,"guide-select")}
      ${c?`<div class="guide-body"><p>${s.text||s.note}</p>
       ${s.driver?u4(n,s.driver,!0):""}
       ${t?`<div class="callouts">${s.panels.map(([l,u])=>mt("demo:"+l,u,"soft")).join("")}</div>
       <p class="insight">${s.hint}</p>
       <div class="source-links">${s.sources.map(l=>pe(jr(l).url,At("link",13)+jr(l).name)).join("")}</div>`:`<div class="instruction-links">${pe(s.url,At("book",15)+"说明书 P."+s.pages)}${mt("step-list:"+i,At("steps",15)+"零件表")}</div>
        ${i===19?mt("tool:gear",At("gear",16)+"配置装备","soft"):""}`}
      </div>`:""}
     </div>`}).join("")}</div>`,bottom:`<div class="study-footer"><button data-action="previous" class="soft" ${i===1?"disabled":""}>上一步</button>${mt("next",i===e?"回到整机":"下一步","primary")}</div>`}}function h4(n){let t=n.tab==="flow",e=t?Wn[n.flow-1]:Qe(n.step);if(!e||n.part)return"";let i=t?n.flow:n.step,r=t?Wn.length:qr.length;return`<div class="quick-guide">${Me("previous","prev","上一步","",16)}${mt("expand",`<b>${sr(i)}/${sr(r)}</b><span>${e.name}</span>`,"quick-label")}${Me("next","next",i===r?"回到整机":"下一步","",16)}</div>`}function ai(n,t,e,i=""){return`<div class="choice ${i}">${Object.entries(e).map(([r,o])=>`<button type="button" class="${n4(t,r)}" data-action="${n}:${r}" aria-pressed="${r===t}">${o}</button>`).join("")}</div>`}var Ba=(n,t,e)=>`<button class="switch-row" type="button" role="switch" aria-checked="${!!n[t]}" data-action="toggle:${t}"><span>${e}</span><i></i></button>`;function Hy(n){let t=Gn(n);if(t.only||t.focus||t.list||n.study||n.mode==="frame")return`<p>切到整机实体视图，可更换武器、隐藏装备，或调整盾牌挂载位置。</p>${mt("gear-ready","在整机上配置","primary wide")}`;let e=n.weapon==="rifle"||n.weapon==="bazooka",i=n.shield!=="none"&&n.weapon==="rifle",r=n.gear?"":"disabled";return`${Ba(n,"gear","显示整机装备")}
 <fieldset ${r}><legend>手持武器</legend>${ai("weapon",n.weapon,C1,"weapons two")}
 <h4>盾牌位置</h4>${ai("shield",n.shield,n.weapon==="dual"?{back:"背部",none:"卸下"}:R1)}
 ${n.weapon==="dual"?'<p class="tip">双持时左臂握剑，盾牌可以改挂背部。</p>':""}
 ${e?`<h4>武器位置</h4>${ai("carry",n.carry,{hand:"右手",hip:"后腰",...i?{shield:"盾侧"}:{}})}`:""}
 <div class="hint-line">${At("info",15)}<span>单独查看武器和展示附件，可从零件目录选择对应组。</span></div>
 </fieldset>`}function Vy(n){let t=k1(n);if(n.study||!t.length)return`<p>${n.study?"比例草模仅用于观察尺寸和轮廓。":"当前对象没有单独设置可动轴。"}</p>${mt("demo:core","查看战机折叠","soft")}`;let{openCore:e,armShield:i,onShield:r,noArm:o}=Gn(n);return`<div class="motion-header"><small>行程按结构估算</small>${mt("neutral","关节复位","inline")}</div>
 ${o?"":'<p class="tip">持握或挂载装备时，关节在接触前停住。提示中的两个板号表示相邻部件。进入单独的手臂可查看完整行程。</p>'}
 ${t.includes("headPitch")?'<p class="tip">转头时，抬头与低头的幅度会随领圈余量收窄。'+(n.view==="head"?"隐藏颈甲 G6，可以看到下巴背后的双杆摆出。":"")+"</p>":""}
 ${e?`${Ba(n,"stand","展示透明支架")}<p class="tip">开始折叠时，支架会收起，舱盖和发射舱自动闭合。折到核心块后，可沿滑轨拉开内舱盖。</p>`:t.includes("blockDoor")?'<p class="tip">合体时，上推滑盖会联动下拉机鼻，打开内舱盖会先掀起外盖。实物需分步操作。</p>':""}
 ${Gn(n).hipCarry?'<p class="tip">后腰挂枪时后裙甲保持闭合。盾牌若装在背包上，转座会转到横置位让开枪身。</p>':""}
 ${t.includes("sideSkirt")&&n.view==="full"?'<p class="tip">抬起侧裙甲会带动两臂向外让位。持火箭筒的右臂保留扛肩姿势。</p>':""}
 ${i&&!r?'<p class="tip">推高臂盾时，左肩甲会先抬起，让开盾背挂钩。这是展示用的联动，实物需手动调整。</p>':""}
 ${r?'<p class="tip">步枪收在盾背时，挂扣转入左方孔，握把折回，转座随安装位置调整。取下步枪可单独调节瞄准镜和前握把。</p>':""}
 ${t.includes("rightRack")?'<p class="tip">收剑座时会先取下对应剑柄，回到外展位后装回。已握在手中的武器不受影响。</p>':""}
 <div class="motion-stack">${t.map(s=>u4(n,s)).join("")}</div>`}function Gy(n){let t=i=>`<div class="callouts print-buttons">${i}${mt("modal:prints","印花放大","soft")}${mt("modal:recheck","修订对照","soft")}</div>`;return`${n.mark?`<h4>当前标记</h4>${t(mt("ink-toggle:peel",n.peel?"贴回此处":"揭下此处","soft"))}`:`<h4>表面标记</h4>${ai("decals",n.decals,{plain:"素组",foil:"仅箔贴",sticker:"箔贴＋标记贴",transfer:"箔贴＋干转印",guide:"说明书全套",example:"含作例加贴"},"two ink-choices")}
 <p class="tip">说明书贴法共 91 处。作例另在盾面加贴白色 E.F.S.F.。无法辨清的微字按行分组示意。</p>
 ${t(mt("tab:marks","逐处核对","soft"))}`}
 <div class="separator"></div>
 ${Ba(n,"metal","金属反射")}
 ${bf("light","主灯方位",n.light,{min:-85,max:85,unit:"°",start:"左侧",end:"右侧"})}
 <div class="callouts">${mt("demo:surface","材质前后","soft")}${mt("demo:light","转灯对照","soft")}</div>
 <div class="separator"></div>
 ${n.mark?"":e4(n)?`<h4>特效件</h4>${ai("effects",n.effects,{auto:"安装",spread:"分离",hide:"隐藏"})}`:`<h4>透明件特写</h4><div class="callouts">${mt("demo:blade","粉红剑刃","soft")}${mt("demo:spear","透明标枪","soft")}</div>`}
 ${Ba(n,"grid","工作台网格")}
 <div class="bottom-space"></div>${mt("finish-default","恢复默认外观","soft wide")}`}function Wy(n){return`<h4>正交视角</h4>${ai("angle","",{front:"正面",rear:"背面",left:"左侧",right:"右侧",top:"俯视",bottom:"仰视"},"two")}
 <div class="callouts">${mt("fit",At("fit",16)+"居中","soft")}${mt("base-angle","默认视角","soft")}</div>
 <div class="separator"></div>
 ${!n.step&&!It[n.view]&&!n.only?Ba(n,"measure","高度参考线（估算）"):""}
 ${n.measure?'<p class="tip">参考线按整机站姿绘制。合拢外甲、切至正面可读出估算高度。</p>':""}
 <div class="callouts">${mt("modal:ortho","三视图对照","soft wide")}</div>
 <div class="separator"></div>
 ${mt("copy",At("link",16)+"复制当前视图链接","soft wide")}`}function d4(n){let t=l0.find(i=>i[0]===n.tool);if(!t)return"";let e={camera:Wy,gear:Hy,motion:Vy,finish:Gy}[n.tool];return`<div class="tool-head">${At(t[1],19)}<h3>${t[2]}设置</h3>${Me("close-tool","x","关闭面板","",18)}</div><div class="tool-body scroll">${e(n)}</div>`}var Id=(n,t=jr(n).name)=>pe(jr(n).url,At("link",14)+t,"cite"),Pd=n=>`<dl class="definition">${n.map(([t,e])=>`<div><dt>${t}</dt><dd>${e}</dd></div>`).join("")}</dl>`,Oa=(n,t)=>`<h4>${n}</h4><p>${t}</p>`,$y=()=>`<div class="source-table">${Ed.map(({name:n,note:t,url:e})=>`<div>${pe(e,At("link",16)+n)}<p>${t}</p></div>`).join("")}</div>`;function Xy(){let n=[[1,"封面与套件名","封面"],[3,"板件表及材料","P.4–5"],[4,"核心战机","P.6–7"],[5,"胸部和背包","P.8–9"],[6,"头部及手臂","P.10–11"],[7,"涂装资料","P.12–13"],[8,"上半身、脚与右腿","P.14–15"],[9,"左腿与腰部","P.16–17"],[10,"合体与步枪","P.18–19"],[11,"武器及盾牌","P.20–21"],[12,"展示与贴纸位置","P.22–23"]];return`<div class="manual-lead"><img src="${Kn("head")}" alt=""><div><h3>MG 1/100 RX-78-2 ガンダム Ver.2.0</h3><span>BANDAI · 2008.07.26 · No. 557</span></div></div>
 <div class="callouts">${pe(ke,At("book",17)+"打开原版 PDF","primary")}
${pe(el,"万代说明书库","soft")}</div>
 <p class="fine">下列页码按纸本标注。PDF 共 12 个文件页，多数为双页跨页。部分浏览器会从封面打开。</p>
 <div class="pdf-index">${n.map(([t,e,i])=>pe(ke+"#page="+t,`<b>${i}</b><span>${e}</span>`)).join("")}</div>
 <div class="callouts">${mt("modal:refs","查阅其他来源","soft")}${mt("modal:ledger","板件统计","soft")}</div>`}function qy(){return`<p>以板件表和装配图的用量为准，左右重复件逐个计数。14 类板件共 364 件，另有塑料链与接环 3 件。</p>
 <div class="runner-grid">${Q3.map(([n,t,e])=>mt("search:"+n,`<strong>${n}</strong><span>${e}</span><b>${t}</b>`,"runner")).join("")}</div>
 <p class="fine">点击板件查看零件。未将贴纸、转印标记或外购支架计为塑料件。多处安装时复用原有剑柄。</p>
 ${pe(ke+"#page=3",At("book",15)+"核对板件表 P.4–5","cite")}`}function Yy(n){let t=ls.find(s=>s.key===n.compare)||ls[0],e=t.views[n.compareAngle]?n.compareAngle:0,i=t.key==="light",r=["body","surface"].includes(t.key),o=i?["左侧光 · −66°","右侧光 · +64°"]:r?["上一版","本次修订"]:["校正前","校正后"];return`<div class="compare-choices">${ai("compare-part",t.key,{body:"整机",head:"头部",chest:"胸部",leg:"小腿",shin:"内架",foot:"脚掌",surface:"材质",light:"转灯"})}</div>
 ${hl(n,["first","final"].map(s=>[Kn(t.key+"-"+s+"-"+t.paths[e],"compare")]),"paired "+t.key,t.title+" · "+t.views[e],o)}
 <div class="angles">${ai("compare-angle",String(e),t.views,t.views.length>4?"joint-view":"")}</div>
 ${Oa(t.title,t.notes?.[e]||t.note)}
 <p class="fine">${i?"两张图都是本次修订。固定零件与视角，只改变主灯方位。实际塑料的反射和透色仍为估算。":r?"两版共用同一机位和画幅，保留各自的材质与光照。若只想观察本版的光源变化，可切换到“转灯”。":"校正前取自上一版。两图共用相机、比例、材质和灯光。比较腿脚时先对齐局部坐标，消去站姿外旋。"}</p>
 <div class="callouts">${mt("copy",At("link",15)+"复制对比链接","soft")}${Id(t.source,"查看同版参考实拍")}</div>`}function Zy(n){let t=n.ortho||0;return`<div class="triple">${["block","frame","detail"].map((e,i)=>`<figure><img src="${Kn(e+"-"+t,"compare")}" alt="${["草模","内架","成品"][i]}"><figcaption>${["比例草模","内架","装甲合拢"][i]}</figcaption></figure>`).join("")}</div>
 ${ai("ortho",String(t),{0:"正面",90:"左侧",180:"背面",24:"斜前"})}
 <p>相机采用正交投影，原图为 432 × 800 像素，统一使用每毫米 4 像素的比例。对齐足底与中心轴，外部装备均已卸下。</p>
 <p class="fine">按机设换算到头顶约 180 mm。画面可用于比较轮廓，无法证明实物精度。</p>
 <div class="callouts">${mt("copy",At("link",15)+"复制视图链接","soft")}${pe(ke+"#page=12",At("book",15)+"对照贴纸位置图 P.23","cite")}</div>`}function jy(n,t){let e=fe.flatMap(o=>o.node.children),i=e.length.toLocaleString("en-US"),r=e.reduce((o,s)=>o+s.geometry.attributes.position.count/3,0).toLocaleString("en-US");return`<p>模型用于理解分件、形状和装配次序。部分尺寸参考实拍网格及直尺估算，注塑壁厚和真实关节限位仍缺少同版实测。</p>
 ${Pd([["目录","19 组 · 367 个实例"],["网格",i+" 个渲染批次 · "+r+" 个三角面"],["渲染方式",t==="software"?"软件光栅化":"WebGL 2"],["坐标基准","机体左侧为 +X，头顶为 +Y，面向 +Z。"],["比例","约 180 mm 至头顶，未计天线、剑柄和支架。"]])}
 ${Oa("查验范围","正面、侧面、背面与斜视角使用统一尺度复查主轮廓。对照页有 25 组局部修形、8 组整机与材质对比、8 组转灯观察。可以拖动分界线或并排比较。检查多个行程位置、回零、装备互斥和重复板号。")}
 ${Oa("尚未核实","卡扣、孔深、联动杆和透明件光学为近似。局部接缝、驾驶舱内与关节极限位置仍可能重叠。部分左右细件按图推断，人偶的衣褶和面部有简化。")}
 ${Oa("贴纸与印花","按 P.10 和 P.23 核对 3 处箔贴、71 处标记贴、17 处干转印。左右以机体自身为准。这 91 处附着在 58 个塑件上。作例模式另为盾面 A17 加上白色 E.F.S.F.。每处都能单独揭下。“印花放大”收录 3 张原纸的 46 款图案，共 100 枚，含手册未指定位置的 J。71 枚标记贴中有 24 枚采用估计的原裁边，47 枚按安装面修边。无法读清的极小字以字块示意。")}
 <div class="callouts">${mt("modal:prints",At("zoomIn",16)+"印花放大","soft")}${mt("modal:recheck",At("compare",16)+"修订对照","soft")}</div>
 ${Oa("阅读爆炸图","整机先分离组件，再拉开各组内的零件。分解距离为便于辨认做过偏移，不代表实际拆卸路径。")}
 <div class="callouts">${mt("modal:ortho","三视图对照","soft")}${mt("modal:compare","修形与材质","soft")}${mt("modal:refs","参考来源","soft")}</div>`}function Ky(){return`<p>从目录打开特写，或直接点选模型。滚动到武器分组可以查看未装配的附件。</p>
 ${Pd([["旋转与平移","左键拖动旋转，右键或按住 Shift 拖动平移。"],["放大局部","滚轮围绕指针缩放，双击零件将其置于画面中央。"],["触摸操作","单指拖动旋转，双指捏合缩放或一起移动。轻点选件。"],["目录","点组名查看特写，点左侧折叠符号只展开清单。点眼睛隐藏或显示。"],["拆装","拖动拆解程度滑杆，或选中零件后单独拆下。"],["贴纸核对","输入板号、标记编号、文字或清单序号（如 #36）。按 [ 和 ] 切换标记。定位显示整组与贴放位置，特写放大图案，揭下可检查同一处的塑料表面。印花放大可查 46 款原纸图案，含未贴的 J。用 [ 和 ] 翻看，按 + 或 - 缩放，按 0 还原。修订对照可看每一处的同机位前后图。"],["快捷键","/ 搜索，F 居中，R 复位，Esc 关闭面板或取消选择。"]])}
 <div class="callouts">${mt("modal:refs","参考来源","soft")}${mt("modal:report","模型说明","soft")}${mt("copy","复制视图链接","soft")}</div>`}function Jy(n){let t=Cd(n.group);return`<div class="manual-lead"><img src="${Kn(n.group)}" alt=""><div><h3>${n.code||"POM"} · ${n.name}</h3><span>${It[n.group].name} · ${n.key}</span></div></div>
 ${Pd([["塑料",nl(n)],["装配","步骤 "+n.step+(n.sub?" · 小节 "+n.sub:"")+" · 纸本 P."+n.print+" · PDF 第 "+n.page+" 页"],["接合方式",n.joint],["活动关联",[...new Set(n.motion.map(e=>Vn[e.key]?.[0]).filter(Boolean))].join("、")||"随组件移动"],["同号数量",n.code?fe.filter(e=>e.code===n.code).length+" 件":"板件表未单独编号"]])}
 ${n.markings?.length?`<h4>表面标记 · ${n.markings.length} 处</h4><div class="part-marks">${n.markings.map(e=>mt("mark:"+e.key,`<b class="stamp layer-${e.layer}">${e.id}</b>${Co[e.layer]} · ${e.location}${At("next",14)}`)).join("")}</div>`:""}
 <p>${t[2]}</p><div class="callouts">${pe(ke+"#page="+n.page,At("book",16)+"装配图","soft")}${mt("step:"+n.step,"进入这一步","soft")}${mt("copy",At("link",15)+"复制链接","soft")}</div>
 ${Id(t[0])}`}function Qy(n){let t=It[n],e=Cd(n),i=t.parts[0].page;return`<div class="manual-lead"><img src="${Kn(n)}" alt=""><div><h3>${t.name} · ${t.parts.length} 件</h3><span>${e[1]}</span></div></div>
 <p>${e[2]}</p><div class="callouts">${pe(ke+"#page="+i,At("book",16)+"装配图","soft")}${mt("group:"+n,"查看特写","soft")}</div>
 ${Id(e[0],"实拍依据 · "+jr(e[0]).name)}`}function tv(n){let t=fe.filter(i=>i.step===n);return`<p>${(n===11?"本步将已组装的双腿接入腰部。":n===12?"将已装好的核心块和上下机体合为一体。":"")||"本步首次装入 "+t.length+" 个实例。已在前面组好的部件按组复用。"}</p>
 <div class="step-table">${t.map(i=>mt("locate:"+i.key,`<span class="code">${i.code||"POM"}</span><span>${i.name}</span><small>${It[i.group].name}</small>`)).join("")}</div>
 <div class="callouts">${Qe(n).groups?.map(i=>mt("group:"+i,It[i].name,"soft")).join("")||""}</div>
 ${pe(Qe(n).url,At("book",16)+"查看原装配页","cite")}`}function p4(n,t){let[e,i]=n.modal.split(":"),r={prints:["印花放大",()=>p0(n)],recheck:["贴纸与细节修订",()=>E0(n)],guide:["万代原版说明书",Xy],ledger:["板件统计",qy],refs:["资料来源与用途",$y],compare:["修形与材质对照",()=>Yy(n)],ortho:["等比例视图对照",()=>Zy(n)],report:["建模范围与复核",()=>jy(n,t)],help:["操作指南",Ky],"part-info":["零件详情",()=>Jy(Ot[i])],source:["分件依据",()=>Qy(i)],"step-list":["步骤 "+sr(i)+" · "+Qe(+i)?.name,()=>tv(+i)],copy:["当前视图链接",()=>'<p>复制下方链接，可重新打开当前角度、零件和装配状态。</p><input class="copy-field" type="text" readonly id="copy-url">']},o=r[e]||r.help;return`<div class="dialog-head"><h3 id="dialog-heading">${o[0]}</h3>${Me("close-modal","x","关闭窗口","",20)}</div><div class="dialog-content scroll ${e}">${o[1]()}</div>`}var Kr=24,za=new Float32Array(Kr*3),m4=0;for(let n=0;n<Kr;n++){let t=n*2.39996323+.42,e=Math.pow(n/(Kr-.5),.77),i=Math.exp(-1.43*e*e);za.set([e*Math.cos(t),e*Math.sin(t),i],n*3),m4+=i}for(let n=0;n<Kr;n++)za[3*n+2]/=m4;function F1(n,t,e,i,r=1,o=!0){if(!n.length)return;let{w:s,h:a,scale:c,dx:l,dy:u}=t,f=new L(-.486*e+.513*i,.708,.486*i+.513*e).normalize(),h=new L(f.z,0,-f.x).normalize(),d=f.clone().cross(h),p=new Dt().makeBasis(h,d,f).transpose(),m=new Lt().setFromMatrix4(p),x=p.multiply(t.matrix),g=new Yt,_=new Yt,v=new Dt;for(let R of n){let D=R.geometry;D.boundingBox||D.computeBoundingBox(),_.copy(D.boundingBox).applyMatrix4(v.multiplyMatrices(t.matrix,R.matrixWorld)),!(_.max.x*c+l<0||_.min.x*c+l>s||u-_.max.y*c>a||u-_.min.y*c<0)&&g.union(_.copy(D.boundingBox).applyMatrix4(v.multiplyMatrices(x,R.matrixWorld)))}if(g.isEmpty())return;let y=g.getCenter(new L),b=g.getSize(new L),S=Math.max(5,b.x,b.y),M=Math.max(512,Math.min(r===2?2048:1536,Math.ceil(Math.max(s,a)/128)*128)),T=(M-32)/S,A=Math.round(M*.5-y.x*T),E=Math.round(M*.5-y.y*T),C=Math.max(1.6,Math.min(10.75,T*.96));return o&&(n=n.filter(ll(x,(-A-1)/T,(M-A+1)/T,(-E-1)/T,(M-E+1)/T))),{casters:n,matrix:x,rotation:m,size:M,density:T,ox:A,oy:E,radius:C}}function g4(n,t){let{casters:e,matrix:i,size:r,density:o,ox:s,oy:a}=n,c=new Float32Array(r*r).fill(-1e5),l=new Dt;for(let u of e){let f=u.geometry.attributes.position.array,h=l.multiplyMatrices(i,u.matrixWorld).elements;for(let d=0;d<f.length;d+=3){let p=f[d],m=f[d+1],x=f[d+2];t[d]=(h[0]*p+h[4]*m+h[8]*x+h[12])*o+s,t[d+1]=(h[1]*p+h[5]*m+h[9]*x+h[13])*o+a,t[d+2]=h[2]*p+h[6]*m+h[10]*x+h[14]}for(let d=0;d<f.length;d+=9){let p=t[d],m=t[d+1],x=t[d+2],g=t[d+3],_=t[d+4],v=t[d+6],y=t[d+7],b=Math.max(0,Math.ceil(Math.min(p,g,v)-.5)),S=Math.min(r-1,Math.floor(Math.max(p,g,v)-.5)),M=Math.max(0,Math.ceil(Math.min(m,_,y)-.5)),T=Math.min(r-1,Math.floor(Math.max(m,_,y)-.5));if(b>S||M>T)continue;let A=g-p,E=_-m,C=v-p,R=y-m,D=A*R-E*C;if(Math.abs(D)<1e-6)continue;let k=R/D,U=-C/D,G=-E/D,Z=A/D,ht=t[d+5]-x,tt=t[d+8]-x;for(let at=M;at<=T;at++){let et=(b+.5-p)*k+(at+.5-m)*U,nt=(b+.5-p)*G+(at+.5-m)*Z;for(let Q=b,St=at*r+b;Q<=S;Q++,St++,et+=k,nt+=G){if(et<0||nt<0||et+nt>1)continue;let bt=x+et*ht+nt*tt;bt>c[St]&&(c[St]=bt)}}}}return c}function x4(n,t){let{rotation:e,size:i,density:r,ox:o,oy:s,radius:a}=n,c=e.elements,l=.147+.015*r,u=za.slice();for(let f=0;f<u.length;f+=3)u[f]*=a,u[f+1]*=a;return(f,h,d,p,m,x)=>{let g=p*c[2]+m*c[5]+x*c[8];if(g<.044)return 0;let _=p*c[0]+m*c[3]+x*c[6],v=p*c[1]+m*c[4]+x*c[7],y=(f*c[0]+h*c[3]+d*c[6])*r+o,b=(f*c[1]+h*c[4]+d*c[7])*r+s,S=f*c[2]+h*c[5]+d*c[8],M=0;for(let T=0;T<u.length;T+=3){let A=Math.floor(y+u[T]),E=Math.floor(b+u[T+1]);if(A<0||E<0||A>=i||E>=i)continue;let C=(t[A+E*i]-S)*r*g+(A+.5-y)*_+(E+.5-b)*v-l;C>0&&(M+=u[T+2]*Math.min(1,C*2.16))}return M*g}}var Jr=n=>1/(1+n*n*n*n),ds=n=>Math.min(1,Math.max(0,n));function y4(n,t,e,i){let r=n+i*.0066,o=e+i*.0097,s=Jr(23*(.286*r+.958*o))*ds(-3*n),a=Jr(27*(r+.037*o))*ds(3*e),c=Jr(24.2*(.045*r-.999*o))*ds(3*n),l=Jr(9.8*(.658*r+.753*o))*ds(-2*e),u=Jr(6.7*(.806*r-.592*o))*ds(2*e),f=Jr(5.4*(.365*r-.931*o))*ds(-2*n);return(s+.91*a+.39*c+.5*l+.255*u+.184*f)*Jr(1.72*(t-.034))}var v4=`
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
`;var _4=n=>n<=.74?0:n>=2.24?1:((n-.74)/1.5)**2*(3-2*(n-.74)/1.5);function ar(n,t,e){let i=Math.imul(n,1619)+Math.imul(t,31337)+Math.imul(e,6971);return i=Math.imul(i^i>>>16,73244475),i=Math.imul(i^i>>>16,73244475),(i>>>16)/32767.5-1}var Qr=(n,t,e)=>n+(t-n)*e,Dd=n=>n*n*(3-2*n);function b4(n,t,e,i){n*=i,t*=i,e*=i;let r=Math.floor(n),o=Math.floor(t),s=Math.floor(e),a=Dd(n-r),c=Dd(t-o),l=Dd(e-s);return Qr(Qr(Qr(ar(r,o,s),ar(r+1,o,s),a),Qr(ar(r,o+1,s),ar(r+1,o+1,s),a),c),Qr(Qr(ar(r,o,s+1),ar(r+1,o,s+1),a),Qr(ar(r,o+1,s+1),ar(r+1,o+1,s+1),a),c),l)}function M4(n,t,e,i,r,o){let s=_4(o/13.8);if(!s)return 0;let a=_4(o/32.24),c=n[t]*e+n[t+3]*i+n[t+6]*r,l=n[t+1]*e+n[t+4]*i+n[t+7]*r,u=n[t+2]*e+n[t+5]*i+n[t+8]*r;return .73*s*b4(c,l,u,13.8)+(a?a*b4(c,l,u,32.24):0)}var w4=`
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
  vec2 f=smoothstep(.74,2.24,px/vec2(${13.8},${32.24}));
  if(f.x==0.)return 0.;
  return .73*f.x*lattice(p*${13.8})+(f.y==0.?0.:f.y*lattice(p*${32.24}));
}
`;function U1(n,t=8,e=4){let i=new Float32Array(9*t*3),r=new Float32Array(t*3),o=new Float32Array(9*(e-1));for(let s=0;s<9;s++){for(let a=1;a<e;a++){let c=(a+.46+(s-4)/9)/e;o[s*(e-1)+a-1]=1+(n-1)*Math.pow(c,1.68)}for(let a=0;a<t;a++){let c=(s*t+a)*3,l=s*4%9,u=2*Math.PI*(a+(l-4)/9)/t;i[c]=Math.cos(u),i[c+1]=Math.sin(u),i[c+2]=(5*l+4*a)%9}}for(let s=0;s<t;s++){let a=2*Math.PI*s/t;r[s*3]=Math.round(Math.cos(a)),r[s*3+1]=Math.round(Math.sin(a)),r[s*3+2]=1}return{rays:i,radii:o,first:r,steps:e,dirs:t,radius:n}}function S4(n,{rays:t,radii:e,first:i,steps:r,dirs:o,radius:s}){return Array.from({length:9},(a,c)=>{let l=[];for(let u=0;u<o;u++){let f=(c*o+u)*3,h=t[f+2]*(r-1);for(let d=0;d<r;d++){let p=d?e[h+d-1]:1,m=d?Math.round(p*t[f]):i[u*3],x=d?Math.round(p*t[f+1]):i[u*3+1];l.push([m,x,m+x*n,m*m+x*x,1-p/s*.45])}}return l})}var Ld={crystal:.104,facet:.095,glass:.143,frost:.32,beam:.232,beamcore:.52,window:.62,clearEye:.226},ev={crystal:.024,facet:.027,glass:.092,frost:.131,beam:.203,beamcore:.236,window:.151,clearEye:.109},T4=new Set(["graphite","steel","alloy","iron","gun","nickel","carbon"]),nv=new Set(["eye","lens","ruby","foilEdge"]),N1=new Set(["rubber","black","slot","void","seam","whiteEdge"]),iv=new Set(["ink","snowInk","goldInk","greyInk","paint"]),kd=new Set(["red","blue","yellow","gold","vermilion","sky"]);function Ha(n,t={},e=0){let i=iv.has(n),r=n==="film",o=nv.has(n),s=Ld[n]!==void 0,a=T4.has(n),c=!e&&!i&&!r&&!o&&!s&&!N1.has(n),l=!!t.metal&&c,u=Ld[n]??1,f=jn[n],h=[f>>16,f>>8&255,f&255];if(t.clay)return{rgb:[205,208,211],opacity:1,metal:0,glow:0,spec:0,rough:.85};let d=l?a?.9:.79:o?.84:0,p=n==="beamcore"?.2:n==="beam"?.1:0,m=r?.84:o?1.27:s?1.35:i?.124:l?1.24:N1.has(n)?.19:a?.79:kd.has(n)?.73:.63,x=r?.22:o?.124:s?.14:i?.56:l?.211:N1.has(n)?.62:a?.365:kd.has(n)?.322:.38,g=r||i||s||N1.has(n)?0:n==="lens"?5.1:o?6.66:l?3.8:a?2.5:kd.has(n)?3.58:2.9;return{rgb:h,metal:d,opacity:u,glow:p,spec:m,rough:x,grain:g,mirror:n==="eye"?3:n==="lens"?4:0,absorption:ev[n]||0}}function B1(n,t,e,{wire:i=!1,clay:r=!1,cull:o=!0}={}){let{matrix:s,w:a,h:c,dx:l,dy:u,scale:f}=e,h=o&&ll(s,(-l-1)/f,(a-l+1)/f,(u-c-1)/f,(u+1)/f),d=[[],[],[],[]],p=[];return n.traverseVisible(m=>{if(!m.isMesh)return;let{color:x,layer:g}=m.userData;if(!t[x]||x==="film"&&(i||r))return;let _=x==="film"?1:t[x].opacity<1?3:g>1?2:0;_===0&&!g&&p.push(m),(!h||h(m))&&d[_].push(m)}),{queues:d,opaque:p}}var A4=`#version 300 es
precision highp float;
layout(location=0) in vec3 aPosition;
layout(location=1) in vec3 aNormal;
uniform mat4 uMatrix;
uniform mat3 uNormal;
uniform vec4 uFrame;
uniform float uOverlay;
out vec3 normal;
out vec3 bary;
out vec3 position;
out vec3 rest;
void main(){
  vec3 pos=(uMatrix*vec4(aPosition,1.)).xyz;
  position=pos;
  rest=aPosition;
  gl_Position=vec4(pos.xy*uFrame.xy+uFrame.zw,-(pos.z+uOverlay)/700.,1.);
  normal=uNormal*aNormal;
  int p=gl_VertexID%3;
  bary=p==0?vec3(1.,0.,0.):p==1?vec3(0.,1.,0.):vec3(0.,0.,1.);
}`,C4=`
float band(float t){return 1./(1.+t*t*t*t);}
float studio(vec3 r){
 float left=band(9.4*(.857*r.x+.515*r.z))*clamp(3.*(.857*r.z-.515*r.x),0.,1.)*band((r.y-.085)*1.45);
 float right=band(17.6*(.48*r.x-.877*r.z))*clamp(3.*(.877*r.x+.48*r.z),0.,1.)*band((r.y+.061)*1.566);
 float roof=band((r.y-.746)*10.8)*band((r.x+.29)*1.72)*clamp(r.z*4.,0.,1.);
 return .734*left+.627*right+.483*roof;
}
`,rv=`#version 300 es
precision highp float;
uniform mat3 uLight;
in vec3 normal;
out vec4 reflection;
${C4}
void main(){
  if(gl_FrontFacing)discard;
  vec3 n=normalize(normal+vec3(0.,0.,.0000001));
  vec3 r=(2.*n*n.z-vec3(0.,0.,1.))*uLight;
  float rim=1.-abs(n.z);
  reflection=vec4(.328*studio(r)+.412*rim*rim,0.,0.,1.);
}`,ov=`#version 300 es
precision highp float;
precision highp int;
uniform vec4 uPaint;
uniform float uOverlay;
uniform vec4 uFinish;
uniform vec4 uSurface;
${w4}
uniform mat3 uLight;
uniform vec2 uId;
uniform highp sampler2D uUnder;
uniform highp sampler2D uExit;
uniform highp sampler2D uBounce;
uniform float uDensity;
${C4}
${v4}
uniform bool uWire;
in vec3 normal;
in vec3 bary;
in vec3 position;
in vec3 rest;
layout(location=0) out vec4 colour;
layout(location=1) out vec4 info;
void main(){
  vec3 n=normalize(normal+vec3(0.,0.,0.0000001));
  if(uOverlay>0.&&n.z<=0.)discard;
  if(n.z<0.)n=-n;
  vec3 local=n*uLight;
  float k=max(0.,dot(local,vec3(-.486,.708,.513)));
  float f=max(0.,dot(local,vec3(.82,.201,.535)));
  float back=max(0.,dot(local,vec3(.644,.44,-.624)));
  float fres=(1.-n.z)*(1.-n.z);
  float glow=uFinish.y;
  float metal=uFinish.x;
  float spec=uSurface.x,rough=uSurface.y;
  vec3 p=position*uLight;
  vec3 r=normalize((2.*n*n.z-vec3(0.,0.,1.))*uLight+.00462*p);
  float wide=max(0.,1.-dot(r,vec3(-.486,.708,.513)));
  float key=1./(1.+wide*(5.2/(rough+.08)));
  float bar=1./(1.+max(0.,1.-dot(r,vec3(.911,.061,.408)))*(4.15/(rough+.031))+.56*r.y*r.y/(rough+.03));
  float edge=1./(1.+max(0.,1.-dot(r,vec3(-.735,.23,-.638)))*(5.9/(rough+.035)));
  float strip=bar*bar*bar,soft=key*key;
  float sheen=studio(r);
  float broad=band((r.y+.102*r.x-.305)*3.42)*clamp(1.6*r.z,0.,1.);
  float skirt=band((r.y-.13*r.x+.619)*6.44)*clamp(2.*r.z,0.,1.);
  float lightBand=soft*76.+strip*61.+edge*edge*63.+sheen*(34.+metal*58.)+broad*13.+skirt*11.;
  float gloss=spec*(lightBand+fres*(20.+34.*fres)+back*back*14.);
  float fleck=uSurface.z>0.?response(rest,uSurface.w*n.z):0.;
  if(uSurface.z>0.)gloss+=uSurface.z*fleck*(.72+gloss/(gloss+38.));
  info=vec4(n.xy*.5+.5,uId);
  if(uFinish.w==1.){
    vec4 prev=texelFetch(uUnder,ivec2(gl_FragCoord.xy),0);
    if(prev.a<=0.)discard;
    colour=vec4(mix(prev.rgb,vec3(228.,235.,244.)/255.,.014+.00176*gloss+.039*fres),prev.a);
    return;
  }
  float falloff=clamp(dot(p,vec3(-.4,.66,.51))*.00124,-.041,.061);
  float diff=.582+n.y*.072+.424*k+.14*f+.196*back+glow+.072*max(-n.y,0.)+falloff;
  float flag=band((r.y+.168+.113*r.x)*5.12)*clamp(r.z*1.71,0.,1.);
  float base=diff*(1.+metal*(.23*r.y+.252*r.z-.164-.281*flag+.18*broad+.14*skirt));
  float cool=1.-k,warm=max(0.,-n.y);
  float tint=gloss*(1.-.27*metal);
  if(uFinish.w>=3.&&!uWire){
    bool gold=uFinish.w==3.;
    float card=cards(r,fleck);
    float reflected=(.58*sheen+card+.31*strip+.24*soft)*(1.+.091*fleck);
    base=(gold?.234:.53)+.155*diff+.0024*gloss+(gold?1.63:.433)*reflected;
    tint=(gold?.23:.159)*gloss+(gold?137.:12.)*reflected*reflected;
  }
  vec3 rgb=(vec3(base)+vec3(-.019,-.004,.039)*cool+vec3(.035,.011,-.027)*warm)*uPaint.rgb+
           tint*vec3(.952+.077*soft,.985,1.072-.139*soft)+vec3(glow*18.,0.,0.);
  vec3 excess=max(rgb-212.,vec3(0.));
  rgb=min(rgb,vec3(212.))+43.*excess/(excess+43.);
  if(uWire){
    vec3 edge=smoothstep(vec3(0.),fwidth(bary)*.92,bary);
    float wire=1.-min(edge.x,min(edge.y,edge.z));
    rgb=mix(vec3(19.,26.,34.)+rgb*vec3(.12,.15,.18),vec3(155.,181.,218.)+diff*vec3(64.,42.,28.),wire);
  }
  float alpha=1.;
  float transmission=1.;
  if(uPaint.a<1.&&!uWire){
    ivec2 pixel=ivec2(gl_FragCoord.xy);
    bool rear=uFinish.w==2.;
    float leaving=texelFetch(uExit,pixel,0).r;
    float delta=(leaving-gl_FragCoord.z)*1400.;
    if(rear&&delta>-.031)discard;
    float d=rear||leaving==1.?0.:clamp(delta,0.,12.);
    float reflection=studio(r)+.155*soft+.069*strip+.075*edge*edge;
    float ret=rear||d<.026?0.:texelFetch(uBounce,pixel,0).r;
    float shine=clamp((reflection+ret)*(1.-.37*fres)+.24*fres,0.,1.);
    float lining=rear?.067:0.;
    transmission=1.-(1.-uPaint.a)*exp(-uDensity*d)*(1.-.696*fres)*(1.-.873*shine)*(1.-lining);
    float specular=clamp(shine*.905/max(.12,transmission),0.,1.);
    rgb=mix(rgb*.763+uPaint.rgb*.237,vec3(247.,251.,255.),specular);
  }
  rgb=mix(rgb,vec3(299.,151.,47.),uFinish.z*(.26+.47*fres))/255.;
  if(transmission<1.){
    vec4 prev=texelFetch(uUnder,ivec2(gl_FragCoord.xy),0);
    float prior=prev.a*(1.-transmission);
    alpha=transmission+prior;
    rgb=(rgb*transmission+prev.rgb*prior)/alpha;
  }
  colour=vec4(rgb,alpha);
}`,E4=`#version 300 es
void main(){
  vec2 a=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
  gl_Position=vec4(a,0.,1.);
}`,sv=`#version 300 es
precision highp float;
layout(location=0) in vec3 aPosition;
uniform mat4 uMatrix;
uniform vec4 uFrame;
void main(){
  vec3 q=(uMatrix*vec4(aPosition,1.)).xyz;
  gl_Position=vec4(q.xy*uFrame.xy+uFrame.zw,-q.z/700.,1.);
}`,av=`#version 300 es
precision highp float;
void main(){}`,cv=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform sampler2D uColour;
uniform sampler2D uInfo;
uniform sampler2D uDepth;
uniform float uScale;
uniform float uRadius;
uniform vec3 uRays[72];
uniform vec3 uRadii[9];
uniform vec3 uFirst[8];
uniform highp sampler2D uObstacles;
uniform mat3 uSun;
uniform vec4 uMap;
uniform vec2 uCentre;
uniform vec3 uDisk[${Kr}];
float shadow(vec3 point,vec3 normal){
  vec3 n=uSun*normal;
  if(n.z<.044||uMap.z<=0.)return 0.;
  vec3 q=uSun*point;
  vec2 uv=q.xy*uMap.z+uMap.xy;
  int size=textureSize(uObstacles,0).x;
  float total=0.;
  float bias=.147+.015*uMap.z;
  for(int i=0;i<${Kr};i++){
    vec3 tap=uDisk[i];
    ivec2 p=ivec2(floor(uv+tap.xy*uMap.w));
    if(min(p.x,p.y)<0||max(p.x,p.y)>=size)continue;
    float d=(.5-texelFetch(uObstacles,p,0).r)*1400.;
    float gap=(d-q.z)*uMap.z*n.z+dot(vec2(p)+vec2(.5)-uv,n.xy)-bias;
    total+=tap.z*clamp(gap*2.16,0.,1.);
  }
  return total*n.z;
}
out vec4 result;
int indexOf(vec2 ba){return int(ba.x*255.+.5)+(int(ba.y*255.+.5)&127)*256;}
void main(){
  ivec2 coords=ivec2(gl_FragCoord.xy);
  vec4 base=texelFetch(uColour,coords,0);
  if(base.a<=0.){result=vec4(0.);return;}
  vec4 b=texelFetch(uInfo,coords,0);
  int id=indexOf(b.ba);
  float z=texelFetch(uDepth,coords,0).r;
  vec2 xy=b.xy*2.-1.;
  vec3 normal=vec3(xy,sqrt(max(0.,1.-dot(xy,xy))));
  // Suppress contact shadows below the physical film and z-buffer offsets.
  float contactBias=max(.04,uScale*.015);
  float total=0.,outline=0.;
  ivec2 size=textureSize(uColour,0);
  int phase=coords.x%3+((size.y-1-coords.y)%3)*3;
  for(int i=0;i<8;i++){
    vec3 direction=uRays[phase*8+i];
    vec3 radii=uRadii[int(direction.z)];
    float occ=0.;
    for(int j=0;j<4;j++){
      float len=j==0?1.:radii[max(j-1,0)];
      vec2 off=j==0?uFirst[i].xy:floor(direction.xy*len+.5);
      off.y=-off.y;
      ivec2 pixel=coords+ivec2(off);
      if(min(pixel.x,pixel.y)<0||pixel.x>=size.x||pixel.y>=size.y)continue;
      float d=texelFetch(uDepth,pixel,0).r;
      float dz=(z-d)*1400.*uScale;
      if(j==0&&dz<-.2&&id!=indexOf(texelFetch(uInfo,pixel,0).ba))outline+=1.;
      if(d==1.||abs(dz)>uRadius*2.75)continue;
      vec3 v=vec3(off,dz);
      float q=(dot(v,normal)-contactBias)/length(v)-.07;
      occ=max(occ,q*(1.-len/uRadius*.45)*max(0.,1.-abs(dz)/uRadius*.39));
    }
    total+=occ;
  }
  vec3 point=vec3((gl_FragCoord.xy-uCentre)/uScale,(.5-z)*1400.);
  result=vec4(total/8.,shadow(point,normal),outline/8.,1.);
}`,lv=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
uniform sampler2D uColour;
uniform sampler2D uInfo;
uniform sampler2D uDepth;
uniform sampler2D uShading;
uniform float uScale;
uniform int uSelect;
uniform int uHover;
uniform int uQuality;
out vec4 result;
int indexOf(vec2 ba){return int(ba.x*255.+.5)+(int(ba.y*255.+.5)&127)*256;}
void main(){
  ivec2 coords=ivec2(gl_FragCoord.xy);
  vec4 base=texelFetch(uColour,coords,0);
  if(base.a<=0.){result=vec4(0.);return;}
  if(uQuality>0){
    vec4 b=texelFetch(uInfo,coords,0);
    int id=indexOf(b.ba);
    vec3 here=texelFetch(uShading,coords,0).rgb;
    float outline=floor(here.b*8.+.5);
    if(b.a<.5&&(id==uSelect||id==uHover)&&outline>1.)base.rgb=vec3(1.,.627,.227);
    else{
      float z=texelFetch(uDepth,coords,0).r;
      vec2 n=b.xy*2.-1.;
      float nz=sqrt(max(0.,1.-dot(n,n)));
      ivec2 size=textureSize(uColour,0);
      vec2 sum=here.rg;
      float weight=1.;
      for(int v=-1;v<=1;v++)for(int u=-1;u<=1;u++){
        if(u==0&&v==0)continue;
        ivec2 other=coords+ivec2(u,v);
        if(min(other.x,other.y)<0||other.x>=size.x||other.y>=size.y)continue;
        vec4 nearby=texelFetch(uShading,other,0);
        if(nearby.a<.5)continue;
        float dz=(z-texelFetch(uDepth,other,0).r)*1400.*uScale;
        vec2 dn=(b.xy-texelFetch(uInfo,other,0).xy)*2.;
        float delta=dot(vec2(u,v),n)+nz*dz;
        float gain=1./(1.+7.*dot(dn,dn)+2.57*delta*delta+.003*dz*dz);
        weight+=gain;sum+=nearby.rg*gain;
      }
      sum/=weight;
      float ao=max(.39,1.-sum.r*1.23-.075*min(1.,outline*.27));
      base.rgb*=vec3(ao,ao,ao+.06*(1.-ao))*(1.-vec3(.286,.273,.231)*sum.g);
    }
  }
  result=vec4(base.rgb*base.a,base.a);
}`;function Va(n,t,e){let i=n.createProgram();for(let[o,s]of[[n.VERTEX_SHADER,t],[n.FRAGMENT_SHADER,e]]){let a=n.createShader(o);if(n.shaderSource(a,s),n.compileShader(a),!n.getShaderParameter(a,n.COMPILE_STATUS))throw Error(n.getShaderInfoLog(a));n.attachShader(i,a),n.deleteShader(a)}if(n.linkProgram(i),!n.getProgramParameter(i,n.LINK_STATUS))throw Error(n.getProgramInfoLog(i));let r={};for(let o=0;o<n.getProgramParameter(i,n.ACTIVE_UNIFORMS);o++){let s=n.getActiveUniform(i,o).name;r[s.split("[")[0]]=n.getUniformLocation(i,s)}return{program:i,...r}}function R4(n){let t=n.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1,powerPreference:"default"});if(!t)return null;let e=Va(t,A4,ov),i=Va(t,A4,rv),r=Va(t,E4,cv),o=Va(t,sv,av),s=Va(t,E4,lv),a=t.createFramebuffer(),c=t.createTexture(),l=t.createFramebuffer(),u=t.createFramebuffer(),f=Array.from({length:6},()=>t.createTexture()),[h,d,p,m,x,g]=f,_=new WeakMap,v=new Dt,y=new Lt,b=new Uint8Array(4),S=0,M=0,T=0;t.bindFramebuffer(t.FRAMEBUFFER,l);function A(Z,ht){if(!(Z===S&&ht===M)){S=n.width=Z,M=n.height=ht,t.viewport(0,0,Z,ht),t.activeTexture(t.TEXTURE0);for(let tt of f)t.bindTexture(t.TEXTURE_2D,tt),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),tt===p||tt===x?t.texImage2D(t.TEXTURE_2D,0,t.DEPTH_COMPONENT24,Z,ht,0,t.DEPTH_COMPONENT,t.UNSIGNED_INT,null):t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Z,ht,0,t.RGBA,t.UNSIGNED_BYTE,null);if(t.bindFramebuffer(t.FRAMEBUFFER,u),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,g,0),t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,x,0),t.drawBuffers([t.COLOR_ATTACHMENT0]),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw Error("WebGL transmission buffer");t.bindFramebuffer(t.FRAMEBUFFER,l);for(let[tt,at]of[[t.COLOR_ATTACHMENT0,h],[t.COLOR_ATTACHMENT1,d],[t.DEPTH_ATTACHMENT,p]])t.framebufferTexture2D(t.FRAMEBUFFER,tt,t.TEXTURE_2D,at,0);if(t.drawBuffers([t.COLOR_ATTACHMENT0,t.COLOR_ATTACHMENT1]),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw Error("WebGL buffer")}}function E(Z){if(_.has(Z))return _.get(Z);let ht=0,tt=new WeakMap,at=t.createVertexArray();Z.traverse(nt=>{if(nt.isMesh){let Q=nt.geometry.attributes.position.count;tt.set(nt,[ht,Q]),ht+=Q}}),t.bindVertexArray(at);for(let[nt,Q]of["position","normal"].entries()){let St=new Float32Array(ht*3);Z.traverse(Ft=>{Ft.isMesh&&St.set(Ft.geometry.attributes[Q].array,tt.get(Ft)[0]*3)});let bt=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,bt),t.bufferData(t.ARRAY_BUFFER,St,t.STATIC_DRAW),t.enableVertexAttribArray(nt),t.vertexAttribPointer(nt,3,t.FLOAT,!1,0,0)}t.bindVertexArray(null);let et={vao:at,location:tt};return _.set(Z,et),et}let C=Object.keys(jn),R=new Float32Array(16),D=new Float32Array(9);function k(Z,ht){let{matrix:tt,ox:at,oy:et,size:nt,density:Q,casters:St}=Z;if(t.bindFramebuffer(t.FRAMEBUFFER,a),T!==nt){if(t.activeTexture(t.TEXTURE0+6),t.bindTexture(t.TEXTURE_2D,c),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texImage2D(t.TEXTURE_2D,0,t.DEPTH_COMPONENT24,nt,nt,0,t.DEPTH_COMPONENT,t.UNSIGNED_INT,null),t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,c,0),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE),t.checkFramebufferStatus(t.FRAMEBUFFER)!==t.FRAMEBUFFER_COMPLETE)throw Error("WebGL light depth");T=nt}t.viewport(0,0,nt,nt),t.clear(t.DEPTH_BUFFER_BIT),t.useProgram(o.program),t.uniform4f(o.uFrame,2*Q/nt,2*Q/nt,2*at/nt-1,2*et/nt-1);for(let bt of St){v.multiplyMatrices(tt,bt.matrixWorld),t.uniformMatrix4fv(o.uMatrix,!1,v.toArray(R));let[Ft,Xt]=ht.get(bt);t.drawArrays(t.TRIANGLES,Ft,Xt)}t.bindFramebuffer(t.FRAMEBUFFER,l),t.viewport(0,0,S,M)}function U(Z,ht,tt,at,et){let{select:nt=0,hover:Q=0,light:St=0,wire:bt=!1,fast:Ft=!1}=et,{vao:Xt,location:Ht}=E(Z),Pt=ul(ht,tt,at),Vt=ht.scale;t.bindFramebuffer(t.FRAMEBUFFER,l),A(tt,at),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.bindVertexArray(Xt);let ne=St*Math.PI/180,zt=Math.cos(ne),rt=Math.sin(ne),O=X=>{t.useProgram(X.program),t.uniform4f(X.uFrame,2*Vt/tt,2*Vt/at,2*ht.x/tt,-2*ht.y/at),t.uniformMatrix3fv(X.uLight,!1,[zt,0,-rt,0,1,0,rt,0,zt])},W=Object.fromEntries(C.map(X=>[X,Ha(X,et)]));Z.updateMatrixWorld(!0);let{queues:K,opaque:ot}=B1(Z,W,Pt,et),J=!Ft&&!bt&&et.shadows!==!1?F1(ot,Pt,zt,rt,et.quality,et.cull):null;J&&k(J,Ht);let Et=K[3].length&&!bt;if(Et){t.bindFramebuffer(t.FRAMEBUFFER,u),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),O(i),t.uniform1f(i.uOverlay,0);for(let X of K[3]){v.multiplyMatrices(Pt.matrix,X.matrixWorld),y.getNormalMatrix(v),t.uniformMatrix4fv(i.uMatrix,!1,v.toArray(R)),t.uniformMatrix3fv(i.uNormal,!1,y.toArray(D));let[_t,Mt]=Ht.get(X);t.drawArrays(t.TRIANGLES,_t,Mt)}t.bindFramebuffer(t.FRAMEBUFFER,l)}O(e),t.uniform1i(e.uWire,+bt);for(let[X,_t,Mt]of[[4,x,e.uExit],[5,g,e.uBounce],[3,m,e.uUnder]])t.activeTexture(t.TEXTURE0+X),t.bindTexture(t.TEXTURE_2D,_t),t.uniform1i(Mt,X);for(let X of Et?[0,1,2,4,3]:[0,1,2,3]){let _t=K[X===4?3:X];t.depthMask(X===0||X>=3),(X===1||X>=3)&&_t.length&&(t.readBuffer(t.COLOR_ATTACHMENT0),t.copyTexSubImage2D(t.TEXTURE_2D,0,0,0,0,0,tt,at));for(let Mt of _t){v.multiplyMatrices(Pt.matrix,Mt.matrixWorld),y.getNormalMatrix(v);let{color:Bt,layer:Ut,p:ie}=Mt.userData,oe=ie.idx,{rgb:jt,opacity:me,metal:ut,glow:I,spec:q,rough:B}=W[Bt];t.uniformMatrix4fv(e.uMatrix,!1,v.toArray(R)),t.uniformMatrix3fv(e.uNormal,!1,y.toArray(D)),t.uniform4f(e.uPaint,jt[0],jt[1],jt[2],me),t.uniform4f(e.uFinish,ut,I,Ut?0:nt===oe?1:Q===oe?.56:0,X===1?1:X===4?2:W[Bt].mirror||0),X>=3&&t.uniform1f(e.uDensity,W[Bt].absorption||0),t.uniform4f(e.uSurface,q,B,Ft||bt||Vt<10?0:W[Bt].grain||0,Vt),t.uniform1f(e.uOverlay,Ut>1?.003:0),t.uniform2f(e.uId,(oe&255)/255,((oe>>8)+(Ut&&X!==1?128:0))/255);let[ft,Nt]=Ht.get(Mt);t.drawArrays(t.TRIANGLES,ft,Nt)}}t.bindVertexArray(null),t.disable(t.DEPTH_TEST);let gt=(X,_t,Mt=f[_t])=>{t.activeTexture(t.TEXTURE0+_t),t.bindTexture(t.TEXTURE_2D,Mt),t.uniform1i(X,_t)},H=X=>{t.useProgram(X.program),gt(X.uColour,0),gt(X.uInfo,1),gt(X.uDepth,2),t.uniform1f(X.uScale,Vt)};if(!Ft&&!bt){t.bindFramebuffer(t.FRAMEBUFFER,u),H(r),gt(r.uObstacles,6,J?c:p),t.uniform2f(r.uCentre,Pt.dx,at-Pt.dy),J?(t.uniform4f(r.uMap,J.ox,J.oy,J.density,J.radius),t.uniform3fv(r.uDisk,za),t.uniformMatrix3fv(r.uSun,!1,J.rotation.toArray(D))):t.uniform4f(r.uMap,0,0,0,0);let X=Math.max(4,Math.min(Vt*6,Math.max(tt,at)*.063)),{rays:_t,radii:Mt,first:Bt}=U1(X);t.uniform3fv(r.uRays,_t),t.uniform3fv(r.uRadii,Mt),t.uniform3fv(r.uFirst,Bt),t.uniform1f(r.uRadius,X),t.drawArrays(t.TRIANGLES,0,3)}if(t.bindFramebuffer(t.FRAMEBUFFER,null),H(s),gt(s.uShading,5),t.uniform1i(s.uQuality,+(!Ft&&!bt)),t.uniform1i(s.uSelect,nt),t.uniform1i(s.uHover,Q),t.drawArrays(t.TRIANGLES,0,3),t.isContextLost())throw Error("WebGL context lost")}function G(Z,ht){return Z<0||ht<0||Z>=S||ht>=M?0:(t.bindFramebuffer(t.READ_FRAMEBUFFER,l),t.readBuffer(t.COLOR_ATTACHMENT1),t.readPixels(Z,M-1-ht,1,1,t.RGBA,t.UNSIGNED_BYTE,b),t.readBuffer(t.COLOR_ATTACHMENT0),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),b[2]+(b[3]&127)*256)}return{frame:U,pick:G,limit:Math.min(8192,t.getParameter(t.MAX_TEXTURE_SIZE))}}var uv=Object.keys(jn),Fd=n=>n<212?n:212+43*(n-212)/(n-169),Ii=n=>1/(1+n*n*n*n),cr=n=>n>1?1:n<0?0:n;function Ud(n,t,e){let i=Ii(9.4*(.857*n+.515*e))*cr(3*(.857*e-.515*n))*Ii((t-.085)*1.45),r=Ii(17.6*(.48*n-.877*e))*cr(3*(.877*n+.48*e))*Ii((t+.061)*1.566),o=Ii((t-.746)*10.8)*Ii((n+.29)*1.72)*cr(e*4);return .734*i+.627*r+.483*o}function I4(n,t,e,i,r={}){let{wire:o=!1,select:s=0,hover:a=0,fast:c=!1,light:l=0}=r,u=ul(t,e,i),{scale:f,dx:h,dy:d,matrix:p}=u,m=e*i,x=new Float32Array(m).fill(-1e5),g=new Uint16Array(m),_=new Uint8ClampedArray(m*4),v=r.quality===2,y=v?new Int8Array(m*3):new Uint8Array(m*2),b=new Lt,S=new Dt;n.updateMatrixWorld(!0);let M=Object.fromEntries(uv.map(et=>[et,Ha(et,r)])),{queues:T,opaque:A}=B1(n,M,u,r),E=Math.cos(l*lt),C=Math.sin(l*lt),R=!o&&!c&&!r.pickOnly&&r.shadows!==!1?F1(A,u,E,C,r.quality,r.cull):null,D=0;for(let et of T)for(let nt of et)D=Math.max(D,nt.geometry.attributes.position.count*3);let k=new Float32Array(D);if(R)for(let et of R.casters)D=Math.max(D,et.geometry.attributes.position.count*3);let U=new Float32Array(D),G,Z=s||a?new Uint8Array(m):null,ht=T[3].length&&!o&&!r.pickOnly,tt=ht?new Float32Array(m).fill(-1e5):null,at=ht?new Uint8ClampedArray(m):null;for(let et of ht?[0,1,2,4,5,3]:[0,1,2,3]){let nt=et===4,Q=et===5,St=et===3||Q,bt=et===1,Ft=T[et>=4?3:et];(bt||St)&&Ft.length&&!r.pickOnly&&(G?G.set(_):G=_.slice());for(let Xt of Ft){let{color:Ht,layer:Pt,p:Vt,placement:ne}=Xt.userData,zt=r.stampIDs?r.stampIDs.get(ne)||0:ne===r.target,{rgb:rt,metal:O,opacity:W,glow:K,spec:ot,rough:J,absorption:Et,mirror:gt}=M[Ht],H=Vt.idx,X=o||c||f<10?0:M[Ht].grain,[_t,Mt,Bt]=rt,Ut=Pt?0:s===H?1:a===H?.56:0,ie=Xt.geometry.attributes.position.array,oe=Xt.geometry.attributes.normal.array;S.multiplyMatrices(p,Xt.matrixWorld);let jt=S.elements,me=b.getNormalMatrix(S).elements;for(let ut=0;ut<ie.length;ut+=3){let I=ie[ut],q=ie[ut+1],B=ie[ut+2];U[ut]=(I*jt[0]+q*jt[4]+B*jt[8]+jt[12])*f+h,U[ut+1]=-(I*jt[1]+q*jt[5]+B*jt[9]+jt[13])*f+d,U[ut+2]=I*jt[2]+q*jt[6]+B*jt[10]+jt[14]+(Pt>1?.003:0),I=oe[ut],q=oe[ut+1],B=oe[ut+2],k[ut]=I*me[0]+q*me[3]+B*me[6],k[ut+1]=I*me[1]+q*me[4]+B*me[7],k[ut+2]=I*me[2]+q*me[5]+B*me[8]}for(let ut=0;ut<ie.length;ut+=9){if(Pt>1&&k[ut+2]<=0&&k[ut+5]<=0&&k[ut+8]<=0)continue;let I=U[ut],q=U[ut+1],B=U[ut+2],ft=U[ut+3],Nt=U[ut+4],le=U[ut+6],Fe=U[ut+7],Ce=Math.max(0,Math.ceil(Math.min(I,ft,le)-.5)),Nd=Math.max(0,Math.ceil(Math.min(q,Nt,Fe)-.5)),Bd=Math.min(e-1,Math.floor(Math.max(I,ft,le)-.5)),Od=Math.min(i-1,Math.floor(Math.max(q,Nt,Fe)-.5));if(Bd<Ce||Od<Nd)continue;let zd=ft-I,Hd=le-I,Vd=Nt-q,Gd=Fe-q,to=zd*Gd-Hd*Vd;if(Math.abs(to)<1e-4||nt&&to<0)continue;let xs=Gd/to,$a=-Hd/to,ys=-Vd/to,Xa=zd/to,H4=U[ut+5]-B,V4=U[ut+8]-B,Wd=0,$d=0,Xd=0;o&&(Wd=Math.sqrt(xs*xs+$a*$a)*.54,$d=Math.sqrt(ys*ys+Xa*Xa)*.54,Xd=Math.sqrt((xs+ys)**2+($a+Xa)**2)*.54);for(let eo=Nd;eo<=Od;eo++){let yn=xs*(Ce+.5-I)+$a*(eo+.5-q),vn=ys*(Ce+.5-I)+Xa*(eo+.5-q),Re=eo*e+Ce;for(let V1=Ce;V1<=Bd;V1++,yn+=xs,vn+=ys,Re++){let ni=1-yn-vn;if(yn<-6e-6||vn<-6e-6||ni<-6e-6)continue;let Pi=B+yn*H4+vn*V4;if(nt){if(Pi<tt[Re])continue;let Kt=k[ut]*ni+k[ut+3]*yn+k[ut+6]*vn,Ie=k[ut+1]*ni+k[ut+4]*yn+k[ut+7]*vn,an=k[ut+2]*ni+k[ut+5]*yn+k[ut+8]*vn,no=1/Math.sqrt(Kt*Kt+Ie*Ie+an*an+1e-7);Kt*=no,Ie*=no,an*=no;let Ja=2*Kt*an,ki=2*Ie*an,ip=2*an*an-1,rp=1-Math.abs(an);tt[Re]=Pi,at[Re]=255*(.328*Ud(Ja*E-ip*C,ki,ip*E+Ja*C)+.412*rp*rp);continue}if(Pi<x[Re]-1e-5||Q&&Pi>tt[Re]-.031||Pt>1&&k[ut+2]*ni+k[ut+5]*yn+k[ut+8]*vn<=0||((et===0||St)&&(x[Re]=Pi),bt||(g[Re]=H,Z&&(Z[Re]=Pt),r.mask&&(r.mask[Re]=zt)),r.pickOnly))continue;let ur=k[ut]*ni+k[ut+3]*yn+k[ut+6]*vn,Dn=k[ut+1]*ni+k[ut+4]*yn+k[ut+7]*vn,_n=k[ut+2]*ni+k[ut+5]*yn+k[ut+8]*vn,G1=(_n<0?-1:1)/Math.sqrt(ur*ur+Dn*Dn+_n*_n+1e-7);ur*=G1,Dn*=G1,_n*=G1,v?(y[Re*3]=ur*126,y[Re*3+1]=Dn*126,y[Re*3+2]=_n*126):!c&&!o&&(y[Re*2]=Math.round((ur+1)*127.5),y[Re*2+1]=Math.round((Dn+1)*127.5));let qa=ur*E-_n*C,Ya=_n*E+ur*C,qd=Math.max(0,-.486*qa+.708*Dn+.513*Ya),G4=Math.max(0,.82*qa+.201*Dn+.535*Ya),W1=Math.max(0,.644*qa+.44*Dn-.624*Ya),fr=(1-_n)*(1-_n),Yd=(V1+.5-h)/f,Zd=(d-eo-.5)/f,jd=Yd*E-Pi*C,Kd=Yd*C+Pi*E,$1=.00462,kn=2*_n*qa+C+jd*$1,tn=2*_n*Dn+Zd*$1,bn=2*_n*Ya-E+Kd*$1,X1=1/Math.sqrt(kn*kn+tn*tn+bn*bn+1e-9);kn*=X1,tn*=X1,bn*=X1;let Jd=1/(1+Math.max(0,1-(-.486*kn+.708*tn+.513*bn))*(5.2/(J+.08))),q1=1/(1+Math.max(0,1-(.911*kn+.061*tn+.408*bn))*(4.15/(J+.031))+.56*tn*tn/(J+.03)),Za=1/(1+Math.max(0,1-(-.735*kn+.23*tn-.638*bn))*(5.9/(J+.035))),Y1=q1*q1*q1,vs=Jd*Jd,Qd=Ud(kn,tn,bn),tp=Ii((tn+.102*kn-.305)*3.42)*cr(1.6*bn),ep=Ii((tn-.13*kn+.619)*6.44)*cr(2*bn),W4=vs*76+Y1*61+Za*Za*63+Qd*(34+O*58)+tp*13+ep*11,hr=ot*(W4+fr*(20+34*fr)+W1*W1*14),Z1=X?M4(ie,ut,ni,yn,vn,f*_n):0;if(X&&(hr+=X*Z1*(.72+hr/(hr+38))),bt){let Kt=Re*4;if(!_[Kt+3])continue;let Ie=.014+.00176*hr+.039*fr;_[Kt]=G[Kt]*(1-Ie)+Ie*228,_[Kt+1]=G[Kt+1]*(1-Ie)+Ie*235,_[Kt+2]=G[Kt+2]*(1-Ie)+Ie*244;continue}let $4=Math.max(-.041,Math.min(.061,(-.4*jd+.66*Zd+.51*Kd)*.00124)),_s=.582+Dn*.072+.424*qd+.14*G4+.196*W1+K+.072*Math.max(-Dn,0)+$4,X4=Ii((tn+.168+.113*kn)*5.12)*cr(bn*1.71),ja=_s*(1+O*(.23*tn+.252*bn-.164-.281*X4+.18*tp+.14*ep)),j1=1-qd,K1=Math.max(0,-Dn),Ka=hr*(1-.27*O);if(gt&&!o){let Kt=gt===3,Ie=y4(kn,tn,bn,Z1),an=(.58*Qd+Ie+.31*Y1+.24*vs)*(1+.091*Z1);ja=(Kt?.234:.53)+.155*_s+.0024*hr+(Kt?1.63:.433)*an,Ka=(Kt?.23:.159)*hr+(Kt?137:12)*an*an}let ci=Fd((ja-.019*j1+.035*K1)*_t+Ka*(.952+.077*vs)+K*18),li=Fd((ja-.004*j1+.011*K1)*Mt+Ka*.985),ui=Fd((ja+.039*j1-.027*K1)*Bt+Ka*(1.072-.139*vs));if(o){let Kt=yn<=Wd||vn<=$d||ni<=Xd;ci=Kt?155+64*_s:19+ci*.12,li=Kt?181+42*_s:26+li*.15,ui=Kt?218+28*_s:34+ui*.18}let dr=1;if(St&&!o){let Kt=Q||tt[Re]<-1e4?0:Math.max(0,Math.min(12,Pi-tt[Re])),Ie=Ud(kn,tn,bn)+.155*vs+.069*Y1+.075*Za*Za,an=Q||Kt<.026?0:at[Re]/255,no=cr((Ie+an)*(1-.37*fr)+.24*fr),Ja=Q?.067:0;dr=1-(1-W)*Math.exp(-Et*Kt)*(1-.696*fr)*(1-.873*no)*(1-Ja);let ki=cr(no*.905/Math.max(.12,dr));ci=(ci*.763+_t*.237)*(1-ki)+ki*247,li=(li*.763+Mt*.237)*(1-ki)+ki*251,ui=(ui*.763+Bt*.237)*(1-ki)+ki*255}if(Ut){let Kt=Ut*(.26+.47*fr);ci=ci*(1-Kt)+Kt*299,li=li*(1-Kt)+Kt*151,ui=ui*(1-Kt)+Kt*47}let Di=Re*4,np=255;if(St&&!o){let Kt=G[Di+3]*(1-dr)/255,Ie=dr+Kt;np=255*Ie,ci=(ci*dr+G[Di]*Kt)/Ie,li=(li*dr+G[Di+1]*Kt)/Ie,ui=(ui*dr+G[Di+2]*Kt)/Ie}_[Di]=ci,_[Di+1]=li,_[Di+2]=ui,_[Di+3]=np}}}}}if(!o&&!c&&!r.pickOnly){let et=R?x4(R,g4(R,U)):null;fv(_,g,y,x,e,i,f,r,Z,et,h,d)}return{data:_,pick:g,depth:x,width:e,height:i}}function fv(n,t,e,i,r,o,s,{select:a=0,hover:c=0,quality:l=1},u,f,h,d){let p=l===2?6:4,m=l===2?12:8,x=Math.max(.04,s*.015),g=Math.max(4,Math.min(s*6,Math.max(r,o)*.063)),_=S4(r,U1(g,m,p)),v=new Uint8ClampedArray(r*o*3),y=l===2?3:2,b=y===2?127.5:126,S=y===2?1:0;for(let M=0;M<r*o;M++){if(!t[M])continue;let T=M%r,A=Math.floor(M/r),E=M*3,C=M*y,R=i[M],D=e[C]/b-S,k=S-e[C+1]/b,U=y===2?Math.sqrt(Math.max(0,1-D*D-k*k)):e[C+2]/126,G=_[T%3+A%3*3],Z=0,ht=0;for(let tt=0;tt<m;tt++){let at=0;for(let et=tt*p;et<(tt+1)*p;et++){let nt=G[et];if(T+nt[0]<0||T+nt[0]>=r||A+nt[1]<0||A+nt[1]>=o)continue;let Q=M+nt[2],St=(i[Q]-R)*s;if(et===tt*p&&t[Q]!==t[M]&&(!t[Q]||St<-.2)&&ht++,!t[Q]||Math.abs(St)>g*2.75)continue;let bt=(D*nt[0]+k*nt[1]+U*St-x)/Math.sqrt(nt[3]+St*St)-.07;at=Math.max(at,bt*nt[4]*Math.max(0,1-Math.abs(St)/g*.39))}Z+=at}v[E]=Z*255/m,v[E+1]=f?255*f((T+.5-h)/s,(d-A-.5)/s,R,D,-k,U):0,v[E+2]=ht}for(let M=0;M<r*o;M++){if(!t[M])continue;let T=M*4,A=M*3,E=v[A+2];if(!u?.[M]&&(t[M]===a||t[M]===c)&&E>1){n[T]=255,n[T+1]=160,n[T+2]=58;continue}let C=M%r,R=Math.floor(M/r),D=M*y,k=i[M],U=e[D]/b-S,G=S-e[D+1]/b,Z=y===2?Math.sqrt(Math.max(0,1-U*U-G*G)):e[D+2]/126,ht=v[A],tt=v[A+1],at=1;for(let St=-1;St<=1;St++)if(!(R+St<0||R+St>=o))for(let bt=-1;bt<=1;bt++){if(!(bt||St)||C+bt<0||C+bt>=r)continue;let Ft=M+bt+St*r;if(!t[Ft])continue;let Xt=Ft*3,Ht=(i[Ft]-k)*s,Pt=U-(e[Ft*y]/b-S),Vt=G+(e[Ft*y+1]/b-S),ne=U*bt+G*St+Z*Ht,zt=1/(1+7*(Pt*Pt+Vt*Vt)+2.57*ne*ne+.003*Ht*Ht);ht+=zt*v[Xt],tt+=zt*v[Xt+1],at+=zt}let et=1/(255*at),nt=tt*et,Q=Math.max(.39,1-ht*et*1.23-.075*Math.min(1,E*.27));n[T]*=Q*(1-.286*nt),n[T+1]*=Q*(1-.273*nt),n[T+2]*=(Q+.06*(1-Q))*(1-.231*nt)}}var ps=n=>!n.only&&!It[n.view]&&(!n.step||[11,12,19].includes(n.step))&&!n.explode;function lr(n,t,e,i,r,o,s=1){n.beginPath(),n.strokeStyle=o,n.lineWidth=s,n.moveTo(t,e),n.lineTo(i,r),n.stroke()}function P4(n,t,e,i,r,o){if(i<=.1||r<=.1)return;n.save(),n.translate(t,e),n.scale(i,r);let s=n.createRadialGradient(0,0,0,0,0,1);s.addColorStop(0,"rgba(0,3,7,"+o+")"),s.addColorStop(.38,"rgba(0,3,7,"+o*.7+")"),s.addColorStop(1,"rgba(0,3,7,0)"),n.fillStyle=s,n.fillRect(-1,-1,2,2),n.restore()}function hv(n,t,e,i,r,o,s,a){let c=r/i;n.save(),n.translate(t,e),n.scale(1,c),n.rotate(-o*Math.PI/180);let l=Math.min(2.7*i,3e3),u=Y(i/5,16,86),f=n.createRadialGradient(0,0,0,0,0,l);f.addColorStop(0,"rgba(173,192,209,.27)"),f.addColorStop(.52,"rgba(154,181,204,.13)"),f.addColorStop(1,"rgba(154,181,204,0)"),n.beginPath();let h=Math.floor(l/u);for(let d=-h;d<=h;d++){let p=d*u;n.moveTo(p,-l),n.lineTo(p,l),n.moveTo(-l,p),n.lineTo(l,p)}n.strokeStyle=f,n.lineWidth=1.14,n.stroke(),n.restore()}function dv(n,t,e,i,r,o){let s=(c,l)=>[t+Math.cos(c)*i*l,e+Math.sin(c)*r*l],a=(c,l,u,f=0,h=2*Math.PI)=>{n.beginPath(),n.ellipse(t,e,i*c,r*c,0,f,h),n.strokeStyle=l,n.lineWidth=u,n.stroke()};a(1,"rgba(167,187,209,.48)",1),a(.953,"rgba(180,199,220,.23)",.75),a(1.05,"rgba(144,169,197,.24)",.75);for(let c=0;c<120;c++){let l=(3*c-o)*Math.PI/180,u=c%10===0;lr(n,...s(l,1.006),...s(l,u?1.045:1.022),u?"rgba(194,211,225,.48)":"rgba(154,175,195,.32)",u?1.2:.8)}for(let c=0;c<4;c++){let l=c*Math.PI*.5-o*Math.PI/180;a(1.052,c===1?"rgba(255,137,63,.87)":"rgba(198,214,228,.61)",1.7,l-.048,l+.048)}}function D4(n,t,e,i,r){let o=n.getContext("2d"),s=Math.min(2,window.devicePixelRatio||1),a=Math.round(e*s),c=Math.round(i*s);(n.width!==a||n.height!==c)&&(n.width=a,n.height=c),o.setTransform(s,0,0,s,0,0),o.clearRect(0,0,e,i);let l=ps(r),u=t.scale;if(l&&t.pitch>-14&&u*90<Math.max(e,i)*1.8){let f=-(r.motions.combine||0)*.12,[h,d]=ko(t,j(0,f,1),e,i),p=u*69.2,m=p*Y(.184+Math.sin(t.pitch*Math.PI/180)*.74,.122,1);r.grid&&(hv(o,h,d,p,m,t.yaw,e,i),dv(o,h,d,p,m,t.yaw)),P4(o,h,d,p*.91,m*.8,.43);for(let x of[-1,1]){let g=x>0?"left":"right";if(r.motions[g+"Knee"]>5||!r.study&&!It[g+"-foot"].parts.some(ei))continue;let[_,v]=ko(t,j(x*28,f,6),e,i);P4(o,_,v,u*21,u*Y(4.8+t.pitch*.16,4,20),.77)}}else if(r.grid){let f=Y(6*u,22,54),h=e/2+t.x,d=i/2+t.y,p=o.createRadialGradient(h,d,10,h,d,Math.max(e*.65,i*.62));p.addColorStop(0,"rgba(177,193,207,.132)"),p.addColorStop(.83,"rgba(163,186,209,.045)"),p.addColorStop(1,"rgba(132,159,189,0)");for(let m=h%f;m<e;m+=f)lr(o,m,0,m,i,p,m===h?.97:.8);for(let m=d%f;m<i;m+=f)lr(o,0,m,e,m,p,m===d?.97:.8);for(let m=-6;m<=6;m++)for(let x=-6;x<=6;x++){let g=h+m*f*4,_=d+x*f*4;lr(o,g-3,_,g+3,_,"rgba(167,184,202,.135)"),lr(o,g,_-3,g,_+3,"rgba(167,184,202,.135)")}}r.measure&&l&&pv(o,t,e,i)}function pv(n,t,e,i){let r=Math.max(60,e/2+t.x-Math.min(e*.365,t.scale*72)),o=l=>ko(t,j(0,l,0),e,i)[1],s=e>620;n.save(),n.lineWidth=1,lr(n,r,o(0),r,o(180),"rgba(231,238,244,.42)");for(let l=0;l<=180;l+=5){let u=o(l);lr(n,r-3,u,r+(l%20===0?7:1),u,"rgba(237,241,245,.37)")}n.font='12px "Plex", monospace',n.textAlign="right",n.textBaseline="middle";let a=s?[[180,"头顶"],[151,"肩轴"],[104,"髋轴"],[70,"膝轴"],[17,"踝轴"],[0,"足底"]]:[[180,""],[104,""],[70,""],[0,""]],c=-100;for(let[l,u]of a){let f=o(l);if(f-c<17)continue;c=f;let h=l===180;n.fillStyle=h?"#ff954c":"#c3cfdd",n.fillText((u?u+"  ":"")+l+(h?" mm":""),r-8,f),n.setLineDash([3,4]),lr(n,r,f,e/2+t.x,f,h?"rgba(255,148,72,.65)":"rgba(196,213,227,.38)"),n.setLineDash([])}n.restore()}function k4(n){let t=Ir(n.yaw,n.pitch),e=[[1,0,0],[0,1,0],[0,0,1]].flatMap((r,o)=>[1,-1].map(s=>{let a=j(...r).multiplyScalar(s).applyMatrix4(t),c=Math.hypot(a.x,a.y),l=c<.001?0:Math.max(30,17/c);return{x:45+a.x*l,y:45-a.y*l,z:a.z,i:o,sign:s}})).sort((r,o)=>r.z-o.z),i="";for(let{x:r,y:o,z:s,i:a,sign:c}of e){let l=["#fb806c","#7fd7a0","#7cb4ff"][a];i+=`<line x1="45" y1="45" x2="${r}" y2="${o}" stroke="${l}" stroke-width="${c>0?1.75:1.12}" opacity="${c>0?.92:.55}"/>`}i+='<circle cx="45" cy="45" r="3" fill="#ced7df"/>';for(let{x:r,y:o,z:s,i:a,sign:c}of e){let l=["#fc826c","#7ad19b","#79b2ff"][a],u=[["right","left"],["bottom","top"],["rear","front"]][a][+(c===1)],f=c>0?l:"#252e39";i+=`<g data-action="angle:${u}" class="axis-item"><circle cx="${r}" cy="${o}" r="${c===1?8.2:4}" fill="${f}" stroke="${l}" stroke-width="1.1"/>${c>0?`<text x="${r}" y="${o+4}" text-anchor="middle" font-size="12" font-weight="700" fill="#18212b">${"XYZ"[a]}</text>`:""}</g>`}return`<svg viewBox="0 0 90 90" fill="none" aria-hidden="true">${i}</svg>`}function L4(n,t,e,i,{onPart:r,onHover:o,onCamera:s,onReady:a}){let{canvas:c,stage:l,axes:u,studio:f}=i,h,d,p,m,x,g=0,_=0,v=1,y=0,b=0,S=!0,M=!1,T=!1,A=!1,E=!1,C=c,R=()=>{g=Math.max(2,l.clientWidth),_=Math.max(2,l.clientHeight)};function D(){h=null,d=C.getContext("2d",{alpha:!0}),d||(C=c.cloneNode(!1),c.replaceWith(C),d=C.getContext("2d",{alpha:!0})),l.dataset.engine="software"}if(e.engine!=="software")try{h=R4(C)}catch(H){console.warn("WebGL unavailable",H)}h?(l.dataset.engine="webgl2",C.addEventListener("webglcontextlost",H=>{H.preventDefault(),h&&(D(),Z())})):D();let k=()=>m?[m.yaw,m.pitch]:e.angle,U=()=>{let H=g<680,X=_<480,_t=_<348,Mt=window.innerWidth<=780,Bt=window.innerWidth>window.innerHeight&&window.innerHeight<=540,Ut=l.classList.contains("opened"),ie=Ut&&(!Mt||Bt)?Math.min(g*.47,298):0,oe=X?_t?14:40:H?66:24,jt=X?110:H?133:139;Bt&&(oe=g>540?14:42,jt=g<689?81:51),Mt&&!Bt&&(oe=Math.max(oe,72),jt=(g<=445?162:148)+Math.max(0,i.stage.clientHeight-(i.bottom?.offsetTop||_)-155),e.part?jt+=90:e.tab!=="parts"&&!e.mark&&(jt+=53),Ut&&(jt=Math.max(jt,Math.min(_-146,169+(i.toolbox?.offsetHeight||0)))));let me=H?48:66,ut=H?13:40;return g<520&&(me=window.innerWidth<=780?22:44,ut=12,window.innerWidth<=780&&(me=14,ut=14)),!H&&_>560&&g/_<1.06&&ps(e)&&(oe=76),g<645&&_>695&&ps(e)&&!Mt&&(oe=89),!ps(e)&&!X&&(oe=H?96:91,me+=12,ut+=12),e.measure&&(ut+=H?30:90),X&&g>570&&!ie&&(ut=55),Bt&&g<710&&e.tab!=="parts"&&(jt+=28),e.only&&!X&&(oe+=8),[ut,oe,me+ie,Math.min(_*(Mt&&!Bt?.69:.38),jt)]};function G(H=k(),X=null,_t=!0){if(R(),e.mark&&!e.context&&!X)return g0(Ne(e.mark),g,_,U(),H,e.macro);let Mt=X||null,Bt=Mt?.63:ps(e)?.951:e.only?.79:.885,Ut=m0(p,g,_,H,Bt,U(),Mt,_t);return Ut.box.isEmpty()&&X?G(H):(Ut.box.isEmpty()&&(Ut.scale=2,Ut.center.set(0,90,0)),Ut)}function Z(){if(!m||!p)return;let H=!S,X=window.devicePixelRatio||1,_t=h?H?Math.min(X,1.15):Math.max(1.75,X):H?Math.min(.65,400/_):Math.max(1.44,X);v=Math.max(.18,Math.min(_t,Math.sqrt((h?H?135e4:39e5:H?33e4:2e6)/(g*_)),(h?.limit||6e3)/Math.max(g,_)));let Bt=Math.round(g*v),Ut=Math.round(_*v),ie={...m,x:m.x*v,y:m.y*v,scale:m.scale*v},oe=Ot[e.part],jt={metal:e.metal,fast:H,wire:e.mode==="wire",light:e.light,select:oe&&!e.only?oe.idx:0};try{h&&h.frame(p,ie,Bt,Ut,jt)}catch(me){console.warn("Software fallback",me),D()}d&&((C.width!==Bt||C.height!==Ut)&&(C.width=Bt,C.height=Ut),x=I4(p,ie,Bt,Ut,jt),d.putImageData(new ImageData(x.data,Bt,Ut),0,0)),D4(f,m,g,_,e),ht(),u.innerHTML=k4(m),M||(M=!0,a?.(h?"webgl2":"software")),H||s?.(m)}function ht(){let H=i["mark-spot"],X=Ne(e.mark);if(H.hidden=!0,!X||!e.context||!ei(Ot[X.part]))return;let _t=fl(X),[Mt,Bt]=ko(m,_t.center,g,_),Ut=Math.PI/180,ie=Math.cos((m.yaw-_t.yaw)*Ut)*Math.cos(m.pitch*Ut)*Math.cos(_t.pitch*Ut)+Math.sin(m.pitch*Ut)*Math.sin(_t.pitch*Ut);if(ie<.24||Mt<0||Bt<0||Mt>g||Bt>_||ie<.995&&St(Mt,Bt)!==Ot[X.part].idx)return;let oe=Math.min(Math.min(g,_)*.57,Math.max(29,m.scale*Math.max(X.width,X.height||0)*1.12+12));H.style.width=H.style.height=oe+"px",H.style.left=Mt+"px",H.style.top=Bt+"px",H.dataset.side=Mt+oe*.5>g*.73?"left":"right",H.firstElementChild.textContent=X.id,H.hidden=!1}function tt(H=!1){S=!H,clearTimeout(b),H&&(b=setTimeout(()=>{T||tt()},132)),y||(y=requestAnimationFrame(()=>{y=0,Z()}))}function at(H=!0,X=null,_t=!1){p=e.study?t:n,(H||!m)&&(m=G(X||k(),null,!_t),A=!1),tt(_t)}function et(H){at(!0,H)}function nt(){e.part&&ei(Ot[e.part])&&!e.only?(m=G(k(),H=>H.key===e.part),A=!0,tt()):at()}function Q(H,X=0,_t=0,Mt=!1){Qs(m,0,0,"zoom",H,[X,_t]),A=!0,tt(Mt)}function St(H,X){if(!m||!M||H<0||X<0||H>=g||X>=_)return 0;let _t=Math.floor(H*v),Mt=Math.floor(X*v);return h?h.pick(_t,Mt):x?.pick[Mt*x.width+_t]||0}let bt=new Map,Ft=H=>{let X=l.getBoundingClientRect();return[H.clientX-X.left,H.clientY-X.top]},Xt,Ht,Pt=!1,Vt=!1,ne,zt=0,rt=0;function O(H){if(clearTimeout(ne),H.pointerType==="touch"||T||!m||y)return;let[X,_t]=Ft(H);ne=setTimeout(()=>{T||o?.(St(X,_t),X,_t)},82)}function W(){clearTimeout(ne),o?.(0)}function K(H){if(!bt.has(H.pointerId)){O(H);return}let X=H.pointerId,_t=bt.get(X),Mt=Ft(H),Bt=Mt[0]-_t[0],Ut=Mt[1]-_t[1];if(!(!Pt&&Math.hypot(Mt[0]-Xt[0],Mt[1]-Xt[1])<4)){if(Pt=!0,bt.set(X,Mt),bt.size>=2){let ie=Array.from(bt).find(([me,ut])=>me!==X)[1],oe=Math.hypot(ie[0]-_t[0],ie[1]-_t[1]),jt=Math.hypot(ie[0]-Mt[0],ie[1]-Mt[1]);Qs(m,Bt*.5,Ut*.5,"pan"),jt>0&&oe>0&&Qs(m,0,0,"zoom",jt/oe,[(Mt[0]+ie[0]-g)/2,(Mt[1]+ie[1]-_)/2]),A=!0}else Qs(m,Bt,Ut,Vt||H.shiftKey?"pan":"rotate"),(Vt||H.shiftKey)&&(A=!0);tt(!0)}}function ot(H){if(!m||H.button>2)return;H.preventDefault(),W();let X=Ft(H);bt.set(H.pointerId,X),bt.size===1?(Vt=H.button===2||H.button===1||H.shiftKey,Xt=X,Ht=performance.now(),Pt=!1):Pt=!0,T=!0,l.classList.add("drag");try{i.hit.setPointerCapture(H.pointerId)}catch{}}function J(H){if(bt.has(H.pointerId)&&(bt.delete(H.pointerId),!bt.size)){if(T=!1,l.classList.remove("drag"),Pt)tt();else if(!Vt&&H.type==="pointerup"&&performance.now()-Ht<760){let[X,_t]=Ft(H),Mt=St(X,_t),Bt=performance.now(),Ut=Bt-zt<325&&Mt===rt;zt=Bt,rt=Mt,r?.(Mt,Ut)}}}let Et=i.hit;Et.addEventListener("pointerdown",ot),Et.addEventListener("pointermove",K);for(let H of["pointerup","pointercancel","lostpointercapture"])Et.addEventListener(H,J);Et.addEventListener("pointerleave",W),Et.addEventListener("contextmenu",H=>H.preventDefault()),Et.addEventListener("wheel",H=>{if(!m)return;H.preventDefault(),W();let[X,_t]=Ft(H),Mt=H.deltaY*(H.deltaMode===1?18:H.deltaMode===2?250:1);Q(Math.exp(Math.min(.5,Math.max(-.5,-Mt*(H.ctrlKey?.007:.00135)))),X-g/2,_t-_/2,!0)},{passive:!1});function gt(){if(!m)return;let H=g,X=_;R(),(H!==g||X!==_)&&at(!0)}return new ResizeObserver(gt).observe(l),{angle:k,update:at,zoom:Q,look:et,center:nt,request:tt,resize:gt,pick:St,get cam(){return m},get zoomed(){return A},get engine(){return h?"webgl2":"software"}}}var Ee=n=>document.getElementById(n),gs=(n,t=document)=>Array.from(t.querySelectorAll(n)),Ga=(n,t)=>{n.hidden=!t,n.innerHTML=t||""},F4=(n,t)=>{n.classList.toggle("on",!!t),n.setAttribute("aria-pressed",String(!!t))},xn=()=>window.innerWidth<=780,O1=n=>(n.code||"POM")+" · "+n.name,z1=n=>n.split(":")[1];function H1(n,t,e=!1){if(!t)return;let i=t.getBoundingClientRect(),r=n.getBoundingClientRect();(e||i.top<r.top||i.bottom>r.bottom)&&(n.scrollTop+=i.top-r.top-6)}function mv(n,t){let e=Number(n.min||0),i=Number(n.max||100);n.value=t,n.style.setProperty("--level",(t-e)/(i-e)*100+"%")}function ms(n,t){gs('[data-range="'+n+'"]').forEach(e=>mv(e,t)),gs('[data-out="'+n+'"]').forEach(e=>e.textContent=t+(n==="light"?"°":"%"))}function U4({makeDisplay:n=L4,model:t=null,study:e=null}={}){let i=t||qm().root,r=e||Ym();x0((I,q)=>Fa({...D1(),view:I,mark:q,stand:!1,effects:"hide"}));let o=Td(location.search);Fa(o);let s=Object.fromEntries(["stage","studio","kit","hit","mark-spot","bottom","catalog","pane-top","pane-list","pane-middle","pane-bottom","selection","toolbox","legal","guidebar","modal","pick-desc","exploder","empty","toast","hover","header","workbench","aria"].map(I=>[I,Ee(I)]));s.axes=Ee("axis"),s.canvas=s.kit;let{stage:a,catalog:c,modal:l}=s,u=s["pane-list"],f=s["pane-top"],h=s["pane-middle"],d=s["pane-bottom"],p="",m="",x="",g=window.innerWidth,_,v,y=null,b;function S(I){s.toast.textContent=I,s.toast.hidden=!1,clearTimeout(_),_=setTimeout(()=>s.toast.hidden=!0,2400)}function M(){s.toast.hidden=!0,s.hover.hidden=!0}function T(I=location.pathname){return I+Ad(o,b?.cam)}function A(){try{let I=T();location.protocol!=="file:"&&I!==location.pathname+location.search&&history.replaceState(null,"",I)}catch{}}function E(I){s.workbench.classList.toggle("closed",!I),s.workbench.classList.toggle("sidebar",I),c.setAttribute("aria-hidden",String(!I)),c.inert=!I,I&&xn()&&at(!1)}function C(){xn()&&E(!1)}function R(){let I=xn()||s.workbench.classList.contains("closed");s["pick-desc"].hidden=!o.part||!I,s.guidebar.hidden=!!o.mark||o.tab==="parts"||!!o.part||!I}function D(I,q=""){l.open||(y=document.activeElement),o.modal=I,l.dataset.panel=I.split(":")[0],l.innerHTML=p4(o,b?.engine),l.open||l.showModal(),I==="prints"&&k(),I==="copy"&&(Ee("copy-url").value=q||Z(),Ee("copy-url").focus(),Ee("copy-url").select())}function k(){let I=Ee("proof-window");if(!I)return;let q=I.querySelector(".paper-cell.picked");if(q&&o.inkZoom>1&&q.getBoundingClientRect){let B=q.getBoundingClientRect(),ft=I.getBoundingClientRect();I.scrollLeft=B.left-ft.left+(B.width-I.clientWidth)*.5,I.scrollTop=B.top-ft.top+(B.height-I.clientHeight)*.5;return}I.scrollLeft=(I.scrollWidth-I.clientWidth)*.5,I.scrollTop=(I.scrollHeight-I.clientHeight)*.5}function U(I,q=1,B=l.open?o.proofMode:"ink"){!ri.includes(I)||![1,2,4].includes(q)||(I!==o.proof&&(o.imprint=""),o.proofMode=B==="trim"&&!io[I]?"ink":B,o.proof=I,o.inkZoom=q,D("prints"),Ee("proof-window").focus({preventScroll:!0}),A())}function G(I=!0){l.open&&l.close(),o.modal="",I&&y?.isConnected&&y.focus({preventScroll:!0}),y=null,A()}function Z(){let I={...o};return["prints","recheck","refs","compare","ortho","guide","ledger","report"].includes(I.modal)||(I.modal=""),location.href.split(/[?#]/)[0]+Ad(I,b?.cam)}async function ht(){let I=Z();try{if(!navigator.clipboard)throw Error("clipboard unavailable");await navigator.clipboard.writeText(I),l.open&&G(),S("当前视图链接已复制")}catch{D("copy",I)}}function tt(){let I=s.toolbox.querySelector(".tool-body")?.scrollTop||0,q=m!==o.tool;Ga(s.toolbox,d4(o)),!q&&o.tool&&(s.toolbox.querySelector(".tool-body").scrollTop=I),m=o.tool,a.classList.toggle("opened",!!o.tool),gs('[data-action^="tool:"]').forEach(B=>F4(B,z1(B.dataset.action)===o.tool))}function at(I=!0){o.tool&&(o.tool="",tt(),I&&b.update(!0))}function et({scroll:I="",preserveInput:q=!0}={}){let B=u.scrollTop,ft=p!==o.tab,Nt=Ee("query");if(o.mark)!Nt||ft||!q?f.innerHTML=M0(o):Nt.value!==o.query&&(Nt.value=o.query),f.classList.toggle("searching",!!o.query),h.innerHTML=w0(o),u.innerHTML=S0(o),d.innerHTML=T0(o);else if(o.tab==="parts")!Nt||ft||!q?f.innerHTML=r4(o):Nt.value!==o.query&&(Nt.value=o.query),f.classList.toggle("searching",!!o.query),h.innerHTML=s4(o),u.innerHTML=c4(o),d.innerHTML=o4(o);else{let le=f4(o);f.innerHTML=le.top,h.innerHTML="",u.innerHTML=le.body,d.innerHTML=le.bottom}c.dataset.view=o.tab,s.selection.innerHTML=Rd(o),o.part&&(s["pick-desc"].innerHTML=Rd(o)),Ga(s.guidebar,h4(o)),R(),Ee("mobile-open").textContent={parts:"零件",steps:"步骤",flow:"流程",marks:"清单"}[o.tab],p=o.tab,u.scrollTop=ft||I==="top"?0:B,o.tab==="parts"&&I==="part"&&H1(u,u.querySelector('[data-part="'+o.part+'"]')),o.tab==="parts"&&I==="group"&&H1(u,u.querySelector('[data-group="'+o.expanded+'"]'),!0),o.mark&&(ft||I==="step"||I==="mark")&&H1(u,u.querySelector('.mark-row[aria-pressed="true"]')),!o.mark&&o.tab!=="parts"&&(ft||I==="step")&&H1(u,u.querySelector(".guide-item.current"),!0)}function nt(){gs("#navigation [data-action]").forEach(le=>le.setAttribute("aria-current",z1(le.dataset.action)===o.tab?"page":"false")),Ee("model-title").innerHTML=o.mark?A0(o):l4(o),a.classList.toggle("checking",!!o.mark),Ga(Ee("mark-controls"),o.mark?Ef(o):""),gs(".mode").forEach(le=>{let Fe=z1(le.dataset.action);F4(le,Fe===o.mode),le.disabled=Fe==="frame"&&(o.mark||o.only||o.study||!!(It[o.view]&&!It[o.view].parts.some(Ce=>Ce.inside)))});let I=!!o.mark||o.only||o.study;Ee("explode").disabled=I,s.exploder.classList.toggle("muted",I),ms("explode",o.explode),a.classList.toggle("guide-mode",o.tab!=="parts"),a.classList.toggle("has-selection",!!o.part),a.classList.toggle("solo",!!o.only);let q=o.study||fe.some(ei);Ga(s.empty,q?"":`<div>${At("blind",28)}<p>当前范围内没有可见零件</p>${mt("restore-hidden","恢复显示","soft")}</div>`);let B=document.fullscreenElement||document.documentElement.classList.contains("focus-screen"),ft=B?"退出全屏":"全屏查看",Nt=document.querySelector(".full-button");Nt.innerHTML=At(B?"restore":"maximize",19),Nt.title=ft,Nt.setAttribute("aria-label",ft)}function Q({fit:I=!0,pose:q=!1,scroll:B="",renderList:ft=!0}={}){M(),Et(Fa(o)),nt(),ft&&et({scroll:B}),tt(),b.update(I,q?o.angle:null),A()}function St(I,q=!1,B=!1){!It[I]&&I!=="full"||($n(o,I,q),o.mode==="frame"&&I!=="full"&&!It[I].parts.some(ft=>ft.inside)&&(o.mode="solid"),I!=="full"&&It[I].parts.every(ft=>o.hidden.has(ft.key))&&Na(o,It[I],!0),B||C(),Q({pose:!0,scroll:I==="full"?"top":"group"}))}function bt(I){Zr(o,I),Q({pose:!0,scroll:"step"})}function Ft(I){o.tab==="steps"?Zr(o,I):hs(o,I),Q({pose:!0,scroll:"step"})}function Xt(I){if(I<1)return;let q=o.tab==="steps"?qr.length:Wn.length;if(I>q){zt();return}Ft(I)}function Ht(I,q=!0,B=!1){let ft=Ne(I);ft&&(fs(o,I,q),B||C(),Q({pose:!0,scroll:"mark"}),s.aria.textContent=ft.id+" · "+ft.name+" · "+ft.location)}function Pt(I){let q=kr(o),B=q.findIndex(Nt=>Nt.key===o.mark);if(!q.length){S("请先清除筛选");return}let ft=B<0?I<0?q.length-1:0:(B+q.length+I)%q.length;Ht(q[ft].key)}function Vt(I,q=!1){q&&(o.query=""),o.filter=I;let B=kr(o);B.length&&!B.some(ft=>ft.key===o.mark)?Ht(B[0].key,!0,!0):(et({scroll:"mark"}),nt(),A())}function ne(I){if(I===o.tab&&xn()&&s.workbench.classList.contains("closed")){E(!0),R();return}if(E(!0),I==="marks"){let q=o.mark||Ot[o.part]?.markings?.[0]?.key||It[o.view]?.parts.find(B=>B.markings?.length)?.markings[0].key||ta;return Ht(q,!0,!0)}I==="parts"&&$n(o,"full"),I==="steps"&&Zr(o,o.step||1),I==="flow"&&hs(o,o.flow||1),Q({pose:!0,scroll:I==="parts"?"top":"step"})}function zt(){Yr(o,{grid:!0}),E(!xn()),Q({pose:!0,scroll:"top"})}function rt(){if(o.mark)o.context=o.macro=!1,fs(o,o.mark),o.light=0,o.metal=!1;else if(o.flow)hs(o,o.flow);else if(o.step)Zr(o,o.step);else{let I=o.view;Yr(o,{view:I,expanded:It[I]?I:"",angle:It[I]?.angle||L1,grid:!0})}Q({pose:!0,scroll:o.tab==="parts"?"group":"step"}),S("已恢复当前视图")}function O(){let I=o.only||b.zoomed||xn();o.part="",o.only=!1,Q({fit:I})}function W(I,q=!1,B=!1){let ft=Ot[I];if(!ft)return;let Nt=o.only,le=!ei(ft),Fe=o.query,Ce=B||!q&&(le||o.view!==ft.group&&!o.query&&o.view!=="full"||!!Fe);Ce&&($n(o,ft.group,!0),o.query=B?"":Fe,!ft.inside&&o.mode==="frame"&&(o.mode="solid"),ft.effect&&o.effects==="hide"&&(o.effects="auto"),ft.support&&(o.stand=!0,o.motions={...o.motions,fold:0})),o.only=!1,o.part=I,o.hidden.delete(I),o.expanded=ft.group,o.query&&!Io(ft,o.query)&&(o.query=""),C(),!xn()&&s.workbench.classList.contains("closed")&&o.tab==="parts"&&!q&&E(!0),Q({fit:Ce||Nt||xn()&&!b.zoomed,pose:Ce,scroll:"part"}),s.aria.textContent="已选中 "+O1(ft)}function K(I,q){if(M(),o.tool&&a.clientWidth<775){at();return}if(o.study){let ft=r.children[I-1e3]?.name;It[ft]&&S(It[ft].name+" · 比例草模");return}if(o.mark){let ft=fe[I-1];ft&&ei(ft)?D("part-info:"+ft.key):q&&b.update(!0);return}if(!I){o.part?O():o.tool?at():q&&b.update(!0);return}let B=fe[I-1];if(!(!B||!ei(B))){if(q&&o.part===B.key){b.center();return}o.only&&o.part===B.key||W(B.key,!0)}}function ot(I,q,B){let ft=fe[I-1];if(!ft||!ei(ft)||o.study){s.hover.hidden=!0;return}s.hover.textContent=O1(ft),s.hover.hidden=!1;let Nt=s.hover;Nt.style.left=Math.max(8,Math.min(q+14,a.clientWidth-Nt.offsetWidth-8))+"px",Nt.style.top=Math.max(6,B<46?B+15:B-Nt.offsetHeight-11)+"px"}function J(I){Ee("startup").hidden=!0,Ee("cover").hidden=!0,document.documentElement.dataset.engine=I,a.classList.add("ready")}function Et(I,q){if(!I.limit)return;let{pair:B,changed:ft,moves:Nt}=I.limit;if(o.motions={...Nt},q)for(let Ce of new Set([...ft,q]))ms("motion:"+Ce,Math.round(I.values[Ce]||0));let le=ft.includes(q)?q:ft[0],Fe=le&&Vn[le]?Vn[le][0]+" "+Math.round(I.values[le]||0)+"%":"装备限位";S(Fe+" · "+B.map(Ce=>Ce.code||"POM").join(" 靠近 "))}function gt(I,q,B=!1){let ft=z1(I);if(I==="explode")o.explode=gn(q);else if(I==="light")o.light=gn(q,-85,85);else if(I.startsWith("motion:"))t4(o,ft,q);else return;if(ms(I,q),(ft==="rail"||ft==="leftShoulder")&&ms("motion:leftShoulder",Math.round(Gn(o).values.leftShoulder||0)),ft==="hatch"||ft==="blockDoor")for(let Fe of["hatch","blockDoor"])ms("motion:"+Fe,o.motions[Fe]||0);if(ft==="fold")for(let Fe of["canopy","missiles","blockDoor"])ms("motion:"+Fe,o.motions[Fe]||0),gs('[data-range="motion:'+Fe+'"]').forEach(Ce=>{Ce.disabled=Fe==="blockDoor"?o.motions.fold!==100:o.motions.fold>0,Ce.closest(".range-row")?.classList.toggle("dim",Ce.disabled)});let Nt=Fa(o);ft&&Et(Nt,ft);let le=I==="explode"||I!=="light"&&!b.zoomed;B&&(nt(),A()),b.update(le,null,!B)}function H(){o.part&&(o.only=!o.only,o.hidden.delete(o.part),o.only?(o.tool="",o.angle=It[Ot[o.part].group].angle):o.angle=Ua(o),C(),Q({pose:!0,scroll:"part"}))}function X(I){let q=It[I];if(!q)return;if(!q.node.visible){Na(o,q,!0),St(I,!0);return}let B=q.parts.every(ft=>o.hidden.has(ft.key));Na(o,q,B),Q()}function _t(I){C(),o.tool=o.tool===I?"":I,o.tool&&o.part&&xn()&&(o.part="",o.only=!1),Q()}function Mt(I){I==="frame"&&(o.study||o.mark)||(I==="frame"&&o.part&&!Ot[o.part].inside&&(o.part=""),o.mode=I,Q())}function Bt(I,q){let B=Ua(o),ft=b.angle().every((Nt,le)=>Math.abs(Nt-B[le])<.01);o[I]=q,wd(o),o.motions={},o.part="",o.only=!1,o.gear=!0,ft&&(o.angle=Ua(o)),Q({pose:ft})}function Ut(I){if(I==="light"||I==="surface"){o.compare=I,o.compareAngle=0,o.wipe=!0,o.divider=50,D("compare"),A();return}if(I==="marks")return Ht(ta,!1);if(["recheck","refs","guide","ledger","ortho","compare","report"].includes(I)){D(I),A();return}if(I==="antenna"){W("head-d15"),o.only||H();return}if(I==="side"||I==="back"){b.look(vi[I==="back"?"rear":"side"]),C();return}if(I==="mechanism"||I==="finish"){_t(I==="mechanism"?"motion":"finish");return}if(I==="mesh"){Mt(o.mode==="wire"?"solid":"wire"),C();return}if(I==="burst"||I==="assembled"){o.explode=I==="assembled"||o.explode?0:92,C(),Q();return}if(I==="blade"||I==="spear"||I==="core"){let q=I==="blade"?"sabers":I==="spear"?"javelin":"core";o.flow===8&&I!=="core"?(o.view=q,o.angle=It[q].angle,o.part="",o.only=!1,o.effects="auto",o.mode="solid",o.explode=0):$n(o,q),C(),Q({pose:!0})}}function ie(I){if(o.mark){o.query=I,et({scroll:"top"}),Ga(Ee("mark-controls"),Ef(o)),A();return}o.tab!=="parts"&&($n(o,"full"),E(!0)),o.query=I,o.expanded="",et({scroll:"top"}),A()}function oe(){!o.mark&&o.tab!=="parts"&&($n(o,"full"),Q({pose:!0,scroll:"top"})),E(!0),R(),Ee("query").focus(),Ee("query").select()}async function jt(){let I=document.documentElement;try{document.fullscreenElement?await document.exitFullscreen():I.classList.contains("focus-screen")?I.classList.remove("focus-screen"):I.requestFullscreen?await I.requestFullscreen():I.classList.add("focus-screen")}catch{I.classList.toggle("focus-screen")}nt(),b.resize()}function me(I){if(!I)return;let[q,B]=I.split(":"),ft=["proof","proof-mode","proof-site","proof-pick","proof-stock","proof-tint","proof-step","proof-zoom","ink-pair","ink-scene","modal","part-info","step-list","source","compare-part","compare-angle","comparison","ortho","copy","close-modal"];switch(l.open&&!ft.includes(q)&&G(!1),q){case"home":return zt();case"mark":{let Nt=o.mark&&kr(o).some(le=>le.key===B);return Ht(B,!!Nt)}case"proof":return U(B);case"proof-step":return U(Tf(o.proof,B==="prev"?-1:1));case"proof-zoom":return U(o.proof,+B);case"proof-mode":return["sheet","trim","ink"].includes(B)?U(o.proof,1,B):void 0;case"proof-site":return Ne(B)?.id!==o.proof?void 0:(o.imprint=B,U(o.proof,o.inkZoom,"trim"));case"proof-pick":return U(B,1,"ink");case"proof-stock":{let Nt=Er.find(le=>le.layer===+B);return Nt?U(Nt.ids.includes(o.proof)?o.proof:Nt.ids[0],1,"sheet"):void 0}case"proof-tint":return o.paperTone=!o.paperTone,U(o.proof,o.inkZoom,"sheet");case"proof-mark":{if(!Ne(B))return;fs(o,B,!1),o.macro=!0,C(),Q({pose:!0,scroll:"mark"}),s.hit.focus();return}case"ink-filter":return Vt(B);case"ink-clear":return Vt("all",!0);case"ink-step":return Pt(B==="prev"?-1:1);case"ink-toggle":return!o.mark||!["peel","macro","context"].includes(B)?void 0:(o[B]=!o[B],B==="context"&&(o.macro=!1),B==="macro"&&(o.context=!1),B==="peel"?Q({renderList:!1,fit:!1}):(o.angle=Ne(o.mark).readingAngle,Q({pose:!0,renderList:!1})));case"ink-scene":{let Nt=Lo(+B);if(Nt<0)return;o.fromPrint=+B,o.recheck=Nt,D("recheck"),A();return}case"ink-pair":o.fromPrint=0,o.recheck=Dr[+B]?+B:0,D("recheck"),A();return;case"tab":return ne(B);case"collapse":E(!1),R();return;case"expand":E(!0),R();return;case"clear":ie(""),Ee("query").focus();return;case"search":{o.tab!=="parts"&&$n(o,"full"),E(!0),ie(B),Q({pose:!0,scroll:"top"});return}case"restore-hidden":return o.hidden.clear(),o.mode==="frame"&&(o.mode="solid"),o.effects="auto",o.stand=!0,Q();case"full":return St("full",!0);case"group":return St(B,!0);case"expand-group":o.expanded=o.expanded===B?"":B,et({scroll:o.expanded?"group":""});return;case"eye-group":return X(B);case"spread":{let Nt=o.spread;It[B].node.visible||($n(o,B,!0),Na(o,It[B],!0),o.expanded=B),Nt.has(B)?(Nt.delete(B),o.explode&&o.view===B&&(o.explode=0)):(Nt.add(B),o.part="",o.only=!1),C(),Q({scroll:"group"});return}case"part":return W(B);case"locate":return W(B,!1,!0);case"deselect":return O();case"only":return H();case"hide":{o.hidden.has(B)?o.hidden.delete(B):(o.hidden.add(B),B===o.part&&(o.part="",o.only=!1)),Q();return}case"detach":{let Nt=o.detach.has(B);o.only=!1,o.hidden.delete(B),Nt?o.detach.delete(B):o.detach.add(B),C(),Q(),S(Nt?"已装回 "+O1(Ot[B]):"已拆下 "+O1(Ot[B]));return}case"close-tool":return at();case"tool":return _t(B);case"toggle":return o[B]=!o[B],(B==="stand"||B==="gear")&&o.part&&(o.part="",o.only=!1),Q({fit:B!=="grid"&&B!=="metal"});case"mode":return Mt(B);case"weapon":case"shield":case"carry":return Bt(q,B);case"decals":return o.decals=B,Q({fit:!1});case"effects":return o.effects=B,B==="hide"&&Ot[o.part]?.effect&&(o.part=""),Q();case"neutral":return o.motions={},Q();case"gear-ready":return $n(o,"full"),o.mode="solid",o.tool="gear",o.gear=!0,Q({pose:!0,scroll:"top"});case"finish-default":return o.light=0,o.metal=!1,o.decals="guide",o.grid=!0,o.effects=o.mark?"hide":"auto",o.peel=!1,Q();case"angle":vi[B]&&b.look(vi[B]);return;case"base-angle":b.look(Ua(o));return;case"zoom":return b.zoom(B==="in"?1.22:1/1.22);case"fit":return b.update(!0);case"fullscreen":return jt();case"visit":Ft(+B);return;case"step":E(!0),bt(+B);return;case"previous":return Xt((o.step||o.flow)-1);case"next":return Xt((o.step||o.flow)+1);case"demo":return Ut(B);case"reset":return rt();case"modal":{if(B==="prints")return o.imprint="",U(Ne(o.mark)?.id||"H",1,"ink");B==="recheck"&&(o.fromPrint=0,o.recheck=na(o.mark)),D(B),A();return}case"source":case"part-info":case"step-list":return D(I);case"close-modal":return G();case"comparison":{if(o.modal!=="recheck"&&o.modal!=="compare")return;o.wipe=B==="1",D(o.modal),A(),(Ee("wipe-range")||l.querySelector('[data-action="comparison:0"]'))?.focus({preventScroll:!0});return}case"compare-part":o.compare=B,o.compareAngle=0,D("compare"),A();return;case"compare-angle":o.compareAngle=+B,D("compare"),A();return;case"ortho":o.ortho=+B,D("ortho"),A();return;case"copy":return ht()}}document.addEventListener("click",I=>{let q=I.target.closest("[data-action]");if(q&&!q.disabled){me(q.dataset.action);return}if(I.target===l){let B=l.getBoundingClientRect();(I.clientX<=B.left||I.clientX>=B.right||I.clientY<=B.top||I.clientY>=B.bottom)&&G()}}),document.addEventListener("input",I=>{I.target.id==="wipe-range"?(o.divider=Math.round(Math.max(0,Math.min(100,+I.target.value))),Ee("wipe-box").style.setProperty("--divider",o.divider+"%"),I.target.setAttribute("aria-valuetext",o.divider+"% 位置")):I.target.id==="query"?ie(I.target.value):I.target.dataset.range&&gt(I.target.dataset.range,+I.target.value,!1)}),document.addEventListener("change",I=>{I.target.id==="wipe-range"?A():I.target.dataset.range&&gt(I.target.dataset.range,+I.target.value,!0)});let ut;l.addEventListener("pointerdown",I=>{let q=I.target.closest("#proof-window");!q||o.inkZoom===1||I.pointerType!=="mouse"||I.button!==0||I.clientX-q.getBoundingClientRect().left>=q.clientWidth||I.clientY-q.getBoundingClientRect().top>=q.clientHeight||(ut={el:q,x:I.clientX+q.scrollLeft,y:I.clientY+q.scrollTop,id:I.pointerId,drag:!1},I.preventDefault())}),l.addEventListener("pointermove",I=>{if(!(ut?.id!==I.pointerId||!ut)){if(!ut.drag){let q=ut.x-I.clientX-ut.el.scrollLeft,B=ut.y-I.clientY-ut.el.scrollTop;if(Math.hypot(q,B)<3)return;ut.el.setPointerCapture(I.pointerId),ut.drag=!0}ut.el.scrollLeft=ut.x-I.clientX,ut.el.scrollTop=ut.y-I.clientY}}),l.addEventListener("pointerleave",()=>{ut?.drag||(ut=null)});for(let I of["pointerup","pointercancel","lostpointercapture"])l.addEventListener(I,q=>{ut?.id===q.pointerId&&(ut=null)});return l.addEventListener("cancel",I=>{I.preventDefault(),G()}),document.addEventListener("keydown",I=>{if(l.open){o.modal==="prints"&&!I.ctrlKey&&!I.altKey&&!I.metaKey&&((I.key==="["||I.key==="]")&&(I.preventDefault(),U(Tf(o.proof,I.key==="["?-1:1))),["=","+","-","0"].includes(I.key)&&(I.preventDefault(),U(o.proof,I.key==="0"?1:Math.max(1,Math.min(4,o.inkZoom*(I.key==="-"?.5:2))))));return}if(I.key==="Escape"){document.documentElement.classList.contains("focus-screen")?(document.documentElement.classList.remove("focus-screen"),nt()):document.activeElement===Ee("query")&&o.query?ie(""):o.tool?at():o.only?H():o.part?O():xn()?E(!1):o.view!=="full"&&zt();return}if(I.key==="Enter"&&I.target.id==="query"){if(I.isComposing)return;if(o.mark&&o.query.trim().normalize("NFKC").toUpperCase()==="J"){U("J");return}if(o.mark){let ft=kr(o)[0];ft&&(Ht(ft.key),xn()&&s.hit.focus());return}let B=fe.find(ft=>Io(ft,o.query));B&&o.query.trim()&&W(B.key);return}if(I.ctrlKey||I.altKey||I.metaKey||I.target.tagName==="INPUT")return;let q=I.key.toLowerCase();if(q==="/")I.preventDefault(),oe();else if(o.mark&&(q==="["||q==="]"))I.preventDefault(),Pt(q==="["?-1:1);else if(q==="f")b.update(!0);else if(q==="r")rt();else if(q==="+"||q==="=")b.zoom(1.2);else if(q==="-")b.zoom(1/1.2);else if(I.target===s.hit&&q.startsWith("arrow")){I.preventDefault();let[B,ft]=b.angle();B+=q==="arrowleft"?-15:q==="arrowright"?15:0,ft+=q==="arrowup"?10:q==="arrowdown"?-10:0,b.look([(B+540)%360-180,gn(ft,-89,89)])}}),document.addEventListener("fullscreenchange",nt),window.addEventListener("resize",()=>{g<=780!==xn()&&(E(!xn()),R()),g=window.innerWidth,b.resize()}),window.addEventListener("popstate",()=>{Object.assign(o,Td(location.search)),Q({pose:!0,scroll:"step"}),o.modal?D(o.modal):l.open&&G()}),s.workbench.classList.remove("initial"),E(!xn()),b=n(i,r,o,s,{onReady:J,onPart:K,onCamera:A,onHover:ot}),Q({pose:!0,scroll:o.part?"part":o.expanded?"group":"step"}),o.modal&&D(o.modal),{s:o,ui:s,display:b,draw:Q,act:me,changeRange:gt,selectPart:W,onPart:K,search:ie,shareURL:Z}}function gv([n,t,e,i]){switch(n){case"neck":return Xh(t);case"slide":return Eh(t);case"ankle":return lh(t,e,i);case"elbow":return wh(t,e).track;case"knee":return mh(t);default:throw Error("Unknown linkage")}}function xv(n,t,e,i){let r=new se,o=new Uint16Array(i),s=t[6],a=n[6],c=0;for(let u=0;u<i;u++){if(c=c+a[s+u]+(a[s+i+u]<<8)&65535,c>=e)throw Error("Invalid corner");o[u]=c}t[6]+=i*2;let l=new Uint32Array(e);for(let u=0;u<2;u++){let f=new Uint32Array(i*3);for(let h=0;h<3;h++){let d=u*3+h,p=n[d],m=t[d];c=0;for(let x=0;x<e;x++){let g=m+x,_=p[g]|p[g+e]<<8|p[g+2*e]<<16|p[g+3*e]<<24;l[x]=c=c+_>>>0}for(let x=0;x<i;x++)f[3*x+h]=l[o[x]];t[d]+=e*4}r.setAttribute(u?"normal":"position",new Se(new Float32Array(f.buffer),3))}return r.computeBoundingBox(),r}function yv(n){let t=new DataView(n.buffer,n.byteOffset,n.length).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(n.subarray(4,4+t)));if(e.version!==1||e.rows.length!==fe.length||e.lengths.length!==7||new Set(e.rows.map(({key:a})=>a)).size!==fe.length)throw Error("Model data mismatch");let i=t+4,r=e.lengths.map(a=>{if(!Number.isSafeInteger(a)||a<0)throw Error("Invalid stream length");let c=n.subarray(i,i+a);return i+=a,c});if(i!==n.length)throw Error("Truncated mesh data");let o=Array(7).fill(0),s=new ln;ol(),al();for(let{key:a,dir:c,side:l,inside:u,effect:f,joint:h,support:d,motion:p,decals:m,rest:x,surfaces:g}of e.rows){let _=Ot[a],v=new ln;if(!Object.hasOwn(Ot,a))throw Error("Unknown part");for(let y of p)y.solver&&(y.track=gv(y.solver));_.rest.fromArray(x),Object.assign(_,{node:v,dir:c,side:l,inside:u,effect:f,joint:h,support:d,motion:p,decals:m,box:new Yt}),v.name=a,v.matrixAutoUpdate=!1,v.userData.p=_,It[_.group].node.add(v);for(let[y,b,S,M,T]of g){if(!Object.hasOwn(jn,y)||!Number.isInteger(T)||T<3||T>3e6||!Number.isInteger(M)||M<1||M>65536||T%3)throw Error("Invalid mesh");let A=xv(r,o,M,T),E=new Hi(A,null);E.name=a,E.userData={color:y,layer:b,p:_,placement:S},v.add(E),_.box.union(A.boundingBox)}_.center=_.box.getCenter(j()),_.radius=_.box.getSize(j()).length()*.5}if(r.some((a,c)=>a.length!==o[c]))throw Error("Incomplete geometry");for(let a of e.placements){if(!Object.hasOwn(Ot,a.part))throw Error("Unknown marking owner");Ve.push(a),Ot[a.part].markings.push(a)}for(let a of un)s.add(a.node);return{root:s,stats:e.stats}}async function N4(n){let t=new Blob(n).stream().pipeThrough(new DecompressionStream("gzip")),e=new Uint8Array(await new Response(t).arrayBuffer());return yv(e).root}async function B4(n){if(!n?.length||typeof DecompressionStream!="function")return null;try{let t=n.map(e=>{if(Uint8Array.fromBase64)return Uint8Array.fromBase64(e);let i=atob(e),r=new Uint8Array(i.length);for(let o=0;o<i.length;o++)r[o]=i.charCodeAt(o);return r});return await N4(t)}catch{return null}}async function O4(n){if(!n.length||typeof DecompressionStream!="function"||location.protocol==="file:")return null;let t=globalThis.navigator?.connection;if(t?.saveData||t?.downlink&&t.downlink<5)return null;let e=new AbortController,i=setTimeout(()=>e.abort(),3900);try{let r=await Promise.all(n.map(async o=>{let s=await fetch(o,{signal:e.signal});if(!s.ok)throw Error("Missing mesh data");return s.arrayBuffer()}));return await N4(r)}catch{return e.abort(),null}finally{clearTimeout(i)}}var z4=typeof z>"u"?[]:z;if(z4.length)O4(z4).then(Wa,()=>Wa(null));else if(globalThis.__kitMesh){let n=globalThis.__kitMesh;delete globalThis.__kitMesh,B4(n).then(Wa,()=>Wa(null))}else Wa(null);function Wa(n){try{U4({model:n})}catch(t){console.error(t);let e=document.getElementById("startup");e.textContent="三维视图加载失败，请尝试软件模式。";let i=document.createElement("a");i.href="?engine=software",i.textContent="使用软件渲染",e.appendChild(i),e.hidden=!1}}})();
