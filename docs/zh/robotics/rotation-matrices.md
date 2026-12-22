---
title: 矩陣與座標轉換
---

<script setup>
import RotationPlot from "./RotationPlot.vue"
</script>

# 矩陣與座標轉換（Matrices and coordinate transformations）

**點解學 Robotics 要先講矩陣？**

想像你坐喺一部挖泥車上面。以你依家面向嘅方向為準，有塊大石喺你右邊 2 米、前面 1 米。你要挖嘅位置喺正右方，於是挖泥車上半部原地向右轉 $90^\circ$。

大石冇郁過。用你轉完之後嘅右方同前方做座標軸，**塊石相對於你嘅座標會變成咩？**

## 1. 用矩陣計大石嘅新座標

以你坐嘅位置做原點，右方係正 $x$，前方係正 $y$，每格代表 1 米。轉車前，指向大石嘅向量端點係 $P(2,1)$。你向右轉 $90^\circ$ 之後，原本嘅右方變成你嘅前方，原本嘅前方變成你嘅左方。先估用新座標軸讀，大石會喺邊個象限。

<RotationPlot locale="zh" />

| 轉車前讀到嘅座標分量 | 向右轉 $90^\circ$ 後，用新座標軸讀 |
| --- | --- |
| 向右 2 米 | 向前 2 米 |
| 向前 1 米 | 向左 1 米 |
| 端點喺 $P(2,1)$ | 端點喺 $P'(-1,2)$ |

大石而家喺你左邊 1 米、前面 2 米，新座標係 $(-1,2)$。圖上將新舊座標畫喺同一套方格，方便比較。數值上，車身向右轉同將舊座標向量逆時針轉 $90^\circ$ 有相同結果。

下面逐行讀<strong><u>旋轉矩陣（rotation matrix）</u></strong>。右邊乘入嘅係大石嘅舊座標，結果係用新座標軸讀到嘅座標。

- 第 1 行 $[0,-1]$ 計新 $x$：$0x_{\text{舊}}-y_{\text{舊}}=-1$。
- 第 2 行 $[1,0]$ 計新 $y$：$x_{\text{舊}}+0y_{\text{舊}}=2$。

$$
R=\begin{bmatrix}0&-1\\1&0\end{bmatrix},
\qquad
R\begin{bmatrix}2\\1\end{bmatrix}
=
\begin{bmatrix}0(2)-1(1)\\1(2)+0(1)\end{bmatrix}
=
\begin{bmatrix}-1\\2\end{bmatrix}
$$

### 怎樣解讀一個矩陣？

先睇 <strong><u>單位矩陣（identity matrix）</u></strong> $I$。今次逐欄讀，每欄由上至下讀 $x$、$y$ 分量。$I$ 嘅兩欄就係平面嘅兩個<strong><u>標準基底向量（standard basis vectors）</u></strong>。

$$
I=\begin{bmatrix}1&0\\0&1\end{bmatrix},
\qquad
\underbrace{\begin{bmatrix}1\\0\end{bmatrix}}_{\text{第 1 欄 }(\mathbf i)}
\qquad
\underbrace{\begin{bmatrix}0\\1\end{bmatrix}}_{\text{第 2 欄 }(\mathbf j)}
$$

- <strong>第 1 欄 $\mathbf i$</strong>有 $x=1$、$y=0$，指向正 $x$ 軸，即係挖泥車原本嘅右方。
- <strong>第 2 欄 $\mathbf j$</strong>有 $x=0$、$y=1$，指向正 $y$ 軸，即係挖泥車原本嘅前方。

數學上常用 $\mathbf i,\mathbf j,\mathbf k$ 表示三條軸嘅單位向量，亦可以寫做 $\hat{x},\hat{y},\hat{z}$。今節係平面，所以先用 $\mathbf i$ 同 $\mathbf j$。

而家用同一方法打直讀旋轉矩陣 $R$。

$$
R=\begin{bmatrix}0&-1\\1&0\end{bmatrix},
\qquad
\underbrace{\begin{bmatrix}0\\1\end{bmatrix}}_{\text{第 1 欄 }(R\mathbf i)}
\qquad
\underbrace{\begin{bmatrix}-1\\0\end{bmatrix}}_{\text{第 2 欄 }(R\mathbf j)}
$$

- <strong>第 1 欄</strong>有 $x=0$、$y=1$，原本指向正 $x$ 軸嘅 $\mathbf i$，喺圖上變成指向正 $y$ 軸。
- <strong>第 2 欄</strong>有 $x=-1$、$y=0$，原本指向正 $y$ 軸嘅 $\mathbf j$，喺圖上變成指向負 $x$ 軸。

<RotationPlot mode="basis" locale="zh" />

兩個方向喺同一張方格上都逆時針轉咗 $90^\circ$。用挖泥車情境講，就係車身向右轉後，原來嘅右方變成新嘅前方，原來嘅前方變成新嘅左方。

::: tip 想一想🤔

如果見到 $\begin{bmatrix}0&1\\-1&0\end{bmatrix}$，你可唔可以淨係讀兩欄，就講出原本嘅正 $x$ 同正 $y$ 方向各自去咗邊，再判斷旋轉方向同角度？

:::

### 旋轉矩陣

當旋轉角度係 $\theta$，由正 $x$ 軸出發嘅 $\mathbf i$ 轉完之後，水平同垂直分量係 $\cos\theta$ 同 $\sin\theta$。$\mathbf j$ 原本比 $\mathbf i$ 多轉 $90^\circ$，旋轉後仍然如是，所以第二欄係 $-\sin\theta$ 同 $\cos\theta$。

<RotationPlot mode="derivation" locale="zh" />

圖中取 $0^\circ<\theta<90^\circ$。藍色向量 $R\mathbf i$ 嘅長度係 1。由直角三角形讀出水平鄰邊 $\cos\theta$ 同垂直對邊 $\sin\theta$。綠色向量 $R\mathbf j$ 同正 $y$ 軸夾 $\theta$，垂直鄰邊係 $\cos\theta$，水平對邊長 $\sin\theta$。水平投影指向左，所以要加負號。

::: info 平面旋轉矩陣（2D rotation matrix）

$$
R(\theta)=
\begin{bmatrix}
\cos\theta & -\sin\theta\\
\sin\theta & \cos\theta
\end{bmatrix}
$$

喺固定方格上，$\theta>0$ 係逆時針，$\theta<0$ 係順時針。代入 $\theta=90^\circ$，就得到上面例題嘅矩陣。

:::

試吓改變挖泥車轉向嘅角度，再睇塊石喺新座標系入面嘅位置。滑桿正角代表車身向右轉，圖上座標向量就逆時針轉。

<RotationPlot mode="lab" locale="zh" />

::: details 小知識｜保持原樣、拉闊同剪斜

拖動滑桿，睇成幅網格點變。水平縮放會改變每條直線嘅橫向間距。水平剪切會按高度將每一橫行向左或右移。縮放倍數係 1 或剪切係數係 0 時，兩個網格重疊。

<RotationPlot mode="grid" locale="zh" />

| 變換 | 第 1 欄：右方基底去邊 | 第 2 欄：上方基底去邊 | 原本指去 $P(2,1)$ 嘅向量 |
| --- | --- | --- | --- |
| 單位矩陣（identity matrix） | $(1,0)$ | $(0,1)$ | 指去 $(2,1)$ |
| 水平縮放（scaling） | $(2,0)$ | $(0,1)$ | 指去 $(4,1)$ |
| 剪切（shear） | $(1,0)$ | $(1,1)$ | 指去 $(3,1)$ |

用每列資料嘅兩個基底向量，可以寫返嗰個變換嘅矩陣。試喺 GeoGebra 輸入矩陣，乘原來嘅欄向量核對。

:::

## 章末練習

以下各題都以固定嘅 $x$、$y$ 軸觀察向量，旋轉中心係原點。每題揀一個答案。

由第 1 欄估角度。正 $x$ 方向轉過 $\theta$ 之後，分量係 $\cos\theta$ 同 $\sin\theta$。逆時針取正角，順時針取負角。

| $\theta$ | $\cos\theta$ | $\sin\theta$ |
| --- | ---: | ---: |
| $30^\circ$ | $\frac{\sqrt3}{2}$ | $\frac12$ |
| $45^\circ$ | $\frac{\sqrt2}{2}$ | $\frac{\sqrt2}{2}$ |
| $60^\circ$ | $\frac12$ | $\frac{\sqrt3}{2}$ |

### A. 睇矩陣，估旋轉（5 題）

讀矩陣兩欄，睇正 $x$ 同正 $y$ 方向各自去咗邊。

1. $\begin{bmatrix}0&-1\\1&0\end{bmatrix}$
   - A. 順時針轉 90°
   - B. 逆時針轉 90°
   - C. 轉 180°
   - D. 保持原樣

2. $\begin{bmatrix}-1&0\\0&-1\end{bmatrix}$
   - A. 逆時針轉 90°
   - B. 順時針轉 90°
   - C. 保持原樣
   - D. 轉 180°

3. $\begin{bmatrix}\frac{\sqrt3}{2}&\frac12\\-\frac12&\frac{\sqrt3}{2}\end{bmatrix}$
   - A. 順時針轉 30°
   - B. 逆時針轉 30°
   - C. 順時針轉 60°
   - D. 逆時針轉 60°

4. $\begin{bmatrix}\frac{\sqrt2}{2}&-\frac{\sqrt2}{2}\\\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\end{bmatrix}$
   - A. 逆時針轉 30°
   - B. 順時針轉 45°
   - C. 逆時針轉 45°
   - D. 轉 180°

5. $\begin{bmatrix}\frac12&\frac{\sqrt3}{2}\\-\frac{\sqrt3}{2}&\frac12\end{bmatrix}$
   - A. 逆時針轉 60°
   - B. 順時針轉 30°
   - C. 逆時針轉 30°
   - D. 順時針轉 60°

### B. 睇旋轉，揀矩陣（5 題）

先估兩支基底向量會指向邊，再揀矩陣。

1. 順時針轉 90°
   - A. $\begin{bmatrix}0&-1\\1&0\end{bmatrix}$
   - B. $\begin{bmatrix}0&1\\-1&0\end{bmatrix}$
   - C. $\begin{bmatrix}-1&0\\0&-1\end{bmatrix}$
   - D. $\begin{bmatrix}1&0\\0&1\end{bmatrix}$

2. 逆時針轉 30°
   - A. $\begin{bmatrix}\frac{\sqrt3}{2}&\frac12\\-\frac12&\frac{\sqrt3}{2}\end{bmatrix}$
   - B. $\begin{bmatrix}\frac12&-\frac{\sqrt3}{2}\\\frac{\sqrt3}{2}&\frac12\end{bmatrix}$
   - C. $\begin{bmatrix}\frac12&\frac{\sqrt3}{2}\\-\frac{\sqrt3}{2}&\frac12\end{bmatrix}$
   - D. $\begin{bmatrix}\frac{\sqrt3}{2}&-\frac12\\\frac12&\frac{\sqrt3}{2}\end{bmatrix}$

3. 順時針轉 45°
   - A. $\begin{bmatrix}\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\\-\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\end{bmatrix}$
   - B. $\begin{bmatrix}\frac{\sqrt2}{2}&-\frac{\sqrt2}{2}\\\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\end{bmatrix}$
   - C. $\begin{bmatrix}\frac{\sqrt3}{2}&\frac12\\-\frac12&\frac{\sqrt3}{2}\end{bmatrix}$
   - D. $\begin{bmatrix}\frac{\sqrt3}{2}&-\frac12\\\frac12&\frac{\sqrt3}{2}\end{bmatrix}$

4. 逆時針轉 60°
   - A. $\begin{bmatrix}\frac{\sqrt3}{2}&-\frac12\\\frac12&\frac{\sqrt3}{2}\end{bmatrix}$
   - B. $\begin{bmatrix}\frac{\sqrt3}{2}&\frac12\\-\frac12&\frac{\sqrt3}{2}\end{bmatrix}$
   - C. $\begin{bmatrix}\frac12&-\frac{\sqrt3}{2}\\\frac{\sqrt3}{2}&\frac12\end{bmatrix}$
   - D. $\begin{bmatrix}\frac12&\frac{\sqrt3}{2}\\-\frac{\sqrt3}{2}&\frac12\end{bmatrix}$

5. 轉 180°
   - A. $\begin{bmatrix}1&0\\0&-1\end{bmatrix}$
   - B. $\begin{bmatrix}-1&0\\0&-1\end{bmatrix}$
   - C. $\begin{bmatrix}0&1\\-1&0\end{bmatrix}$
   - D. $\begin{bmatrix}0&-1\\1&0\end{bmatrix}$

::: details 選做｜縮放同剪切

1. 睇矩陣 $\begin{bmatrix}2&0\\0&1\end{bmatrix}$。佢做咗咩變換？
   - A. 水平拉闊至 2 倍
   - B. 垂直拉長至 2 倍
   - C. 水平剪切
   - D. 逆時針轉 90°

2. 高度 $y$ 保持原樣，每點嘅新 $x$ 係 $x-y$。邊個矩陣做到？
   - A. $\begin{bmatrix}1&0\\-1&1\end{bmatrix}$
   - B. $\begin{bmatrix}1&1\\0&1\end{bmatrix}$
   - C. $\begin{bmatrix}1&-1\\0&1\end{bmatrix}$
   - D. $\begin{bmatrix}2&0\\0&1\end{bmatrix}$

:::

::: details 參考答案

**A.** 1. B　2. D　3. A　4. C　5. D

**B.** 1. B　2. D　3. A　4. C　5. B

**選做**　1. A，$x$ 乘 2，$y$ 保持原樣。2. C，第 1 行計出 $x-y$，第 2 行保留 $y$。

:::
