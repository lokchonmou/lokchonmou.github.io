<script setup lang="ts">
const props = defineProps<{ lang: 'en' | 'zh', kind: 'shear' | 'camera' }>()
const t = (en: string, zh: string) => props.lang === 'zh' ? zh : en
</script>
<template>
  <figure class="sketch">
    <svg v-if="kind==='shear'" viewBox="0 0 470 280" role="img" :aria-label="t('A rectangle sheared into a parallelogram, then restored by inverse shear','長方形剪切成平行四邊形，再用逆剪切還原')">
      <rect x="1" y="1" width="468" height="278" rx="12" class="bg"/>
      <g class="txt" font-size="19" font-weight="600">
        <text x="114" y="30" text-anchor="middle">{{t('Rectangle','長方形')}}</text>
        <text x="352" y="30" text-anchor="middle">{{t('After shear','剪切後')}}</text>
      </g>
      <g class="grid">
        <path v-for="n in 6" :key="'x'+n" :d="'M'+(20+28*n)+' 55v150 M'+(253+28*n)+' 55v150'"/>
        <path v-for="n in 6" :key="'y'+n" :d="'M20 '+(55+25*n)+'h190 M253 '+(55+25*n)+'h195'"/>
      </g>
      <path d="M36 183H148V113H36Z M274 183H386L414 113H302Z" class="shape"/>
      <g class="dots">
        <circle v-for="(p,i) in [[36,183],[148,183],[148,113],[36,113],[274,183],[386,183],[414,113],[302,113]]" :key="i" :cx="p[0]" :cy="p[1]" r="4"/>
      </g>
      <g class="txt" font-size="17">
        <text x="23" y="200">A</text><text x="148" y="200">B</text><text x="151" y="107">C</text><text x="23" y="107">D</text>
        <text x="261" y="200">A</text><text x="387" y="200">B</text><text x="418" y="110">C</text><text x="288" y="107">D</text>
      </g>
      <path d="M216 128h30l-7 -6m7 6l-7 6 M246 150h-30l7 -6m-7 6l7 6" class="arrow"/>
      <g class="txt" font-size="16" text-anchor="middle">
        <text x="232" y="224">{{t('Shear →','剪切 →')}}</text>
        <text x="232" y="248">{{t('← Inverse shear','← 逆剪切')}}</text>
      </g>
    </svg>
    <svg v-else viewBox="0 0 470 280" role="img" :aria-label="t('Side view of an oblique camera viewing a flat arena','斜角相機望向平坦場地嘅側視圖')">
      <rect x="1" y="1" width="468" height="278" rx="12" class="bg"/>
      <text x="20" y="30" class="txt" font-size="19" font-weight="600">{{t('Side view','側視圖')}}</text>
      <path d="M30 210H435" class="arrow"/>
      <path d="M62 205H363L414 218H110Z" class="shape"/>
      <path d="M325 72L62 205 M325 72L363 205" class="ray"/>
      <g transform="translate(325 65) rotate(-25)">
        <rect x="-24" y="-15" width="48" height="30" rx="5" class="camera"/>
        <path d="M-24 -10l-15 5v10l15 5Z" class="camera"/>
        <circle cx="-32" cy="0" r="3" fill="#60a5fa"/>
      </g>
      <g class="dots"><circle cx="62" cy="205" r="5"/><circle cx="363" cy="205" r="5"/></g>
      <g class="txt" font-size="17">
        <text x="352" y="48">{{t('Camera','相機')}}</text>
        <text x="105" y="247">{{t('Flat arena plane','平面場地')}}</text>
        <text x="51" y="193">A/B</text><text x="366" y="195">C/D</text>
      </g>
    </svg>
    <figcaption v-if="kind==='shear'">{{t('Opposite sides stay parallel.','對邊保持平行。')}}</figcaption>
    <figcaption v-else>{{t('The camera sees the far and near edges at different scales.','相機影到嘅遠邊同近邊比例唔同。')}}</figcaption>
  </figure>
</template>
<style scoped>
.sketch{width:45%;margin:16px auto}.sketch svg{display:block;width:100%;height:auto}
figcaption{text-align:center;font-size:.85rem;color:var(--vp-c-text-2);margin-top:4px}
.bg{fill:#f8fafc;stroke:#cbd5e1}.txt{fill:#172554}.grid{stroke:#cbd5e1;stroke-width:1;fill:none}
.shape{fill:#bfdbfe;fill-opacity:.8;stroke:#2563eb;stroke-width:2.5}.dots{fill:#dc2626}
.arrow{fill:none;stroke:#475569;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}
.ray{fill:none;stroke:#dc2626;stroke-width:2;stroke-dasharray:6 4}
.camera{fill:#475569;stroke:#172554;stroke-width:2}
html.dark .sketch .bg{fill:#1b1d22;stroke:#475569}html.dark .sketch .txt{fill:#e2e8f0}
html.dark .sketch .grid{stroke:#475569}html.dark .sketch .shape{fill:#233952}
html.dark .sketch .arrow{stroke:#cbd5e1}
.sketch text{stroke:none}
@media(max-width:700px){.sketch{width:65%}}
</style>
