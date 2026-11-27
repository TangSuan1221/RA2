import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {createHash} from 'node:crypto';
import {stationWalls} from '../../src/world/placements/station-walls.js';
// READ-ONLY INPUT: this entry renders the committed/current room layout. It never
// creates a baseline, edits saved.json or replaces station-rooms.json.
const root=resolve(import.meta.dirname,'../..'),out=join(root,'public/assets/station-rooms');
const layoutPath=join(root,'src/world/placements/station-rooms.json'),savedPath=join(root,'src/world/placements/saved.json');
const layoutBytes=readFileSync(layoutPath),savedBytes=readFileSync(savedPath),layout=JSON.parse(layoutBytes),saved=JSON.parse(savedBytes).station;
const manifestBytes=readFileSync(join(root,'public/assets/station-kit/manifest.json')),manifest=JSON.parse(manifestBytes),models=new Map(manifest.map(a=>[a.id,a]));
mkdirSync(out,{recursive:true});
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const walls=[];stationWalls((id,x,y,z,w,h,yaw)=>walls.push({id,x,y,z,w,h,yaw}));
const objects=layout.objects.map(o=>{
 if(!models.has(o.asset))throw Error('Missing model '+o.asset);const t=saved[o.id]?.transform;if(!t)throw Error('Missing saved placement '+o.id);
 return {...o,x:t.x,y:t.y,z:t.z,yaw:t.yaw+(o.bind?o.yaw:0)};
});
const sourceLinks=[['USACE 消防站标准设计','https://mrsi.erdc.dren.mil/content/cos/hnc/fs/Library/Standard%20Designs/Standard_Design_Fire_Station__Mar2021_.pdf'],['Central Falmouth 改造平面','https://www.falmouthme.org/DocumentCenter/View/2006/Updated-Central-Fire-Station-Renovation-Plans-12826?bidId='],['Fire Station 20 室内实景','https://ccdarchitects.com/portfolio-item/fire-station-20/'],['Amarillo Station 5 实景','https://www.sims-architects.com/city-of-amarillo-fire-station-5']];
function plate(room){
 const items=objects.filter(o=>o.room===room.id),ids=new Set(items.map(o=>o.id)),roots=items.filter(o=>!ids.has(o.parent));
 const W=1600,H=Math.max(820,175+roots.length*39),[x0,z0,x1,z1]=room.bounds,scale=Math.min(740/(x1-x0),620/(z1-z0)),cx=420,cy=430,X=x=>cx+(x-(x0+x1)/2)*scale,Z=z=>cy+(z-(z0+z1)/2)*scale;
 let grid='',wallSvg='',symbols='',legend='';
 for(let x=Math.ceil(x0);x<x1;x++)grid+=`<path d="M${X(x)} ${Z(z0)}V${Z(z1)}" stroke="#d4d5ca"/>`;
 for(let z=Math.ceil(z0);z<z1;z++)grid+=`<path d="M${X(x0)} ${Z(z)}H${X(x1)}" stroke="#d4d5ca"/>`;
 for(const wall of walls){const [,axis,f,l,r,lo,hi]=wall.id.split('/'),fixed=+f,L=+l,R=+r,horizontal=axis==='x';
  if(+lo!==0&&![2.54,2.84,4.5].includes(+lo))continue;const min=horizontal?x0:z0,max=horizontal?x1:z1;
  if(fixed<(horizontal?z0:x0)-.01||fixed>(horizontal?z1:x1)+.01||R<=min||L>=max)continue;
  const a=Math.max(L,min),b=Math.min(R,max),color=+lo>0?'#4d937e':+hi===.75?'#729eae':'#33463c';
  wallSvg+=`<path d="M${X(horizontal?a:fixed)} ${Z(horizontal?fixed:a)}L${X(horizontal?b:fixed)} ${Z(horizontal?fixed:b)}" fill="none" stroke="${color}" stroke-width="${+lo?3:Math.max(5,.18*scale)}" ${+lo?'stroke-dasharray="7 5"':''}/>`;
 }
 const rootIndex=new Map(roots.map((o,i)=>[o.id,i+1]));
 for(const o of [...roots,...items.filter(o=>ids.has(o.parent))]){
  const child=ids.has(o.parent),w=Math.max(2,o.size[0]*scale),d=Math.max(2,o.size[2]*scale),newItem=o.id.includes('/aftermath/');
  const fill=child?'#b49b69':/chair|sofa|recliner/.test(o.asset)?'#b09b7e':/bunk|bedroll/.test(o.asset)?'#839aa1':/engine|ambulance/.test(o.asset)?'#a9735d':newItem?'#788c65':'#759184';
  symbols+=`<g transform="translate(${X(o.x)} ${Z(o.z)}) rotate(${-o.yaw})"><title>${esc(o.name)} | ${esc(o.id)} | ${o.size.map(v=>Math.round(v*1000)).join('×')} mm W/H/D | ${esc(o.story||'现有放置')}</title><rect x="${-w/2}" y="${-d/2}" width="${w}" height="${d}" fill="${fill}" fill-opacity="${child?.9:.86}" stroke="#35473c" stroke-width="${child?.65:1.2}"/></g>`;
  if(!child)symbols+=`<text x="${X(o.x)}" y="${Z(o.z)+4}" font-size="12" font-weight="bold" text-anchor="middle" paint-order="stroke" stroke="#f4f2e8" stroke-width="3">${rootIndex.get(o.id)}</text>`;
 }
 roots.forEach((o,i)=>{const children=items.filter(p=>p.parent===o.id),line=children.map(p=>p.name).join(' · '),short=line.length>52?line.slice(0,51)+'…':line;
  legend+=`<g><title>${esc(o.id)}\n${esc(o.story||'')}\n${esc(line)}</title><text x="855" y="${161+i*39}" font-size="17">${String(i+1).padStart(2,'0')}　${esc(o.name)}${o.id.includes('/aftermath/')?' · 新增':''}</text><text x="892" y="${178+i*39}" font-size="12" fill="#586b5b">${children.length?'支撑物 '+children.length+'：'+esc(short):esc(o.asset)+' · '+Math.round(o.y*1000)+' mm 标高'}</text></g>`;
 });
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#f3f0e6"/><g font-family="Microsoft YaHei, sans-serif" fill="#293e32"><text x="40" y="48" font-size="30" font-weight="bold">${esc(room.title)} · 当前保存布局</text><text x="40" y="79" font-size="16">${items.length} 个实例 / ${new Set(items.map(o=>o.asset)).size} 种资产 · 底面轴心 · 所有位置与朝向读取 saved.json</text><text x="40" y="106" font-size="14">${esc(room.usage)}</text><rect x="${X(x0)}" y="${Z(z0)}" width="${(x1-x0)*scale}" height="${(z1-z0)*scale}" fill="#e7e6d8"/>${grid}${wallSvg}${symbols}<text x="855" y="125" font-size="16" fill="#61745e">布置索引（子物件归入其宿主，悬停看完整 ID）</text>${legend}<path d="M60 766h${scale*2}" stroke="#293e32" stroke-width="4"/><text x="60" y="794" font-size="14">2 m　北 ↑　网格 1 m　绿色：新增功能组合　金色：支撑面小物</text></g></svg>`;
}
for(const room of layout.rooms)writeFileSync(join(out,room.id+'.svg'),plate(room));
const count=objects.length,unique=new Set(objects.map(o=>o.asset)).size;
writeFileSync(join(out,'index.html'),`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>消防站 · 末日陈设与房间图集</title><style>*{box-sizing:border-box}body{margin:0;background:#eeece3;color:#263b30;font:16px system-ui}main{max-width:1450px;margin:auto;padding:28px}h1{margin:0}nav{display:flex;gap:18px;flex-wrap:wrap;margin:15px 0}a{color:#315d44}section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,550px),1fr));gap:22px}article{background:#f7f4eb;padding:14px;border:1px solid #c7ccbc}article img{width:100%;height:330px;object-fit:contain;background:#e6e5d9}h2{font-size:20px;margin:0 0 9px}.count{font-size:20px}.note{max-width:1050px;line-height:1.6}details{margin-top:28px}li{margin:9px 0}</style><main><h1>消防站 · 末日陈设与房间图集</h1><p class="count">${layout.rooms.length} 个房间 · ${count} 个实例 · ${unique} 种已摆放资产</p><p class="note">图集读取当前保存布局。绿色区分新增功能组合，金色表示有宿主的小物；三视图与实景需分别验收。数量、静态通路和支撑检查通过不代表全部美术质量通过。</p><nav><a href="/station.html?art=1">进入当前消防局</a><a href="/art-library.html?level=station">分关卡美术资产库</a><a href="interiors.jpg">13 房实景总览</a><a href="/assets/station-kit/index.html">模型与三视图库</a></nav><section>${layout.rooms.map(r=>{const items=objects.filter(o=>o.room===r.id);return `<article><h2>${esc(r.title)} · ${items.length} 件</h2><a href="${r.id}.svg"><img src="${r.id}.svg" alt="${esc(r.title)}当前${items.length}件布局"></a><nav><a href="${r.id}.svg">打开完整布局与宿主索引</a><a href="${r.id}.jpg">查看房间实景</a><a href="/station.html?art=1&amp;shot=room-${r.id}">进入此房间</a></nav></article>`}).join('')}</section><details><summary>原始消防站用途与布置研究参考</summary><ul>${sourceLinks.map(([name,url])=>`<li><a href="${url}">${name}</a></li>`).join('')}</ul></details></main></html>`);
const hash=b=>createHash('sha256').update(b).digest('hex');
writeFileSync(join(out,'layout-index.json'),JSON.stringify({mode:'read-only-current-layout',rooms:layout.rooms.length,instances:count,uniqueAssets:unique,layoutSha256:hash(layoutBytes),savedSha256:hash(savedBytes),modelManifestSha256:hash(manifestBytes),roomCounts:Object.fromEntries(layout.rooms.map(r=>[r.id,objects.filter(o=>o.room===r.id).length]))},null,2)+'\n');
if(hash(layoutBytes)!==hash(readFileSync(layoutPath))||hash(savedBytes)!==hash(readFileSync(savedPath)))throw Error('Input mutation during render');
console.log(`${layout.rooms.length} 张当前布局图，${count} 个实例，${unique} 种资产；layout/saved SHA256未改变。`);
