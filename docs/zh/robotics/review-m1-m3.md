---
title: "Lv1｜向量、聯立方程與矩陣"
---

# Lv1｜向量、聯立方程與矩陣

## 例題

**M1｜讀位移。** 由 $(1,2,0)$ 去到 $(4,6,0)$，用終點座標減起點座標。位移係 $\begin{bmatrix}3\\4\\0\end{bmatrix}$，長度係 $5$，沿 $+x$ 嘅分量係 $3$。

**M2｜固定未知數次序。** 設 $x$ 係成人票數，$y$ 係學生票數。買咗八張飛，一共 $52$ 元，兩種票價分別係 $8$ 同 $5$ 元。

$$
x+y=8,\quad 8x+5y=52,\qquad
\begin{bmatrix}1&1\\8&5\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}
=\begin{bmatrix}8\\52\end{bmatrix}.
$$

用 GeoGebra 將係數矩陣嘅反矩陣乘右邊嘅欄向量。答案係 $x=4,\ y=4$。再核對門票總張數同總價。

**M3｜讀矩陣乘積。** 一個 $2\times3$ 矩陣乘 $3\times1$ 欄向量，結果係一個 $2\times1$ 欄向量。輸出每一格都用一行乘輸入欄。

## M1｜向量
[原有練習](./vectors.md)

### 選擇題

1. 將箭嘴兩個端點一齊向左移三格，咩會改變？
   - A. 只有位移
   - B. 只有兩個端點位置
   - C. 位置同位移都改變
   - D. 全部不變

2. 一支向量長度係 13。除以 13 之後會得到咩？
   - A. 長度 13 嘅向量
   - B. 反方向嘅單位向量
   - C. 同方向嘅單位向量
   - D. 純量 1

3. 由 $P$ 去 $Q$ 嘅位移係邊條式？
   - A. $\overrightarrow{OP}-\overrightarrow{OQ}$
   - B. $\overrightarrow{OP}+\overrightarrow{OQ}$
   - C. $\overrightarrow{OQ}-\overrightarrow{OP}$
   - D. 零向量

4. 小車向左移動，繩向右上方拉，繩做嘅功有咩符號？
   - A. 正
   - B. 負
   - C. 零
   - D. 無法判斷

5. 如果 $\mathbf a\times\mathbf b$ 指向 $-y$，交換兩支向量後會點？
   - A. 指向 $+y$，長度不變
   - B. 指向 $-y$，長度不變
   - C. 指向 $+y$，長度加倍
   - D. 變成零向量

6. 兩支非零向量互相垂直，點積同叉積有咩特徵？
   - A. 兩者都係零
   - B. 兩者都唔係零
   - C. 只有叉積係零
   - D. 只有點積係零

### GeoGebra 計算題

1. 由 $A(-1,2)$ 去 $B(5,10)$，求位移同長度。
2. 已知 $\mathbf a=\begin{bmatrix}3\\-2\end{bmatrix}$、$\mathbf b=\begin{bmatrix}-1\\5\end{bmatrix}$，求兩者嘅和同 $\mathbf a-\mathbf b$。差向量由邊一個尖端指向邊？
3. 力 $\begin{bmatrix}4\\9\end{bmatrix}$ N 作用於位移 $\begin{bmatrix}0\\3\end{bmatrix}$ m。求做功，指出邊個分量有貢獻。
4. 已知 $\mathbf a=\begin{bmatrix}1\\0\\2\end{bmatrix}$、$\mathbf b=\begin{bmatrix}0\\3\\0\end{bmatrix}$，求 $\mathbf a\times\mathbf b$。調轉次序，再比較方向同長度。

::: details 答案

選擇題：B、C、C、B、A、D。

1. $\begin{bmatrix}6\\8\end{bmatrix}$, $10$.
2. $\begin{bmatrix}2\\3\end{bmatrix}$, $\begin{bmatrix}4\\-7\end{bmatrix}$.
3. $27\,\mathrm J$, $y$.
4. $\begin{bmatrix}-6\\0\\3\end{bmatrix}$, $\begin{bmatrix}6\\0\\-3\end{bmatrix}$, $3\sqrt5$.

第 2 題嘅差由 b 嘅尖端去 a 嘅尖端。第 4 題兩支向量方向相反，長度相同。

:::

## M2｜聯立方程
[原有練習](./simultaneous-equations.md)

先定義未知數同次序，再寫方程同矩陣式，用 GeoGebra 求解同核對一個條件。

1. 車房原有 14 架單車或三輪車，借出兩架後，剩低嘅車共有 30 個車輪。兩種車各有幾多架？
2. 66 個學生各揀一項工作坊：木工、電子或設計。木工比電子多 3 人，設計比電子多 6 人。各有幾多人？


3. 音樂會收入 840 元。成人票 40 元，學生票 20 元。學生票比成人票多 6 張。求兩種票各有幾多張。

::: details 答案

1. 單車同三輪車各六架。
2. 木工 22 人、電子 19 人、設計 25 人。
3. 成人票 12 張、學生票 18 張。

:::

## M3｜用 GeoGebra 計矩陣
[原有練習](./matrices.md)

### GeoGebra 計算題

記錄每個計算結果同尺寸。

| # | 已知矩陣 | 計算 |
| --- | --- | --- |
| 1 | $A=\begin{bmatrix}2&-1\\3&0\end{bmatrix}$, $B=\begin{bmatrix}-1&3\\2&4\end{bmatrix}$ | <code>A + B</code> |
| 2 | $A=\begin{bmatrix}1&4&0\\-2&3&5\end{bmatrix}$, $B=\begin{bmatrix}2&-1&3\\1&0&2\end{bmatrix}$ | <code>A - B</code> |
| 3 | $A=\begin{bmatrix}2&-1\\-3&4\end{bmatrix}$ | <code>2 * A</code> |
| 4 | $A=\begin{bmatrix}1&-2&3\\2&1&-1\end{bmatrix}$, $v=\begin{bmatrix}2\\-1\\1\end{bmatrix}$ | <code>A * v</code> |
| 5 | $A=\begin{bmatrix}2&1\\-1&3\end{bmatrix}$, $B=\begin{bmatrix}0&2\\4&-1\end{bmatrix}$ | <code>A * B</code> |
| 6 | $A=\begin{bmatrix}2&-1&1\\0&3&-2\end{bmatrix}$, $B=\begin{bmatrix}1&0\\2&1\\-1&4\end{bmatrix}$ | <code>A * B</code> |
| 7 | $A=\begin{bmatrix}2&-1&3\end{bmatrix}$, $B=\begin{bmatrix}1\\4\\-2\end{bmatrix}$ | <code>A * B</code> |
| 8 | $A=\begin{bmatrix}2&-1&3\end{bmatrix}$, $B=\begin{bmatrix}1\\4\\-2\end{bmatrix}$ | <code>B * A</code> |

### 選擇題

1. 矩陣有四行兩欄，尺寸係咩？
   - A. $2\times4$
   - B. $4\times2$
   - C. $4\times4$
   - D. $2\times2$

2. $A$ 係 $3\times2$。若 $A+B$ 可以計，$B$ 要係咩尺寸？
   - A. $2\times3$
   - B. $3\times3$
   - C. $3\times2$
   - D. $2\times2$

3. 要計 $AB$ 第 1 行第 2 欄，用邊行邊欄？
   - A. A 第 1 行同 B 第 2 欄
   - B. A 第 2 行同 B 第 1 欄
   - C. B 第 1 行同 A 第 2 欄
   - D. B 第 2 行同 A 第 1 欄

4. $A$ 係 $3\times2$，$B$ 係 $2\times4$。以下邊句正確？
   - A. $BA$ 可以計
   - B. $AB$ 可以計，尺寸係 $3\times4$
   - C. $AB$ 尺寸係 $2\times2$
   - D. 兩個乘積都可以計

5. $A$ 同 $B$ 都係 $3\times3$。淨係睇尺寸，可以知道咩？
   - A. $AB=BA$
   - B. $AB$ 同 $BA$ 都唔可以計
   - C. 兩個乘積都可以計，尺寸係 $3\times3$
   - D. 只有 $AB$ 可以計

::: details 答案

選擇題：B、C、A、B、C。

1. $\begin{bmatrix}1&2\\5&4\end{bmatrix}$, $2\times2$.
2. $\begin{bmatrix}-1&5&-3\\-3&3&3\end{bmatrix}$, $2\times3$.
3. $\begin{bmatrix}4&-2\\-6&8\end{bmatrix}$, $2\times2$.
4. $\begin{bmatrix}7\\2\end{bmatrix}$, $2\times1$.
5. $\begin{bmatrix}4&3\\12&-5\end{bmatrix}$, $2\times2$.
6. $\begin{bmatrix}-1&3\\8&-5\end{bmatrix}$, $2\times2$.
7. $\begin{bmatrix}-8\end{bmatrix}$, $1\times1$.
8. $\begin{bmatrix}2&-1&3\\8&-4&12\\-4&2&-6\end{bmatrix}$, $3\times3$.

:::

## 混合練習

停車區有 9 架單車或三輪車，共有 22 個車輪。用 GeoGebra 求兩種車各有幾多架，再用係數矩陣乘答案欄向量。解釋結果每一格係數緊咩。

::: details 答案

單車排先。有 5 架單車同 4 架三輪車。

$$
\begin{bmatrix}1&1\\2&3\end{bmatrix}
\begin{bmatrix}5\\4\end{bmatrix}
=\begin{bmatrix}9\\22\end{bmatrix}.
$$

第一格係車嘅總數，第二格係車輪嘅總數。

:::
