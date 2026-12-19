---
title: 向量與座標
---

<script setup>
import VectorLab from './VectorLab.vue'
import { withBase } from 'vitepress'
</script>

# 向量與座標

假設你要叫機械人由 A 去 B。「行 5 米」講咗要行幾遠，仲要知道向邊度行。一支<strong><u>位移向量（displacement vector）</u></strong>嘅箭嘴，可以同時表示距離同方向。

今章會拖動箭嘴睇吓有咩變化，試做向量加減，再睇三維向量。用<strong><u>點積（dot product）</u></strong>搵出沿行車方向嘅力有幾大，再用<strong><u>叉積（cross product）</u></strong>搵出同兩支箭都垂直嘅方向。<strong><u>先估結果，再用圖核對。</u></strong>

## 1. 由 A 指向 B

先拖<strong><u>藍色箭身</u></strong>，睇住 A、B 一齊移。再拖細圓點 B 向右一格，比較位移分量、單位向量同模有咩變化。

<VectorLab mode="displacement" />

藍箭嘴係<strong><u>位移（displacement）</u></strong>，箭嘴嘅模（magnitude）就係 A 同 B 嘅直線距離。橙色兩段係水平同垂直分量（horizontal and vertical components）。初始位置係 $A(1,1)$、$B(4,5)$。<strong><u>用終點減起點。</u></strong> 結果係向右 3 米、向上 4 米。

$$
\begin{aligned}
\overrightarrow{AB} &= \begin{bmatrix}4-1\\5-1\end{bmatrix} = \begin{bmatrix}3\\4\end{bmatrix} \\
\lvert\overrightarrow{AB}\rvert &= \sqrt{3^2+4^2} = 5\,\mathrm{m}
\end{aligned}
$$

::: tip 想一想🤔
重設後，拖藍色箭身向右移一格。兩個位置變咗，位移同距離有冇變？
:::

::: details 小知識｜純量、單位向量同零向量

- <strong>純量（scalar）</strong>只有數值，例如時間（time）和體積（volume）。<strong>向量（vector）</strong>有大小和方向，例如位移（displacement）和力（force）。
  - <strong>質量（mass）</strong>是純量，例如 2 kg。<strong>重量（weight）</strong>是物體所受的重力，在地面附近指向地心，以牛頓（newton，N）量度。
  - <strong>速率（speed）</strong>是純量，例如 5 m/s。<strong>速度（velocity）</strong>有方向，例如向東 5 m/s。
  - **圖中嘅 5 m 係純量**，表示 A 到 B 嘅直線距離。藍箭嘴嘅水平分量係 3 m，垂直分量係 4 m，所以箭嘴長度係 $\sqrt{3^2+4^2}=5\,\mathrm m$。
  - 本課兩種都用<strong>單直線</strong>。包住一個數，係<strong>絕對值（absolute value）</strong>，例如 $\lvert-5\rvert=5$。包住向量，係<strong>向量的模（magnitude）</strong>，即係整支箭嘅長度，例如 $\lvert\overrightarrow{AB}\rvert=5\,\mathrm m$。
- <strong>單位向量（unit vector）</strong>長度為 1。通常會喺符號上面加帽號（hat），例如 $\hat{u}$。將 $\begin{bmatrix}3\\4\end{bmatrix}$ 除以長度 5，得到同方向的 $\begin{bmatrix}3/5\\4/5\end{bmatrix}$。
- <strong>零向量（zero vector）</strong>長度為 0，沒有指定方向。將 A 拖到 B，圖中的位移便是 $\begin{bmatrix}0\\0\end{bmatrix}$。

:::

::: details 小知識｜同一對數字，點分位置同向量？

座標點（point）$P(3,4)$ 答「**喺邊度？**」，即係位置。向量（vector）$\begin{bmatrix}3\\4\end{bmatrix}$ 可以答「**向右行幾多、向上行幾多？**」。兩者有時用相同嘅分量，因為由原點 $O$ 指向 $P$ 嘅<strong><u>位置向量（position vector）</u></strong> $\overrightarrow{OP}$，就係由原點向右 3 格、向上 4 格。有啲教材亦會用橫排 $(3,4)$ 寫向量，所以要睇符號同情境。本課用 $P(3,4)$ 標點，用直欄寫向量分量。

以圖中嘅<strong><u>自由向量（free vector）</u></strong> $\overrightarrow{AB}$ 為例，成支箭可以平移。只要 A、B 一齊按同一方向移相同距離，箭嘴嘅長度、方向同分量都一樣。原本 $A(1,1)$、$B(4,5)$，一齊向右移一格之後，變成 $A'(2,1)$、$B'(5,5)$，兩次位移都係 $\begin{bmatrix}3\\4\end{bmatrix}$。

如果<strong><u>只拖 B</u></strong>向右一格，A 留喺原位，位移就變成 $\begin{bmatrix}4\\4\end{bmatrix}$。位置向量 $\overrightarrow{OP}$ 嘅起點約定係原點，所以只拖 $P$ 時，位置向量亦會改變。

:::

::: info 向量的不同寫法

向量名用箭號（arrow notation），例如 $\vec{v}$。有啲教材會寫成粗體 $\mathbf v$。

用同一組標準基底（standard basis），下列三種寫法都表示同一個向量。

| 寫法 | 同一個例子 |
| --- | --- |
| 直欄向量（column vector），方括號（square brackets） | $\begin{bmatrix}3\\2\\4\end{bmatrix}$ |
| 直欄向量，小括號（parentheses） | $\begin{pmatrix}3\\2\\4\end{pmatrix}$ |
| 基底寫法（basis expansion） | $3\mathbf i+2\mathbf j+4\mathbf k$ |

$\mathbf i,\mathbf j,\mathbf k$ 分別沿 $x,y,z$ 正方向。小括號同方括號都可以用來排直欄向量，數值、次序同基底一樣，向量就一樣。本課統一用<strong>方括號直欄</strong>，方便接到矩陣乘法（matrix multiplication）。點的位置仍寫成 $P(x,y)$。

:::

## 2. 將兩段路接起來

揀<strong><u>加法（vector addition）</u></strong>，睇綠色虛線點樣由藍箭嘴嘅頭開始。橙箭嘴直接指向行完兩段之後嘅位置。

<VectorLab mode="arithmetic" />

::: tip 由 A 去 B｜終點減起點

如果 $\vec{a}=\overrightarrow{OA}$、$\vec{b}=\overrightarrow{OB}$，由 O 經 A 去 B，兩段位移加起來就等於直接由 O 去 B。

$$
\overrightarrow{OA}+\overrightarrow{AB}=\overrightarrow{OB}
\quad\Longrightarrow\quad
\overrightarrow{AB}=\vec{b}-\vec{a}.
$$

喺互動圖揀「減法」，橙箭嘴顯示嘅係 $\vec{a}-\vec{b}=\overrightarrow{BA}$，即係由 B 指向 A。

:::


| 操作 | 點樣睇圖 | 用初始值核對 |
| --- | --- | --- |
| 向量加法（vector addition） | 第二支箭嘅尾接第一支箭嘅頭 | $\begin{bmatrix}2\\1\end{bmatrix}+\begin{bmatrix}-1\\2\end{bmatrix}=\begin{bmatrix}1\\3\end{bmatrix}$ |
| 向量減法（vector subtraction） | 計 $\vec{a}-\vec{b}$ 時，由 $\vec{b}$ 嘅箭頭畫向 $\vec{a}$ 嘅箭頭。 | $\begin{bmatrix}2\\1\end{bmatrix}-\begin{bmatrix}-1\\2\end{bmatrix}=\begin{bmatrix}3\\-1\end{bmatrix}$ |
| 純量乘法（scalar multiplication） | 正倍數同向，負倍數反向 | $-2\begin{bmatrix}2\\1\end{bmatrix}=\begin{bmatrix}-4\\-2\end{bmatrix}$ |

::: tip 想一想🤔
喺「純量乘法」將倍數由 $+1$ 改成 $-1$。比較 $+\vec{a}$ 同 $-\vec{a}$：兩支箭嘅<strong>長度、方向同分量</strong>，有邊啲一樣？有邊啲唔同？
:::

::: details 小知識｜平行同共線

<figure class="vector-diagram">
  <svg viewBox="0 0 420 156" role="img" aria-label="兩支方向相同的藍色和綠色箭嘴，分別位於兩條不同的平行直線上">
    <defs>
      <marker id="parallel-blue" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0 0L7 3.5L0 7Z" fill="#2873c8" />
      </marker>
      <marker id="parallel-green" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0 0L7 3.5L0 7Z" fill="#008167" />
      </marker>
    </defs>
    <path class="vector-diagram-axis" d="M24 110L204 20 M160 143L406 20" stroke-dasharray="4 4" />
    <path d="M48 98L144 50" fill="none" stroke="#2873c8" stroke-width="3" marker-end="url(#parallel-blue)" />
    <path d="M184 131L376 35" fill="none" stroke="#008167" stroke-width="3" marker-end="url(#parallel-green)" />
    <g class="vector-diagram-labels">
      <text x="89" y="67">a</text><text x="270" y="74">b</text>
    </g>
  </svg>
  <figcaption>兩支箭同一斜度，畫喺兩條唔同嘅直線上。</figcaption>
</figure>

<strong>向量平行（parallel）</strong>睇兩支箭嘅方向。同向或者反向嘅兩個非零向量都平行。圖中 $\vec{a}=\begin{bmatrix}2\\1\end{bmatrix}$、$\vec{b}=\begin{bmatrix}4\\2\end{bmatrix}$，因為 $\vec{b}=2\vec{a}$，所以兩支箭平行。

<figure class="vector-diagram">
  <svg viewBox="0 0 420 156" role="img" aria-label="A、B、C 三點在同一條斜直線上，A 至 C 的距離是 A 至 B 的兩倍">
    <path class="vector-diagram-axis" d="M53 142L325 6" stroke-dasharray="4 4" />
    <path d="M89 124L281 28" stroke="#008167" stroke-width="5" />
    <path d="M89 124L185 76" stroke="#2873c8" stroke-width="5" />
    <circle cx="89" cy="124" r="4" fill="#2873c8" />
    <circle cx="185" cy="76" r="4" fill="#2873c8" />
    <circle cx="281" cy="28" r="4" fill="#008167" />
    <g class="vector-diagram-labels">
      <text x="89" y="145" text-anchor="middle">A(0, 0)</text>
      <text x="204" y="94">B(2, 1)</text>
      <text x="296" y="49">C(4, 2)</text>
    </g>
  </svg>
  <figcaption>由同一個 A 出發，去 B 同去 C 都沿住同一條直線。</figcaption>
</figure>

<strong>三點共線（collinear）</strong>睇三個點係咪喺同一條直線上。由 A 去 B 係向右 2、向上 1；由 A 去 C 係向右 4、向上 2。兩段由同一點出發，而且 $\overrightarrow{AC}=2\overrightarrow{AB}$，所以 A、B、C 共線。

:::

## 3. 點樣讀二維同三維座標？

$\mathbf i,\mathbf j,\mathbf k$ 係沿 $x,y,z$ 正方向嘅<strong><u>標準基底（standard basis）</u></strong>。三維向量 $\begin{bmatrix}3\\2\\4\end{bmatrix}$ 即係沿三條軸分別行 3、2、4 格。

拖動畫面轉個角度。先撳<strong>俯視 xy 平面</strong>，睇清楚 P 喺網格上方嘅位置；再撳<strong>側視高度</strong>，睇橙色虛線點樣由平面向上升 4 格。

<iframe class="vector-space-frame" :src="withBase('/interactive/vector-3d/index.html')" title="可旋轉的三維座標圖及 xy 平面網格" loading="lazy"></iframe>

計模（magnitude）時，將三個分量各自平方再相加，最後開平方根，得到 $\sqrt{3^2+2^2+4^2}=\sqrt{29}$。

## 4. 點積（dot product）：向量有冇乘法？

前面學咗向量加法、減法，亦試過用數字乘向量。咁如果兩個都係向量，可以點乘？其中一種做法係<strong><u>點積</u></strong>。做完會得到一個純量（scalar）。

### 點積的定義

::: info 點積（dot product）

<strong><u>將兩個向量嘅對應分量相乘，再將乘積加起來。</u></strong>

$$
\begin{aligned}
\text{2D:}\quad \vec{a}\cdot\vec{b} &= a_xb_x+a_yb_y \\
\text{3D:}\quad \vec{a}\cdot\vec{b} &= a_xb_x+a_yb_y+a_zb_z
\end{aligned}
$$

兩個向量都非零時，亦可以用兩箭之間嘅夾角（angle between vectors）$\theta$ 去計。

$$
\vec{a}\cdot\vec{b}=\lvert\vec{a}\rvert\,\lvert\vec{b}\rvert\cos\theta.
$$

:::

### 同一條物理題，兩種計法

用繩以<strong>向上 $30^\circ$</strong> 嘅角度拉一架小車，小車沿水平地面向右行 3 米。拉力（pulling force）大小係 $4\sqrt{3}\,\mathrm N$。呢股拉力做咗幾多功（work done）？

<figure class="vector-diagram pulling-diagram">
  <svg viewBox="0 0 420 235" role="img" aria-label="小車沿水平地面向右移動三米，藍色拉力箭嘴向右上傾斜三十度，橙色虛線顯示水平及垂直分力">
    <defs>
      <marker id="pull-force-head" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0 0L7 3.5L0 7Z" fill="#2873c8" />
      </marker>
      <marker id="pull-motion-head" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0 0L7 3.5L0 7Z" fill="#008167" />
      </marker>
    </defs>
    <path class="vector-diagram-axis" d="M30 183H390" />
    <rect x="59" y="128" width="94" height="37" rx="5" fill="#788799" />
    <circle cx="80" cy="174" r="9" fill="#536172" />
    <circle cx="131" cy="174" r="9" fill="#536172" />
    <path d="M153 128H288V50" fill="none" stroke="#c45a13" stroke-width="2" stroke-dasharray="5 4" />
    <path d="M153 128L288 50" fill="none" stroke="#2873c8" stroke-width="3" marker-end="url(#pull-force-head)" />
    <path d="M195 128A42 42 0 0 0 189.37 107" fill="none" stroke="#c45a13" stroke-width="1.5" />
    <path d="M153 204H288" fill="none" stroke="#008167" stroke-width="3" marker-end="url(#pull-motion-head)" />
    <g class="vector-diagram-labels">
      <text x="215" y="59">拉力 F</text>
      <text x="199" y="118">30°</text>
      <text x="205" y="149">水平分力</text>
      <text x="298" y="93">垂直分力</text>
      <text x="195" y="224">位移 3 m</text>
    </g>
  </svg>
  <figcaption>藍箭嘴係拉力，橙線分開畫水平同垂直分力，綠箭嘴係小車嘅位移。</figcaption>
</figure>

**物理課嘅分力法。** 用 $\cos 30^\circ$ 求水平分力。小車只沿水平移動，所以將水平分力乘 3 米。

$$
F_x=4\sqrt{3}\cos 30^\circ=6\,\mathrm N,
\qquad W=6\times3=18\,\mathrm J.
$$

**用向量表示。** 將力同位移寫成同一套 $x,y$ 座標嘅直欄向量。力嘅垂直分量係 $4\sqrt{3}\sin 30^\circ=2\sqrt{3}\,\mathrm N$；位移嘅垂直分量係 0。將對應分量相乘再相加，計到同一個答案。

$$
W=\vec{F}\cdot\vec{d}=
\begin{bmatrix}6\\2\sqrt{3}\end{bmatrix}\cdot
\begin{bmatrix}3\\0\end{bmatrix}
=6(3)+2\sqrt{3}(0)=18\,\mathrm J.
$$

### 投影（projection）：將斜箭嘴垂直落到一條線上

返去睇拉車圖。由<strong>藍色拉力箭嘴嘅尖端</strong>向水平線畫一條垂直線。兩條線相交嘅位置叫<strong>垂足（foot of the perpendicular）</strong>。由藍箭嘴嘅起點量到垂足，嗰段橙色水平線就係拉力沿行車方向嘅投影。

本題嗰段投影向右，所以係 $+6\,\mathrm N$。如果垂足落喺起點左邊，向右嘅投影就係負；垂足跌正喺起點，投影就係零。呢個就係<strong><u>帶符號投影（signed projection）</u></strong>。

**睇互動圖。** 藍箭嘴係拉力，綠色 $\hat{u}$ 指定要投影嘅正方向，灰色虛線由藍箭嘴嘅尖端垂直落到方向線，橙色由原點連到垂足。$\hat{u}$ 嘅長度係 1，所以 $\vec{F}\cdot\hat{u}$ 直接讀出沿該方向嘅分量，單位係 N。要計功，就用呢個分量乘以沿該方向移動嘅 3 m。

::: tip 想一想🤔
先估一估：如果拉力轉到同移動方向垂直，橙色投影會縮到邊？再按「垂直」核對。
:::

<VectorLab mode="projection" />

::: details 延伸閱讀｜點解三維時用分量咁方便？

**1. 先睇水平鏡面。** 一塊鏡平放喺 $xy$ 平面。藍箭嘴代表一股斜向推住鏡面嘅力 $\vec{F}=\begin{bmatrix}-2\\-3\\-1\end{bmatrix}\,\mathrm N$。<strong><u>塊鏡會唔會爆？</u></strong> 今題假設，垂直壓入鏡面嘅分力大過 2 N，塊鏡就會爆。

<iframe class="vector-space-frame" :src="withBase('/interactive/vector-3d/index.html?mode=mirror')" title="斜向力推向水平或傾斜鏡面的三維互動圖" loading="lazy"></iframe>

塊鏡平放時，$z$ 分量係 $-1\,\mathrm N$，即係**有 1 N 垂直壓入鏡面**。塊鏡唔會爆。

**2. 抬高並傾斜塊鏡。** 撳「2. 抬高並傾斜」。推力維持一樣。綠箭嘴係<strong><u>單位法線向量（unit normal vector）</u></strong> $\hat n$，長度係 1，由鏡面垂直向外指，話俾我哋知塊鏡面向邊度。頭先平放時，法線係 $\hat z$。

橙箭嘴表示力沿法線方向嘅分量。<strong><u>用點積就可以由分量直接計到。</u></strong>

$$
\vec{F}\cdot\hat{n}
=\begin{bmatrix}-2\\-3\\-1\end{bmatrix}\cdot\begin{bmatrix}0\\3/5\\4/5\end{bmatrix}
=(-2)(0)+(-3)(3/5)+(-1)(4/5)=-2.6\,\mathrm N.
$$

負號表示股力朝鏡面壓入，同 $\hat n$ 方向相反。**2.6 N 大過 2 N，所以按今題設定，斜放嘅鏡會爆。**

**3. 沿住鏡面推。** 撳「3. 沿住鏡面推」。藍色推力箭嘴沿住鏡面，同綠色法線成 $90^\circ$。點積係 $\vec F\cdot\hat n=\lvert\vec F\rvert\cos90^\circ=0$。

**垂直壓入鏡面嘅分力係 0 N。** 股力沿住鏡面推，所以按今題設定，塊鏡唔會爆。

:::

## 5. 叉積（cross product）：搵出垂直方向

點積將兩個向量變成一個純量。**叉積** $\vec{a}\times\vec{b}$ 得到一個<strong><u>新向量</u></strong>。如果兩支箭張開成一個平面，叉積就垂直於呢個平面。

- **方向。** 用<strong><u>右手定則（right-hand rule）</u></strong>。用右手，<strong>食指</strong>指向第一支向量 $\vec{a}$，<strong>中指</strong>朝第二支向量 $\vec{b}$ 嗰邊，<strong>拇指</strong>就指向 $\vec{a}\times\vec{b}$。例如食指指向 $+x$，中指指向 $+y$，拇指就指向 $+z$。
- **大小**等於兩支箭張成嘅平行四邊形面積（parallelogram area）。兩箭平行，或者其中一支係零向量，面積係零，叉積亦係零向量。

::: info 叉積嘅分量寫法

$$
\vec{a}\times\vec{b} =
\begin{bmatrix}
 a_yb_z-a_zb_y \\
 a_zb_x-a_xb_z \\
 a_xb_y-a_yb_x
\end{bmatrix}.
$$

:::

紅箭嘴係 $\vec{a}$，綠箭嘴係 $\vec{b}$，藍箭嘴同陰影分別表示叉積同面積。初始兩箭都喺 $xy$ 平面，$\vec{a}$ 指向 $+x$、$\vec{b}$ 指向 $+y$。**拖箭頭**可以改變向量；**拖空白位**就可以轉視角。撳「抬高 a」，睇藍箭嘴會點樣跟住兩箭張成嘅平面傾斜。

<iframe class="vector-space-frame cross-product-frame" :src="withBase('/interactive/vector-3d/index.html?mode=cross')" title="可拖動向量的三維叉積互動圖" loading="lazy"></iframe>

::: tip 想一想🤔
先用右手估藍箭嘴指向 $+z$ 定 $-z$，再按「交換 a、b」。邊樣會變：方向、長度，定兩樣都變？之後按「兩箭平行」，睇吓陰影同叉積有咩變化。
:::

## 6. 練習

### 概念選擇題

每題揀一個答案，試用一句話解釋點解。

1. **位置同位移。** 將 A 同 B 一齊向右移 2 格，邊個講法啱？
   - A. 兩點位置同位移都變。
   - B. 兩點位置變，$\overrightarrow{AB}$ 保持一樣。
   - C. 兩點位置保持一樣，位移長度變。
   - D. 位移嘅長度一樣，方向反轉。
2. **單位向量。** 如果 $\vec{a}$ 長 5，將佢除以 5 會得到咩？
   - A. 長度 1、方向相反嘅向量。
   - B. 長度 5、方向相同嘅向量。
   - C. 純量 1。
   - D. 長度 1、方向相同嘅向量。
3. **終點減起點。** $\vec{a}=\overrightarrow{OA}$、$\vec{b}=\overrightarrow{OB}$。由 B 去 A 要用邊條式？
   - A. $\vec{a}-\vec{b}$
   - B. $\vec{b}-\vec{a}$
   - C. $\vec{a}+\vec{b}$
   - D. $-\vec{a}-\vec{b}$
4. **點積同做功。** 小車向右行，拉力指向左上方。呢股力對小車做嘅功係點？
   - A. 正，因為拉力有向上分量。
   - B. 零，因為小車冇向上移。
   - C. 負，因為水平分力同位移反向。
   - D. 正，因為小車有移動。
5. **叉積方向。** 非零叉積 $\vec{a}\times\vec{b}$ 本來指向 $+z$。交換兩支向量嘅次序之後會點？
   - A. 仍指向 $+z$，長度一樣。
   - B. 指向 $-z$，長度一樣。
   - C. 指向 $-z$，長度加倍。
   - D. 變成零向量。
6. **點積同叉積。** 兩支非零向量同向。邊個講法啱？
   - A. 點積同叉積都係零。
   - B. 點積係零，叉積係非零向量。
   - C. 點積係正，叉積係非零向量。
   - D. 點積係正，叉積係零向量。

::: details 概念題答案

1. **B。** 兩點加上同一段偏移，終點減起點嘅結果一樣。
2. **D。** 除以正數 5，方向保持一樣，長度由 5 變成 1。
3. **A。** 由 B 去 A 即係 A 減 B。
4. **C。** 沿位移方向嘅投影係負，乘以移動距離之後仍然係負。
5. **B。** 交換次序會將叉積乘以 $-1$，即係反向，模一樣。
6. **D。** 同向夾角係零，點積等於兩個模相乘；兩支箭張成嘅面積係零，所以叉積係零向量。

:::

### 用 GeoGebra 核對

先寫低要用邊個運算，估一估答案係純量定向量。用 GeoGebra 核對數值，再解釋結果代表咩。可以直接展示 GeoGebra 嘅結果。

1. 已知 $A(-2,1)$、$B(1,5)$。找 $\overrightarrow{AB}$ 同佢嘅模，講吓兩個答案各自描述咩。
2. 已知 $\vec{a}=\begin{bmatrix}2\\-1\end{bmatrix}$、$\vec{b}=\begin{bmatrix}-3\\4\end{bmatrix}$。找 $\vec{a}+\vec{b}$ 同 $\vec{a}-\vec{b}$，指出減法結果由邊支箭嘅頭指向邊支。
3. 已知 $\vec{F}=\begin{bmatrix}5\\12\end{bmatrix}\,\mathrm N$、$\vec{d}=\begin{bmatrix}0\\2\end{bmatrix}\,\mathrm m$。求做功，指出邊個力分量有貢獻。
4. 已知 $\vec{a}=\begin{bmatrix}2\\0\\1\end{bmatrix}$、$\vec{b}=\begin{bmatrix}0\\2\\0\end{bmatrix}$。求 $\vec{a}\times\vec{b}$，再交換次序核對。比較兩個結果嘅方向同長度。

::: details GeoGebra 核對答案

1. $\overrightarrow{AB}=\begin{bmatrix}3\\4\end{bmatrix}$，即係向右 3、向上 4；模係 5，係 A 到 B 嘅直線距離。
2. 和係 $\begin{bmatrix}-1\\3\end{bmatrix}$，差係 $\begin{bmatrix}5\\-5\end{bmatrix}$。兩支箭由同一點出發時，差向量由 $\vec{b}$ 嘅箭頭指向 $\vec{a}$ 嘅箭頭。
3. $\vec{F}\cdot\vec{d}=24\,\mathrm J$。位移沿 $y$ 方向，所以只計 $y$ 分量。
4. $\vec{a}\times\vec{b}=\begin{bmatrix}-2\\0\\4\end{bmatrix}$；$\vec{b}\times\vec{a}=\begin{bmatrix}2\\0\\-4\end{bmatrix}$。兩支結果反向，長度都係 $2\sqrt 5$。

:::

<style>
.vp-doc .vector-diagram { margin: 1rem auto; text-align: center; }
.vp-doc .vector-diagram svg { display: block; width: min(100%, 370px); margin: auto; }
.vector-diagram-axis { fill: none; stroke: var(--vp-c-text-2); stroke-width: 1.5; }
.vector-diagram-labels { fill: var(--vp-c-text-1); font-size: 14px; }
.vp-doc .pulling-diagram svg { width: min(100%, 480px); }
.vp-doc .vector-diagram figcaption { color: var(--vp-c-text-2); font-size: 0.9rem; }
.vp-doc .vector-space-frame {
  display: block;
  width: 100%;
  height: clamp(340px, 64vw, 470px);
  margin: 1rem 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
}
.vp-doc .cross-product-frame { height: clamp(410px, 72vw, 520px); }
</style>
