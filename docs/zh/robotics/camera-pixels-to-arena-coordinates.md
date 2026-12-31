---
title: 附章二｜相機像素到場地真實座標
---

<script setup>
import CameraSketch from '../../.vitepress/theme/CameraSketch.vue'
import CameraRectification from '../../.vitepress/theme/CameraRectification.vue'
</script>

# 附章二｜相機像素到場地真實座標（Shear → Homography）

相機喺影像 $(350,200)$ 像素見到一個紅點。佢喺機械人場地嘅邊度？呢個選讀附章由 M4 嘅剪切開始，最後用平面單應矩陣計座標。例子用固定相機同 $1200\times600$ mm 嘅平坦場地。

## 1. 剪切可唔可以拉直影像？

先睇長方形。水平剪切會將上邊向旁邊移，底邊保持原位。兩組對邊仍然平行。

<CameraSketch lang="zh" kind="shear" />

剪切後嘅四角係 $A(0,0)$、$B(4,0)$、$C(5,2)$ 同 $D(1,2)$。要還原，就喺 $x$ 減去一半嘅 $y$。

$$
\begin{bmatrix}x'\\y'\end{bmatrix}
=\begin{bmatrix}1&-\frac12\\0&1\end{bmatrix}
\begin{bmatrix}x\\y\end{bmatrix}.
$$

對 $C(5,2)$，$x'=5-\frac12(2)=4$，$y'=2$。對 $D(1,2)$，$x'=1-\frac12(2)=0$。長方形就還原喇。

如果相機令原本平行嘅兩條邊睇落喺遠處相交，又點呢？剪切會保持平行線平行。透視影像要用投影變換先可以拉直場地。

::: info 點解係 $-\frac12$？

呢度座標次序係 $(x,y)$。圖中 $D=(1,2)$，即係上邊高 2，向右移咗 1；底邊冇郁。

每升高 1 個單位，向右移嘅距離係

$$
\frac{\text{橫移距離}}{\text{高度}}=\frac{1}{2}=0.5.
$$

要還原，就向左移 $0.5y$，保持 $y$ 不變。

$$
x'=x-0.5y,\qquad y'=y.
$$

兩個欄向量點嚟？將規則分別用喺單位向量 $\mathbf i$ 同 $\mathbf j$。

$$
\mathbf i=\begin{bmatrix}1\\0\end{bmatrix},\qquad
\mathbf j=\begin{bmatrix}0\\1\end{bmatrix}.
$$

$$
\mathbf i\longmapsto\begin{bmatrix}1\\0\end{bmatrix},\qquad
\mathbf j\longmapsto\begin{bmatrix}-0.5\\1\end{bmatrix}.
$$

將變換後嘅結果放入第 1 欄同第 2 欄：

$$
\begin{bmatrix}1&-0.5\\0&1\end{bmatrix}.
$$

欄向量記錄原本嘅單位向量變到邊。第 2 個變換結果嘅長度係 $\sqrt{(-0.5)^2+1^2}=\sqrt{1.25}$，唔係 1。剪切可以改變長度同角度。如果再將呢欄化成單位向量，變換結果就會唔同。

亦可以用 $D$ 核對。將 $(1,2)$ 除以 2 得 $(0.5,1)$，佢同 $D$、原點喺同一條直線上。逆剪切將佢變成 $(0,1)$，所以原本嘅 $D$ 會變成 $(0,2)$。第 2 欄係將 $\mathbf j$ 變換之後嘅結果。

:::

::: details 通式｜剪切同逆剪切

設 $k$ 係每升高 1 個單位所產生嘅水平位移。水平剪切將 $(x,y)$ 變成 $(x+ky,y)$。

$$
S_x(k)=\begin{bmatrix}1&k\\0&1\end{bmatrix},
\qquad
\begin{bmatrix}x_s\\y_s\end{bmatrix}
=S_x(k)\begin{bmatrix}x\\y\end{bmatrix}.
$$

要還原，就減返同一個位移。高度保持不變。

$$
S_x(k)^{-1}=S_x(-k)=\begin{bmatrix}1&-k\\0&1\end{bmatrix},
\qquad x=x_s-ky_s,\quad y=y_s.
$$

今次例子嘅 $k=\frac12$。垂直剪切就會按 $x$ 嘅大小改變 $y$。

$$
S_y(k)=\begin{bmatrix}1&0\\k&1\end{bmatrix},
\qquad
S_y(k)^{-1}=\begin{bmatrix}1&0\\-k&1\end{bmatrix}.
$$

:::

## 2. 將四個相機點配對到場地

相機由斜角向下望。

<CameraSketch lang="zh" kind="camera" />

::: tip 大 X、Y 係指邊度？

細寫 $(u,v)$ 係相機影像嘅像素座標（px），向右、向下增加。大寫 $(X,Y)$ 係場地真實座標（mm），由場地左下角向右、向上增加。

:::

四個標記都喺地面。量度佢哋喺影像入面嘅位置，再記低已知嘅場地座標。

| 標記 | 影像 $(u,v)$（px） | 場地 $(X,Y)$（mm） |
| --- | --- | --- |
| A，左上 | $(100,100)$ | $(0,600)$ |
| B，右上 | $(500,100)$ | $(1200,600)$ |
| C，右下 | $(400,300)$ | $(1200,0)$ |
| D，左下 | $(200,300)$ | $(0,0)$ |

拖動下面嘅紅點，睇住同一點由梯形影像對應到長方形俯視圖。網格線會顯示場地點樣被拉直。

<CameraRectification lang="zh" />

## 3. 建立平面單應矩陣

<strong>平面單應矩陣（planar homography）</strong>用嚟對應兩個平面上嘅點。要將相機像素轉成場地座標，先用已知嘅對應點求 $3\times3$ 矩陣 $H$。

喺影像座標後面加一個 $1$，再乘 $H$。結果係齊次座標欄向量 $(a,b,w)$。

$$
\begin{bmatrix}a\\b\\w\end{bmatrix}
=H\begin{bmatrix}u\\v\\1\end{bmatrix}.
$$

要讀出場地座標，就將<strong>成個結果欄向量</strong>除以 $w$，當中 $w\ne0$。最後一格會變返 1。

$$
\frac1w\begin{bmatrix}a\\b\\w\end{bmatrix}
=\begin{bmatrix}a/w\\b/w\\1\end{bmatrix}
=\begin{bmatrix}X\\Y\\1\end{bmatrix}.
$$

### 點樣求 H？

**第 1 步｜寫出未知矩陣。** 九個元素用 $h_{ij}$ 表示，$i$ 係 row，$j$ 係 col。所有元素乘同一個非零數，$a/w$ 同 $b/w$ 都唔變。呢個例子可以先設 $h_{33}=1$，剩低八個未知數。

$$
H=\begin{bmatrix}
h_{11}&h_{12}&h_{13}\\
h_{21}&h_{22}&h_{23}\\
h_{31}&h_{32}&1
\end{bmatrix}.
$$

**第 2 步｜逐行乘影像欄向量。** 將對應位置嘅數相乘，再相加。第 1 行得 $a$，第 2 行得 $b$，第 3 行得 $w$。

$$
\begin{aligned}
a&=h_{11}u+h_{12}v+h_{13}\times1,\\
b&=h_{21}u+h_{22}v+h_{23}\times1,\\
w&=h_{31}u+h_{32}v+1\times1.
\end{aligned}
$$

**第 3 步｜代入已知嘅場地座標關係。** 我哋知道 $X=a/w$、$Y=b/w$。兩邊同乘 $w$（呢度 $w\ne0$）。

$$
X=\frac{a}{w}\ \Longrightarrow\ Xw=a,\qquad
Y=\frac{b}{w}\ \Longrightarrow\ Yw=b.
$$

每個已知點就有兩條式。將第 2 步嘅 $a,b,w$ 換成佢哋嘅算式。

$$
h_{11}u+h_{12}v+h_{13}=X(h_{31}u+h_{32}v+1),
$$

$$
h_{21}u+h_{22}v+h_{23}=Y(h_{31}u+h_{32}v+1).
$$

**第 4 步｜將未知數項移到左邊。** 先乘開括號，再喺兩邊減去含 $h_{31}$ 同 $h_{32}$ 嘅項。

$$
h_{11}u+h_{12}v+h_{13}-Xh_{31}u-Xh_{32}v=X,
$$

$$
h_{21}u+h_{22}v+h_{23}-Yh_{31}u-Yh_{32}v=Y.
$$

**第 5 步｜用齊四個標記。** 先用 A，將 $u=100$、$v=100$、$X=0$、$Y=600$ 代入兩條方程。

$$
\begin{aligned}
100h_{11}+100h_{12}+h_{13}&=0,\\
100h_{21}+100h_{22}+h_{23}-600(100h_{31}+100h_{32})&=600.
\end{aligned}
$$

B、C、D 照樣代入。四個標記得到八條方程，求八個未知數。教師備課列出完整計算。

解八條方程得到下面嘅矩陣。為咗去除分數，我哋將解嘅所有元素乘 $500$。

$$
H=\begin{bmatrix}
1200&-600&-60000\\
0&-1200&360000\\
0&-1&500
\end{bmatrix}.
$$

用呢個 $H$ 乘影像欄向量，逐行寫出結果。

$$
\begin{bmatrix}a\\b\\w\end{bmatrix}
=H\begin{bmatrix}u\\v\\1\end{bmatrix}
=\begin{bmatrix}
1200&-600&-60000\\
0&-1200&360000\\
0&-1&500
\end{bmatrix}
\begin{bmatrix}u\\v\\1\end{bmatrix}
=\begin{bmatrix}
1200u-600v-60000\\
0u-1200v+360000\\
0u-v+500
\end{bmatrix}.
$$

$500$ 喺第 3 行，乘影像欄向量最後嗰個 $1$，成為 $w$ 入面嘅 $500\times1$。再將整個結果除以呢個 $w$，就得到 $(X,Y,1)$。

$$
\frac1w\begin{bmatrix}a\\b\\w\end{bmatrix}
=\begin{bmatrix}
\frac{1200u-600v-60000}{500-v}\\
\frac{-1200v+360000}{500-v}\\
1
\end{bmatrix}
=\begin{bmatrix}X\\Y\\1\end{bmatrix}
\quad (w\ne0).
$$

::: details 教師備課｜解八條方程

**1. 逐點代入。** 用正文嘅兩條方程。將每個標記嘅 $u,v,X,Y$ 代入，先保留乘法括號。

**A**　A 用 $u=100, v=100, X=0, Y=600$。乘 $X=0$ 嘅項會消失。

$$
\begin{aligned}
E_1:\quad 100h_{11}+100h_{12}+h_{13}&=0,\\
E_2:\quad 100h_{21}+100h_{22}+h_{23}-600(100h_{31}+100h_{32})&=600.
\end{aligned}
$$

**B**　B 用 $u=500, v=100, X=1200, Y=600$。

$$
\begin{aligned}
E_3:\quad 500h_{11}+100h_{12}+h_{13}-1200(500h_{31}+100h_{32})&=1200,\\
E_4:\quad 500h_{21}+100h_{22}+h_{23}-600(500h_{31}+100h_{32})&=600.
\end{aligned}
$$

**C**　C 用 $u=400, v=300, X=1200, Y=0$。乘 $Y=0$ 嘅項會消失。

$$
\begin{aligned}
E_5:\quad 400h_{11}+300h_{12}+h_{13}-1200(400h_{31}+300h_{32})&=1200,\\
E_6:\quad 400h_{21}+300h_{22}+h_{23}&=0.
\end{aligned}
$$

**D**　D 用 $u=200, v=300, X=0, Y=0$。兩條式入面含透視項嘅部分都會消失。

$$
\begin{aligned}
E_7:\quad 200h_{11}+300h_{12}+h_{13}&=0,\\
E_8:\quad 200h_{21}+300h_{22}+h_{23}&=0.
\end{aligned}
$$

**乘開括號。** 用括號外面嘅數乘入面每一項。例如 $E_2$ 入面，

$$
-600(100h_{31}+100h_{32})
=-60000h_{31}-60000h_{32}.
$$

$E_3$、$E_4$、$E_5$ 都照樣乘開。八條方程就變成

$$
\begin{aligned}
E_1:\quad 100h_{11}+100h_{12}+h_{13}&=0,\\
E_2:\quad 100h_{21}+100h_{22}+h_{23}-60000h_{31}-60000h_{32}&=600,\\
E_3:\quad 500h_{11}+100h_{12}+h_{13}-600000h_{31}-120000h_{32}&=1200,\\
E_4:\quad 500h_{21}+100h_{22}+h_{23}-300000h_{31}-60000h_{32}&=600.
\end{aligned}
$$

$$
\begin{aligned}
E_5:\quad 400h_{11}+300h_{12}+h_{13}-480000h_{31}-360000h_{32}&=1200,\\
E_6:\quad 400h_{21}+300h_{22}+h_{23}&=0,\\
E_7:\quad 200h_{11}+300h_{12}+h_{13}&=0,\\
E_8:\quad 200h_{21}+300h_{22}+h_{23}&=0.
\end{aligned}
$$

**2. 將方程變成矩陣嘅行。** 未知數依次排做 $h_{11},h_{12},h_{13},h_{21},h_{22},h_{23},h_{31},h_{32}$。每條方程變成一行係數，次序跟住呢八個未知數。等號右邊嘅數放入右邊嘅欄向量。

上面八條方程依 $E_1$ 到 $E_8$ 嘅次序，成為下面矩陣嘅八行。

$$
\begin{bmatrix}
100&100&1&0&0&0&0&0\\
0&0&0&100&100&1&-60000&-60000\\
500&100&1&0&0&0&-600000&-120000\\
0&0&0&500&100&1&-300000&-60000\\
400&300&1&0&0&0&-480000&-360000\\
0&0&0&400&300&1&0&0\\
200&300&1&0&0&0&0&0\\
0&0&0&200&300&1&0&0
\end{bmatrix}
\begin{bmatrix}
h_{11}\\h_{12}\\h_{13}\\h_{21}\\h_{22}\\h_{23}\\h_{31}\\h_{32}
\end{bmatrix}
=\begin{bmatrix}0\\600\\1200\\600\\1200\\0\\0\\0\end{bmatrix}.
$$

**3. 用逆矩陣解方程。** 將上面嘅 $8\times8$ 係數矩陣叫做 $M$，未知數欄向量叫做 $\mathbf h$，等號右邊嘅欄向量叫做 $\mathbf b$。

$$
\mathbf h=\begin{bmatrix}
h_{11}\\h_{12}\\h_{13}\\h_{21}\\h_{22}\\h_{23}\\h_{31}\\h_{32}
\end{bmatrix},
\qquad
\mathbf b=\begin{bmatrix}0\\600\\1200\\600\\1200\\0\\0\\0\end{bmatrix}.
$$

聯立方程就係 $M\mathbf h=\mathbf b$。呢四組對應點得出嘅 $M$ 有逆矩陣。喺等號兩邊左乘 $M^{-1}$。

$$
M^{-1}M\mathbf h=M^{-1}\mathbf b.
$$

因為 $M^{-1}M=I$，所以

$$
\mathbf h=M^{-1}\mathbf b
=\begin{bmatrix}2.4\\-1.2\\-120\\0\\-2.4\\720\\0\\-0.002\end{bmatrix}.
$$

將八個數依次放返入 $H$，再填返 $h_{33}=1$。將成個矩陣乘 $500$，就得到正文嘅整數形式。

### 簡便公式點嚟？

今次左右對稱嘅梯形可以將 $H$ 嘅公式簡化成下面兩式，一般相機影像就用至少四組對應點求 $H$。

$$
X=1200\frac{u-(50+v/2)}{500-v},\qquad
Y=\frac{1200(300-v)}{500-v}.
$$

:::

### 讀出場地座標

而家用校正好嘅 $H$ 計 A 點。佢嘅影像座標係 $(100,100)$ 像素。

$$
\begin{bmatrix}a\\b\\w\end{bmatrix}
=\begin{bmatrix}1200&-600&-60000\\0&-1200&360000\\0&-1&500\end{bmatrix}
\begin{bmatrix}100\\100\\1\end{bmatrix}
=\begin{bmatrix}0\\240000\\400\end{bmatrix}.
$$

將三格都除以 $w=400$。

$$
\frac1{400}\begin{bmatrix}0\\240000\\400\end{bmatrix}
=\begin{bmatrix}0\\600\\1\end{bmatrix}.
$$

所以場地座標係 $(0,600)$ mm。今次矩陣嘅第 3 行相乘後，$w=0u-v+500=500-v$。

### 核對四個標記

校正時，影像同場地座標都已知。核對 $H$ 時，先用 $H$ 乘每個像素欄向量，再將成個結果除以 $w$。將還原出嚟嘅 $(X,Y)$ 同第一欄已知嘅場地座標比較。

| 已知對應點 | 相乘前 | 齊次座標結果 | 除以 $w$ |
| --- | --- | --- | --- |
| A　$(u,v)=(100,100)$<br>$(X,Y)=(0,600)$ | $H\begin{bmatrix}100\\100\\1\end{bmatrix}$ | $\begin{bmatrix}0\\240000\\400\end{bmatrix}$ | $\begin{bmatrix}0\\600\\1\end{bmatrix}$ |
| B　$(u,v)=(500,100)$<br>$(X,Y)=(1200,600)$ | $H\begin{bmatrix}500\\100\\1\end{bmatrix}$ | $\begin{bmatrix}480000\\240000\\400\end{bmatrix}$ | $\begin{bmatrix}1200\\600\\1\end{bmatrix}$ |
| C　$(u,v)=(400,300)$<br>$(X,Y)=(1200,0)$ | $H\begin{bmatrix}400\\300\\1\end{bmatrix}$ | $\begin{bmatrix}240000\\0\\200\end{bmatrix}$ | $\begin{bmatrix}1200\\0\\1\end{bmatrix}$ |
| D　$(u,v)=(200,300)$<br>$(X,Y)=(0,0)$ | $H\begin{bmatrix}200\\300\\1\end{bmatrix}$ | $\begin{bmatrix}0\\0\\200\end{bmatrix}$ | $\begin{bmatrix}0\\0\\1\end{bmatrix}$ |

每個結果欄向量都除以自己嘅最後一格。剪切例子嘅最後一格保持 $1$。

## 4. 求紅點嘅場地位置

相機量到 $P(350,200)$ 像素。先相乘。

$$
\begin{bmatrix}a\\b\\w\end{bmatrix}
=\begin{bmatrix}
1200&-600&-60000\\
0&-1200&360000\\
0&-1&500
\end{bmatrix}
\begin{bmatrix}350\\200\\1\end{bmatrix}
=\begin{bmatrix}240000\\120000\\300\end{bmatrix}.
$$

再除以 $w$。

$$
(X,Y)=\left(\frac{240000}{300},\frac{120000}{300}\right)
=(800,400)\ \mathrm{mm}.
$$

::: tip 用 GeoGebra 計算

開 [GeoGebra Calculator Suite](https://www.geogebra.org/calculator)，選運算區（CAS）。每行輸入一條式。

```text
H := {{1200,-600,-60000},{0,-1200,360000},{0,-1,500}}
p := H * {{350},{200},{1}}
{p(1,1)/p(3,1), p(2,1)/p(3,1)}
```

最後一行會得出 `{800,400}`。改第二行嘅兩個像素值，再核對答案。GeoGebra 矩陣位置由 1 開始數。參考 [GeoGebra 矩陣指南](https://geogebra.github.io/docs/manual/en/Matrices/)。

:::

單應矩陣適用於已校正平面上嘅點。球有高度，影像中球心一般唔等於球同地面接觸點嘅影像位置。呢個例子用平面標記。鏡頭畸變明顯時要先校正；相機移動後要重新校正四點。再用第五個未參與求矩陣嘅已知地面點檢查，量度誤差有幾多 mm。

## 5. 試一試

1. 將 $(300,200)$ 像素轉成場地座標。先乘 $H$，再除以 $w$。
2. 對 $(250,250)$ 像素做一次。邊一點比較近場地下邊？
3. 點解剪切可以還原平行四邊形，卻唔可以還原透視梯形？
4. 校正後相機移咗位。用座標做機械人目標之前，應該點做？

::: details 答案

1. $(a,b,w)=(180000,120000,300)$，所以 $(X,Y)=(600,400)$ mm。
2. $(a,b,w)=(90000,60000,250)$，所以 $(X,Y)=(360,240)$ mm。呢點比較近 $Y=0$ 嘅場地下邊。
3. 剪切保持平行線平行。透視梯形入面，對應嘅邊可能已經唔平行。
4. 重新量度四個標記，求新嘅 $H$，再用獨立嘅地面點核對。

:::

[附章一｜由旋轉矩陣到四元數與遊戲圖像](./quaternions-and-game-graphics.md)
