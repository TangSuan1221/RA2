import {deflateSync} from 'node:zlib';
const crcTable=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0});
function chunk(name,data){
 const type=Buffer.from(name),res=Buffer.alloc(data.length+12);res.writeUInt32BE(data.length);type.copy(res,4);data.copy(res,8);
 let crc=-1;for(const b of res.subarray(4,-4))crc=crcTable[(crc^b)&255]^(crc>>>8);res.writeUInt32BE((crc^-1)>>>0,res.length-4);return res;
}
function png(w,h,pixels){
 const head=Buffer.alloc(13);head.writeUInt32BE(w);head.writeUInt32BE(h,4);head[8]=8;head[9]=2;
 const rows=Buffer.alloc((w*3+1)*h);for(let y=0;y<h;y++)pixels.copy(rows,y*(w*3+1)+1,y*w*3,(y+1)*w*3);
 return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',head),chunk('IDAT',deflateSync(rows)),chunk('IEND',Buffer.alloc(0))]);
}
const glyphs=Object.fromEntries('A:0e111f1111 B:1e111e111e C:0f1010100f D:1e1111111e E:1f101e101f F:1f101e1010 G:0f1013110f H:11111f1111 I:1f0404041f J:010101110e K:1112141211 L:101010101f M:111b151111 N:1119151311 O:0e1111110e P:1e111e1010 Q:0e1111150f R:1e111e1211 S:0f100e011e T:1f04040404 U:111111110e V:1111110a04 W:1111151b11 X:110a040a11 Y:110a040404 Z:1f0204081f 0:0e1315110e 1:040c04040e 2:0e1102041f 3:1e010e011e 4:12121f0202 5:1f101e011e 6:0e101e110e 7:1f01020404 8:0e110e110e 9:0e110f010e'.split(' ').map(s=>s.split(':')));
function lettering(buf,w,h,str,y,color){
 str=str.toUpperCase().replaceAll('-',' ');let scale=Math.max(1,Math.min(5,Math.floor((w-10)/(6*str.length))));let x0=Math.floor((w-str.length*6*scale)/2);
 for(const ch of str){const bits=glyphs[ch]||'0000000000';for(let row=0;row<5;row++)for(let col=0;col<5;col++){
 if(!((parseInt(bits.slice(row*2,row*2+2),16)>>(4-col))&1))continue;
 for(let dy=0;dy<scale;dy++)for(let dx=0;dx<scale;dx++){let x=x0+col*scale+dx,yy=y+row*scale+dy;if(x>=0&&x<w&&yy<h)for(let k=0;k<3;k++)buf[(yy*w+x)*3+k]=color[k];}
 }x0+=6*scale;}
}

export const informationIDs=new Set(['chemical-label','chores','clipboard','name-strip','parts-label','poster','room-id','roster','wayfinding','zone-sign','bay-number','date-label','faded-label','glue','hose-id','id-card','incomplete-form','inspection','job-card','locker-number','magnet','map','pending-tag','restroom-sign','service-tag','exit','calendar','menu','plaque','crest','radio','printer','photo','family-photo']);
const titles={'chemical-label':['CLEANER','DO NOT MIX'],chores:['DUTY ROSTER','WATER CHECK'],clipboard:['PUMP SERVICE','UNIT 07'],poster:['EVACUATION','KEEP ROUTE CLEAR'],'name-strip':['CREW 07','NORTH STATION'],'parts-label':['PUMP PARTS','RETURN TO RACK'],'room-id':['STAFF ONLY'],roster:['CREW STATUS','REPORT TO DUTY'],wayfinding:['EXIT','KEEP CLEAR'],'zone-sign':['CLEAN ZONE','REMOVE GEAR'],'bay-number':['BAY 02'],'date-label':['INSPECTED','11 06'],'faded-label':['SUPPLIES','KEEP DRY'],glue:['NOTICE REMOVED'],'hose-id':['HOSE 07','TEST REQUIRED'],'id-card':['MAINTENANCE','PUMP 07'],'incomplete-form':['SERVICE LOG','INCOMPLETE'],inspection:['INSPECTION','OUT OF SERVICE'],'job-card':['REPAIR ORDER','PRESSURE LOSS'],'locker-number':['07'],magnet:['CREW 07'],map:['EVAC ROUTE','NORTH DISTRICT'],'pending-tag':['DO NOT USE','REPAIR PENDING'],'restroom-sign':['WASHROOM'],'service-tag':['SERVICE DUE','NO POWER'],exit:['EXIT'],calendar:['NOVEMBER','STATION 07'],menu:['EMERGENCY RATIONS','WATER  FOOD  MEDS'],plaque:['STATION 07','IN SERVICE 1984'],crest:['FIRE RESCUE','07'],radio:['CH 07','STANDBY'],printer:['NO PAPER','OFFLINE']};
const memo=new Map();
export function graphicSurface(id,part='',aspect=1){
 const gauge=part.startsWith('gauge-face'),key=id+'|'+part+'|'+aspect;if(memo.has(key))return memo.get(key);
 if(!gauge&&aspect>2.4){
  const width=512,height=Math.max(32,Math.round(width/aspect)),pixels=Buffer.alloc(width*height*3),directional=['wayfinding','exit'].includes(id),display=['radio','printer'].includes(id)||directional,bg=display?[36,50,43]:[187,183,163],ink=display?[197,210,173]:[44,50,44];
  for(let y=0;y<height;y++)for(let x=0;x<width;x++)for(let k=0;k<3;k++)pixels[(y*width+x)*3+k]=Math.round(bg[k]*(.96+.025*Math.sin(x*.019+y*.043)));
  const text=id==='radio'?'CH 07':(titles[id]?.[0]||'STATION 07');
  if(directional){
   // The wide sign keeps its directional meaning; lettering gets its own right-hand region.
   const split=184,textW=width-split,textPixels=Buffer.alloc(textW*height*3);
   for(let y=0;y<height;y++)pixels.copy(textPixels,y*textW*3,(y*width+split)*3,(y*width+width)*3);
   lettering(textPixels,textW,height,text,Math.max(1,Math.floor((height-25)/2)),ink);
   for(let y=0;y<height;y++)textPixels.copy(pixels,(y*width+split)*3,y*textW*3,(y+1)*textW*3);
   const cy=(height-1)/2,head=Math.min(height*.27,34),thickness=Math.max(2,Math.round(height*.038));
   const line=(x0,y0,x1,y1)=>{const steps=Math.ceil(Math.hypot(x1-x0,y1-y0));for(let j=0;j<=steps;j++)for(let dx=-thickness;dx<=thickness;dx++)for(let dy=-thickness;dy<=thickness;dy++){const x=Math.round(x0+(x1-x0)*j/steps)+dx,y=Math.round(y0+(y1-y0)*j/steps)+dy;if(x<0||x>=width||y<0||y>=height)continue;for(let k=0;k<3;k++)pixels[(y*width+x)*3+k]=ink[k];}};
   line(35,cy,155,cy);line(35,cy,35+head,cy-head);line(35,cy,35+head,cy+head);
  }else lettering(pixels,width,height,text,Math.max(1,Math.floor((height-25)/2)),ink);
  const result=png(width,height,pixels);memo.set(key,result);return result;
 }
 const w=512,h=512,buf=Buffer.alloc(w*h*3),dark=['exit','room-id','wayfinding','restroom-sign','radio'].includes(id),bg=dark?[49,69,62]:[195,189,167],ink=dark?[214,212,190]:[46,51,47];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const t=.96+.025*Math.sin(x*.021+y*.009)+.015*Math.sin(y*.042),edge=Math.min(x,y,w-x,h-y),d=edge<12?.87:1;for(let k=0;k<3;k++)buf[(y*w+x)*3+k]=Math.round(bg[k]*t*d);}
 const pixel=(x,y,col)=>{x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=w||y>=h)return;for(let k=0;k<3;k++)buf[(y*w+x)*3+k]=col[k];};
 const line=(x0,y0,x1,y1,col=ink,thick=2)=>{const n=Math.ceil(Math.hypot(x1-x0,y1-y0));for(let i=0;i<=n;i++)for(let a=-thick;a<=thick;a++)for(let b=-thick;b<=thick;b++)pixel(x0+(x1-x0)*i/n+a,y0+(y1-y0)*i/n+b,col);};
 const rect=(x,y,ww,hh,col=ink)=>{line(x,y,x+ww,y,col,1);line(x+ww,y,x+ww,y+hh,col,1);line(x+ww,y+hh,x,y+hh,col,1);line(x,y+hh,x,y,col,1);};
 if(gauge){
  for(let i=0;i<=50;i++){const a=(135+i*5.4)*Math.PI/180,r=i%5?188:169;line(256+Math.cos(a)*r,256+Math.sin(a)*r,256+Math.cos(a)*205,256+Math.sin(a)*205,ink,i%5?1:3);}
  line(256,256,138,147,[126,56,42],4);line(256,256,281,278,ink,4);lettering(buf,w,h,'PSI',360,ink);
 }else if(id==='map'){
  for(let i=0;i<6;i++){line(55+i*75,135,55+i*75,420,[114,116,102],6);line(45,145+i*52,465,145+i*52,[114,116,102],6);}
  line(65,387,215,387,[139,65,42],4);line(215,387,215,199,[139,65,42],4);line(215,199,405,199,[139,65,42],4);line(405,199,380,180,[139,65,42],4);line(405,199,380,218,[139,65,42],4);
 }else if(id==='calendar'){
  for(let i=0;i<8;i++)line(40+i*61,155,40+i*61,440,ink,1);for(let i=0;i<6;i++)line(40,155+i*57,467,155+i*57,ink,1);
  for(let row=0;row<5;row++)for(let col=0;col<7;col++){const v=row*7+col+1;if(v>30)continue;const tmp=Buffer.alloc(60*35*3,190);lettering(tmp,60,35,String(v),8,ink);for(let y=0;y<35;y++)for(let x=0;x<60;x++)if(tmp[(y*60+x)*3]!==190)pixel(41+col*61+x,166+row*57+y,ink);}
 }else if(id==='crest'){
  const p=[[256,135],[398,177],[369,338],[256,432],[143,338],[114,177],[256,135]];for(let i=1;i<p.length;i++)line(...p[i-1],...p[i],ink,4);line(256,184,256,361,ink,7);line(178,267,334,267,ink,7);
 }else if(['exit','wayfinding'].includes(id)){
  line(90,310,422,310,ink,10);line(90,310,163,242,ink,10);line(90,310,163,378,ink,10);
 }else if(!['room-id','bay-number','locker-number','restroom-sign','radio','printer'].includes(id)){
  for(let y=160;y<440;y+=47){line(45,y,467,y,[107,110,96],1);rect(48,y+12,16,16);line(88,y+20,210+(y%101),y+20,[107,110,96],1);}
 }
 if(!gauge){const title=titles[id]||['STATION 07'];lettering(buf,w,h,title[0],55,ink);if(title[1])lettering(buf,w,h,title[1],103,ink);if(id==='radio'||id==='printer')lettering(buf,w,h,'07  108',255,ink);}
 const result=png(w,h,buf);memo.set(key,result);return result;
}
