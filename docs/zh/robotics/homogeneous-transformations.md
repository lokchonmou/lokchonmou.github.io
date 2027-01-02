---
title: 齊次變換與座標系串接
---

<script setup>
import { withBase } from 'vitepress'
</script>

# 齊次變換與座標系串接（Homogeneous transformations and frame composition）

## 1. 同一件物件，兩套座標

三架有車輪嘅<strong>協作機械人（collaborative robots，簡稱 cobots）</strong>喺同一個工位協作。其中一架小車裝咗相機，望住放喺工作面嘅積木。積木喺相機嘅 $+x$ 方向一米。相機原點喺機械人底座嘅 $(2,1)$，而相機嘅 $+x$ 指向底座嘅 $+y$。如果用底座座標，積木喺邊？

用第一架小車嘅車身做參考座標系 $A$。第二架裝住相機，相機座標系叫 $B$。積木上嘅 AprilTag 座標系叫 $C$。第三架小車裝住夾爪，夾爪座標系叫 $G$。由相機原點 $(2,1)$ 出發，沿相機嘅 $+x$ 箭嘴向上行一米，就到 $(2,2)$。$B$ 入面嘅 $(1,0)$ 同 $A$ 入面嘅 $(2,2)$ 都係同一粒積木。

每架小車都以自己嘅 $+x$ 做前方。載相機 B 嘅小車相對 A 逆時針轉咗 $90^\circ$，裝夾爪 G 嘅小車就同 A 同方向。

場景預設由上望落去，可以對住方格睇清底座同相機軸。想轉視角，就撳**透視**再拖動。

<iframe :src="withBase('/interactive/m6-workcell/index.html?lang=zh&amp;frames=ab')" title="底座、相機同積木喺同一場景嘅俯視圖" style="display:block;width:100%;height:525px;border:0"></iframe>

<iframe :src="withBase('/interactive/m6-frame-diagram/index.html?lang=zh&amp;frames=ab&amp;diagram=only')" title="座標圖：底座 A 同相機 B" style="display:block;width:100%;height:315px;border:0"></iframe>

## 2. 將旋轉同平移寫入同一個矩陣

睇返上面幅圖。由相機原點出發，積木喺相機 $+x$ 方向一米，沿相機 $y$ 軸就係零米。所以相機座標寫成欄向量 $\begin{bmatrix}1\\0\end{bmatrix}$。呢兩個數字話畀我哋知，沿<strong>相機兩條軸</strong>各自行幾遠。

要用底座座標表示呢段位移，就先睇相機兩條軸喺底座方格指向邊。相機 $+x$ 指向底座 $+y$，所以 $R$ 第一欄係 $\begin{bmatrix}0\\1\end{bmatrix}$。相機 $+y$ 指向底座 $-x$，所以第二欄係 $\begin{bmatrix}-1\\0\end{bmatrix}$。

用 $R$ 乘 $\begin{bmatrix}1\\0\end{bmatrix}$，即係取一份第一欄，加零份第二欄。所以積木相對相機原點嘅位移，用底座兩條軸表示就係 $\begin{bmatrix}0\\1\end{bmatrix}$。最後由底座方格上嘅相機原點 $(2,1)$ 加上呢段位移，就搵到積木喺底座座標嘅位置。

$$
\underbrace{\begin{bmatrix}0&-1\\1&0\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix}}_{\text{旋轉位移}}
+\underbrace{\begin{bmatrix}2\\1\end{bmatrix}}_{\text{加相機原點}}
=\begin{bmatrix}0\\1\end{bmatrix}+\begin{bmatrix}2\\1\end{bmatrix}
=\begin{bmatrix}2\\2\end{bmatrix}.
$$

### 將加法寫成一次矩陣乘法

由上面同一條式出發。將平移嘅 $2$ 同 $1$ 寫成 $2(1)$ 同 $1(1)$，咁每行三項都有乘數。將呢三個乘數打直排，就係輸入欄入面嘅 $1,0,1$。

$$
\begin{aligned}
\begin{bmatrix}0&-1\\1&0\end{bmatrix}
\begin{bmatrix}1\\0\end{bmatrix}
+\begin{bmatrix}2\\1\end{bmatrix}
&=\begin{bmatrix}
0(1)+(-1)(0)+2(1)\\
1(1)+0(0)+1(1)
\end{bmatrix}\\[6pt]
&=\begin{bmatrix}0&-1&2\\1&0&1\end{bmatrix}
\begin{bmatrix}1\\0\\1\end{bmatrix}
=\begin{bmatrix}2\\2\end{bmatrix}.
\end{aligned}
$$

而家用一個 $2\times3$ 矩陣就計到兩個座標。最底再加一行 $[0\quad0\quad1]$，將輸入多出嚟嘅 $1$ 帶去輸出：$0(1)+0(0)+1(1)=1$。咁就砌成 $3\times3$ 嘅<strong>齊次變換矩陣（homogeneous transformation matrix）</strong>。

$$
\begin{bmatrix}0&-1&2\\1&0&1\\0&0&1\end{bmatrix}
\begin{bmatrix}1\\0\\1\end{bmatrix}
=\begin{bmatrix}2\\2\\1\end{bmatrix}.
$$

亦可以將純平移矩陣同純旋轉矩陣相乘，組成同一個矩陣。最右邊嘅旋轉矩陣先作用。

$$
T_{\mathrm{translate}}T_{\mathrm{rotate}}
=\begin{bmatrix}1&0&2\\0&1&1\\0&0&1\end{bmatrix}
\begin{bmatrix}0&-1&0\\1&0&0\\0&0&1\end{bmatrix}
=\begin{bmatrix}0&-1&2\\1&0&1\\0&0&1\end{bmatrix}.
$$

### 點樣讀砌好嘅矩陣？

- **左上角 $2\times2$ 旋轉矩陣 $R$**。兩欄話你知相機嘅 $x$ 軸同 $y$ 軸喺底座座標指向邊。
- **最右欄上面兩格 $\mathbf t$**。呢個 $2\times1$ 欄向量係相機原點喺底座座標嘅位置。
- **最底一行 $[0\quad0\quad1]$**。將輸入最後一格原樣帶去輸出。

$$
{}^AT_B=\begin{bmatrix}r_{11}&r_{12}&t_x\\r_{21}&r_{22}&t_y\\0&0&1\end{bmatrix}.
$$

2D 通式係

$$
T(\theta,t_x,t_y)=
\begin{bmatrix}
\cos\theta&-\sin\theta&t_x\\
\sin\theta&\cos\theta&t_y\\
0&0&1
\end{bmatrix}.
$$

::: tip 用 GeoGebra 計算

開啟 [GeoGebra Calculator Suite](https://www.geogebra.org/calculator)，選擇 **CAS（運算區）**。先定義一次通式 $T(\theta,t_x,t_y)$。輸入時用 `x` 代表 $t_x$，`y` 代表 $t_y$。

```text
T(θ,x,y) := {{cos(θ),-sin(θ),x},{sin(θ),cos(θ),y},{0,0,1}}
```

而家用通式生成相機矩陣 $\,{}^AT_B$，命名為 `T_{AB}`。三個輸入依次係角度、位置嘅 $x$ 分量同 $y$ 分量。角度記得加 `°`。

```text
T_{AB} := T(90°,2,1)
```

保留 `T_{AB}` 喺同一個 CAS 工作區，第 3 節會再用佢。

:::

::: info 3D 都係同一種排法

3D 用 $3\times3$ 旋轉矩陣同 $3\times1$ 位置欄。頭三欄讀三條軸，第四欄讀原點，最底一行係 $[0\quad0\quad0\quad1]$。

$$
{}^AT_B=\begin{bmatrix}0&-1&0&2\\1&0&0&1\\0&0&1&0\\0&0&0&1\end{bmatrix}.
$$

呢個例子入面，相機繞 $+z$ 轉咗 $90^\circ$，原點喺底座嘅 $(2,1,0)$。 [三維旋轉與姿態](./3d-rotations.md)

:::

## 3. 搵出積木嘅位置同姿態

喺放喺工作面嘅積木上貼一個方形定位標記（visual marker），例如 AprilTag。座標系 $C$ 跟住標記。佢嘅原點仍然喺沿相機 $+x$ 一米嘅位置，而標記相對相機兩條軸逆時針轉咗 $45^\circ$。

相機可以用標記四隻角同已知尺寸估算姿態。今題已經畀咗量度結果。俯視圖嘅虛線表示相機望向邊。控制夾爪嗰陣，將兩隻爪之間嘅連線對到同標記嘅 $x_C$ 軸平行。

<iframe :src="withBase('/interactive/m6-workcell/index.html?lang=zh&amp;frames=abc')" title="底座座標系 A、相機座標系 B 同黐喺積木上嘅座標系 C" style="display:block;width:100%;height:525px;border:0"></iframe>

<iframe :src="withBase('/interactive/m6-frame-diagram/index.html?lang=zh&amp;frames=abc&amp;diagram=only')" title="座標圖：底座 A、相機 B 同 AprilTag C" style="display:block;width:100%;height:315px;border:0"></iframe>

<img src="https://april.eecs.umich.edu/media/apriltag/apriltagrobots_overlay.jpg" alt="實物照片：貼咗 AprilTag 嘅機械人，並標出偵測結果" loading="lazy" style="display:block;width:100%;max-width:420px;height:auto;margin-inline:auto">

貼咗 AprilTag 嘅實物機械人。 [圖片來源：University of Michigan APRIL Lab](https://april.eecs.umich.edu/software/apriltag.html)

::: info 點讀座標系上下標？

睇 $\,{}^BT_C$：左上角 $B$ 話你知用邊套座標睇，右下角 $C$ 話你知睇緊邊個座標系。可以讀成**「用 $B$ 座標睇 $C$ 嘅位置同姿態」**。

用呢個矩陣乘一個點嗰陣，輸入係 $C$ 座標，輸出係 $B$ 座標。例如標記原點喺自己嘅 $C$ 座標係 $(0,0)$，乘 $\,{}^BT_C$ 之後，就得到喺相機 $B$ 座標嘅 $(1,0)$。

:::

### 由積木經相機去到底座

1. **$C\to B$。** 標記相對相機嘅軸逆時針轉咗 $45^\circ$。呢度 $\cos45^\circ=\sin45^\circ=\frac{\sqrt{2}}{2}$。$C$ 嘅原點喺 $B$ 係 $(1,0)$。用 $\,{}^BT_C$ 將積木座標轉成相機座標。
2. **$B\to A$。** 相機嘅 $+x$ 指向底座 $+y$，相機嘅 $+y$ 指向底座 $-x$，而相機原點喺 $A$ 係 $(2,1)$。用 $\,{}^AT_B$ 將頭先得到嘅相機座標轉成底座座標。

$$
C\xrightarrow{{}^BT_C}B\xrightarrow{{}^AT_B}A.
$$

將兩個矩陣乘埋。最右邊嘅矩陣先作用，所以 $C\to B$ 得到嘅座標，就係 $B\to A$ 嘅輸入。

$$
{}^AT_C={}^AT_B\,{}^BT_C
=\begin{bmatrix}0&-1&2\\1&0&1\\0&0&1\end{bmatrix}
\begin{bmatrix}\frac{\sqrt{2}}{2}&-\frac{\sqrt{2}}{2}&1\\\frac{\sqrt{2}}{2}&\frac{\sqrt{2}}{2}&0\\0&0&1\end{bmatrix}
=\begin{bmatrix}-\frac{\sqrt{2}}{2}&-\frac{\sqrt{2}}{2}&2\\\frac{\sqrt{2}}{2}&-\frac{\sqrt{2}}{2}&2\\0&0&1\end{bmatrix}.
$$

::: tip 用 GeoGebra 計算

喺同一個 CAS 工作區保留第 2 節嘅 `T_{AB}`。用同一個函數生成標記姿態 $\,{}^BT_C$，命名為 `T_{BC}`。角度係 $45^\circ$，原點喺 $B$ 座標係 $(1,0)$。

```text
T_{BC} := T(45°,1,0)
```

跟住用呢兩個已命名矩陣求 $\,{}^AT_C$。輸入

```text
T_{AC} := T_{AB} * T_{BC}
```

最右欄應該係如下。

$$
\begin{bmatrix}2\\2\\1\end{bmatrix}
$$

保留 `T_{AC}`，第 4 節會再用。

:::

### 由矩陣讀返積木喺底座嘅位置同姿態

$$
{}^AT_C=
\left[
\underbrace{\begin{matrix}-\frac{\sqrt{2}}{2}\\[2pt]\frac{\sqrt{2}}{2}\\0\end{matrix}}_{+x_C}
\quad
\underbrace{\begin{matrix}-\frac{\sqrt{2}}{2}\\[2pt]-\frac{\sqrt{2}}{2}\\0\end{matrix}}_{+y_C}
\quad
\underbrace{\begin{matrix}2\\[2pt]2\\1\end{matrix}}_{C\text{ 嘅原點}}
\right].
$$

- **位置。** 最右欄上面兩格係 $(2,2)$，即係積木座標系原點喺底座方格嘅位置。
- **姿態。** 第一欄上面兩格係 $\left(-\frac{\sqrt{2}}{2},\frac{\sqrt{2}}{2}\right)$，即係積木嘅 $+x_C$ 指向左上方，由底座 $+x_A$ 逆時針量係 $135^\circ$。第二欄係 $\left(-\frac{\sqrt{2}}{2},-\frac{\sqrt{2}}{2}\right)$，即係 $+y_C$ 指向左下方。

## 4. 由夾爪睇積木嘅位置同姿態

夾爪尖端喺底座 $A$ 座標係 $(3,2)$，兩條軸同底座嘅軸對齊。積木上嘅 AprilTag 原點喺 $A$ 係 $(2,2)$。要控制夾爪去執積木，我哋想知：**用夾爪座標 $G$ 睇，積木喺邊？**

<iframe :src="withBase('/interactive/m6-workcell/index.html?lang=zh&amp;frames=inverse')" title="AprilTag 同夾爪尖端嘅俯視座標圖" style="display:block;width:100%;height:525px;border:0"></iframe>

<iframe :src="withBase('/interactive/m6-frame-diagram/index.html?lang=zh&amp;frames=inverse&amp;diagram=only')" title="座標圖：用底座座標睇 A、C 同 G" style="display:block;width:100%;height:315px;border:0"></iframe>

第 3 節已經求到 $\,{}^AT_C$。夾爪姿態 $\,{}^AT_G$ 將夾爪座標轉成底座座標。由底座轉去夾爪，就將佢反轉成 $\,{}^GT_A$，再用 $\,{}^GT_A$ 同之前求到嘅 $\,{}^AT_C$ 求積木喺 $G$ 嘅姿態。

$$
{}^AT_G=\begin{bmatrix}1&0&3\\0&1&2\\0&0&1\end{bmatrix},
\qquad
{}^GT_A=({}^AT_G)^{-1}=\begin{bmatrix}1&0&-3\\0&1&-2\\0&0&1\end{bmatrix}.
$$

座標由 $C$ 經 $A$ 去 $G$。最右邊嘅矩陣先作用。

$$
C\xrightarrow{{}^AT_C}A\xrightarrow{{}^GT_A}G,\qquad
{}^GT_C={}^GT_A\,{}^AT_C.
$$

::: tip 用 GeoGebra 計算

保留第 3 節嘅 `T_{AC}`。用同一個函數生成夾爪姿態 $\,{}^AT_G$，命名為 `T_{AG}`，再反轉求 $\,{}^GT_A$。最後乘返 `T_{AC}`，得到 $\,{}^GT_C$。

```text
T_{AG} := T(0°,3,2)
T_{GA} := Invert(T_{AG})
T_{GC} := T_{GA} * T_{AC}
```

:::

$$
{}^GT_C=\begin{bmatrix}1&0&-3\\0&1&-2\\0&0&1\end{bmatrix}
\begin{bmatrix}
-\frac{\sqrt2}{2}&-\frac{\sqrt2}{2}&2\\
\frac{\sqrt2}{2}&-\frac{\sqrt2}{2}&2\\
0&0&1
\end{bmatrix}
=\begin{bmatrix}
-\frac{\sqrt2}{2}&-\frac{\sqrt2}{2}&-1\\
\frac{\sqrt2}{2}&-\frac{\sqrt2}{2}&0\\
0&0&1
\end{bmatrix}.
$$

讀最右欄：積木原點喺 $G$ 係 $(-1,0)$，喺方格圖上即係由夾爪沿住 $-x_G$ 向左一米。頭兩欄就係積木嘅姿態，標記嘅 $+x_C$ 由夾爪嘅 $+x_G$ 逆時針量係 $135^\circ$。

<iframe :src="withBase('/interactive/m6-workcell/index.html?lang=zh&amp;frames=gripper-view')" title="同一個三維場景，以夾爪為原點" style="display:block;width:100%;height:525px;border:0"></iframe>

::: details 如果改用積木做參考呢？

將 $\,{}^GT_C$ 反轉，就得到 $\,{}^CT_G$。由積木睇返夾爪，尖端喺標記座標係 $\left(-\frac{\sqrt2}{2},-\frac{\sqrt2}{2}\right)$。下面係以 $C$ 做原點嘅圖。

<iframe :src="withBase('/interactive/m6-workcell/index.html?lang=zh&amp;frames=tag-view')" title="同一幅座標圖以 AprilTag 為中心順時針轉 135 度" style="display:block;width:100%;height:525px;border:0"></iframe>

<iframe :src="withBase('/interactive/m6-frame-diagram/index.html?lang=zh&amp;frames=tag-view&amp;diagram=only')" title="座標圖：用 AprilTag 座標睇 A、C 同 G" style="display:block;width:100%;height:315px;border:0"></iframe>

:::

::: details 交換次序，結果有冇分別？

由 $(1,0)$ 出發，繞固定原點逆時針轉 $90^\circ$，再同平移 $(2,1)$ 比較兩種次序。最右邊嘅矩陣先作用喺個點度。

$$
R_{90}=\begin{bmatrix}0&-1&0\\1&0&0\\0&0&1\end{bmatrix},
\qquad
T=\begin{bmatrix}1&0&2\\0&1&1\\0&0&1\end{bmatrix},
\qquad
\mathbf p=\begin{bmatrix}1\\0\\1\end{bmatrix}.
$$

**先旋轉，再平移。** 先用 $R_{90}$，再用 $T$。

$$
\begin{aligned}
T R_{90}\mathbf p
&=\begin{bmatrix}1&0&2\\0&1&1\\0&0&1\end{bmatrix}
  \begin{bmatrix}0&-1&0\\1&0&0\\0&0&1\end{bmatrix}
  \begin{bmatrix}1\\0\\1\end{bmatrix}\\
&=\begin{bmatrix}1&0&2\\0&1&1\\0&0&1\end{bmatrix}
  \begin{bmatrix}0\\1\\1\end{bmatrix}
=\begin{bmatrix}2\\2\\1\end{bmatrix}.
\end{aligned}
$$

**先平移，再旋轉。** 先用 $T$，再用 $R_{90}$。

$$
\begin{aligned}
R_{90} T\mathbf p
&=\begin{bmatrix}0&-1&0\\1&0&0\\0&0&1\end{bmatrix}
  \begin{bmatrix}1&0&2\\0&1&1\\0&0&1\end{bmatrix}
  \begin{bmatrix}1\\0\\1\end{bmatrix}\\
&=\begin{bmatrix}0&-1&0\\1&0&0\\0&0&1\end{bmatrix}
  \begin{bmatrix}3\\1\\1\end{bmatrix}
=\begin{bmatrix}-1\\3\\1\end{bmatrix}.
\end{aligned}
$$

調轉次序，終點就由 $(2,2)$ 變成 $(-1,3)$。

:::

## 練習

用 GeoGebra 嘅 **CAS（運算區）** 計算。每題開一個新工作區，照上面定義一次 `T(θ,x,y)`。由已知姿態讀出角度同原點，再生成有名稱嘅矩陣，例如第 1 題輸入 `T_{AB} := T(90°,1,2)`。輸入 `T_{AC} := T_{AB} * T_{BC}` 計算。要反轉變換就用 `Invert`，例如 `T_{CB} := Invert(T_{BC})`。每個工位都用第一架小車嘅車身做 $A$，第二架小車上嘅相機做 $B$，放喺工作面嘅積木上嘅 AprilTag 做 $C$。$G$ 係另一架小車上嘅夾爪。每問先寫矩陣，再讀出原點同兩條軸嘅方向，或者寫出有正負號嘅旋轉角。

### 1. 分類工位嘅協作機械人

相機小車觀察分類托盤入面一粒有標記嘅積木。相機相對底座嘅姿態同標記相對相機嘅姿態如下：

$$
{}^AT_B=\begin{bmatrix}0&-1&1\\1&0&2\\0&0&1\end{bmatrix},\qquad
{}^BT_C=\begin{bmatrix}0&1&2\\-1&0&1\\0&0&1\end{bmatrix}.
$$

a. 求 $\,{}^AT_C$。由底座望向積木，積木喺邊同埋轉咗幾多？

b. 求 $\,{}^CT_B$。由積木望向相機，相機喺邊同埋轉咗幾多？

c. 另一架小車嘅夾爪到達 $A$ 嘅 $(1,3)$，相對 $A$ 逆時針轉咗 $90^\circ$。下面係佢嘅姿態矩陣。用 a 問嘅答案求 $\,{}^GT_C$，再讀出積木喺夾爪座標嘅位置同旋轉角。

$$
{}^AT_G=\begin{bmatrix}0&-1&1\\1&0&3\\0&0&1\end{bmatrix}.
$$

### 2. 檢查工位嘅協作機械人

喺另一個工位，相機小車觀察放喺檢查墊上嘅積木。相機同標記嘅姿態如下：

$$
{}^AT_B=\begin{bmatrix}0&1&-1\\-1&0&2\\0&0&1\end{bmatrix},\qquad
{}^BT_C=\begin{bmatrix}\frac{\sqrt2}{2}&-\frac{\sqrt2}{2}&1\\\frac{\sqrt2}{2}&\frac{\sqrt2}{2}&2\\0&0&1\end{bmatrix}.
$$

a. 求 $\,{}^AT_C$。用底座座標表示積木嘅位置同姿態。

b. 求 $\,{}^CT_B$。用積木座標表示相機嘅位置同姿態。

c. 夾爪喺 $A$ 嘅 $(2,0)$，相對 $A$ 順時針轉咗 $135^\circ$。下面係佢嘅姿態矩陣。用 a 問嘅答案求 $\,{}^GT_C$，再讀出積木喺夾爪座標嘅位置同旋轉角。

$$
{}^AT_G=\begin{bmatrix}-\frac{\sqrt2}{2}&\frac{\sqrt2}{2}&2\\-\frac{\sqrt2}{2}&-\frac{\sqrt2}{2}&0\\0&0&1\end{bmatrix}.
$$

::: details 答案

**第 1 題：分類工位**

$$
{}^AT_C=\begin{bmatrix}1&0&0\\0&1&4\\0&0&1\end{bmatrix},\qquad
{}^CT_B=\begin{bmatrix}0&-1&1\\1&0&-2\\0&0&1\end{bmatrix}.
$$

由 $A$ 睇，積木喺 $(0,4)$，兩條軸同 $A$ 對齊。由 $C$ 睇，相機喺 $(1,-2)$，逆時針轉咗 $90^\circ$。

c 問：積木喺 $G$ 嘅 $(1,1)$，順時針轉咗 $90^\circ$。

$$
{}^GT_C=({}^AT_G)^{-1}\,{}^AT_C=\begin{bmatrix}0&1&1\\-1&0&1\\0&0&1\end{bmatrix}.
$$

**第 2 題：檢查工位**

$$
{}^AT_C=\begin{bmatrix}\frac{\sqrt2}{2}&\frac{\sqrt2}{2}&1\\-\frac{\sqrt2}{2}&\frac{\sqrt2}{2}&1\\0&0&1\end{bmatrix},\qquad
{}^CT_B=\begin{bmatrix}\frac{\sqrt2}{2}&\frac{\sqrt2}{2}&-\frac{3\sqrt2}{2}\\-\frac{\sqrt2}{2}&\frac{\sqrt2}{2}&-\frac{\sqrt2}{2}\\0&0&1\end{bmatrix}.
$$

由 $A$ 睇，積木喺 $(1,1)$，順時針轉咗 $45^\circ$。由 $C$ 睇，相機喺 $\left(-\frac{3\sqrt2}{2},-\frac{\sqrt2}{2}\right)$，順時針轉咗 $45^\circ$。

c 問：積木喺 $G$ 嘅 $(0,-\sqrt2)$，逆時針轉咗 $90^\circ$。

$$
{}^GT_C=({}^AT_G)^{-1}\,{}^AT_C=\begin{bmatrix}0&-1&0\\1&0&-\sqrt2\\0&0&1\end{bmatrix}.
$$

:::
