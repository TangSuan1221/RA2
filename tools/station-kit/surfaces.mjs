import {deflateSync} from 'node:zlib';
import {palette} from './designs.mjs';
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
// Offline PBR translation of the material-family layering described in the indexed
// apex-garage dirt.js / pbr.js: coherent macro stains, anisotropic microstructure,
// non-metallic corrosion and height-derived normals. No WebGL shader patch is used.
// Original implementation; references are recorded in the asset rebuild report.
const cache=new Map();
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const mix=(a,b,t)=>a+(b-a)*t;
const hash=(x,y,seed)=>{let h=Math.imul(x+seed,374761393)^Math.imul(y+31,668265263);h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967295};
function noise(x,y,seed){const ix=Math.floor(x),iy=Math.floor(y),u=smooth(0,1,x-ix),v=smooth(0,1,y-iy);return mix(mix(hash(ix,iy,seed),hash(ix+1,iy,seed),u),mix(hash(ix,iy+1,seed),hash(ix+1,iy+1,seed),u),v)}
function periodicNoise(x,y,seed,px,py){const ix=Math.floor(x),iy=Math.floor(y),u=smooth(0,1,x-ix),v=smooth(0,1,y-iy),at=(a,b)=>hash((a%px+px)%px,(b%py+py)%py,seed);return mix(mix(at(ix,iy),at(ix+1,iy),u),mix(at(ix,iy+1),at(ix+1,iy+1),u),v)}
function fbm(x,y,seed){return noise(x,y,seed)*.55+noise(x*2.07,y*2.07,seed+19)*.28+noise(x*4.17,y*4.17,seed+41)*.17}
const painted=new Set(['red','olive','blue','green','amber']);
const ferrous=new Set(['iron','steel']);
export function surfaceMaps(mat,label=''){
 const key=mat+'|'+label;if(cache.has(key))return cache.get(key);
 const w=256,h=256,base=Buffer.alloc(w*h*3),orm=Buffer.alloc(w*h*3),normal=Buffer.alloc(w*h*3),heights=new Float32Array(w*h);
 const hex=(palette[mat]||palette.gray).slice(1),rgb=[0,2,4].map(k=>parseInt(hex.slice(k,k+2),16));
 let seed=73;for(const ch of key)seed=(Math.imul(seed,31)+ch.charCodeAt(0))>>>0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const u=x/(w-1),v=y/(h-1),i=y*w+x,j=i*3;
  const coarse=fbm(u*5.3,v*5.3,seed),fine=noise(u*85,v*85,seed+8),micro=noise(u*150,v*150,seed+12);
  const streak=smooth(.55,.76,fbm(u*28,v*1.7,seed+3));
  const stain=smooth(.46,.77,coarse),pit=smooth(.64,.81,fbm(u*38,v*38,seed+11));
  let color=rgb.map(c=>c*(.94+.10*fine)),rough=.77,metal=0,height=fine*.12;
  if(painted.has(mat)||ferrous.has(mat)){
   // Corrosion has islands with exposed substrate at their margins, not white-noise speckles.
   const exposed=smooth(.59,.73,coarse*.62+pit*.38),rust=exposed*smooth(.42,.67,noise(u*9,v*9,seed+77));
   const iron=ferrous.has(mat),chipped=iron?exposed*.7:exposed;
   color=color.map((c,k)=>mix(c,[86,83,75][k],chipped));
   color=color.map((c,k)=>mix(c,[121+fine*22,66+fine*11,37+fine*8][k],rust*.85));
   color=color.map((c,k)=>mix(c,[80,76,63][k],stain*.22+streak*.09));
   const scratch=(1-smooth(.005,.019,Math.abs(noise(u*2,v*100,seed+5)-.5)))*smooth(.60,.76,coarse);
   color=color.map(c=>c+scratch*18);metal=iron?mix(.74,.04,rust):mix(.02,.65,chipped*(1-rust));
   rough=clamp(.57+stain*.19+rust*.22-scratch*.14,.35,.95);height=fine*.10+pit*.27-rust*.19;
  }else if(mat==='oak'){
   // Seamless metre-space grain follows U. Low contrast avoids barcode/checkerboard tiling.
   const broad=periodicNoise(u*3,v*3,seed,3,3),warp=periodicNoise(u*2,v*4,seed+11,2,4);
   const grain=.5+.5*Math.sin(v*Math.PI*46+warp*2.2),fineGrain=Math.pow(grain,9);
   const water=smooth(.42,.77,broad),grey=[121,110,94];
   color=grey.map((c,k)=>c*(.95+.09*broad)-fineGrain*6-water*[8,7,5][k]);
   rough=.80+water*.10;height=fineGrain*.025+micro*.015;
  }else if(mat==='cloth'||mat==='paper'||mat.startsWith('fabric-')){
   // Periodic domain warping removes metre-tile seams and square value-noise islands.
   const du=.15*Math.sin(v*Math.PI*2)+.06*Math.sin(v*Math.PI*6),dv=.12*Math.sin(u*Math.PI*4);
   const organic=periodicNoise((u+du)*4,(v+dv)*4,seed+40,4,4);
   const fibre=periodicNoise(u*64,v*64,seed+13,64,64),weave=Math.sin(u*Math.PI*176)*Math.sin(v*Math.PI*176);
   const tide=smooth(.37,.82,organic),strength=mat==='paper'?.22:.14;
   color=rgb.map((c,k)=>mix(c,[110,101,77][k],tide*strength)+(fibre-.5)*3+weave*1.2);
   rough=.90+tide*.05;height=weave*.018+(fibre-.5)*.014;
  }else if(mat==='rubber'||mat==='black'){
   color=color.map((c,k)=>mix(c,[91,87,76][k],stain*.23));rough=.78+stain*.12;height=micro*.18;
  }else if(mat==='brass'){
   const patina=smooth(.54,.76,coarse);color=color.map((c,k)=>mix(c,[70,89,67][k],patina*.65));metal=.74*(1-patina*.65);rough=.42+stain*.28;height=pit*.15;
  }else if(mat==='ceramic'){
   const mineral=smooth(.56,.80,coarse),hairline=(1-smooth(.002,.008,Math.abs(noise(u*6,v*4,seed+25)-.5)))*smooth(.55,.75,coarse);
   color=color.map((c,k)=>mix(c,[160,153,131][k],mineral*.20)-hairline*14);
   rough=.20+mineral*.25;height=micro*.008-hairline*.007;metal=0;
  }else if(mat==='plastic-white'){
   color=color.map((c,k)=>mix(c,[183,173,143][k],stain*.32));rough=.48+stain*.20;height=micro*.025;metal=0;
  }else if(mat==='glass'){
   color=color.map((c,k)=>mix(c,[139,139,119][k],streak*.24));rough=.12+stain*.35;height=0;
  }else{
   color=color.map((c,k)=>mix(c,[108,102,86][k],stain*.32+streak*.11));rough=.87;height=fine*.24+pit*.13;
  }
  for(let k=0;k<3;k++)base[j+k]=Math.round(clamp(color[k],0,255));
  orm[j]=255;orm[j+1]=Math.round(rough*255);orm[j+2]=Math.round(metal*255);heights[i]=height;
 }
 // Normals use height gradients, not albedo luminance; rust does not turn into huge dents.
 const at=(x,y)=>heights[clamp(y,0,h-1)*w+clamp(x,0,w-1)];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const j=(y*w+x)*3,dx=(at(x+1,y)-at(x-1,y))*.8,dy=(at(x,y+1)-at(x,y-1))*.8,len=Math.hypot(dx,dy,1);normal[j]=Math.round((-.5*dx/len+.5)*255);normal[j+1]=Math.round((-.5*dy/len+.5)*255);normal[j+2]=Math.round((.5/len+.5)*255)}
 if(label){const ink=rgb[0]+rgb[1]+rgb[2]>420?[52,55,46]:[207,201,173];lettering(base,w,h,'STATION 07',52,ink);lettering(base,w,h,label,132,ink)}
 const result={baseColor:png(w,h,base),metallicRoughness:png(w,h,orm),normal:png(w,h,normal),roughness:1,metalness:1,texelDensity:256};cache.set(key,result);return result;
}
export function surface(mat,label=''){return surfaceMaps(mat,label).baseColor}
