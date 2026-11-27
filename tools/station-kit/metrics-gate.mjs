// Independent, final-GLB metrics gate; all coordinates below are metres.
import fs from 'node:fs';
import {Box3,Matrix4,Quaternion,Vector3} from 'three';
import {createHash} from 'node:crypto';
const root='public/assets/station-kit',epsilon=.0005;
function read(id){
 const b=fs.readFileSync(`${root}/models/${id}.glb`),n=b.readUInt32LE(12),g=JSON.parse(b.subarray(20,20+n)),bin=b.subarray(28+n),parts=[],bounds=new Box3();
 function visit(i,parent){const o=g.nodes[i],local=o.matrix?new Matrix4().fromArray(o.matrix):new Matrix4().compose(new Vector3(...(o.translation||[0,0,0])),new Quaternion(...(o.rotation||[0,0,0,1])),new Vector3(...(o.scale||[1,1,1]))),world=parent.clone().multiply(local);
  if(o.mesh!==undefined){const box=new Box3();for(const p of g.meshes[o.mesh].primitives){const a=g.accessors[p.attributes.POSITION],v=g.bufferViews[a.bufferView];if(a.componentType!==5126)throw Error('unsupported position accessor');for(let k=0;k<a.count;k++){const off=(v.byteOffset||0)+(a.byteOffset||0)+k*(v.byteStride||12);box.expandByPoint(new Vector3(bin.readFloatLE(off),bin.readFloatLE(off+4),bin.readFloatLE(off+8)).applyMatrix4(world));}}parts.push({name:o.name,box});bounds.union(box);}
  for(const child of o.children||[])visit(child,world);
 }for(const i of g.scenes[g.scene||0].nodes)visit(i,new Matrix4());return {id,parts,bounds,sha256:createHash('sha256').update(b).digest('hex')};
}
const targets=[['dining-table','top',.730],['folding-table','top',.730],['desk','top',.750],['locker-bench','top',.450],['dining-chair','seat',.450],['folding-chair','seat',.450],['office-chair','seat',.450]];
const checks=[],models=new Map();
for(const [id,part,target] of targets){const a=read(id);models.set(id,a);const found=a.parts.filter(x=>x.name===part);if(!found.length)throw Error(id+' missing semantic surface '+part);const top=Math.max(...found.map(x=>x.box.max.y)),bottom=Math.min(...found.map(x=>x.box.min.y));
 checks.push({id,metric:part==='seat'?'FUR-SEAT-01':id==='desk'?'FUR-DESK-OFFICE-01':id==='locker-bench'?'FUR-BENCH-01':(id==='dining-table'?'FUR-TABLE-DINING-01':'FUR-TABLE-MEETING-01'),target_mm:target*1000,actual_mm:top*1000,underside_mm:bottom*1000,sha256:a.sha256,pass:Math.abs(top-target)<=epsilon});
 if(['dining-table','folding-table','desk'].includes(id)){
  // Prove an unobstructed central front-entry knee prism, not just tabletop underside.
  const face=a.bounds.max.z,volume=new Box3(new Vector3(-.381,0,face-.480),new Vector3(.381,.685,face));
  const blockers=a.parts.filter(({box})=>Math.min(box.max.x,volume.max.x)-Math.max(box.min.x,volume.min.x)>epsilon&&Math.min(box.max.y,volume.max.y)-Math.max(box.min.y,volume.min.y)>epsilon&&Math.min(box.max.z,volume.max.z)-Math.max(box.min.z,volume.min.z)>epsilon).map(p=>p.name);
  checks.push({id,metric:'FUR-KNEE-01',clearance_HWD_mm:[685,762,480],blockers,pass:!blockers.length});
 }
}
for(const [table,chair] of [['dining-table','dining-chair'],['folding-table','folding-chair'],['desk','office-chair']]){const height=id=>checks.find(c=>c.id===id&&c.actual_mm!==undefined).actual_mm;const delta=height(table)-height(chair);checks.push({id:table+'+'+chair,metric:'FUR-PAIR-01',actual_mm:delta,allowed_mm:[260,300],pass:delta>=260-.5&&delta<=300+.5});}
for(const id of ['steel-door','wood-door','double-door']){const a=read(id),leaves=a.parts.filter(p=>p.name==='door-leaf'),top=Math.max(...leaves.map(p=>p.box.max.y));checks.push({id,metric:'ARCH-DOOR-01',measurement:'leaf_height_only',actual_mm:top*1000,target_mm:2500,assemblyClearance:'TBD',pass:leaves.length>0&&Math.abs(top-2.5)<=epsilon});}
{const a=read('jamb'),head=a.parts.find(p=>p.name==='frame-head'),sides=a.parts.filter(p=>p.name==='frame-jamb').sort((a,b)=>a.box.min.x-b.box.min.x),h=head.box.min.y,w=sides[1].box.min.x-sides[0].box.max.x;checks.push({id:'jamb',metric:'ARCH-DOOR-01',measurement:'frame_clear_opening',height_mm:h*1000,width_mm:w*1000,target_mm:[2500,900],pass:Math.abs(h-2.5)<=epsilon&&Math.abs(w-.9)<=epsilon});}
const report={date:new Date().toISOString(),method:'Final GLB vertices transformed through full node hierarchy; semantic tops and 685×762×480 mm knee volume, no manifest self-measurement.',numericalTolerance_mm:.5,scope:'Seven adopted furniture models, three pairings and four catalog door/frame models. Installed doors and other dimensions remain design choices/TBD, not automatic PASS.',checks,pass:checks.every(c=>c.pass)};
fs.mkdirSync(`${root}/review-v2`,{recursive:true});fs.writeFileSync(`${root}/review-v2/metrics.json`,JSON.stringify(report,null,2));
console.log(JSON.stringify(report,null,2));if(!report.pass)process.exitCode=1;
