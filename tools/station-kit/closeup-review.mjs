// Read-only final-GLB oblique review. Writes only review-v2/closeups/.
import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {createHash} from 'node:crypto';
import puppeteer from 'puppeteer-core';
const root=resolve(import.meta.dirname,'../..'),kit=join(root,'public/assets/station-kit'),out=join(kit,'review-v2/closeups');
const defaults=['coat','hood','gloves','apron','uniform','scrub-brush','mop','pot','alarm-clock','folding-stretcher','towels','damp-records','rotten-planks','ruined-crate','basin','deep-sink','bowl','cup','harness','headset','ems-bag','drain-hose','lead','usb','test-hose','breached-wall','drywall-shard','rubble','dust','gear-shadow','leak','old-paint'];
const ids=(process.env.FILTER_IDS||defaults.join(',')).split(',').map(x=>x.trim()).filter(Boolean),manifest=JSON.parse(readFileSync(join(kit,'manifest.json'),'utf8'));
const selected=ids.map(id=>{const a=manifest.find(x=>x.id===id);if(!a)throw Error('Unknown FILTER_IDS asset '+id);return a;});
const hash=p=>createHash('sha256').update(readFileSync(p)).digest('hex');
const chrome=process.env.CHROME_PATH||['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','/usr/bin/chromium'].find(existsSync);
if(!chrome)throw Error('CHROME_PATH is required');
const origin=new URL(process.env.STATION_URL||'http://127.0.0.1:5173').origin;
mkdirSync(out,{recursive:true});
const report={generatedAt:new Date().toISOString(),manifestSha256:hash(join(kit,'manifest.json')),view:{yaw_deg:45,elevation_deg:30,resolution:[896,950]},purpose:'Final exported GLB oblique close-ups only; no visual pass is inferred.',assets:[],errors:[]};
const browser=await puppeteer.launch({executablePath:chrome,headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader','--disable-dev-shm-usage'],protocolTimeout:240000});
try{
 const page=await browser.newPage();page.on('pageerror',e=>report.errors.push(e.message));
 await page.goto(origin+'/assets/station-kit/manifest.json',{waitUntil:'domcontentloaded',timeout:120000});
 await page.evaluate(async()=>{
  document.body.innerHTML='';
  const T=await import('/node_modules/three/build/three.module.js');
  const {GLTFLoader}=await import('/node_modules/three/examples/jsm/loaders/GLTFLoader.js');
  const {RoomEnvironment}=await import('/node_modules/three/examples/jsm/environments/RoomEnvironment.js');
  const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setSize(896,896);renderer.setPixelRatio(1);renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
  const scene=new T.Scene();scene.background=new T.Color('#d1d4ce');
  const pm=new T.PMREMGenerator(renderer),room=new RoomEnvironment(),env=pm.fromScene(room,.04);scene.environment=env.texture;scene.environmentIntensity=.65;room.dispose();pm.dispose();
  scene.add(new T.HemisphereLight(0xffffff,0x5a605b,1.4));
  const key=new T.DirectionalLight(0xfff4df,2.4);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.00008;key.shadow.normalBias=.002;scene.add(key,key.target);
  const floor=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshStandardMaterial({color:'#c7cbc3',roughness:1}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
  window.closeup=async asset=>{
   const model=(await new GLTFLoader().loadAsync('/assets/station-kit/'+asset.model+'?closeup='+Date.now())).scene;scene.add(model);model.updateMatrixWorld(true);
   model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
   const box=new T.Box3().setFromObject(model,true),size=box.getSize(new T.Vector3()),center=box.getCenter(new T.Vector3()),diagonal=size.length();
   const direction=new T.Vector3(Math.cos(Math.PI/6)/Math.sqrt(2),.5,Math.cos(Math.PI/6)/Math.sqrt(2));
   const camera=new T.OrthographicCamera(-1,1,1,-1,.001,Math.max(100,diagonal*16));camera.position.copy(center).addScaledVector(direction,Math.max(3,diagonal*5));camera.lookAt(center);camera.updateMatrixWorld(true);
   const corners=[];for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z])corners.push(new T.Vector3(x,y,z));
   const cameraBox=new T.Box3().setFromPoints(corners.map(p=>p.clone().applyMatrix4(camera.matrixWorldInverse))),extent=cameraBox.getSize(new T.Vector3()),span=Math.max(extent.x,extent.y)*1.18;
   camera.left=-span/2;camera.right=span/2;camera.top=span/2;camera.bottom=-span/2;camera.updateProjectionMatrix();
   const shadowSpan=Math.max(.1,diagonal*1.2);key.position.copy(center).add(new T.Vector3(diagonal*1.7,diagonal*2.4,diagonal*1.5));key.target.position.copy(center);key.shadow.camera.left=-shadowSpan;key.shadow.camera.right=shadowSpan;key.shadow.camera.top=shadowSpan;key.shadow.camera.bottom=-shadowSpan;key.shadow.camera.near=.001;key.shadow.camera.far=Math.max(10,diagonal*8);key.shadow.camera.updateProjectionMatrix();key.shadow.normalBias=Math.max(.0001,diagonal*.00035);
   floor.position.set(center.x,box.min.y-.001,center.z);floor.scale.set(Math.max(1,diagonal*5),Math.max(1,diagonal*5),1);floor.updateMatrixWorld();renderer.render(scene,camera);
   const canvas=document.createElement('canvas');canvas.width=896;canvas.height=950;const ctx=canvas.getContext('2d');ctx.fillStyle='#e5e7e1';ctx.fillRect(0,0,896,950);ctx.drawImage(renderer.domElement,0,0);ctx.fillStyle='#23352c';ctx.font='bold 20px sans-serif';ctx.fillText(asset.id+' — 45° oblique / 30° elevation',16,920);ctx.font='15px sans-serif';ctx.fillText('Exported GLB | W/H/D '+size.toArray().map(v=>Math.round(v*1000)).join(' / ')+' mm | visual review pending',16,943);
   const png=canvas.toDataURL('image/png').split(',')[1],disposable=new Set();model.traverse(o=>{if(o.geometry)disposable.add(o.geometry);for(const m of [o.material].flat().filter(Boolean)){disposable.add(m);for(const v of Object.values(m))if(v?.isTexture)disposable.add(v);}});scene.remove(model);for(const d of disposable){d.dispose();if(d.isTexture)d.image?.close?.();}
   return {png,sizeWHD_mm:size.toArray().map(v=>Math.round(v*1000)),frame:{span_m:span,cornersInside:corners.every(p=>{const n=p.clone().project(camera);return Math.abs(n.x)<1&&Math.abs(n.y)<1;})}};
  };
 });
 for(const [i,a] of selected.entries()){
  try{const before=hash(join(kit,a.model)),result=await page.evaluate(a=>window.closeup(a),a),after=hash(join(kit,a.model));if(before!==after)throw Error('Model changed during render');if(!result.frame.cornersInside)throw Error('Model framing clips a bound');writeFileSync(join(out,a.id+'.png'),Buffer.from(result.png,'base64'));report.assets.push({id:a.id,modelSha256:before,png:a.id+'.png',sizeWHD_mm:result.sizeWHD_mm,frame:result.frame,visualStatus:'NEEDS_REVIEW'});}catch(e){report.assets.push({id:a.id,error:e.message,visualStatus:'NEEDS_REVIEW'});report.errors.push(a.id+': '+e.message);}
  writeFileSync(join(out,'report.json'),JSON.stringify(report,null,2));if((i+1)%4===0||i===selected.length-1)console.log('Close-ups '+(i+1)+'/'+selected.length+': '+a.id);
 }
 const contact=await browser.newPage();await contact.setViewport({width:1536,height:900});
 const links=[];for(let i=0;i<report.assets.length;i+=16){const name='contact-'+String(i/16+1).padStart(2,'0')+'.jpg',batch=report.assets.slice(i,i+16);await contact.setContent('<style>*{box-sizing:border-box}body{margin:0;background:#e5e7e1;font:14px system-ui}main{display:grid;grid-template-columns:repeat(4,384px)}figure{margin:0;border:1px solid #a4aca2}img{width:382px;height:405px;display:block;object-fit:contain}figcaption{padding:5px}</style><main>'+batch.map(a=>'<figure>'+(a.png?'<img src="data:image/png;base64,'+readFileSync(join(out,a.png)).toString('base64')+'">':'<div style="height:405px">Render failed</div>')+'<figcaption>'+a.id+'</figcaption></figure>').join('')+'</main>');await contact.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())));await contact.screenshot({path:join(out,name),type:'jpeg',quality:92,fullPage:true});links.push(name);}
 writeFileSync(join(out,'index.html'),'<!doctype html><meta charset="utf-8"><title>Final GLB oblique close-ups</title><style>body{font:16px system-ui;background:#eee;margin:24px}img{max-width:100%}li{margin:8px}</style><h1>Final GLB close-ups</h1><p>45° oblique, 30° elevation. Geometry and material review evidence; no visual approval inferred.</p>'+links.map(x=>'<p><a href="'+x+'">'+x+'</a></p>').join('')+'<ul>'+report.assets.map(a=>'<li><a href="'+a.png+'">'+a.id+'</a> — '+(a.error||'NEEDS_REVIEW')+'</li>').join('')+'</ul>');
 console.log(JSON.stringify({rendered:report.assets.filter(a=>a.png).length,errors:report.errors,out}));if(report.errors.length)process.exitCode=1;
}finally{await browser.close();}
