---
title: "機械臂運動學｜平面 FK／IK"
---

<script setup>
import { withBase } from "vitepress"
import IkTriangle from '../../.vitepress/theme/IkTriangle.vue'
</script>

# 機械臂運動學｜平面 FK／IK

之前幾章直接畀出夾爪嘅姿態。今章將機械臂放喺平面上：如果郁兩個關節，夾爪會去到邊？

## 郁關節之前：先定軸同零度

由上面望落去，底座 $+x_A$ 向前，即係圖嘅上方；$+y_A$ 向左。兩個關節都喺 $xy$ 平面轉動，旋轉軸都平行固定嘅 $z$ 軸。$+z$ 向住你，指離圖面。右手拇指沿 $+z$，其餘手指彎曲嘅方向係逆時針，所以逆時針先係正角度。

每節連桿嘅局部 $+x$ 都由關節沿臂身指向另一端。肩關節 $q_1=0^\circ$ 時，第一節指向底座 $+x_A$。手肘 $q_2=0^\circ$ 時，第二節沿住第一節一直伸出去；呢條線就係手肘嘅零度方向。綠色 $+y$ 由局部 $+x$ 逆時針轉 $90^\circ$，藍點表示 $+z$ 指離圖面。

## 1. 正向運動學（FK）

<strong>正向運動學（forward kinematics，FK）</strong>由關節角度求夾爪嘅位置同方向。圖入面 $A$ 係底座、$B$ 係手肘、$T$ 係工具中心點（TCP）。

::: tip 旋轉同平移矩陣

$R(\theta)$ 表示喺平面逆時針旋轉 $\theta$。$X(L)$ 表示沿局部 $+x$ 軸平移 $L$。

$$
R(\theta)=\begin{bmatrix}\cos\theta&-\sin\theta&0\\\sin\theta&\cos\theta&0\\0&0&1\end{bmatrix},\qquad
X(L)=\begin{bmatrix}1&0&L\\0&1&0\\0&0&1\end{bmatrix}.
$$

:::

### 先睇第一節

第一節連桿長 2。將肩關節 $q_1$ 設為 $+90^\circ$。由上面望，正角係逆時針。第一節沿底座 $+y_A$ 向左，末端喺 $(0,2)$。

喺 $R(q_1)X(L_1)$ 入面，$X(L_1)$ 先沿連桿嘅局部 $+x$ 定出末端，再用旋轉矩陣將位移轉去底座座標。讀最右欄就可以搵到末端位置。

$$
R(90^\circ)X(2)=
\begin{bmatrix}0&-1&0\\1&0&0\\0&0&1\end{bmatrix}
\begin{bmatrix}1&0&2\\0&1&0\\0&0&1\end{bmatrix}
=\begin{bmatrix}0&-1&0\\1&0&2\\0&0&1\end{bmatrix}.
$$

### 加第二節

第二節連桿長 1。將手肘角 $q_2$ 設為 $-90^\circ$。呢個角由第一節指住嘅方向量起。第一節沿 $+y_A$ 向左 2 格。第二節由嗰個方向順時針轉，再沿 $+x_A$ 向前 1 格。所以工具點喺 $(1,2)$，佢嘅 $+x_T$ 向前。

<iframe :src="withBase('/interactive/planar-arm/index.html?lang=zh&amp;mode=fk')" title="機械臂運動學｜平面 FK／IK — FK" style="display:block;width:100%;height:540px;border:0"></iframe>

撳**第一節**只睇手肘，再撳**兩節**。每次只改一個角，邊個滑桿會令手肘留喺原位？

撳**播放 X 再 R**。每一節都由右邊嘅 $X(L)$ 先作用，將末端沿上一套座標嘅 $+x$ 平移；再用 $R(q)$ 將位移同末端座標軸繞關節轉。到第二節，起點就係手肘座標系 $B$。

每節都有旋轉同平移。跟 M6 一樣，沿 $T\to B\to A$ 串接；呢題嘅兩段係 $R(q_1)X(2)$ 同 $R(q_2)X(1)$。

$$
{}^AT_T={}^AT_B\,{}^BT_T
=\begin{bmatrix}0&-1&0\\1&0&2\\0&0&1\end{bmatrix}
\begin{bmatrix}0&1&0\\-1&0&-1\\0&0&1\end{bmatrix}
=\begin{bmatrix}1&0&1\\0&1&2\\0&0&1\end{bmatrix}.
$$

::: info FK 通式

用 $q_1,q_2$ 表示肩關節同手肘角度，$L_1,L_2$ 表示兩節連桿嘅長度。乘法次序同數值例題一樣：$R(q_1)X(L_1)R(q_2)X(L_2)$。

$$
{}^AT_T =
\begin{bmatrix}
\cos(q_1+q_2)&-\sin(q_1+q_2)&L_1\cos q_1+L_2\cos(q_1+q_2)\\
\sin(q_1+q_2)& \cos(q_1+q_2)&L_1\sin q_1+L_2\sin(q_1+q_2)\\
0&0&1
\end{bmatrix}.
$$

工具嘅總朝向係 $q_1+q_2$。讀位置就睇最右欄：第一節沿 $q_1$ 方向行 $L_1$，第二節沿 $q_1+q_2$ 方向再行 $L_2$。

:::

::: details 用 SymPy 乘出通式

先將四個量定義做符號，再寫出 $3\times3$ 嘅 $R(q)$ 同 $X(L)$，用 <code>*</code> 相乘。對矩陣每一格用 <code>trigsimp</code>，就可以將 sin 同 cos 化成合角形式。代入角度嗰陣，SymPy 用弧度，所以 $90^\circ$ 要寫成 <code>pi/2</code>。

```python
from sympy import Matrix, cos, sin, symbols, trigsimp, pi

q1, q2, L1, L2 = symbols("q1 q2 L1 L2", real=True)

def R(q):
    return Matrix([[cos(q), -sin(q), 0],
                   [sin(q),  cos(q), 0],
                   [0,       0,      1]])

def X(L):
    return Matrix([[1, 0, L],
                   [0, 1, 0],
                   [0, 0, 1]])

T_AT = R(q1) * X(L1) * R(q2) * X(L2)
T_AT = T_AT.applyfunc(trigsimp)
print(T_AT)

example = T_AT.subs({q1: pi/2, q2: -pi/2, L1: 2, L2: 1})
print(example)
```

第二次印出嚟嘅矩陣應該係 $\begin{bmatrix}1&0&1\\0&1&2\\0&0&1\end{bmatrix}$，同上面數值例題一樣。

:::

::: tip 用 GeoGebra 計算

開啟 [GeoGebra Calculator Suite](https://www.geogebra.org/calculator)，選 **運算區（CAS）**。每行輸入一個運算列，用 `:=` 定義函數或賦值。

先定義旋轉同平移矩陣函數。

~~~text
R(θ) := {{cos(θ), -sin(θ), 0}, {sin(θ), cos(θ), 0}, {0, 0, 1}}
X(L) := {{1, 0, L}, {0, 1, 0}, {0, 0, 1}}
~~~

用關節角同連桿長度計矩陣乘積。

~~~text
m := R(q_1) * X(L_1) * R(q_2) * X(L_2)
Simplify(m)
~~~

代入例題數值。 `pi/2` 即係 90°。

~~~text
Substitute(m, {q_1 = pi/2, q_2 = -pi/2, L_1 = 2, L_2 = 1})
~~~

結果應該係 $\begin{bmatrix}1&0&1\\0&1&2\\0&0&1\end{bmatrix}$。讀最右欄，核對工具點喺 $(1,2)$。

[GeoGebra 函數指南](https://geogebra.github.io/docs/manual/en/CAS_View/) · [矩陣輸入](https://geogebra.github.io/docs/manual/en/Matrices/) · [代入指令](https://geogebra.github.io/docs/manual/en/commands/Substitute/)

:::


## 2. 逆向運動學（IK）

<strong>逆向運動學（inverse kinematics，IK）</strong>由目標位置出發。用同一隻機械臂，想工具點去到 $(1,2)$，兩個關節角應該係咩？

手肘離底座要啱啱 2 格，離目標要啱啱 1 格。分別以底座同目標為圓心，畫兩個半徑係 2 同 1 嘅圓。每個交點都係一個可能嘅手肘位置。

<iframe :src="withBase('/interactive/planar-arm/index.html?lang=zh&amp;mode=ik')" title="機械臂運動學｜平面 FK／IK — IK" style="display:block;width:100%;height:540px;border:0"></iframe>

拖動目標，對比兩種顏色嘅手肘姿勢。唔量度圖上角度，你可唔可以計出兩組關節角？

### 計出兩組解

連起底座、手肘同目標，得到三邊長分別係 $L_1$、$L_2$ 同 $d$ 嘅三角形。$d$ 係底座到目標嘅距離。

<IkTriangle lang="zh" />

用 $\beta$ 表示手肘嘅三角形內角。$\beta$ 嘅對邊就係 $d$。直接用餘弦定理：

$$
d^2=L_1^2+L_2^2-2L_1L_2\cos\beta.
$$

關節角 $q_2$ 由第一節向前延伸嘅方向量起，所以 $\beta=180^\circ-|q_2|$。因為餘弦係偶函數，

$$
\cos\beta=\cos(180^\circ-|q_2|)=-\cos q_2.
$$

代返入餘弦定理，兩個負號變成正號：

$$
\begin{aligned}
d^2&=L_1^2+L_2^2-2L_1L_2(-\cos q_2)\\
&=L_1^2+L_2^2+2L_1L_2\cos q_2.
\end{aligned}
$$

目標係 $(x,y)=(1,2)$，兩節長度係 $(L_1,L_2)=(2,1)$。先計 $d^2$。

$$
\begin{aligned}
d^2&=1^2+2^2\\
&=5.
\end{aligned}
$$

將連桿長度同 $d^2$ 代入餘弦定理所得嘅式。

$$
\begin{aligned}
5&=2^2+1^2+2(2)(1)\cos q_2\\
5&=4+1+4\cos q_2\\
0&=4\cos q_2\\
\cos q_2&=0.
\end{aligned}
$$

手肘可以向兩邊屈。

$$
q_2=+90^\circ \quad \text{或} \quad q_2=-90^\circ.
$$

再計肩關節角。底座指向目標嘅線，同底座 $+x$ 夾角係 $\phi=\tan^{-1}(2/1)\approx63.43^\circ$。再用一次餘弦定理，求呢條線同第一節連桿之間嘅角 $\alpha$：

$$
\cos\alpha=\frac{L_1^2+d^2-L_2^2}{2L_1d}
=\frac{4+5-1}{4\sqrt5}=\frac{2}{\sqrt5},
\qquad \alpha\approx26.57^\circ.
$$

兩個手肘喺目標線兩側。當 $q_2=+90^\circ$，$q_1=\phi-\alpha\approx36.87^\circ$；當 $q_2=-90^\circ$，$q_1=\phi+\alpha=90^\circ$。將兩組角代返 FK 式，工具點都係 $(1,2)$，但工具軸指住唔同方向。

::: info IK 通式

對可達而且 $d>0$ 嘅目標 $(x,y)$，先計

$$
\begin{aligned}
d&=\sqrt{x^2+y^2},\\
C&=\frac{d^2-L_1^2-L_2^2}{2L_1L_2},\\
\phi&=\operatorname{atan2}(y,x),\\
\alpha&=\cos^{-1}\left(\frac{L_1^2+d^2-L_2^2}{2L_1d}\right).
\end{aligned}
$$

兩組解分別係

$$
\begin{aligned}
(q_1,q_2)&=(\phi-\alpha,\ \cos^{-1}C),\\
(q_1,q_2)&=(\phi+\alpha,\ -\cos^{-1}C).
\end{aligned}
$$

$\operatorname{atan2}(y,x)$ 會按 $x,y$ 嘅正負，搵出正確象限嘅目標方向角。如果 $|C|>1$，目標超出可達範圍。如果 $d=0$ 而且 $L_1=L_2$，機械臂可以摺返去底座，此時 $q_2=180^\circ$，$q_1$ 可以係任何角度。

:::

::: tip 用 GeoGebra 計 IK

開啟 [GeoGebra Calculator Suite](https://www.geogebra.org/calculator)，選 **運算區（CAS）**。每行輸入一個運算列。沿用上面 IK 通式嘅符號，先保留目標座標同連桿長度做符號。

~~~text
d := sqrt(x_t^2 + y_t^2)
C := (d^2 - L_1^2 - L_2^2) / (2*L_1*L_2)
φ := atan2(y_t, x_t)
α := acos((L_1^2 + d^2 - L_2^2) / (2*L_1*d))
sol := {{φ-α, acos(C)}, {φ+α, -acos(C)}}
~~~

`sol` 每行係一組 $(q_1,q_2)$，角度以弧度表示。目標係 $(1,2)$，兩節長度係 2 同 1，最後代入數值並轉成度數。

~~~text
Numeric(Substitute(sol, {x_t = 1, y_t = 2, L_1 = 2, L_2 = 1}) * 180/pi)
~~~

兩組角約係 $(36.87^\circ,90^\circ)$ 同 $(90^\circ,-90^\circ)$。將各組角代返 FK 位置式，可以核對工具點都喺 $(1,2)$。

:::

::: tip 可達範圍

呢隻理想機械臂掂到離底座 1 至 3 格嘅目標。喺兩個邊界上，兩個解會重合。試吓拖個點入內圈，或者拖去外圈之外。

:::

本課程嘅 IK 計算最深去到呢隻平面兩關節臂嘅位置解，唔會計三維機械臂嘅 IK。

## FK 同 IK 練習

第 1、2 題用 FK 通式，或者將 $R(q_1)X(L_1)R(q_2)X(L_2)$ 逐個矩陣乘。寫出 $\,{}^AT_T$，再由最右欄讀出工具點位置。第 3、4 題用餘弦定理計兩組 IK 角度，再代返 FK 驗算。

1. $L_1=3$、$L_2=2$、$q_1=0^\circ$、$q_2=90^\circ$。
2. $L_1=1$、$L_2=2$、$q_1=90^\circ$、$q_2=90^\circ$。
3. $L_1=2$、$L_2=1$，目標係 $(2,2)$。求兩組 $(q_1,q_2)$。

4. $L_1=3$、$L_2=2$，目標係 $(3,1)$。求兩組 $(q_1,q_2)$。肩關節角可唔可以係負數？

::: details 答案

1. $q_1+q_2=90^\circ$。第一節沿底座 $+x$ 行 3 格，第二節沿底座 $+y$ 行 2 格。
   $$
   {}^AT_T=\begin{bmatrix}0&-1&3\\1&0&2\\0&0&1\end{bmatrix}.
   $$
   工具點喺 $(3,2)$。
2. $q_1+q_2=180^\circ$。第一節沿底座 $+y$ 行 1 格，第二節沿底座 $-x$ 行 2 格。
   $$
   {}^AT_T=\begin{bmatrix}-1&0&-2\\0&-1&1\\0&0&1\end{bmatrix}.
   $$
   工具點喺 $(-2,1)$。
3. $d^2=2^2+2^2=8$，所以 $\cos q_2=(8-4-1)/4=0.75$，$q_2\approx\pm41.41^\circ$。今次 $\phi=\tan^{-1}(2/2)=45^\circ$，$\alpha=\cos^{-1}(11/(4\sqrt8))\approx13.52^\circ$。兩組角約係 $(31.48^\circ,41.41^\circ)$ 同 $(58.52^\circ,-41.41^\circ)$。代返 FK，兩組都得到 $(x,y)=(2,2)$。

4. $d^2=3^2+1^2=10$。用餘弦定理得 $\cos q_2=(10-9-4)/12=-0.25$，所以 $q_2\approx\pm104.48^\circ$。目標方向角 $\phi\approx18.43^\circ$，而 $\alpha=\cos^{-1}(15/(6\sqrt{10}))\approx37.76^\circ$。兩組角係 $(-19.33^\circ,104.48^\circ)$ 同 $(56.20^\circ,-104.48^\circ)$。第一組肩角係負數。代返 FK，兩組都得到 $(3,1)$。

:::

[互動參考：Kinemat](https://k.sengchon.com/kinematics)
