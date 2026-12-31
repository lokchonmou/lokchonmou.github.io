---
title: 附章一｜由旋轉矩陣到四元數與遊戲圖像
---

<script setup>
import { withBase } from "vitepress"
</script>

# 附章一｜由旋轉矩陣到四元數與遊戲圖像（From Rotation Matrices to Quaternions and Game Graphics）

## 1. 轉一次，可唔可以做到轉兩次嘅效果？

開始時，將太空船嘅本體軸同參考軸對齊。先繞本體 $z$ 軸轉 $+90^\circ$，再繞轉完後嘅本體 $x$ 軸轉 $+90^\circ$。呢個係[三維旋轉與姿態](./3d-rotations.md)入面嘅同一個例子。

$$
R=R_z(90^\circ)R_x(90^\circ)
=\begin{bmatrix}0&0&1\\1&0&0\\0&1&0\end{bmatrix}.
$$

打直讀矩陣三欄。原本嘅 $+x$ 指向 $+y$，原本嘅 $+y$ 指向 $+z$，原本嘅 $+z$ 指向 $+x$。沿住 $\begin{bmatrix}1\\1\\1\end{bmatrix}$ 嘅斜軸轉一次 $+120^\circ$，就會得到同一個最終姿態。

撳 <strong>播放</strong>，留意紅色 $x$、綠色 $y$ 同藍色 $z$ 箭嘴。兩邊會沿唔同路徑旋轉，最後停喺同一個姿態。你亦可以撳 <strong>顯示最終三軸</strong> 直接對比。

<iframe :src="withBase('/interactive/rotation-comparison/index.html?lang=zh')" title="比較繞本體軸轉兩次同繞斜軸轉一次" style="display:block;width:100%;height:520px;border:0"></iframe>

## 2. 用四元數表示同一個旋轉

<strong>單位四元數（unit quaternion）</strong>可以用四個實數表示呢個旋轉。先將旋轉軸化做單位向量。斜軸方向向量嘅長度係 $\sqrt{3}$，所以單位軸係 $\mathbf u=\frac{1}{\sqrt{3}}\begin{bmatrix}1\\1\\1\end{bmatrix}$。

用半角計四個數。第一個放 cosine，另外三個就用單位軸嘅三個分量各自乘 sine。

$$
q=\left(\cos\frac{\omega}{2},\
u_x\sin\frac{\omega}{2},\
u_y\sin\frac{\omega}{2},\
u_z\sin\frac{\omega}{2}\right).
$$

呢度 $\omega=120^\circ$，所以代入 $60^\circ$。第一個數係 $\cos60^\circ=\frac12$。

單位軸嘅 $x$、$y$、$z$ 分量都係 $\frac{1}{\sqrt3}$。後面三個數就各自用呢個分量乘 $\sin60^\circ$：

$$
\underbrace{\frac{1}{\sqrt3}}_{\text{單位軸嘅分量}}
\;\times\;
\underbrace{\frac{\sqrt3}{2}}_{\sin60^\circ}
=\frac12.
$$

兩個 $\sqrt3$ 約走，所以後三個數都係 $\frac12$。

$$
q=\left(\frac12,\frac12,\frac12,\frac12\right).
$$

將四格讀成 $(w,x,y,z)$。$w=\cos(\omega/2)$，而 $x=u_x\sin(\omega/2)$、$y=u_y\sin(\omega/2)$、$z=u_z\sin(\omega/2)$。$u_x,u_y,u_z$ 係單位軸嘅分量，$x,y,z$ 係乘完 sine 之後寫入四元數嘅分量。

太空船實際轉 $120^\circ$，計四元數嗰陣用嘅半角係 $60^\circ$。

::: details 四元數嘅其他寫法

| 格式 | 呢個例子 |
| --- | --- |
| 純量放前面 $(w,x,y,z)$，今章用呢種 | $(\tfrac12,\tfrac12,\tfrac12,\tfrac12)$ |
| 純量放最後 $(x,y,z,w)$，有啲軟件用呢種 | $(\tfrac12,\tfrac12,\tfrac12,\tfrac12)$ |
| 分開純量同向量 $(w,\mathbf v)$ | $\left(\tfrac12,\begin{bmatrix}\tfrac12\\\tfrac12\\\tfrac12\end{bmatrix}\right)$ |
| 代數寫法 $w+xi+yj+zk$ | $\tfrac12+\tfrac12 i+\tfrac12 j+\tfrac12 k$ |

呢個例子啱啱四個數都一樣，調轉次序都睇唔出。如果繞 $+z$ 轉 $90^\circ$，純量放前面係 $(\tfrac{\sqrt2}{2},0,0,\tfrac{\sqrt2}{2})$，純量放最後就係 $(0,0,\tfrac{\sqrt2}{2},\tfrac{\sqrt2}{2})$。睇或者輸入四元數嗰陣，先對清楚分量次序。

$i,j,k$ 係四元數代數嘅三個虛基底單位（imaginary basis units），各自平方都係 $-1$。可以將佢哋理解成向量部分三個互相垂直嘅基底方向，對應 $x,y,z$。見到 $w+xi+yj+zk$，順序讀出四個實數係數就得。

四元數代數有好多用途。今章用四元數表示旋轉，用軸同角度嘅公式計四個實數就夠。

:::

::: info 一點歷史

Euler 喺十八世紀七十年代研究剛體旋轉，佢證明繞固定點嘅合成旋轉可以用一條軸同一個角度表示。Hamilton 喺 1843 年提出四元數。到 1985 年，Ken Shoemake 示範點樣用單位四元數喺兩個姿態之間做平滑旋轉動畫。

[Euler 原文](https://scholarlycommons.pacific.edu/euler-works/478/) · [Hamilton 四元數研究](https://www.maths.tcd.ie/pub/HistMath/People/Hamilton/Quaternions.html) · [Shoemake 論文](https://www.cs.cmu.edu/~kiranb/animation/p245-shoemake.pdf)

:::

## 3. 點解遊戲引擎兩樣都用？

遊戲點樣記住太空船面向邊度？Unity 係一個遊戲引擎，有編輯器畀你砌 3D 場景。喺 Inspector 可以改物件角度，Unity 內部就用四元數儲存旋轉。單位四元數用四個數，$3\times3$ 旋轉矩陣用九個數。

![Unity 編輯器，顯示 3D 場景同 Inspector 面板](https://docs.unity3d.com/2022.3/Documentation/uploads/Main/using-editor-window.png)

喺<strong>場景視窗（Scene view）</strong>可以擺放 3D 物件。<strong>Inspector</strong> 會顯示你揀咗嘅物件設定。 [圖片來源：Unity 使用手冊](https://docs.unity3d.com/2022.3/Documentation/Manual/UsingTheEditor.html)

想像一部相機喺兩個關鍵影格（keyframes）之間轉動。用球面線性插值（SLERP），相機可以平滑咁由一個姿態轉去另一個。用四元數儲存同更新姿態，可以避開[三維旋轉與姿態](./3d-rotations.md)入面 yaw、pitch、roll 嘅奇異點。將同一姿態寫返做 Euler angles 時，奇異點仍然可以出現。

遊戲引擎亦用矩陣轉換模型上嘅點，再將相機見到嘅畫面投影落螢幕。

[Unity 旋轉與姿態](https://docs.unity3d.com/6000.0/Documentation/Manual/QuaternionAndEulerRotationsInUnity.html) · [Unity 透視投影矩陣](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Matrix4x4.Perspective.html)

## 4. 由 3D 點去到 2D 螢幕

兩艘一模一樣嘅船面向相機，其中一艘遠一倍。兩艘船喺畫面上會有幾闊？

跟住船身上一個頂點，先由船身座標轉去世界座標，再轉去相機座標。用<strong>投影矩陣（projection matrix）</strong>得到齊次座標，再除以新嘅 $w$，最後映射落螢幕。呢步除法叫<strong>透視除法（perspective divide）</strong>。

用簡單嘅相機模型，$Z$ 係相機前方嘅正深度，$f$ 係焦距（focal length）。投影令 $w=Z$，所以由畫面中心量度嘅座標係

$$
x=\frac{fX}{Z},\qquad y=\frac{fY}{Z}.
$$

試吓將船身深度由 5 米改到 10 米。紫色長方形標示我哋量度嘅船身範圍，實際闊度一直係 2 米，藍色投影就會縮細。

<iframe :src="withBase('/interactive/perspective-projection/index.html?lang=zh')" title="可以移動太空船嘅三維透視投影圖" style="display:block;width:100%;height:545px;border:0"></iframe>

### 例題：艘船喺畫面上有幾闊？

遊戲相機嘅焦距係 $400$ 像素。一艘闊 $2$ 米嘅太空船正對相機，船身中心喺 $Z=5$ 米。左右邊緣嘅深度都係 $5$ 米，橫向位置分別係 $X=-1$ 米同 $X=+1$ 米。

$$
x_{\mathrm{left}}=400\frac{-1}{5}=-80\ \mathrm{px},
\qquad
x_{\mathrm{right}}=400\frac{1}{5}=80\ \mathrm{px}.
$$

呢兩個位置由畫面中心量起。艘船喺畫面上闊 $80-(-80)=160$ 像素。將艘船直線移遠到 $Z=10$ 米，左右邊緣就變成 $-40$ 同 $+40$ 像素，所以同一艘船喺畫面上只剩 $80$ 像素闊。

## 5. 早期遊戲點樣畫出深度？

**Elite（BBC Micro，1984）**。每艘船都有三條姿態向量，同旋轉矩陣三條基底方向嘅作用一樣。遊戲用佢哋旋轉船身頂點，按深度投影，再將睇得見嘅邊連起，畫成線框船。 [Elite 姿態向量](https://elite.bbcelite.com/deep_dives/orientation_vectors.html) · [Elite 螢幕座標](https://elite.bbcelite.com/deep_dives/extended_screen_coordinates.html)

<img src="https://elite.bbcelite.com/images/general/Elite-BBCMicro.png" alt="BBC Micro 版 Elite 畫面，顯示白色線框飛船同駕駛艙儀表" loading="lazy" style="display:block;width:100%;max-width:360px;height:auto;margin-inline:auto">

留意黑色太空入面白色嘅飛船輪廓，下面嗰部分係駕駛艙儀表。 [截圖來源：Elite on the 6502](https://elite.bbcelite.com/cassette/)

**Wolfenstein 3D（1992）**。遊戲喺 2D 地圖上用射線投射（raycasting）搵牆，每條射線對應畫面上一條直柱。牆越近，直柱就越高，平面地圖畫出嚟就似一條 3D 走廊。 [Wolfenstein 式射線投射](https://lodev.org/cgtutor/raycasting)

<img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2270/0000002413.600x338.jpg" alt="Wolfenstein 3D 第一身畫面，顯示守衛同有紋理嘅牆身" loading="lazy" style="display:block;width:100%;max-width:360px;height:auto;margin-inline:auto">

望過守衛，留意兩邊牆身。越入面嘅牆，紋理喺畫面上就越細。 [截圖來源：Steam 官方遊戲頁](https://store.steampowered.com/app/2270/Wolfenstein_3D/)

## 快問快答

1. 繞斜軸轉 $120^\circ$ 嘅四元數，第一個 $\frac12$ 係點得出？點解後三個數一樣？
2. 如果太空船嘅深度變成兩倍，畫面闊度會點變？

::: details 答案

1. 第一個係 $\cos60^\circ=\frac12$。單位軸嘅三個分量相等，再各自乘 $\sin60^\circ$。
2. 畫面闊度會變成一半。

:::

[附章二｜相機像素到場地真實座標（Shear → Homography）](./camera-pixels-to-arena-coordinates.md)
