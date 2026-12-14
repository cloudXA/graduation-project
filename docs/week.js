const get = id => document.getElementById(id)
const offline = location.protocol === 'file:'
const repo = 'https://github.com/cloudXA/graduation-project/'
const raw = 'https://raw.githubusercontent.com/cloudXA/graduation-project/master/'
const storageKey = 'support-week-v1'
const names = ['上接头','下接头','主轴','花键轴','内圈','扶正轴承','衬垫','外圈','壳体','阶梯套','轴承装配','轴承套','局部剖面','动环','定环','总装']
let day = 0
let records = lessons.map(l => ({ checks:l.checks.map(()=>false), note:'' }))

function valid(data) {
  return Array.isArray(data) && data.length === 7 && data.every((item,i) =>
    typeof item?.note === 'string' && Array.isArray(item.checks) &&
    [3,lessons[i].checks.length].includes(item.checks.length) && item.checks.every(value => typeof value === 'boolean'))
}
function upgrade(data) {
 return data.map((r,i)=>({note:r.note,checks:lessons[i].checks.map((_,j)=>r.checks[j]??false)}))
}
function warnStorage() {
  get('hint').textContent = '本浏览器无法持久保存，请在关闭前导出记录。'
}
try {
  const saved = JSON.parse(localStorage.getItem(storageKey))
  if (valid(saved)) records = upgrade(saved)
} catch { warnStorage() }
function persist() {
  try {localStorage.setItem(storageKey,JSON.stringify(records))}
  catch {warnStorage()}
}
function download() {
  const blob = new Blob([JSON.stringify(records,null,2)],{type:'application/json'})
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = '支承节-七天实战记录.json'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),1500)
}
get('save').onclick = download
get('load').onchange = async event => {
  const file = event.target.files[0]
  if (!file) return
  event.target.value = ''
  try {
    const data = JSON.parse(await file.text())
    if (!valid(data)) throw Error()
    if (!confirm('恢复会覆盖当前七天的勾选和笔记。确定使用此文件吗？')) return
    records = upgrade(data)
    persist()
    render()
    get('status').textContent = '记录已恢复。'
  } catch {get('status').textContent = '文件格式不匹配，请选择本页导出的 JSON。'}
}
function updateProgress() {
  const count = records.flatMap(r=>r.checks).filter(Boolean).length
  const total=lessons.reduce((a,l)=>a+l.checks.length,0)
  document.querySelector('progress').max=total
  get('total').textContent = '已验收 '+count+' / '+total
  let done=0
  get('parts').replaceChildren(...builds.flatMap((list,i)=>list.map((name,j)=>{
    const a=document.createElement('a'),ok=records[i].checks[3+j]
    if(ok)done++
    a.href='#day'+(i+1);a.textContent=(ok?'✓ ':'')+name
    a.classList.toggle('done',ok)
    a.onclick=e=>{e.preventDefault();history.pushState(null,'',a.href);render();chooseFigure(parseInt(name));const items=[...document.querySelectorAll('ol li')];const li=items.find(l=>l.querySelector('b').textContent.startsWith(name.slice(0,2)+'｜'))||items.find(l=>l.dataset.fig==parseInt(name))||document.querySelector('ol');li.scrollIntoView({block:'center'})}
    return a
  })))
  get('partCount').textContent='自建零件 '+done+' / 13'
  document.querySelector('progress').value = count
  document.querySelector('h2 small').textContent = records[day].checks.filter(Boolean).length+' / '+lessons[day].checks.length
  document.querySelectorAll('nav span').forEach((tag,i)=>{
    tag.textContent='第 '+(i+1)+' 天'+(records[i].checks.every(Boolean)?'　✓':'')
  })
}
function chooseFigure(id) {
  get('figures').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',Number(b.value)===id))
  const pic = document.querySelector('img')
  pic.src = 'drawings/'+assets.images[id]
  pic.alt = '图 '+id+' '+names[id-1]
  get('raw').href = pic.src
  get('sheetLink').hidden=!assets.parts[id]
  get('sheetLink').href='sheets/index.html#'+String(id).padStart(2,'0')
  get('drawingLink').href = 'index.html?fig='+id+'#read'
  get('modelLink').href = 'index.html?fig='+id+'#sw'
  const path = assets.parts[id] ? 'cad/parts/'+assets.parts[id] : 'cad/support-section-study.step'
  get('stepLink').href = (offline?'../':raw)+path
  get('stepLink').textContent = assets.parts[id]?'下载 STEP':'下载总装 STEP'
}
function render() {
  const match = location.hash.match(/^#day([1-7])$/)
  day = match ? Number(match[1])-1 : 0
  const lesson = lessons[day]
  get('start05').hidden=day!==0
  document.querySelectorAll('nav a').forEach((a,i)=>a.toggleAttribute('aria-current',i===day))
  document.querySelector('h1').textContent = lesson.title
  document.title = '第 '+(day+1)+' 天 · '+lesson.title
  get('meta').textContent = '第 '+(day+1)+' 天　约 '+lesson.steps.reduce((sum,s)=>sum+Number(s[0]),0)+' 分钟'
  for (const id of ['goal','concept','question','answer','trouble','output']) get(id).textContent=lesson[id]
  get('output').textContent='保存成果　'+lesson.output
  get('question').parentElement.open=false
  document.querySelector('ol').replaceChildren(...lesson.steps.map(([minutes,title,body,fig],idx)=>{
    const li=document.createElement('li')
    li.innerHTML='<b>'+title+'</b><small>'+minutes+' 分钟</small><p>'+body+'</p>'
    const id=fig||[[5,5,5,5,5,5,5,5,5],[3,3,5,5,3,11],[8,8,9,8,9,8],[2,9,2,9,2,2],[14,14,14,14,15,15],[12,12,12,12,11,14,15,13,11],[16,16,16,16,16,16,16]][day][idx]||lesson.drawings[0]
    li.dataset.fig=id
    const link=document.createElement('button')
    link.textContent='图 '+String(id).padStart(2,'0')+' '+names[id-1]+' ↗'
    link.onclick=()=>{chooseFigure(id);get('drawing').scrollIntoView({block:'center'})}
    li.append(link)
    if(day===6){
      const pause={3:'第一段完成 · 100 分钟。保存 16 总装并截图，重开确认 11 仅插入一次。',7:'第二段完成 · 75 分钟。保存三处测量及干涉对照，恢复原配置。',10:'第三段完成 · 100 分钟。保存爆炸视图、明细表和双页 PDF。',15:'第四段完成 · 100 分钟。导出记录，隔天独立复做。'}[idx]
      if(pause){const stop=document.createElement('p');stop.className='concept';stop.textContent=pause;li.append(stop)}
    }
    return li
  }))
  get('figures').replaceChildren(...lesson.drawings.map(id=>{
    const button=document.createElement('button')
    button.value=id
    button.textContent=String(id).padStart(2,'0')+' '+names[id-1]
    button.onclick=()=>chooseFigure(id)
    return button
  }))
  chooseFigure(lesson.drawings[0])
  get('checks').replaceChildren(...lesson.checks.map((text,i)=>{
    const label=document.createElement('label')
    const input=document.createElement('input')
    input.type='checkbox'
    input.checked=records[day].checks[i]
    input.onchange=()=>{records[day].checks[i]=input.checked;persist();updateProgress()}
    label.append(input,text)
    return label
  }))
  get('note').placeholder='文件名 / 图号与配置 / 驱动值改前→改后→恢复 / 测量或计算 / 假设与待核'
  get('note').value=records[day].note
  get('prev').disabled=day===0
  get('next').textContent=day===6?'导出七天记录':'下一天 →'
  updateProgress()
  window.scrollTo(0,0)
}
get('note').oninput=e=>{records[day].note=e.target.value;persist()}
get('prev').onclick=()=>location.hash='day'+day
get('next').onclick=()=>{if(day===6)download();else location.hash='day'+(day+2)}
get('jump').onclick=e=>{e.preventDefault();get('drawing').scrollIntoView()}
get('pack').hidden=offline
document.querySelectorAll('[data-path]').forEach(a=>{
  const path=a.dataset.path
  a.href=(offline?'../':path.endsWith('.dwg')?raw:repo+'blob/master/')+path
  a.target='_blank'
  a.rel='noopener'
})
lessons.forEach((lesson,i)=>{
  const a=document.createElement('a')
  a.href='#day'+(i+1)
  a.innerHTML='<span></span>'+lesson.short
  document.querySelector('nav').append(a)
})
get('report').onclick=()=>{
 const lines=['# 支承节虚拟装配 · 独立实操验收','单级简化教学模型，勾选为自评。请附原生文件及截图。']
 lessons.forEach((l,i)=>{
  lines.push('', '## 第 '+(i+1)+' 天　'+l.title,'',l.output,'')
  l.checks.forEach((c,j)=>lines.push('- ['+(records[i].checks[j]?'x':' ')+'] '+c))
  lines.push('',records[i].note||'待填：文件名、驱动值、计算、截图、复验和待核项。')
 })
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/markdown;charset=utf-8'}))
 a.download='支承节-独立验收.md';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)
}
window.onhashchange=render
render()
