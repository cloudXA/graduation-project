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

先打开 [轴承装配体](assemblies/11-轴承装配体.SLDASM)，沿轴线剖切，查看定环背面与轴承套内台阶的定位关系。要查看两侧耐磨片的相对位置，打开 [PDC 推力轴承摩擦副](assemblies/PDC推力轴承摩擦副.SLDASM)。

保留 assemblies 和 components 两个同级目录。若 SolidWorks 提示缺少引用，在 assemblies 中查找子装配体，在 components 中查找零件。详见[装配文件清单与复核步骤](assemblies/README.md)。

**定环与轴承套试装通过几何干涉检查。** 将定环小外圆从 R57 调整为 R56.5，再将轴承套内孔台阶从距左端 31 mm 移到 27 mm，复查显示「无干涉」。27 mm 为试装值，原图标注仍为 31 mm。[查看尺寸计算与两轮复查记录](assemblies/README.md#试装复核)。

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
