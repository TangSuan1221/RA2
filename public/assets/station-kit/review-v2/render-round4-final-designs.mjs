import fs from 'node:fs';import puppeteer from 'puppeteer-core';
const dir='public/assets/station-kit/review-v2/visual-round4';fs.mkdirSync(dir,{recursive:true});
const ids=['clipboard','watch-desk','wayfinding'];
const browser=await puppeteer.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--no-sandbox']});const page=await browser.newPage();await page.setViewport({width:1080,height:390});for(const id of ids){await page.setContent(fs.readFileSync('public/assets/station-kit/design-v2/views/'+id+'.svg','utf8'));await page.screenshot({path:dir+'/final-design-'+id+'.png'});}await browser.close();console.log(ids.length);

