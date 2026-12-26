# Φ172 涡轮钻具 PDC 轴承支承节设计

[查看总装图](docs/drawings/16-assembly.jpg) · [浏览 16 张原图](docs/drawing-map.md) · [下载 AutoCAD 源图](https://raw.githubusercontent.com/cloudXA/graduation-project/master/调整套1.dwg) · [查看 SolidWorks 工程图](drawings/)

本项目源于 2019 年本科毕业设计，围绕涡轮钻具支承节，研究主轴、壳体、径向轴承及 PDC 轴承组件之间的支承与定位关系。原设计使用 AutoCAD 绘制零件图、部装图和总装图。现阶段按原图在 SolidWorks 中重建零件，生成关联工程图，并结合装配关系复核尺寸与公差。

![支承节单级简化模型剖视预览](cad/assembly-preview.png)

*上图为单级简化 STEP 模型的剖视图，用于了解内部结构。完整的 SolidWorks 装配体仍在计划中。*

## 仓库导航

| 文件或目录 | 内容 | 查看方式 |
| --- | --- | --- |
| [调整套1.dwg](./调整套1.dwg) | 原始二维 CAD 图纸，包含支承节总装、轴承装配及零件图 | 用 AutoCAD 打开，缩放至全部图形范围 |
| [components/](components/) | SolidWorks 原生三维零件（.SLDPRT） | 查看特征树、草图尺寸和零件结构 |
| [drawings/](drawings/) | 与三维零件关联的 SolidWorks 工程图（.SLDDRW） | 查看剖视、尺寸、公差和技术要求 |
| [docs/drawings/](docs/drawings/) | 16 张原图的 JPG 预览 | 可在浏览器直接查看 |
| [cad/](cad/) | [简化总装 STEP](cad/support-section-study.step) 和 [13 个分件 STEP](cad/parts/) | 用于结构对照，部分零件以包络体表示 |
| [docs/](docs/) | 图纸索引、标注说明及建模资料 | [图纸与配合关系](docs/drawing-map.md) · [标注索引](docs/annotation-index.md) · [建模步骤](https://cloudxa.github.io/graduation-project/sheets/index.html) |

## 已上传的 SolidWorks 文件

| 图号 | 零件 | 三维模型 | 关联工程图 |
| --- | --- | --- | --- |
| 03 | 支承节主轴 | [SLDPRT](components/03-支承节主轴.SLDPRT) | [SLDDRW](drawings/03-支承节主轴.SLDDRW) |
| 05 | 调整套内圈 | [SLDPRT](components/调整套内圈.SLDPRT) | [SLDDRW](drawings/调整套内圈.SLDDRW) |
| 08 | 调整套外圈 | [SLDPRT](components/调整套外圈.SLDPRT) | [SLDDRW](drawings/调整套外圈.SLDDRW) |

建议[下载完整仓库](https://github.com/cloudXA/graduation-project/archive/refs/heads/master.zip)并解压，保留 components 和 drawings 的相对位置。使用 SolidWorks 2026 打开工程图时，若提示找不到引用文件，请在 components 中选择同名零件。

## 轴承试装

先打开 [轴承装配体](assemblies/11-轴承装配体.SLDASM)，沿轴线剖切，查看碟簧在轴承套内台肩与定环背面之间的位置。要查看两侧耐磨片的相对位置，打开 [PDC 推力轴承摩擦副](assemblies/PDC推力轴承摩擦副.SLDASM)。

保留 assemblies 和 components 两个同级目录。若 SolidWorks 提示缺少引用，在 assemblies 中查找子装配体，在 components 中查找零件。详见[装配文件清单与复核步骤](assemblies/README.md)。

**安装径向螺钉前的静态试装结果为无干涉。** 初次试装漏装了碟簧，定环背面直接贴住轴承套台肩，导致定环轴向位置偏移。对照原装配图后，按以下步骤修正模型。

1. 将[轴承套](components/10-轴承套.SLDPRT)台阶孔按原图几何实测值从 Φ113 调整为 Φ114 mm，台肩根部保留 R0.5 mm 内圆角。原图标注与实测值有差异，配合公差待复核。
2. 在台肩与定环之间加入[碟形弹簧](components/12-碟形弹簧.SLDPRT)，按安装高度 6 mm 重新定位定环。此时仅剩碟簧外缘与台肩圆角处的干涉，体积为 11.67 mm³。
3. 将碟簧外径从 Φ114 试调至 Φ112.8 mm，单边径向间隙为 0.6 mm。此时复查未发现干涉。

**径向螺钉试装**　按五孔方案试装，孔中心距轴承套左端面 26 mm，沿圆周每隔 72° 布置一处 M6 螺纹孔和 Φ11 mm、深 6.5 mm 的平底沉孔。用孔阵列驱动 5 颗 ISO 4762 M6×12 螺钉。原图孔位标注为 20 mm，孔数和位置仍待核实。详见[装配复核记录](assemblies/README.md)。

6 mm 为模型安装高度，压缩量和预紧力尚未确定。后续需校核加工公差、受压后的径向间隙及径向螺钉与定环槽的位置。

## 后续设计与交付计划

| 阶段 | 计划内容 | 交付物 |
| --- | --- | --- |
| 零件与工程图 | 按原图索引补齐其余零件，统一区分自制件、标准件和外购件 | 原生模型、关联工程图、PDF 图册 |
| 标准件与外购件选型 | 根据装配明细确认适用件，核对载荷、转速、安装尺寸及使用环境，记录选型依据 | 选型表、标准号或供应商型号、参考资料 |
| 部装与总装 | 建立轴承子装配和支承节总装，检查定位、自由度、干涉及拆装空间 | SLDASM 装配体、剖视图、干涉检查记录 |
| 装配说明与 BOM | 按装配顺序生成爆炸图，逐项核对气泡序号、图号、名称、规格、材料、数量和单重 | 爆炸图、装配图、分层物料清单 |
| 设计复核 | 梳理载荷传递路径，核算关键配合间隙与轴向尺寸链，确认材料、热处理及检验基准 | 计算记录、检验要求、图纸修订记录 |

建议后续按用途新增目录。装配文件放入 `assemblies/`，物料清单放入 `bom/`，选型资料放入 `selection/`，计算与复核记录放入 `review/`，工程图导出件放入 `PDF/`。

## 当前复核事项

- **尺寸与定位**　核对主轴左端倒角前后的尺寸起点及轴肩定位，解释原图 874 mm 与模型 964 mm 的差异。
- **检测基准**　结合径向支承位置和实际旋转轴线，复核圆跳动基准及检测方法。
- **材料与质量**　主轴模型暂用 40Cr。材料牌号、调质要求及标题栏质量单位待核实，确认后再汇入 BOM。

当前文件用于毕业设计复原与技术交流。原计算说明书尚缺，强度、寿命及实物装配结果未经验证，图纸尚未作为生产版本发布。
