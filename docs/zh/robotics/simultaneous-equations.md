---
title: 聯立方程組
---

<script setup>
import "./equation-tables.css"
</script>

# 聯立方程組：由列式到矩陣

## 1. 用兩個條件列式

籠內有 **8 個頭、22 隻腳**。如果雞有 5 隻、兔有 3 隻，兩個條件都啱嗎？先定<strong><u>未知數（unknowns）</u></strong>嘅次序：$x$ 係雞隻數，$y$ 係兔隻數。

<div class="equation-table">

| 條件 | 每隻雞（$x$） | 每隻兔（$y$） | 總數 |
| --- | ---: | ---: | ---: |
| 頭數 | 1 | 1 | 8 |
| 腳數 | 2 | 4 | 22 |

</div>

由上至下讀表，就得到兩條要同時成立嘅<strong><u>聯立方程（simultaneous equations）</u></strong>：

$$
\begin{aligned}
x+y &= 8\\
2x+4y &= 22
\end{aligned}
$$

## 2. 每條方程寫成一行

先指一指：下圖邊一欄對應兔？邊一行對應腳數？

$$
\underbrace{\begin{bmatrix}1&1\\2&4\end{bmatrix}}_{A}
\underbrace{\begin{bmatrix}x\\y\end{bmatrix}}_{\mathbf{x}}
=
\underbrace{\begin{bmatrix}8\\22\end{bmatrix}}_{\mathbf{b}}
$$

左邊嘅 $A$ 係<strong><u>係數矩陣（coefficient matrix）</u></strong>。每行對應一條方程，每欄按「雞、兔」排序。將未知數同等號右邊嘅數各自排成<strong><u>欄向量（column vector）</u></strong>。如果有一行冇出現某個未知數，就喺嗰一欄填 $0$。

## 3. 用 GeoGebra 求解，再代回

開啟 [GeoGebra Calculator Suite](https://www.geogebra.org/calculator) 嘅「繪圖計數機（Graphing Calculator）」。喺輸入列分三次輸入，每次按 Enter。每組內層大括號代表矩陣嘅一行，所以右邊嘅 $b$ 有兩行，每行一個數。 [GeoGebra 矩陣用法](https://geogebra.github.io/docs/manual/en/Matrices/)

```text
A = {{1, 1}, {2, 4}}
b = {{8}, {22}}
Invert(A) * b
```

結果應該係 $\begin{bmatrix}5\\3\end{bmatrix}$。按原定次序讀出 **5 隻雞、3 隻兔**。代回兩個條件：$5+3=8$，而 $2(5)+4(3)=22$。

## 4. 兩種門票

成人票每張 50 元，學生票每張 30 元。賣出 10 張，收入 420 元。成人票同學生票各賣出幾多張？

設成人票有 $a$ 張、學生票有 $s$ 張。第一行計張數，第二行計收入。

<div class="equation-table">

| 條件 | 每張成人票（$a$） | 每張學生票（$s$） | 總數 |
| --- | ---: | ---: | ---: |
| 門票張數 | 1 | 1 | 10 |
| 收入（元） | 50 | 30 | 420 |

</div>

$$
\begin{aligned}
a+s &= 10\\
50a+30s &= 420
\end{aligned}
\qquad
\begin{bmatrix}1&1\\50&30\end{bmatrix}
\begin{bmatrix}a\\s\end{bmatrix}
=
\begin{bmatrix}10\\420\end{bmatrix}
$$

用 GeoGebra 得到 6 張成人票、4 張學生票。核對收入：$50(6)+30(4)=420$。

## 5. 三科報名

三科共 90 人，每人只報一科。建造科比餐旅科多 10 人，設計科比餐旅科多 5 人。三科各有幾多人？

按「建造、設計、餐旅」設人數為 $x,y,z$。寫出總人數，再分別用建造及設計嘅人數減餐旅嘅人數。比較建造同餐旅嗰行冇 $y$，所以 $y$ 欄填 $0$。

<div class="equation-table">

| 條件 | 建造 $x$ | 設計 $y$ | 餐旅 $z$ | 人數或差額 |
| --- | ---: | ---: | ---: | ---: |
| 三科總人數 | 1 | 1 | 1 | 90 |
| 建造減餐旅 | 1 | 0 | −1 | 10 |
| 設計減餐旅 | 0 | 1 | −1 | 5 |

</div>

$$
\begin{aligned}
x+y+z &= 90\\
x-z &= 10\\
y-z &= 5
\end{aligned}
\qquad
\begin{bmatrix}1&1&1\\1&0&-1\\0&1&-1\end{bmatrix}
\begin{bmatrix}x\\y\\z\end{bmatrix}
=
\begin{bmatrix}90\\10\\5\end{bmatrix}
$$

用 GeoGebra 得到 35、30、25 人。核對設計比餐旅多 $30-25=5$ 人。

## 章末練習

先定未知數同次序。每題寫出方程同矩陣式，用 GeoGebra 求解，再代回至少一個原條件。

1. **單車同三輪車**　車房原有 15 架車，借出咗 3 架。餘低嘅全部係單車或三輪車，合共有 31 個車輪。餘低兩種車各有幾多架？
2. **兩種門票**　成人票每張 50 元，學生票每張 30 元。某場表演收入 960 元，學生票比成人票多賣出 8 張。兩種票各賣出幾多張？
3. **三個工作坊**　木工、電子同設計工作坊共 84 人，每人只報一個。木工比電子多 6 人，電子比設計少 3 人。三個工作坊各有幾多人？

::: details 參考答案

1. 按「單車、三輪車」排序。餘低 $15-3=12$ 架，所以 $x+y=12$、$2x+3y=31$。有 5 架單車、7 架三輪車。核對車輪：$2(5)+3(7)=31$。
2. 按「成人、學生」排序。$50a+30s=960$、$s-a=8$。有 9 張成人票、17 張學生票。核對收入：$50(9)+30(17)=960$。
3. 按「木工、電子、設計」排序。$x+y+z=84$、$x-y=6$、$z-y=3$。分別有 31、25、28 人。核對差額：$31-25=6$，$28-25=3$。

:::
