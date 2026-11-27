import {createServer} from 'vite';
import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';

const server=await createServer({server:{host:'127.0.0.1',port:5197,strictPort:true}});
await server.listen();
const browser=await puppeteer.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--no-sandbox']});
try{
  const open=async()=>{
    const page=await browser.newPage();
    // A same-origin minimal page exercises the real shared module without
    // loading unrelated art assets or mutating the saved project settings.
    await page.setRequestInterception(true);
    page.on('request',r=>r.isNavigationRequest()?r.respond({status:200,contentType:'text/html',body:'<body></body>'}):r.continue());
    await page.goto('http://127.0.0.1:5197/');
    await page.evaluate(async()=>{
      window.settings=(await import('/combat-framework/render/practice-camera-settings.mjs')).practiceCameraSettings;
      const {CameraRig}=await import('/combat-framework/src/camera/rig.mjs');
      window.rig=new CameraRig();rig.cameraSettings=settings;
    });
    return page;
  };
  const first=await open(),second=await open();
  await first.evaluate(()=>localStorage.setItem('ra2.practice.shoulder-camera.v1',JSON.stringify({shoulderDelay:.36,shoulderCooldown:1.1,aimLean:6})));
  await second.waitForFunction(()=>rig.cameraSettings.shoulderDelay===.36&&rig.cameraSettings.shoulderCooldown===1.1&&rig.cameraSettings.aimLean===6);
  const fresh=await open();
  assert.equal(await fresh.evaluate(()=>rig.cameraSettings.shoulderDelay),.36);
  assert.equal(await fresh.evaluate(()=>rig.cameraSettings.shoulderCooldown),1.1);
  assert.equal(await fresh.evaluate(()=>rig.cameraSettings.aimLean),6);
  console.log('PASS: existing page live settings and new page initial settings');
}finally{await browser.close();await server.close();}
