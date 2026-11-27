import test from 'node:test';
import assert from 'node:assert/strict';
import {GamepadInput} from '../render/gamepad.mjs';
test('a connected or resumed controller must return to neutral before driving the player',()=>{
  const pad={connected:true,axes:[.8,0,0,0],buttons:Array.from({length:16},()=>({pressed:false}))};
  const previous=Object.getOwnPropertyDescriptor(navigator,'getGamepads');
  Object.defineProperty(navigator,'getGamepads',{configurable:true,value:()=>[pad]});
  try{
    const input=new GamepadInput();assert.equal(input.sample(1/60),null);
    pad.axes[0]=0;assert.equal(input.sample(1/60).side,0);
    pad.axes[0]=.8;assert.ok(input.sample(1/60).side>.5);
    input.reset();assert.equal(input.sample(1/60),null);
    pad.axes[0]=0;assert.equal(input.sample(1/60).side,0);
  }finally{if(previous)Object.defineProperty(navigator,'getGamepads',previous);else delete navigator.getGamepads;}
});
