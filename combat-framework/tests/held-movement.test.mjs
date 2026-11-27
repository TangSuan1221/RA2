import test from 'node:test';
import assert from 'node:assert/strict';
import {HeldMovement,eventCode} from '../src/input/held-movement.mjs';
test('lost keyup expires, unrelated input cannot extend it, stale repeats cannot revive it',()=>{
  const keys=new HeldMovement();keys.press('KeyW',false,0);
  for(let t=100;t<1200;t+=100){keys.press('ArrowLeft',keys.has('ArrowLeft'),t);keys.expire(t);}
  keys.expire(1200);assert.equal(keys.has('KeyW'),false);
  assert.equal(keys.press('KeyW',true,1300),false);
  assert.equal(keys.press('KeyW',false,1400),true);keys.delete('KeyW');assert.equal(keys.size,1);
  keys.clear();assert.equal(keys.size,0);assert.equal(keys.deadlines.size,0);
});
test('legitimate repeat pulses renew movement and host key-only releases normalize',()=>{
  const keys=new HeldMovement();keys.press('KeyA',false,0);
  for(let t=500;t<3000;t+=100){keys.press('KeyA',true,t);keys.expire(t);assert.equal(keys.has('KeyA'),true);}
  keys.delete(eventCode({code:'Unidentified',key:'a'}));assert.equal(keys.size,0);
});
