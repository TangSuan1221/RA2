import test from 'node:test';
import assert from 'node:assert/strict';
import {CameraRig} from '../src/camera/rig.mjs';
import {autoShoulderDefaults} from '../src/camera/auto-shoulder.mjs';
import {World} from '../src/world.mjs';

function fixture(sign=1){
  const actor=new World({enemyCount:0}).player;actor.pos=[0,0,0];
  const rig=new CameraRig();rig.cameraSettings={...autoShoulderDefaults};
  const wall={min:sign===1?[-2,0,.5]:[.05,0,.5],max:sign===1?[-.05,3,.8]:[2,3,.8]};
  const step=(obstacles=[wall],input={})=>rig.update(actor,{yaw:0,pitch:0,aim:true,...input},obstacles,1/60);
  return {rig,step,wall};
}
test('wall-edge aim switches both directions and retains the clear shoulder',()=>{
  for(const sign of [1,-1]){
    const {rig,step}=fixture(sign);let input={shoulder:sign};
    for(let i=0;i<100;i++)step(undefined,input);
    assert.equal(rig.selectedShoulder,-sign);
    assert.ok(rig.current.position[0]*sign>0);
    for(let i=0;i<100;i++)step([],input);
    assert.equal(rig.selectedShoulder,-sign);
  }
});
test('brief occlusion and equally blocked shoulders do not switch',()=>{
  const {rig,step}=fixture();for(let i=0;i<5;i++)step();
  for(let i=0;i<60;i++)step([]);assert.equal(rig.selectedShoulder,1);
  for(let i=0;i<100;i++)step([{min:[-2,0,.5],max:[2,3,.8]}]);
  assert.equal(rig.selectedShoulder,1);
});
test('manual swap uses actual selected shoulder and has a grace period',()=>{
  const {rig,step}=fixture();for(let i=0;i<60;i++)step();
  const shoulder=rig.swapShoulder();assert.equal(shoulder,1);
  for(let i=0;i<20;i++)step(undefined,{shoulder});assert.equal(rig.selectedShoulder,1);
  for(let i=0;i<80;i++)step(undefined,{shoulder});assert.equal(rig.selectedShoulder,-1);
});
test('shared setting edits are read live; non-aim mode never auto-switches',()=>{
  const {rig,step}=fixture();rig.cameraSettings.autoShoulder=0;
  for(let i=0;i<60;i++)step();assert.equal(rig.selectedShoulder,1);
  rig.cameraSettings.autoShoulder=1;
  for(let i=0;i<60;i++)step(undefined,{aim:false});assert.equal(rig.selectedShoulder,1);
  for(let i=0;i<60;i++)step();assert.equal(rig.selectedShoulder,-1);
});
