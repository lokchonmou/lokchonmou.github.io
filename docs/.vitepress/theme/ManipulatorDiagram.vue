<script setup lang="ts">
defineProps<{ lang: 'en' | 'zh', kind: 'parts' | 'joints' | 'dof' | 'chains' | 'workspace' | 'six' }>()
const t = (lang: 'en' | 'zh', en: string, zh: string) => lang === 'zh' ? zh : en
</script>
<template>
  <figure class="manip-figure">
    <svg v-if="kind==='parts'" viewBox="0 0 480 270" role="img" :aria-label="t(lang,'Parts of a robot arm','機械臂各部分')">
      <rect x="1" y="1" width="478" height="268" rx="12" class="canvas"/>
      <path d="M37 235H440" class="ground"/>
      <path d="M84 231H154L146 210H92Z" class="base"/>
      <path d="M119 208L172 116L292 73L352 120" class="arm"/>
      <path d="M119 208L172 116L292 73L352 120" class="armCore"/>
      <g class="joint"><circle cx="119" cy="208" r="12"/><circle cx="172" cy="116" r="12"/><circle cx="292" cy="73" r="12"/><circle cx="352" cy="120" r="9"/></g>
      <path d="M354 120l21 16 12-10m-12 10l-1 17" class="tool"/>
      <circle cx="387" cy="126" r="5" class="accent"/>
      <g class="leader"><path d="M74 248L100 226"/><path d="M92 101L148 145"/><path d="M174 87V103"/><path d="M399 166L377 145"/><path d="M405 91L389 121"/></g>
      <g class="label">
        <text x="38" y="257">{{t(lang,'Base','底座')}}</text>
        <text x="49" y="95">{{t(lang,'Link','連桿')}}</text>
        <text x="155" y="80">{{t(lang,'Joint','關節')}}</text>
        <text x="307" y="183">{{t(lang,'End-effector','末端執行器')}}</text>
        <text x="400" y="84">TCP</text>
      </g>
    </svg>
    <svg v-else-if="kind==='joints'" viewBox="0 0 480 235" role="img" :aria-label="t(lang,'Revolute and prismatic joints','轉動同移動關節')">
      <rect x="1" y="1" width="478" height="233" rx="12" class="canvas"/>
      <path d="M240 18V217" class="ground"/>
      <g class="label" text-anchor="middle"><text x="120" y="30">{{t(lang,'Revolute · R','轉動 · R')}}</text><text x="360" y="30">{{t(lang,'Prismatic · P','移動 · P')}}</text></g>
      <path d="M56 181H119L152 95" class="arm"/><path d="M56 181H119L152 95" class="armCore"/>
      <circle cx="119" cy="181" r="12" class="joint"/>
      <path d="M79 157A47 47 0 0 1 153 146" class="motion"/><path d="M142 145l13 2-4-13" class="motion"/>
      <rect x="270" y="147" width="151" height="27" rx="4" class="base"/>
      <rect x="320" y="140" width="40" height="41" rx="5" class="joint"/>
      <path d="M340 140V101H409" class="tool"/>
      <path d="M285 81H420m-12-8 12 8-12 8m-111-16-12 8 12 8" class="motion"/>
      <g class="label" text-anchor="middle"><text x="120" y="214">{{t(lang,'Turn about an axis','繞軸轉動')}}</text><text x="360" y="214">{{t(lang,'Slide along an axis','沿軸滑動')}}</text></g>
    </svg>
    <svg v-else-if="kind==='six'" viewBox="0 0 480 245" role="img" :aria-label="t(lang,'Schematic six-revolute-joint arm','六個轉動關節嘅機械臂示意')">
      <rect x="1" y="1" width="478" height="243" rx="12" class="canvas"/>
      <path d="M38 219H440" class="ground"/>
      <path d="M68 216H145L137 198H77Z" class="base"/>
      <path d="M107 196L107 163L169 91L258 65L320 94L362 108" class="arm"/>
      <path d="M107 196L107 163L169 91L258 65L320 94L362 108" class="armCore"/>
      <g class="joint"><circle v-for="(p,i) in [[107,196],[107,163],[169,91],[258,65],[320,94],[362,108]]" :key="i" :cx="p[0]" :cy="p[1]" r="9"/></g>
      <path d="M363 108l23 12 13-8m-13 8 2 14" class="tool"/>
      <g class="label"><text x="85" y="199">1</text><text x="82" y="160">2</text><text x="151" y="76">3</text><text x="252" y="47">4</text><text x="318" y="76">5</text><text x="363" y="94">6</text></g>
      <text x="240" y="236" class="small" text-anchor="middle">{{t(lang,'Six revolute joints · schematic side view','六個轉動關節 · 側視示意')}}</text>
    </svg>
    <svg v-else-if="kind==='dof'" viewBox="0 0 480 245" role="img" :aria-label="t(lang,'A planar pose has x, y and angle','平面位姿有 x、y 同角度')">
      <rect x="1" y="1" width="478" height="243" rx="12" class="canvas"/>
      <g class="gridLines"><path v-for="n in 10" :key="'v'+n" :d="'M'+(30+n*38)+' 32V211'"/><path v-for="n in 5" :key="'h'+n" :d="'M30 '+(32+n*35)+'H440'"/></g>
      <path d="M52 204H433l-10-6m10 6-10 6M52 204V34l-6 10m6-10 6 10" class="axis"/>
      <path d="M52 204H235V99" class="guide"/>
      <g transform="translate(235 99) rotate(-28)"><rect x="-45" y="-17" width="90" height="34" rx="5" class="base"/><path d="M0 0H53l-10-6m10 6-10 6" class="motion"/></g>
      <circle cx="235" cy="99" r="5" class="accent"/>
      <path d="M235 147A48 48 0 0 0 277 76" class="motion"/>
      <g class="label"><text x="437" y="209">x</text><text x="43" y="26">y</text><text x="38" y="224">O</text><text x="140" y="226">x</text><text x="39" y="126">y</text><text x="284" y="70">θ</text><text x="306" y="108">{{t(lang,'Pose','位姿')}}</text></g>
    </svg>
    <svg v-else-if="kind==='chains'" viewBox="0 0 480 250" role="img" :aria-label="t(lang,'Serial chain and parallel chains','串聯鏈同並聯支鏈')">
      <rect x="1" y="1" width="478" height="248" rx="12" class="canvas"/>
      <path d="M240 17V232" class="ground"/>
      <g class="label" text-anchor="middle"><text x="120" y="28">{{t(lang,'Serial','串聯')}}</text><text x="360" y="28">{{t(lang,'Parallel','並聯')}}</text></g>
      <path d="M53 211H114L145 145L105 84L177 59" class="arm"/><path d="M53 211H114L145 145L105 84L177 59" class="armCore"/>
      <g class="joint"><circle cx="114" cy="211" r="9"/><circle cx="145" cy="145" r="9"/><circle cx="105" cy="84" r="9"/></g>
      <path d="M177 59h22" class="tool"/>
      <path d="M272 62H448M292 65l-12 66 55 51M360 65l-18 66 18 51M428 65l12 66-55 51" class="arm"/>
      <path d="M292 65l-12 66 55 51M360 65l-18 66 18 51M428 65l12 66-55 51" class="armCore"/>
      <g class="joint"><circle cx="292" cy="65" r="8"/><circle cx="360" cy="65" r="8"/><circle cx="428" cy="65" r="8"/><circle cx="280" cy="131" r="8"/><circle cx="342" cy="131" r="8"/><circle cx="440" cy="131" r="8"/></g>
      <rect x="328" y="181" width="64" height="13" rx="4" class="base"/><path d="M360 194v17" class="tool"/>
      <g class="small" text-anchor="middle"><text x="120" y="237">{{t(lang,'One path to tool','一條路徑去到工具')}}</text><text x="360" y="237">{{t(lang,'Several paths to platform','多條路徑接平台')}}</text></g>
    </svg>
    <svg v-else viewBox="0 0 480 265" role="img" :aria-label="t(lang,'Reachable ring of a two-link planar arm','平面兩節臂可達嘅圓環')">
      <rect x="1" y="1" width="478" height="263" rx="12" class="canvas"/>
      <path d="M135 35a92 92 0 1 0 0 184a92 92 0 1 0 0-184 M135 96a31 31 0 1 1 0 62a31 31 0 1 1 0-62" fill-rule="evenodd" class="reachable"/>
      <path d="M32 127H237M135 24V231" class="guide"/>
      <circle cx="135" cy="127" r="5" class="accent"/>
      <path d="M135 127L179 84L205 68" class="arm"/><path d="M135 127L179 84L205 68" class="armCore"/>
      <g class="joint"><circle cx="135" cy="127" r="8"/><circle cx="179" cy="84" r="8"/><circle cx="205" cy="68" r="6"/></g>
      <g class="label"><text x="95" y="74">L₁ = 2</text><text x="198" y="49">L₂ = 1</text><text x="121" y="148">O</text><text x="272" y="71">r = 3</text><text x="272" y="109">r = 1</text><text x="272" y="155">{{t(lang,'Reachable ring','可達圓環')}}</text></g>
      <path d="M214 51L265 66M165 120L264 105" class="leader"/>
      <text x="240" y="247" class="small" text-anchor="middle">{{t(lang,'Top view · full joint rotation assumed','俯視 · 假設關節可轉足一圈')}}</text>
    </svg>
    <figcaption v-if="kind==='parts'">{{t(lang,'Schematic arm and tool centre point (TCP).','機械臂示意圖及工具中心點（TCP）。')}}</figcaption>
    <figcaption v-else-if="kind==='joints'">{{t(lang,'Each ideal joint has one independent motion.','每個理想關節各有一種獨立運動。')}}</figcaption>
    <figcaption v-else-if="kind==='six'">{{t(lang,'Joint locations are schematic; their axes point in different directions.','關節位置只作示意，各軸方向有別。')}}</figcaption>
    <figcaption v-else-if="kind==='dof'">{{t(lang,'A flat rigid body can move in x and y and turn by θ.','平面剛體可以沿 x、y 移動，亦可以轉 θ。')}}</figcaption>
    <figcaption v-else-if="kind==='chains'">{{t(lang,'Follow the connections from the base to the tool.','由底座沿連接路徑睇到工具。')}}</figcaption>
    <figcaption v-else>{{t(lang,'Ideal planar 2R position workspace for link lengths 2 and 1.','連桿長 2 同 1 嘅理想平面 2R 位置工作空間。')}}</figcaption>
  </figure>
</template>
<style scoped>
.manip-figure{width:60%;margin:16px auto}
svg{display:block;width:100%;height:auto}
.canvas{fill:var(--canvas);stroke:var(--border)}
.manip-figure{--canvas:#f8fafc;--border:#cbd5e1;--ink:#172554;--line:#475569;--grid:#d9e2ec;--arm:#2563eb;--core:#93c5fd;--joint:#f59e0b;--base:#64748b;--motion:#b91c1c;--reach:#bfdbfe}
html.dark .manip-figure{--canvas:#1b1d22;--border:#475569;--ink:#e2e8f0;--line:#94a3b8;--grid:#343b47;--arm:#60a5fa;--core:#1e40af;--joint:#fbbf24;--base:#64748b;--motion:#f87171;--reach:#233952}
.ground,.axis,.leader,.guide,.gridLines{fill:none;stroke:var(--line);stroke-width:1.7}
.gridLines{stroke:var(--grid);stroke-width:1}.guide{stroke-dasharray:5 4}
.arm,.armCore,.tool,.motion{fill:none;stroke-linecap:round;stroke-linejoin:round}
.arm{stroke:var(--arm);stroke-width:17}.armCore{stroke:var(--core);stroke-width:8}
.tool{stroke:var(--line);stroke-width:6}.motion{stroke:var(--motion);stroke-width:3}
.joint{fill:var(--joint);stroke:var(--canvas);stroke-width:2}.base{fill:var(--base);stroke:var(--line);stroke-width:1.5}
.accent{fill:var(--motion)}.reachable{fill:var(--reach);stroke:var(--arm);stroke-width:2}
.label,.small{fill:var(--ink);stroke:none;font-size:17px;font-weight:600}.small{font-size:14px;font-weight:400}
figcaption{text-align:center;font-size:.85rem;color:var(--vp-c-text-2);margin-top:5px}
@media(max-width:700px){.manip-figure{width:90%}}
</style>
