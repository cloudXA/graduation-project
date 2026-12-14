const gold='#ffca61',mint='#67e4ce',pale='#d5e7ee',blue='#65b5ff'
const line=(d,c=pale,w=2,extra='')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" '+extra+'/>'
const t=(x,y,v,c='',anchor='start')=>'<text x="'+x+'" y="'+y+'" class="'+c+'" text-anchor="'+anchor+'">'+v+'</text>'
const rect=(x,y,w,h,f='#204226')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="'+f+'"/>'
const ring=(x,y,r,c,w=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" stroke-width="'+w+'" fill="none"/>'
const center=(x,y,r)=>line('M'+(x-r)+' '+y+'h'+2*r+'M'+x+' '+(y-r)+'v'+2*r,'#89b4bf',1.3,'stroke-dasharray="18 5 3 5"')
const pin=(x,y,n)=>ring(x,y,14,gold,2).replace('fill="none"','fill="'+gold+'"')+t(x,y+6,n,'ink','middle')
const dim=(d)=>line(d,gold,1.6,'marker-start="url(#a)" marker-end="url(#a)"')
function opts(title,list,sel){
 return t(24,85,title,'ok')+list.map((l,i)=>rect(20,104+50*i,196,42,i===sel?'#ffca61':'#214225')+t(31,132+50*i,l,i===sel?'ink':'')).join('')
}
function end(x,y,r,extra=false){
 return ring(x,y,r,pale)+ring(x,y,r*75/94,mint)+center(x,y,r+13)+(extra?ring(x,y,r*92/94,pale,1)+ring(x,y,r*77/94,mint,1):'')
}
function solid(){
 return '<path d="M340 89H422A77 129 0 0 1 422 347H340Z" fill="url(#metal)"/><ellipse cx="340" cy="218" rx="77" ry="129" fill="#92caca"/><ellipse cx="340" cy="218" rx="61" ry="103" fill="#204958"/><clipPath id="bore"><ellipse cx="340" cy="218" rx="61" ry="103"/></clipPath><ellipse cx="422" cy="218" rx="61" ry="103" fill="#102e3b" clip-path="url(#bore)"/>'+line('M340 80V53M422 80V53',gold,1)+dim('M340 63H422')+t(381,55,'37','hi','middle')
}
function cut(){
 return line('M221 67H379L384 72V96L379 101H221L216 96V72Z',pale,2,'').replace('fill="none"','fill="url(#hatch)"')+line('M216 96V382L221 387H379L384 382V96M221 387V382H379V387M216 382H384')+line('M160 227H430','#93bfc9',1.4,'stroke-dasharray="19 6 3 6"')
}
function diagram(k){
 let s=''
 if(k===0)s='<image href="drawings/05-inner-spacer.jpg" x="-36" y="-246" width="767" height="1072" transform="translate(48 68) scale(.81)"/><rect width="129" height="420" fill="#112e3b"/>'+t(20,45,'原图局部','ok')+t(30,181,'轴向长度','hi')+t(30,210,'看底边 37')+t(30,281,'两个直径','hi')+t(30,309,'看右侧 Φ')
 if(k===1)s=opts('新建文档',['零件','装配体','工程图'],0)+t(260,100,'右下角的单位','ok')+rect(255,126,292,75)+t(275,173,'MMGS','big')+t(258,242,'长度用 mm')+t(258,275,'质量用 g，时间用 s')+t(24,365,'05-内圈.SLDPRT','hi')
 if(k===2)s=opts('设计树',['前视基准面','上视基准面','右视基准面','原点'],2)+line('M294 113L471 51V281L294 343Z',gold,3).replace('fill="none"','fill="#765b35"')+line('M245 162H504V296H245ZM238 255L392 185H559L405 255Z',pale,1.4)+line('M285 215H548',mint,3)+t(306,383,'轴线垂直于草图平面','ok')
 if(k>=3&&k<=6){
 const x=282,y=213
 s=center(x,y,165)+line('M282 213h33M282 213v-33','#fa7869',3)+ring(x,y,5,gold,3)
 if(k>=4)s+=ring(x,y,145,k===6?mint:blue)
 if(k>=5)s+=ring(x,y,116,k===6?mint:blue)
 if(k===3)s+=line('M282 213L413 113',gold)+t(402,100,'原点','hi')+t(155,386,'Ctrl + 8　正视于基准面','ok')
 if(k===4||k===5)s+=pin(282,213,1)+pin(k===4?427:398,213,2)+t(22,385,'① 圆心点原点　② 向右移，再点一次','hi')
 if(k===6)s+=dim('M137 213H427')+t(440,221,'Φ94','hi')+dim('M282 97V329')+t(295,160,'Φ75','hi')+t(182,397,'检查状态栏　完全定义','ok')
 }
 if(k===7)s=opts('拉伸凸台/基体',['方向 1','给定深度','37 mm','薄壁特征　关'],2)+solid()
 if(k===8)s=end(153,199,107)+end(447,199,107)+t(125,61,'近端','ok')+t(420,61,'远端','ok')+pin(153,92,1)+pin(153,284,2)+pin(447,92,3)+pin(447,284,4)+t(95,369,'两端各选外口和内口，共 4 条圆边','hi')
 if(k===9)s=opts('评估 → 测量',['外径　94','内径　75','长度　37','直段壁厚　9.5'],3)+end(406,210,125)+line('M505 210L545 250M531 210L550 188',gold)+t(299,382,'量圆柱面，避开倒角','ok')
 if(k===10)s=opts('视图调色板',['前视图','上视图','右视图','等轴测'],2)+end(404,194,110,true)+t(264,360,'父视图应看到完整圆环','hi')
 if(k===11)s=end(144,210,100,true)+line('M144 85V210H266',gold,4)+t(42,368,'折点捕捉圆心','hi')+'<g transform="translate(168 20) scale(.87)">'+cut()+'</g>'+t(337,397,'上剖，下外形','ok')
 if(k===12)s=end(165,208,122,true)+line('M67 208L33 270M287 208L311 152',gold)+t(18,299,'Φ75','hi')+t(282,142,'Φ94','hi')+line('M390 99H533V317H390ZM390 322V363M533 322V363')+dim('M390 347H533')+t(445,382,'37','hi')+t(55,390,'最内圈与最外圈','ok')
 if(k===13)s=opts('公差 / 精度',['双边','上偏差 +0.046','下偏差 0','公差精度 .123'],0)+t(282,190,'Φ75','big')+t(356,171,'+0.046','hi')+t(356,202,'0.000','hi')+t(268,278,'75.000 ～ 75.046 mm','ok')+t(42,370,'保留关联尺寸，禁止手工覆盖数值')
 if(k===14)s=cut()+line('M379 67H494M379 387H494M480 67V387',mint)+t(496,234,'Φ94','ok')+line('M480 67V40M465 10H495V40H465Z',gold)+line('M480 57L472 67H488Z',gold).replace('fill="none"','fill="#ffca61"')+t(480,32,'A','hi','middle')+line('M28 127H166V163H28ZM66 127V163M128 127V163M166 145H191L216 175',gold)+t(38,152,'⊥','hi')+t(77,152,'0.14','hi')+t(140,152,'A','hi')+t(24,199,'左端面','hi')+t(24,270,'基准轴线','ok')+t(24,300,'由外圆确定')
 if(k===15)s=cut()+line('M219 69L174 31H49M219 99L156 119H39',gold)+t(42,24,'1 × 45°','hi')+t(42,150,'内口也要检查','hi')+line('M316 67L345 32H404M309 101L342 151H400M384 307L431 343H422M216 307L168 343H85',mint)+t(410,39,'外圆 6.3','ok')+t(407,157,'内孔 3.2','ok')+t(479,351,'6.3','ok')+t(37,351,'6.3','ok')+t(426,250,'其余 12.5')
 if(k===16)s=opts('编辑拉伸特征',['原值　37','试改　40','恢复　37'],1)+[37,40,37].map((v,i)=>rect(284,62+110*i,v*4,55,i===1?'#ffca61':'#76d9c9')+t(464,97+110*i,v+' mm',i===1?'hi':'ok')).join('')+t(30,390,'每次切到工程图，复核轴向尺寸与两个直径')
 if(k===17)s=t(28,64,'05　调整套内圈','big')+['SLDPRT　可编辑的特征树','SLDDRW　引用自己的零件','PDF　公差清晰，长度恢复为 37','复核记录　截图、差异和待核项'].map((v,i)=>rect(25,95+i*71,545,55)+pin(57,122+i*71,i+1)+t(87,129+i*71,v)).join('')
 return '<svg viewBox="0 0 600 420" role="img" aria-label="'+steps[k][1]+'"><defs><pattern id="hatch" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 12L12 0" stroke="#73deca" stroke-width="2"/></pattern><linearGradient id="metal" x2="0" y2="1"><stop stop-color="#417884"/><stop offset=".32" stop-color="#85c9cb"/><stop offset="1" stop-color="#326072"/></linearGradient><marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="#ffca61"/></marker></defs>'+s+'</svg>'
}
