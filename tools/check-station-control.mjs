import {createServer} from 'vite';
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
const server=await createServer({server:{host:'127.0.0.1',port:5201,strictPort:true}});await server.listen();
const browser=await puppeteer.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--no-sandbox','--use-angle=d3d11','--ignore-gpu-blocklist'],defaultViewport:{width:1280,height:900}});
const wait=ms=>new Promise(r=>setTimeout(r,ms)),results={};
try{
  const page=await browser.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:5201/station.html?art=1');
  await page.waitForFunction(()=>window.station3C?.state.loaded&&station3C.state.canPlay,{timeout:120000});
  const activate=async()=>{await page.mouse.click(640,450);await page.waitForFunction(()=>station3C.state.active);};
  const snapshot=()=>page.evaluate(()=>({pos:[...station3C.world.player.pos],vel:[...station3C.world.player.vel],clip:station3C.world.player.clip,state:station3C.state,side:station3C.world.player.aimShoulder}));
  const event=async(type,props)=>page.evaluate(({type,props})=>document.querySelector('canvas').dispatchEvent(new KeyboardEvent(type,{bubbles:true,...props})),{type,props});
  await activate();
  await event('keydown',{code:'KeyD',key:'d'});await wait(250);
  await event('keyup',{code:'Unidentified',key:'d'});await wait(500);
  results.keyOnlyRelease=await snapshot();assert.equal(results.keyOnlyRelease.state.keys.length,0);assert.ok(Math.hypot(...results.keyOnlyRelease.vel)<.001);
  await event('keydown',{code:'KeyD',key:'d'});await wait(1500);
  results.lostKeyup=await snapshot();assert.equal(results.lostKeyup.state.keys.length,0);assert.ok(Math.hypot(...results.lostKeyup.vel)<.001);
  const before=results.lostKeyup.pos;await wait(500);assert.ok(Math.hypot(...(await snapshot()).pos.map((v,i)=>v-before[i]))<.001);
  await event('keydown',{code:'KeyW',key:'w'});await wait(120);
  await page.evaluate(()=>window.dispatchEvent(new Event('blur')));results.blur=await snapshot();assert.equal(results.blur.state.active,false);assert.equal(results.blur.state.keys.length,0);
  await wait(400);assert.deepEqual((await snapshot()).pos,results.blur.pos);
  await activate();await event('keydown',{code:'KeyW',key:'w',repeat:true});await wait(200);assert.equal((await snapshot()).state.keys.length,0);
  mkdirSync('combat-framework/evidence/shoulder-control',{recursive:true});
  // Hold aim and move both ways using real repeat pulses, then compare shoulders.
  await page.mouse.down({button:'right'});
  for(const side of ['right','left']){
    if(side==='left')await page.keyboard.press('v');
    for(const key of ['a','d']){
      await page.keyboard.down(key);
      for(let i=0;i<7;i++){await wait(100);await page.keyboard.down(key);}
      results[side+'-'+key]=await snapshot();
      await page.screenshot({path:`combat-framework/evidence/shoulder-control/${side}-${key}.png`});
      await page.keyboard.up(key);
    }
  }
  await page.mouse.up({button:'right'});await wait(400);
  assert.ok(results['right-a'].side>.9);assert.ok(results['left-a'].side<-.9);
  assert.deepEqual(errors,[]);writeFileSync('combat-framework/evidence/shoulder-control/results.json',JSON.stringify(results,null,2));
  console.log('PASS: key-only release, lost keyup, blur, stale repeat, stationary after stop, both shoulders and strafes; no browser errors');
}finally{await browser.close();await server.close();}
