import {models, evaluate, elementary, multiply, position, toolPose, mjcf} from './models.js'

const params = new URLSearchParams(location.search)
const zh = params.get('lang') === 'zh'
const tr = (en, cn) => zh ? cn : en
const model = models[params.get('robot')] || models.puma
const hasMesh = model === models.mycobot
const get = id => document.getElementById(id)
const canvas = get('plot')
const context = canvas.getContext('2d')
const operation = ['Tz','Rz','Tx','Rx']
const symbols = ['d','θ','a','α']
const explanations = [
  tr('Translate along local z','沿局部 z 平移'), tr('Rotate about local z','繞局部 z 旋轉'),
  tr('Translate along local x','沿局部 x 平移'), tr('Rotate about local x','繞局部 x 旋轉'),
]
const scale = model.width
let angles = [...model.sample]
let chain, stages, endpoint, row = 0, step = 0, view = 0, zoom = 1
const initialAzimuth = -1.28, initialElevation = .46
let azimuth = initialAzimuth, elevation = initialElevation
let animation = 0, timer = 0
let paintMesh, meshRequest
let parentRoot
try { if (parent !== window) parentRoot = parent.document.documentElement } catch {}
const scheme = matchMedia('(prefers-color-scheme: dark)')
const isDark = () => parentRoot ? parentRoot.classList.contains('dark') : scheme.matches
document.documentElement.lang = zh ? 'zh-Hant' : 'en'
canvas.setAttribute('role','img')
canvas.setAttribute('aria-label', tr('Three-dimensional DH frames','三維 DH 座標框架'))
get('hint').textContent = tr('Base frame at reset: red +x forward, green +y left, blue +z up. Drag in Perspective. Scroll to zoom.',
  '重設後嘅底座框架：紅 +x 向前、綠 +y 向左、藍 +z 向上。拖動可轉視角，滾輪可縮放。')

const setButton = (id,en,cn,action) => {
  const button = get(id)
  button.textContent = tr(en,cn)
  button.addEventListener('click',action)
}
const viewButtons = [
  tr('Perspective','透視'),tr('Front','正視'),tr('Side','側視'),tr('Top','俯視'),
].map((label, index) => {
  const button = document.createElement('button')
  button.textContent = label
  button.setAttribute('aria-pressed',String(index === view))
  button.onclick = () => {
    view = index
    viewButtons.forEach((item,i) => item.setAttribute('aria-pressed',String(i === view)))
    draw()
  }
  get('views').append(button)
  return button
})
get('rowLabel').textContent = tr('DH row','DH 表行數')
const jointFrames = get('jointFrames')
get('jointFramesText').textContent = tr('Show intermediate frames','顯示中間框架')
jointFrames.onchange = () => draw()
const tcpAnswers = get('tcpAnswers')
get('tcpAnswersText').textContent = tr('Show TCP origin and axis directions','顯示 TCP 原點同三軸方向')
tcpAnswers.onchange = () => {
  for (const panel of get('matrices').querySelectorAll('[data-tcp-answer]')) {
    panel.hidden = !tcpAnswers.checked
  }
}
get('shellText').textContent = hasMesh
  ? tr('Show myCobot visual meshes','顯示 myCobot 原廠外形')
  : tr('Show simplified arm','顯示簡化機械臂')
get('shell').onchange = async () => {
  draw()
  if (!hasMesh || !get('shell').checked || paintMesh) return
  const status = get('meshStatus')
  status.textContent = tr('Loading meshes…','載入原廠外形…')
  try {
    meshRequest ??= import('./mesh-view.js').then(({loadArmMesh}) => loadArmMesh())
    paintMesh = await meshRequest
    status.textContent = ''
  } catch {
    meshRequest = undefined
    status.textContent = tr('Visual meshes unavailable. Showing simplified arm.','暫時載入唔到原廠外形，現正顯示簡化機械臂。')
  }
  draw()
}
get('download').textContent = tr('Download teaching MJCF','下載教學版 MJCF')
get('download').href = URL.createObjectURL(new Blob([mjcf(model)], {type:'application/xml'}))
get('download').download = model.tool ? 'puma-3r.xml' : 'mycobot-280-m5.xml'
const sliders = model.rows.map((_,i) => {
  get('row').add(new Option(`J${i+1} · F${i} → F${i+1}`, i))
  const label = document.createElement('div')
  const name = document.createElement('span')
  const input = document.createElement('input')
  input.type = 'range'
  input.min = '-165'
  input.max = '165'
  input.step = '1'
  input.value = angles[i]
  input.setAttribute('aria-label',tr(`Joint ${i+1} angle slider`,`第 ${i+1} 關節角滑桿`))
  const exact = document.createElement('input')
  exact.type = 'number'
  exact.min = input.min
  exact.max = input.max
  exact.step = '.01'
  exact.value = angles[i]
  exact.setAttribute('aria-label',tr(`Joint ${i+1} angle in degrees`,`第 ${i+1} 關節角度（度）`))
  function apply(value) {
    stop()
    angles[i] = value
    name.textContent = `q${i+1} = ${value}°`
    update()
  }
  input.oninput = () => {
    exact.value = input.value
    apply(input.valueAsNumber)
  }
  exact.oninput = () => {
    if (!Number.isFinite(exact.valueAsNumber) || !exact.validity.valid) return
    input.value = exact.value
    apply(exact.valueAsNumber)
  }
  exact.onchange = () => {
    if (!exact.validity.valid || exact.value === '') exact.value = angles[i]
  }
  label.append(name,input,exact)
  get('joints').append(label)
  return {input,exact,name}
})
function setAngles(values) {
  angles = [...values]
  sliders.forEach(({input,exact,name},i) => {
    input.value = exact.value = angles[i]
    name.textContent = `q${i+1} = ${angles[i]}°`
  })
}
if (hasMesh) {
  const entry = get('jointEntry')
  const input = get('jointInput')
  entry.hidden = false
  get('jointInputLabel').textContent = tr('Paste joint angles (°)','貼上關節角度（°）')
  get('applyJoints').textContent = tr('Apply angles','套用角度')
  input.oninput = () => input.setCustomValidity('')
  entry.onsubmit = event => {
    event.preventDefault()
    const values = input.value.trim().split(/[\s,]+/).map(Number)
    if (values.length !== sliders.length || values.some(value => !Number.isFinite(value) || Math.abs(value)>165)) {
      input.setCustomValidity(tr('Enter six angles between −165 and 165 degrees, separated by commas.',
        '請輸入六個 −165 到 165 度之間嘅角度，用逗號分隔。'))
      input.reportValidity()
      return
    }
    stop()
    setAngles(values)
    update()
  }
}
if (model.tool) get('row').add(new Option(tr('Tip · F3 → P','端點・F3 → P'),model.rows.length))
get('row').onchange = () => {
  stop()
  row = Number(get('row').value)
  step = 0
  update()
}

function stop() {
  clearInterval(timer)
  timer = 0
  get('play').textContent = tr('Play','播放')
}
function atEnd() {
  return row === stages.length-1 && step === stages[row].steps.length
}
function next() {
  if (atEnd()) { stop(); return }
  if (step === stages[row].steps.length) {
    row++
    step = 0
    update()
    return
  }
  step++
  update(true)
}
setButton('prev','Back','上一步',() => {
  stop()
  if (step) step--
  else if (row) { row--; step = 4 }
  update()
})
setButton('next','Next','下一步',() => { stop(); next() })
setButton('play','Play','播放',() => {
  if (timer) { stop(); return }
  if (atEnd()) { row = step = 0; update() }
  get('play').textContent = tr('Pause','暫停')
  next()
  timer = setInterval(next, 950)
})
setButton('reset','Reset example','重設例子',() => {
  stop()
  setAngles(model.sample)
  if (hasMesh) {
    get('jointInput').value = ''
    get('jointInput').setCustomValidity('')
  }
  row = step = 0
  view = 0
  zoom = 1
  azimuth = initialAzimuth
  elevation = initialElevation
  viewButtons.forEach((button,index) => button.setAttribute('aria-pressed',String(index === view)))
  update()
})

function update(animate = false) {
  cancelAnimationFrame(animation)
  chain = evaluate(model,angles)
  const lastFrame = chain.at(-1).steps[3].pose
  endpoint = toolPose(lastFrame, model.tool)
  stages = model.tool ? [...chain, {
    start: lastFrame,
    values: [model.tool],
    steps: [{relative: elementary(0,model.tool), pose: endpoint}],
  }] : chain
  const current = stages[row]
  const toolStage = row === chain.length
  get('row').value = row
  get('prev').disabled = row === 0 && step === 0
  get('next').disabled = atEnd()
  const k = step - 1
  const factors = current.values.map((value,i) =>
    `${operation[i]}(${value}${i%2 ? '°' : ' mm'})`)
  get('step').textContent = step
    ? `${step}/${current.steps.length} · ${explanations[k]} · ${toolStage ? 'ℓ₃' : symbols[k]} · ${factors[k]}`
    : tr(`Start at frame F${row}`,`由 F${row} 開始`)
  const matrices = get('matrices')
  matrices.replaceChildren()
  const preview = current.steps[k]
  const format = value => (Math.abs(value) < .0005 ? '0' : String(Number(value.toFixed(3))))
  const blocks = [
    [tr('Right-multiply in this order','依次右乘'), factors.slice(0,step).join(' · ') || 'I'],
    [tr(`Local product · F${row}`,`局部乘積・相對 F${row}`), preview?.relative],
    [tr('Accumulated product · F0','累積乘積・相對 F0'), preview?.pose || current.start],
    [tr('Final TCP frame in F0','最終 TCP frame（相對 F0）'), endpoint],
    [tr('TCP origin (mm)','TCP 原點（mm）'),
      position(endpoint).map(v => format(v)).join('\n'),true],
  ]
  const alignment = ['x','y','z'].map((axis,column) => {
    const direction = endpoint.slice(0,3).map(line => line[column])
    const principal = direction.findIndex(value => Math.abs(value)>.999999)
    return principal < 0 ? null : `${axis}T → ${direction[principal]>0 ? '+' : '−'}${'xyz'[principal]}₀`
  })
  if (alignment.every(Boolean)) {
    blocks.push([tr('TCP axis directions','TCP 三軸方向'),alignment.join('\n'),true])
  }
  for (const [heading,data,isAnswer] of blocks) {
    const box = document.createElement('div')
    if (isAnswer) {
      box.dataset.tcpAnswer = ''
      box.hidden = !tcpAnswers.checked
    }
    const title = document.createElement('strong')
    const pre = document.createElement('pre')
    title.textContent = heading
    pre.textContent = typeof data === 'string' ? data :
      (data || elementary(0,0)).map(values => values.map(v => format(v).padStart(8)).join('')).join('\n')
    box.append(title,pre)
    matrices.append(box)
  }
  if (!animate || !current.values[k] || matchMedia('(prefers-reduced-motion: reduce)').matches) { draw(); return }
  const before = current.steps[k-1]?.pose || current.start
  let startTime
  function tick(time) {
    startTime ??= time
    const fraction = Math.max(0,Math.min(1,(time-startTime)/430))
    if (fraction < 1) {
      draw(multiply(before,elementary(k,current.values[k]*fraction)))
      animation = requestAnimationFrame(tick)
    } else {
      draw()
    }
  }
  animation = requestAnimationFrame(tick)
}

const dot = (a,b) => a.reduce((s,v,i) => s+v*b[i],0)
const mix = (a,b) => a.map((v,i) => (v+b[i])/2)
function draw(moving) {
  if (!chain) return
  const dark = isDark()
  const {width,height} = canvas.getBoundingClientRect()
  if (!width || !height) return
  const ratio = Math.min(devicePixelRatio,2)
  canvas.width = Math.round(width*ratio)
  canvas.height = Math.round(height*ratio)
  context.setTransform(ratio,0,0,ratio,0,0)
  const center = [0,0,scale*(model.tool ? .25 : .55)]
  const c = Math.cos(azimuth), s = Math.sin(azimuth)
  const ce = Math.cos(elevation), se = Math.sin(elevation)
  const [right,up,depth] = [
    [[c,s,0],[-s*se,c*se,ce],[s*ce,-c*ce,se]],
    [[1,0,0],[0,0,1],[0,-1,0]],
    [[0,1,0],[0,0,1],[1,0,0]],
    [[1,0,0],[0,1,0],[0,0,1]],
  ][view]
  const pixels = Math.min(width,height)*.49*zoom/scale
  function project(point) {
    const p = point.map((v,i) => v-center[i])
    const z = dot(p,depth)
    const magnification = view ? 1 : 1 / Math.max(.3,1-z/(scale*3.5))
    return [width/2+dot(p,right)*pixels*magnification,
      height*.52-dot(p,up)*pixels*magnification,z,magnification]
  }
  function line(a,b,color,w=1) {
    context.strokeStyle = color
    context.lineWidth = w
    context.lineCap = 'round'
    context.beginPath()
    context.moveTo(a[0],a[1])
    context.lineTo(b[0],b[1])
    context.stroke()
  }
  function label(text,p,color) {
    context.font = 'bold 12px system-ui'
    context.lineWidth = 3
    context.strokeStyle = dark ? '#1b1d22' : '#f8fafc'
    context.strokeText(text,p[0]+4,p[1]-4)
    context.fillStyle = color
    context.fillText(text,p[0]+4,p[1]-4)
  }
  function circle(p,r,color) {
    context.fillStyle = color
    context.beginPath()
    context.arc(p[0],p[1],r,0,2*Math.PI)
    context.fill()
  }
  const grid = dark ? '#343c49' : '#dbe2ea'
  const neutral = dark ? '#a5b2c4' : '#576779'
  for (let i=-5; i<=5; i++) {
    const offset = i*scale/5
    line(project([offset,-scale,0]),project([offset,scale,0]),i ? grid : neutral)
    line(project([-scale,offset,0]),project([scale,offset,0]),i ? grid : neutral)
  }
  const showMesh = get('shell').checked && paintMesh
  const shell = get('shell').checked && !showMesh
  const geometry = []
  function bone(from,to,radius,color) {
    if (Math.hypot(...from.map((v,i) => v-to[i])) < .0001) return
    const a = project(from), b = project(to)
    geometry.push([project(mix(from,to))[2], () => {
      const w = shell ? Math.max(3,2*radius*pixels*(a[3]+b[3])/2) : 2
      line(a,b,shell ? '#465364' : neutral,w+Number(shell)*2)
      if (shell) line(a,b,color,w)
    }])
  }
  if (shell) bone([0,0,-model.pedestal],[0,0,0],model.radius*1.6,'#526071')
  for (const joint of chain) {
    const base = position(joint.start)
    const hinge = position(joint.steps[0].pose)
    const after = position(joint.steps[3].pose)
    bone(base,hinge,model.radius*.68,model.color)
    bone(hinge,after,model.radius*.68,model.color)
    if (shell) {
      const p = project(hinge)
      geometry.push([p[2], () => circle(p,model.radius*pixels*p[3], '#627d91')])
    }
  }
  if (model.tool) bone(position(chain.at(-1).steps[3].pose),position(endpoint),model.radius*.68,model.color)
  if (showMesh) {
    paintMesh(context,{width,height,ratio,pixels,center,right,up,depth,
      perspective:view ? 0 : 1/(scale*3.5),extent:scale},chain)
  } else {
    geometry.sort((a,b) => a[0]-b[0]).forEach(([,paint]) => paint())
  }
  const tip = project(position(endpoint))
  circle(tip,4,neutral)

  const colors = dark ? ['#ff7974','#70de98','#79afff'] : ['#bd2527','#087e40','#1759b5']
  function frame(matrix,length,index,active=false) {
    const p = position(matrix)
    const origin = project(p)
    for (let axis=0; axis<3; axis++) {
      const end = project(p.map((value,i) => value+length*matrix[i][axis]))
      const angle = Math.atan2(end[1]-origin[1],end[0]-origin[0])
      line(origin,end,colors[axis],active ? 3 : 1.5)
      if (Math.hypot(end[0]-origin[0],end[1]-origin[1]) > 7) {
        for (const offset of [-.53,.53]) {
          line(end,[end[0]-7*Math.cos(angle+offset),end[1]-7*Math.sin(angle+offset)],colors[axis],1.5)
        }
      }
      if (active || index === 0 || index === 'T') label(['x','y','z'][axis]+(active && (moving || (step > 0 && step < stages[row].steps.length)) ? '′' : index),end,colors[axis])
    }
    circle(origin,active ? 4 : 2,neutral)
    label(active && (moving || (step > 0 && step < stages[row].steps.length)) ? 'F′' : index === 'T' ? (model.tool ? 'P · TCP' : 'TCP') : `F${index}`,[origin[0],origin[1]+18],neutral)
  }
  const selected = stages[row]
  const toolStage = row === chain.length
  const complete = step === selected.steps.length
  if (row || step) frame(chain[0].start,scale*.15,0)
  const atTcp = complete && row === stages.length-1
  chain.forEach(({steps},i) => {
    if (!jointFrames.checked || i === row || (!model.tool && i === chain.length-1) ||
      (toolStage && !step && i === chain.length-1)) return
    frame(steps[3].pose,scale*.12,i+1)
  })
  if (!atTcp || moving) frame(endpoint,scale*.15,'T')
  if (jointFrames.checked || moving || atTcp || (!row && !step)) {
    frame(moving || selected.steps[step-1]?.pose || selected.start,scale*.24,
      atTcp ? 'T' : row+Number(complete),true)
  }
}

let drag
canvas.onpointerdown = event => {
  if (view) return
  canvas.setPointerCapture(event.pointerId)
  drag = [event.clientX,event.clientY]
}
canvas.onpointermove = event => {
  if (!drag || view) return
  azimuth -= (event.clientX-drag[0])*.01
  elevation = Math.max(-1.45,Math.min(1.45,elevation+(event.clientY-drag[1])*.01))
  drag = [event.clientX,event.clientY]
  draw()
}
canvas.onlostpointercapture = () => { drag = undefined }
canvas.addEventListener('wheel',event => {
  event.preventDefault()
  zoom = Math.max(.35,Math.min(4,zoom*Math.exp(-Math.sign(event.deltaY)*.12)))
  draw()
},{passive:false})
function setTheme() {
  document.documentElement.classList.toggle('dark',isDark())
  draw()
}
if (parentRoot) new MutationObserver(setTheme).observe(parentRoot,{attributeFilter:['class']})
scheme.addEventListener('change',setTheme)
new ResizeObserver(() => draw()).observe(canvas)
setTheme()
update()
