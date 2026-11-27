import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {World} from '../src/world.mjs';
import {motor} from '../src/character/motor.mjs';
import {movementInput} from '../src/input/buffer.mjs';
import {decodeAnimation} from '../src/anim/skeleton.mjs';

const read=name=>JSON.parse(readFileSync(new URL('../../public/data/combat/'+name,import.meta.url)));
const entries=[...read('runtime-animations.json').clips,...read('eight-way.json'),...read('unv-rifle.json'),...read('tps-longgun.json')];
test('eight downloaded cycles are finite, looping and match the production skeleton',()=>{
  for(const meta of read('eight-way.json')){
    const raw=readFileSync(new URL('../../public/data/combat/anim/'+meta.id+'.bin',import.meta.url));
    const clip=decodeAnimation(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength));
    assert.equal(clip.skeletonId,read('bones.json').skeletonId);
    assert.equal(clip.loop,true);assert.equal(clip.frames,41);
    assert.ok(clip.quat.every(Number.isFinite));
  }
});
test('eight keyboard sectors translate without turning, for unarmed and rifle locomotion',()=>{
  for(const weapon of [null,'rifle'])for(const yaw of [0,1.2])for(const [forward,side,suffix] of [[1,0,'fwd'],[1,-1,'fwd_l'],[0,-1,'l'],[-1,-1,'bwd_l'],[-1,0,'bwd'],[-1,1,'bwd_r'],[0,1,'r'],[1,1,'fwd_r']]){
    const world=new World({enemyCount:0,obstacles:[],flatGroundPractice:true}),a=world.player;
    world.animationClips=new Map(entries.map(c=>[c.id,{...c,duration:c.duration??(c.frames-1)/30}]));
    a.pos=[0,0,0];a.yaw=yaw;a.weapon=weapon;a.matcher={};a.grounded=true;
    a.prepareLocomotion=dt=>world.selectLocomotion(a,dt);
    const input={...movementInput(forward,side,yaw,yaw),yaw,lookDriven:true,freeMove:false,walk:true};
    for(let n=0;n<90;n++){world.step++;motor(a,input,1/60,[]);}
    assert.ok(Math.abs(a.yaw-yaw)<1e-8);assert.equal(a.clip,'EightWay_'+suffix);
    assert.ok(a.pos[0]*input.x+a.pos[2]*input.z>1);
    assert.ok(a.clipTime>=0&&a.clipTime<4/3);
  }
});
