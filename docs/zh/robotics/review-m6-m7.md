---
title: "Lv2｜2D 同 3D 齊次變換複習"
---

# Lv2｜2D 同 3D 齊次變換複習

**測驗重點。** 讀變換矩陣、揀串接次序、按需要求反矩陣，再由最右欄讀位置。$G$ 係全場座標、$B$ 係相機、$C$ 係標記、$T$ 係夾爪 TCP。

<div class="review-comparison">

<section class="review-panel">

## 例題 1｜2D：用夾爪座標睇標記

相機喺 $(2,1)$ 嘅位置係 $G$，朝向 $+y_G$。相機見到標記喺正前方一米，標記嘅軸同相機對齊。TCP 喺 $(3,2)$ 嘅位置係 $G$，兩條軸同 $G$ 對齊。

$$
\begin{aligned}
{}^GT_B&=\begin{bmatrix}0&-1&2\\1&0&1\\0&0&1\end{bmatrix},\\[4pt]
{}^BT_C&=\begin{bmatrix}1&0&1\\0&1&0\\0&0&1\end{bmatrix},\\[4pt]
{}^GT_T&=\begin{bmatrix}1&0&3\\0&1&2\\0&0&1\end{bmatrix}.
\end{aligned}
$$

先由 $C\to B\to G$ 串接到全場座標，再反轉 TCP 姿態完成最後一步 $G\to T$。

$$
{}^GT_C={}^GT_B\,{}^BT_C=\begin{bmatrix}0&-1&2\\1&0&2\\0&0&1\end{bmatrix},
\qquad
{}^TT_C=({}^GT_T)^{-1}{}^GT_C
=\begin{bmatrix}0&-1&-1\\1&0&0\\0&0&1\end{bmatrix}.
$$

讀最右欄上面兩格。標記喺 $T$ 嘅 $(-1,0)$。

</section>

<section class="review-panel">

## 例題 2｜3D：用夾爪座標睇標記

保持俯視圖嘅位置。相機升到 $1$ 米，標記升到 $1.5$ 米，再將標記繞相機 $+x_B$ 轉 $90^\circ$。TCP 喺 $G$ 嘅位置係 $(3,2,2)$，$+z_T$ 向下，$+y_T$ 沿 $+x_G$。

$$
\begin{aligned}
{}^GT_B&=\begin{bmatrix}0&-1&0&2\\1&0&0&1\\0&0&1&1\\0&0&0&1\end{bmatrix},\\[4pt]
{}^BT_C&=\begin{bmatrix}1&0&0&1\\0&0&-1&0\\0&1&0&\tfrac12\\0&0&0&1\end{bmatrix},\\[4pt]
{}^GT_T&=\begin{bmatrix}0&1&0&3\\1&0&0&2\\0&0&-1&2\\0&0&0&1\end{bmatrix}.
\end{aligned}
$$

串接次序仍然係 $C\to B\to G\to T$。

$$
{}^GT_C=\begin{bmatrix}0&0&1&2\\1&0&0&2\\0&1&0&\tfrac32\\0&0&0&1\end{bmatrix},
\qquad
{}^TT_C=({}^GT_T)^{-1}{}^GT_C
=\begin{bmatrix}1&0&0&0\\0&0&1&-1\\0&-1&0&\tfrac12\\0&0&0&1\end{bmatrix}.
$$

讀最右欄上面三格。標記喺 $T$ 嘅 $(0,-1,\tfrac12)$。其中 $+\tfrac12$ 沿 $+z_T$；呢條軸喺全場座標指向下方。

</section>

</div>

## 練習

每題先求標記喺 $G$ 嘅位置，再求佢喺 $T$ 嘅位置。寫出矩陣乘積，由最右欄讀座標，再用 GeoGebra 核對。

### M6｜平面工位
[原有練習](./homogeneous-transformations.md)

#### M6.1 相機同夾爪

用例題 1 嘅相機同 TCP。另一個標記嘅座標系係 $E$，佢嘅軸同 $B$ 對齊，原點係 $B$（用 $(2,1)$ 座標）。
   $$
   {}^BT_E=\begin{bmatrix}1&0&2\\0&1&1\\0&0&1\end{bmatrix}.
   $$
   a. 求積木姿態 $\,{}^GT_E$。b. 求相機相對積木嘅姿態 $\,{}^ET_B$。c. 用例題嘅 TCP 求 $\,{}^TT_E$，再讀積木位置。

#### M6.2 分類托盤

用返 2D 例題嘅相機姿態。積木座標系係 $H$.

$$
{}^BT_H=\begin{bmatrix}0&-1&2\\1&0&-1\\0&0&1\end{bmatrix},\qquad {}^GT_T=\begin{bmatrix}0&-1&4\\1&0&1\\0&0&1\end{bmatrix}.
$$

a. 求 $\,{}^GT_H$，讀積木喺 $G$ 嘅位置同軸方向。

b. 求 $\,{}^HT_B$，讀相機喺積木座標嘅位置同軸方向。

c. 用上面嘅夾爪姿態求 $\,{}^TT_H$，讀積木喺 $T$ 嘅位置同軸方向。

#### M6.3 上料工位

用返 2D 例題嘅相機姿態。積木座標系係 $J$.

$$
{}^BT_J=\begin{bmatrix}-1&0&1\\0&-1&2\\0&0&1\end{bmatrix},\qquad {}^GT_T=\begin{bmatrix}-1&0&1\\0&-1&3\\0&0&1\end{bmatrix}.
$$

a. 求 $\,{}^GT_J$，讀積木喺 $G$ 嘅位置同軸方向。

b. 求 $\,{}^JT_B$，讀相機喺積木座標嘅位置同軸方向。

c. 用上面嘅夾爪姿態求 $\,{}^TT_J$，讀積木喺 $T$ 嘅位置同軸方向。

### M7｜三維工位
[原有練習](./3d-homogeneous-transformations.md)

#### M7.1 相機旁邊嘅積木

用例題 2 嘅相機同 TCP。另一個標記嘅座標系係 $F$，原點係 $B$（用 $(2,1,0)$ 座標）。佢嘅軸繞相機 $+z_B$ 轉 $180^\circ$。
   $$
   {}^BT_F=\begin{bmatrix}-1&0&0&2\\0&-1&0&1\\0&0&1&0\\0&0&0&1\end{bmatrix}.
   $$

#### M7.2 高架板

用返 3D 例題嘅相機同 TCP 姿態。標記 $K$ 喺相機座標係 $(2,0,1)$，姿態係繞相機 y 軸正轉 90°。計算 $\,{}^TT_K$，只由最右欄讀出標記嘅位置。

$$
{}^BT_K=\begin{bmatrix}0&0&1&2\\0&1&0&0\\-1&0&0&1\\0&0&0&1\end{bmatrix}.
$$

#### M7.3 低架板

用返 3D 例題嘅相機同 TCP 姿態。標記 $L$ 喺相機座標係 $(1,1,-1)$，姿態係繞相機 z 軸負轉 90°。計算 $\,{}^TT_L$，只由最右欄讀出標記嘅位置。

$$
{}^BT_L=\begin{bmatrix}0&1&0&1\\-1&0&0&1\\0&0&1&-1\\0&0&0&1\end{bmatrix}.
$$

3. **揀串接次序。** 已知 $\,{}^GT_C$ 同 $\,{}^GT_T$。有同學寫 $\,{}^TT_C={}^GT_T\,{}^GT_C$。邊個因子要改？解釋中間啲座標系點解接唔上。

::: details 答案

1. $\,{}^GT_E={}^GT_B\,{}^BT_E$ 畀出位置 $(1,3)$（喺 $G$）。再用 $\,{}^TT_E=({}^GT_T)^{-1}{}^GT_E$ 得到 $(-2,1)$（喺 $T$）。
   b 問用 $\,{}^ET_B=({}^BT_E)^{-1}$，相機喺 $E$ 係 $(-2,-1)$，兩套軸對齊。
2. $\,{}^GT_F={}^GT_B\,{}^BT_F$ 畀出位置 $(1,3,1)$（喺 $G$）。再用 $\,{}^TT_F=({}^GT_T)^{-1}{}^GT_F$ 得到 $(1,-2,1)$（喺 $T$）。
3. 右邊因子輸出 $G$ 座標。左邊因子要接收 $G$ 座標，輸出 $T$ 座標，所以用 $\,{}^TT_G=({}^GT_T)^{-1}$。


**M6.2**

$$
\begin{aligned}{}^GT_H&=\begin{bmatrix}-1&0&3\\0&-1&3\\0&0&1\end{bmatrix},\\{}^HT_B&=\begin{bmatrix}0&1&1\\-1&0&2\\0&0&1\end{bmatrix},\\{}^TT_H&=\begin{bmatrix}0&-1&2\\1&0&1\\0&0&1\end{bmatrix}.\end{aligned}
$$

a、b、c 嘅位置依次係 $(3,3)$, $(1,2)$, $(2,1)$。兩條軸嘅方向依次係 $-x,-y$, $-y,+x$, $+y,-x$.

**M6.3**

$$
\begin{aligned}{}^GT_J&=\begin{bmatrix}0&1&0\\-1&0&2\\0&0&1\end{bmatrix},\\{}^JT_B&=\begin{bmatrix}-1&0&1\\0&-1&2\\0&0&1\end{bmatrix},\\{}^TT_J&=\begin{bmatrix}0&-1&1\\1&0&1\\0&0&1\end{bmatrix}.\end{aligned}
$$

a、b、c 嘅位置依次係 $(0,2)$, $(1,2)$, $(1,1)$。兩條軸嘅方向依次係 $-y,+x$, $-x,-y$, $+y,-x$.

**M7.2**

$$
\begin{aligned}{}^GT_K&={}^GT_B\,{}^BT_K=\begin{bmatrix}0&-1&0&2\\0&0&1&3\\-1&0&0&2\\0&0&0&1\end{bmatrix},\\{}^TT_K&=({}^GT_T)^{-1}\,{}^GT_K=\begin{bmatrix}0&0&1&1\\0&-1&0&-1\\1&0&0&0\\0&0&0&1\end{bmatrix}.\end{aligned}
$$

喺 TCP 座標嘅位置：$(1,-1,0)$.

**M7.3**

$$
\begin{aligned}{}^GT_L&={}^GT_B\,{}^BT_L=\begin{bmatrix}1&0&0&1\\0&1&0&2\\0&0&1&0\\0&0&0&1\end{bmatrix},\\{}^TT_L&=({}^GT_T)^{-1}\,{}^GT_L=\begin{bmatrix}0&1&0&0\\1&0&0&-2\\0&0&-1&2\\0&0&0&1\end{bmatrix}.\end{aligned}
$$

喺 TCP 座標嘅位置：$(0,-2,2)$.

:::

<style>
.review-comparison { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 1rem; }
.review-panel { min-width: 0; padding: .8rem; border: 1px solid var(--vp-c-divider); border-radius: .6rem; }
.review-panel mjx-container[display="true"] { max-width: 100%; overflow-x: auto; overflow-y: hidden; }
@media (max-width: 760px) { .review-comparison { grid-template-columns: minmax(0,1fr); } }
</style>
