import {readFileSync,writeFileSync,readdirSync,existsSync,mkdirSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {dressing} from '../src/world/placements/station-layout.js';
const root=resolve(import.meta.dirname,'..');
const read=p=>readFileSync(resolve(root,p),'utf8');
const scenes={station:'消防局',flooded_atrium:'淹水中庭',hospital:'废弃病房',aquarium:'鲸鱼展厅',street_tlou:'城市街道',city_vista:'城市远眺',alley_moss:'苔藓小巷',interior_sun:'旧书店',interior_dark:'黑水走廊',street:'街区样板间'};
function sources(file,seen=new Set()){
 const path=resolve(root,file);if(seen.has(path)||!existsSync(path))return '';seen.add(path);
 const text=readFileSync(path,'utf8');
 return text+'\n'+[...text.matchAll(/(?:from\s*|import\s*\()\s*['"](\.[^'"]+\.m?js)['"]/g)].map(m=>sources(resolve(dirname(path),m[1]),seen)).join('\n');
}
const texts=Object.fromEntries(Object.keys(scenes).filter(x=>x!=='station').map(id=>[id,sources('src/scenes/'+id+'.js')]));
const manifest=JSON.parse(read('public/assets/station-kit/manifest.json'));
const counts=new Map();for(const x of dressing)counts.set(x.asset,(counts.get(x.asset)||0)+1);
function typeOf(a){
 if(a.profile==='structural')return '建筑构件';
 if(a.profile==='decor'||/牌|标签|编号|铭牌|海报|照片|记录|检验单|班次|日历|街区图/.test(a.label))return '标识与装饰';
 if(/消防车|救护车/.test(a.label))return '车辆';
 if(/灯|烟感|声光|报警|喷淋|扬声器/.test(a.label))return '照明与报警';
 if(/衣|手套|头盔|靴|防护|面罩|护目|围裙|背架|头罩/.test(a.label))return '穿戴装备';
 if(/墙|板|门|窗|梁|柱|顶|地坪|地板|砖|踏|台阶|扶手|护栏|滑杆/.test(a.label))return '建筑构件';
 if(/桌|椅|凳|沙发|床|茶几|边几|柜|架/.test(a.label))return '家具与储物';
 if(/机|泵|灶|冰箱|烤箱|电视|显示器|电台|配电|热水器|监护|充装|风管/.test(a.label))return '设备';
 if(/槽|盆|淋浴|坐便|龙头|混水|地漏|排水|洗眼|卷纸|皂液/.test(a.label))return '卫浴与给排水';
 if(/扳手|钳|刀|螺丝|刷|工具|套筒|锤|扫把|拖把/.test(a.label))return '工具';
 if(/水带|气瓶|灭火|急救|担架|喷嘴|分水|调节器/.test(a.label))return '消防与急救';
 if(/车|轮挡|卷盘|水管盘|电源卷/.test(a.label))return '搬运与车厅设施';
 return '日用道具';
}
const assets=manifest.map(a=>({...a,id:'station/'+a.id,sourceId:a.id,type:typeOf(a),levels:['station'],used:counts.get(a.id)||0,usage:counts.has(a.id)?'关卡摆放':'资产包收录',origin:'程序化建模',view:'/assets/station-kit/'+a.view,review:a.review?'/assets/station-kit/'+a.review:null,model:'/assets/station-kit/'+a.model}));
const groups=[[/fern|shrub|weed|nettle|tree|grass|ivy/,'植被'],[/car|truck|vehicle/,'车辆'],[/facade|door|window|fence|stairs|fire_escape|roof/,'建筑构件'],[/cabinet|chair|table|stool|shelf|bookshelf|sofa|bed/,'家具'],[/lamp|light/,'灯具'],[/barrier|utility|hydrant/,'街道设施']];
for(const id of readdirSync(resolve(root,'public/assets/models'))){
 const model='/assets/models/'+id+'/'+id+'.gltf';if(!existsSync(resolve(root,'public'+model)))continue;
 const levels=Object.entries(texts).filter(([,text])=>text.includes("'"+id+"'")||text.includes('"'+id+'"')).map(([level])=>level);
 assets.push({id:'shared/'+id,sourceId:id,label:id.replaceAll('_',' '),type:groups.find(([pattern])=>pattern.test(id))?.[1]||'道具',levels:levels.length?levels:['shared'],usage:levels.length?'源码引用':'共享库存',origin:'外部模型',model,view:null});
}
for(const a of assets)for(const path of [a.model,a.view].filter(Boolean))if(!existsSync(resolve(root,'public'+path)))throw Error('Missing '+path);
mkdirSync(resolve(root,'public/data'),{recursive:true});
writeFileSync(resolve(root,'public/data/art-library.json'),JSON.stringify({levels:{...scenes,shared:'共享资产'},assets},null,2));
console.log('Art library:',assets.length,'assets; station placements:',dressing.length);
