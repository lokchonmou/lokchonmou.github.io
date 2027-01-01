---
researchTitle: "從偏微分（Partial Differentiation）到 Jacobian：重新理解 Gradient、Divergence 與 Curl"
researchDate: "2027-01-01"
researchOrigin: "AI 整理／參考"
researchTopic: "技術與科學探索"
researchDateBasis: "討論／整理日期"
---

# 從偏微分（Partial Differentiation）到 Jacobian：重新理解 Gradient、Divergence 與 Curl

**{{ $frontmatter.researchOrigin }}** · {{ $frontmatter.researchDate }}

*2027-01-01 · 數學學習筆記*

> 本篇由 AI 根據我與它的數學學習討論整理，供閱讀和學習參考。本文的推導以直角坐標系（Cartesian Coordinate System）為背景。

## 1. 一個從電磁學與機械人運動學開始的問題

在電磁學中，我們經常見到 $\nabla\cdot\mathbf E$ 和 $\nabla\times\mathbf B$；研究機械人運動學時，又會遇到 雅可比矩陣（Jacobian Matrix）。我早已學過偏微分（Partial Differentiation）、向量的 Dot Product 和 Cross Product，也知道 Jacobian 可以將關節速度轉換為機械人末端的速度，但這些知識一直沒有被放進同一個框架中理解。

究竟 $\nabla$（讀作 Del 或 Nabla）、Gradient、Jacobian、散度（Divergence）和 旋度（Curl）之間有甚麼關係？它們是否只是同一種微分運算的不同寫法？

要解答這個問題，不妨先回到最熟悉的一維微積分，再逐步增加函數的輸入和輸出維度。

## 2. 從一維的微分，到多變數的偏微分（Partial Differentiation）

假設有一個普通函數

$$
f(x)=x^2
$$

在 $x=2$ 時，導數為

$$
f'(2)=2(2)=4.
$$

這個數值告訴我們：當 $x$ 在 2 附近改變少許，函數值大約會以四倍的速度改變。寫成局部線性近似（Local Linear Approximation），就是

$$
\Delta f \approx 4\Delta x.
$$

現在將函數改為

$$
f(x,y)=x^2+y^2.
$$

它仍然只有一個輸出，但現在有兩個輸入。假如 $x$ 和 $y$ 都可以改變，僅用一個導數便不足以描述所有方向的變化。

我們可以先固定 $y$，只改變 $x$；再固定 $x$，只改變 $y$。這便是偏微分（Partial Differentiation）：

$$
\frac{\partial f}{\partial x}=2x,
\qquad
\frac{\partial f}{\partial y}=2y.
$$

例如在 $(x,y)=(1,2)$，兩個偏微分（Partial Differentiation）分別為 2 和 4。因此當位置由 $(1,2)$ 移動至 $(1+\Delta x,2+\Delta y)$ 時，

$$
\Delta f\approx 2\Delta x+4\Delta y.
$$

如果 $\Delta x=0.1$、$\Delta y=0.05$，線性近似得到 $\Delta f\approx0.4$。實際上，

$$
f(1.1,2.05)-f(1,2)
=1.21+4.2025-5=0.4125.
$$

兩者相差 $0.0125$，正好是二次項 $\Delta x^2+\Delta y^2$。微分所提供的不是任意距離的精確變化，而是**某一點附近的局部變化模型**。

## 3. Gradient：將所有方向的偏微分（Partial Differentiation）組合起來

既然一個純量函數（Scalar Function）有多個偏微分（Partial Differentiation），最自然的做法，就是將它們排列成一個向量。這個向量稱為 梯度（Gradient）。

在二維直角坐標（Cartesian Coordinates）中，

$$
\boxed{\nabla f=
\begin{bmatrix}
\frac{\partial f}{\partial x}\\[4pt]
\frac{\partial f}{\partial y}
\end{bmatrix}}
$$

對於剛才的函數，

$$
f(x,y)=x^2+y^2
\quad\Longrightarrow\quad
\nabla f(x,y)=
\begin{bmatrix}2x\\2y\end{bmatrix}.
$$

在 $(1,2)$，

$$
\nabla f(1,2)=
\begin{bmatrix}2\\4\end{bmatrix}.
$$

這不是原來的函數值。原來的函數在該點只輸出 $f(1,2)=5$；Gradient 則輸出兩個數，描述高度怎樣隨水平位置改變。

![圖一：純量函數（Scalar Function） f(x,y)=x²+y² 的曲面、等高線（Contour Line）及 (1,2) 處的梯度（Gradient）](gradient-surface.svg)

圖一左邊是一個向上開口的拋物面；右邊從上方觀看同一個曲面，等高線（Contour Line）呈同心圓。在 $(1,2)$，Gradient 的方向由原點指向外側，與等高線（Contour Line）垂直。沿着這個方向移動，函數值在局部增加得最快。

更一般地，若 $\mathbf u$ 是一個單位方向向量，這個方向的變化率稱為方向導數（Directional Derivative）：

$$
D_{\mathbf u}f=\nabla f\cdot\mathbf u.
$$

由 Dot Product 的定義，

$$
D_{\mathbf u}f=\|\nabla f\|\cos\phi,
$$

其中 $\phi$ 是 $\nabla f$ 與 $\mathbf u$ 的夾角。當 $\phi=0$ 時，增長率最大；當 $\phi=90^\circ$ 時，一階變化為零。

因此 Gradient 並不是另一種陌生的微分方法，而是把不同方向的偏微分（Partial Differentiation）組合起來，讓我們能夠用熟悉的向量運算分析函數。

## 4. 增加一個輸出，Jacobian 就出現了

以上的函數稱為純量函數（Scalar Function），因為無論輸入有多少個變數，其輸出只有一個純量（Scalar）。

$$
f:\mathbb R^2\longrightarrow\mathbb R,
\qquad
f(x,y)=x^2+y^2.
$$

現在保留原來的函數，再增加一個輸出 $xy$：

$$
\begin{aligned}
f_1(x,y)&=x^2+y^2,\\
f_2(x,y)&=xy.
\end{aligned}
$$

將兩個輸出合併成一個向量，便得到向量函數（Vector Function）：

$$
\mathbf F(x,y)=
\begin{bmatrix}
x^2+y^2\\
xy
\end{bmatrix}
$$

![圖二：純量函數（Scalar Function）與向量函數（Vector Function）的輸入、輸出及微分矩陣](scalar-vector-map.svg)

注意，兩者的輸入都是 $(x,y)$，真正的分別在於**輸出維度**。在 $(1,2)$，純量函數（Scalar Function）給出 5；向量函數（Vector Function）給出

$$
\mathbf F(1,2)=
\begin{bmatrix}5\\2\end{bmatrix}.
$$

既然有兩個輸出，每個輸出都可以分別對兩個輸入取偏微分（Partial Differentiation）。將所有結果按行排列，即為 Jacobian Matrix：

$$
\begin{aligned}
\mathbf J_{\mathbf F}(x,y)
&=
\begin{bmatrix}
\frac{\partial f_1}{\partial x}&
\frac{\partial f_1}{\partial y}\\[6pt]
\frac{\partial f_2}{\partial x}&
\frac{\partial f_2}{\partial y}
\end{bmatrix}\\[6pt]
&=\begin{bmatrix}
2x&2y\\
y&x
\end{bmatrix}.
\end{aligned}
$$

例如在 $(1,2)$，

$$
\mathbf J_{\mathbf F}(1,2)=
\begin{bmatrix}2&4\\2&1\end{bmatrix}.
$$

這是一個 $2\times2$ 矩陣，而非向量。每一行都表示一個輸出分量的 Gradient 的轉置：

$$
\mathbf J_{\mathbf F}=
\begin{bmatrix}
(\nabla f_1)^T\\
(\nabla f_2)^T
\end{bmatrix}.
$$

現在回到剛才的細小位移 $\Delta\mathbf x=[0.1,\ 0.05]^T$。矩陣乘法可以一次過預測兩個輸出的變化：

$$
\Delta\mathbf F\approx
\mathbf J_{\mathbf F}(1,2)\Delta\mathbf x
=
\begin{bmatrix}2&4\\2&1\end{bmatrix}
\begin{bmatrix}0.1\\0.05\end{bmatrix}
=
\begin{bmatrix}0.4\\0.25\end{bmatrix}.
$$

實際變化為 $[0.4125,\ 0.255]^T$，十分接近。這正是一維導數 $\Delta f\approx f'(x)\Delta x$ 的多維版本：

$$
\boxed{\Delta\mathbf F\approx\mathbf J_{\mathbf F}\Delta\mathbf x}.
$$

因此 Jacobian 並非一個需要獨立記憶的高等微積分公式，而是用矩陣表示多變數函數的局部線性變換（Linear Transformation）。若函數有 $n$ 個輸入和 $m$ 個輸出，Jacobian 便是 $m\times n$ 矩陣。

純量函數（Scalar Function）也是 $m=1$ 的特例。按照這裏的列向量慣例，

$$
\mathbf J_f=(\nabla f)^T.
$$

## 5. 那麼 Del 又是甚麼？

Del 或 Nabla 的符號是 $\nabla$，不要與有限變化量常用的 $\Delta$ 混淆。

在三維直角坐標（Cartesian Coordinates）中，可以將 Del 寫成由三個偏微分運算子（Partial Differential Operator）組成的列向量：

$$
\nabla=
\begin{bmatrix}
\frac{\partial}{\partial x}\\[4pt]
\frac{\partial}{\partial y}\\[4pt]
\frac{\partial}{\partial z}
\end{bmatrix}
$$

普通向量的分量是數值；Del 的分量則是運算子（Operator），會對作用的函數進行偏微分（Partial Differentiation）。因此 Del 不是 Jacobian，正如 $\frac{d}{dx}$ 不是 $f'(x)$ 一樣：前者是運算，後者是結果。

對一個純量函數（Scalar Function） $f$，$\nabla f$ 便是 Gradient。對一個三維向量場（Vector Field） $\mathbf F=[F_x,F_y,F_z]^T$，我們可以借用普通向量的兩種乘法，將偏微分（Partial Differentiation）結果以不同方式組合起來。

## 6. Del Dot：向量場（Vector Field）在這裏膨脹還是收縮？

普通向量的 Dot Product 是相應分量相乘，再將結果加起來。將第一個向量換成 Del，對應的「乘法」便改為偏微分（Partial Differentiation）：

$$
\begin{aligned}
\nabla\cdot\mathbf F
&=\begin{bmatrix}
\frac{\partial}{\partial x}&
\frac{\partial}{\partial y}&
\frac{\partial}{\partial z}
\end{bmatrix}
\begin{bmatrix}F_x\\F_y\\F_z\end{bmatrix}\\[6pt]
&=
\frac{\partial F_x}{\partial x}+
\frac{\partial F_y}{\partial y}+
\frac{\partial F_z}{\partial z}.
\end{aligned}
$$

這個運算稱為 散度（Divergence）。它將向量場（Vector Field）變成純量場（Scalar Field），描述在某一點附近，場的淨向外通量密度；若 $\mathbf F$ 是流體速度場，則可理解為局部體積的膨脹或收縮率。

例如一個二維速度場

$$
\mathbf F(x,y)=
\begin{bmatrix}x\\y\end{bmatrix}
$$

在每個位置都指向遠離原點的方向，散度（Divergence）為

$$
\nabla\cdot\mathbf F=1+1=2.
$$

相反，若 $\mathbf F(x,y)=[-x,-y]^T$，散度（Divergence）便是 $-2$，代表局部匯聚。均勻流動 $\mathbf F=[1,0]^T$ 雖然有速度，但附近的小區域沒有膨脹或收縮，因此散度（Divergence）是零。

若將 Jacobian 寫出來，便發現 Divergence 正好是它的對角線元素之和：

$$
\mathbf J=
\begin{bmatrix}
\frac{\partial F_x}{\partial x}&
\frac{\partial F_x}{\partial y}&
\frac{\partial F_x}{\partial z}\\
\frac{\partial F_y}{\partial x}&
\frac{\partial F_y}{\partial y}&
\frac{\partial F_y}{\partial z}\\
\frac{\partial F_z}{\partial x}&
\frac{\partial F_z}{\partial y}&
\frac{\partial F_z}{\partial z}
\end{bmatrix},
\qquad
\boxed{\nabla\cdot\mathbf F=\operatorname{tr}(\mathbf J)}.
$$

## 7. Del Cross：附近的小水車會不會旋轉？

Divergence 告訴我們場是否在局部膨脹，但這不是向量場（Vector Field）唯一的性質。試想一個小水車放進流體中：即使流體沒有膨脹，它也可能帶動水車旋轉。

這便是 Curl 所描述的局部旋轉傾向。

以三維向量場（Vector Field）為例，將 Del 放進熟悉的 Cross Product 行列式（Determinant）寫法：

$$
\nabla\times\mathbf F=
\begin{vmatrix}
\mathbf i&\mathbf j&\mathbf k\\
\frac{\partial}{\partial x}&
\frac{\partial}{\partial y}&
\frac{\partial}{\partial z}\\
F_x&F_y&F_z
\end{vmatrix}.
$$

展開後得到：

$$
\boxed{\nabla\times\mathbf F=
\begin{bmatrix}
\frac{\partial F_z}{\partial y}-\frac{\partial F_y}{\partial z}\\[6pt]
\frac{\partial F_x}{\partial z}-\frac{\partial F_z}{\partial x}\\[6pt]
\frac{\partial F_y}{\partial x}-\frac{\partial F_x}{\partial y}
\end{bmatrix}}
$$

不要急着記下三行公式。若只研究在 $xy$ 平面上的向量場（Vector Field），將它視為沒有 $z$ 方向速度、也不隨 $z$ 變化的三維場，Curl 只有 $z$ 分量：

$$
(\nabla\times\mathbf F)_z=
\frac{\partial F_y}{\partial x}-
\frac{\partial F_x}{\partial y}.
$$

例如

$$
\mathbf F(x,y)=
\begin{bmatrix}-y\\x\end{bmatrix}.
$$

代入位置 $(1,0)$，速度向上；代入 $(0,1)$，速度向左。由相鄰位置的速度可見，小水車逆時針轉動。計算得

$$
\nabla\cdot\mathbf F=0,\qquad
(\nabla\times\mathbf F)_z=1-(-1)=2.
$$

正的 $z$ 分量表示逆時針旋轉（依右手定則）；負值則相反。這裏的散度（Divergence）為零，但旋度（Curl）不為零，顯示兩者描述的是不同性質。

## 8. 互動實驗一：把膨脹及旋轉放進同一個向量場（Vector Field）

現在將上面兩個例子合併，定義

$$
\mathbf F(x,y)=
\begin{bmatrix}
ax-by\\
bx+ay
\end{bmatrix}.
$$

其中 $a$ 控制徑向膨脹或匯聚，$b$ 控制旋轉。它們可同時存在，也可以彼此獨立。

<iframe src="/interactive/multivariable-calculus/field-explorer.html" title="互動實驗一：向量場（Vector Field）擴散與旋轉" style="width:100%;height:620px;border:0;" loading="lazy"></iframe>

先嘗試以下四種情況，而不必改寫程式：

| $a$ | $b$ | 向量場（Vector Field） | Divergence | Curl 的 $z$ 分量 |
|---:|---:|---|---:|---:|
| 1 | 0 | 向外膨脹 | 2 | 0 |
| 0 | 1 | 逆時針旋轉 | 0 | 2 |
| 1 | 1 | 同時膨脹與旋轉 | 2 | 2 |
| -1 | 0 | 向內匯聚 | -2 | 0 |

試着改變 $a$ 而不改 $b$，觀察箭嘴與小區域的變化；再固定 $a$，只改 $b$。你會見到膨脹與旋轉可以分開控制。

為甚麼兩個數字可以如此簡單地從 $a,b$ 得出？回到矩陣即可解答。

## 9. 互動實驗二：從 Jacobian 直接看見 Divergence 和 Curl

剛才的向量場（Vector Field）本質上是一組線性變換（Linear Transformation）：

$$

\mathbf F(x,y)=
\underbrace{\begin{bmatrix}a&-b\\b&a\end{bmatrix}}_{\mathbf A}
\begin{bmatrix}x\\y\end{bmatrix}.
$$

由於 $a,b$ 是常數，對兩個輸出分量分別進行偏微分（Partial Differentiation），

$$
\begin{aligned}
\mathbf J_{\mathbf F}
&=\begin{bmatrix}
\frac{\partial(ax-by)}{\partial x}&
\frac{\partial(ax-by)}{\partial y}\\[6pt]
\frac{\partial(bx+ay)}{\partial x}&
\frac{\partial(bx+ay)}{\partial y}
\end{bmatrix}\\
&=\begin{bmatrix}a&-b\\b&a\end{bmatrix}=\mathbf A.
\end{aligned}
$$

就像 $\frac{d(ax)}{dx}=a$，在 $\mathbf F(\mathbf x)=\mathbf A\mathbf x$ 中，Jacobian就是常數矩陣 $\mathbf A$。

因此，只要找出對角線元素及非對角線的反對稱差值，

$$
\begin{aligned}
\nabla\cdot\mathbf F
&=J_{11}+J_{22}=2a,\\
(\nabla\times\mathbf F)_z
&=J_{21}-J_{12}=b-(-b)=2b.
\end{aligned}
$$

<iframe src="/interactive/multivariable-calculus/matrix-explorer.html" title="互動實驗二：Jacobian 矩陣中的散度（Divergence）與旋度（Curl）" style="width:100%;height:600px;border:0;" loading="lazy"></iframe>

這個實驗將矩陣的對角線以綠色標出，非對角線的反對稱項以橙色標出。改變滑桿時，矩陣、散度（Divergence）及旋度（Curl）會同步更新。

我們甚至可以再往前一步。任何方陣 $\mathbf J$ 都可以分解為對稱和反對稱兩部分：

$$
\mathbf J=
\underbrace{\frac{\mathbf J+\mathbf J^T}{2}}_{\mathbf S}+
\underbrace{\frac{\mathbf J-\mathbf J^T}{2}}_{\mathbf W}.
$$

對這個例子，

$$
\mathbf S=\begin{bmatrix}a&0\\0&a\end{bmatrix},
\qquad
\mathbf W=\begin{bmatrix}0&-b\\b&0\end{bmatrix}.
$$

在速度場的局部分析中，對稱部分（Symmetric Part）描述變形率（包括膨脹與剪切（Shear）），反對稱部分（Skew-symmetric Part）則描述局部剛體旋轉率。這個例子恰好只有均勻膨脹與旋轉，沒有額外剪切（Shear）；若把向量場（Vector Field）的 Jacobian 換成一般矩陣，便會見到更多變形方式。

此處的 $\mathbf A$ 是速度場的線性映射，不是將物體直接轉過某個角度的 Rotation Matrix。若速度場描述實際流體運動，$b$ 是角速度，而二維 Curl 的 $z$ 分量是 $2b$。

## 10. 機械人與電磁學：同一套微分，不同的工程問題

機械人運動學中的 Forward Kinematics 可以寫成一個向量函數（Vector Function）：

$$
\mathbf x=\mathbf F(\mathbf q),
$$

其中 $\mathbf q$ 是關節變數，$\mathbf x$ 是末端位置。對時間微分並使用鏈式法則（Chain Rule），便得到

$$
\dot{\mathbf x}=\mathbf J(\mathbf q)\dot{\mathbf q}.
$$

例如六軸機械臂有六個關節角度，而末端位置有三個坐標，位置 Jacobian 的大小就是 $3\times6$。它將六個關節速度轉成三個笛卡兒方向的速度。

這恰好解釋了為甚麼 Jacobian 比 Divergence 和 Curl 更一般：Jacobian 可以是長方形矩陣，但在此不能直接取其 Trace 或以三維 Curl 的公式計算。散度（Divergence）要求向量場（Vector Field）的空間維度與分量數相符；傳統的向量 Curl 則是在三維中定義的。

回到電磁學，在真空或採用相應真空形式的 Maxwell 方程中，兩條方程使用 Divergence，另外兩條使用 Curl：

| Maxwell 方程（微分形式） | 物理關係 |
|---|---|
| $\nabla\cdot\mathbf E=\rho/\varepsilon_0$ | 電荷密度（Charge Density）與電場散度（Divergence）的關係 |
| $\nabla\cdot\mathbf B=0$ | 磁場的散度（Divergence）為零 |
| $\nabla\times\mathbf E=-\partial\mathbf B/\partial t$ | 變化的磁場與旋電場的關係 |
| $\nabla\times\mathbf B=\mu_0\mathbf J+\mu_0\varepsilon_0\partial\mathbf E/\partial t$ | 電流密度（Current Density）與變化的電場所對應的磁場旋度（Curl） |

注意此表中的 $\mathbf J$ 是電流密度（Current Density）向量，不是 Jacobian Matrix。從這個角度看，Maxwell 方程將場的空間變化與電荷、電流和時間變化連接起來。

## 11. 將運算交給 SymPy，但先知道自己在運算甚麼

之前的公式都可以用符號代數工具驗證。以下程式只需定義向量場（Vector Field），再要求 SymPy 計算 Jacobian：

~~~python
import sympy as sp

x, y, a, b = sp.symbols("x y a b")

F = sp.Matrix([a*x - b*y, b*x + a*y])
J = F.jacobian([x, y])

div_F = sp.trace(J)
curl_z = J[1, 0] - J[0, 1]

print(J)
print(div_F)
print(curl_z)
~~~

結果為

$$
\mathbf J=\begin{bmatrix}a&-b\\b&a\end{bmatrix},
\qquad
\operatorname{div}\mathbf F=2a,
\qquad
\operatorname{curl}_z\mathbf F=2b.
$$

重點並不在於手算與電腦計算哪一個比較快，而是知道為甚麼需要取 Trace、為甚麼兩個非對角線元素相減，以及輸出結果在工程中代表甚麼。

## 12. 最後，將四個概念放回同一個框架

| 概念 | 輸入 | 輸出 | 本質 |
|---|---|---|---|
| 偏微分（Partial Differentiation） | 多變數函數的一個分量 | 純量（Scalar）導數 | 固定其他變數，沿一個方向微分 |
| Gradient $\nabla f$ | $\mathbb R^n\to\mathbb R$ | $n\times1$ 向量 | 純量函數（Scalar Function）各方向的偏微分（Partial Differentiation） |
| Jacobian $\mathbf J_{\mathbf F}$ | $\mathbb R^n\to\mathbb R^m$ | $m\times n$ 矩陣 | 多維函數完整的局部線性近似（Local Linear Approximation） |
| Divergence $\nabla\cdot\mathbf F$ | $\mathbb R^n\to\mathbb R^n$ 的向量場（Vector Field） | 純量（Scalar） | Jacobian 的 Trace，描述局部膨脹 |
| Curl $\nabla\times\mathbf F$ | 三維向量場（Vector Field）（或二維的 $z$ 分量） | 三維向量／二維純量（Scalar）分量 | Jacobian 反對稱部分（Skew-symmetric Part）所包含的局部旋轉資訊 |

我原先的疑問，是 Del Dot、Del Cross 與偏微分（Partial Differentiation）有甚麼關係。沿着純量函數（Scalar Function）、向量函數（Vector Function）、Jacobian 一步一步推下去，問題便變得清晰得多：這些運算並非四套互不相干的公式，而是以不同方式表達及提取一階微分的資訊。

尤其值得保留的是 Jacobian 的觀念。它將多變數微積分與線性代數接起來，也讓我們理解為甚麼同一個數學工具會出現在機械人、流體、電磁學及不同的工程領域中。

## 延伸閱讀

- [OpenStax, Calculus Volume 3：Vector Calculus](https://openstax.org/books/calculus-volume-3/pages/6-introduction)
- [SymPy：Matrix.jacobian](https://docs.sympy.org/latest/modules/matrices/matrices.html#sympy.matrices.matrixbase.MatrixBase.jacobian)
- [Modern Robotics：Velocity Kinematics and Statics](https://modernrobotics.northwestern.edu/chapters/chapter5/)
