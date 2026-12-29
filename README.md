# KITLAB · RX-78-2 高达 Ver.2.0

依据[万代说明书 557](https://manual.bandai-hobby.net/menus/detail/557)制作的中文三维分件与装配演示。原型是 2008 年发售的 MG 1/100 RX-78-2 ガンダム Ver.2.0。模型将 367 件分为 19 组，支持逐件拆装、查看内架、切换装备和按手册定位贴纸。

| 整机 | 头部拆解 | 核心战机 |
| --- | --- | --- |
| ![步枪与盾牌](docs/finished/complete-16_6.png) | ![头部分件](docs/finished/head-42_15.png) | ![核心战机](docs/finished/core-29_22.png) |

**开始使用**　下载并解压整个仓库，直接打开 [dist/index.html](dist/index.html)。保留相邻的资源目录。模型、字体和对照图可离线使用，查阅外部资料和原版手册需联网。部署到静态主机时只发布 `dist/` 下的文件。

## 第三轮修订

- **几何与机构**　重做眼框、面罩通孔和颊部五格开口，调整颈部双球、肩部连杆和手腕。小腿按 J10 定位销校正，脚踝的前后双缸跟随脚掌。复核舱盖、瞄具、盾背滑窗和超级凝固汽油弹的装拆。
- **表面与灯光**　分别控制外甲、内架、透明件、箔面、油墨和透明底膜的光泽。网页保留 33 组同机位版本对照，另有 8 组固定机位左右转灯。取材、尺寸、修正及判断依据见[精修记录](docs/precision.md)。
- **贴纸与印花**　按三张随盒原纸重绘 46 款图案，逐枚登记 100 张贴纸及转印。手册方案在 58 件上用到 91 处。第 92 处是单独可选的盾面作例，默认关闭。可看[左右方向、字形与裁边](docs/markings.md)和[逐项核对结果](docs/markings.json)。

| 观察位置 | 上一版 | 本轮 |
| --- | --- | --- |
| 眼贴、侧颊与胸口 | ![修订前的头肩](docs/surface-first/bust.png) | ![修订后的头肩](docs/surface-final/bust.png) |
| 右足 F2 的警示箭头 | ![修订前的右踝](docs/revision2/markings/print-65.png) | ![修订后的右踝](docs/markings/print-65.png) |

## 在工作台上查看

1. **建模流程**的九个阶段从确认版本、分件和比例草模开始，经过关节、装甲、修形、收纳及材质，到整机展示。第六和第八阶段可以拖动分界线比较细节。
2. **装配步骤**按原册从第 1 步排到第 19 步。点纸本页码跳到 PDF 对应跨页。打开零件表查看装入的实例。
3. **三维拆解**可搜 `D15`、`I11`、`HM-1-1` 或中文名称。点组名对准该组，点左侧图标展开目录。点眼睛切换可见性，点选零件可单独查看、拆下或装回。右侧可以换装、调整关节和转灯。
4. **贴纸核对**可搜 `H`、`F13`、`し`、`102`、`BEAM RIFLE` 或 `#65`。选「定位」看零件，选「特写」看字形。可揭下、贴回和查看同机位修订对照。图案页可看平面图案、裁边和整张纸。92 处特写和 52 组装配视图都可独立分享。
5. **外观**可先设为素组，再逐层加上眼贴、标记贴和干转印。默认步枪与左臂盾的整机有 318 件和 86 处贴标。其余五处在选装武器上。

左键拖动旋转，右键或 Shift 加拖动平移，滚轮以指针为中心缩放，双击对准零件。触屏单指旋转、双指缩放和平移。按 `/` 搜索，`F` 居中，`R` 复位，`Esc` 退出当前操作，`[` 和 `]` 切换贴纸。

## 常用视角

将查询参数接在站点根路径或 HTML 文件名后。`shot` 和 `pair` 从 0 开始编号，核对册的 `#01` 至 `#92` 从 1 开始。

| 查询 | 内容 |
| --- | --- |
| `?flow=1` | 建模流程起点 |
| `?step=1&motion=50` | 核心战机收纳到一半 |
| `?view=head&explode=100&angle=42,15` | 头部拆解 |
| `?part=head-d15&only=1` | D15 天线单件 |
| `?panel=compare&zone=surface&shot=0&split=49` | 两版头肩表面 |
| `?panel=compare&zone=shin&shot=5&split=46` | 膝踝内架 |
| `?panel=compare&zone=light&shot=1&split=48` | 同一模型在两侧光源下的表现 |
| `?panel=prints&print=H&layout=sheet&tint=paper` | 随盒干转印整张纸 |
| `?mark=right-foot-f2-あ&panel=recheck&pair=116&split=45` | 第 65 处，机体右踝的字向和箭头 |
| `?mark=shield-d22-ち&context=1` | 盾背观察窗下方的双头箭头 |
| `?mark=rifle-k20-f&macro=1&peel=1` | 揭下步枪 F，检查底面 |
| `?mark=shield-a17-a` | 第 92 处，可选盾面作例 |
| `?engine=software` | 软件光栅化 |

## 构建与复查

使用 Node.js 22.12 或更高版本，依赖已锁定。操作前进入仓库根目录。

```sh
npm ci
npm run build
npm run check:hosted
npm run check
```

`npm run build` 检查清单和网格并构建静态目录。`npm run offline` 生成内嵌资源的单文件 `artifacts/viewer.html`。`npm run check` 包括严格检查、贴标核对、交互测试、单文件生成和模拟操作。`check:hosted` 与 `check` 的手势测试使用模拟 DOM 和实际软件光栅化。运行范围与结果见[验收记录](docs/verification.md)。

| 用途 | 命令 |
| --- | --- |
| 机构、装备、受光、字形与缓存 | `npm run check:parts`，也可只跑指定项，例如 `npm run check:parts -- neck feet stock` |
| 印刷、贴合与揭贴 | `npm run audit:ink`、`npm run audit:cuts`、`npm run audit:marks` |
| 三张矢量版样和逐处核对图 | `npm run proofs`、`npm run plates` |
| 装配接近和拆解抽样 | `npm run audit:contacts`、`npm run audit:plates` |
| 离屏着色器与软件渲染比较 | `npm run check:gl`，需 Linux、EGL、OpenGL ES 3 和相应驱动 |
| 导出整机、全件 GLB 和预览，再验证、重开并与源模型比较 | `npm run check:export`，输出到 `artifacts/export/` |
| 单独渲染头部 | `npm run render -- head 33:6 '{"explode":75}' 720 640 artifacts/closeup` |

### 重制同机位对照图

常规构建直接读取保存的图片。只有在改变几何、贴纸或光照后才需重绘。`npm run calibrate` 使用已保存的相机和当前模型，`npm run review:marks` 重画本轮印花。若需同时生成两版，以下命令在类 Unix 环境中使用[上一版](https://github.com/gouf370/cyber-model-rx78/tree/2451ae1e791443e23d32f0ac92dee5940cd0d361)源码。先在该目录安装它自己的依赖。

```sh
export BASE=../rx78-v2
npm run calibrate
node scripts/shin-views.js "$BASE"
npm run calibrate:surfaces
node scripts/marking-review.js docs/revision2/markings 2
unset BASE
npm run review:marks
npm run build
```

[建模步骤与尺寸基准](docs/modeling.md)和[本轮资料索引](docs/precision-evidence.json)可追溯取材。`src/inventory.js` 记录实例，`src/geometry/` 定义塑件和矢量印花，`src/rig.js` 负责装配和刚体变换。`src/view.js` 定义相机，`src/gpu.js` 与 `src/raster.js` 负责两种渲染路径。开源依赖声明见 [licenses.txt](dist/licenses.txt)。

## 使用边界

模型的 180 mm 头顶高基于设定换算。隐蔽结构、色泽、贴纸裁边和极小字仍含估算。无法辨读的微字按分组轮廓表示，详见[印花记录](docs/markings.md)。说明书与照片以外链供查阅。

说明书版权归万代所有，如有侵权请联系本站删除。

模型样例仅供参考，非精准 CAD 建模结果，不可直接用于 3D 打印。
