// Left column shows the command path. Right column shows the expected result.
function templateDiagram(k){
 const [menu,sel,example,note]=[
 ['机械练习|底图|AC样板|SW模板|图纸格式|练习件',0,'AC-A3 / A4.dxf|SW-A3 / A4.dxf|Test-A4.dxf','先解压，再打开文件'],
 ['纸幅|A4 竖向|A3 横向',0,'paper','A4  210 × 297       A3  420 × 297'],
 ['打开 DXF|模型|UNITS|INSUNITS',1,'小数   0.000|毫米   4|A4 框宽   190 mm','DIST 点内框两端，核实真实长度'],
 ['LA  图层|01-OUTLINE|03-CENTER|05-DIM|06-HATCH|09-FRAME',1,'lines','颜色、线型、线宽均随层 ByLayer'],
 ['线型管理器|CENTER|HIDDEN|LTSCALE   1|CELTSCALE   1|REGEN',4,'dash','放大看点画线与短虚线'],
 ['STYLE|MECH-CN|黑体|高度   0|置为当前',0,'图号    ______|名称    ______|材料    ______','标题栏试写字高 3 mm，母版保留空格'],
 ['DIMSTYLE|MECH-1-1|符号和箭头|文字|主单位|公差',2,'箭头    2.5|文字    3.5|比例    1|公差    无','在新图中单独设置有公差的尺寸'],
 ['Ctrl + 1|公差|偏差|精度   0.000|上值   0.046|下值   0',1,'bore','Φ75 H8    75.000 ～ 75.046 mm'],
 ['Ctrl + P|PDF   A4 竖向|窗口|比例   1:1|预览',2,'test','打印时选择实际大小，再量 100 mm'],
 ['SAVEAS|DWG 工作图|DWT 图形样板|DXF 交换文件',1,'MECH-A4.dwt|↓   NEW|新图.dwg','A3 横向另存一份，重复新建测试'],
 ['文件位置|文档模板|图纸格式',0,'零件      .prtdot|装配体   .asmdot|工程图   .drwdot|图框      .slddrt','前三种决定文档，最后一种保存图框'],
 ['新建零件|工具 → 选项|文档属性|单位|绘图标准',2,'MMGS|mm    g    s|精度    0.000|标准    GB','特征树只保留初始项目'],
 ['文件 → 属性|自定义|图号|名称|另存为',0,'MECH-mm.prtdot|↓  新建并建模|校验.SLDPRT|图号   CHECK-05','空白模板与校验零件分开保存'],
 ['新建装配体|取消插入|文档属性|另存为|新建副本',2,'MECH-Assembly|.asmdot|↓  副本插入首件|校验.SLDASM','只给校验副本添加零部件'],
 ['打开 SW-A3.dxf|新工程图|转换为实体|图纸格式',2,'09-FRAME|11-TITLE|↓|图框和标题栏','将图框放到图纸格式中'],
 ['图纸属性|A3 横向|毫米   1:1|第一角法',2,'frame','图框宽 400 mm，标题栏在右下'],
 ['文档属性|绘图标准 GB|单位 MMGS|尺寸|公差精度',3,'bore','尺寸和偏差都检查小数位数'],
 ['文件|保存图纸格式|另存为',0,'①  MECH-A3.slddrt|图框和固定字样|②  MECH-A3.drwdot|空白图纸和设置','换用 SW-A4.dxf 重复导入和保存'],
 ['注释|链接到属性|模型视图|图号|名称',0,'校验.SLDPRT|CHECK-05 → 06|↓  重建|标题栏 CHECK-06','核对后恢复 CHECK-05'],
 ['从模板新建|AutoCAD|零件|装配体|工程图',3,'2 × DWT|PRTDOT + ASMDOT|2 × DRWDOT|2 × SLDDRT','检查母版无练习件，再进入第一天']
 ][k]
 const sheet=(x,y,w,h)=>line('M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z',pale)+line('M'+(x+7)+' '+(y+7)+'h'+(w-14)+'v'+(h-14)+'h-'+(w-14)+'Z',mint)+line('M'+(x+w-7)+' '+(y+h-27)+'h-'+Math.round(w*.42)+'v20m0 -10h'+Math.round(w*.42),gold)
 const items=menu.split('|')
 let a=opts(items.shift(),items,sel)
 if(example==='paper')a+=sheet(245,105,121,171)+sheet(380,151,188,133)
 else if(example==='frame')a+=sheet(250,100,320,226)+t(410,87,'420 × 297','hi','middle')
 else if(example==='test')a+=sheet(320,55,190,269)+line('M370 178h90',gold,4)+t(415,156,'100','hi','middle')
 else if(example==='bore')a+=ring(330,204,75,mint)+center(330,204,88)+line('M278 257L424 111H563',gold)+t(427,101,'Φ75','hi')+t(487,81,'+0.046','hi')+t(487,105,' 0.000','hi')
 else if(example==='lines'||example==='dash'){
 const dash=example==='dash'
 ;(dash?['CENTER','HIDDEN']:['0.50','0.25','0.25','0.25','0.70']).forEach((v,i)=>{
 const y=dash?155+i*90:125+i*50,j=dash?i+1:i
 a+=t(243,y+6,v)+line('M340 '+y+'h228',[pale,'#ff7878',dash?blue:'#63ef85',gold,pale][j],[4,2,2,2,6][j],j===1?'stroke-dasharray="30 6 6 6"':dash?'stroke-dasharray="12 6"':'')
 })
 }else example.split('|').forEach((v,i)=>a+=rect(249,96+58*i,321,48,'#1e4551')+t(269,127+58*i,v,i===0?'hi':''))
 return '<svg viewBox="0 0 600 420" role="img" aria-label="'+steps[k][1]+'">'+t(24,36,'第零天   /   '+(k+1)+'    '+steps[k][1],'hi')+a+t(300,391,note,'ok','middle')+'</svg>'
}
