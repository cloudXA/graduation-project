# Φ172 涡轮钻具 PDC 轴承支承节设计

[第零天 · 20 步配置 AutoCAD 和 SolidWorks 模板](https://cloudxa.github.io/graduation-project/00.html)　·　[下载 DXF 练习底图包](https://cloudxa.github.io/graduation-project/templates.zip)　·　[练习查 Φ75 H8](https://cloudxa.github.io/graduation-project/00.html#step8)

**[打开 13 件建模步骤图](https://cloudxa.github.io/graduation-project/sheets/index.html#05)**　每张 18 格，可逐格放大，也可在 [PNG 目录](docs/sheets) 下载原图。离线打开 `docs/sheets/index.html`。

**[开始七天实战：从第 1 天跟练](https://cloudxa.github.io/graduation-project/week.html#day1)**　·　[下载完整离线练习包](https://cloudxa.github.io/graduation-project/practice.zip)

每天有图纸、操作步骤、知识点、核对题和验收清单。记录保存在当前浏览器，可导出再恢复。离线使用请完整解压，打开 `docs/week.html`。

**[打开二维图与三维模型对照练习](https://cloudxa.github.io/graduation-project/#sw)**　·　[总装原图](docs/drawings/16-assembly.jpg)　·　[原始 DWG](./调整套1.dwg)　·　[离线图册](docs/annotation-offline.zip)

2019 年本科毕业设计。我的工作包括材料选型、公差配合设计，以及用 AutoCAD 绘制总装图、轴承装配图和零件图。这里把旧图整理成一套机械设计与样机装调练习，从一个套筒开始，逐步练到出图、配合计算和装配问题复核。

想快速了解项目，可以直接看 [16 张图纸索引与配合计算](docs/drawing-map.md) 和 [三维剖视预览](cad/README.md)。三维件是根据旧图另建的教学模型，采用单级轴承和简化螺纹。原计算说明书暂缺，仿真、寿命和实物试装结果尚待核实。

## 今天先做一件能现场改尺寸的零件

**[图 05 零基础跟练 · 18 步配图](https://cloudxa.github.io/graduation-project/05.html)**　从右视基准面、圆心重合到半剖出图、尺寸联动。离线打开 `docs/05.html`。

给自己 90 分钟。打开上方建模练习，默认就是**图 05 调整套内圈**。在旁边打开 SolidWorks，新建毫米制零件。第一轮只看这一张图，做完再查主轴。

| 时间 | 动手做 | 怎样知道做对了 |
|---|---|---|
| 0～10 分钟 | 找水平中心线。沿 Φ75、Φ94 和 37 的尺寸界线找到对应表面。 | 能指出内孔、外圆、左右端面，解释为什么从左端看见两个同心圆。 |
| 10～30 分钟 | 选右视基准面，从原点画两个圆，标直径 75 和 94，选圆环拉伸 37。按引线做 1×45° 倒角。 | 草图完全定义，中心是通孔。直段壁厚为 (94−75)÷2＝9.5 mm。 |
| 30～50 分钟 | 从零件生成工程图，放轴向半剖视图。标孔径上偏差 +0.046、下偏差 0，外圆标基准 A，左端面标垂直度 0.14 A。 | 能解释哪个要求管孔的大小，哪个管端面相对轴线的方向。局部粗糙度按原图逐条核对。 |
| 50～65 分钟 | 把长度从 37 改为 40，重建并打开关联工程图。检查后恢复为 37。 | 长度随模型变化，孔径、外径和倒角仍正确。若图上还显示 37，查尺寸是否被文字覆盖。 |
| 65～90 分钟 | 打开[图 03 主轴](docs/drawings/03-main-shaft.jpg)，找到 M72×4 右侧的 Φ75 轴颈。手算最紧、最松组合，导出一页 PDF。 | 能在一分钟内指图解释计算。关掉教程后，能从空白草图复做套筒。 |

**保存三份文件**　把可修改的 `05-调整套内圈.SLDPRT`、关联工程图 `.SLDDRW` 和一页 PDF 放在同一目录。关闭后重新打开一次，确认工程图能找到模型。只有 AutoCAD 时，先完成 [45 分钟二维复画](docs/autocad.md#redraw)，同样留下 PDF 和尺寸复核记录。

> **校图练习**　图 05 显示外径 Φ94、长度 37，现存 DWG 的轮廓量测记录为 83 和 41.0375 mm。上述建模采用显示标注。练习图注明“按图示尺寸复建，外径与长度待核”。保留两组记录，查图纸版本、尺寸替代和配套件，再决定最终采用值。[查看量测坐标和复核方法](docs/autocad.md#redraw)

<details>
<summary><strong>算完再展开：为什么最紧时刚好是零？</strong></summary>

图 05 孔为 75.000～75.046 mm。图 03 轴颈为 74.970～75.000 mm。按总装位置和轮廓判断两者配对，件号还需在原 DWG 核实。主轴左端横着的 75 表示螺纹有效长度，竖着的 Φ75 才是直径。

| 组合 | 孔径减轴径 | 理论直径间隙 |
|---|---|---|
| 最小孔配最大轴 | 75.000 − 75.000 | 0 mm |
| 最大孔配最小轴 | 75.046 − 74.970 | 0.076 mm |

这组尺寸等效于 Φ75 H8/h7。最小间隙为零，属于间隙配合。如果现场装入困难，还得查具体尺寸、毛刺、形状和对中。把图 11 的孔换进来再算一次，看看同样的公差宽度为什么会给出不同的间隙。[查表和单位换算](docs/annotation-index.md)

</details>

## 七个单元完成一次 SolidWorks 虚拟装配

每个单元可分几次练。先从空白文档建模，再用 STEP 对照。网页保留旧记录，并增加逐件验收与 Markdown 导出。三维练习只覆盖单级简化模型，图 06、07 使用整件包络，图 13 用作剖面。

| 跟练 | 当天自建件 | 复验与交付 |
|---|---|---|
| [第 1 天](https://cloudxa.github.io/graduation-project/week.html#day1) | 05 | 关联图、AutoCAD 复画与 37→40→37 变更 |
| [第 2 天](https://cloudxa.github.io/graduation-project/week.html#day2) | 03、06 | 全长主轴、局部装配与 Φ75 手算 |
| [第 3 天](https://cloudxa.github.io/graduation-project/week.html#day3) | 08、09、07 | 全长壳体、极限配置和间隙表 |
| [第 4 天](https://cloudxa.github.io/graduation-project/week.html#day4) | 01、02、10 | 两端接口与 0.5 mm 干涉对照 |
| [第 5 天](https://cloudxa.github.io/graduation-project/week.html#day5) | 14、15、04 | 座孔与齿槽阵列，14 关联工程图 |
| [第 6 天](https://cloudxa.github.io/graduation-project/week.html#day6) | 12 | 11 子装配、孔肩剖面、三项明细表 |
| [第 7 天](https://cloudxa.github.io/graduation-project/week.html#day7) | 16 总装 | 13 件虚拟总装、干涉报告、爆炸图、BOM、打包与独立复做 |

[建模速查](docs/solidworks-workshop.md) · [13 个参考件](cad/parts) · [STEP 教学总装](cad/support-section-study.step)

## 练一次装配排查：下接头会先碰到孔肩吗？

把[下接头图](docs/drawings/02-lower-connector.jpg)和[壳体图](docs/drawings/09-housing.jpg)并排打开，先找同一对接触端面。

1. **读尺寸。** 下接头从肩到端面标 120.5 mm。壳体端部有 35 mm 和 85 mm 有效螺纹长度。先想一想，最后一段有效牙结束后，孔肩实际在哪里？
2. **复现问题。** 教学模型将两段长度之和 120 mm 当成到孔肩的深度，用光滑圆柱代替螺纹。肩面贴合后，前端多进入 0.5 mm。隔离这两个零件，在纵剖面上量出交叠长度。[模型尺寸与求交记录](cad/README.md)
3. **决定下一步。** 有效牙长无法单独确定孔肩位置。回原 DWG 核对孔阶、倒角、退刀和不完整牙，补齐轮廓，再按相同基准重新装配、测量。记录哪一个假设改变了结论。

有实物练习条件时，从普通轴套开始。先确认图号和版本，再按公差选择量具，沿两个截面、每个截面两个方向记录读数。手头只有模型就标明“CAD 测量”。[复制复核记录卡](docs/check-sheet.md)

## 把练习用在投递和面试里

**搜岗位**　从“机械设计助理”“工装夹具设计”“非标自动化机械助理”“样机装调技术员”开始。看职责里有没有零件出图、样件跟进和装配问题处理。优先找能跟同一个部件从画图走到复验的机会。

**三页作品怎么排**　第一页放自己重画的调整套和半剖工程图，第二页放轴套装配与两行间隙计算，第三页放一次干涉复核或图纸差异记录。每页注明本人复建内容、引用的参考件和待验证事项。若只有一天，先拿第一页和间隙计算去谈。

**现场怎么讲**

> 我本科做过涡轮钻具支承节的材料选型、公差配合设计和 AutoCAD 出图。这里有一张调整套图，我可以先指出它和主轴配合的两个面，再算出理论间隙。接着可以看一个接头装配案例，说明为什么还要回到原图核对螺纹和端部轮廓。

**向主管问一件具体的事**　“最近一次样机装配发现图纸问题时，新人参与了哪几步？有机会跟着测量、改图，再复装验证吗？”听完具体案例，再判断自己能否同时练到设计和装调。

## 遇到问题再查

| 现在的问题 | 资料入口 |
|---|---|
| 符号看不懂，想知道引线指向哪里 | [交互识图](https://cloudxa.github.io/graduation-project/) · [130 组标注与手册查表](docs/annotation-index.md) |
| 从哪张图找到配对件，怎样算强度和配合 | [原图索引](docs/drawing-map.md) · [逐图公式与计算](docs/drawing-workbook.md) |
| 二维上机怎么画，怎样核对旧图 | [AutoCAD 命令、复画与出图](docs/autocad.md) |
| 三维从哪一步开始，怎么排查过定义和干涉 | [SolidWorks 实操](docs/solidworks-workshop.md) · [模型简化说明](cad/README.md) |
| 面试追问载荷、材料、ANSYS 或现场故障 | [任务书、计算示例和面试题库](docs/interview.md) |
