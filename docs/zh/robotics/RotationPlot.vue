<script setup>
import { computed, ref, watchEffect } from 'vue'
import { useData } from 'vitepress'

const props = defineProps({
  mode: { type: String, default: 'quarter' },
  locale: { type: String, default: 'zh' },
})

const english = computed(() => props.locale === 'en')
const angle = ref(90)
const transform = ref('scale')
const scale = ref(1.5)
const shear = ref(0.75)
const custom = ref([1, 0, 0, 1])
const canvas = ref(null)
const secondCanvas = ref(null)
const { isDark } = useData()
const colours = computed(() => isDark.value
  ? { background: '#1b1d22', grid: '#3b4554', axis: '#c3ccd9', original: '#9aa9bd', first: '#73b7ff', second: '#f29cdd', third: '#79d5aa', angle: '#ffab64', basis: '#86d8f1' }
  : { background: '#f8fafc', grid: '#dbe3ee', axis: '#46566b', original: '#7c8ba1', first: '#2563eb', second: '#b04aa0', third: '#087f67', angle: '#a54d08', basis: '#177597' })
const isLab = computed(() => props.mode === 'lab')
const isGrid = computed(() => props.mode === 'grid')
const gridMatrix = computed(() => {
  if (transform.value === 'custom') return custom.value
  return transform.value === 'scale' ? [scale.value, 0, 0, 1] : [1, shear.value, 0, 1]
})
const displayedMatrix = computed(() => isGrid.value
  ? gridMatrix.value
  : [cosine.value, -sine.value, sine.value, cosine.value])
const paired = computed(() => props.mode === 'basis')
const radians = computed(() => angle.value * Math.PI / 180)
const cosine = computed(() => Math.cos(radians.value))
const sine = computed(() => Math.sin(radians.value))
const rotated = computed(() => [2 * cosine.value - sine.value, 2 * sine.value + cosine.value])

function format(value) {
  const rounded = isGrid.value ? Number(value.toPrecision(8)) : Math.round(value * 1000) / 1000
  return String(rounded).replace('-', '−')
}

const captions = computed(() => {
  if (props.mode === 'basis') {
    return english.value ? ['Before rotation', 'After 90° anticlockwise'] : ['旋轉前', '逆時針轉 90° 後']
  }
  return []
})

function drawPlot(element, vectors, sweep = 0, grid = null, derivation = false) {
  const ctx = element.getContext('2d')
  const size = 320
  const origin = size / 2
  const largest = grid ? Math.max(1, ...grid.map(Math.abs)) : 1
  const extent = grid
    ? 2 * Math.max(Math.abs(grid[0] / largest) + Math.abs(grid[1] / largest),
      Math.abs(grid[2] / largest) + Math.abs(grid[3] / largest))
    : 0
  const unit = derivation ? 104 : extent > 0 ? Math.min(29, (origin - 15) / extent / largest) : 29
  const axisLimit = derivation ? 1.4 : 5
  const gridStep = derivation ? 0.25 : 1
  const x = value => origin + value * unit
  const y = value => origin - value * unit

  function line(x1, y1, x2, y2) {
    ctx.beginPath()
    ctx.moveTo(x1, y1)
    ctx.lineTo(x2, y2)
    ctx.stroke()
  }

  function head(px, py, direction) {
    ctx.beginPath()
    ctx.moveTo(px, py)
    ctx.lineTo(px - 9 * Math.cos(direction - 0.42), py - 9 * Math.sin(direction - 0.42))
    ctx.lineTo(px - 9 * Math.cos(direction + 0.42), py - 9 * Math.sin(direction + 0.42))
    ctx.closePath()
    ctx.fill()
  }

  ctx.setTransform(2, 0, 0, 2, 0, 0)
  ctx.fillStyle = colours.value.background
  ctx.fillRect(0, 0, size, size)
  ctx.strokeStyle = colours.value.grid
  ctx.lineWidth = 1
  for (let index = -axisLimit + (derivation ? 0.15 : 0); index <= axisLimit; index += gridStep) {
    line(x(index), y(-axisLimit), x(index), y(axisLimit))
    line(x(-axisLimit), y(index), x(axisLimit), y(index))
  }

  if (grid) {
    function drawMesh(matrix, colour, dashed) {
      const [a, b, c, d] = matrix
      const point = (u, v) => [origin + (a * unit * u + b * unit * v), origin - (c * unit * u + d * unit * v)]
      ctx.lineWidth = dashed ? 1.5 : 2
      ctx.strokeStyle = colour
      ctx.setLineDash(dashed ? [4, 4] : [])
      for (let index = -2; index <= 2; index++) {
        if (index === 0 && dashed) continue
        line(...point(index, -2), ...point(index, 2))
        line(...point(-2, index), ...point(2, index))
      }
      ctx.setLineDash([])
    }

    drawMesh([1, 0, 0, 1], colours.value.original, true)
    drawMesh(grid, colours.value.first, false)
  }

  ctx.strokeStyle = ctx.fillStyle = colours.value.axis
  ctx.lineWidth = 1.4
  line(x(-axisLimit), y(0), x(axisLimit), y(0))
  line(x(0), y(-axisLimit), x(0), y(axisLimit))
  head(x(axisLimit), y(0), 0)
  head(x(0), y(axisLimit), -Math.PI / 2)
  ctx.font = '13px system-ui'
  ctx.fillText('x', 307, 153)
  ctx.fillText('y', 169, 23)
  ctx.fillText('O', 166, 177)

  if (derivation) {
    for (const [vx, vy, colour] of vectors) {
      ctx.strokeStyle = colour
      ctx.lineWidth = 1.4
      ctx.setLineDash([4, 4])
      line(x(vx), y(vy), x(vx), y(0))
      line(x(vx), y(vy), x(0), y(vy))
      ctx.setLineDash([])
    }

    const [cos, sin] = vectors[0]
    ctx.fillStyle = vectors[0][2]
    ctx.fillText('cos θ', x(cos) - 16, y(0) + 19)
    ctx.fillText('sin θ', x(0) + 8, y(sin) + 14)
    ctx.fillStyle = vectors[1][2]
    ctx.fillText('−sin θ', x(-sin) - 18, y(0) + 19)
    ctx.fillText('cos θ', x(0) + 8, y(cos) - 4)

    ctx.strokeStyle = ctx.fillStyle = colours.value.angle
    ctx.lineWidth = 1.8
    for (const start of [0, -Math.PI / 2]) {
      const end = start - sweep
      const radius = 37
      ctx.beginPath()
      ctx.arc(origin, origin, radius, start, end, true)
      ctx.stroke()
      head(origin + radius * Math.cos(end), origin + radius * Math.sin(end), end - Math.PI / 2)
      const middle = (start + end) / 2
      ctx.fillText('θ', origin + 45 * Math.cos(middle) - 3, origin + 45 * Math.sin(middle) + 4)
    }
  } else if (sweep !== 0) {
    const start = -Math.atan2(1, 2)
    const end = start - sweep
    const radius = 47
    ctx.strokeStyle = ctx.fillStyle = colours.value.angle
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.arc(origin, origin, radius, start, end, sweep > 0)
    ctx.stroke()
    head(origin + radius * Math.cos(end), origin + radius * Math.sin(end),
      end - Math.sign(sweep) * Math.PI / 2)
  }

  for (const [vx, vy, colour, label] of vectors) {
    const px = x(vx)
    const py = y(vy)
    ctx.strokeStyle = ctx.fillStyle = colour
    ctx.lineWidth = 3
    line(origin, origin, px, py)
    if (vx !== 0 || vy !== 0) head(px, py, Math.atan2(py - origin, px - origin))
    const labelWidth = ctx.measureText(label).width
    const labelX = Math.max(9, Math.min(size - labelWidth - 9, px + (vx < 0 ? -labelWidth - 7 : 7)))
    const labelY = Math.max(15, Math.min(size - 8, py + (vy < 0 ? 17 : -8)))
    ctx.fillText(label, labelX, labelY)
  }
}

watchEffect(() => {
  if (!canvas.value) return
  const { first, second, third, basis } = colours.value
  if (props.mode === 'derivation') {
    const theta = Math.PI / 6
    const cos = Math.cos(theta)
    const sin = Math.sin(theta)
    drawPlot(canvas.value, [[cos, sin, first, 'Ri'], [-sin, cos, third, 'Rj']], theta, null, true)
    return
  }
  if (isGrid.value) {
    const matrix = gridMatrix.value
    const [a, b, c, d] = matrix
    drawPlot(canvas.value, [
      [a, c, third, 'Ai (' + format(a) + ', ' + format(c) + ')'],
      [b, d, third, 'Aj (' + format(b) + ', ' + format(d) + ')'],
    ], 0, matrix)
    return
  }
  if (props.mode === 'basis') {
    drawPlot(canvas.value, [[1, 0, first, 'i (1, 0)'], [0, 1, third, 'j (0, 1)']])
    if (secondCanvas.value) drawPlot(secondCanvas.value, [[0, 1, first, 'Ri (0, 1)'], [-1, 0, third, 'Rj (−1, 0)']])
    return
  }
  const theta = isLab.value ? radians.value : Math.PI / 2
  const [rx, ry] = isLab.value ? rotated.value : [-1, 2]
  const vectors = [[2, 1, first, 'P (2, 1)'], [rx, ry, second, isLab.value ? 'P′' : 'P′ (−1, 2)']]
  if (isLab.value) {
    vectors.unshift([cosine.value, sine.value, basis, 'Ri'], [-sine.value, cosine.value, third, 'Rj'])
  }
  drawPlot(canvas.value, vectors, theta)
})

function updateCustom(index, event) {
  const value = event.target.valueAsNumber
  if (Number.isFinite(value)) custom.value[index] = value
}

const firstAlt = computed(() => {
  if (props.mode === 'derivation') {
    return english.value
      ? 'For an acute anticlockwise angle theta, Ri projects to cos theta on x and sin theta on y. Rj projects to minus sin theta on x and cos theta on y.'
      : '逆時針轉銳角 θ。Ri 在 x、y 軸的投影是 cos θ 和 sin θ。Rj 在 x、y 軸的投影是負 sin θ 和 cos θ。'
  }
  if (isGrid.value) {
    const [a, b, c, d] = gridMatrix.value
    const columns = 'Ai (' + format(a) + ', ' + format(c) + '), Aj (' + format(b) + ', ' + format(d) + ').'
    return (english.value ? 'Original and transformed grids. ' : '原網格及變換後嘅網格。') + columns
  }
  if (isLab.value) {
    const points = 'P(2, 1), P′(' + rotated.value.map(format).join(', ') + ')'
    return (english.value ? 'Rotation plot. ' : '旋轉圖。') + points
  }
  if (props.mode === 'basis') return 'i (1, 0), j (0, 1)'
  return 'P(2, 1) → P′(−1, 2), 90° ↺'
})
</script>

<template>
  <div class="rotation-plot">
    <div v-if="isLab" class="angle-controls">
      <label>
        <span>{{ english ? 'Rotation angle' : '旋轉角度' }} <output>{{ angle }}°</output></span>
        <input v-model.number="angle" type="range" min="-180" max="180" step="1">
      </label>
      <div class="presets">
        <button v-for="preset in [0, 90, 180, -90]" :key="preset" type="button"
          :aria-pressed="angle === preset" @click="angle = preset">
          {{ format(preset) }}°
        </button>
      </div>
    </div>

    <div v-if="isGrid" class="angle-controls">
      <div class="presets" role="group" :aria-label="english ? 'Grid transformation' : '網格變換'">
        <button type="button" :aria-pressed="transform === 'scale'" @click="transform = 'scale'">
          {{ english ? 'Horizontal scaling' : '水平縮放' }}
        </button>
        <button type="button" :aria-pressed="transform === 'shear'" @click="transform = 'shear'">
          {{ english ? 'Horizontal shear' : '水平剪切' }}
        </button>
        <button type="button" :aria-pressed="transform === 'custom'" @click="transform = 'custom'">
          {{ english ? 'Custom matrix' : '自訂矩陣' }}
        </button>
      </div>
      <label v-if="transform === 'scale'">
        <span>{{ english ? 'Scale factor' : '縮放倍數' }} <output>{{ format(scale) }}</output></span>
        <input v-model.number="scale" type="range" min="0.25" max="2" step="0.05">
      </label>
      <label v-else-if="transform === 'shear'">
        <span>{{ english ? 'Shear factor' : '剪切係數' }} <output>{{ format(shear) }}</output></span>
        <input v-model.number="shear" type="range" min="-1.5" max="1.5" step="0.05">
      </label>
      <div v-else class="matrix-editor">
        <span>A =</span>
        <div class="matrix" role="group" :aria-label="english ? 'Edit matrix A' : '輸入矩陣 A'">
          <input v-for="(entry, index) in custom" :key="index" :value="entry" type="number" step="any"
            :aria-label="english ? 'Row ' + (Math.floor(index / 2) + 1) + ', column ' + (index % 2 + 1)
              : '第 ' + (Math.floor(index / 2) + 1) + ' 行、第 ' + (index % 2 + 1) + ' 欄'"
            @input="updateCustom(index, $event)" @blur="$event.target.value = custom[index]">
        </div>
      </div>
    </div>

    <div class="plots" :class="{ paired }">
      <figure>
        <canvas ref="canvas" width="640" height="640" role="img" :aria-label="firstAlt"></canvas>
        <figcaption v-if="paired">{{ captions[0] }}</figcaption>
        <figcaption v-if="isGrid">{{ english ? 'Dashed: original grid. Blue: transformed grid. Green: Ai and Aj, the two columns of A.' : '虛線係原網格，藍線係變換後嘅網格。綠色 Ai 同 Aj 對應矩陣 A 嘅兩欄。' }}</figcaption>
      </figure>
      <figure v-if="paired">
        <canvas ref="secondCanvas" width="640" height="640" role="img"
          aria-label="Ri (0, 1), Rj (−1, 0)"></canvas>
        <figcaption>{{ captions[1] }}</figcaption>
      </figure>
    </div>

    <div v-if="isLab || (isGrid && transform !== 'custom')" class="results" aria-live="polite">
      <span v-if="isLab">P′({{ rotated.map(format).join(', ') }})</span>
      <span>{{ isLab ? 'R =' : 'A =' }}</span>
      <span class="matrix" :aria-label="english ? 'Transformation matrix' : '變換矩陣'">
        <span v-for="(entry, index) in displayedMatrix" :key="index">{{ format(entry) }}</span>
      </span>
    </div>
  </div>
</template>

<style scoped>
.rotation-plot { margin: 1.25rem 0; }
.plots { display: grid; justify-content: center; gap: .75rem; }
.paired { grid-template-columns: repeat(2, minmax(0, 320px)); }
figure { margin: 0; min-width: 0; text-align: center; }
canvas { display: block; width: 100%; max-width: 320px; height: auto; margin-inline: auto; border: 1px solid var(--vp-c-divider); border-radius: 8px; }
figcaption { margin-top: .35rem; font-size: .9rem; color: var(--vp-c-text-2); }
.angle-controls { max-width: 420px; margin: 0 auto .8rem; }
.angle-controls label { display: grid; gap: .25rem; }
output { font-variant-numeric: tabular-nums; font-weight: 600; margin-inline-start: .4rem; }
input { width: 100%; accent-color: var(--vp-c-brand-1); }
.presets, .results { display: flex; justify-content: center; flex-wrap: wrap; align-items: center; gap: .5rem; margin-top: .5rem; }
button { padding: .25rem .65rem; border: 1px solid var(--vp-c-divider); border-radius: 6px; font-variant-numeric: tabular-nums; }
button[aria-pressed="true"] { border-color: var(--vp-c-brand-1); font-weight: 600; }
.matrix { display: grid; grid-template-columns: repeat(2, minmax(3.25rem, auto)); text-align: center; border-inline: 1px solid; border-radius: 3px; font-variant-numeric: tabular-nums; }
.matrix-editor { display: flex; justify-content: center; align-items: center; gap: .5rem; margin-top: .75rem; }
.matrix-editor .matrix { gap: .3rem; padding: .25rem .4rem; grid-template-columns: repeat(2, minmax(0, 5rem)); }
.matrix-editor input { min-width: 0; padding: .25rem .4rem; background: var(--vp-c-bg); border: 1px solid var(--vp-c-divider); border-radius: 4px; }
@media (max-width: 480px) {
  .paired { grid-template-columns: minmax(0, 320px); }
}
</style>
