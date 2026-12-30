---
title: 三維旋轉與姿態
---

<script setup>
import { withBase } from "vitepress"
</script>

# 三維旋轉與姿態（3D rotations and orientation）

## 1. 機械人點樣喺三維空間轉向？

企喺機械人後面，面向同一方向。今章用嘅<strong>本體座標系（body frame）</strong>係<strong>正 $x$ 向前、正 $y$ 向左、正 $z$ 向上</strong>。 [ROS REP-103](https://github.com/ros-infrastructure/rep/blob/master/rep-0103.rst#axis-orientation)

<div style="width: 60%; margin-inline: auto;">

![兩個並排嘅右手手勢。左圖食指、中指、拇指分別指向正 x、正 y、正 z。右圖拇指沿正軸伸出，四指屈曲方向表示正旋轉。](../../en/robotics/assets/m5/right-hand-rules.png)

</div>

<strong>左圖｜用三隻手指定座標軸。</strong> 用右手，食指指 $+x$，中指指 $+y$，拇指指 $+z$。

<strong>右圖｜用拇指同四指定正角。</strong> 右手拇指指向所選旋轉軸嘅正方向，四指彎曲嘅方向就係正旋轉。由正軸嗰端望向原點，正角轉動睇落係逆時針。

插圖以 [Acdx 嘅三指圖](https://commons.wikimedia.org/wiki/File:Right_hand_rule_cross_product.svg)（[CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)）同 [Wizard191 嘅公有領域握拳圖](https://commons.wikimedia.org/wiki/File:Right-hand_grip_rule.svg)為參考，由 ImageGen 生成。改編圖以 CC BY-SA 3.0 發布。

## 2. 由三條軸睇機械人姿態

固定一套<strong>參考座標軸（reference axes）</strong>，起初將機械人嘅三條本體軸同佢對齊。呢個姿態可以寫成<strong>單位矩陣（identity matrix）</strong> $I$。

$$
I=
\begin{bmatrix}
1&0&0\\
0&1&0\\
0&0&1
\end{bmatrix},
\qquad
\underbrace{\begin{bmatrix}1\\0\\0\end{bmatrix}}_{\text{第 1 欄：}\mathbf i}
\quad
\underbrace{\begin{bmatrix}0\\1\\0\end{bmatrix}}_{\text{第 2 欄：}\mathbf j}
\quad
\underbrace{\begin{bmatrix}0\\0\\1\end{bmatrix}}_{\text{第 3 欄：}\mathbf k}
$$

每一欄打直讀，由上至下係 $x,y,z$ 分量。第一欄係機械人嘅向前箭，第二欄係向左箭，第三欄係向上箭。喺 $I$ 入面，三支箭依次指向參考軸嘅 $+x,+y,+z$。

<strong>例題 1｜預測姿態。</strong> 俾機械人繞自己嘅 $z$ 軸轉 $+90^\circ$。用返同一個方法，逐欄讀出新方向。

$$
R_z(90^\circ)=
\begin{bmatrix}
0&-1&0\\
1&0&0\\
0&0&1
\end{bmatrix},
\qquad
\underbrace{\begin{bmatrix}0\\1\\0\end{bmatrix}}_{\text{第 1 欄：}R\mathbf i}
\quad
\underbrace{\begin{bmatrix}-1\\0\\0\end{bmatrix}}_{\text{第 2 欄：}R\mathbf j}
\quad
\underbrace{\begin{bmatrix}0\\0\\1\end{bmatrix}}_{\text{第 3 欄：}R\mathbf k}
$$

向前箭而家指向參考軸嘅 $+y$，向左箭指 $-x$，向上箭仍然指 $+z$。<strong>矩陣每欄話你知一條本體軸指去邊，分量全部用同一套固定參考軸讀。</strong>

### 先估，再寫旋轉矩陣

下面嘅圖用同一個斜視角度。虛線係固定參考軸，實線係轉完之後嘅機械人本體軸。

保持參考軸固定。每題由單位矩陣 $I$ 開始，先預測旋轉結果，再寫出完整嘅 $3\times3$ 旋轉矩陣。

1. 繞 $x$ 軸轉 $+90^\circ$，寫出 $R_x(90^\circ)$。

   ![繞 x 軸正轉 90 度後嘅本體三軸。虛線係固定參考軸。](../../en/robotics/assets/m5/predict-rotation-x.svg)

2. 繞 $y$ 軸轉 $+90^\circ$，寫出 $R_y(90^\circ)$。

   ![繞 y 軸正轉 90 度後嘅本體三軸。虛線係固定參考軸。](../../en/robotics/assets/m5/predict-rotation-y.svg)

3. 繞 $z$ 軸轉 $+90^\circ$，寫出 $R_z(90^\circ)$。

   ![繞 z 軸正轉 90 度後嘅本體三軸。虛線係固定參考軸。](../../en/robotics/assets/m5/predict-rotation-z.svg)

::: details 核對旋轉矩陣

$$
R_x(90^\circ)=\begin{bmatrix}1&0&0\\0&0&-1\\0&1&0\end{bmatrix},
\qquad
R_y(90^\circ)=\begin{bmatrix}0&0&1\\0&1&0\\-1&0&0\end{bmatrix}
$$

$$
R_z(90^\circ)=\begin{bmatrix}0&-1&0\\1&0&0\\0&0&1\end{bmatrix}
$$

:::

由上面望落去，呢個例題就係[上一章](./rotation-matrices.md#旋轉矩陣)喺 $xy$ 平面見過嘅旋轉，垂直方向保持原樣。

<strong>例題 2｜由姿態判斷旋轉。</strong> 三支箭依次指向參考軸嘅 $+z,+y,-x$。向左箭仍然指 $+y$，旋轉軸係 $y$。繞 $y$ 正轉 $90^\circ$ 會令 $+x$ 指向 $-z$。今次 $+x$ 轉去 $+z$，所以角度係 $-90^\circ$。

![例題姿態。向前箭指向參考正 z，向左箭指向正 y，向上箭指向負 x。](../../en/robotics/assets/m5/worked-pose.svg)

依次將向前、向左、向上嘅方向寫成三欄。三支箭分別指向 $+z$、$+y$ 同 $-x$。

$$
R_y(-90^\circ)=
\begin{bmatrix}
0&0&-1\\
0&1&0\\
1&0&0
\end{bmatrix}
$$

::: tip 想一想🤔

1. 由單位矩陣 $I$ 開始，繞固定 $x$ 軸轉 $180^\circ$。寫出完整嘅 $3\times3$ 旋轉矩陣。
2. 機械人嘅向前、向左同向上三條軸，依次指向參考軸嘅 $-y,+x,+z$。寫出完整嘅 $3\times3$ 旋轉矩陣。

:::

::: details 隨堂答案

$$
\text{(1)}\quad \begin{bmatrix}1&0&0\\0&-1&0\\0&0&-1\end{bmatrix}
\qquad
\text{(2)}\quad \begin{bmatrix}0&1&0\\-1&0&0\\0&0&1\end{bmatrix}
$$

:::

::: info 參考｜三條軸嘅旋轉矩陣

$$
R_x(\theta)=\begin{bmatrix}1&0&0\\0&\cos\theta&-\sin\theta\\0&\sin\theta&\cos\theta\end{bmatrix}
$$

$$
R_y(\theta)=\begin{bmatrix}\cos\theta&0&\sin\theta\\0&1&0\\-\sin\theta&0&\cos\theta\end{bmatrix}
$$

$$
R_z(\theta)=\begin{bmatrix}\cos\theta&-\sin\theta&0\\\sin\theta&\cos\theta&0\\0&0&1\end{bmatrix}
$$

評核重點係讀出同預測轉 $+90^\circ$、$180^\circ$ 同 $-90^\circ$ 後嘅軸方向。

:::

## 3. 歐拉角同 Yaw、Pitch、Roll

用三次繞軸旋轉可以描述一個姿態。相鄰兩次要用唔同軸，合共有<strong>12 種軸序</strong>。其中六種第一同第三條軸相同，例如 ZYZ；另外六種用三條唔同嘅軸，例如 ZYX。今章用<strong>ZYX yaw、pitch、roll</strong>，屬於泰特–布萊恩角（Tait–Bryan angles）。 [Corke：三維姿態](https://petercorke.com/rvc3p/i-fundamentals/2-representing-position-orientation/)

| 角度 | 旋轉軸 |
| --- | --- |
| 偏航（yaw）$\psi$ | $z$ |
| 俯仰（pitch）$\theta$ | $y$ |
| 滾轉（roll）$\phi$ | $x$ |

<div style="width: 60%; margin-inline: auto;">

![飛機嘅三條本體軸。紅色 x 軸沿機身向前，標 Roll。綠色 y 軸沿左翼方向，標 Pitch。藍色 z 軸向上，標 Yaw。](../../en/robotics/assets/m5/aircraft-yaw-pitch-roll.png)

</div>

用今章嘅本體座標睇飛機。<strong>滾轉（roll）</strong>繞紅色 $x$ 軸，令兩邊機翼一高一低；<strong>俯仰（pitch）</strong>繞綠色 $y$ 軸，令機頭抬高或壓低；<strong>偏航（yaw）</strong>繞藍色 $z$ 軸，令機頭轉左或轉右。

::: tip 今章用嘅 ZYX 軸序

$$
R=R_z(\psi)R_y(\theta)R_x(\phi)
$$

每一步都繞飛機<strong>當刻嘅本體軸</strong>轉。先繞自己嘅 $z$ 軸偏航，再繞新嘅 $y$ 軸俯仰，最後繞新嘅 $x$ 軸滾轉。

:::

::: info 留意矩陣嘅乘法次序

每一步都繞<strong>跟住機身郁嘅本體軸</strong>時，矩陣按旋轉次序由左至右排。ZYX 先偏航得 $R_z$，加俯仰得 $R_zR_y$，最後加滾轉得 $R_zR_yR_x$。每加一步，就將新旋轉矩陣乘喺右邊。乘積嘅三欄用固定參考座標讀出機身最後嘅方向。

用已寫好嘅乘積乘欄向量時，計法係<strong>最右邊先作用（rightmost first）</strong>：$(R_zR_yR_x)\mathbf v=R_z(R_y(R_x\mathbf v))$。至於機身實際嘅 ZYX 本體軸轉動，仍然係先 yaw、再 pitch、最後 roll。

<strong>例子｜</strong>偏航 $+90^\circ$、俯仰 $-90^\circ$、滾轉 $-90^\circ$。先寫好乘積 $R=R_z(90^\circ)R_y(-90^\circ)R_x(-90^\circ)$。下面用「最右邊先」逐步計 $R\mathbf v$。

$$
\begin{aligned}
\mathbf v&=\begin{bmatrix}2\\1\\3\end{bmatrix}\\[4pt]
\mathbf v_1=R_x(-90^\circ)\mathbf v
&=\begin{bmatrix}2\\3\\-1\end{bmatrix}\\[4pt]
\mathbf v_2=R_y(-90^\circ)\mathbf v_1
&=\begin{bmatrix}1\\3\\2\end{bmatrix}\\[4pt]
R_z(90^\circ)\mathbf v_2
&=\begin{bmatrix}-3\\1\\2\end{bmatrix}.
\end{aligned}
$$

相乘次序要跟返你想做嘅動作。調換兩個矩陣，結果可以唔同，睇下節個例題。

:::

::: info 合併旋轉與反矩陣

<strong>亦可以先計 $R$，再乘 $\mathbf v$。</strong> 先將三步合成一個矩陣，再用佢一次過作用喺欄向量。

$$
R=R_z(90^\circ)R_y(-90^\circ)R_x(-90^\circ)
=\begin{bmatrix}0&0&-1\\0&1&0\\1&0&0\end{bmatrix}
$$

$$
R\mathbf v
=\begin{bmatrix}0&0&-1\\0&1&0\\1&0&0\end{bmatrix}
\begin{bmatrix}2\\1\\3\end{bmatrix}
=\begin{bmatrix}-3\\1\\2\end{bmatrix}.
$$

兩種計法結果相同。

用同一個旋轉矩陣嘅反矩陣，搵返原本嘅向量。呢度 $\mathbf w=R\mathbf v=\begin{bmatrix}-3\\1\\2\end{bmatrix}$。旋轉矩陣嘅 $R^{-1}=R^{T}$，所以先轉置矩陣，再相乘。

$$
R^{-1}=
\begin{bmatrix}
0&0&1\\
0&1&0\\
-1&0&0
\end{bmatrix},
\qquad
\mathbf v=R^{-1}\mathbf w
=\begin{bmatrix}
0&0&1\\
0&1&0\\
-1&0&0
\end{bmatrix}
\begin{bmatrix}-3\\1\\2\end{bmatrix}
=\begin{bmatrix}2\\1\\3\end{bmatrix}.
$$

<strong>就算機械人連續轉咗 100 次，每次更新同一個 $3\times3$ 矩陣，就可以用呢個矩陣記住最後姿態，毋須保留 100 步嘅次序。要將變換後嘅向量轉返去，用之前學過嘅<strong>反矩陣（inverse matrix）</strong>就得：如果 $\mathbf w=R\mathbf v$，咁 $\mathbf v=R^{-1}\mathbf w$。</strong>

:::

## 4. 用 GeoGebra 乘旋轉矩陣

::: tip 用 GeoGebra 計算

開啟 [GeoGebra Calculator Suite](https://www.geogebra.org/calculator)，選擇 **CAS（運算區）**。每個定義輸入一行，再按 **Enter**。符號跟藍色參考框一致。

```text
R_x(θ) := {{1, 0, 0}, {0, cos(θ), -sin(θ)}, {0, sin(θ), cos(θ)}}
R_y(θ) := {{cos(θ), 0, sin(θ)}, {0, 1, 0}, {-sin(θ), 0, cos(θ)}}
R_z(θ) := {{cos(θ), -sin(θ), 0}, {sin(θ), cos(θ), 0}, {0, 0, 1}}
```

單軸旋轉就直接喺嗰條軸嘅函數輸入角度。例如繞 x 軸轉 20°，輸入

```text
R_x(20°)
```

ZYX 乘積係 $R=R_z(ψ)R_y(θ)R_x(φ)$。將偏航 $ψ$、俯仰 $θ$ 同滾轉 $φ$ 分別輸入對應嘅函數。每個角度後面都要加度數符號 `°`。

用偏航 $90^\circ$、俯仰 $0^\circ$、滾轉 $90^\circ$，輸入

```text
R_z(90°) * R_y(0°) * R_x(90°)
```

結果係

$$
R=\begin{bmatrix}0&0&1\\1&0&0\\0&1&0\end{bmatrix}.
$$

讀三欄。向前指 $+y$，向左指 $+z$，向上指 $+x$。

<strong>核對旋轉次序有冇分別。</strong> 比較以下兩個乘積。兩次旋轉都係 $90^\circ$。

```text
R_x(90°) * R_z(90°)
R_z(90°) * R_x(90°)
```

比較第二欄，睇向左箭喺兩個結果各自指向邊度。

:::

::: tip 想一想🤔

設偏航為 $-90^\circ$、俯仰為 $0^\circ$、滾轉為 $180^\circ$。先估向上箭最後指去邊，再用乘積嘅第三欄核對。

:::

::: details 隨堂答案

$$
R=R_z(-90^\circ)R_y(0^\circ)R_x(180^\circ)
=\begin{bmatrix}
0&-1&0\\
-1&0&0\\
0&0&-1
\end{bmatrix}
$$

向上箭指 $-z$。三條本體軸依次指向 $-y,-x,-z$。

:::

::: details 奇異性與萬向節鎖（Singularities and Gimbal Lock）

喺 ZYX 軸序入面，當俯仰係 $+90^\circ$，滾轉同偏航已經無法獨立改變姿態。保持俯仰不變，比較「偏航同滾轉都係 $0^\circ$」同「兩者都係 $30^\circ$」。兩個乘積表示同一姿態。旋轉矩陣仍然可以描述呢個姿態，只係呢三個角度已經有多過一組寫法。

將俯仰推到 $+90^\circ$，再切換 A 同 B。留意藍色偏航軸同紅色滾轉軸，再比較矩陣。

<iframe :src="withBase('/interactive/gimbal-lock/index.html?lang=zh')" title="萬向節三環互動，包含偏航、俯仰同滾轉控制" loading="lazy" style="display: block; width: 100%; height: 630px; border: 0;"></iframe>

<strong>有咩後果？</strong> 當俯仰係 $+90^\circ$，同時將偏航同滾轉各加 $10^\circ$，兩個轉動會抵消，機身姿態保持原樣。對實體三環雲台嚟講，兩個馬達此刻都只係繞同一條線轉，少咗一個可以獨立控制嘅旋轉方向。對軟件嚟講，由同一個姿態矩陣亦無法唯一決定偏航同滾轉各係幾多。

<strong>遊戲入面會點？</strong> 《Rift Frigate》開發者記錄過，自由飛行鏡頭喺俯仰時遇到 Gimbal Lock。可以睇佢哋嘅遊戲原型片段，想像如果兩個轉向控制變成繞同一條線，玩家會點操控。 [開發紀錄及遊玩片段](https://liminalgfx.com/projects/rift-frigate.html)

![飛機嘅三個旋轉環逐步轉動，其中兩個環轉到同一平面，失去一個獨立嘅旋轉方向。](../../en/robotics/assets/m5/gimbal-lock-plane.gif)

**示範動畫。** 留意最後兩個環轉到同一平面。動畫用嘅軸名同配色有自己嘅約定，可以集中睇兩個環點樣對齊。 [Drummyfish，CC0](https://commons.wikimedia.org/wiki/File:Gimbal_Lock_Plane.gif)

:::

::: details 旋轉軸與角度（Rotation axis and angle）

繞原點做嘅三維旋轉，可以用一條合適嘅軸同一個角度 $\omega$ 表示。例如 $R_z(90^\circ)R_x(90^\circ)$ 將 $+x$ 轉去 $+y$、$+y$ 轉去 $+z$、$+z$ 轉去 $+x$。呢個結果等效於繞指向 $\begin{bmatrix}1\\1\\1\end{bmatrix}$ 嘅軸正轉 $120^\circ$。呢度嘅 $\omega$ 代表旋轉角度。

動畫每圈轉到 $120^\circ$ 會停一停。按<strong>睇 120°</strong>可以停喺嗰個姿態，對照實線本體軸同虛線參考軸。

<iframe :src="withBase('/interactive/axis-angle/index.html?lang=zh')" title="繞固定旋轉軸嘅三維循環動畫" loading="lazy" style="display: block; width: 100%; height: 550px; border: 0;"></iframe>

:::

## 章末練習

### A. 由角度計矩陣

用 **CAS（運算區）** 同上面嘅定義，將角度代入指定軸嘅旋轉矩陣。每次都要加度數符號 §°§。

1. 繞 $x$ 軸轉 $+90^\circ$。
2. 繞 $y$ 軸轉 $180^\circ$。
3. 繞 $z$ 軸轉 $270^\circ$。
4. 繞 $x$ 軸轉 $30^\circ$。
5. 繞 $y$ 軸轉 $45^\circ$。
6. 繞 $z$ 軸轉 $60^\circ$。
7. 繞 $x$ 軸轉 $120^\circ$。
8. 繞 $y$ 軸轉 $135^\circ$。
9. 繞 $z$ 軸轉 $150^\circ$。

### B. 睇矩陣估角度

唔用 GeoGebra，判斷旋轉軸同角度。以正軸為準，角度用 $90^\circ$、$180^\circ$ 或 $270^\circ$。

1. $R=\begin{bmatrix}0&0&1\\0&1&0\\-1&0&0\end{bmatrix}$
2. $R=\begin{bmatrix}-1&0&0\\0&-1&0\\0&0&1\end{bmatrix}$
3. $R=\begin{bmatrix}1&0&0\\0&0&1\\0&-1&0\end{bmatrix}$

### C. 用 GeoGebra 合併旋轉

用 **CAS（運算區）**，每個角度都加度數符號。計 ZYX 乘積，再由各欄讀出指定方向。

1. 偏航 $90^\circ$、俯仰 $90^\circ$、滾轉 $0^\circ$。寫出向前同向上嘅方向。
2. 偏航 $180^\circ$、俯仰 $0^\circ$、滾轉 $270^\circ$。寫出三條軸嘅方向。

::: details 參考答案

**A.**

1. $\begin{bmatrix}1&0&0\\0&0&-1\\0&1&0\end{bmatrix}$
2. $\begin{bmatrix}-1&0&0\\0&1&0\\0&0&-1\end{bmatrix}$
3. $\begin{bmatrix}0&1&0\\-1&0&0\\0&0&1\end{bmatrix}$
4. $\begin{bmatrix}1&0&0\\0&\frac{\sqrt3}{2}&-\frac12\\0&\frac12&\frac{\sqrt3}{2}\end{bmatrix}$
5. $\begin{bmatrix}\frac{\sqrt2}{2}&0&\frac{\sqrt2}{2}\\0&1&0\\-\frac{\sqrt2}{2}&0&\frac{\sqrt2}{2}\end{bmatrix}$
6. $\begin{bmatrix}\frac12&-\frac{\sqrt3}{2}&0\\\frac{\sqrt3}{2}&\frac12&0\\0&0&1\end{bmatrix}$
7. $\begin{bmatrix}1&0&0\\0&-\frac12&-\frac{\sqrt3}{2}\\0&\frac{\sqrt3}{2}&-\frac12\end{bmatrix}$
8. $\begin{bmatrix}-\frac{\sqrt2}{2}&0&\frac{\sqrt2}{2}\\0&1&0\\-\frac{\sqrt2}{2}&0&-\frac{\sqrt2}{2}\end{bmatrix}$
9. $\begin{bmatrix}-\frac{\sqrt3}{2}&-\frac12&0\\\frac12&-\frac{\sqrt3}{2}&0\\0&0&1\end{bmatrix}$

**B.** 1. 繞 $y$ 軸 $90^\circ$。2. 繞 $z$ 軸 $180^\circ$。3. 繞 $x$ 軸 $270^\circ$。

**C.**

1. $R=\begin{bmatrix}0&-1&0\\0&0&1\\-1&0&0\end{bmatrix}$。向前指 $-z$，向上指 $+y$。
2. $R=\begin{bmatrix}-1&0&0\\0&0&-1\\0&-1&0\end{bmatrix}$。三支箭依次指向 $-x,-z,-y$。

:::
