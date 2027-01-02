import {identity, elementary, multiply, position} from './models.js'

const zh = new URLSearchParams(location.search).get('lang') === 'zh'
const tr = (en,cn) => zh ? cn : en
const get = id => document.getElementById(id)
const plot = get('plot')
const drawing = get('drawing')
const status = get('status')
const axes = ['x','y','z']
const origin = [0,0,0]
const offsets = [1.38,12,2.65,-58]
const poses = [identity()]
for (const [step,value] of offsets.entries()) {
  poses.push(multiply(poses[step],elementary(step,value)))
}
const corner = position(poses[1])
const end = position(poses[4])
const defaultYaw = .835
const defaultPitch = .52
let yaw = defaultYaw, pitch = defaultPitch, zoom = 1, view = 0
let moving, activeAxis, animation = 0, drag
let parentRoot
try { if (parent !== window) parentRoot = parent.document.documentElement } catch {}
const scheme = matchMedia('(prefers-color-scheme: dark)')
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
const descriptions = [
  tr('1/4 · Tz — Translate along the current z axis by dᵢ.','1/4 · Tz — 沿目前嘅 z 軸平移 dᵢ。'),
  tr('2/4 · Rz — Rotate about the current z axis by θᵢ.','2/4 · Rz — 繞目前嘅 z 軸旋轉 θᵢ。'),
  tr('3/4 · Tx — Translate along the new x axis by aᵢ.','3/4 · Tx — 沿新嘅 x 軸平移 aᵢ。'),
  tr('4/4 · Rx — Rotate about the current x axis by αᵢ.','4/4 · Rx — 繞目前嘅 x 軸旋轉 αᵢ。'),
]
document.documentElement.lang = zh ? 'zh-Hant' : 'en'
get('plotTitle').textContent = tr('Adjacent DH frames and their offset lines','相鄰 DH 座標框架同位移線')
get('hint').textContent = tr('Drag in Perspective. Scroll to zoom in any view.','透視圖可拖動。所有視角都可以用滾輪縮放。')
get('views').setAttribute('aria-label',tr('Camera views','相機視角'))
get('motions').setAttribute('aria-label',tr('Frame animations','框架動畫'))

const dot = (a,b) => a.reduce((sum,value,i) => sum+value*b[i],0)
const addScaled = (a,b,length) => a.map((value,i) => value+b[i]*length)
const midpoint = (a,b) => a.map((value,i) => (value+b[i])/2)
const column = (pose,axis) => pose.slice(0,3).map(row => row[axis])
const color = axis => `var(--${axis})`

function draw() {
  const sin = Math.sin(yaw), cos = Math.cos(yaw)
  const sp = Math.sin(pitch), cp = Math.cos(pitch)
  const [right,up,depth] = [
    [[cos,sin,0],[-sin*sp,cos*sp,cp],[sin*cp,-cos*cp,sp]],
    [[1,0,0],[0,0,1],[0,-1,0]],
    [[0,1,0],[0,0,1],[1,0,0]],
    [[1,0,0],[0,1,0],[0,0,1]],
  ][view]
  const center = [end[0]*.52,end[1]*.52,.92]
  function project(point) {
    const relative = point.map((value,i) => value-center[i])
    const scale = 82*zoom/(view ? 1 : Math.max(.45,1-dot(relative,depth)/9))
    return [260+scale*dot(relative,right),166-scale*dot(relative,up)]
  }
  const fragment = document.createDocumentFragment()
  function element(type,attributes,text) {
    const node = document.createElementNS('http://www.w3.org/2000/svg',type)
    for (const [name,value] of Object.entries(attributes)) node.setAttribute(name,value)
    if (text) node.textContent = text
    fragment.append(node)
  }
  function line(a,b,axis,width,dash,arrow,opacity=1) {
    const [x1,y1] = project(a)
    const [x2,y2] = project(b)
    if (Math.hypot(x2-x1,y2-y1)<2) return
    element('line',{x1,y1,x2,y2,stroke:color(axis),'stroke-width':width,opacity,
      ...(dash ? {'stroke-dasharray':dash} : {}),
      ...(arrow ? {'marker-end':`url(#${axis}-arrow)`} : {})})
  }
  function label(point,text,ink,dx=7,dy=-5,opacity=1) {
    const [x,y] = project(point)
    element('text',{x:x+dx,y:y+dy,fill:ink,opacity},text)
  }
  function point(p,opacity=1) {
    const [cx,cy] = project(p)
    element('circle',{cx,cy,r:3.6,fill:'var(--ink)',opacity})
  }
  function frame(pose,suffix,opacity=1) {
    const p = position(pose)
    point(p,opacity)
    label(p,`O${suffix}`,'var(--ink)',suffix==='ᵢ₋₁'?-51:8,suffix==='ᵢ₋₁'?14:-8,opacity)
    for (const [i,axis] of axes.entries()) {
      const start = suffix==='ᵢ₋₁' && axis==='z' ? corner : p
      const tip = addScaled(start,column(pose,i),axis==='z' ? .97 : .82)
      const [x0,y0] = project(start)
      const [x1,y1] = project(tip)
      if (Math.hypot(x1-x0,y1-y0)<5) continue
      line(start,tip,axis,suffix==='′' && axis===activeAxis ? 3.2 : 2.1,null,true,opacity)
      const dx = suffix==='ᵢ₋₁' && axis==='z' ? -46 : (x1>=x0 ? 8 : -27)
      label(tip,axis+suffix,color(axis),dx,y1>y0+6 ? 12 : -4,opacity)
    }
  }
  line(origin,corner,'z',2.55,'5 5',false)
  line(corner,end,'x',2.55,'5 5',false)
  line(end,addScaled(end,column(poses[4],2),-.85),'z',1.8,'4 5',false)
  point(corner)
  label(midpoint(origin,corner),'dᵢ',color('z'),-24,4)
  label(midpoint(corner,end),'aᵢ',color('x'),0,-10)
  frame(poses[0],'ᵢ₋₁',moving ? .44 : 1)
  frame(poses[4],'ᵢ',moving ? .44 : 1)
  if (moving) frame(moving,'′')
  drawing.replaceChildren(fragment)
}

const viewButtons = [
  tr('Perspective','透視'),tr('Front','正視'),tr('Side','側視'),tr('Top','俯視'),
].map((text,index) => {
  const button = document.createElement('button')
  button.textContent = text
  button.onclick = () => {
    view = index
    markView()
    draw()
  }
  get('views').append(button)
  return button
})
function markView() {
  viewButtons.forEach((button,index) => button.setAttribute('aria-pressed',String(index===view)))
}
function stop() {
  cancelAnimationFrame(animation)
  get('play').setAttribute('aria-pressed','false')
}
function play() {
  stop()
  get('play').setAttribute('aria-pressed','true')
  const duration = reducedMotion.matches ? 0 : 750
  const hold = reducedMotion.matches ? 850 : 420
  let index = 0
  let started
  function animate(now) {
    started ??= now
    const step = index
    activeAxis = step < 2 ? 'z' : 'x'
    const fraction = duration ? Math.max(0,Math.min(1,(now-started)/duration)) : 1
    const ease = fraction*fraction*(3-2*fraction)
    moving = multiply(poses[step],elementary(step,offsets[step]*ease))
    if (status.textContent !== descriptions[step]) status.textContent = descriptions[step]
    draw()
    if (now-started >= duration+hold) {
      if (++index === offsets.length) {
        stop()
        moving = undefined
        draw()
        status.textContent = tr('The moving frame has reached Fᵢ.','移動框架已到達 Fᵢ。')
        return
      }
      started = now
    }
    animation = requestAnimationFrame(animate)
  }
  animation = requestAnimationFrame(animate)
}
get('play').textContent = tr('Play local moves','播放局部軸變換')
get('play').onclick = play
get('reset').textContent = tr('Reset view','重設視角')
get('reset').onclick = () => {
  stop()
  moving = undefined
  status.textContent = ''
  yaw = defaultYaw
  pitch = defaultPitch
  zoom = 1
  view = 0
  markView()
  draw()
}
plot.onpointerdown = event => {
  if (view) return
  plot.setPointerCapture(event.pointerId)
  drag = [event.clientX,event.clientY]
}
plot.onpointermove = event => {
  if (!drag || view) return
  yaw -= (event.clientX-drag[0])*.012
  pitch = Math.max(-1.48,Math.min(1.48,pitch+(event.clientY-drag[1])*.012))
  drag = [event.clientX,event.clientY]
  draw()
}
plot.onlostpointercapture = () => { drag = undefined }
plot.addEventListener('wheel',event => {
  event.preventDefault()
  zoom = Math.max(.45,Math.min(3,zoom*Math.exp(-Math.sign(event.deltaY)*.13)))
  draw()
},{passive:false})
function setTheme() {
  document.documentElement.classList.toggle('dark',parentRoot ? parentRoot.classList.contains('dark') : scheme.matches)
}
if (parentRoot) new MutationObserver(setTheme).observe(parentRoot,{attributeFilter:['class']})
scheme.addEventListener('change',setTheme)
setTheme()
stop()
markView()
draw()
