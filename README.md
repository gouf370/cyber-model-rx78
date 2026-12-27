# KITLAB · RX-78-2 高达 Ver.2.0

依据[万代说明书 557](https://manual.bandai-hobby.net/menus/detail/557)制作的中文三维分件与装配演示。原型为 2008 年 7 月 26 日发售的 MG 1/100 RX-78-2 ガンダム Ver.2.0。

**本次修订**围绕第 10 页的头部箔贴和第 23 页的标记示例。核对 91 处图案，保留 30 组同机位修订对照，另补肩甲、胸口、面罩、背包、四肢与装备的塑件细节。可先看[左肩正面](docs/markings/left-armor.png)、[双肩背面](docs/markings/reverse.png)和[步枪侧面](docs/markings/rifle.png)。

| 整机 | 头部拆解 | 核心战机 |
| --- | --- | --- |
| ![步枪与盾牌](docs/finished/complete-16_6.png) | ![头部分件](docs/finished/head-42_15.png) | ![核心战机](docs/finished/core-29_22.png) |

下载仓库 ZIP 并解压，或克隆仓库后直接打开 [dist/index.html](dist/index.html)。本地查看模型无需安装依赖。

## 怎么看

- 在「建模流程」里，依次查看版本、分件、草模、关节、装甲、修形、收纳、材质和总装。第六阶段可在相同方向对比修形前后的网格渲染。
- 在「装配步骤」里，选择手册的第 1 至 19 步。打开零件表查看新装入的实例。点击纸本页码，可跳到原版 PDF 的对应跨页。
- 在「三维拆解」里，输入 D15、I11、HM-1-1 或中文名称。点组名查看特写，点其左侧符号只展开树。点眼睛可隐藏和恢复，点零件可以单独查看或拆下。右侧面板用于配置装备、调整关节、改变灯光和选取视角。
- 在「贴纸核对」里，按箔贴、标记贴和干转印分类。可搜索 H、F13、し、102、BEAM RIFLE 或核对册中的 #36。点击「定位」显示在组件上的位置，点击「特写」看字形。用「揭下」和「贴回」检查单枚图案以及下方塑件，按 [ 和 ] 切换。点击「查看修订前后」切换 30 组对比，可复制对应链接。
- 在「外观」中可选素组、仅箔贴、箔贴加标记贴、箔贴加干转印或说明书全套。所有 19 组共有 91 处。默认步枪与盾牌组合没有燃烧弹和火箭筒，包含其中 86 处。
- 鼠标左键拖动旋转，右键或 Shift 加拖动平移。滚轮以指针为中心缩放，双击零件对准它。触屏支持单指旋转、双指缩放和平移。按 / 搜索，F 居中，R 复位，Esc 退出当前操作。

## 文件与复现

如果需要单文件离线版，请在 `npm ci` 完成后运行 `npm run offline`，然后打开 `artifacts/viewer.html`。阅读第三方原文和说明书时需要网络，模型、缩略图、字体与对照图都可离线使用。

建议使用 Node.js 22.12 或更高版本。依赖版本由 `package-lock.json` 固定。

```sh
npm ci
npm run build
npm run check
npm run audit:marks
npm run audit:contacts
```

- `npm run build` 在构建前检查网格、实例键、分组、板件用量和动作基准，按白名单生成 `dist/`。
- `npm run check` 逐百分比抽样关节，测试像素拾取、装配、菜单、搜索、深链接，并在模拟 DOM 运行独立 HTML 的脚本及实际 2D 光栅化。该测试不调用浏览器排版引擎。
- `npm run check:gl` 在支持 EGL 无窗口渲染的 Linux 机器上，使用系统 OpenGL ES 3 驱动运行着色器并和软件渲染比较。需要系统内有 libEGL.so.1、libGL.so.1 及合适的图形驱动。
- `npm run calibrate` 重画当前版本的三视图、灯光测试、局部特写及目录缩略图，保留早期对照图。改几何后要再次构建与验收。
- `npm run audit:marks` 验证逐件贴纸清单、正反面、排列、阅读方向、深度和贴合关系，在 `artifacts/stamp-audit/` 留下 91 张检查图，原始数据在 `artifacts/markings.json`。
- `npm run review:marks` 从本版重画 48 个固定视角。上一版图像在 `docs/revision1/markings/`。两次的相机清单必须一致。运行 `node scripts/marking-plates.js` 可另生成核对册用的 91 张独立特写及索引。
- `node scripts/static-models.js` 导出整机和全零件版 GLB、预览与统计表。可在命令后附目标目录。
- `npm run audit:contacts` 重算接触样本与逐件数据。完整命中清单在 `artifacts/contact-details.json`。
- `npm run render -- head 33:6 '{"explode":75}' 720 640 artifacts/closeup` 可独立出图。参数依次为分组键、偏航与俯仰、配置、宽度、高度、输出目录。

## 深链接

将下列查询参数接在网站根路径或 HTML 文件名之后。

| 查询 | 内容 |
| --- | --- |
| `?flow=1` | 从第一阶段开始 |
| `?flow=6&panel=compare` | 头部、胸部、腿部、足部的修形记录 |
| `?step=1&motion=50` | 核心战机收纳到一半 |
| `?view=rear` | 整机背面 |
| `?view=head&angle=side&motion=50` | 头部侧视与局部转轴 |
| `?view=head&explode=100&angle=42,15` | 头部分件 |
| `?part=head-d15&only=1` | D15 天线单件 |
| `?view=shield&angle=rear&visor=100` | 盾背与观察窗滑盖 |
| `?decals=plain&gear=0` | 素组色与无外挂站姿 |
| `?effects=spread` | 分离两支剑刃 |
| `?mark=left-arm-f13-h` | 左肩正面的 H，旁边保留 B |
| `?mark=right-arm-f13-h&panel=recheck&pair=27` | 对比两肩背面。对比序号从 0 起算 |
| `?mark=shield-d22-ち&context=1` | 从盾背找观察窗下方的双头箭头 |
| `?mark=rifle-k20-f&macro=1&peel=1` | 放大看步枪揭下 F 后的塑料面 |
| `?engine=software` | 强制软件光栅化 |

`src/inventory.js` 登记实例。`src/geometry/` 按组建模，`src/rig.js` 从静止位合成刚体变换，`src/view.js` 定义共同相机。图形路径由 `src/gpu.js` 和 `src/raster.js` 实现。`src/flow.js`、`src/steps.js` 和 `src/evidence.js` 分别给出建模阶段、装配次序与查阅入口。

## 依据与边界

- [取材与建模记录](docs/modeling.md)逐项说明证据、量尺方法、修正与仍未知的结构。
- [贴纸与印花修订](docs/markings.md)记录引线解读与关键纠错。[本轮来源及检索](docs/marking-evidence.json)、[91 处标记和检验结果](docs/markings.json)供逐条复核。
- [验收与限制](docs/verification.md)列出自动测试、离屏渲染、模拟操作和碰撞采样的范围。
- [实搜词](docs/searches.json)、[原文和原图索引](docs/sources.json)、[逐件记录](docs/instances.json)、[相机参数](docs/viewpoints.json)、[接触抽样](docs/contact-sample.json)保留在源码里。
- 仅将 `dist/` 作为静态目录发布。第三方原照、原版 PDF、访问信息和测试资产不放入网站。开源依赖声明在 `dist/licenses.txt`。
- 说明书版权归万代所有，如有侵权请联系本站删除。
- 模型样例仅供参考，非精准 CAD 建模结果，不可直接用于 3D 打印。
