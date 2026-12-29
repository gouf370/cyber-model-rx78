// Blue sleeve, white fork and its open-ended clip. The seat module
// translates along +Z inside the sleeve. V-shaped facets behind the
// canopy are modelled on the unpainted parts in m111_74 / gundam_15.
import {side,box,flat,cyl,tube,sides,rod} from './tools.js';
import {foldPins} from './powerplant.js';
import {pocket} from './pocket.js';
import {panel} from './panels.js';
import {stamp} from './marks.js';
export function fairing(P,body){
  let p=P('D6',[0,-9,6],{motion:body,joint:'底板中央留槽给 H41，挡住上方的 B1，侧壁朝机头方向变薄'});
  const [,y,z]=foldPins[1];
  const bottom=[[-3.69,11.033],[-1.452,11.033],[-1.362,11.18],[-1.362,13.904],
    [1.362,13.904],[1.362,11.18],[1.452,11.033],[3.69,11.033],[3.838,11.332],
    [3.838,19.47],[-3.838,19.47],[-3.838,11.332]];
  const floor=flat(p,'white',bottom,-3.767,.62,.074);
  pocket(floor,[0,-4.077,16.75],[90,0,0],5.561,4.735,.122,{wall:'ceramic',floor:'white',
    stations:[[.959,.96,.7],[.949,.953,1]],reach:.103,radius:.344});
  for(let s of sides){
    const wall=[[10.961,-2.444],[11.128,-3.67],[11.311,-3.903],[19.472,-3.903],[20.68,1.144],
        [20.72,1.26],[12.677,1.26],[11.145,1.15]];
    side(p,'white',wall,s*3.526,.673,.064);
    side(p,'white',[[11.138,-3.679],[14.074,-3.716],[14.074,.593],[13.61,1.134],[11.141,1.134]],
       s*2.339,1.937,.063);
    tube(p,'ceramic',s*2.331,y,z,1.188,.777,2.064,'x',28);
    cyl(p,'white',s*3.797,y,z,.731,.944,'x',.749,32);
    cyl(p,'white',s*4.331,y,z,.665,.247,'x',.664,30);
  }
  cyl(p,'white',0,y,z,.615,6.324,'x',.615,32);
  box(p,'ceramic',0,.566,12.61,3.727,1.297,2.878,.066);
  p=P('B1',[0,12,6],{motion:body,joint:'开口罩住机鼻，D6 插入下端蓝框内，留出透明舱盖后移的通道'});
  const shells=[[7.014,2.557],[9.683,4.344],[14.23,5.604],[19.963,5.712],[20.147,5.447],
    [22.668,1.625],[22.528,1.482],[11.097,1.482],[9.518,2.452]];
  for(let s of sides){
    const flank=side(p,'blue',shells,s*3.561,.701,.065);
    side(p,'blue',[[19.684,-3.99],[21.272,-3.99],[22.647,1.579],[21.093,1.747]],s*3.661,.912,.096);
    side(p,'blue',[[19.714,-4.039],[21.336,-4.039],[21.394,-3.411],[19.837,-3.411]],s*3.652,.896,.067);
    // Triangular relieved wing next to the ridge, above the air scoop.
    pocket(flank,[s*3.9115,2.611,10.869],[0,s*90,0],3.58,1.589,.209,{
      profile:(s>0?[[-2.067,-.335],[1.451,-.006],[.006,1.26]]:[[2.067,-.335],[-.006,1.26],[-1.451,-.006]]),
      wall:'navy',floor:'blue',stations:[[.89,.813,.582],[.888,.806,1]]});
    if(s>0)stamp(p,'こ','机鼻朝左可见的座舱侧面',[s*3.9115,2.568,18.703],[0,s*90,0],{depth:.127,base:['blue']})
  }
  box(p,'blue',0,-3.827,20.501,7.925,.696,1.564,.118);
  const frame=[[7.016,2.877,3.751],[7.426,3.158,3.763],[10.18,4.891,3.789],
      [13.976,5.923,3.809],[14.372,5.951,3.803],[19.719,5.99,3.772],[20.042,5.909,3.706]];
  const rows=frame.map(([z,h,w],i)=>{
    const u=i<3?.48:.24;
    return [[-w,h-u,z],[-w+.545,h-.037,z],[-w+.786,h,z],[0,h,z],[w-.786,h,z],
       [w-.545,h-.037,z],[w,h-u,z]]
  });
  panel(p,'blue',rows,{flat:true,back:([x,y,z])=>[x,y-.508,z]});
  side(p,'blue',[[8.137,2.569],[10.139,4.579],[12.507,4.868],[12.491,1.414],[11.097,1.407],[9.623,2.597]],0,6.709,.073);
  // Two shallow arrises with a raised tab between them as seen from above.
  for(let s of sides)rod(p,'navy',[s*.777,3.058,7.36],[s*.437,5.114,10.977],.074,.074,10);
  side(p,'blue',[[7.114,2.519],[7.134,3.162],[9.973,5.161],[11.048,5.18],[10.761,4.692],[9.646,4.301]],0,1.212,.19)
}
