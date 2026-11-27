// Independent review: never writes design-v2/, views/, models/ or the source manifest.
import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {createHash} from 'node:crypto';
import puppeteer from 'puppeteer-core';

const root=resolve(import.meta.dirname,'../..');
const kit=join(root,'public/assets/station-kit');
const out=join(kit,'review-v2');
const manifest=JSON.parse(readFileSync(join(kit,'manifest.json'),'utf8'));
const layout=JSON.parse(readFileSync(join(root,'src/world/placements/station-rooms.json'),'utf8'));
const requested=(process.env.FILTER_IDS||'').split(',').map(s=>s.trim()).filter(Boolean);
const used=new Set(layout.objects.map(x=>x.asset));
const assets=manifest.filter(a=>!requested.length||requested.includes(a.id)).sort((a,b)=>Number(used.has(b.id))-Number(used.has(a.id))||a.id.localeCompare(b.id));
for(const id of requested)if(!manifest.some(a=>a.id===id))throw Error('Unknown FILTER_IDS asset: '+id);
const hash=p=>createHash('sha256').update(readFileSync(p)).digest('hex');
const base=new URL(process.env.STATION_URL||'http://127.0.0.1:5173');
const origin=base.origin;
const chrome=process.env.CHROME_PATH||['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','/usr/bin/chromium'].find(existsSync);
if(!chrome)throw Error('Set CHROME_PATH to Chrome or Edge');
mkdirSync(join(out,'models'),{recursive:true});
mkdirSync(join(out,'contacts'),{recursive:true});
const browser=await puppeteer.launch({executablePath:chrome,headless:true,args:['--no-sandbox','--enable-unsafe-swiftshader','--disable-dev-shm-usage'],protocolTimeout:240000});
const report={generatedAt:new Date().toISOString(),origin,filter:requested,manifestSha256:hash(join(kit,'manifest.json')),scope:'Independent exported GLB technical checks and model projections. Visual approval must be supplied by a separate reviewer.',assets:[],errors:[]};
const priorFile=join(out,'review.json');
const prior=process.env.RESUME_REVIEW==='1'&&existsSync(priorFile)?JSON.parse(readFileSync(priorFile,'utf8')).assets:[];
const previous=new Map(prior.map(a=>[a.id,a]));
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
try{
 const page=await browser.newPage();
 page.on('pageerror',e=>report.errors.push(e.message));
 // An inert same-origin page avoids starting the game or conflating runtime errors with asset checks.
 await page.goto(origin+'/assets/station-kit/manifest.json',{waitUntil:'domcontentloaded',timeout:120000});
 await page.evaluate(()=>{document.body.innerHTML='';});
 await page.evaluate(async()=>{
  const T=await import('/node_modules/three/build/three.module.js');
  const {GLTFLoader}=await import('/node_modules/three/examples/jsm/loaders/GLTFLoader.js');
  const {RoomEnvironment}=await import('/node_modules/three/examples/jsm/environments/RoomEnvironment.js');
  const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
  renderer.setSize(384,384);renderer.setPixelRatio(1);
  renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;
  const scene=new T.Scene();scene.background=new T.Color('#d4d6d0');
  const pm=new T.PMREMGenerator(renderer),room=new RoomEnvironment();
  const env=pm.fromScene(room,.04);scene.environment=env.texture;scene.environmentIntensity=.65;room.dispose();pm.dispose();
  scene.add(new T.HemisphereLight(0xffffff,0x606663,1.6));
  const light=new T.DirectionalLight(0xfff4df,2);light.position.set(4,6,5);scene.add(light);
  window.reviewOne=async asset=>{
   const gltf=await new GLTFLoader().loadAsync('/assets/station-kit/'+asset.model);
   const model=gltf.scene;scene.add(model);model.updateMatrixWorld(true);
   const box=new T.Box3().setFromObject(model,true),size=box.getSize(new T.Vector3()),center=box.getCenter(new T.Vector3());
   const record={id:asset.id,label:asset.label,sizeWHD_m:size.toArray(),bottom_m:box.min.y,meshCount:0,triangles:0,nonFinitePositions:0,materials:[],findings:[],visualStatus:'NEEDS_REVIEW'};
   const uniqueMaterials=new Set(),disposeSet=new Set();
   model.traverse(n=>{if(!n.isMesh)return;record.meshCount++;const g=n.geometry;disposeSet.add(g);
    record.triangles+=(g.index?g.index.count:g.attributes.position.count)/3;
    for(const v of g.attributes.position.array)if(!Number.isFinite(v))record.nonFinitePositions++;
    for(const m of [n.material].flat())uniqueMaterials.add(m);
   });
   for(const m of uniqueMaterials){
    const entry={name:m.name,type:m.type,color:m.color?.getHexString(),roughness:m.roughness,metalness:m.metalness,transparent:m.transparent,opacity:m.opacity,maps:{}};
    for(const key of ['map','normalMap','roughnessMap','metalnessMap','aoMap','alphaMap','emissiveMap'])if(m[key]){
     const tex=m[key],img=tex.image;entry.maps[key]={width:img?.width||0,height:img?.height||0,colorSpace:tex.colorSpace,repeat:tex.repeat.toArray()};disposeSet.add(tex);
     if(!(img?.width>0&&img?.height>0))record.findings.push('UNLOADED_TEXTURE:'+m.name+':'+key);
    }
    if(!m.normalMap&&!m.roughnessMap)record.findings.push('VISUAL_REVIEW_CONSTANT_SURFACE:'+m.name);
    record.materials.push(entry);disposeSet.add(m);
   }
   if(record.nonFinitePositions)record.findings.push('NON_FINITE_GEOMETRY');
   if(size.toArray().some(v=>!Number.isFinite(v)||v<=0))record.findings.push('INVALID_BOUNDS');
   if(Math.abs(box.min.y)>.004)record.findings.push('GROUND_OFFSET');
   const expected=asset.measured;
   if(expected){record.manifestDelta_m=Math.max(...size.toArray().map((v,i)=>Math.abs(v-expected[i])));if(record.manifestDelta_m>.004)record.findings.push('MANIFEST_BOUNDS_MISMATCH');}
   // A common scale across all three views preserves shape proportions. Labels give real dimensions.
   const span=Math.max(size.x,size.y,size.z)*1.16;
   const camera=new T.OrthographicCamera(-span/2,span/2,span/2,-span/2,.001,Math.max(100,span*12));
   const canvas=document.createElement('canvas');canvas.width=1152;canvas.height=440;
   const ctx=canvas.getContext('2d');ctx.fillStyle='#e8e8e2';ctx.fillRect(0,0,1152,440);
   const views=[['FRONT',new T.Vector3(0,0,1)],['RIGHT',new T.Vector3(1,0,0)],['TOP',new T.Vector3(0,1,0)]];
   for(let i=0;i<views.length;i++){
    camera.up.set(0,1,0);if(i===2)camera.up.set(0,0,-1);
    camera.position.copy(center).addScaledVector(views[i][1],Math.max(10,span*3));camera.lookAt(center);camera.updateProjectionMatrix();
    renderer.render(scene,camera);ctx.drawImage(renderer.domElement,i*384,0);
    ctx.fillStyle='#21332b';ctx.font='bold 15px sans-serif';ctx.fillText(views[i][0],i*384+12,406);
   }
   ctx.font='16px sans-serif';ctx.fillText(asset.id+' | W/H/D '+size.toArray().map(v=>Math.round(v*1000)).join(' / ')+' mm | MODEL PROJECTIONS — not design',12,432);
   const png=canvas.toDataURL('image/png').split(',')[1];
   scene.remove(model);for(const d of disposeSet){d.dispose();if(d.isTexture)d.image?.close?.();}
   record.technicalStatus=record.findings.some(f=>/^(NON_FINITE|INVALID|GROUND_OFFSET|MANIFEST_BOUNDS|UNLOADED)/.test(f))?'FAIL':'PASS';
   return {record,png};
  };
 });
 for(const [i,asset] of assets.entries()){
  const cached=previous.get(asset.id);
  if(cached?.technicalStatus==='PASS'&&cached.modelSha256===hash(join(kit,asset.model))&&existsSync(join(out,cached.projection))){report.assets.push(cached);continue;}
  try{
   const {record,png}=await page.evaluate(a=>window.reviewOne(a),asset);
   record.modelSha256=hash(join(kit,asset.model));record.designSha256=asset.designHash;record.designSource=asset.view;record.usedInRooms=used.has(asset.id);record.projection='models/'+asset.id+'.png';
   writeFileSync(join(out,record.projection),Buffer.from(png,'base64'));report.assets.push(record);
  }catch(e){report.assets.push({id:asset.id,technicalStatus:'FAIL',visualStatus:'NEEDS_REVIEW',error:e.message});}
  writeFileSync(join(out,requested.length?'review-filtered.json':'review.json'),JSON.stringify(report,null,2));
  if((i+1)%10===0||i===assets.length-1)console.log(`Reviewed ${i+1}/${assets.length}: ${asset.id}`);
 }
 writeFileSync(join(out,requested.length?'review-filtered.json':'review.json'),JSON.stringify(report,null,2));
 const contact=await browser.newPage();await contact.setViewport({width:1440,height:1000});
 const contactLinks=[];
 for(let i=0;i<report.assets.length;i+=18){
  const batch=report.assets.slice(i,i+18),name=`contact-${requested.length?'filtered-':''}${String(i/18+1).padStart(3,'0')}.jpg`;
  const html='<style>*{box-sizing:border-box}body{margin:0;background:#e8e8e2;font:14px system-ui}main{display:grid;grid-template-columns:repeat(2,720px)}figure{margin:0;border:1px solid #a9aea7}img{display:block;width:720px;height:275px;object-fit:contain}figcaption{padding:4px 10px}</style><main>'+batch.map(a=>'<figure>'+(a.projection?'<img src="'+'data:image/png;base64,'+readFileSync(join(out,a.projection)).toString('base64')+'">':'<div style="height:275px">LOAD FAILED</div>')+'<figcaption>'+esc(a.id)+' — '+esc(a.technicalStatus)+' / visual NEEDS_REVIEW</figcaption></figure>').join('')+'</main>';
  await contact.setContent(html);await contact.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())));
  await contact.screenshot({path:join(out,'contacts',name),type:'jpeg',quality:88,fullPage:true});contactLinks.push('contacts/'+name);
 }
 const heading=requested.length?'Filtered independent review':'All independent GLB reviews';
 writeFileSync(join(out,requested.length?'filtered.html':'index.html'),'<!doctype html><meta charset="utf-8"><title>'+heading+'</title><style>body{font:16px system-ui;margin:24px;background:#eeeee8}img{max-width:100%}details{margin:12px 0}table{border-collapse:collapse}td,th{padding:6px;border:1px solid #bbb}</style><h1>'+heading+'</h1><p>Model projections only. Technical PASS does not constitute visual approval or prove fidelity to an independent design.</p>'+contactLinks.map(l=>'<p><a href="'+l+'">'+l+'</a></p>').join('')+'<table><tr><th>ID</th><th>Technical</th><th>Review</th><th>Frozen design</th><th>Projection</th></tr>'+report.assets.map(a=>'<tr><td>'+esc(a.id)+'</td><td>'+esc(a.technicalStatus)+'</td><td>NEEDS_REVIEW</td><td>'+(a.designSource?'<a href="../'+a.designSource+'">front / right / top design</a>':'—')+'</td><td>'+(a.projection?'<a href="'+a.projection+'">front / right / top</a>':esc(a.error))+'</td></tr>').join('')+'</table>');
 const failed=report.assets.filter(a=>a.technicalStatus==='FAIL');
 console.log(JSON.stringify({assets:report.assets.length,technicalFailures:failed.map(x=>x.id),visualApproval:'NOT_ASSUMED',reportDirectory:out}));
 if(failed.length||report.errors.length)process.exitCode=1;
}finally{await browser.close();}
