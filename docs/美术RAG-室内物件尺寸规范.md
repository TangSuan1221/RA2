# 室内物件尺寸规范：家具、角色与 3C

> 全游戏尺寸入口：[Metrics 总目录](./美术RAG-Metrics总目录.md)。所有关卡先读取通用采用值、状态与冲突裁决，再使用本文专项方法；历史参考和案例实测不能覆盖通用规范。

版本：2026-11-23 · 适用项目：The Last Rule · 首批核对：消防局结构验收 `station.html?art=1`

本文制定尺寸与检查规则，并报告只读体检结果；本轮没有修改家具、门洞、角色身高或 3C 参数。名义尺寸尚缺依据的字段保留 `TBD`。运行坐姿、触及动作、整关搬运和逐点支撑尚未完成验收，不因包围盒测量成功而判定通过。

## 1. 一页纸结论

家具与掩体分开，按用户本轮决策执行。角色运行身高是1780，蹲姿碰撞高1050；1800参考人只作编辑标尺。餐桌—餐椅实测差302，办公桌—办公椅差230，均超出260–300。4把餐椅同尺寸且无实例缩放；72个直接落地实例均比设计地面高12。先落地参考人和表面标记，再修挂载与桌椅关系；不能靠整件缩放修正。

### 1.1 来源与裁决

除特别注明，长度单位为 **mm**，输出整数；角度为度；比例使用小数。速度使用 mm/s，时间使用 s。项目运行单位换算为 `mm = m × 1000`。本轮测量记录按整数毫米展示；正式签收的边界判定须复核原始浮点测量，不以舍入值代替。推导最小净空的整数目标向上取整，最大容许值向下取整。

| 标记 | 含义 | 本文引用方式 |
|---|---|---|
| A-P | 用户提供提示词中的项目锚点／验收阈值 | `PROMPT-室内物件尺寸规范制定.md` §3、§4；本轮用户明确修改的条款优先 |
| A-R | 本轮读取的项目现行运行参数 | 代码真值；记录现状，不宣称是现实人体标准或已经验证的全关能力 |
| A-U | 本轮用户明确决策 | **家具和掩体分开** |
| B | 核验过的公开标准条款 | 只在声明的适用范围内引用；不把 ADA 尺寸说成全部家具的通用规格 |
| C | 从列明的 A/B 数值推导的项目规格或边界 | 写明公式；“本规范选用的设计值”与“人体科学结论”分开 |
| TBD | 缺少可追溯依据或必要输入 | 阻止对应项目验收，不能自动填零或沿用实测值 |
| M | 本轮测量记录 | 仅表示观察，不属于名义尺寸的 A/B/C 来源；不得把 M 改名为 A |

源文件：[用户提示词](</C:/Users/Lenovo/Desktop/末日撤离预研/研究/PROMPT-室内物件尺寸规范制定.md>)、[配套研究](</C:/Users/Lenovo/Desktop/末日撤离预研/研究/室内物件尺寸规范-REA与标准.md>)。配套研究中没有标准条款支撑的家具宽深、软垫压缩量、抽屉高度，以及凭截图估算的结论，不能直接升级为本规范硬值。

| 冲突 | 裁决及可执行结果 |
|---|---|
| 提示词要求900台面搭配450座面，同时要求差值260–300 | A-U覆盖该要求；`900−450=450`，判 `ASSEMBLY_FAIL`。餐桌、办公桌不为充当掩体而加高。 |
| 参考人体1800／1650与现行角色1780不同 | 双表保留；不更改现行角色。女性外观不代表运行高度1650。 |
| 参考蹲高900与现行碰撞1050不同 | 通行使用1050；净高900不能标为现行角色可蹲过。 |
| 提示词“LOW蹲下即被遮住” | 高400–450不能遮住高1050的蹲姿体；LOW仅表示低障碍分档。 |
| 提示词要求每间房都必须有HALF家具 | 家具默认 `NONE`；删除“家具必须充当掩体”的检查。只在关卡策划显式标记的战斗房间按独立掩体预算检查；预算未给则TBD，不擅自规定每房至少一件。 |
| 提示词要求全项目门洞900×2100，与消防局已有门高改版不同 | 900×2100保留为历史参考门净空；普通门净高2500、公众门2800现已纳入全游戏 Metrics 默认门型，消防局为首批验证案例，不倒改回2100。以[建筑验收记录](./fire-station-mechanics/structure/验收记录.md)和现场净空实测复核。 |
| 配套研究用最高的人验证够得到、最矮的人验证钻得进 | 纠正方向：最短触及能力验证能否够到；最大碰撞／动作包络验证是否过得去。1650、1850身高不能直接推算手长、蹲高或肩宽。 |

### 1.2 第一项交付：参考人规格

机器可读规格：[REF_HUMAN_180.json](./interior-props/REF_HUMAN_180.json)。这是可直接照做的规格文件，**不是已经加入游戏的道具**。

| 参数 | 规格 | 来源 |
|---|---|---|
| 身高／脚底 | 1800；底面中心为原点 | A-P §4步骤1 |
| 肩宽参考线 | 450；不把角色真实肩宽强行改成450 | A-P §3 |
| 外观 | 半透明灰蓝；颜色不用于尺寸判定 | A-P §4步骤1 |
| 水平线 | 450绿、730黄、900橙、1250青、1680红 | A-P §4步骤1；730也满足 `450+(260+300)/2` |
| 运行行为 | 仅编辑可见、无碰撞、运行隐藏 | A-P §4步骤1 |
| 实例变换 | scale=(1,1,1)；在源文件中制作规格，不在关卡缩放 | A-P §4步骤2 |
| 参照组 | 当前1780角色＋1800标尺；补1650、1850人体参考变体 | A-R、A-P §3；变体的真实体型和动作包络仍TBD |

每个参与尺寸验收的房间建立独立参考实例 ID，记录其支撑宿主、位置和参考版本。源网格可以由项目角色的静态站姿副本制作，但需烘焙尺寸并与运行骨架隔离；禁止通过缩放运行角色来修家具。

## 2. 工程约定三条

### U-01 单位与测量口径

1. 源工程必须声明 `source_unit_to_mm`；导出 glTF 使用米；导入项目 `unit_scale=1.0`。读取源值后用声明换算，不能根据“看起来大”自动猜单位。
2. 规范和测量表统一使用 W/D/H，分别沿资产局部 X/Z/Y。现有清单 `design`、`measured`、`entry.size` 使用 W/H/D；读取时必须重排，不能把高与深交换。
3. 模型尺寸读最终导出网格顶点，应用资产内部节点矩阵；检查实例时叠加实例及全部父级变换。比较 W/D 时去除实例平移和整体旋转，**保留缩放**；另存世界轴对齐 bbox 做碰撞／支撑检查。旋转90°后世界W/D互换不构成尺寸错误。
4. `H_bbox`、`seat_y`、`top_y`、`underside_y`分别记录。椅背总高不是坐高；龙头顶不是盆沿；天线顶不是值班台台面；枕头顶不是睡眠面。

违规表现：同一数值被解释为米或毫米；模型总高当台面高；W/H/D错列；旋转后误报宽深；以碰撞宿主盒取代美术网格。

### P-01 原点、安装点与支撑

| 资产类型 | 原点 | 必备语义标记 | 失败判据 |
|---|---|---|---|
| 落地家具 | 设计支撑底面中心 | `support_points[]`、`support_host_id` | 原点不符设计基准；或任一支撑点距所指支撑面≥2 |
| 挂墙件 | 设计安装背面中心 | `mount_socket`、背面法向、墙宿主 | 安装原点与宿主socket不重合；允许的安装偏移缺来源则TBD |
| 吊顶件 | 顶部安装面中心 | 顶部socket、承重点、顶板宿主 | 将吊杆最低端或整个bbox底当安装点 |
| 台面物资 | 自身支撑底面中心 | 台面宿主与局部位置 | 对照地面而非台面“落地”；附属件不随宿主移动 |

2来自A-P §4步骤5。判定采用 `<2` 通过、`≥2`失败，不能把提示词伪代码中的 `>2` 与文字条件混用。底面中心指设计支撑基准，不因侧面把手偏出而重置整个物件原点。bbox最低点只用于粗筛；四脚接触必须逐点验证，不能用一个最低点代替四脚。

### S-01 实例scale纪律

所有最终摆放实例及其运行父级必须为 `(1,1,1)`。序列化变换精确检查1；矩阵分解的浮点误差只能按经批准的数值计算容差检查，该容差尚为TBD，不得拿它放行实际比例改动。

GLB内部由程序构造的部件局部scale不等于“关卡实例缩放”；它属于源建模过程，验收最终顶点尺寸。当前卷门存在实例和宿主双层缩放，作为 `SCALE_VIOLATION` 保留在问题清单，后续重建门叶源几何及碰撞，不通过简单烘焙错误比例掩盖问题。

## 3. props_manifest.csv 完整内容

以下代码块是规范清单，复制保存为 UTF-8 CSV 即可供工具读取。表头严格保留提示词要求；不追加测量列。`W_mm/D_mm/H_mm`只描述**整件设计包络**，座面、盆沿、台面高度放在语义规格及notes中，不能塞入不对应的H列。`unit_scale=1.0`表示米制资产按1导入；`tol_pct`虽然沿用字段名，数值一律是比例小数。公差没有获批，统一 `TBD`，不能按未设公差自动通过；不可修改的硬锚点和区间仍单独检查。

家具宽深、椅背、柜高等未定值故意不抄当前模型。导入器必须支持显式TBD并返回“验收未完成”，不能把文字转成0。独立掩体的三个H是从现行角色参数选出的**项目设计候选**，不凭高度自动认定防弹或遮挡成功。

```csv
id,category,display_name,W_mm,D_mm,H_mm,tol_pct,pivot,unit_scale,cover_class,source_class,source_ref,notes
FUR-TABLE-DINING-01,FUR,坐用餐桌,TBD,TBD,730,TBD,BOTTOM_CENTER,1.0,NONE,C,450+(260+300)/2=730,映射dining-table；先定座面450；台面下沿>=685；宽深和人数待定
FUR-CHAIR-DINING-01,FUR,餐椅,TBD,TBD,TBD,TBD,BOTTOM_CENTER,1.0,NONE,A,提示词§3座面锚点450,映射dining-chair；seat_y=450；H是椅背总高须另定
FUR-CHAIR-BAR-01,FUR,吧椅,TBD,TBD,TBD,TBD,BOTTOM_CENTER,1.0,NONE,TBD,缺独立高坐面锚点及脚踏与坐姿姿态,不得由已定高台倒推椅高；不得用450座面搭配900台面
FUR-DESK-OFFICE-01,FUR,坐用办公桌,TBD,TBD,750,TBD,BOTTOM_CENTER,1.0,NONE,C,450+300=750,映射desk；膝净空H>=685且W>=762且D>=480
FUR-CHAIR-OFFICE-01,FUR,办公椅,TBD,TBD,TBD,TBD,BOTTOM_CENTER,1.0,NONE,A,提示词§3座面锚点450,映射office-chair；基准状态seat_y=450；椅背和可调范围TBD
FUR-TABLE-MEETING-01,FUR,坐用会议桌,TBD,TBD,730,TBD,BOTTOM_CENTER,1.0,NONE,C,450+(260+300)/2=730,映射folding-table；本型号选用中点；现有740在允许台面区间内不等于严重人体错误
FUR-CAB-FILES-01,FUR,文件柜,TBD,TBD,TBD,TBD,BOTTOM_CENTER,1.0,NONE,TBD,缺文件模数层数与取用方式,映射files；禁止为进入FULL档而强制加高
FUR-RACK-EQUIP-01,FUR,装备架,TBD,TBD,TBD,TBD,BOTTOM_CENTER,1.0,NONE,TBD,缺装备实物包络及每架容量,映射parts-rack与hose-rack；不同装载类型应拆型号
FUR-RACK-GEAR-01,FUR,消防服挂架,TBD,TBD,TBD,TBD,BOTTOM_CENTER,1.0,NONE,TBD,缺消防服鞋盔包络和挂取动作,映射locker-ready与locker-used；属于同主体状态变体
FUR-RACK-SCBA-01,FUR,呼吸器架,TBD,TBD,TBD,TBD,BOTTOM_CENTER,1.0,NONE,TBD,缺气瓶背架型号数量和固定间距,本轮未在已摆放清单确认独立呼吸器架实例
FUR-BENCH-01,FUR,无靠背更衣长凳,TBD,TBD,450,TBD,BOTTOM_CENTER,1.0,NONE,A,提示词§3座面450,映射locker-bench；ADA903仅在声明采用其基准时追加宽深与靠背检查
FUR-BED-SINGLE-01,FUR,单人床,TBD,TBD,TBD,TBD,BOTTOM_CENTER,1.0,NONE,TBD,缺床垫产品及坐床沿和躺卧动画,映射bunk；总高不得当床垫顶；有效躺卧长度至少满足1850参考体型
EQP-STRETCHER-01,EQP,担架,TBD,TBD,TBD,TBD,BOTTOM_CENTER,1.0,NONE,TBD,缺担架型号病人包络和搬运动作,资产包有担架不等于当前房间已摆放
FUR-CAB-STORAGE-01,FUR,储物柜,TBD,TBD,TBD,TBD,BOTTOM_CENTER,1.0,NONE,TBD,缺储物模块和开门扫掠,映射wardrobe及其他储物柜须按功能拆分
EQP-BASIN-01,EQP,洗手盆,TBD,TBD,TBD,TBD,BACK_CENTER,1.0,NONE,TBD,缺盆沿目标安装高度和产品规格,映射basin；277整件高包含龙头不等于盆沿离地高
FUR-TABLE-COFFEE-01,FUR,茶几,TBD,TBD,TBD,TBD,BOTTOM_CENTER,1.0,NONE,TBD,缺沙发坐姿及取物动作,映射coffee-table；不为LOW档而强制改高
FUR-SOFA-01,FUR,沙发,TBD,TBD,TBD,TBD,BOTTOM_CENTER,1.0,NONE,TBD,缺受载座面目标软包压缩和坐姿,映射sofa；不能把软垫静态425自动认作受载坐高
FUR-BOOKCASE-01,FUR,书柜,TBD,TBD,TBD,TBD,BOTTOM_CENTER,1.0,NONE,TBD,缺书籍模数层数和取用动作,映射bookcase；1710现状不作为新名义高
EQP-WORKTOP-STAND-01,EQP,站姿作业台,TBD,TBD,TBD,TBD,BOTTOM_CENTER,1.0,NONE,TBD,缺具体作业触点和动作,映射workbench及island；不套坐姿膝空间与A3站立触坐用桌规则
EQP-COUNTER-WATCH-01,EQP,值班设备台,TBD,TBD,TBD,TBD,BOTTOM_CENTER,1.0,NONE,TBD,缺站姿或坐姿用途裁决和设备触点,映射watch-desk；台面与天线最高点分别标记
COV-LOW-01,COV,独立低障碍,TBD,TBD,450,TBD,BOTTOM_CENTER,1.0,LOW,C,CC.STEP_UP*1000=450,位于400至450分档；只表示低障碍不承诺蹲姿遮挡
COV-HALF-01,COV,独立半身掩体,TBD,TBD,1050,TBD,BOTTOM_CENTER,1.0,HALF,C,CC.CROUCH_H*1000=1050,位于900至1100分档；必须另验实心遮挡枪口与动画露出
COV-FULL-01,COV,独立全身掩体,TBD,TBD,1780,TBD,BOTTOM_CENTER,1.0,FULL,C,CC.STAND_H*1000=1780,位于1600至1850分档；1850参考体型遮挡须另验不得冒充已覆盖
```

规范ID与现有asset_id分开：重命名不应直接破坏游戏加载路径。实例表另记 `instance_id → asset_id → spec_id`。同一资产若承担不同功能，应新建型号，不能用不同scale表达。

## 4. 尺寸锚点表

### 4.1 现行角色与参考人体

| 量 | 现行运行值 A-R | 参考值 A-P | 判定用途 |
|---|---:|---:|---|
| 站立身高／站姿胶囊高 | 1780 | 标准人1800；参考女性1650；最高参考1850 | 当前试玩按1780；未来体型包络不能直接套1780 |
| 胶囊半径／直径 | 320／640 | 肩宽450 | 通行按胶囊640，不按肩宽450 |
| 站立眼高参数 | 1620 | 1680 | CC.EYE_H是运行参数；越肩镜头位置不等于眼高 |
| 蹲姿胶囊高／眼高参数 | 1050／920 | 参考蹲高900 | 净高低于1050不能标为当前蹲通；眼高与可见头顶另测 |
| 俯卧体高 | 550 | TBD | CFG.proneHeight；翻身、起身仍验整段动作 |
| 站立肘高／指尖高 | 当前骨骼触点需要实测 | 1100／700 | 参考线不能替代IK、手掌或枪口实测 |
| 坐高／坐姿眼高 | 当前坐姿玩法未验收 | 450／1250 | 不能宣称角色已经能正常坐入家具 |

代码真值：[constants.mjs](../combat-framework/src/core/constants.mjs)、[config.mjs](../combat-framework/src/config.mjs)、[站姿归一化](../combat-framework/render/pose.mjs)。本轮运行角色胶囊读取1780、半径320；原始测量中的角色group包围盒含隐藏武器附件，不作为肩宽、身深或未来体型依据。

### 4.2 坐用桌椅与桌下空间

| 参数 | 名义值／范围 | 来源与公式 | 检查对象 |
|---|---|---|---|
| 硬面餐椅、办公椅基准座面 | 450 | A-P §3 | 指定seat_surface，不量椅背 |
| 座面至桌面上沿差 | 260–300 | A-P §3 | 配对双方同一支撑坐标系 |
| 桌面上沿允许区间 | 710–750 | C：450+260，450+300 | 有坐用语义的桌子 |
| 餐桌／会议桌型号名义台面 | 730 | C：450+(260+300)/2；本规范选中点 | 是型号目标；740仍满足人体关系范围，不混淆两种判定 |
| 办公桌型号名义台面 | 750 | C：450+300；本规范选上界 | 配450座面 |
| 桌下有效净高 | ≥685 | A-P §3；B1 ADA306.3.4与图示亦有685 | 测最低阻挡，包括围板、抽屉、横撑 |
| 每个声明座位的净宽 | ≥762 | A-P §3；B1标示760，本项目保留更严格762 | 不能用桌子整体宽代替 |
| 膝空间净深 | ≥480 | A-P §3项目要求 | 不是ADA逐字要求；矩形清空目标和身体姿态并验 |
| 餐桌板＋下挂围板的厚度预算 | ≤45 | C：730−685=45 | 最低下沿约束，不只检查裸桌板 |
| 办公桌板＋下挂结构预算 | ≤65 | C：750−685=65 | 整段膝空间必须连续 |
| 桌下推椅行程 | ≥250 | A-P §4 A-2 | 扫掠椅子坐面及扶手、靠背真实几何 |
| 参考站立手放到坐用桌范围 | 700–850 | A-P §4 A-3任务阈值；不是已测角色腕高 | 仅坐用桌；不限制站姿作业台 |

B1核验：[U.S. Access Board，ADA第3章 §306](https://www.access-board.gov/ada/chapter/ch03/)。该标准膝部采用分段截面：高度230处深度至少280，高度685处深度至少205，脚趾空间另有430等要求。**762×480不是可以整体归因于ADA的膝部矩形**；这里采用的是用户提示词的项目净空。文中B类数值沿用官方页面整数毫米，不另把英寸换算值与其混用。

B2交叉核验：[ADA第9章 §902.3](https://www.access-board.gov/ada/chapter/ch09/)的餐饮／工作面上沿为710–865；本项目坐用桌710–750是更窄的项目范围。900高台不符合该条可达工作面高度范围，不能一面采用900一面宣称满足本条。

### 4.3 凳、床、沙发、柜架与小物件

| 类别 | 已能明确的控制量 | 仍不能凭空确定的量 | 来源／规则 |
|---|---|---|---|
| 无靠背更衣长凳 | 坐面450；若整件最高处就是坐面，则bbox H=450 | 长度、深度、承重结构 | A-P450；声明按ADA903设计时，才追加该条的长度≥1065、深度510–610、座高430–485及靠背要求，不能只选其中一个数字 |
| 沙发／躺椅 | 必须有受载seat_surface和压缩状态 | 座高、总高、压缩量、脚踏展开包络 | TBD；静态软垫外形不能给出受载坐高 |
| 床／担架 | 有效躺卧长度不得小于需覆盖的1850参考体型 | 头尾余量、宽度、床垫顶高、护栏、搬运包络 | C：有效长度≥A-P最高参考身高；这是几何必要条件，不等于舒适或搬运验收 |
| 柜、消防服架、呼吸器架、书架 | 内容物＋握持／取用动作＋门抽屉扫掠共同决定 | 型号、数量、隔层、总尺寸 | TBD；不能按掩体FULL要求改家具 |
| 柜体踢脚／基座 | 若声明采用该构造，高100–150 | 不适用该构造的设备脚／脚轮 | A-P §3；不是让所有家具整体离地100–150 |
| 洗手盆／深洗槽 | 标记盆沿、底面、龙头、背部安装面 | 产品规格、安装高度、坐用或站用 | TBD；整体H不作为安装高度 |
| 书、笔记本、打印机 | 有独立asset_id、型号和单位；以真实导出网格量W/D/H | 具体尺寸及允许偏差 | 当前册页没有纸张格式标签，不能见到大书就强制A5；ISO纸幅也不能证明书脊厚度 |

长凳条款来源：[ADA第9章 §903.3–903.5](https://www.access-board.gov/ada/chapter/ch09/)。只作声明采用时的尺寸检查，本文不对消防站整体建筑作法规合规认证。

### 4.4 通行、动作与镜头包络

| 参数／场景 | 值与推导 | 执行规则 |
|---|---|---|
| 历史参考内门完成净空 | 900×2100，A-P；当前通用净高见 Metrics | 量开启门扇与门框之间的完成净宽；不是毛坯洞或门扇标称宽 |
| 当前站姿胶囊直线通过900门 | 900−2×320=260，总侧余量；居中每侧130，C | 这是直线几何余量，不保证持物转弯、镜头或双人通过 |
| 两个当前站姿胶囊并列 | 2×640=1280是零间隙下限，C | 净宽900不能标双人并排；所需间隙另给来源，不把1280当舒适通道 |
| 连续无障碍通道参考 | ≥915，B3 ADA403.5.1 | 不能因为900参考门能过，就把整条走廊也标作满足915 |
| 蹲／趴净高理论下限 | 1050／550，A-R | 恰好相等没有动画余量；必须用实际姿态、碰撞和支撑扫描 |
| 自动上台阶／翻越／攀上分界 | 450／1200／2200，A-R | 对应CC参数；不是任何同高家具都自动可翻 |
| 当前翻越候选 | 前探1200、面向误差≤40°、水平行程≤1600，A-R | 查`probeTraversal`；落点站姿不清空不得跳过碰撞硬播动画 |
| 当前爬上落点 | 半径320，落点身体需放在平台范围内，A-R | 平台宽深要包含整胶囊和实际落点，不能只量台面高 |
| 俯卧碰撞纵向包络 | AABB路径：700+600+2×(320×0.8−5)=1802，C | 当前结构验收使用该逻辑；若切换三角网查询，胶囊半径550/2，对应长度1850，不能混用 |
| 原地翻身／起身 | 完整动画扫掠，尺寸TBD | 未采样的地方不得标“可起身”；只做stand/crouch静态两帧不够 |
| 闪避位移与走廊包络 | 4200×0.55=2310；加站姿直径640得2950，C | 直线理论扫掠总长，含身体；真实运动仍需障碍扫描 |
| 扑倒位移与包络 | 位移1650，A-R；现行俯卧平面总扫掠下限1650+1802=3452，C | 不含翻身肢体／枪械超出量；不能据此宣称所有宽度都安全 |
| 跑步制动参考 | 5600²/(2×22000)=713；再加一逻辑帧5600/60向上取整94，合807，C | 仅匀减速模型及一帧预算；不作为自动生成墙前保护距离，需实机验证 |
| 当前非瞄准相机 | 站立距离1530，行走2050，垂直FOV57°；肩侧默认340，A-R | 读取共享配置；不能复制一套关卡私有常数 |
| 当前瞄准相机 | 基础瞄准FOV42°，A-R | 使用CameraRig最终输出；不以非瞄准镜头位置代替 |
| 镜头避碰 | 同地点站／蹲／趴、左右肩、瞄准及过门的全流程 | 跟随距离不是角色身深；FOV也不是物件尺寸修改理由；卡墙应修碰撞／镜头，不能随意缩小家具 |

B3来源：[ADA第4章 §403.5.1、§404.2.3](https://www.access-board.gov/ada/chapter/ch04/)；门净宽条款一般为至少815，深门洞另有915要求。项目参考900不是该标准的逐字数值，消防站具体门型仍按既有设计和现场测试。

运行来源：[动作系统常量](../combat-framework/src/core/constants.mjs)、[碰撞](../combat-framework/src/character/collision.mjs)、[翻越](../combat-framework/src/character/traversal.mjs)、[扑倒](../combat-framework/src/anim/dive.mjs)、[相机共享设置](../combat-framework/render/action-settings.json)、[肩后镜头](../src/demo/station-shoulder-camera.js)。头部构图参考高1780／1140／610是相机使用的站／蹲／趴参考，不等于眼高1620／920或碰撞高1780／1050／550。

### 4.5 家具与掩体分开登记

家具统一先记 `cover_class=NONE`。`NONE`表示不承诺战术掩体能力，不表示移除原有实体碰撞或子弹命中；已有实体家具可以临时挡路／挡视线，但只有另行验收后才能作为可靠掩体预算。

独立掩体 LOW 400–450、HALF 900–1100、FULL 1600–1850 来自A-P §1，保留为高度分档。分类条件为：显式战术用途、指定有效挡板、满足分档、实体碰撞和指定姿态／观察射线均通过。不能对总bbox套范围：开放书架、细腿高桌、天线到顶的柜台都可能在胸口或膝部留空。

`FULL`低端1600小于当前站高1780，`HALF`低端900小于蹲眼参数920；因此仅满足区间不等于全遮挡。对1850参考人的遮挡也须单独验证，不允许用1780通过结果替代。

## 5. 已有家具体检

### 5.1 方法与证据边界

本轮独立读取 **125个导出模型、150个实际摆放实例**。原始数据：[measurement-2026-11-23.json](./interior-props/measurement-2026-11-23.json)，包含逐资产GLB SHA256、最终顶点bbox、部件bbox、逐实例世界bbox、去朝向包络、全部祖先缩放、设计宿主碰撞盒和放置房间；没有采信截图中的比例推测。

复测流程：

1. 用GLTFLoader打开最终GLB；或解析其POSITION缓冲并递归应用所有节点矩阵，求模型根空间包络和具名部件表面。
2. 打开`station.html?art=1`，等待`document.body.dataset.artReady==='true'`；遍历`userData.placementId`宿主，找到相应可见资产子组。
3. 记录世界矩阵和所有祖先scale。逐顶点求世界bbox，再用去掉平移与旋转、**保留缩放**的参考坐标求W/D/H；不要读隐藏宿主BoxGeometry当美术尺寸。
4. 分别记录最低点与模型原点。落地实例用指定支撑宿主的完成面高度，不用固定全局0；本轮72项`parent=site`的设计支撑面为0，网格最低点均为12。美术完成面如有附加厚度，必须将它登记为支撑来源后再做逐脚最终验收。
5. 用seat／top／worktop等具名构件定位语义面。圆弧坐垫的bbox顶、带弧度的扶手等只能作初筛；真正受载坐面、膝部净体积及动作接触仍需实测。

**旧资产库的 `design` 不是本规范名义值。** 例如部分原画重建资产将design更新为重建包络；其历史字段没有A/B/C审批来源。它可用于“与旧生成配方的偏差”，不能用来掩盖新规范缺值。

### 5.2 关键问题表

H列为整件包络；语义面的检查另列，避免把座高当椅子总高。偏差比 `δ = (实测−名义)/名义`，按提示词的统一比例要求使用小数；原模板的百分比偏差列在本文明确改名为“偏差比”，不混用两套数值口径。没有名义值就写TBD，禁止除零。状态只用PASS／SCALE_VIOLATION／DIM_MISMATCH／ASSEMBLY_FAIL；证据未齐时不填写状态，用单独“待完成项目”说明，不制造第五种通过状态。

| asset_id／实例 | 名义H | 实测H | 偏差比 | 名义W | 实测W | 偏差比 | 坐面→桌面差 | cover_class | 判定与范围 | 修正动作 |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|---|
| dining-table／table | 730 | 760 | 0.0411 | TBD | 2400 | TBD | 与4椅均302 | NONE | DIM_MISMATCH：台面760超出710–750；ASSEMBLY_FAIL：Δ302 | 源文件将桌面目标改730，重建腿与板；配450座面，目标差280；不得整件缩放 |
| dining-chair／4个实例 | TBD | 880 | TBD | TBD | 455 | TBD | 302 | NONE | DIM_MISMATCH：硬面坐面458不符450；4件同尺寸检查PASS | 修改seat_surface及关联腿长；椅背总高不按450缩短；保留4实例同源 |
| desk／desk | 750 | 750 | 0.0000 | TBD | 1500 | TBD | 230 | NONE | 单件台面锚点PASS；配椅ASSEMBLY_FAIL | 先修办公椅坐面；桌板下沿690满足685，但膝部体积仍需实测 |
| office-chair／值守室 | TBD | 920 | TBD | TBD | 510 | TBD | 230 | NONE | ASSEMBLY_FAIL：静态seat上沿520与桌面750差230 | 以450受载坐面重建座椅结构并验证受载姿态；无压缩数据时不得声称520受压后会变450 |
| folding-table／conference | 730 | 740 | 0.0137 | TBD | 1800 | TBD | 与4折椅均324 | NONE | ASSEMBLY_FAIL：Δ324；740本身在710–750范围内 | 折椅局部seat顶416，先定450坐面；若桌面改730，板及围板预算≤45 |
| locker-bench／lockers | 450 | 450 | 0.0000 | TBD | 1650 | TBD | 不适用 | NONE | 局部坐高PASS；设计地面以上坐面462，挂载ASSEMBLY_FAIL | 去除无依据的统一抬升；若要求ADA903，另处理400深不足510及靠背条件 |
| watch-desk／reception | TBD | 1521 | TBD | TBD | 1800 | TBD | 无已登记坐用配椅 | NONE | 名义规格待定；不得将1521当桌面高度 | 台面局部1089、下沿943；天线拉高总bbox；用途先定为站用或坐用，再做人体验收 |
| sofa／sofa | TBD | 850 | TBD | TBD | 2030 | TBD | 不适用 | NONE | 缺受载坐面目标，不出PASS | 当前软垫顶425；先定坐姿／压缩和触点，不能照抄450或按HALF加高 |
| bunk／bed1、bed2 | TBD | 601 | TBD | TBD | 990 | TBD | 不适用 | NONE | 缺床规格，不出PASS | 床垫顶421，601包含枕头；有效床垫长度另验，不把整件bbox当睡眠面 |
| files／两文件柜 | TBD | 1220 | TBD | TBD | 490 | TBD | 不适用 | NONE | 名义尺寸TBD | 不为FULL档加高；按文件模数和开抽屉净空定型 |
| basin／卫浴洗手盆 | TBD | 277 | TBD | TBD | 570 | TBD | 不适用 | NONE | 缺安装／盆沿目标，不出PASS | 整件世界最低662、最高939，需分离盆沿与龙头，不把277认作台面离地高度 |
| gate／卷门叶 | 独立门型TBD | 4500 | TBD | 独立门型TBD | 12000 | TBD | 不适用 | NONE | SCALE_VIOLATION | 依现有洞口重做源门叶；实例scale与宿主scale双层均需消除，并复测升降和碰撞 |

办公椅的520是静态网格顶；若未来补受载坐姿，不可把它直接叫“人体实际坐高”。餐椅为硬面构件，458是局部seat顶；统一12抬升后世界470，餐桌世界772，差仍为302。只把桌椅一同落地，**不能**修正这302的相对差。办公桌世界762、椅静态座面532，差230。

会议桌局部台面740、下沿681；目前因整件抬升12，世界下沿693。去掉抬升后下沿681低于685，必须同时重建桌板／围板，不能只修落地。折椅局部seat顶416，世界428；会议桌世界752，所以配对差324。

值班台左右抽屉柜之间的X向净间隔为 `322−(−327)=649`，小于项目膝宽762；因此它若被定义为坐用台，膝宽也失败。当前不能先假设它一定要配办公椅；作为站姿设备台则A1不适用。它的碰撞宿主高980与工作面1089不一致，需要建立功能表面和碰撞的对应关系，而不是按天线1521做整块实心盒。

### 5.3 证据结论

- 同款餐椅4件的去朝向尺寸均为455×480×880（W×D×H），祖先和实例没有实际缩放；截图“尺寸不同”假说不成立。
- 150个实例中仅卷门链路发现非1scale；不能把它泛化为所有家具都被缩放。
- 72项直接挂到site的物件最低点均为12，与[furnishStation](../src/demo/station-furnishings.js)的统一`.012`抬升一致。这是针对设计支撑面的偏离；逐脚与实际饰面接触还需补验。
- 当前书籍book实测160×230×39，打印机430×371×250；因为没有纸幅／设备型号，不按截图猜测直接判“过大”。
- 完整150实例逐房数据见文末附录。未给新名义尺寸的资产，不以旧design或当前实测值“补齐”。

## 6. 六项装配检查的可执行判定

所有检查在元数据中声明适用范围；不适用记N/A并说明，不计作通过；缺输入记`complete=false`并阻止验收。`FAIL`事件按§7映射到四个主判定码。

| 编号 | if … then FAIL | 阶段／输入 |
|---|---|---|
| A-1 坐进去 | `seated_pair AND (delta<260 OR delta>300 OR knee_clear_H<685 OR knee_clear_W<762 OR knee_clear_D<480 OR seated_pose_intersects_table)` → ASSEMBLY_FAIL | 建模＋装配＋CI；seat_surface、table_top、腿部扫掠体、最低围板；没坐姿数据不能PASS |
| A-2 塞进去 | `tuckable_pair AND (collision_free_insertion<250 OR swept_chair_intersects_table)` → ASSEMBLY_FAIL | 建模＋装配；定义推进方向、座面参考边、扶手和椅背；250量连续推进行程，不能量两个bbox中心距 |
| A-3 手放上去 | `seated_table AND standing_touch_check AND (top_from_floor<700 OR top_from_floor>850 OR hand_contact_unreachable)` → ASSEMBLY_FAIL | 动画／装配；700、850是A-P任务阈值，当前手部触及必须补测；站姿台面另有动作规则，不套本条 |
| A-4 扫过去 | `seated_table AND min_underside_over_knee_volume<685` → ASSEMBLY_FAIL | 建模／导入／CI；检索桌板、围板、抽屉和横撑。禁止误写成`top<685` |
| A-5 穿过去 | `movable AND reference_door_clear_W<900` 或 `route_sweep_intersects(prop+carriers, door+turns)` → ASSEMBLY_FAIL | 关卡搭建／CI回放；携物姿态、完成门洞、把手突出、路径转角；不能仅凭`min(W,D)<900`PASS。固定安装家具不强制整件穿门，拆装方案需登记 |
| A-6 四脚着地 | `floor_supported AND any(abs(support_y−host_surface_y)>=2)` → ASSEMBLY_FAIL，诊断码SUPPORT_GAP | 导入／装配／保存后CI；每只脚/轮/基座接触点独立取宿主面；斜地不得只量bbox最小Y |

额外的3C验收：同一摆放版本下，站／蹲／趴和过渡、八向移动、奔跑刹停、闪避／扑倒、翻越落点、持枪左右肩及瞄准镜头分别检查；使用真实碰撞查询和整段动画扫掠。检查点采样频率沿用逻辑60 Hz（A-R），高速位移使用连续扫掠或细分步进，不能只采样起点／终点。

## 7. 自检脚本伪代码

这里提供判定规则，不编写或植入新的引擎系统。旁表 `prop_semantics` 保存pair_id、支撑点、seat/top/underside、产品用途、movable、cover_role；它不改变CSV规定的表头。诊断码可以更细，资产主判定保持四种。

```text
INPUT: props_manifest, prop_semantics, final_meshes, world_instances,
       support_surfaces, saved_placements, runtime_3C_config, room_cover_budget

FOR room IN rooms:
    issues = []
    IF editor_reference_count(room, "REF_HUMAN_180") == 0:
        issues += MISSING_REFERENCE   # 房间级前置条件；不伪装为家具尺寸错误

    FOR prop IN room.props:
        complete = true
        failures = []
        spec = resolve_spec(prop.asset_id)  # 不用实际尺寸倒填名义尺寸
        IF spec missing OR required_semantics missing:
            complete = false
            issues += (prop.id, "需要补齐规格/语义面")

        IF any(authored_instance_or_parent_scale != (1,1,1)):
            failures += SCALE_VIOLATION
        # 几何内部建模变换已进入最终顶点；不误报为场景缩放

        oriented_bbox = vertices_in_unrotated_instance_frame(keep_scale=true)
        world_bbox = vertices_in_world_frame()
        FOR axis IN [W,D,H]:
            IF nominal(axis) == TBD OR tol_pct == TBD:
                complete = false
            ELSE IF abs(measured(axis)-nominal(axis))/nominal(axis) > tol_pct:
                failures += DIM_MISMATCH

        IF hard_semantic_anchor exists AND measured_semantic_anchor != anchor_mm:
            failures += DIM_MISMATCH  # 按统一毫米精度；不把椅背H与坐面450比较
        IF seating_pair exists:
            delta = world_table_top - world_seat_surface
            IF delta < 260 OR delta > 300:
                failures += ASSEMBLY_FAIL
            evaluate A-1, A-2, A-3, A-4 using exact semantic geometry
        IF supported_on_floor:
            IF support_points missing OR support_host unresolved:
                complete = false
            ELSE IF any(abs(point.y-host_surface_at(point.x,point.z)) >= 2):
                failures += ASSEMBLY_FAIL
                issues += SUPPORT_GAP
        IF pivot not at specified design datum:
            failures += ASSEMBLY_FAIL
            issues += PIVOT_VIOLATION
        IF movable: evaluate A-5

        IF prop.category != COV AND prop.cover_class != NONE:
            require explicit tactical-review record  # 家具不得自动变掩体
        IF prop.cover_class != NONE:
            evaluate named_blocker_height_band
            evaluate solid_occupancy_and_required_pose_rays
            IF either fails: failures += ASSEMBLY_FAIL

        # 全部失败都保留；主判定只取最优先的那个
        verdict = priority(SCALE_VIOLATION, DIM_MISMATCH, ASSEMBLY_FAIL) from failures
        IF failures empty AND complete: verdict = PASS
        IF failures empty AND NOT complete: verdict = null  # 未验收，不新增第五种PASS
        report(room, prop, nominal, measured, deviations, complete, verdict, issues)

    IF room.combat_required:
        IF room_cover_budget absent: report room as incomplete
        ELSE IF approved_independent_cover_count < room_cover_budget:
            report COVER_BUDGET_FAIL
    # 不再要求每房间至少一个HALF家具

COMPARE same_asset_instances after removing rigid rotation:
    report actual scale changes; do not treat perspective or yaw swaps as differences
CHECK saved transforms against runtime host and visual/collision geometry
REPLAY required 3C states with shared project settings, not per-room constants
BLOCK acceptance if any failure OR any required item incomplete
```

源字段的 `tol_pct` 未定会阻止整件尺寸PASS，但不会阻止报告已证实的缩放、装配或硬锚点失败。`needs_measurement`、`complete`和N/A属于证据状态，不是第五种资产判定。

## 8. 优先级修复清单

成本是排期估计，不是尺寸依据；影响面按本轮测量数量。排序先处理阻断和复用面，再按预计工时；不把高影响×高成本机械排到低成本止血之前。

| 优先级 | 修复项 | 影响面 | 成本估计 | 完成检查 |
|---|---|---|---|---|
| P0-1 今天第一件事 | 按REF规格在餐区、值守办公室放入编辑期参考人，显示seat/top/underside线；核对并修正这两组样板桌椅 | 餐区4把椅子及餐桌、值守桌椅；建立可复用样板 | 不超过半天，估计 | 现场能看到450坐面和730/750桌面；Δ280/300；不修改当前角色尺寸 |
| P0-2 | 排查统一12抬升，按指定支撑面定位并更新附属件 | 72个直接落地实例；其它台面／墙挂件单独检查 | 半天，估计 | 逐支撑点误差<2；不把墙挂盆整体拉到地面 |
| P0-3 | 重建餐椅seat450、餐桌top730；重建办公椅基准坐面450 | 两组关系已失败；办公椅Δ230偏离更大 | 半天至1天，估计 | 源文件修改，实例scale=1；膝部及推进扫掠通过 |
| P1-1 | 定义坐用台面的碰撞语义与腿部空间 | 全部餐桌、办公桌、会议桌 | 1天，估计 | 不能将桌子从地到顶当实心盒同时宣称可坐入；玩家移动与子弹查询的用途分开记录 |
| P1-2 | 卷门叶按既有门洞重建，消除两层非1缩放 | 1个卷门实例及其升降／通行 | 1天，估计 | 关闭阻挡、开启通行、手链固定、门叶归一；DR-04沿用原宿主 |
| P1-3 | 值班台明确站用／坐用；若坐用则重设计649膝宽 | 门厅设备台 | 半天至1天，估计 | 用途确定后再验工作面、膝部、控制器触点，不因总高1521直接判桌高错 |
| P1-4 | 给柜架、床、沙发、设备补型号规格和语义面 | 其余TBD家具 | 取决于产品资料与角色动作，TBD | 每项有A/B/C来源；未定项目不签PASS |
| P2 | 1650与1850体型、持枪／搬运、床沿坐姿、扑倒和起身整段扫掠 | 多体型与整关 | 待动作与体型资产交付后估算 | 不能用当前1780一次试玩替代双端验收 |

本次只交付规范与修正计划，不自动实施上述家具重建。第一项让比例关系立刻可见；第二项消除重复挂载偏移；不能以“规范已写好”代替运行中的修复。

## 9. 仍然TBD的项与责任人

| 待定项 | 缺少什么 | 提供方 | 对验收的影响 |
|---|---|---|---|
| 家具W/D、椅背及柜高 | 经选型的规格或经设计批准的尺寸推导，附适用人数／内容物 | 美术负责人＋关卡设计 | 完整bbox偏差检查不出PASS |
| 尺寸公差 | 各类源建模／导出允许偏差；矩阵分解数值容差与产品公差分开 | 技术美术 | `tol_pct`不能擅填0.02或0.05 |
| 源文件单位元数据 | 每个Blender／外部文件的单位设置及导出换算记录 | 资产制作人员 | 仅凭导入看着正确不足以完成单位验收 |
| 沙发／办公椅受载坐面 | 坐姿动作、软垫压缩／无压缩策略、接触区域 | 角色动画＋技术美术 | 静态seat顶不能作为受载人体结论 |
| 真实坐姿与手触点 | 膝／脚／骨盆／手掌轨迹；目前3C没有完成坐入家具的玩法验收 | 角色／3C负责人 | A-1/A-3无法最终签PASS |
| 最矮／最高体型 | 1650、1850真实碰撞及肢体规格，不只有身高 | 角色负责人 | 不宣称双端覆盖 |
| 装备、呼吸器、担架型号 | 物品包络、容量、固定与握持点 | 道具美术＋玩法 | 架子和搬运通道尺寸不能靠图猜 |
| 搬运与转弯 | 角色＋物件联合扫掠、是否拆装、具体路径 | 玩法／关卡 | A-5未完成 |
| 完成地面与支撑点 | 明确饰面标高、每脚／轮的接触点、台面宿主 | 场景美术 | 72项12偏移是设计支撑面的已知问题，实际饰面逐点接触仍需核对 |
| 战斗房间独立掩体预算 | 哪些房间需要战斗、分档数量、所需遮挡姿态／方向 | 战斗／关卡设计 | 不沿用“每房必须有HALF家具” |
| 越肩相机最窄走廊 | 左右肩、瞄准、镜头避碰的可接受完整回放 | 3C负责人 | 不从FOV或镜头臂长直接编造通道宽度 |

**交付核对**：参考人规格已提供；CSV表头完整；每项有cover_class；A/B/C/TBD与M分开；六项装配检查和判定伪代码已给；实测数据已独立采集；未覆盖的实测和名义字段逐项保留；用户“家具与掩体分开”已覆盖原提示词的矛盾条款。

## 附录A：逐房间现状记录

以下附录由本轮测量生成。它记录当前网格及挂载，不是新名义规格；家具名义缺值不自动判错或判通过。所有长度为mm，字段顺序W×D×H；完整祖先变换、部件表面和源文件哈希见JSON。


### 维护工坊（15个实例）

| asset_id / instance_id | 名义H | 实测H | 偏差比 | 名义W | 实测W | 偏差比 | 实测D | 坐面→桌面差 | cover_class | 判定／待完成 | 修正动作 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|---|
| workbench / `bench` | TBD | 900 | TBD | TBD | 1800 | TBD | 800 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| pump-test-bench / `room/workshop/pump-test-bench-1` | TBD | 1738 | TBD | TBD | 1797 | TBD | 816 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| pump-a / `pump` | TBD | 490 | TBD | TBD | 560 | TBD | 430 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| pump-b / `faulty` | TBD | 480 | TBD | TBD | 520 | TBD | 468 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| workbench / `worktable` | TBD | 900 | TBD | TBD | 1800 | TBD | 800 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| vise / `room/workshop/vise-1` | TBD | 190 | TBD | TBD | 285 | TBD | 165 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| parts-pan / `room/workshop/parts-pan-1` | TBD | 55 | TBD | TBD | 340 | TBD | 190 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| wrench / `room/workshop/wrench-1` | TBD | 185 | TBD | TBD | 38 | TBD | 14 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| toolbox-cart / `room/workshop/toolbox-cart-1` | TBD | 840 | TBD | TBD | 690 | TBD | 490 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| parts-rack / `room/workshop/parts-rack-1` | TBD | 1900 | TBD | TBD | 1300 | TBD | 550 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| scrap-bin / `room/workshop/scrap-bin-1` | TBD | 540 | TBD | TBD | 370 | TBD | 383 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| pegboard / `room/workshop/pegboard-1` | TBD | 640 | TBD | TBD | 1200 | TBD | 45 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| sockets / `room/workshop/sockets-1` | TBD | 65 | TBD | TBD | 270 | TBD | 186 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| rag / `room/workshop/rag-1` | TBD | 40 | TBD | TBD | 266 | TBD | 202 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| seal-box / `room/workshop/seal-box-1` | TBD | 42 | TBD | TBD | 170 | TBD | 120 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |

### 车库（10个实例）

| asset_id / instance_id | 名义H | 实测H | 偏差比 | 名义W | 实测W | 偏差比 | 实测D | 坐面→桌面差 | cover_class | 判定／待完成 | 修正动作 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|---|
| engine / `truck` | TBD | 3149 | TBD | TBD | 2883 | TBD | 8175 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| ambulance / `ambulance` | TBD | 2699 | TBD | TBD | 2736 | TBD | 6580 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| hose-cart / `cart` | TBD | 832 | TBD | TBD | 787 | TBD | 589 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| hose-rack / `room/garage/hose-rack-1` | TBD | 1650 | TBD | TBD | 1600 | TBD | 670 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| cylinder-cart / `room/garage/cylinder-cart-1` | TBD | 1100 | TBD | TBD | 510 | TBD | 650 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| wash-reel / `room/garage/wash-reel-1` | TBD | 650 | TBD | TBD | 388 | TBD | 650 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| extinguisher / `room/garage/extinguisher-1` | TBD | 546 | TBD | TBD | 148 | TBD | 138 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| south-shutter / `gate` | TBD | 4500 | TBD | TBD | 12000 | TBD | 180 | 不适用/需测 | NONE | SCALE_VIOLATION | 按既有门洞重做源几何；清理实例与宿主缩放后验升降 |
| packed-hose / `room/garage/packed-hose-1` | TBD | 238 | TBD | TBD | 739 | TBD | 192 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| packed-hose / `room/garage/packed-hose-2` | TBD | 238 | TBD | TBD | 739 | TBD | 192 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |

### 储物间（12个实例）

| asset_id / instance_id | 名义H | 实测H | 偏差比 | 名义W | 实测W | 偏差比 | 实测D | 坐面→桌面差 | cover_class | 判定／待完成 | 修正动作 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|---|
| parts-rack / `shelf` | TBD | 1900 | TBD | TBD | 1300 | TBD | 550 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| tote / `room/storage/tote-1` | TBD | 280 | TBD | TBD | 460 | TBD | 331 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| medical-box / `room/storage/medical-box-1` | TBD | 180 | TBD | TBD | 350 | TBD | 238 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| carton / `crate` | TBD | 340 | TBD | TBD | 420 | TBD | 350 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| parts-rack / `room/storage/parts-rack-2` | TBD | 1900 | TBD | TBD | 1300 | TBD | 550 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| ems-bag / `room/storage/ems-bag-1` | TBD | 328 | TBD | TBD | 530 | TBD | 310 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| dressing / `room/storage/dressing-1` | TBD | 69 | TBD | TBD | 197 | TBD | 144 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| carton / `room/storage/carton-2` | TBD | 340 | TBD | TBD | 420 | TBD | 350 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| parts-label / `room/storage/parts-label-1` | TBD | 50 | TBD | TBD | 120 | TBD | 1 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| food-bag / `room/storage/food-bag-1` | TBD | 269 | TBD | TBD | 170 | TBD | 100 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| masks / `room/storage/masks-1` | TBD | 110 | TBD | TBD | 190 | TBD | 104 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| glove-box / `room/storage/glove-box-1` | TBD | 128 | TBD | TBD | 230 | TBD | 90 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |

### 装备间（10个实例）

| asset_id / instance_id | 名义H | 实测H | 偏差比 | 名义W | 实测W | 偏差比 | 实测D | 坐面→桌面差 | cover_class | 判定／待完成 | 修正动作 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|---|
| locker-bench / `lockers` | 450 | 450 | 0.0000 | TBD | 1650 | TBD | 400 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| locker-ready / `room/gear/locker-ready-1` | TBD | 1900 | TBD | TBD | 600 | TBD | 570 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| locker-used / `room/gear/locker-used-1` | TBD | 1900 | TBD | TBD | 600 | TBD | 570 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| locker-ready / `room/gear/locker-ready-2` | TBD | 1900 | TBD | TBD | 600 | TBD | 570 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| locker-personal / `room/gear/locker-personal-1` | TBD | 1900 | TBD | TBD | 600 | TBD | 570 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| locker-ready / `room/gear/locker-ready-3` | TBD | 1900 | TBD | TBD | 600 | TBD | 570 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| shoes / `room/gear/shoes-1` | TBD | 440 | TBD | TBD | 640 | TBD | 290 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| zone-sign / `room/gear/zone-sign-1` | TBD | 240 | TBD | TBD | 350 | TBD | 10 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| work-gloves-pair / `room/gear/work-gloves-pair-1` | TBD | 30 | TBD | TBD | 260 | TBD | 189 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| name-strip / `room/gear/name-strip-1` | TBD | 60 | TBD | TBD | 230 | TBD | 3 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |

### 洗消间（11个实例）

| asset_id / instance_id | 名义H | 实测H | 偏差比 | 名义W | 实测W | 偏差比 | 实测D | 坐面→桌面差 | cover_class | 判定／待完成 | 修正动作 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|---|
| drain-table / `sink` | TBD | 880 | TBD | TBD | 1200 | TBD | 690 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| deep-sink / `wash` | TBD | 886 | TBD | TBD | 800 | TBD | 620 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| dirty-bin / `room/decon/dirty-bin-1` | TBD | 790 | TBD | TBD | 560 | TBD | 518 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| extractor-washer / `room/decon/extractor-washer-1` | TBD | 1150 | TBD | TBD | 880 | TBD | 926 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| drying-cabinet / `room/decon/drying-cabinet-1` | TBD | 1900 | TBD | TBD | 910 | TBD | 720 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| laundry-cart / `room/decon/laundry-cart-1` | TBD | 840 | TBD | TBD | 570 | TBD | 770 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| glove-box / `room/decon/glove-box-1` | TBD | 128 | TBD | TBD | 230 | TBD | 90 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| wet-clock / `room/decon/wet-clock-1` | TBD | 280 | TBD | TBD | 280 | TBD | 55 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| disinfect-tray / `room/decon/disinfect-tray-1` | TBD | 230 | TBD | TBD | 490 | TBD | 360 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| detergent / `room/decon/detergent-1` | TBD | 380 | TBD | TBD | 210 | TBD | 150 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| chemical-label / `room/decon/chemical-label-1` | TBD | 130 | TBD | TBD | 100 | TBD | 1 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |

### 员工通道（3个实例）

| asset_id / instance_id | 名义H | 实测H | 偏差比 | 名义W | 实测W | 偏差比 | 实测D | 坐面→桌面差 | cover_class | 判定／待完成 | 修正动作 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|---|
| wayfinding / `room/passage/wayfinding-1` | TBD | 130 | TBD | TBD | 480 | TBD | 10 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| room-id / `room/passage/room-id-1` | TBD | 100 | TBD | TBD | 180 | TBD | 10 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| emergency-light / `room/passage/emergency-light-1` | TBD | 154 | TBD | TBD | 360 | TBD | 116 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |

### 厨房与餐区（22个实例）

| asset_id / instance_id | 名义H | 实测H | 偏差比 | 名义W | 实测W | 偏差比 | 实测D | 坐面→桌面差 | cover_class | 判定／待完成 | 修正动作 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|---|
| island / `kitchen` | TBD | 910 | TBD | TBD | 1650 | TBD | 780 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| cutting-board / `room/kitchen/cutting-board-1` | TBD | 23 | TBD | TBD | 370 | TBD | 260 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| knife-block / `room/kitchen/knife-block-1` | TBD | 240 | TBD | TBD | 150 | TBD | 120 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| dining-table / `table` | 730 | 760 | 0.0411 | TBD | 2400 | TBD | 1020 | 302 | NONE | DIM_MISMATCH（另有装配失败） | 台面760→730；围板下沿≥685；配450座面 |
| napkins / `room/kitchen/napkins-1` | TBD | 110 | TBD | TBD | 140 | TBD | 60 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| mug / `room/kitchen/mug-1` | TBD | 101 | TBD | TBD | 123 | TBD | 95 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| bowl / `room/kitchen/bowl-1` | TBD | 75 | TBD | TBD | 160 | TBD | 160 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| dining-chair / `room/kitchen/dining-chair-1` | TBD | 880 | TBD | TBD | 455 | TBD | 480 | 302 | NONE | DIM_MISMATCH（另有装配失败） | 硬面seat458→450；保持4实例同源；不改成总高450 |
| dining-chair / `room/kitchen/dining-chair-2` | TBD | 880 | TBD | TBD | 455 | TBD | 480 | 302 | NONE | DIM_MISMATCH（另有装配失败） | 硬面seat458→450；保持4实例同源；不改成总高450 |
| dining-chair / `room/kitchen/dining-chair-3` | TBD | 880 | TBD | TBD | 455 | TBD | 480 | 302 | NONE | DIM_MISMATCH（另有装配失败） | 硬面seat458→450；保持4实例同源；不改成总高450 |
| dining-chair / `room/kitchen/dining-chair-4` | TBD | 880 | TBD | TBD | 455 | TBD | 480 | 302 | NONE | DIM_MISMATCH（另有装配失败） | 硬面seat458→450；保持4实例同源；不改成总高450 |
| fridge / `room/kitchen/fridge-1` | TBD | 1800 | TBD | TBD | 900 | TBD | 722 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| stove / `room/kitchen/stove-1` | TBD | 920 | TBD | TBD | 760 | TBD | 702 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| pantry / `room/kitchen/pantry-1` | TBD | 1820 | TBD | TBD | 600 | TBD | 490 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| recycling / `room/kitchen/recycling-1` | TBD | 760 | TBD | TBD | 410 | TBD | 445 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| base-cab / `room/kitchen/base-cab-1` | TBD | 900 | TBD | TBD | 810 | TBD | 600 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| coffee / `room/kitchen/coffee-1` | TBD | 356 | TBD | TBD | 228 | TBD | 250 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| seasoning / `room/kitchen/seasoning-1` | TBD | 130 | TBD | TBD | 54 | TBD | 54 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| upper-cab / `room/kitchen/upper-cab-1` | TBD | 690 | TBD | TBD | 800 | TBD | 340 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| chores / `room/kitchen/chores-1` | TBD | 300 | TBD | TBD | 210 | TBD | 2 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| lunch-box / `room/kitchen/lunch-box-1` | TBD | 80 | TBD | TBD | 190 | TBD | 145 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| mug / `room/kitchen/mug-2` | TBD | 101 | TBD | TBD | 123 | TBD | 95 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |

### 休闲室（13个实例）

| asset_id / instance_id | 名义H | 实测H | 偏差比 | 名义W | 实测W | 偏差比 | 实测D | 坐面→桌面差 | cover_class | 判定／待完成 | 修正动作 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|---|
| sofa / `sofa` | TBD | 850 | TBD | TBD | 2030 | TBD | 871 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| recliner / `room/lounge/recliner-1` | TBD | 940 | TBD | TBD | 902 | TBD | 881 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| coffee-table / `room/lounge/coffee-table-1` | TBD | 420 | TBD | TBD | 1090 | TBD | 590 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| magazine / `room/lounge/magazine-1` | TBD | 15 | TBD | TBD | 210 | TBD | 280 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| remote / `room/lounge/remote-1` | TBD | 167 | TBD | TBD | 53 | TBD | 17 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| bookcase / `room/lounge/bookcase-1` | TBD | 1710 | TBD | TBD | 910 | TBD | 320 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| end-table / `room/lounge/end-table-1` | TBD | 540 | TBD | TBD | 460 | TBD | 430 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| mug / `room/lounge/mug-1` | TBD | 101 | TBD | TBD | 123 | TBD | 95 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| floor-lamp / `room/lounge/floor-lamp-1` | TBD | 1530 | TBD | TBD | 390 | TBD | 390 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| game / `room/lounge/game-1` | TBD | 67 | TBD | TBD | 290 | TBD | 290 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| book / `room/lounge/book-1` | TBD | 39 | TBD | TBD | 160 | TBD | 230 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| game / `room/lounge/game-2` | TBD | 67 | TBD | TBD | 290 | TBD | 290 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| photo / `room/lounge/photo-1` | TBD | 270 | TBD | TBD | 340 | TBD | 24 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |

### 宿舍（11个实例）

| asset_id / instance_id | 名义H | 实测H | 偏差比 | 名义W | 实测W | 偏差比 | 实测D | 坐面→桌面差 | cover_class | 判定／待完成 | 修正动作 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|---|
| bunk / `bed1` | TBD | 601 | TBD | TBD | 990 | TBD | 2030 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| bunk / `bed2` | TBD | 601 | TBD | TBD | 990 | TBD | 2030 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| nightstand / `room/dorm/nightstand-1` | TBD | 550 | TBD | TBD | 430 | TBD | 390 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| alarm-clock / `room/dorm/alarm-clock-1` | TBD | 120 | TBD | TBD | 130 | TBD | 44 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| nightstand / `room/dorm/nightstand-2` | TBD | 550 | TBD | TBD | 430 | TBD | 390 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| book / `room/dorm/book-1` | TBD | 39 | TBD | TBD | 160 | TBD | 230 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| wardrobe / `room/dorm/wardrobe-1` | TBD | 1820 | TBD | TBD | 520 | TBD | 520 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| wardrobe / `room/dorm/wardrobe-2` | TBD | 1820 | TBD | TBD | 520 | TBD | 520 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| cup / `room/dorm/cup-1` | TBD | 115 | TBD | TBD | 81 | TBD | 81 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| coat-hook / `room/dorm/coat-hook-1` | TBD | 86 | TBD | TBD | 32 | TBD | 70 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| linen-bag / `room/dorm/linen-bag-1` | TBD | 527 | TBD | TBD | 360 | TBD | 320 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |

### 卫浴间（11个实例）

| asset_id / instance_id | 名义H | 实测H | 偏差比 | 名义W | 实测W | 偏差比 | 实测D | 坐面→桌面差 | cover_class | 判定／待完成 | 修正动作 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|---|
| basin / `room/bath/basin-1` | TBD | 277 | TBD | TBD | 570 | TBD | 460 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| partition / `shower` | TBD | 1790 | TBD | TBD | 990 | TBD | 40 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| toilet / `room/bath/toilet-1` | TBD | 770 | TBD | TBD | 410 | TBD | 703 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| mirror-cab / `room/bath/mirror-cab-1` | TBD | 680 | TBD | TBD | 570 | TBD | 120 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| towels / `room/bath/towels-1` | TBD | 340 | TBD | TBD | 290 | TBD | 114 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| shower-head / `room/bath/shower-head-1` | TBD | 130 | TBD | TBD | 130 | TBD | 49 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| bath-mat / `room/bath/bath-mat-1` | TBD | 15 | TBD | TBD | 660 | TBD | 400 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| safety-bar / `room/bath/safety-bar-1` | TBD | 69 | TBD | TBD | 623 | TBD | 93 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| soap / `room/bath/soap-1` | TBD | 230 | TBD | TBD | 100 | TBD | 86 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| toilet-roll / `room/bath/toilet-roll-1` | TBD | 140 | TBD | TBD | 129 | TBD | 140 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| bath-bin / `room/bath/bath-bin-1` | TBD | 290 | TBD | TBD | 220 | TBD | 228 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |

### 办公／会议室（12个实例）

| asset_id / instance_id | 名义H | 实测H | 偏差比 | 名义W | 实测W | 偏差比 | 实测D | 坐面→桌面差 | cover_class | 判定／待完成 | 修正动作 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|---|
| folding-table / `conference` | 730 | 740 | 0.0137 | TBD | 1800 | TBD | 630 | 324 | NONE | ASSEMBLY_FAIL（Δ324） | 源资产按450座面与配对台面重建；同时复核支撑 |
| binder / `room/meeting/binder-1` | TBD | 43 | TBD | TBD | 240 | TBD | 310 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| pen-cup / `room/meeting/pen-cup-1` | TBD | 100 | TBD | TBD | 76 | TBD | 76 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| folding-chair / `room/meeting/folding-chair-1` | TBD | 800 | TBD | TBD | 445 | TBD | 470 | 324 | NONE | ASSEMBLY_FAIL（Δ324） | 源资产按450座面与配对台面重建；同时复核支撑 |
| folding-chair / `room/meeting/folding-chair-2` | TBD | 800 | TBD | TBD | 445 | TBD | 470 | 324 | NONE | ASSEMBLY_FAIL（Δ324） | 源资产按450座面与配对台面重建；同时复核支撑 |
| folding-chair / `room/meeting/folding-chair-3` | TBD | 800 | TBD | TBD | 445 | TBD | 470 | 324 | NONE | ASSEMBLY_FAIL（Δ324） | 源资产按450座面与配对台面重建；同时复核支撑 |
| folding-chair / `room/meeting/folding-chair-4` | TBD | 800 | TBD | TBD | 445 | TBD | 470 | 324 | NONE | ASSEMBLY_FAIL（Δ324） | 源资产按450座面与配对台面重建；同时复核支撑 |
| whiteboard / `room/meeting/whiteboard-1` | TBD | 780 | TBD | TBD | 1200 | TBD | 29 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| files / `room/meeting/files-1` | TBD | 1220 | TBD | TBD | 490 | TBD | 620 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| lectern / `room/meeting/lectern-1` | TBD | 1120 | TBD | TBD | 620 | TBD | 480 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| book / `room/meeting/book-1` | TBD | 39 | TBD | TBD | 160 | TBD | 230 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| clock / `room/meeting/clock-1` | TBD | 310 | TBD | TBD | 310 | TBD | 38 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |

### 值守办公室（10个实例）

| asset_id / instance_id | 名义H | 实测H | 偏差比 | 名义W | 实测W | 偏差比 | 实测D | 坐面→桌面差 | cover_class | 判定／待完成 | 修正动作 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|---|
| desk / `desk` | 750 | 750 | 0.0000 | TBD | 1500 | TBD | 730 | 230 | NONE | ASSEMBLY_FAIL（Δ230） | 源资产按450座面与配对台面重建；同时复核支撑 |
| display / `room/watch/display-1` | TBD | 376 | TBD | TBD | 530 | TBD | 112 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| keyboard / `room/watch/keyboard-1` | TBD | 25 | TBD | TBD | 430 | TBD | 160 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| telephone / `room/watch/telephone-1` | TBD | 74 | TBD | TBD | 207 | TBD | 184 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| office-chair / `room/watch/office-chair-1` | TBD | 920 | TBD | TBD | 510 | TBD | 508 | 230 | NONE | ASSEMBLY_FAIL（Δ230） | 源资产按450座面与配对台面重建；同时复核支撑 |
| files / `room/watch/files-1` | TBD | 1220 | TBD | TBD | 490 | TBD | 620 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| pedestal / `room/watch/pedestal-1` | TBD | 610 | TBD | TBD | 440 | TBD | 520 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| roster / `room/watch/roster-1` | TBD | 290 | TBD | TBD | 210 | TBD | 2 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| mouse / `room/watch/mouse-1` | TBD | 36 | TBD | TBD | 63 | TBD | 110 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| printer / `room/watch/printer-1` | TBD | 250 | TBD | TBD | 430 | TBD | 370 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |

### 门厅（10个实例）

| asset_id / instance_id | 名义H | 实测H | 偏差比 | 名义W | 实测W | 偏差比 | 实测D | 坐面→桌面差 | cover_class | 判定／待完成 | 修正动作 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---|---|
| watch-desk / `reception` | TBD | 1521 | TBD | TBD | 1800 | TBD | 860 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| waiting-chair / `room/foyer/waiting-chair-1` | TBD | 820 | TBD | TBD | 574 | TBD | 570 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| waiting-chair / `room/foyer/waiting-chair-2` | TBD | 820 | TBD | TBD | 574 | TBD | 570 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| literature / `room/foyer/literature-1` | TBD | 1120 | TBD | TBD | 680 | TBD | 290 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| entry-mat / `room/foyer/entry-mat-1` | TBD | 20 | TBD | TBD | 1200 | TBD | 800 | 不适用/需测 | NONE | ASSEMBLY_FAIL（设计支撑+12） | 复核完成地面；消除挂载偏移并逐支撑点复测 |
| bulletin / `room/foyer/bulletin-1` | TBD | 810 | TBD | TBD | 1200 | TBD | 44 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| crest / `room/foyer/crest-1` | TBD | 340 | TBD | TBD | 340 | TBD | 20 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| plaque / `room/foyer/plaque-1` | TBD | 260 | TBD | TBD | 390 | TBD | 20 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| poster / `room/foyer/poster-1` | TBD | 590 | TBD | TBD | 420 | TBD | 2 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |
| clock / `room/foyer/clock-1` | TBD | 310 | TBD | TBD | 310 | TBD | 38 | 不适用/需测 | NONE | —（名义/语义面未齐） | 补有来源的名义规格和安装面；不可用实测倒填 |

