<script setup>
defineProps({ lang: { type: String, default: 'en' } })

const base = [300, 255]
const target = [100, 155]
const cases = [
  { elbow: [180, 95], turn: 90, extension: [144, 47], one: [248, 155], two: [103, 104], distance: [191, 228], bLabel: [190, 88] },
  { elbow: [100, 255], turn: -90, extension: [40, 255], one: [192, 280], two: [51, 195], distance: [204, 190], bLabel: [80, 281] },
]

function segment(a, b) { return `M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}` }
function angleArc(center, from, to, radius) {
  const start = Math.atan2(from[1] - center[1], from[0] - center[0])
  const end = Math.atan2(to[1] - center[1], to[0] - center[0])
  const delta = Math.atan2(Math.sin(end - start), Math.cos(end - start))
  const point = a => [center[0] + radius * Math.cos(a), center[1] + radius * Math.sin(a)]
  return `M ${point(start).join(' ')} A ${radius} ${radius} 0 0 ${delta > 0 ? 1 : 0} ${point(start + delta).join(' ')}`
}
function angleLabel(center, from, to, radius) {
  const start = Math.atan2(from[1] - center[1], from[0] - center[0])
  const end = Math.atan2(to[1] - center[1], to[0] - center[0])
  const mid = start + Math.atan2(Math.sin(end - start), Math.cos(end - start)) / 2
  return [center[0] + radius * Math.cos(mid), center[1] + radius * Math.sin(mid)]
}
</script>

<template>
  <figure class="ik-triangle">
    <div class="triangle-pair">
      <svg v-for="item in cases" :key="item.turn" viewBox="0 0 380 320" role="img"
        :aria-label="lang === 'zh' ? `手肘角 ${item.turn} 度嘅平面三角形` : `Planar triangle with elbow angle ${item.turn} degrees`">
        <text x="190" y="25" text-anchor="middle" class="panel-title">q₂ = {{ item.turn > 0 ? '+90°' : '−90°' }}</text>
        <path :d="segment(base, [300, 43])" class="axis" />
        <path :d="segment(base, [15, 255])" class="axis" />
        <text x="309" y="53">+x<tspan baseline-shift="sub" font-size="12">A</tspan></text>
        <text x="15" y="244">+y<tspan baseline-shift="sub" font-size="12">A</tspan></text>
        <path :d="segment(base, target)" class="distance" />
        <path :d="segment(base, item.elbow)" class="link-one" />
        <path :d="segment(item.elbow, target)" class="link-two" />
        <path :d="segment(item.elbow, item.extension)" class="extension" />
        <path :d="angleArc(item.elbow, base, target, 33)" class="angle-inside" />
        <path :d="angleArc(item.elbow, item.extension, target, 29)" class="angle-joint" />
        <path :d="angleArc(base, [300, 43], target, 60)" class="angle-target" />
        <path :d="angleArc(base, item.elbow, target, 91)" class="angle-base" />
        <text :x="angleLabel(base, [300, 43], target, 43)[0]" :y="angleLabel(base, [300, 43], target, 43)[1]" class="label-angle" text-anchor="middle" dominant-baseline="middle">φ</text>
        <text :x="angleLabel(base, item.elbow, target, 108)[0]" :y="angleLabel(base, item.elbow, target, 108)[1]" class="label-angle" text-anchor="middle" dominant-baseline="middle">α</text>
        <text :x="angleLabel(item.elbow, base, target, 49)[0]" :y="angleLabel(item.elbow, base, target, 49)[1]" class="label-angle" text-anchor="middle" dominant-baseline="middle">β</text>
        <text :x="angleLabel(item.elbow, item.extension, target, 47)[0]" :y="angleLabel(item.elbow, item.extension, target, 47)[1]" class="label-angle" text-anchor="middle" dominant-baseline="middle">q₂</text>
        <circle :cx="base[0]" :cy="base[1]" r="5" class="joint" />
        <circle :cx="item.elbow[0]" :cy="item.elbow[1]" r="5" class="joint" />
        <circle :cx="target[0]" :cy="target[1]" r="6" class="target" />
        <text x="309" y="278">A</text>
        <text :x="item.bLabel[0]" :y="item.bLabel[1]">B</text>
        <text x="16" y="177">T (1, 2)</text>
        <text :x="item.one[0]" :y="item.one[1]" class="label-one">L₁ = 2</text>
        <text :x="item.two[0]" :y="item.two[1]" class="label-two">L₂ = 1</text>
        <text :x="item.distance[0]" :y="item.distance[1]" class="label-distance">d = √5</text>
      </svg>
    </div>
    <figcaption v-if="lang === 'zh'">左邊手肘逆時針轉 90°，右邊順時針轉 90°。兩邊嘅內角 β 都係 90°，工具點都喺 (1, 2)。φ 係目標方向角，α 係第一節同目標線之間嘅角。綠色虛線係 d，灰色虛線係第一節嘅延長線。</figcaption>
    <figcaption v-else>The elbow turns 90° anticlockwise on the left and 90° clockwise on the right. Both triangles have β = 90° and reach (1, 2). φ is the target bearing and α is the angle between the first link and the target line. The green dashed line is d. The grey dashed line extends the first link.</figcaption>
  </figure>
</template>

<style scoped>
.ik-triangle { max-width: 800px; margin: 1.4rem auto; }
.triangle-pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.6rem; }
@media (max-width: 600px) { .triangle-pair { grid-template-columns: repeat(2, minmax(260px, 1fr)); overflow-x: auto; } }
.ik-triangle .panel-title { font-weight: 650; }
.ik-triangle svg { display: block; width: 100%; height: auto; background: var(--vp-c-bg-soft); border: 1px solid var(--vp-c-divider); border-radius: 12px; }
.ik-triangle text { fill: var(--vp-c-text-1); font: 17px system-ui, sans-serif; }
.ik-triangle .small-note { font-size: 15px; }
.ik-triangle .axis { fill: none; stroke: var(--vp-c-text-3); stroke-width: 2; }
.ik-triangle .axis-arrow { fill: var(--vp-c-text-3); }
.ik-triangle .link-one { fill: none; stroke: #2563eb; stroke-width: 5; stroke-linecap: round; }
.ik-triangle .link-two { fill: none; stroke: #c2410c; stroke-width: 5; stroke-linecap: round; }
.ik-triangle .distance { fill: none; stroke: #0f766e; stroke-width: 3; stroke-dasharray: 8 6; }
.ik-triangle .extension { fill: none; stroke: var(--vp-c-text-3); stroke-width: 2; stroke-dasharray: 5 5; }
.ik-triangle .angle-target, .ik-triangle .angle-base, .ik-triangle .angle-inside, .ik-triangle .angle-joint { fill: none; stroke: #7c3aed; stroke-width: 2.5; }
.ik-triangle .joint { fill: var(--vp-c-text-1); }
.ik-triangle .target { fill: #0f766e; }
.ik-triangle .label-one { fill: #1d4ed8; }
.ik-triangle .label-two { fill: #9a3412; }
.ik-triangle .label-distance { fill: #0f766e; }
.ik-triangle .label-angle { fill: #6d28d9; font-weight: 650; }
.ik-triangle figcaption { margin-top: 0.45rem; color: var(--vp-c-text-2); font-size: 0.9rem; line-height: 1.5; text-align: center; }
:global(html.dark) .ik-triangle .link-one { stroke: #60a5fa; }
:global(html.dark) .ik-triangle .link-two { stroke: #fb923c; }
:global(html.dark) .ik-triangle .distance { stroke: #2dd4bf; }
:global(html.dark) .ik-triangle .target { fill: #2dd4bf; }
:global(html.dark) .ik-triangle .label-one { fill: #93c5fd; }
:global(html.dark) .ik-triangle .label-two { fill: #fdba74; }
:global(html.dark) .ik-triangle .label-distance { fill: #5eead4; }
:global(html.dark) .ik-triangle .label-angle { fill: #c4b5fd; }
:global(html.dark) .ik-triangle .angle-target,
:global(html.dark) .ik-triangle .angle-base,
:global(html.dark) .ik-triangle .angle-inside,
:global(html.dark) .ik-triangle .angle-joint { stroke: #a78bfa; }
</style>
