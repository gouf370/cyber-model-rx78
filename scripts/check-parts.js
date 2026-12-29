// Run separately to release dense buffers between tests, also on low-memory hosts.
import {spawnSync} from 'node:child_process';
import {mkdirSync} from 'node:fs';
const mechanisms=['apertures','head','neck','optics','intake','hatch','canopy','fighter','backpack','shoulder',
   'hands','legs','greaves','feet','posture','weapons','carrier','shield','loadout','effects'];
const surfaces=['normals','stock','laminate','neighbours','foil-light','lettering','finish','cache'];
const args=process.argv.slice(2);
const targets=args.length?args:[...mechanisms,...surfaces];
mkdirSync('artifacts',{recursive:true});
let errors=[];
for(let key of targets){
  if(![...mechanisms,...surfaces].includes(key))throw Error('Unknown test '+key);
  console.log('\nChecking '+key);
  const {status,error}=spawnSync(process.execPath,['tests/'+key+'.js'],{stdio:'inherit'});
  if(status!==0)errors.push(error?.message||key+' failed');
}
if(errors.length)throw Error(errors.join('\n'));
console.log('Passed '+targets.length+' test files.');
