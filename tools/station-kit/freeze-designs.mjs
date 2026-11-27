import {mkdirSync,readFileSync,writeFileSync,existsSync,cpSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {join} from 'node:path';
import {draft,sheet,out} from './draft.mjs';
import {scanSources} from './scanned-surfaces.mjs';
import {rebuildReferences} from './reference-meshes.mjs';
const hash=b=>createHash('sha256').update(b).digest('hex');
const dir=join(out,'design-v2'),stamp=new Date().toISOString().replace(/[:.]/g,'-');
if(existsSync(join(dir,'lock.json'))){const archive=join(out,'design-history',JSON.parse(readFileSync(join(dir,'lock.json'))).iteration);mkdirSync(archive,{recursive:true});cpSync(dir,archive,{recursive:true});}
mkdirSync(join(dir,'views'),{recursive:true});
const plans=draft({write:false});rebuildReferences(plans);
const assets={};
for(const p of plans){const svg=sheet(p);writeFileSync(join(dir,'views',p.id+'.svg'),svg);assets[p.id]=hash(svg);}
const sources=Object.fromEntries(['designs.mjs','forms.mjs','catalog.mjs','details.mjs','specials.mjs','variants.mjs','aftermath.mjs','soft-goods.mjs','semantic-refinements.mjs','decay-refinements.mjs','information-props.mjs','information-surfaces.mjs','scanned-surfaces.mjs','reference-meshes.mjs','draft.mjs','surfaces.mjs'].map(f=>['./'+f,hash(readFileSync(new URL(f,import.meta.url)))]));
writeFileSync(join(dir,'plans.json'),JSON.stringify(plans));
writeFileSync(join(dir,'lock.json'),JSON.stringify({iteration:stamp,createdAt:new Date().toISOString(),note:'Engineering projections frozen BEFORE model export. Separate art-direction.png is visual guidance, not an exact independent reference for every asset. Visual review required.',sources,assets,scanHashes:Object.fromEntries(scanSources.map(u=>['public/'+u.pathname.split('/public/')[1],hash(readFileSync(u))])),artReferences:Object.fromEntries(['art-direction.png','station-archive-photo.png'].map(f=>[f,hash(readFileSync(join(dir,f)))])),plansSha256:hash(readFileSync(join(dir,'plans.json')))},null,2));
writeFileSync(join(dir,'index.html'),`<!doctype html><meta charset="utf-8"><title>消防局冻结设计三视图</title><style>body{background:#e8e7e1;color:#263132;font:15px system-ui;margin:32px}main{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}img{width:100%}article{border:1px solid #acb2a8;padding:12px}a{color:#365f49}</style><h1>消防局 · 设计三视图</h1><p>建模前冻结 ${stamp} · ${plans.length} 项 · <a href="art-direction.png">末日风格美术参考</a> · <a href="../review-v2/index.html">独立模型验收投影</a></p><p>工程图与模型投影分别保留。尺寸和结构对照之外，仍需独立目视审查。</p><main>${plans.map(p=>`<article><h3>${p.label} · ${p.id}</h3><img loading="lazy" src="views/${p.id}.svg"><small>${assets[p.id]}</small></article>`).join('')}</main>`);
console.log('Frozen '+plans.length+' design sheets; iteration '+stamp);
