import {cuts} from './geometry/pocket.js';
import {resetMarks,settleMarks} from './geometry/marks.js';
import {addons} from './geometry/addons.js';
import {guns} from './geometry/guns.js';
import {shield} from './geometry/shield.js';
import {fighter} from './geometry/core.js';
import {feet} from './geometry/feet.js';
import {legs} from './geometry/legs.js';
import {arms} from './geometry/arms.js';
import {waist} from './geometry/waist.js';
import {torso,backpack} from './geometry/torso.js';
import * as T from 'three';
import {initParts,finalize} from './geometry/tools.js';
import {groups} from './inventory.js';
import {head} from './geometry/head.js';
export function build(){
  initParts();resetMarks();cuts.length=0;
  head();torso();backpack();
  waist();
  arms();
  legs();
  feet();
  fighter();
  shield();
  guns();
  addons();
  settleMarks();
  let stats=finalize();
  let root=new T.Group();
  for(let g of groups)root.add(g.node);
  return {root,stats}
}
