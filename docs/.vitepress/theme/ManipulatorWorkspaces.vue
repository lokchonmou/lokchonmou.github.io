<script setup lang="ts">
defineProps<{ lang: 'en' | 'zh' }>()
const items = [
  { id:'cart', en:'Cartesian', zh:'直角座標式', code:'PPP', enShape:'Box', zhShape:'長方體' },
  { id:'cyl', en:'Cylindrical', zh:'圓柱式', code:'RPP', enShape:'Cylindrical region', zhShape:'圓柱形區域' },
  { id:'polar', en:'Spherical / polar', zh:'球座標式', code:'RRP', enShape:'Spherical sector', zhShape:'球殼扇區' },
  { id:'scara', en:'SCARA', zh:'SCARA', code:'RRPR', enShape:'Annular region', zhShape:'環狀區域' },
  { id:'art', en:'Articulated', zh:'多關節式', code:'6R', enShape:'Irregular reach', zhShape:'不規則可達區' },
  { id:'delta', en:'Delta', zh:'Delta 並聯式', code:'', enShape:'Below the base', zhShape:'底座下方區域' }
]
</script>
<template>
  <figure class="workspaces">
    <div class="cards">
      <div v-for="item in items" :key="item.id" class="card">
        <strong>{{lang==='zh'?item.zh:item.en}} <span v-if="item.code">· {{item.code}}</span></strong>
        <svg viewBox="0 0 220 145" role="img" :aria-label="lang==='zh'?item.zhShape:item.enShape">
          <g v-if="item.id==='cart'">
            <path d="M35 56L135 56L177 32L77 32Z M35 56V119L135 119V56 M135 119L177 95V32 M35 119L77 95H177 M77 95V32" class="volume"/>
            <path d="M48 110L146 110M48 110L88 88M48 110V49" class="link"/>
            <path d="M94 103V57H143" class="link"/><rect x="133" y="51" width="15" height="13" class="joint"/>
          </g>
          <g v-else-if="item.id==='cyl'">
            <path d="M45 48V105A65 19 0 0 0 175 105V48Z" class="volume"/>
            <ellipse cx="110" cy="48" rx="65" ry="19" class="volume"/>
            <path d="M110 114V59L156 46" class="link"/><rect x="149" y="39" width="15" height="13" class="joint"/>
          </g>
          <g v-else-if="item.id==='polar'">
            <path d="M43 112Q44 28 123 20Q180 28 181 97Q120 132 43 112Z" class="volume"/>
            <path d="M43 112Q106 77 181 97M123 20Q116 68 43 112" class="dash"/>
            <path d="M74 114L105 76L154 50" class="link"/><circle cx="105" cy="76" r="6" class="joint"/>
          </g>
          <g v-else-if="item.id==='scara'">
            <path d="M37 54V95A73 24 0 0 0 183 95V54Z" class="volume"/>
            <path d="M37 54A73 24 0 1 0 183 54A73 24 0 1 0 37 54 M86 54A24 8 0 1 0 134 54A24 8 0 1 0 86 54" fill-rule="evenodd" class="volume"/>
            <path d="M78 109V66L115 50L153 60V91" class="link"/><circle cx="115" cy="50" r="6" class="joint"/>
          </g>
          <g v-else-if="item.id==='art'">
            <path d="M38 91Q30 42 73 24Q121 4 162 39Q194 70 178 110Q147 131 87 122Q49 117 38 91Z" class="volume"/>
            <path d="M38 91Q103 115 178 110M73 24Q120 54 87 122" class="dash"/>
            <path d="M86 119L84 88L114 53L150 72L163 53" class="link"/>
            <g class="joint"><circle cx="84" cy="88" r="6"/><circle cx="114" cy="53" r="6"/><circle cx="150" cy="72" r="6"/></g>
          </g>
          <g v-else>
            <path d="M42 89Q50 69 110 65Q170 69 178 89L166 111Q110 133 54 111Z" class="volume"/>
            <ellipse cx="110" cy="91" rx="68" ry="20" class="dash"/>
            <path d="M48 23H172M58 25L72 52L101 67M110 25V49L110 67M162 25L148 52L119 67" class="link"/>
            <rect x="99" y="64" width="22" height="7" class="joint"/>
          </g>
        </svg>
        <small>{{lang==='zh'?item.zhShape:item.enShape}}</small>
      </div>
    </div>
    <figcaption>{{lang==='zh'?'典型構型及位置工作空間示意，實際範圍視尺寸同關節限位而定。':'Typical structures and position workspaces. Actual reach depends on link sizes and joint limits.'}}</figcaption>
  </figure>
</template>
<style scoped>
.workspaces{margin:18px 0}.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}
.card{border:1px solid var(--vp-c-divider);border-radius:10px;padding:8px;text-align:center;background:#f8fafc;color:#172554}
.card strong,.card small{display:block}.card strong{font-size:.9rem;line-height:1.3}.card small{font-size:.8rem}
.card svg{display:block;width:100%;height:auto}
.volume{fill:#bfdbfe;fill-opacity:.75;stroke:#3b82f6;stroke-width:1.5}
.dash{fill:none;stroke:#64748b;stroke-width:1.3;stroke-dasharray:4 3}
.link{fill:none;stroke:#2563eb;stroke-width:6;stroke-linecap:round;stroke-linejoin:round}
.joint{fill:#f59e0b;stroke:#92400e;stroke-width:1}
html.dark .card{background:#1b1d22;color:#e2e8f0}
html.dark .volume{fill:#233952;stroke:#60a5fa}
html.dark .link{stroke:#60a5fa}
html.dark .dash{stroke:#94a3b8}
figcaption{text-align:center;font-size:.85rem;color:var(--vp-c-text-2);margin-top:5px}
@media(max-width:600px){.cards{grid-template-columns:repeat(2,minmax(0,1fr))}}
</style>
