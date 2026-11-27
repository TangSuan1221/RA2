import fs from 'node:fs';import crypto from 'node:crypto';
const root='public/assets/station-kit',out=root+'/review-v2/visual-round3',old=JSON.parse(fs.readFileSync(root+'/review-v2/visual-round2/verdict.json')),tech=JSON.parse(fs.readFileSync(root+'/review-v2/review.json'));
const hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const detailed=['basin','deep-sink','bowl','leak-bucket','lectern','alarm-clock','radio','printer','sink','hood','name-strip','magnet','wayfinding','pump-test-bench','pot','coat','harness','shower-head'];
const compared=['basin','deep-sink','bowl','leak-bucket','lectern','alarm-clock','radio','printer','name-strip','chemical-label','coat','harness','shower-head','pump-test-bench','photo','calendar','sink','pot'];
const authored=['drain-hose','lead','usb','test-hose','breached-wall','drywall-shard','rubble','dust','gear-shadow','leak','old-paint'];
const remaining={
 'name-strip':'纵向表单压到230×60mm，姓名文字成为扁线；改匹配横向比例的简短姓名排版。',
 'magnet':'160×38mm横条仍套多行纵向表单，字高不足。',
 'wayfinding':'箭头可读，但EXIT/KEEP CLEAR文字明显压扁；需宽高比正确的横向版式。',
 'radio':'显示屏文字被压成白横线；面板结构可识别，但原信息可读性要求未解决。',
 'alarm-clock':'两根指针根部未交于金色轴心。设计图与模型共同存在，不能用一致性豁免。',
 'hood':'当前已审截图为闭合厚矩形软垫，无可读脸部开口；源码随后修改不代替新图验收。',
 'damp-records':'纸页仍呈规整直角平面，未看到原要求的受潮卷边/塌软因果。',
 'rotten-planks':'仍是近直线长板与少量斜切头；原要求的开裂断端尚不充分。',
 'ruined-crate':'缺板已有，但断条端部主要是平整切面，原V2-15要求仍未充分消除。'
};
const issueNotes={
'V2-01':'文字方向已正，不再镜像；name-strip/magnet/wayfinding仍压扁，部分横条表单需同类检查。',
'V2-02':'盆、深槽、杯、笔筒、锅均可见内壁口沿；sink俯视较平但源码是底板加五片竖壁，不能凭正交图误判实心。内腔结构原问题已消除；斜视接触仍未签收。',
'V2-03':'连续碗壁替代等距散热环，三视与冻结设计相符。',
'V2-04':'连续桶壁、细提手、内水面替代鸟笼肋条。',
'V2-05':'第三轮床卷俯视不再出现睡垫穿出叶片；本轮仅正交证据。',
'V2-06':'包袋有缝边/闭合/提带，harness已具背板、肩带、腰带；hood仍需新图确认脸孔。',
'V2-07':'loose-hose路径和两端可追踪；本审查人参与制作的四件交主agent独立审批。',
'V2-08':'衣服/手套轮廓、纽扣、口袋、反光条与布面褶皱已可辨；厚度和近景布料感没有本轮额外批准。',
'V2-09':'讲台有倾斜操作板、挡书条、立柱、底座，不再是三抽屉柜。',
'V2-10':'喷瓶、开口扳手、刷毛、拖布、手咪、绞水桶功能端可辨，原T形通用模板问题消除。',
'V2-11':'花洒喷孔、耳机头梁耳罩、阀轮轮辐和混水柄已补；alarm-clock针轴仍不连接。',
'V2-12':'作者回避：由主agent验收decay，不自批。',
'V2-13':'两个表盘均可见刻度和红针，原空白拼块问题消除；未验运行数值。',
'V2-14':'sofa/bunk/recliner/床卷/手套原矩形色块不再明显；后续材质变更必须重新看图，此结论只针对当前证据。',
'V2-15':'拆卸零件已有倾斜与覆盖；受潮纸与破木断端仍保留原问题，未要求新增复杂叙事。',
'V2-16':'消防车与救护车三视轮廓有区分，但车旁角色尺度近景未提供给本审查，本轮保留NEEDS_REVIEW。',
'V2-17':'图示门扇已2500mm、框2540mm；有效净空不能只由bbox批准，交独立metrics-gate/结构证据。',
'V2-18':'照片/日历/菜单/电台面板/打印机出纸口/文具明确；radio显示文字压扁仍待修。'
};
const scopedClosed=new Set(['V2-02','V2-03','V2-04','V2-05','V2-09','V2-10','V2-13','V2-14']);
const issues=old.issues.map(i=>({id:i.id,originalAssets:i.assets,status:i.id==='V2-12'?'AUTHOR_RECUSED':i.assets.some(a=>remaining[a])?'REWORK':scopedClosed.has(i.id)?'ORIGINAL_DEFECT_CLEARED_IN_ORTHOGRAPHIC_SCOPE':'PARTIAL_CLEAR_NEEDS_REVIEW',observation:issueNotes[i.id],remainingAssets:i.assets.filter(a=>remaining[a])}));
const assets=tech.assets.map((a,i)=>({id:a.id,screening:'CONTACT_SHEET_VISUALLY_INSPECTED',contact:'evidence/contact-'+String(Math.floor(i/18)+1).padStart(3,'0')+'.jpg',detailedModelViewed:detailed.includes(a.id),frozenDesignCompared:compared.includes(a.id),verdict:authored.includes(a.id)?'AUTHOR_RECUSED':remaining[a.id]?'REWORK':'NEEDS_REVIEW',originalIssueIds:old.issues.filter(q=>q.assets.includes(a.id)).map(q=>q.id),remaining:remaining[a.id]||'Only listed original-defect closure scope is approved; no overall release approval.'}));
const evidence=fs.readdirSync(out+'/evidence').map(p=>({path:'evidence/'+p,sha256:hash(out+'/evidence/'+p)}));for(const id of compared)evidence.push({path:'design-'+id+'.png',sha256:hash(out+'/design-'+id+'.png'),sourceSvgSha256:hash(root+'/design-v2/views/'+id+'.svg')});
fs.writeFileSync(out+'/verdict.json',JSON.stringify({iteration:'visual-round3',reviewedAt:new Date().toISOString(),verdict:'REWORK',scope:{contactSheetsViewed:24,coarseAssets:420,detailedModelImages:detailed,frozenDesignImageComparisons:compared,authorRecusal:authored,notReviewed:['scene character-height vehicle closeups','new PBR final images','all assets detailed design comparisons','3C playthrough']},policy:'Engineering design consistency is necessary but not sufficient: shared design mistakes remain defects. This report closes only the named round2 defects within explicitly stated orthographic evidence. Later geometry/material changes invalidate corresponding approvals.',issues,assets,evidence},null,2));
fs.writeFileSync(out+'/验收记录.md','# 第三轮原缺陷复核\n\n实际使用 view_image 查看24张接触表（420项粗筛）、18张模型单件图及18张冻结设计图。仅原V2-01～18范围；没有新增无限细节门槛。作者参与的11件decay资产回避审批，由主agent独立验收。\n\n## 剩余返工\n\n'+Object.entries(remaining).map(([id,n])=>'- **'+id+'**：'+n).join('\n')+'\n\n## 原问题消除范围\n\n'+issues.map(i=>'- **'+i.id+' / '+i.status+'**：'+i.observation).join('\n')+'\n\n## 边界\n\n这不是420项全面美术通过。未做逐件斜视、完整角色尺度场景试玩。车辆近景、门净空分别依赖专项证据。后续PBR变化应重新渲染检查。冻结设计仅是工程设计，表盘针轴共同错误仍判返工。照片和标签的图像内容不在纯几何SVG中，不能声称SVG已规定印刷版式。证据截图及SHA256保存在verdict.json。\n');
console.log('written',assets.length,'assets',issues.length,'issues',Object.keys(remaining).length,'remaining');
