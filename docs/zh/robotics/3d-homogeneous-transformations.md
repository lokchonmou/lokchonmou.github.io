---
title: 三維齊次變換
---

<script setup>
import { withBase } from 'vitepress'
</script>

# 三維齊次變換

## 1. 俯視圖睇漏咗啲咩？

一部頂置相機望住成個工作區。我哋用固定喺地面嘅<strong>全場座標系（global frame）</strong> $G$。頂置相機已經同 $G$ 做好校準，相機自己嘅光學軸係另一套軸。

小車上嘅相機用座標系 $B$，朝向全場嘅 $+y_G$，原點喺 $G$ 嘅 $(2,1,1)$ 米。積木上嘅 AprilTag 用 $C$。機械臂夾爪尖端嘅<strong>工具中心點（tool centre point，TCP）</strong>用 $T$，姿態已知。

由**俯視**切去**側視**。小車相機、標記同 TCP，邊個最高？每個原點喺全場座標嘅 $z$ 就係佢嘅高度。

<iframe :src="withBase('/interactive/3d-workcell/index.html?lang=zh')" title="三維齊次變換" style="display:block;width:100%;height:530px;border:0"></iframe>

## 2. 點讀 $4\times4$ 齊次變換？

標記原點喺相機座標係 $(1,0,\tfrac12)$。沿相機 $+x_B$ 行一米，即係沿全場 $+y_G$ 行一米。沿 $+z_B$ 行半米，即係向上半米。將呢段位移加到相機原點。

$$
{}^GT_B=\begin{bmatrix}0&-1&0&2\\1&0&0&1\\0&0&1&1\\0&0&0&1\end{bmatrix},\qquad {}^GT_B\begin{bmatrix}1\\0\\\tfrac12\\1\end{bmatrix}=\begin{bmatrix}2\\2\\\tfrac32\\1\end{bmatrix}.
$$

$\,{}^GT_B$ 嘅頭三欄表示相機三條軸喺 $G$ 嘅方向，第四欄係相機原點。點嘅最後一格補 $1$，矩陣乘法就會加上平移。

## 3. 搵標記喺全場座標嘅姿態

$\,{}^BT_C$ 即係用相機座標系 $B$ 睇標記座標系 $C$ 嘅位置同姿態，亦可以將 $C$ 座標轉成 $B$ 座標。標記原點喺 $B$ 嘅 $(1,0,\tfrac12)$，三條軸繞相機 $+x_B$ 轉咗 $+90^\circ$。頭三欄依次係 $+x_B,+z_B,-y_B$，最後一欄係標記原點。

$$
{}^BT_C=\begin{bmatrix}1&0&0&1\\0&0&-1&0\\0&1&0&\tfrac12\\0&0&0&1\end{bmatrix}.
$$

先估 $+x_C$ 喺 $G$ 指向邊，再串接 $C\to B\to G$。

$$
{}^GT_C={}^GT_B\,{}^BT_C=\begin{bmatrix}0&0&1&2\\1&0&0&2\\0&1&0&\tfrac32\\0&0&0&1\end{bmatrix}.
$$

結果顯示標記原點喺 $(2,2,\tfrac32)$。三條軸依次指向 $+y_G,+z_G,+x_G$。標記同相機嘅本體 $+x$ 都指向全場嘅 $+y_G$。

## 4. 由夾爪睇標記

機械臂控制器提供 TCP 嘅姿態。原點喺 $G$ 嘅 $(3,2,2)$。按業界常見嘅工具座標慣例，接近方向（approach vector）$+z_T$ 沿 $-z_G$ 向下。定向向量（orientation vector）$+y_T$ 沿兩隻指尖嘅連線，今題指向 $+x_G$。按右手規則，$+x_T$ 就指向 $+y_G$。由 TCP 睇，標記喺邊、面向邊？

::: info 知道兩條軸，就可以定出姿態

我哋嘅小車預設 $+x$ 向前、$+y$ 向左、$+z$ 向上。機械臂 TCP 嘅業界常見慣例係 $+z_T$ 沿工具接近工件嘅方向，$+y_T$ 平行於兩個夾爪指尖嘅連線。知道呢兩條互相垂直嘅單位軸，就可以按右手規則用叉積求第三條：$\hat{\mathbf x}_T=\hat{\mathbf y}_T\times\hat{\mathbf z}_T$。再加原點，就定出成套座標系。

<img :src="withBase('/robotics/3d-transforms/tcp-axes.png')" alt="夾爪示意圖，標出法向 x 軸、定向 y 軸同接近 z 軸" style="display:block;width:min(100%,440px);margin-inline:auto">

:::

先由標記轉去全場，再由全場轉去 TCP。第二步用已知 TCP 姿態嘅反矩陣。

$$
{}^GT_T=\begin{bmatrix}0&1&0&3\\1&0&0&2\\0&0&-1&2\\0&0&0&1\end{bmatrix},\qquad {}^GT_C=\begin{bmatrix}0&0&1&2\\1&0&0&2\\0&1&0&\tfrac32\\0&0&0&1\end{bmatrix}.
$$

$$
\begin{aligned}
{}^TT_C&=({}^GT_T)^{-1}\,{}^GT_C\\[4pt]
&=\begin{bmatrix}0&1&0&-2\\1&0&0&-3\\0&0&-1&2\\0&0&0&1\end{bmatrix}\,\begin{bmatrix}0&0&1&2\\1&0&0&2\\0&1&0&\tfrac32\\0&0&0&1\end{bmatrix}\\[4pt]
&=\begin{bmatrix}1&0&0&0\\0&0&1&-1\\0&-1&0&\tfrac12\\0&0&0&1\end{bmatrix}.
\end{aligned}
$$

標記原點喺 $T$ 嘅 $(0,-1,\tfrac12)$。由 TCP 出發，沿 $-y_T$ 行一米，再沿 $+z_T$ 向下半米。標記三條軸依次指向 $+x_T,-z_T,+y_T$。

喺 GeoGebra 輸入三個已知姿態，再核對兩個乘積。

```text
m = {{0,-1,0,2},{1,0,0,1},{0,0,1,1},{0,0,0,1}}
n = {{1,0,0,1},{0,0,-1,0},{0,1,0,1/2},{0,0,0,1}}
g = {{0,1,0,3},{1,0,0,2},{0,0,-1,2},{0,0,0,1}}
m * n
Invert(g) * (m * n)
```

## 小練習

第二個標記嘅座標系叫 $D$，佢嘅軸同小車相機對齊，原點喺 $B$ 嘅 $(1,0,0)$。求佢喺 $G$ 同 $T$ 嘅原點座標。

<iframe :src="withBase('/interactive/3d-workcell/index.html?lang=zh&amp;view=practice')" title="顯示第二個 AprilTag D 同 B、T、G 嘅練習場景" style="display:block;width:100%;height:530px;border:0"></iframe>

::: details 答案

**由相機 $B$ 去全場 $G$。** $D$ 原點沿相機 $+x_B$ 一米，即係沿全場 $+y_G$ 一米。由相機原點 $(2,1,1)$ 加上呢一米，就到 $(2,2,1)$。

$$
\mathbf p_G={}^GT_B\mathbf p_B
=\begin{bmatrix}0&-1&0&2\\1&0&0&1\\0&0&1&1\\0&0&0&1\end{bmatrix}
\begin{bmatrix}1\\0\\0\\1\end{bmatrix}
=\begin{bmatrix}2\\2\\1\\1\end{bmatrix}.
$$

**由全場 $G$ 去 TCP $T$。** 由 TCP 嘅 $(3,2,2)$ 指向標記嘅 $(2,2,1)$，用全場軸量度嘅位移係 $(-1,0,-1)$。換成 TCP 嘅軸，即係沿 $-y_T$ 一米，再沿 $+z_T$ 向下一米。

$$
\mathbf p_T=({}^GT_T)^{-1}\mathbf p_G
=\begin{bmatrix}0&1&0&-2\\1&0&0&-3\\0&0&-1&2\\0&0&0&1\end{bmatrix}
\begin{bmatrix}2\\2\\1\\1\end{bmatrix}
=\begin{bmatrix}0\\-1\\1\\1\end{bmatrix}.
$$

所以 **$D$ 嘅原點喺 $T$ 係 $(0,-1,1)$**。切去**側視**，可以對照標記比 TCP 低一米。

:::


## 練習

兩題都用返例題嘅矩陣。$\,{}^GT_B$ 係小車相機喺全場座標嘅姿態，$\,{}^GT_T$ 係夾爪 TCP 喺全場座標嘅姿態。

$$
{}^GT_B=\begin{bmatrix}0&-1&0&2\\1&0&0&1\\0&0&1&1\\0&0&0&1\end{bmatrix},
\qquad
{}^GT_T=\begin{bmatrix}0&1&0&3\\1&0&0&2\\0&0&-1&2\\0&0&0&1\end{bmatrix}.
$$

### 1. 檢查第二粒積木

積木上嘅 AprilTag 座標系叫 $E$。佢三條軸同相機嘅軸方向一樣，所以旋轉部分係單位矩陣。佢嘅原點沿相機 $+x_B$ 方向兩米，喺 $B$ 係 $(2,0,0)$。

$$
{}^BT_E=\begin{bmatrix}1&0&0&2\\0&1&0&0\\0&0&1&0\\0&0&0&1\end{bmatrix}.
$$

計算 $\,{}^TT_E$，再讀最右欄上面三格，寫出標記喺 TCP 座標系 $T$ 嘅位置。

### 2. 搵出高台上嘅積木

高台上嘅 AprilTag 座標系叫 $F$。佢三條軸相對相機繞 $+z_B$ 轉咗 $180^\circ$，所以 $x$、$y$ 軸反向，$z$ 軸保持原方向。佢嘅原點喺 $B$ 係 $(1,1,1)$。

$$
{}^BT_F=\begin{bmatrix}-1&0&0&1\\0&-1&0&1\\0&0&1&1\\0&0&0&1\end{bmatrix}.
$$

計算 $\,{}^TT_F$，再讀最右欄上面三格，寫出標記喺 TCP 座標系 $T$ 嘅位置。

::: details 答案

由標記串接到相機，再經全場座標轉到 TCP。

**第 1 題。**

$$
{}^TT_E=({}^GT_T)^{-1}\,{}^GT_B\,{}^BT_E=\begin{bmatrix}1&0&0&1\\0&-1&0&-1\\0&0&-1&1\\0&0&0&1\end{bmatrix}.
$$

讀最右欄，標記喺 $T$ 嘅位置係 $(1,-1,1)$。

**第 2 題。**

$$
{}^TT_F=({}^GT_T)^{-1}\,{}^GT_B\,{}^BT_F=\begin{bmatrix}-1&0&0&0\\0&1&0&-2\\0&0&-1&0\\0&0&0&1\end{bmatrix}.
$$

讀最右欄，標記喺 $T$ 嘅位置係 $(0,-2,0)$。

:::
