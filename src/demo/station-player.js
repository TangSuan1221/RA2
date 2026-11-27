import {HeldMovement,eventCode} from '../../combat-framework/src/input/held-movement.mjs';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {World} from '../../combat-framework/src/world.mjs';
import {FixedLoop} from '../../combat-framework/src/core/loop.mjs';
import {movementInput} from '../../combat-framework/src/input/buffer.mjs';
import {decodeMMDB} from '../../combat-framework/src/anim/database.mjs';
import {decodeAnimation} from '../../combat-framework/src/anim/skeleton.mjs';
import {diveId,makeDive} from '../../combat-framework/src/anim/dive.mjs';
import {fitStandingCharacter} from '../../combat-framework/render/pose.mjs';
import {PracticePlayback} from '../../combat-framework/render/practice-playback.mjs';
import {CameraRig} from '../../combat-framework/src/camera/rig.mjs';
import {createShoulderCamera} from './station-shoulder-camera.js';
import {practiceCameraSettings} from '../../combat-framework/render/practice-camera-settings.mjs';
import {rateFor} from '../../combat-framework/render/action-rates.mjs';
import {createPistol,createPracticeLongGun} from '../../combat-framework/render/weapons.mjs';
import {mountFirearm,poseMagazine} from '../../combat-framework/render/long-gun-grip.mjs';
import {GamepadInput} from '../../combat-framework/render/gamepad.mjs';

// The structure host supplies collision and interactions; locomotion, combat
// states, animation blending and aiming use the same modules as player practice.
export function createStationPlayer({canvas,camera,position,obstacles,cameraObstacles,nearDoor,canPlay}){
 const group=new T.Group(),world=new World({enemyCount:0,obstacles:[],flatGroundPractice:true}),actor=world.player;
 actor.pos=position.toArray();actor.prev=[...actor.pos];actor.yaw=Math.PI;actor.rateFor=rateFor;
 const keys=new HeldMovement(),commands=[],rig=new CameraRig(),pad=new GamepadInput(),follow=createShoulderCamera(camera,practiceCameraSettings);
 rig.cameraSettings=practiceCameraSettings;
 let loaded=false,active=false,yaw=Math.PI,pitch=-.18,aim=false,fire=false,firePressed=false,side=1,playback,pose,pistol,guns,alpha=0,shotLife=0,suppressPress=false;
 const shot=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(),new T.Vector3()]),new T.LineBasicMaterial({color:0xffdc8d}));shot.visible=false;
 const status=document.getElementById('motion-status');
 if(import.meta.env.DEV)window.station3C={world,group,camera,get state(){return {loaded,active,yaw,pitch,aim,keys:[...keys],canPlay:canPlay()};}};
 const json=async path=>{const r=await fetch(path);if(!r.ok)throw Error(path);return r.json();};
 const bytes=async path=>{const r=await fetch(path);if(!r.ok)throw Error(path);return r.arrayBuffer();};
 const ready=(async()=>{
  const [gltf,manifest,bones,db,rifle,tps,eightWay]=await Promise.all([new GLTFLoader().loadAsync('/assets/combat/character-female.glb'),json('/data/combat/runtime-animations.json'),json('/data/combat/bones.json'),bytes('/data/combat/locomotion.mmdb'),json('/data/combat/unv-rifle.json'),json('/data/combat/tps-longgun.json'),json('/data/combat/eight-way.json')]);
  manifest.clips.push(...[...rifle,...tps,...eightWay].map(c=>({...c,duration:(c.frames-1)/30})));
  const clips=new Map(await Promise.all(manifest.clips.map(async c=>{const clip=decodeAnimation(await bytes('/data/combat/anim/'+c.id+'.bin'));if(clip.skeletonId!==bones.skeletonId)throw Error('骨架不匹配 '+c.id);return [c.id,clip];})));
  const dive=makeDive(bones.bones,...['Idle_Loop','Prone_Crawl_Forward','Pistol_Aim_Neutral'].map(id=>clips.get(id)));clips.set(diveId,dive);manifest.clips.push({id:diveId,frames:dive.frames,duration:dive.duration,loop:false});
  world.setAnimationDatabase(decodeMMDB(db,manifest.clips),manifest);world.setSkeletonAnimations(bones.bones,clips);
  const model=gltf.scene;model.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;o.frustumCulled=false;if(/^(Combat_Hair|Eyebrows)/.test(o.name))o.visible=false;}});group.add(model);
  pose=fitStandingCharacter(model,gltf.animations);pose.bindSkeleton(bones.bones);actor.modelScale=model.scale.x;actor.modelYOffset=model.position.y;
  playback=new PracticePlayback(actor,{pose});pistol=createPistol();mountFirearm(model,pistol,bones.bones,clips.get('Pistol_Aim_Neutral'),true);
  guns={rifle:createPracticeLongGun(false),sniper:createPracticeLongGun(true)};for(const gun of Object.values(guns))mountFirearm(model,gun,bones.bones,clips.get('TPS_LongGun_Aim_Center'));
  loaded=true;status.textContent='3C 已就绪 · 点击画面开始';
 })().catch(e=>{status.textContent='3C 加载失败：'+e.message;throw e;});
 function reset(){
  keys.clear();commands.length=0;aim=fire=firePressed=false;active=false;
  world.buffer.clear();pad.reset();loop.accumulator=0;
  if(!loaded)return;
  actor.vel=[0,0,0];actor.prev=[...actor.pos];actor.aim=false;actor.upperClip=null;
  actor.motionIntent=null;actor.selectedMotion=null;actor.rootHandoff={weight:0};
  if(actor.state==='idle'&&actor.posture!=='prone'){
   actor.clip=actor.posture==='crouch'?'Crouch_Idle_Loop':actor.weapon?'Unv_Rifle_Idle':'Idle_Loop';
   actor.clipTime=0;actor.skeletonPlayer.output=null;actor.skeletonPlayer.offsets=null;actor.poseStep=-1;
   world.updatePose(actor,0);playback?.dispose();playback=new PracticePlayback(actor,{pose});playback.update(1/60);
  }
 }

 const commandKeys={KeyC:'crouch',KeyZ:'prone',Space:'dodge',KeyX:'dive',KeyR:'reload',KeyQ:'heavy',KeyF:'parry'};
 const usable=e=>loaded&&active&&canPlay()&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&document.activeElement===canvas&&document.hasFocus()&&!document.hidden;
 window.addEventListener('keydown',e=>{
  const code=eventCode(e);
  if(e.ctrlKey||e.altKey||e.metaKey){reset();return;}
  if(code==='Escape'){reset();if(document.pointerLockElement===canvas)document.exitPointerLock();return;}
  if(!usable(e))return;
  if(['KeyW','KeyA','KeyS','KeyD','ShiftLeft','ShiftRight','ArrowLeft','ArrowRight'].includes(code)){if(!keys.press(code,e.repeat,performance.now()))return;e.preventDefault();}
  if(e.repeat)return;
  if(commandKeys[code]){commands.push(commandKeys[code]);e.preventDefault();}
  if(code==='KeyV')side=rig.swapShoulder();
  if(['Digit1','Digit2','Digit3'].includes(code))actor.weapon={Digit1:null,Digit2:'rifle',Digit3:'sniper'}[code];
 });
 const release=e=>keys.delete(eventCode(e));
 window.addEventListener('keyup',release,true);
 try{if(window.parent!==window){window.parent.addEventListener('keyup',release,true);window.addEventListener('pagehide',()=>window.parent.removeEventListener('keyup',release,true),{once:true});}}catch{}
 window.addEventListener('pagehide',reset);canvas.addEventListener('pointercancel',reset);
 canvas.addEventListener('pointerleave',()=>{if(document.pointerLockElement!==canvas)reset();});
 window.addEventListener('blur',reset);canvas.addEventListener('blur',reset);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)reset();});
 canvas.addEventListener('pointerdown',e=>{
  if(!loaded||!canPlay())return;canvas.focus({preventScroll:true});
  if(!active){active=true;suppressPress=true;canvas.requestPointerLock?.()?.catch?.(()=>{});return;}
 });
 canvas.addEventListener('mousedown',e=>{
  if(suppressPress){suppressPress=false;return;}
  if(!loaded||!active||!canPlay())return;
  if(e.button===2)aim=true;
  if(e.button===0){fire=true;if(aim)firePressed=true;else commands.push('light');}
 });
 window.addEventListener('mouseup',e=>{if(e.button===0)fire=false;if(e.button===2)aim=false;});
 canvas.addEventListener('contextmenu',e=>e.preventDefault());
 document.addEventListener('pointerlockchange',()=>{if(document.pointerLockElement!==canvas)reset();});
 document.addEventListener('mousemove',e=>{if(!active||!canPlay())return;if(document.pointerLockElement===canvas||(e.target===canvas&&(e.buttons&2))){yaw-=e.movementX*(aim?.0016:.0025);pitch=T.MathUtils.clamp(pitch-e.movementY*(aim?.0014:.002),-1.05,.9);}});
 const loop=new FixedLoop(dt=>{
  keys.expire(performance.now());
  const gamepad=pad.sample(dt);if(gamepad){yaw+=gamepad.yawDelta;pitch=T.MathUtils.clamp(pitch+gamepad.pitchDelta,-1.05,.9);commands.push(...gamepad.commands.filter(x=>!['throw','heal'].includes(x)));}
  yaw+=dt*1.8*(Number(keys.has('ArrowLeft'))-Number(keys.has('ArrowRight')));
  const f=Number(keys.has('KeyW'))-Number(keys.has('KeyS'))+(gamepad?.forward||0),s=Number(keys.has('KeyD'))-Number(keys.has('KeyA'))+(gamepad?.side||0),aiming=aim||gamepad?.aim,sprinting=keys.has('ShiftLeft')||keys.has('ShiftRight')||gamepad?.sprint,freeMove=false;
  actor.previousRenderYaw=actor.yaw;
  world.update({...movementInput(f,s,yaw,actor.yaw),yaw,pitch,lookDriven:!freeMove,freeMove,aim:aiming,fire:fire||firePressed||gamepad?.fire,sprint:sprinting,walk:!sprinting,commands:commands.splice(0),cameraOrigin:rig.current?.aimOrigin||camera.position.toArray(),cameraDirection:camera.getWorldDirection(new T.Vector3()).toArray()},dt);
  firePressed=false;
  playback.update(dt);rig.update(actor,{yaw,pitch,aspect:camera.aspect,shoulder:side,aim:aiming},world.obstacles,dt);
  if(world.shot){shot.geometry.setFromPoints([new T.Vector3(...world.shot.from),new T.Vector3(...world.shot.to)]);shotLife=.08;}
 });
 return {group,ready,shot,world,get loaded(){return loaded;},get active(){return active;},get yaw(){return yaw-Math.PI;},get pitch(){return pitch;},animate(){},trigger(){},reset,
  command(name){if(loaded&&active)commands.push(name);},
  update(dt){
   if(!loaded)return;world.obstacles=obstacles();if(active&&(!canPlay()||document.hidden||!document.hasFocus()||document.activeElement!==canvas))reset();if(active)alpha=loop.advance(dt);else alpha=1;
   group.position.fromArray(actor.pos.map((v,i)=>actor.prev[i]+(v-actor.prev[i])*alpha));const previous=actor.previousRenderYaw??actor.yaw;group.rotation.y=previous+Math.atan2(Math.sin(actor.yaw-previous),Math.cos(actor.yaw-previous))*alpha;
   playback.render(alpha);pistol.visible=!actor.weapon&&(actor.aim||actor.state==='reload');for(const [id,gun] of Object.entries(guns)){gun.visible=actor.weapon===id;if(gun.visible)poseMagazine(gun,actor.state==='reload'?actor.skeletonPlayer.baseClock.time/actor.skeletonPlayer.clips.get(actor.clip).duration:0);}
   if(actor.aim){const view=rig.interpolate(alpha);camera.filmOffset=0;camera.position.fromArray(view.position);camera.lookAt(new T.Vector3(...view.look));camera.fov=view.fov;camera.updateProjectionMatrix();}
   else follow({position:group.position,jumpHeight:0,crouched:actor.posture==='crouch',prone:actor.posture==='prone',yaw:yaw+Math.PI,pitch,moving:Math.hypot(actor.vel[0],actor.vel[2])>.05,nearDoor:nearDoor(),dt,side:rig.selectedShoulder,obstacles:cameraObstacles()});
   shotLife=Math.max(0,shotLife-dt);shot.visible=shotLife>0;status.textContent=(active?'':'点击画面开始 · ')+({rifle:'步枪',sniper:'狙击枪'}[actor.weapon]||'手枪')+' · '+actor.clip+' · '+actor.posture+' · '+world.ammo+'/'+world.reserve;
  }
 };
}
