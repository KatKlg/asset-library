# 林中小屋 · Cabin in the Woods

## 1. 用途、视觉与用户体验

这是以秋日森林营地为主题的可交互 WebGPU 3D 漫游网页。村落场景有原木建筑、主屋、瞭望塔、马厩、旅店、谷仓等结构，林地、土路、湖泊、岩石、草地、篝火和炊烟形成纵深。暖色夕阳、秋叶、木材风化、夜间窗灯与天气变化构成主要视觉。场景大部分几何和材质由程序生成，地形及植被布局读取数据文件；马匹和骑手使用外部 GLB 骨骼模型与动画。

默认从骑马状态进入，具备骑行、步行、自由相机、昼夜时间、降雨、湖面反射和任务提示。启动后显示羊皮纸风格标题面板，点击“Step Into the Woods”进入。界面和任务文案为英文，当前未提供中英切换。

代码还包含 `scene=cliff` 山顶场景：云海、暮色、星空、萤火虫和满足条件后出现的流星。村落任务依次为查看主屋纸条、采蘑菇、点篝火、到营地外传送点前往山顶；山顶有返回村落入口。任务流程存在于代码，完整任务流程需在目标浏览器逐项验证。

## 2. 解包与运行

ZIP 的唯一顶层目录是 `3d-make-onboarding-game/`。进入该目录后：

```sh
npm run serve
# 浏览器打开 http://localhost:8130/
# 或 PORT=8131 npm run serve
npm run check
```

- 使用 Node.js 运行随包静态服务器，无第三方 Node 依赖，无需 npm install。服务器默认只监听本机 127.0.0.1。
- 网站要求 WebGPU 和可用 GPU adapter。请使用当前支持 WebGPU 的浏览器并开启硬件加速；HTTPS 或 localhost 是运行前提。原程序会对不可用环境显示提示，不提供 WebGL 回退。
- 不要双击 index.html 用 file 协议访问。源代码中 `/data/...`、HTML 中 `/assets/...` 是站点根路径，必须将顶层目录内的文件作为静态站点根目录部署，不能直接挂在任意子路径下。
- 部署只需要静态托管，不需要账户、业务 API、数据库或付费服务。
- 当前仍保留原 HTML 的 Google Fonts（Cinzel、EB Garamond）与 Kimi 发布 SDK 外链；主游戏与素材在包内，但**并非严格断网零请求版本**。SDK 原配置关闭 analytics、保留发布水印；这两条外链不代表游戏后端。迁移时应明确决定保留或替换，不能把外链当成本地已恢复的源码。
- 首次启动需下载和解析骑手/马匹两大模型并生成场景及着色器，Loading horse / Loading shaders 阶段可能耗时；不要在加载未结束时误判为缺包。

## 3. 文件地图与可编辑入口

| 文件/目录 | 作用 |
|---|---|
| `index.html` | 页面入口、WebGPU 错误显示、主脚本/样式和外链 |
| `assets/index-TT6eimsf.js` | 从线上恢复的可运行主 bundle，含 Three.js r184 与业务逻辑 |
| `assets/index-CWwLAwd8.css` | 原站 UI 样式 |
| `src/app.bundle.js` | 与原主 bundle 等价的格式化编辑副本；引擎与应用尚未拆分 |
| `src/styles.css` | 样式编辑副本 |
| `data/terrain.json` | 地形尺寸、材质层、植被与配置元数据 |
| `data/terrain/heights.json` | 实际运行使用的 385×385 高度采样，约 500×500 地形范围 |
| `data/scene.json` | 场景组与对象变换（位置、旋转、缩放） |
| `data/grassfield.json` / `data/terrain/grassfield.png` | 草地场数据与纹理 |
| `data/terrain/splat0.png` / `splat1.png` | 地形混合权重图 |
| `data/tex/` | grass02、soil01、soil02、rock01、forestground01 五张地表贴图 |
| `assets/glb/horse/` | 马、骑手两套模型及各五种步态动画，共 12 个自包含 GLB |
| `scripts/build.mjs` | 将编辑副本复制到 HTML 实际加载的资产路径，不是作者原来的构建器 |
| `scripts/check-assets.mjs` | 资源存在性、校验和及 GLB 容器检查 |
| `RECOVERY-MANIFEST.json` | 恢复来源、文件大小与 SHA-256，用于追溯原下载文件 |

编辑 `src/app.bundle.js` 或 `src/styles.css` 后运行 `npm run build`，再刷新浏览器。该 build 仅复制文件，不做压缩、不生成模块或 source map。主脚本的 hash 文件名沿用线上名称，不代表修改后的内容仍有原 hash。

主程序中可搜索的定位锚点（压缩符号仅适用于当前版本）：

- `async function p8()`：初始化、URL 参数、渲染循环、输入、场景构建与任务组装。
- `async function o8()`：WebGPU 前置检查；`class a8`：进入界面；`class i8`：底部控制栏。
- `class Yr`、`horse_white_broad_v2_rigged.glb`、`rider_short_vest_v2_rigged.glb`：骑乘控制、骨骼绑定与步态动画；`ys`：速度、加速、角色尺度和相机配置。
- `async function RU`：高度图、地形材质与场景布局；`async function DU`：草地。
- `class E6`：时间循环；`class B6`：天气渐变；`class fz`：任务标记、提示和纸条交互。
- `Loading buildings`、`Loading trees`：程序化结构/森林创建；`A note was left for you`：任务文案入口。

## 4. 操作与场景参数

| 操作 | 行为 |
|---|---|
| W/S、A/D | 骑乘时调速/转向；步行时移动 |
| 鼠标拖拽、滚轮 | 骑乘观察；步行拖拽观察、滚轮调移动速度 |
| R | 上马/下马切换 |
| L | 骑乘相机视角锁定/解锁 |
| Shift、Space/C | 步行加速、升降；地面约束仍受模式控制 |
| F | 自由相机切换，允许脱离地面高度限制 |
| E | 靠近任务点后交互、读纸条或拾取；纸条可 E/Enter 关闭 |
| 时间滑杆 | 调整 24 小时制时间 |
| Cycle / Rain / Refl | 自动昼夜、降雨、湖面反射 |

B/V 在代码中为边界相关调试开关，不要把它们作为普通用户必需操作或用其绕过正常验收。

保留现有 URL 参数兼容：默认村落；`?scene=cliff` 山顶；`seed` 随机种子、`age` 0–1 风化程度、`T` 时间、`rain=1` 降雨、`refl` 开反射。`shot`、`cam`、`freeze`、`gallery`、`nograss`、`nofar` 为作者现有取景/调试参数，不应默认开启。取景参数可能关闭标题/任务/骑乘初始化逻辑，不能用取景页替代正常启动验收。

## 5. 做同款改造约束

1. 从本包继续修改。先确认明确需求，再改场景主题、布局、交互或文案；用户已经指定的内容无需重复询问。
2. 保留可交互的实时 3D 场景，不用视频、截图或静态模型旋转替代探索、骑乘与任务。
3. 修改地形、建筑位置、尺度时同步检查 heightAt、障碍半径、人物与马匹高度、相机、任务目标位置和传送点。数据文件之间不是可以随意替换的独立图片。
4. 保留马与骑手的骨骼命名及动画绑定；idle/walk/trot/canter/gallop 两套文件须成对检查。缺任一动画时不能只以“模型能显示”判为完成。
5. 优先修改业务逻辑区域，不批量改动 bundle 中 Three.js/TSL 引擎代码。不要把 WebGPU 材质与着色器机械迁移为普通 WebGL 材质。
6. 性能优化先测量草地、树木、阴影、反射和程序材质的成本，再调整采样/密度。不要未经说明删除主场景、模型、动画或任务。
7. 界面汉化需覆盖标题、操作提示、任务/纸条、提示通知、错误界面和山顶场景。当前没有自动多语言框架。
8. 不假设支持触屏、联网多人、云存档、完整生存系统或完整物理引擎；这些均需另行实现和验收。

## 6. 素材出处与待补项

- 原主 bundle 明示 `Copyright 2010-2026 Three.js Authors`、`SPDX-License-Identifier: MIT`；已保留原注释。不能把整个作品或所有资产据此统一标为 MIT。
- 12 个 GLB 的 asset 元数据只记录 glTF-Transform / FBX2glTF 等生成工具与 glTF 版本，未提供足以确认原作者和再分发许可的完整信息。马、骑手、动画、地表贴图和原始场景数据的素材许可需向案例作者补充确认。
- terrain.json 的 `heightmap.bin` 是源高度数据元信息，现有运行程序实际加载的是 heights.json；该源高度文件未随包提供，现有程序不引用它。
- 公开站点能访问不等于所有素材可任意再分发。保留出处与现有署名，不能凭文件名推断“自制”“CC0”或“授权已核验”。

## 7. 验收标准

- 全新解包后从项目根目录启动，正常加载村落、建筑、植被、地形、骑手与马；主程序、JSON、贴图和 12 个 GLB 均返回成功。
- 普通 `/` 入口能进入游戏；WASD/骑行、R、L、F、时间滑杆、Cycle/Rain/Refl 与 UI 状态匹配。
- 验证主屋纸条、拾取蘑菇、点火、传送及返回；未逐项实测时明确标为未验收，不以代码存在代替通关。
- `?scene=cliff` 能加载山顶，时间变化与星空表现正常；不支持 WebGPU 时出现明确错误提示。
- 检查 ZIP CRC、素材清单和 GLB 长度；编辑后重跑 `npm run check`（原文件哈希发生变化时需解释原因并更新基线，不能静默忽略）。
- 本包来自公开部署版的运行资源，非作者原始分模块源码。完整任务通关、跨浏览器兼容和做同款生成仍需单独验证；文件完整性检查通过不等于这些能力已验收。
