<script setup lang="ts">
import { computed, ref } from 'vue'
const props = defineProps<{ lang: 'en' | 'zh' }>()
const t = (en: string, zh: string) => props.lang === 'zh' ? zh : en
const svg = ref<SVGSVGElement | null>(null)
const u = ref(350)
const v = ref(200)
const dragging = ref(false)
const world = computed(() => ({
  x: (1200*u.value - 600*v.value - 60000)/(500-v.value),
  y: (360000-1200*v.value)/(500-v.value)
}))
const pixel = (x: number, y: number) => {
  const pv = (360000-500*y)/(1200-y)
  return [(x*(500-pv)+600*pv+60000)/1200, pv]
}
const left = (pu: number, pv: number) => [20+.6*pu, 55+.6*pv]
const right = (x: number, y: number) => [440+350*x/1200, 95+175*(600-y)/600]
const grid = [
  ...[300,600,900].map(x => [pixel(x,0),pixel(x,600)]),
  ...[150,300,450].map(y => [pixel(0,y),pixel(1200,y)])
].map(line => line.map(p => left(p[0],p[1]).join(',')).join(' '))
const corners = [
  {name:'A',u:100,v:100,x:0,y:600},
  {name:'B',u:500,v:100,x:1200,y:600},
  {name:'C',u:400,v:300,x:1200,y:0},
  {name:'D',u:200,v:300,x:0,y:0}
]
const lp = computed(() => left(u.value,v.value))
const rp = computed(() => right(world.value.x,world.value.y))
function setPoint(pu: number, pv: number) {
  if (!Number.isFinite(pu) || !Number.isFinite(pv)) return
  const nv = Math.max(100,Math.min(300,Math.round(pv)))
  v.value = nv
  u.value = Math.max(Math.ceil(50+nv/2),Math.min(Math.floor(550-nv/2),Math.round(pu)))
}
function move(e: PointerEvent) {
  if (!dragging.value || !svg.value) return
  const m = svg.value.getScreenCTM()
  if (!m) return
  const p = new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse())
  setPoint((p.x-20)/.6,(p.y-55)/.6)
}
function start(e: PointerEvent) {
  if (!svg.value) return
  dragging.value = true
  svg.value.setPointerCapture(e.pointerId)
  move(e)
}
function stop() { dragging.value = false }
function key(e: KeyboardEvent) {
  const delta: Record<string,number[]> = {ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}
  if (!delta[e.key]) return
  e.preventDefault()
  const [dx,dy] = delta[e.key]
  setPoint(u.value+dx*(e.shiftKey?10:1),v.value+dy*(e.shiftKey?10:1))
}
function changeU(e: Event) { setPoint(Number((e.target as HTMLInputElement).value),v.value) }
function changeV(e: Event) { setPoint(u.value,Number((e.target as HTMLInputElement).value)) }
const fmt = (n: number) => Number(n.toFixed(1)).toString()
</script>
<template>
  <div class="lab">
    <p class="hint">{{ t('Drag the red point in the camera image. The same point moves on the arena. Arrow keys also work when the red point is focused.','喺相機影像拖動紅點，場地上嘅同一點會同步移動。亦可先聚焦紅點，再用方向鍵微調。') }}</p>
    <svg ref="svg" viewBox="0 0 810 320" role="group" :aria-label="t('Interactive camera and arena coordinates','互動相機及場地座標')" @pointermove="move" @pointerup="stop" @pointercancel="stop">
      <rect x="12" y="42" width="376" height="260" rx="8" class="panel"/>
      <rect x="428" y="42" width="374" height="260" rx="8" class="panel"/>
      <g class="heading">
        <text x="20" y="26">{{ t('Camera image · px','相機影像 · px') }}</text>
        <text x="440" y="26">{{ t('Arena top view · mm','場地俯視 · mm') }}</text>
      </g>
      <path d="M28 63h28m-28 0v28" class="axis"/>
      <g class="small"><text x="59" y="67">u</text><text x="23" y="104">v</text></g>
      <polygon points="80,115 320,115 260,235 140,235" class="field" @pointerdown.prevent="start"/>
      <polyline v-for="(g,i) in grid" :key="i" :points="g" class="grid"/>
      <rect x="440" y="95" width="350" height="175" class="field"/>
      <path d="M527.5 95v175 M615 95v175 M702.5 95v175 M440 138.75h350 M440 182.5h350 M440 226.25h350" class="grid"/>
      <g v-for="c in corners" :key="c.name">
        <circle :cx="left(c.u,c.v)[0]" :cy="left(c.u,c.v)[1]" r="4" class="corner"/>
        <text :x="left(c.u,c.v)[0]+(c.name==='A'||c.name==='D'?-9:9)" :y="left(c.u,c.v)[1]+(c.name==='A'||c.name==='B'?-8:15)" class="small" text-anchor="middle">{{c.name}}</text>
        <circle :cx="right(c.x,c.y)[0]" :cy="right(c.x,c.y)[1]" r="4" class="corner"/>
        <text :x="right(c.x,c.y)[0]+(c.name==='A'||c.name==='D'?8:-8)" :y="right(c.x,c.y)[1]+(c.name==='A'||c.name==='B'?-8:16)" class="small" text-anchor="middle">{{c.name}}</text>
      </g>
      <path :d="'M'+lp[0]+' '+lp[1]+'V235 H140'" class="guide"/>
      <path :d="'M'+rp[0]+' '+rp[1]+'V270 H440'" class="guide"/>
      <circle :cx="lp[0]" :cy="lp[1]" r="12" class="hit" @pointerdown.prevent="start"/>
      <circle :cx="lp[0]" :cy="lp[1]" r="6" class="point" tabindex="0" role="button" :aria-label="t('Move red point with arrow keys','用方向鍵移動紅點')" @keydown="key" @pointerdown.prevent="start"/>
      <circle :cx="rp[0]" :cy="rp[1]" r="6" class="point"/>
      <text x="440" y="290" class="small">O · X →</text>
      <text x="440" y="85" class="small">Y ↑</text>
      <text x="20" y="290" class="small">P ({{u}}, {{v}}) px</text>
      <text x="600" y="290" class="small">P ({{fmt(world.x)}}, {{fmt(world.y)}}) mm</text>
    </svg>
    <div class="controls">
      <label>u (px) <input type="number" :value="u" @change="changeU"></label>
      <label>v (px) <input type="number" :value="v" min="100" max="300" @change="changeV"></label>
      <button type="button" @click="setPoint(350,200)">{{ t('Reset','重設') }}</button>
    </div>
  </div>
</template>
<style scoped>
.lab{border:1px solid var(--vp-c-divider);border-radius:12px;padding:12px;margin:16px 0}
.hint{font-size:.9rem;margin:0 0 8px}
svg{width:100%;height:auto;display:block;touch-action:none}
.panel{fill:var(--plot-bg);stroke:var(--plot-border)}
.field{fill:var(--plot-field);stroke:#4285dd;stroke-width:2;cursor:crosshair}
.grid{fill:none;stroke:#649add;stroke-width:1;opacity:.75;pointer-events:none}
.axis{stroke:var(--plot-text);stroke-width:1.5;fill:none}
.heading{font-size:17px;font-weight:650;fill:var(--plot-text)}
.small{font-size:13px;fill:var(--plot-text);pointer-events:none}
.corner{fill:#2563eb;stroke:white;stroke-width:1.5;pointer-events:none}
.guide{stroke:#e65c50;stroke-dasharray:4 4;fill:none;pointer-events:none}
.point{fill:#dc2626;stroke:white;stroke-width:2;cursor:grab}
svg text{stroke:none}
.point:focus{outline:2px solid #f97316}
.hit{fill:transparent;cursor:grab}
.controls{display:flex;gap:12px;flex-wrap:wrap;align-items:center;font-size:.9rem}
input{width:5.5em;border:1px solid var(--vp-c-divider);border-radius:5px;padding:3px 6px;background:var(--vp-c-bg);color:var(--vp-c-text-1)}
button{border:1px solid var(--vp-c-divider);border-radius:6px;padding:3px 10px}
.lab{--plot-bg:#f8fafc;--plot-border:#cbd5e1;--plot-field:#dbeafe;--plot-text:#172554}
html.dark .lab{--plot-bg:#1b1d22;--plot-border:#475569;--plot-field:#233952;--plot-text:#e2e8f0}
</style>
