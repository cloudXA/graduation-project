const ac='https://help.autodesk.com/cloudhelp/2025/CHS/AutoCAD-DidYouKnow/files/GUID-BAEB2254-FC45-48FD-96B1-A955FCA1C688.htm'
const plot='https://help.autodesk.com/cloudhelp/2025/CHS/AutoCAD-Core/files/GUID-FDC3456A-1253-4540-9380-7B479D43F375.htm'
const sw='https://help.solidworks.com/2025/chinese-simplified/SolidWorks/sldworks/t_creating_a_template.htm'
const layer='https://help.solidworks.com/2026/chinese-simplified/SolidWorks/slddxf/HIDD_IMPORT_LAYERPAGE1.htm'
const format='https://help.solidworks.com/2024/chinese-simplified/SolidWorks/sldworks/t_saving_sheet_formats.htm'
const size='https://help.solidworks.com/2022/Chinese-simplified/SolidWorks/slddxf/HIDD_IMPORT_SHEETPAGE1.htm'
const pathHelp='https://help.solidworks.com/2025/Chinese-simplified/SolidWorks/sldworks/HIDD_Options_External_Folders.htm'
const steps=[
['准备','解压文件，分清图纸和样板','这次只准备空白环境。实作图 05 留到第一天。',[
'点上方“下载模板包”，在资源管理器中右击 ZIP → 全部解压。新建“机械练习”文件夹，在里面再建“底图”“AC样板”“SW模板”“图纸格式”“练习件”。把解压文件放进底图。',
'AC 开头的 DXF 供 AutoCAD 使用，SW 开头的 DXF 用来在 SolidWorks 导入图框。Test-A4 只检查比例。在各自软件里另存，才能得到原生模板。',
'以下按 Windows 中文桌面版说明。只练 SolidWorks 可直接点“零件装配”。有企业模板时保留原件，另存副本练习。'],
'底图里有 5 个 DXF 和一份说明。所有练习文件放在个人文件夹。','资源管理器 → 查看 → 显示 → 文件扩展名。不要靠改后缀转换模板。',ac],
['准备','选纸幅，认清图框与纸边','示例内框四周各留 10 mm，标题栏 180 × 40 mm。',[
'图 05 单独复画可选 A4 竖版。要同时摆端视、半剖和标注，建议练习时用 A3 横版。打开对应的 AC 或 SW 文件即可。',
'纸张与零件是两件事。A3 是 420×297 mm，图 05 的外径仍画 94 mm。AutoCAD 本练习在模型空间按 1:1 绘制，SolidWorks 在工程图里控制视图比例。',
'空白图框只保留固定字样、图幅和单位。零件名、图号、比例、材料在新图中填写。边距、线宽和标题栏是练习配置，正式出图沿用所在单位要求。'],
'能区分 A4 内框 190×277、A3 内框 400×277 以及实际纸幅。','看见两个框时，AC 文件最外面灰线是辅助纸边，内侧粗线才打印。SW 文件特意去掉了辅助纸边。',size],
['AutoCAD','打开现成底图，核对单位','从文件打开 DXF，切回“模型”标签。',[
'点左上角 A → 打开 → 图形，文件类型下拉选 DXF。先打开 AC-A4.dxf。单击下方“模型”，按 Esc 两次。输入 Z 回车，再输入 E 回车，显示全部图形。',
'输入 UNITS 回车。长度类型选小数、精度 0.000，插入比例单位选毫米，角度选十进制度。确定。再输入 INSUNITS，确认当前值为 4，按 Esc。',
'输入 DIST，捕捉内框左下角及右下角，读距离 190。可按 F3 开启对象捕捉，在状态栏对象捕捉下拉菜单勾“端点”。'],
'标题栏在右下，图框宽 190，标题栏宽 180。','若打开了布局空白页，点模型。若尺寸差 25.4 倍，先检查文件和单位换算。仅改显示单位不会缩放已有几何。',ac],
['AutoCAD','配置图层、颜色和线宽','下载版已配置。左列是层名，右侧示意配色和线型。',[
'输入 LA 打开图层特性管理器。下载版逐行核对。若从零开始，用 NEW 选 acadiso.dwt，再点“新建图层”，输入层名，点色块选索引色，点线宽一列选数值。下方有完整图层表。',
'双击 01-OUTLINE 使其成为当前层。回到“开始 → 特性”，颜色、线型、线宽均改为 ByLayer（随层）。打开底部“线宽”观察粗细。',
'定位 10-GUIDE，点打印机图标使其显示禁止打印。09-FRAME 和 11-TITLE 保持可打印。检查时不要把辅助层设为当前层。'],
'轮廓 0.50，细线 0.25，图框 0.70 mm。中心线红，尺寸绿，剖面线黄。','线宽显示只影响屏幕预览。某条线颜色不随图层变化时，选中对象按 Ctrl+1，查是否手动指定颜色。',plot],
['AutoCAD','让中心线和虚线显示正确','下方测试线用来判断间隔是否可见。',[
'在 LA 中看 03-CENTER 和 04-HIDDEN。点击线型名称，从列表选 CENTER 和 HIDDEN。若是空白新图，点“加载”，从公制 acadiso.lin 中选择后确定。',
'命令行输入 LTSCALE 回车，输入 1 回车。再输入 CELTSCALE 回车，输入 1。输入 REGEN 刷新。下载版已包含简单线型，无须再次加载。',
'用 Ctrl+O 打开 Test-A4.dxf，点模型，Z 回车 E 回车。放大中间三条线。长短交替的是中心线，等长断开的是虚线。'],
'实线、中心线、虚线一眼能分辨。校验图单独打开，底图没有被改动。','若短线像实线，先选线 Ctrl+1 检查线型比例和所在层。试在校验图将全局比例改为 0.5，REGEN 后再比较。',ac],
['AutoCAD','设置中文文字，检查标题栏','字高为模型空间 1:1 练习值，单位 mm。',[
'切回 AC-A4。输入 STYLE 回车，选 MECH-CN。手动新建时点“新建”输入同名，字体选黑体 SimHei 或本机可用的中文字体。高度设 0，宽度因子 1，倾斜角 0。点应用、置为当前。',
'图框上的“图号、名称、材料”等是可编辑文字。填写新图时把当前层设到 08-TEXT，输入 TEXT，点单元格空白处，字高 3，旋转角 0，输入名称。此时只在校验页试写。',
'标题栏中文正常后切回空白底图，确认没有姓名、图号、零件或试写文字。'],
'中文可读，图号、名称和材料的值栏均留白。','若缺字或乱码，用 STYLE 替换成本机已安装并支持中文的字体。DXF 没有捆绑字体。若 TEXT 跳过字高，检查样式是否锁了高度。',ac],
['AutoCAD','建立 1:1 机械标注样式','DIMSTYLE 分页的输入值，使用非注释性标注。',[
'输入 DIMSTYLE → 选 MECH-1-1 → 修改。若从零开始，点新建，基于 ISO-25，取消“注释性”，点继续。',
'“线”页设置尺寸界线起点偏移 1、超出尺寸线 2。“符号和箭头”选实心闭合、大小 2.5。“文字”选 MECH-CN、高度 3.5、文字与尺寸线偏移 1、垂直放在上方。',
'“调整”选使用全局比例 1。“主单位”选小数、精度 0.000、比例因子 1，抑制后续零。“公差”先选无。确定 → 置为当前 → 关闭。'],
'标注 100 的线段显示 100，测量比例和样式比例都为 1。','数字差几十倍时先查 DIMLFAC 和标注文字替代。数字正确但字太小才检查 DIMSCALE 和打印比例。',ac],
['AutoCAD','单独给 Φ75 添加偏差','只在试验副本上操作，修改一个尺寸，保留全局样式。',[
'先用 Ctrl+Shift+S 将 AC-A4 另存到练习件，类型选 DWG，命名“偏差测试”。输入 C → 指定圆心 → D → 输入 75。切到 05-DIM，输入 DIMDIAMETER，点圆周，移开后点一下。',
'按 Esc，选中直径标注，Ctrl+1 打开特性。展开公差，显示方式选偏差或上下偏差，精度选 0.000，上值 0.046，下值 0。若看不到分组，确认选中的是尺寸对象。',
'检查上方 +0.046，下方为 0 或 0.000。再标一个普通长度，检查它没有继承孔公差。关闭副本，重新打开 AC-A4.dxf。'],
'能读出 75.000～75.046 mm，值随圆径更新。','如果直接双击改写尺寸文字，数值可能不再随图形更新。清除文字替代，使用对象特性中的公差。',ac],
['打印保存','用 100 mm 校验页检查打印','建议先用 PDF 验证，再打印纸样。',[
'打开 Test-A4.dxf 的模型选项卡。DIST 选白色水平线两端，或依次输入 55,178 和 155,178，确认是 100。Ctrl+P，展开详细设置。',
'打印机选择可用的 PDF 驱动，如 DWG To PDF.pc3。选 ISO 全幅 A4、纵向，打印范围选窗口，输入 0,0 与 210,297。取消布满图纸，选 1:1，毫米，居中打印。',
'选 monochrome.ctb（使用 CTB 的图形），启用打印样式和对象线宽，确认表中沿用对象线宽。点预览，核对内框、标题栏、虚线和 100。确定，输出测试 PDF。'],
'纸张 210×297，灰色辅助边不打印。纸质验证用“实际大小”，量实线长度应为 100 mm。','若驱动无全幅纸张，可按内框窗口打印并保持 1:1、居中，预览检查裁边。没有 CTB 时检查是否采用 STB，勿直接覆盖企业打印样式。',plot],
['打印保存','把空白图保存为 DWT','从底图另存样板，再通过 NEW 生成工作图。',[
'重新打开空白 AC-A4.dxf。按上一页配置打印，点“应用到布局”再退出打印窗口。确认没有试验圆、测试线和个人信息，当前层 01-OUTLINE。',
'输入 SAVEAS → 文件类型选“AutoCAD 图形样板 (*.dwt)” → 选择 AC样板 文件夹 → 输入 MECH-A4 → 保存。若出现样板选项，单位选公制，填写用途后确定。',
'关闭后输入 NEW，浏览选择 MECH-A4.dwt。新图 Ctrl+S 存到练习件，类型 DWG。对 AC-A3.dxf 重复，改用 A3 横向、窗口 0,0 到 420,297，另存 MECH-A3.dwt。'],
'得到两个 .dwt，从它们新建的 DWG 继承图层和标注样式。','Ctrl+N 若直接跳到默认图，用 NEW 手动选。需要设快捷样板时到 OPTIONS → 文件 → 样板设置 → QNEW 的默认样板文件名，选择个人模板。',ac],
['零件装配','分清四个 SolidWorks 文件','先建立两类模型模板，再用 SW 底图做工程图模板。',[
'文件 → 新建 → 高级。记下当前列表已有的零件、装配体和工程图模板。点取消，先建自己的存放位置。',
'工具 → 选项 → 系统选项 → 文件位置。“显示下列文件夹”选文档模板，点添加，选择之前的 SW模板 文件夹。保留原有路径。若没有工具菜单，点上方齿轮。',
'在同一下拉框找到图纸格式，添加个人的 图纸格式 文件夹。点确定。另存时仍要手动确认目录，因为切换文件类型可能自动跳回安装目录。'],
'SW模板 放 .prtdot、.asmdot、.drwdot。图纸格式 文件夹单独放 .slddrt。','系统选项控制当前电脑的查找位置；文件属性或文档属性控制当前文件。把模板复制到新电脑后要重新添加路径。',pathHelp],
['零件装配','设置零件的单位和绘图标准','以空白零件为起点，禁止把练习模型保存为全局模板。',[
'Ctrl+N → 高级 → 模板 → 双击“零件”。在右下角点击单位，选 MMGS。树里只应有默认基准、原点等项目，不应有草图、拉伸或导入实体。',
'点顶部齿轮 → 文档属性（有的界面称文件属性）→ 单位。确认毫米、克、秒。把长度的小数位设为 3，角度用度。选项若灰显，选自定义单位后逐项设成相同单位。',
'左侧选绘图标准，基础标准选 GB（如模板提供），点确定。单位和精度仅决定显示，建模时仍输入真实名义尺寸。'],
'状态栏为 MMGS 或对应自定义公制。重新打开文档属性，长度单位为 mm。','系统选项里找不到单位时，先确认已经打开文档，再切到右侧文档属性。不可用的标准不要强行替换企业设置。',sw],
['零件装配','设置模型属性，保存零件模板','先留空字段，在实际零件中再填写图号与名称。',[
'点“文件 → 属性 → 自定义”。在属性名称栏依次添加“图号”“名称”“材料”“版本”，类型选文本。值留空；若空值不能保留，可用“待填”，正式出图前逐项替换。这里的材料文本不会自动赋予实体物性。',
'点确定 → 文件 → 另存为。保存类型选零件模板 (*.prtdot)，再选 SW模板 目录，文件名输入 MECH-mm，点保存，关闭。',
'Ctrl+N → 高级 → 个人模板所在标签 → 选刚保存的零件模板。确认单位及属性。把新建文件另存为“练习件/校验.SLDPRT”，按图 05 的右视基准面方法画 Φ94 与 Φ75 同心圆，拉伸 37，作为后续校验件。'],
'模板自身是空白的，校验零件中有一个环。给校验件的自定义图号填 CHECK-05，名称填调整套内圈，Ctrl+S。','若还不会建环，可先跳到图 05 的第 3～8 步，做完再回本页。注意别在 .prtdot 原文件里拉伸。',sw],
['零件装配','装配体模板从空装配开始','关闭“插入零部件”提示，空白树中不放入校验件。',[
'Ctrl+N → 高级 → 双击装配体。左侧若自动出现开始装配体或插入零部件，点红叉或按 Esc，保留空装配。',
'齿轮 → 文档属性 → 单位 → MMGS。按零件模板同样设置公制和绘图标准。文件 → 属性 → 自定义，添加图号、名称、版本，留空或待填。',
'文件 → 另存为 → 装配体模板 (*.asmdot) → SW模板 → MECH-Assembly。关闭。Ctrl+N 通过新模板创建副本，插入零部件 → 浏览 → 校验.SLDPRT，单击绿勾将首件放至原点。把副本存为校验.SLDASM。'],
'重新用 .asmdot 新建时没有零部件。校验.SLDASM 里只有一个组件。','若每次新建都带着校验件，说明提前插入了它。重新用空白装配体另存，避免把部件路径带进模板。',sw],
['工程图','导入预制的 SolidWorks 图框','以 SW-A3.dxf 为例。图 05 用 A3 横幅便于练两视图。',[
'在 SolidWorks 主窗口按 Ctrl+O，文件类型选 DXF 或所有支持类型，打开底图目录里的 SW-A3.dxf。不要在零件的草图中插入。',
'输入向导首页选“创建新的 SOLIDWORKS 工程图”，再选“转换至 SOLIDWORKS 实体”，点下一步。选择“模型”选项卡，确认看到右下角标题栏。',
'在工程图图层映射中，把 09-FRAME、11-TITLE 指定给“图纸格式”。取消这两个图层在普通工程图图纸列的勾选。预览应只有一套图框。点下一步。'],
'两层的几何归到图纸格式，可在编辑图纸格式时修改。','若只看到输入新零件、二维草图或三维曲线，退回向导首页重新选工程图。若层选项灰显，检查是否误选嵌入原本 DXF。',layer],
['工程图','校正纸幅，检查标题栏位置','外框使用纸内边距 10 mm，比例保持 1:1。',[
'输入向导的文档设定中，数据单位选毫米，纸张 A3 横向（420×297），缩放 1:1。预览图框居中，必要时用定位控制调整，避免“适合纸张”改变大小。点完成。',
'右击图纸空白处 → 属性，核对纸幅、图纸比例 1:1 和投影法。本课选第一角法，右视图在主视图左侧。若出现两套边框，取消多余的默认图纸格式，保留导入图层。',
'右击空白处 → 编辑图纸格式。用评估 → 测量，选内框竖线或水平边，宽 400、高 277。A4 竖幅对应宽 190、高 277。右击 → 编辑图纸返回。'],
'标题栏靠右下方，边距均匀。正常编辑图纸时，框线不会像普通草图一样被误选。','若图框不可编辑，回到图层映射核对归属。若有中文缺字，在格式编辑状态下给文字指定可用中文字体。',size],
['工程图','设置工程图尺寸和注解','用图 05 的孔偏差测试三位小数显示。',[
'齿轮 → 文档属性 → 绘图标准，选 GB。单位选 MMGS，图纸属性复核投影法。进入尺寸页，线性主尺寸精度设 3 位，按需要去掉尾零。公差精度设 3 位。',
'在尺寸的字体或文字设置中取消使用默认字体（如需要），选择支持中文的字体，使用高度 3.5 mm。箭头页设置长度 2.5 mm。线条粗细页检查可见轮廓约 0.50、细线约 0.25，按版本可用档位选择。',
'注解中检查注释字体、中心线、中心符号线。默认尺寸公差保持无。在图 05 真实工程图里分别设置 Φ75 上偏差 +0.046、下偏差 0，外圆基准 A、垂直度及粗糙度按图添加。'],
'能分辨文字高度、显示小数位数、零件公差三个概念。模板未预填图 05 的任何尺寸。','界面按点数显示字体时优先选按单位指定高度；若缺少统一公差精度选项，在放置尺寸后单独设置。',sw],
['工程图','分别保存图纸格式与工程图模板','先存边框，再存带文档属性的空白工程图。',[
'右击空白处 → 编辑图纸格式，确认图框文字和标题栏项目。返回编辑图纸。点“文件 → 保存图纸格式”，在 图纸格式 文件夹保存 MECH-A3.slddrt。',
'确认当前工程图没有零件视图、测试尺寸或校验件引用。点“文件 → 另存为”，类型选工程图模板 (*.drwdot)，在 SW模板 保存 MECH-A3.drwdot。关闭。',
'重复第 15～18 步，改开 SW-A4.dxf，选 A4 竖向、210×297，分别保存 MECH-A4.slddrt 与 MECH-A4.drwdot。'],
'两个图幅各有一个 .slddrt 和一个 .drwdot。Ctrl+N → 高级可选两套工程图模板。','若模板已保存但新建时仍提示选择格式，浏览对应 .slddrt；换电脑时把两类文件都复制过去并添加路径。',format],
['验收','让图号和名称跟随零件更新','选做。先在工程图副本上验证，再另存带关联的格式。',[
'Ctrl+N → 高级 → MECH-A3 工程图模板。视图布局 → 模型视图 → 浏览，选校验.SLDPRT，选右视图，放到标题栏上方，按 Esc。右击图纸空白处 → 属性，指定从该模型视图读取自定义属性。',
'右击 → 编辑图纸格式。注解 → 注释，在图号空格放注释，点“链接到属性” → 此处找到模型 → 图纸属性中指定的工程图视图 → 属性名称“图号”。名称格重复，选“名称”。退出格式编辑。',
'在校验件中把图号改为 CHECK-06，保存并回图重建，确认图号变化再恢复。把验证后的格式另存为 MECH-A3-Link.slddrt。在新空白工程图属性中浏览此格式，保存新的 MECH-A3-Link.drwdot，勿把校验视图存进模板。'],
'能在模型属性中改图号，让标题栏自动更新。未放模型视图时关联值可能为空。','若显示的是工程图自己的属性，重新选择来源而非“当前文件”。若列表没有图号，先在模型自定义页填值并保存。','https://help.solidworks.com/2025/chinese-simplified/SolidWorks/sldworks/HIDD_SELECT_PROPERTY.htm'],
['验收','最后一次，从模板新建检查','保存工作文件，保留空白母版。',[
'AutoCAD 用 NEW 分别选两套 DWT。确认中文、虚线、标题栏和 1:1 校验通过。若只练 SolidWorks，AutoCAD 项目可留到复画前。',
'SolidWorks 用 Ctrl+N → 高级分别选零件、装配体、工程图模板。确认空白件单位为毫米，装配无旧组件，工程图无旧视图。插入校验件后检查 Φ94 和长度 37，输出 PDF 看边框。',
'把个人样板与图纸格式备份。后续存工作文件选 DWG、SLDPRT、SLDASM 或 SLDDRW。点击下方进入图 05，从自己的模板重新做第一件。'],
'应有 2 个 DWT、1 个 PRTDOT、1 个 ASMDOT、2 个 DRWDOT 和 2 个 SLDDRT，关联版可选。','模板只决定以后新建文件的初始设置。旧图不会自动改好，测试时每次重新新建。',sw]
]

const $=s=>document.querySelector(s),storage='support-00-v1'
let done=steps.map(()=>false),idx=0
const warn=()=>$('#hint').textContent='此浏览器无法保存进度，请记下当前步骤号。'
try{const saved=JSON.parse(localStorage.getItem(storage));if(Array.isArray(saved))done=done.map((_,i)=>saved[i]===true)}catch{warn()}
const go=i=>{location.hash='step'+(i+1)}
const first=()=>Math.max(0,done.indexOf(false))
const groups=[...new Set(steps.map(s=>s[0]))]
for(const g of groups){
 const b=document.createElement('button')
 b.textContent=g;b.onclick=()=>go(steps.findIndex(s=>s[0]===g));$('nav').append(b)
}
steps.forEach((s,i)=>$('select').add(new Option('',i)))
$('select').onchange=e=>go(+e.target.value)
function draw(){
 const n=Number(location.hash.replace(/^#step/,''))
 idx=Number.isInteger(n)&&n>0&&n<=steps.length?n-1:first()
 if(!location.hash)history.replaceState(null,"","#step"+(idx+1))
 const [stage,title,caption,actions,ok,fix,ref]=steps[idx]
 document.title='第零天 · '+(idx+1)+' '+title
 $('#art').innerHTML=templateDiagram(idx);$('#jump').hidden=$('#lookup').hidden=idx!==7
 $('figcaption').textContent=caption
 $('h2').textContent=title
 $('#stamp').textContent=stage+'　'+(idx+1)+' / '+steps.length
 $('#total').textContent='已核对 '+done.filter(Boolean).length+' / '+steps.length
 $('ol').replaceChildren(...actions.map(a=>{const li=document.createElement('li');li.textContent=a;return li}))
 $('#ok').textContent=ok;$('#fix').textContent=fix
 $('#ref').hidden=!ref;$('#ref').href=ref||'#'
 for(const b of $('nav').children)b.toggleAttribute('aria-current',stage===b.textContent)
 for(const o of $('select').options)o.text=(done[o.index]?'✓ ':'')+(o.index+1)+'　'+steps[o.index][1]
 $('select').value=idx
 $('#pass').textContent=done[idx]?'✓ 已核对 · 撤销':'标记已核对'
 $('#prev').disabled=idx===0
 $('#next').textContent=idx===steps.length-1?'进入第一天':'下一步 →'
 $('#resume').disabled=done.every(Boolean)
}
$('#zoom').onclick=()=>{$('#large').append($('#art svg'));$('dialog').showModal()}
$('dialog').onclose=()=>{$('#art').replaceChildren($('#large svg'))}
$('#pass').onclick=()=>{done[idx]=!done[idx];try{localStorage.setItem(storage,JSON.stringify(done))}catch{warn()}draw()}
$('#resume').onclick=()=>go(first())
$('#prev').onclick=()=>go(idx-1)
$('#next').onclick=()=>{if(idx===steps.length-1)location.href='week.html#day1';else go(idx+1)}
$('#jump').onclick=e=>{e.preventDefault();$('#lookup').scrollIntoView()}
window.onhashchange=()=>{draw();window.scrollTo(0,0)}
draw()
