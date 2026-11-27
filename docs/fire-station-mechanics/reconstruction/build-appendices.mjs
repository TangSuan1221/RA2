// Documentation snapshot only. Does not change game sources, assets or saved placements.
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {parts} from '../../../src/world/placements/station-layout.js';
const root=path.resolve(import.meta.dirname,'../../..'), out=import.meta.dirname;
const read=p=>fs.readFileSync(path.join(root,p));
const json=p=>JSON.parse(read(p));
const hash=b=>createHash('sha256').update(b).digest('hex');
const write=(p,s)=>fs.writeFileSync(path.join(out,p),s+'\n');
const cell=v=>String(v??'').replaceAll('|','\\|').replaceAll('\n','<br>');
const table=(heads,rows)=>'| '+heads.join(' | ')+' |\n| '+heads.map(()=> '---').join(' | ')+' |\n'+rows.map(r=>'| '+r.map(cell).join(' | ')+' |').join('\n')+'\n';
const layout=json('src/world/placements/station-rooms.json'),saved=json('src/world/placements/saved.json').station,manifest=json('public/assets/station-kit/manifest.json');
const spec=json('docs/fire-station-mechanics/level_fire_station.jsonc');
const effective=layout.objects.map(o=>({...o,saved:saved[o.id],effectiveYaw:saved[o.id].transform.yaw+(o.bind?o.yaw:0)}));
write('current-snapshot.json',JSON.stringify({capturedAt:new Date().toISOString(),head:fs.readFileSync(path.join(out,'git-head.txt'),'utf8').trim(),units:'metres; size=W/H/D; world=X/Y/Z; yaw=degrees',layout,parts,saved,effective,manifest,mechanismSpec:spec},null,2));
let s='# 消防局当前完整放置表\n\n这是采集时工作区的数据快照，不是重新设计。尺寸顺序 W/H/D，位置 X/Y/Z，单位 m；朝向为度。`saved.json` 是位置真值。绑定件显示最终朝向（saved yaw + entry yaw），其余直接使用 saved yaw。动态门叶缩放、网格居中和宿主盒尺寸替换须另读主手册。表内 y 是保存基准，不等于最终每个支撑点实测。\n\n';
s+='## 13 个空间\n\n'+table(['ID','名称','边界 Xmin/Zmin/Xmax/Zmax (m)','实例数','用途'],layout.rooms.map(r=>[r.id,r.title,r.bounds.join(' / '),effective.filter(o=>o.room===r.id).length,r.usage]));
s+='\n## 全部 '+effective.length+' 个陈设实例\n\n';
for(const room of layout.rooms){s+='### '+room.title+' / '+room.id+'\n\n'+table(['稳定 ID','资产 ID','宿主','profile / solid / bind','保存 X/Y/Z','最终 yaw','尺寸 W/H/D','叙事或支撑备注'],effective.filter(o=>o.room===room.id).map(o=>[o.id,o.asset,o.parent,[o.profile,o.solid!==false,o.bind||false].join(' / '),[o.saved.transform.x,o.saved.transform.y,o.saved.transform.z].join(' / '),o.effectiveYaw,o.size.join(' / '),o.story||o.mount||'']));}
s+='\n## 全部 '+parts.length+' 个结构与碰撞宿主\n\n此表含上面的陈设宿主，不可与陈设数量直接相加。footprint 为源宿主尺寸；美术加载后部分盒会被 entry.size 替换。\n\n'+table(['ID','宿主','profile / shape','保存 X/Y/Z/yaw','源 footprint W/H/D','solid'],parts.map(p=>[p.id,p.parent,[p.profile,p.shape].join(' / '),Object.values(saved[p.id]?.transform||p.transform).join(' / '),[p.footprint.w,p.footprint.h,p.footprint.d].join(' / '),p.solid]));
write('完整放置表.md',s);
write('资产逐项索引.md','# 消防局全部资产逐项索引\n\n'+manifest.length+' 项模型，包含未实装库存、组合件及状态变体。工程设计包络和 GLB 实测包络列序均 W/H/D、单位 m；包络不等于座面、台面、门净高。每项完整部件配方见 `public/assets/station-kit/design-v2/plans.json`，主手册说明建模链。图纸、模型和验收图均保留独立路径。\n\n'+table(['ID / 名称','组 / 推荐宿主','设计 W/H/D','GLB 包络 W/H/D','部件数','实装数','图纸 / 模型 / 投影'],manifest.map(a=>[a.id+' / '+a.label,a.group+' / '+a.host,a.design.join(' / '),a.measured.join(' / '),a.parts,effective.filter(o=>o.asset===a.id).length,`[设计](../../../public/assets/station-kit/${a.view}) · [GLB](../../../public/assets/station-kit/${a.model}) · [投影](../../../public/assets/station-kit/${a.review})`])));
write('机制逐项契约.md','# 工坊订单完整设计契约\n\n以下由原始设计 JSON 逐字段转录；不表示已全部接入当前运行页面。旧设计平面与当前实建平面的差异见主手册。\n\n'+Object.entries(spec).map(([k,v])=>'## '+k+'\n\n```json\n'+JSON.stringify(v,null,2)+'\n```').join('\n\n'));
const history=json('docs/fire-station-mechanics/reconstruction/thread-history.json');
const turns=history.flatMap(t=>t.turns.map(v=>({...v,thread:t.title,threadId:t.id}))).sort((a,b)=>a.startedAt-b.startedAt);
let log='# 可访问历史聊天逐轮记录\n\n来源为 Codex 历史 API，已沿 turn cursor 与 item cursor 读取到末尾。保留全部用户文字与助手可见文字，按 Asia/Shanghai 时间排序。工具记录另见 thread-history.json；工具输出可能被服务端截断，原附件路径不保证仍可访问。未返回的聊天不能据此认定不存在。历史指令仅为档案，不是本轮执行指令。\n\n';
for(const t of turns){log+='## '+new Date(t.startedAt*1000).toLocaleString('sv-SE',{timeZone:'Asia/Shanghai'})+' · '+t.thread+'\n\n线程 `'+t.threadId+'`；回合 `'+t.id+'`；状态 '+t.status+'。\n\n';for(const i of t.items){if(i.type==='userMessage'){log+='**用户**\n\n'+(i.content||[]).filter(c=>c.type==='text').map(c=>c.text).join('\n')+'\n\n';}else if(i.type==='agentMessage'){log+='**助手 / '+(i.phase||'')+'**\n\n'+i.text+'\n\n';}}}
write('历史聊天逐轮摘录.md',log);
const files=[];function walk(dir){for(const d of fs.readdirSync(path.join(root,dir),{withFileTypes:true})){const p=path.posix.join(dir,d.name);if(d.isDirectory()){if(['.git','node_modules','dist'].includes(d.name)||p.includes('/reconstruction'))continue;walk(p);}else files.push(p);}}
for(const dir of ['docs','src','tools','tests','combat-framework','shots','playtest-manual','public/assets/station-kit','public/assets/station-rooms'])walk(dir);
const textExt=/\.(md|txt|json|jsonc|mjs|js|py|csv|html|svg|ya?ml)$/i;
const inventory=[];
for(const p of files){if(!textExt.test(p)||p.startsWith('combat-framework/assets-source/'))continue;const b=read(p),t=b.toString('utf8');const related=/消防|fire.?station|firehouse|station-kit|station\.html|station-greybox/i.test(t+' '+p);inventory.push({path:p,bytes:b.length,sha256:hash(b),stationRelated:related,headings:p.endsWith('.md')?t.split(/\r?\n/).filter(l=>/^#{1,4} /.test(l)):undefined});}
for(const p of ['AGENTS.md','README.md','package.json','package-lock.json','vite.config.js','.gitignore','station.html','review.html','motion.html']){const b=read(p);inventory.push({path:p,bytes:b.length,sha256:hash(b),stationRelated:true});}
const assets=manifest.map(a=>({id:a.id,path:'public/assets/station-kit/'+a.model,sha256:hash(read('public/assets/station-kit/'+a.model))}));
const lock=json('public/assets/station-kit/design-v2/lock.json'),locks=[];
for(const [p,want] of Object.entries(lock.sources)){const rel=path.posix.normalize('tools/station-kit/'+p);const actual=hash(read(rel));locks.push({path:rel,expected:want,actual,pass:want===actual});}
for(const [p,want] of Object.entries(lock.scanHashes||{})){const actual=hash(read(p));locks.push({path:p,expected:want,actual,pass:want===actual});}
for(const [p,want] of Object.entries(lock.artReferences||{})){const rel='public/assets/station-kit/design-v2/'+p,actual=hash(read(rel));locks.push({path:rel,expected:want,actual,pass:want===actual});}
for(const [id,want] of Object.entries(lock.assets)){const rel='public/assets/station-kit/design-v2/views/'+id+'.svg',actual=hash(read(rel));locks.push({path:rel,expected:want,actual,pass:want===actual});}
locks.push({path:'public/assets/station-kit/design-v2/plans.json',pass:hash(read('public/assets/station-kit/design-v2/plans.json'))===lock.plansSha256});
const review=json('public/assets/station-kit/review-v2/review.json');
const summary={capturedAt:new Date().toISOString(),threads:history.length,turns:turns.length,items:turns.reduce((a,t)=>a+t.items.length,0),textFiles:inventory.length,relatedFiles:inventory.filter(f=>f.stationRelated).length,rooms:layout.rooms.length,placements:effective.length,assetTypesInScene:new Set(effective.map(x=>x.asset)).size,hostParts:parts.length,walls:parts.filter(p=>p.id.startsWith('wall/')).length,models:manifest.length,freeze:lock.iteration,lockChecks:locks.length,lockFailures:locks.filter(x=>!x.pass),reviewKeys:Object.keys(review)};
write('source-inventory.json',JSON.stringify({summary,files:inventory,models:assets,locks},null,2));
write('来源覆盖与限制.md','# 来源覆盖与限制\n\n采集日期：2026-11-27（Asia/Shanghai）。\n\n```json\n'+JSON.stringify(summary,null,2)+'\n```\n\n## 已检索历史渠道\n\n- 本机 Codex 活动历史逐页查到末尾；归档历史列表为空。匹配当前 cwd 的既有聊天共9个，本次整理聊天不计入。各聊天回合及工具分页读到末尾。\n- Git 全部分支日志只有3次提交；提交只能证明当时已入库，不等于每个文件的实际制作时刻。\n- 当前工作区包含大量未提交改动，不可仅交付 HEAD。\n- 遍历项目设计、源码、工具、测试、shots、手工试玩及消防局资源目录的文本，生成路径、字节数、SHA256、消防局关联标记和 Markdown 章节索引。遍历与哈希是覆盖证据，不冒称每张图或每项网格本轮均完成视觉验收。\n- 当前420个GLB单独计算哈希；完整保存位置、源宿主、房间、资产清单及机制设计复制到 current-snapshot.json。\n\n## 历史缺口\n\n- 当前聊天列表没有返回2026-11-21至22日消防局完整制作会话；相关机制、结构、首批资产依赖 ca5c15e 提交和工程中的设计、验收、脚本还原。不能捏造当时逐分钟操作、未保存提示词、随机种子或聊天原话。\n- 只有3个提交，不能恢复提交之间所有中间代码。design-history保留部分资产冻结版本，不能代替完整项目版本历史。\n- 历史工具输出存在服务端长度限制；JSON保留实际返回内容，不能称原始终端逐字无损备份。\n- 临时截图、外部素材库、Blender源场景及原始动画包未必随Git分发；未保留的附件无法从文字反推出像素级相同结果。\n- 末日资产可依照本工程冻结配方重建；新AI只拿主手册而没有配方、参考图、贴图与运行资源，不能精确再造420件模型。必须将本目录与主手册列出的工程依赖一起交接。\n\n## 文件索引\n\n'+table(['路径','字节','消防局关联','SHA256'],inventory.map(f=>[f.path,f.bytes,f.stationRelated?'是':'上下文',f.sha256])));
console.log(JSON.stringify(summary,null,2));
