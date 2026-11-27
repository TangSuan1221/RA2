# The Last Rule

基于 Three.js 和 Vite 的游戏原型，包含场景探索、驾驶演示与战斗系统。

## 本地运行

安装支持当前 Vite 版本的 Node.js，然后执行：

```sh
npm ci
npm run dev
```

打开终端显示的本地地址。战斗原型入口为 `/combat.html`。

## 构建

```sh
npm run build
npm run preview
```

构建输出在 `dist/`。仓库包含运行所需的 `public/assets/` 和 `public/data/`。
`node_modules/`、`dist/`、本地缓存和体积较大的 `combat-framework/assets-source/` 原始素材不纳入版本控制。
原始素材来源、许可与重建说明见 [combat-framework/ASSETS.md](combat-framework/ASSETS.md)。

## 项目说明

- 独立美术资产库：`/art-library.html`，按关卡、类型、状态筛选，支持旋转预览、线框、尺寸、三视图和模型下载。
- 消防站结构验收：`/station.html?art=1`，使用玩家实操的完整 3C；点击画面开始，Esc 暂停。WASD 移动、Shift 跑、C 蹲、Z 趴/起身、空格闪避、X 扑倒，1/2/3 切枪、右键瞄准、左键射击、R 换弹、V 换肩；E 互动/翻越，T 射线验收，N 寻路，M 俯视。
- `npm run build:art-library` 更新资产目录，启动和构建前也自动更新。消防站模型来自 `station-kit/manifest.json`，摆放状态来自关卡清单；其他关卡关联通过源码及本地模块依赖中的模型 ID 引用生成，属于静态引用证据。直接在场景内生成且未导出为独立模型的几何不计入模型库存。

- [战斗系统说明与操作](combat-framework/README.md)
- [开发进度](docs/PROGRESS.md)
- [资源来源与署名](combat-framework/ASSETS.md)

当前为开发中的原型，已知限制见上述文档。
