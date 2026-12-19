<script setup>
import { computed, ref } from 'vue'
import { mathjax } from 'mathjax-full/js/mathjax.js'
import { TeX } from 'mathjax-full/js/input/tex.js'
import { SVG } from 'mathjax-full/js/output/svg.js'
import { liteAdaptor } from 'mathjax-full/js/adaptors/liteAdaptor.js'
import { RegisterHTMLHandler } from 'mathjax-full/js/handlers/html.js'
import 'mathjax-full/js/input/tex/ams/AmsConfiguration.js'

const adaptor = liteAdaptor()
RegisterHTMLHandler(adaptor)
const math = mathjax.document('', {
  InputJax: new TeX({ packages: ['base', 'ams'] }),
  OutputJax: new SVG({ fontCache: 'none' })
})

const props = defineProps({
  mode: { type: String, required: true },
  locale: { type: String, default: 'zh' }
})

const t = (zh, en) => props.locale === 'en' ? en : zh
const operationLabel = (name) => t(name, { 加法: 'Add', 減法: 'Subtract', 純量乘法: 'Scale' }[name])

const referenceForce = 4 * Math.sqrt(3)
const origins = {
  displacement: { ax: 1, ay: 1, bx: 4, by: 5 },
  arithmetic: { ax: 2, ay: 1, bx: -1, by: 2, k: -2 },
  projection: { ax: 6, ay: 2 * Math.sqrt(3), angle: 0 }
}
const values = ref({ ...origins[props.mode] })
const operation = ref('加法')
const fixedLength = ref(true)
const active = ref(null)
const initialBound = { displacement: 8, arithmetic: 8, projection: 12 }[props.mode]
const dragBound = ref(null)
let translation = null
const bound = computed(() => {
  if (dragBound.value !== null) return dragBound.value
  const points = [...handles.value.map(({ at }) => at), ...arrows.value.flatMap(({ from, to }) => [from, to])]
  return Math.max(initialBound, Math.ceil((Math.max(...points.flat().map(Math.abs)) + 1) / 2) * 2)
})
const step = computed(() => Math.max(1, Math.ceil(bound.value / 8)))
const ticks = computed(() => {
  const count = Math.floor(bound.value / step.value)
  return Array.from({ length: 2 * count + 1 }, (_, i) => (i - count) * step.value)
})
const point = (x, y) => [x, y]
const add = ([x, y], [u, v]) => [x + u, y + v]
const scale = ([x, y], k) => [k * x, k * y]
const subtract = (a, b) => add(a, scale(b, -1))
const length = ([x, y]) => Math.hypot(x, y)
const dot = ([x, y], [u, v]) => x * u + y * v
const rounded = (n) => Number(n.toFixed(2)).toString()
const col = (p) => '\\begin{bmatrix}' + p.map(rounded).join('\\\\') + '\\end{bmatrix}'
const relation = (values) => values.some((n) => Math.abs(n - Number(rounded(n))) > 1e-8)
  ? '\\approx ' : '='
const x = (n) => 180 + n * (150 / bound.value)
const y = (n) => 180 - n * (150 / bound.value)
const zero = [0, 0]
const a = computed(() => point(values.value.ax, values.value.ay))
const b = computed(() => point(values.value.bx, values.value.by))
const displacement = computed(() => subtract(b.value, a.value))
const displacementNorm = computed(() => length(displacement.value))
const unitDisplacement = computed(() => displacementNorm.value
  ? scale(displacement.value, 1 / displacementNorm.value)
  : null)
const theta = computed(() => values.value.angle * Math.PI / 180)
const direction = computed(() => point(Math.cos(theta.value), Math.sin(theta.value)))
const projected = computed(() => dot(a.value, direction.value))
const p = computed(() => scale(direction.value, projected.value))
const angleBetween = computed(() => length(a.value)
  ? Math.acos(Math.max(-1, Math.min(1, projected.value / length(a.value)))) * 180 / Math.PI
  : null)
const result = computed(() => {
  switch (operation.value) {
    case '減法': return subtract(a.value, b.value)
    case '純量乘法': return scale(a.value, values.value.k)
    default: return add(a.value, b.value)
  }
})
const marker = (color) => 'url(#vector-' + props.mode + '-' + color + ')'
const colors = { blue: '#2873c8', green: '#008167', orange: '#c45a13' }
const arrows = computed(() => {
  const vectors = (from, to, color, label, dashed = false) => ({ from, to, color, label, dashed })
  switch (props.mode) {
    case 'displacement':
      return [
        vectors(a.value, a.value.map((n, i) => i === 0 ? b.value[0] : n), 'orange', ''),
        vectors([b.value[0], a.value[1]], b.value, 'orange', ''),
        vectors(a.value, b.value, 'blue', 'AB')
      ]
    case 'arithmetic':
      return [
        vectors(zero, a.value, 'blue', 'a'),
        vectors(zero, b.value, 'green', 'b'),
        ...(operation.value === '加法' ? [vectors(a.value, result.value, 'green', 'b', true)] : []),
        operation.value === '減法'
          ? vectors(b.value, a.value, 'orange', 'a − b')
          : vectors(zero, result.value, 'orange', operation.value === '加法' ? 'a + b' : 'ka')
      ]
    case 'projection':
      return [
        vectors(zero, a.value, 'blue', 'F'),
        vectors(zero, p.value, 'orange', '', true),
        vectors(zero, direction.value, 'green', 'û')
      ]

  }
})
const handles = computed(() => ({
  displacement: [{ key: 'a', at: a.value, label: 'A' }, { key: 'b', at: b.value, label: 'B' }],
  arithmetic: [{ key: 'a', at: a.value, label: 'a' }, { key: 'b', at: b.value, label: 'b' }],
  projection: [{ key: 'a', at: a.value, label: 'F' }, { key: 'angle', at: scale(direction.value, 11), label: t('方向', 'Direction') }]
})[props.mode])
const formulas = computed(() => {
  if (props.mode === 'displacement') {
    const delta = displacement.value
    return [
      [t('起點與終點', 'Start and end'), 'A(' + a.value.join(',') + ')\\qquad B(' + b.value.join(',') + ')'],
      [t('位移', 'Displacement (位移)'), '\\overrightarrow{AB}=' + col(b.value) + '-' + col(a.value) + '=' + col(delta)],
      [t('模／直線距離', 'Displacement magnitude (位移向量的模)'), '\\lvert\\overrightarrow{AB}\\rvert=' + rounded(displacementNorm.value) + '\\,\\mathrm{m}'],
      ...(unitDisplacement.value ? [[t('單位向量', 'Unit vector (單位向量)'), '\\hat{u}=' + col(unitDisplacement.value)]] : [])
    ]
  }
  if (props.mode === 'arithmetic') {
    const expression = { 加法: '\\vec{a}+\\vec{b}', 減法: '\\vec{a}-\\vec{b}', 純量乘法: 'k\\vec{a}' }[operation.value]
    return [
      [t('輸入向量', 'Input vectors'), '\\vec{a}=' + col(a.value) + '\\quad\\vec{b}=' + col(b.value)],
      [operationLabel(operation.value), expression + '=' + col(result.value)]
    ]
  }
  if (props.mode === 'projection') {
    return [
      [t('力與單位方向', 'Force and unit direction'), '\\vec{F}' + relation(a.value) + col(a.value) + '\\,\\mathrm{N}\\quad\\hat{u}' + relation(direction.value) + col(direction.value)],
      [t('帶符號投影', 'Signed projection (帶符號投影)'), '\\vec{F}\\cdot\\hat{u}' + relation([projected.value]) + rounded(projected.value) + '\\,\\mathrm{N}'],
      [t('沿該方向移動 3 m 的功', 'Work done over 3 m'), 'W' + relation([3 * projected.value]) + rounded(3 * projected.value) + '\\,\\mathrm{J}']
    ]
  }

})
const rendered = computed(() => formulas.value.map(([label, tex]) => ({
  label,
  svg: adaptor.outerHTML(math.convert(tex, { display: false }))
})))

function reset() {
  values.value = { ...origins[props.mode] }
  operation.value = '加法'
  fixedLength.value = true
}

function setForce(degrees) {
  const radians = degrees * Math.PI / 180
  values.value.ax = referenceForce * Math.cos(radians)
  values.value.ay = referenceForce * Math.sin(radians)
}

function moveHandle(key, target) {
  if (key === 'angle' || (props.mode === 'projection' && fixedLength.value)) {
    const [x, y] = target
    const degrees = Math.atan2(y, x) * 180 / Math.PI
    if (key === 'angle') values.value.angle = Math.round(degrees)
    else setForce(degrees)
    return
  }
  values.value[key + 'x'] = Math.round(target[0])
  values.value[key + 'y'] = Math.round(target[1])
}

function moveDisplacement(fromA, fromB, offset) {
  const [ax, ay] = add(fromA, offset)
  const [bx, by] = add(fromB, offset)
  values.value = { ax, ay, bx, by }
}

function startDrag(event, key) {
  dragBound.value = bound.value
  active.value = key
  translation = key === 'body' ? { start: [event.clientX, event.clientY], a: a.value, b: b.value } : null
  event.currentTarget.setPointerCapture(event.pointerId)
}

function stopDrag() {
  active.value = null
  dragBound.value = null
  translation = null
}

function drag(event) {
  if (!active.value) return
  const matrix = event.currentTarget.getScreenCTM()
  if (!matrix) return
  const inverse = matrix.inverse()
  const cursor = new DOMPoint(event.clientX, event.clientY).matrixTransform(inverse)
  if (translation) {
    const start = new DOMPoint(...translation.start).matrixTransform(inverse)
    const [dx, dy] = [(cursor.x - start.x) * bound.value / 150, (start.y - cursor.y) * bound.value / 150]
    moveDisplacement(translation.a, translation.b, [Math.round(dx), Math.round(dy)])
    return
  }
  const inFrame = (n) => Math.max(-bound.value, Math.min(bound.value, n))
  moveHandle(active.value, [
    inFrame((cursor.x - x(0)) * bound.value / 150),
    inFrame((y(0) - cursor.y) * bound.value / 150)
  ])
}

function nudge(event, handle) {
  const offsets = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }
  const offset = offsets[event.key]
  if (!offset) return
  event.preventDefault()
  if (handle.key === 'body') moveDisplacement(a.value, b.value, offset)
  else moveHandle(handle.key, add(handle.at, offset))
}
</script>

<template>
  <div class="vector-lab">
    <div class="lab-buttons">
      <template v-if="mode === 'arithmetic'">
        <button v-for="name in ['加法', '減法', '純量乘法']" :key="name" type="button"
          :aria-pressed="operation === name" @click="operation = name">{{ operationLabel(name) }}</button>
      </template>
      <template v-if="mode === 'projection'">
        <button type="button" @click="setForce(values.angle)">{{ t('同向', 'Same direction') }}</button>
        <button type="button" @click="setForce(values.angle + 90)">{{ t('垂直', 'Perpendicular') }}</button>
        <button type="button" @click="setForce(values.angle + 180)">{{ t('反向', 'Opposite') }}</button>
      </template>
      <button type="button" @click="reset">{{ t('重設', 'Reset') }}</button>
    </div>
    <div class="lab-content">
      <svg viewBox="0 0 360 360" role="group" :aria-label="{
        displacement: t('座標格顯示由 A 指向 B 的位移和分量', 'Grid showing the displacement and its components from A to B'),
        arithmetic: t('座標格顯示兩個向量和運算結果', 'Grid showing two vectors and their result'),
        projection: t('座標格顯示力向量及其投影', 'Grid showing a force vector and its projection')
      }[mode]" @pointermove="drag" @pointerup="stopDrag" @pointercancel="stopDrag" @lostpointercapture="stopDrag">
        <defs>
          <marker v-for="(fill, color) in colors" :id="'vector-' + mode + '-' + color"
            :key="color" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0 0L6 3L0 6Z" :fill="fill" />
          </marker>
        </defs>
        <g v-for="tick in ticks" :key="tick" aria-hidden="true">
          <path :d="'M' + x(tick) + ' 30V330 M30 ' + y(tick) + 'H330'"
            :class="tick === 0 ? 'axis' : 'gridline'" />
          <template v-if="tick !== 0 && (step > 1 || tick % 2 === 0)">
            <text :x="x(tick)" y="196" text-anchor="middle">{{ tick }}</text>
            <text x="175" :y="y(tick) - 4" text-anchor="end">{{ tick }}</text>
          </template>
        </g>
        <text x="338" y="185">x</text>
        <text x="184" y="24">y</text>
        <text x="171" y="196">O</text>
        <template v-if="mode === 'projection'">
          <line :x1="x(-11 * direction[0])" :y1="y(-11 * direction[1])"
            :x2="x(11 * direction[0])" :y2="y(11 * direction[1])" class="guide" />
          <line :x1="x(a[0])" :y1="y(a[1])" :x2="x(p[0])" :y2="y(p[1])" class="guide" />
          <circle :cx="x(p[0])" :cy="y(p[1])" r="3.5" :fill="colors.orange" />
        </template>
        <g v-for="(arrow, index) in arrows" :key="index">
          <template v-if="length(subtract(arrow.to, arrow.from)) > 0.005">
            <line :x1="x(arrow.from[0])" :y1="y(arrow.from[1])"
              :x2="x(arrow.to[0])" :y2="y(arrow.to[1])" :stroke="colors[arrow.color]"
               :stroke-width="mode === 'displacement' && arrow.color === 'blue' ? 3.8 : 2.5"
              :stroke-dasharray="arrow.dashed ? '5 4' : undefined"
              :marker-end="marker(arrow.color)" />
            <text v-if="arrow.label" :x="x((arrow.from[0] + arrow.to[0]) / 2) + 5"
              :y="y((arrow.from[1] + arrow.to[1]) / 2) - 7" class="vector-label">{{ arrow.label }}</text>
          </template>
        </g>
        <line v-if="mode === 'displacement' && unitDisplacement"
          class="vector-body" :x1="x(a[0])" :y1="y(a[1])" :x2="x(b[0])" :y2="y(b[1])"
          tabindex="0" role="button" :aria-label="t('整支位移向量：拖動或用方向鍵平移', 'Whole displacement vector: drag or use arrow keys to move it')"
          @pointerdown.prevent="startDrag($event, 'body')" @keydown="nudge($event, { key: 'body' })" />
        <g v-for="handle in handles" :key="handle.key">
          <circle :cx="x(handle.at[0])" :cy="y(handle.at[1])"  :r="mode === 'displacement' ? 4 : 8" tabindex="0" role="button" :aria-label="handle.label + t('：用方向鍵移動', ': move with arrow keys')"
            class="handle" :class="{ 'endpoint-small': mode === 'displacement' }" @pointerdown.prevent="startDrag($event, handle.key)" @keydown="nudge($event, handle)" />
          <text :x="x(handle.at[0]) + 8" :y="y(handle.at[1]) - 9" class="vector-label">{{ handle.label }}</text>
        </g>
      </svg>
      <div class="lab-readout">
        <div v-for="{ label, svg } in rendered" :key="label" class="lab-equation">
          <p>{{ label }}</p>
          <div class="lab-math" v-html="svg"></div>
        </div>
        <p v-if="mode === 'displacement'" class="lab-note">
          <template v-if="unitDisplacement">{{ t('紅線表示位移向量嘅長度。', 'The red line shows the magnitude of the displacement.') }}</template>
          <template v-else>{{ t('兩點重合。零向量沒有對應的單位向量。', 'The points meet. The zero vector has no unit vector.') }}</template>
        </p>
        <p v-if="mode === 'projection'" class="lab-note">
          {{ t('夾角', 'Angle') }} {{ angleBetween === null ? t('無指定方向', 'No set direction') : rounded(angleBetween) + '°' }}
        </p>
        <label v-if="mode === 'projection'" class="lab-option">
          <input v-model="fixedLength" type="checkbox"> {{ t('固定拉力大小', 'Keep the force the same size') }}
        </label>
        <div v-if="mode === 'arithmetic' && operation === '純量乘法'" class="lab-stepper">
          <button type="button" :aria-label="t('倍數減一', 'Decrease scale by one')" @click="values.k--">−</button>
          <span>k = {{ values.k }}</span>
          <button type="button" :aria-label="t('倍數加一', 'Increase scale by one')" @click="values.k++">+</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.vector-lab {
  margin: 1.25rem 0 1.75rem;
  padding: clamp(0.8rem, 2vw, 1.1rem);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg);
}
.lab-buttons { display: flex; flex-wrap: wrap; gap: 0.35rem; margin-bottom: 0.65rem; }
.lab-buttons button, .lab-stepper button {
  padding: 0.2rem 0.65rem; border-radius: 5px; color: var(--vp-c-text-2); font-size: 0.875rem;
}
.lab-buttons button:hover, .lab-stepper button:hover { background: var(--vp-c-bg-soft); color: var(--vp-c-text-1); }
.lab-buttons button[aria-pressed="true"] { background: var(--vp-c-bg-soft); color: var(--vp-c-brand-1); font-weight: 650; }
.lab-buttons > button:last-child { margin-left: auto; }
.lab-content { display: grid; grid-template-columns: minmax(0, 1.12fr) minmax(0, 1fr); align-items: center; gap: 1rem; }
.lab-content > svg { display: block; width: 100%; border-radius: 8px; background: var(--vp-c-bg-soft); }
.lab-content > svg text { fill: var(--vp-c-text-2); font-size: 10px; pointer-events: none; }
.lab-content > svg .vector-label { font-size: 12px; font-weight: 650; paint-order: stroke; stroke: var(--vp-c-bg-soft); stroke-width: 3px; }
.gridline { stroke: var(--vp-c-divider); stroke-width: 0.65; }
.axis, .guide { stroke: var(--vp-c-text-3); }
.guide { stroke-dasharray: 4 4; }
.handle { fill: var(--vp-c-bg); stroke: var(--vp-c-brand-1); stroke-width: 1.5; cursor: grab; touch-action: none; }
.handle:hover, .handle:focus-visible { fill: var(--vp-c-brand-soft); stroke-width: 3; outline: none; }
.handle:active { cursor: grabbing; }
.endpoint-small { fill: #2873c8; stroke: var(--vp-c-bg); }
.vector-body { stroke: transparent; stroke-width: 16px; cursor: grab; touch-action: none; }
.vector-body:active { cursor: grabbing; }
.vector-body:focus-visible { stroke: #2873c840; outline: none; }
.norm-guide line, .norm-guide path { stroke: #c13f42; stroke-width: 2; }
.lab-content > svg .norm-guide text { fill: #c13f42; font-weight: 650; }
.lab-readout { min-width: 0; }
.lab-equation { padding: 0.5rem 0; border-bottom: 1px solid var(--vp-c-divider); }
.lab-equation > p, .lab-note { margin: 0 0 0.15rem; color: var(--vp-c-text-2); font-size: 0.8rem; line-height: 1.4; }
.lab-math { overflow-x: auto; padding-block: 0.35rem; line-height: 1; }
.lab-math :deep(mjx-container) { display: inline-block; }
.lab-note { margin-top: 0.6rem; }
.lab-option, .lab-stepper { display: flex; align-items: center; gap: 0.45rem; margin-top: 0.55rem; font-size: 0.85rem; }
.lab-option input { appearance: auto; accent-color: var(--vp-c-brand-1); }
.lab-stepper button { border: 1px solid var(--vp-c-divider); }
@media (max-width: 640px) {
  .lab-content { grid-template-columns: minmax(0, 1fr); gap: 0.45rem; }
}
</style>
