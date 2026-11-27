import {Q} from './inertial.mjs';
import {forwardKinematics,rotate} from './skeleton.mjs';

const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const norm=v=>{const n=Math.hypot(...v);return v.map(x=>x/(n||1));};
const restFrames=new WeakMap();
function between(a,b){
  const d=dot(a,b);
  if(d<-.99999)return [...norm(cross(a,Math.abs(a[0])<.8?[1,0,0]:[0,1,0])),0];
  return Q.norm([...cross(a,b),1+d]);
}

// Aim is authored in character space. Compensate the moving pelvis at the
// spine boundary instead of inheriting a strafing clip's yaw and roll.
export function composeAimFrame(bones,pose,upper,neutral,actor){
  const spine=bones.findIndex(b=>b.name==='spine_01'),hand=bones.findIndex(b=>b.name==='hand_r'),head=bones.findIndex(b=>b.name==='Head');
  const parent=bones[spine].parent;
  const base=forwardKinematics(bones,pose.rotations,pose.translations);
  const source=forwardKinematics(bones,upper.rotations,upper.translations);
  const reference=forwardKinematics(bones,neutral.rotations,neutral.translations);
  const basis=/Shoot|Fire/.test(actor.upperClip??'')?reference:source;
  const yaw=(actor.aimYaw??actor.yaw??0)-(actor.yaw??0),pitch=actor.aim?actor.aimPitch??0:0;
  const direction=[Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)];
  const right=[Math.cos(yaw),0,-Math.sin(yaw)],up=cross(direction,right);
  // Weapon mounting uses the same neutral wrist calibration as this barrel axis.
  const barrel=rotate(Q.mul(basis.rotations[hand],Q.conj(reference.rotations[hand])),[0,0,1]);
  const align=between(norm(barrel),direction);
  const torso=rotate(align,basis.positions[head].map((v,i)=>v-basis.positions[spine][i]));
  const side=actor.aimShoulder??1,lean=(actor.aimSettings?.aimLean??4)*Math.PI/180;
  const angle=Math.atan2(dot(torso,right),dot(torso,up))+side*lean;
  const roll=[...direction.map(v=>v*Math.sin(angle/2)),Math.cos(angle/2)];
  const correction=Q.mul(roll,align);
  pose.rotations[spine]=Q.norm(Q.mul(Q.conj(base.rotations[parent]),Q.mul(correction,source.rotations[spine])));
  // Source aim clips also contain a fixed neck/head cant. Keep the gaze upright
  // in the chosen shoulder frame rather than leaving that cant on both sides.
  if(!restFrames.has(bones))restFrames.set(bones,forwardKinematics(bones,bones.map(b=>b.rotation),bones.map(b=>b.translation)));
  const rest=restFrames.get(bones);
  const yawQ=[0,Math.sin(yaw/2),0,Math.cos(yaw/2)],pitchQ=[Math.sin(-pitch/2),0,0,Math.cos(pitch/2)];
  const leanQ=[0,0,Math.sin(side*lean/2),Math.cos(side*lean/2)];
  const gaze=Q.mul(Q.mul(yawQ,pitchQ),leanQ);
  const layered=forwardKinematics(bones,pose.rotations,pose.translations);
  pose.rotations[head]=Q.norm(Q.mul(Q.conj(layered.rotations[bones[head].parent]),Q.mul(gaze,rest.rotations[head])));
  return pose;
}
