import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {SkeletonPlayer} from '../src/anim/player.mjs';
import {decodeAnimation,sampleAnimation,forwardKinematics,rotate} from '../src/anim/skeleton.mjs';
import {Q} from '../src/anim/inertial.mjs';
const bones=JSON.parse(readFileSync('public/data/combat/bones.json')).bones;
const ids=['Idle_Loop','Crouch_Fwd_Loop',...['fwd','fwd_l','l','bwd_l','bwd','bwd_r','r','fwd_r'].map(n=>'EightWay_'+n),...['Pistol_Aim_Neutral','Pistol_Aim_Up','Pistol_Aim_Down','TPS_LongGun_Aim_Center','TPS_LongGun_Aim_Up','TPS_LongGun_Aim_Down']];
const clips=new Map(ids.map(id=>{const b=readFileSync('public/data/combat/anim/'+id+'.bin');return [id,decodeAnimation(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength))];}));
test('aim barrel follows view across eight directions, both shoulders and pitch angles',()=>{
  const player=new SkeletonPlayer(bones,clips),hand=bones.findIndex(b=>b.name==='hand_r');
  for(const weapon of [null,'rifle'])for(const clip of ids.slice(0,10))for(const side of [-1,0,1])for(const pitch of [-.5,0,.5]){
    const upperClip=weapon?'TPS_LongGun_Aim_Center':'Pistol_Aim_Neutral';
    const actor={state:'idle',posture:'stand',clip,upperClip,weapon,aim:true,aimPitch:pitch,aimYaw:.2,yaw:0,aimShoulder:side,aimSettings:{aimLean:4}};
    const pose=player.target(actor,.4),fk=forwardKinematics(bones,pose.rotations,pose.translations),neutral=sampleAnimation(clips.get(upperClip),0,false),ref=forwardKinematics(bones,neutral.rotations,neutral.translations);
    const barrel=rotate(Q.mul(fk.rotations[hand],Q.conj(ref.rotations[hand])),[0,0,1]),desired=[Math.sin(.2)*Math.cos(pitch),Math.sin(pitch),Math.cos(.2)*Math.cos(pitch)];
    assert.ok(Math.hypot(...barrel.map((v,i)=>v-desired[i]))<1e-5,`${clip} ${weapon} ${side} ${pitch}`);
  }
});
test('shoulder lean switches sign while lower-body rotations remain authored',()=>{
  const player=new SkeletonPlayer(bones,clips),spine=bones.findIndex(b=>b.name==='spine_01'),head=bones.findIndex(b=>b.name==='Head');
  for(const side of [-1,1]){
    const a={state:'idle',posture:'stand',clip:'EightWay_r',upperClip:'Pistol_Aim_Neutral',aim:true,aimPitch:0,yaw:0,aimShoulder:side,aimSettings:{aimLean:4}};
    const pose=player.target(a,.4),fk=forwardKinematics(bones,pose.rotations,pose.translations);
    const dx=fk.positions[head][0]-fk.positions[spine][0],dy=fk.positions[head][1]-fk.positions[spine][1];
    assert.ok(Math.abs(Math.atan2(dx,dy)+side*4*Math.PI/180)<1e-5);
    const rest=forwardKinematics(bones,bones.map(b=>b.rotation),bones.map(b=>b.translation));
    const headUp=rotate(Q.mul(fk.rotations[head],Q.conj(rest.rotations[head])),[0,1,0]);
    assert.ok(Math.abs(Math.atan2(headUp[0],headUp[1])+side*4*Math.PI/180)<1e-5);
    const base=sampleAnimation(clips.get(a.clip),.4,true);
    for(const name of ['pelvis','thigh_l','thigh_r','foot_l','foot_r']){const i=bones.findIndex(b=>b.name===name);assert.deepEqual(pose.rotations[i],base.rotations[i]);}
  }
});
