import {factory,sides} from './tools.js';
import {hipHome,legHome,legChain,which} from './joints.js';
import {knee} from './knee.js';
import {femur,hips} from './hips.js';
import {tibia} from './shins.js';
import {breeches} from './thigh.js';
import {greaves} from './greaves.js';
export function legs(){
 for(const s of sides){
   const key=which(s)+'-leg',rest=legHome(s);
   const U=factory(key,rest,legChain(s,0)),M=factory(key,rest,legChain(s,1)),L=factory(key,rest,legChain(s));
   hips(s,factory(key,hipHome(s)));femur(s,U);knee(s,M,L);tibia(s,L);breeches(s,U);greaves(s,L)
 }
}
