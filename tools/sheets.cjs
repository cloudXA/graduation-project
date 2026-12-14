// Run from repo root with Playwright and Chrome installed.
const {chromium}=require('playwright'),fs=require('fs'),{pathToFileURL}=require('url')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
 const page=await browser.newPage({viewport:{width:1806,height:2535}})
 await page.goto(pathToFileURL(process.cwd()+'/docs/05.html').href)
 await page.addScriptTag({path:'docs/assets.js'})
 await page.addScriptTag({path:'docs/sheets/data.js'})
 await page.addScriptTag({path:'docs/three.min.js'})
 await page.addScriptTag({content:fs.readFileSync('docs/index.html','utf8').split('\n').find(l=>l.startsWith('const models='))})
 await page.evaluate(()=>{
 document.body.innerHTML='<div id="art"></div>'
 document.head.insertAdjacentHTML('beforeend','<style>#art{display:grid;grid-template-columns:repeat(3,600px);gap:3px;background:#e9f2ef}#art>div{background:#112e3b;position:relative;height:420px;overflow:hidden;border-radius:10px}#art svg .cap{font-size:25px;font-weight:650}#art svg .copy{font-size:23px}#art svg .sub{font-size:20px}#art canvas{position:absolute;left:30px;top:85px;width:540px;height:248px}</style>')
 window.drawPart=id=>{
 const art=document.querySelector('#art')
 art.innerHTML=''
 const num=String(id).padStart(2,'0')
 const put=html=>{let box=document.createElement('div');box.innerHTML=html;art.append(box);return box}
 if(id===5){steps.forEach((_,i)=>put(diagram(i).replaceAll('id="a"','id="a'+i+'"').replaceAll('url(#a)','url(#a'+i+')')));return}
 const [name,day,o,h,a,b,c,limit,fit,edit,test,drawing]=guides[id],len=o.at(-1)[0],D=Math.max(...o.map(p=>p[1])),d=Math.min(...h.map(p=>p[1])),rev=[1,2,3,4,9,10,12].includes(id),array=[4,12,14,15].includes(id)
 let n=0
 function card(title,body,caption){
 n++
 return put('<svg viewBox="0 0 600 420">'+t(24,43,num+' / '+String(n).padStart(2,'0'),'ok')+t(129,44,title,'cap')+line('M24 65H576','#355764')+body+t(300,390,caption,'hi sub','middle')+'</svg>')}
 const list=(...values)=>values.map((v,i)=>rect(23,92+i*85,554,70,'#204655')+pin(55,127+i*85,i+1)+t(87,136+i*85,v,'copy')).join('')
 const mid=(s,y=210)=>t(300,y,s,'cap','middle')
 const X=x=>46+506*x/len,Y=d=>329-215*d/D
 const path=v=>v.map(([x,d],i)=>(i?'L':'M')+X(x)+' '+Y(d)).join('')
 const axis=line('M25 329H579','#81bbc4',1.5,'stroke-dasharray="13 5 3 5"')
 const profile=(mode)=>axis+(mode===2?line(path([...o,...h.slice().reverse()])+'Z',mint,3).replace('fill="none"','fill="#26596b"'):line(path(mode?h:o),mode?mint:blue,4))+(mode===2?'':(mode?h:o).map(([x,y])=>ring(X(x),Y(y),4,gold,2)).join(''))+t(24,355,'X0','sm')+t(563,355,'X'+len,'sm','end')
 const table=P=>P.map(([x,y],i)=>{const col=i%2,row=Math.floor(i/2);return rect(23+col*280,88+row*53,270,48)+t(33+col*280,120+row*53,'X'+x,'ok sub')+t(162+col*280,120+row*53,'Φ'+y,'sub')}).join('')
 function front(count=0){
 let z=ring(300,211,123,pale)+(d?ring(300,211,123*d/D,mint):'')+center(300,211,137)
 if(id===4)z=ring(300,211,123,pale)+center(300,211,137)
 if(id===12)z+=ring(300,211,123*121/D,mint)
 if(id===14||id===15)z+=ring(300,211,106,'#7795a6',1).replace('/>',' stroke-dasharray="8 5"/>')
 for(let i=0;i<count;i++){
 const col=i?mint:gold
 z+='<g transform="rotate('+i*360/({4:8,12:5,14:15,15:14}[id]||1)+' 300 211)">'+(id===4?line('M283 86V105H317V86',col,4).replace('fill="none"','fill="#112e3b"'):id===12?line('M323 101A112 112 0 0 1 397 155',col,7)+ring(300,99,4,col,2):ring(300,105,13.74,col,2.5))+'</g>'
 }
 return z
 }
 const pic='<image href="drawings/'+assets.images[id]+'" x="14" y="79" width="572" height="267"/>'
 card(name,pic,'图 '+num+'　/　单件教学模型　·　单位 mm')
 card('新建与保存',list('Ctrl + N　选择零件','右下角切换到 MMGS','Ctrl + S　'+num+'-'+name+'.SLDPRT'),'第 '+day+' 天　/　从空白特征树开始')
 card('选择草图平面',opts('设计树',['前视基准面','上视基准面','右视基准面'],rev?0:2)+line(rev?'M255 110H555V310H255Z':'M319 155L491 94V266L319 327Z',gold,3).replace('fill="none"','fill="#604f36"')+center(405,210,85),rev?'前视基准面 → 草图 → Ctrl + 8':'右视基准面 → 草图 → Ctrl + 8')
 if(rev){
 card('左端定原点',axis+pin(46,329,1)+line('M46 300V122H536',gold,2)+t(58,112,'直径值除以 2，得到草图高度','ok sub')+t(150,246,'水平构造线沿 X 正向','copy'),'以下折线为教学坐标，轴向比例已调整')
 card('外壁折点 · 从左往右',table(o),'同一 X 连续出现，表示竖直台阶')
 card('按顺序连接外壁',profile(0),'蓝线为外壁　·　先约束水平和竖直段')
 card('内壁折点 · 从左往右',table(h),'坐标表填直径，普通高度尺寸填半径')
 card('内壁与封闭轮廓',profile(2),'内壁反向接回左端，端面闭合，不跨轴线')
 card('旋转凸台 / 基体',opts('特征参数',['旋转轴','构造中心线','角度 360°'],2)+t(248,154,'轮廓完全定义','ok sub')+t(248,220,'只选封闭的材料区域')+t(248,286,'预览后点绿色对勾'),'直径为 0 的段用实体边封闭，轴用构造线')
 }else{
 card('先点原点再定外圆',center(300,212,140)+ring(300,212,120,blue)+pin(300,212,1)+pin(420,212,2),'草图 → 圆　·　单击两次，Esc 结束')
 card('从同一原点画孔',front()+pin(300,211,1)+pin(300+123*d/D,211,2),'两圆圆心都与原点重合，勿重复约束')
 card('智能尺寸',front()+t(23,154,'外径','sm')+t(23,187,'Φ'+D,'hi copy')+t(451,233,'孔径','sm')+t(451,269,'Φ'+d,'ok copy'),'单击整圆后放尺寸，检查完全定义')
 card('只选圆环区域',ring(300,211,123*(D+d)/(2*D),gold,123*(D-d)/D)+center(300,211,143),'特征 → 拉伸凸台 / 基体　·　保持中心贯通')
 card('给定深度',opts('方向 1',['给定深度',len+' mm','薄壁特征关闭'],1)+t(260,171,'轴向长度','ok')+t(260,236,len+' mm','big'),'检查预览后确认，Ctrl + S 保存')
 card('轴向截面',profile(2),'直段单边厚度　('+D+' − '+d+') ÷ 2 = '+Number(((D-d)/2).toFixed(3)))
 }
 const cnt={4:8,12:5,14:15,15:14}[id]
 if(array){
 card('建立第一个特征',front(1),a)
 if(id===12){
 card('切开径向阶梯孔',line('M70 120H244V202H268V310H70ZM530 120H356V202H332V310H530Z',mint,3).replace('fill="none"','fill="#245560"')+t(300,110,'Φ10','hi','middle')+t(300,337,'Φ6','hi','middle')+t(80,162,'外圆切平面')+t(365,235,'深 6.47'),'X20 处切 Φ6 至内壁，扩 Φ10，均为示意')
 card('分组圆周阵列',front(cnt),'扇槽贯穿　·　右端 Φ132 节圆上 Φ5 深 20')
 }else{
 card('种子特征参数',list(a,b,c),id===4?'矩形槽向外越过外圆，向右切除':'拉伸切除，给定深度 4 mm，保留底面')
 card('圆周阵列 · 总数含种子',front(cnt),'选主轴与切除特征　·　360° 等间距 × '+cnt)
 }
 }else{
 card('识别定位面',profile(2),a)
 card('对照原图核尺寸',list(a,b,c),id===8?'特征 → 倒角 → 角度距离':'评估 → 测量，依次点选相关面')
 card('先核一个关键量',id===8?end(153,211,103)+end(447,211,103)+pin(153,108,1)+pin(153,293,2)+pin(447,108,3)+pin(447,293,4):mid(fit.replace('图 ','图'))+t(300,286,'在配对件或装配体中核对','ok','middle'),id===8?'近端、远端各选两条圆边':'记录计算值，再对照模型测量值')
 }
 const box=card('三维外形对照','',limit)
 const renderer=window.rr||(window.rr=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}))
 renderer.setClearColor(0x112e3b);renderer.setSize(1080,496,false)
 const scene=new THREE.Scene(),geo=new THREE.BufferGeometry(),[v,f]=models[id]
 geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));geo.setIndex(f);geo.computeVertexNormals();geo.center()
 const mesh=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:0x8bd2cf,side:THREE.DoubleSide}))
 mesh.rotation.set(.32,[1,3,9,12,14].includes(id)?-.73:.83,.12,'YXZ')
 scene.add(mesh,new THREE.HemisphereLight(0xffffff,0x829cb8,1.55))
 const light=new THREE.DirectionalLight(0xffffff,2.3);light.position.set(3,4,5);scene.add(light)
 const size=new THREE.Box3().setFromObject(mesh).getSize(new THREE.Vector3()),r=Math.max(size.x/1080,size.y/496)*1.05
 const camera=new THREE.OrthographicCamera(-540*r,540*r,248*r,-248*r,1,8000);camera.position.z=3000;renderer.render(scene,camera)
 box.append(renderer.domElement);geo.dispose();mesh.material.dispose()
 const review={
 1:['Φ150 端朝右，台肩贴壳体左端','肩面到右端 474 − 359 = 115','孔深假设 120，再减去 115'],
 2:['与壳体右端同心并贴肩','120.5 − 120 = 0.5','隔离两件，查干涉约 579.23 mm³'],
 3:['看图 05 的孔和主轴 Φ75 段','最紧　75.000 − 75.000 = 0','最松　75.046 − 74.970 = 0.076'],
 4:[fit,'装入时左端定位 X−280','右端 X70，检查同轴与接触'],
 6:['按教学外径与壳体核算','145 − 144.9 = 0.1','同心时单边 0.05，工作层另核'],
 7:['查图 09 的中段 Φ145','145 − 144.84 = 0.16','轴向站位示意，不能推定承载'],
 8:[fit,'最紧　145.000 − 144.855','最松　145.063 − 144.820'],
 9:['中段壁厚 (172 − 145) ÷ 2','端部壁厚 (172 − 152) ÷ 2','分别得到 13.5 和 10'],
 10:['大端内径 105.5，外径 115','直段壁厚 (115 − 105.5) ÷ 2','量测 4.75，避开锥面'],
 12:[fit,'孔槽分别阵列，节距 72°','孔肩距轴 72.47 − 6.47 = 66'],
 14:[fit,'15 等分，节距 24°','外缘 60 − 51.7 − 6.7 = 1.6'],
 15:[fit,'14 等分，节距约 25.714°','内缘 51.7 − 6.7 − 42 = 3']
 }
 card('配合与结构检查',list(...review[id]),'只对教学几何负责，缺失尺寸另记')
 card('生成关联工程图',list('文件 → 从零件制作工程图',drawing,'智能尺寸 → 选边 → 放置尺寸'),'核对原图偏差，不用示例值替换名义尺寸')
 card('修改一次驱动尺寸',list('右击草图或特征 → 编辑',edit,'Ctrl + Q 重建，切换工程图'),test)
 card('独立验收',list('再量总长 '+len+'，核对图号 '+num,'检查草图与各特征无报错','说明简化项，关闭再打开文件'),'仅软件复核　·　尺寸未核实前勿用于加工')
 card('保存交付文件',list(num+'-'+name+'.SLDPRT','工程图练习　SLDDRW 和 PDF','附改动前后截图与简化说明'),'图 '+num+'　/　'+name+'　·　第 '+day+' 天')
 if(n!==18)throw Error(n)
 }
 })
 for(const id of [1,2,3,4,5,6,7,8,9,10,12,14,15]){
 await page.evaluate(id=>window.drawPart(id),id)
 await page.waitForTimeout(230)
 const bad=await page.evaluate(()=>[...document.querySelectorAll('#art text')].filter(t=>t.getBBox().x+t.getBBox().width>598||t.getBBox().x<0).map(t=>t.textContent))
 if(bad.length)console.log(id,bad)
 await page.screenshot({path:'docs/sheets/'+String(id).padStart(2,'0')+'.png'})
 }
 }finally{await browser.close()}
})()
