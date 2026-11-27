# 美术 RAG · 关卡档案索引

关卡档案保存布局、局部例外、测量和验收证据。所有关卡先读[全游戏 Metrics 总目录](./美术RAG-Metrics总目录.md)，再读自己的档案；不得把案例的实测误差当成通用规范。

## 消防局


| 要回答的问题 | 对应资料 |
|---|---|
| 关卡有哪些机制、状态和灰盒布置要求？ | [关卡机制数据](./fire-station-mechanics/level_fire_station.jsonc) · [灰盒设计说明](./fire-station-mechanics/blockout_fire_station.md) |
| 设计图与实际搭建的空间如何对应？ | [关卡设计图](./fire-station-mechanics/station-design.svg) · [实建平面图](./fire-station-mechanics/station-as-built.png) |
| 到哪里试玩、核对建筑和复查验收项？ | [消防局试玩](../station.html) · [关卡验收清单与记录](./fire-station-mechanics/acceptance_fire_station.md) · [建筑结构验收记录与截图说明](./fire-station-mechanics/structure/验收记录.md) |
| 各房间的资产放在哪里，怎样核对？ | [13 张布局图与实景](../public/assets/station-rooms/index.html) · [美术试玩与工坊订单](../station.html?play=1) · [室内资产布置记录](./fire-station-mechanics/室内资产布置.md) |
| 已保存的关卡构件如何核对？ | [布局与宿主定义](../src/world/placements/station-layout.js) · [已保存的放置数据](../src/world/placements/saved.json) · [放置校验脚本](../tools/station-placement-audit.mjs) |
| 末日资产如何制作和返工，如何验尺寸？ | [重制与验收](./fire-station-mechanics/资产重制与验收.md) · [末日陈设设计](./fire-station-mechanics/末日陈设设计.md) · [最终 GLB 尺寸报告](../public/assets/station-kit/review-v2/metrics.json) |
| 哪里查每件资产的冻结三视图和最终模型投影？ | [冻结设计目录](../public/assets/station-kit/design-v2/index.html) · [独立模型检查](../public/assets/station-kit/review-v2/index.html) · [分关卡／类型资产库](../art-library.html) |


尺寸依据：[通用 Metrics](./美术RAG-Metrics总目录.md) · [室内尺寸与首批测量](./美术RAG-室内物件尺寸规范.md) · [125 个模型、150 个实例的测量数据](./interior-props/measurement-2026-11-23.json)。消防局普通门和公众门的已采用高度现纳入通用门型；车厅卷门 12000×4500 mm 保留为关卡专用尺寸。

## 大地图联调档案

[滨海撤离布局](./driving-demo/layout.png) · [测试清单](./driving-demo/测试清单.md) · [实机验收](./driving-demo/ThreeJS实机验收.md) · [场景审查](../shots/evac/inspection/审查记录.md)

## 新关卡登记要求

记录关卡 ID、所用 Metrics 版本及条目 ID、布局入口、例外清单、实测和试玩验收结果。例外需注明原因、影响的角色／载具／镜头与验证依据；未登记例外时使用通用采用值。未验收不得标为通过。
