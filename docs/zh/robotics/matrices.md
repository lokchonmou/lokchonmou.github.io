---
title: 矩陣與矩陣乘法
---

<script setup>
import "./equation-tables.css"
</script>

# M3｜矩陣與矩陣乘法

上一章用過 GeoGebra 解雞兔同籠。今章由嗰張表開始，學點讀矩陣、點做矩陣乘法，再用 GeoGebra 核對結果。

## 1. 矩陣係咩？

雞同兔每隻各有一個頭。雞有兩隻腳，兔有四隻腳。如果有人問「每隻雞有幾多隻腳？」，你會睇邊一格？

<div class="equation-table">

|  | 雞 | 兔 |
| --- | ---: | ---: |
| <strong>頭</strong> | 1 | 1 |
| <strong>腳</strong> | 2 | 4 |

</div>

保留表入面嘅四個數同原來嘅排列，用方括號包住，就得到一個<strong><u>矩陣（matrix）</u></strong>。我哋叫佢做 $A$。

$$
A=\begin{bmatrix}
1&1\\
2&4
\end{bmatrix}
$$

::: info 睇其他教材時，留意 row 同 column

繁體中文教材（例如台灣教材）常用「列」指 <strong>row</strong>，用「行」指 <strong>column</strong>。簡體中文教材通常用「行」指 <strong>row</strong>，用「列」指 <strong>column</strong>。兩者嘅「行／列」啱啱相反，睇唔同教材時容易混淆。

本課程用「行」表示橫向嘅 row，用「欄」表示直向嘅 column。建議同學同老師溝通時直接用英文 <strong>row</strong> 同 <strong>col</strong>（column 嘅縮寫），再指住矩陣確認方向。

:::

- <strong>行（row）</strong>橫向讀。第 1 行係頭，第 2 行係腳。
- <strong>欄（column）</strong>直向讀。第 1 欄係雞，第 2 欄係兔。
- 每一格嘅數叫<strong>元素（entry）</strong>。講位置時，先講第幾行，再講第幾欄。$A$ 嘅第 2 行、第 1 欄係 $2$，即係每隻雞有兩隻腳。
- <strong>尺寸（size）</strong>亦先數行，再數欄。$A$ 有 2 行、2 欄，尺寸係 $2\times2$。如果張表再加一欄「鴨」，尺寸就係 $2\times3$。

## 2. 矩陣點樣加同乘一個數？

兩組同學分別點算早上同下午見到嘅動物。每一張表都用同一個次序排好。

| 時段 | 組別 | 雞 | 兔 |
| --- | --- | ---: | ---: |
| 早上 | 甲組 | 3 | 2 |
| 早上 | 乙組 | 1 | 4 |
| 下午 | 甲組 | 2 | 1 |
| 下午 | 乙組 | 3 | 0 |

甲組全日見到幾多隻兔？將早上同下午兩個矩陣<strong>相同位置嘅數相加</strong>。第 1 行、第 2 欄就係 $2+1=3$。

$$
\begin{bmatrix}3&2\\1&4\end{bmatrix}
+
\begin{bmatrix}2&1\\3&0\end{bmatrix}
=
\begin{bmatrix}5&3\\4&4\end{bmatrix}
$$

矩陣相加同相減時，兩個矩陣要有相同尺寸；用矩陣記錄實際資料時，行同欄嘅意思亦要對得上。<strong>純量乘法（scalar multiplication）</strong>就係用同一個數乘矩陣每一格。例如將全日記錄每格乘 2，甲組嘅「雞、兔」就由 $5,3$ 變成 $10,6$。

## 3. 矩陣點樣相乘？

::: info 中文梗

$$
\begin{bmatrix}
\text{弱}&\text{強}\\
\text{燒}&\text{定}
\end{bmatrix}
\times
\begin{bmatrix}\text{肉}\\\text{食}\end{bmatrix}
\quad\longrightarrow\quad
\begin{bmatrix}
\text{弱肉強食}\\
\text{燒肉定食}
\end{bmatrix}
$$

:::

有 <strong>5 隻雞、3 隻兔</strong>。用第 1 節嘅矩陣 $A$，點樣一次寫出頭數同腳數？

| 矩陣嘅一行 | 雞有 5 隻 | 兔有 3 隻 | 對位相乘，再相加 |
| --- | ---: | ---: | --- |
| <strong>頭</strong> | 每隻 1 個 | 每隻 1 個 | $1(5)+1(3)=8$ |
| <strong>腳</strong> | 每隻 2 隻 | 每隻 4 隻 | $2(5)+4(3)=22$ |

將「5 隻雞、3 隻兔」按欄嘅次序寫成<strong>欄向量（column vector）</strong>。矩陣每一行同欄向量計一次，答案按行嘅次序向下排。

$$
\begin{bmatrix}1&1\\2&4\end{bmatrix}
\begin{bmatrix}5\\3\end{bmatrix}
=
\begin{bmatrix}1(5)+1(3)\\2(5)+4(3)\end{bmatrix}
=
\begin{bmatrix}8\\22\end{bmatrix}
$$

::: danger 注意

矩陣相乘時，<strong>左邊每一橫行有幾多個數，右邊每一直欄就要有同樣多個數</strong>，先可以逐個配對。即係 <strong>左邊嘅欄數 = 右邊嘅行數</strong>。

睇尺寸時，檢查中間兩個數。結果嘅行數跟左邊，欄數跟右邊。

$$
(2\times\underbrace{2}_{\text{左邊欄數}})
(\underbrace{2}_{\text{右邊行數}}\times1)
\longrightarrow 2\times1
$$

:::

### 由乘一欄到乘兩欄

右邊如果有兩欄，就當成兩支欄向量。左邊矩陣先乘右邊第 1 欄，得到答案第 1 欄，再乘右邊第 2 欄，得到答案第 2 欄。

$$
A=\begin{bmatrix}2&0\\0&1\end{bmatrix},
\qquad
B=\begin{bmatrix}1&1\\0&1\end{bmatrix}
$$

譬如要計答案嘅<strong>右上角</strong>，就揀 $A$ 嘅第 1 <strong>行</strong>同 $B$ 嘅第 2 <strong>欄</strong>，對位相乘再相加，得到 $2(1)+0(1)=2$。其餘三格照位置揀行同欄。

$$
\begin{bmatrix}2&0\\0&1\end{bmatrix}
\begin{bmatrix}1&1\\0&1\end{bmatrix}
=
\begin{bmatrix}
2(1)+0(0) & 2(1)+0(1)\\
0(1)+1(0) & 0(1)+1(1)
\end{bmatrix}
=
\begin{bmatrix}2&2\\0&1\end{bmatrix}
$$

::: tip 用 GeoGebra 計算

1. 開啟 [GeoGebra Calculator Suite](https://www.geogebra.org/calculator)，選 **運算區（CAS）**。如果工作頁已經定義咗 $A$ 或 $B$，先儲存，再開新工作頁。
2. 用上面例題嘅兩個矩陣。逐行輸入，每行按 **Enter**。

```text
A := {{2, 0}, {0, 1}}
B := {{1, 1}, {0, 1}}
A * B
B * A
```

每組內層大括號代表一行。`A` 嘅兩行分別係 `{2, 0}` 同 `{0, 1}`。兩個矩陣都係兩行兩欄。用 `*` 按輸入次序相乘。

按次序讀兩個結果。

$$
AB=\begin{bmatrix}2&2\\0&1\end{bmatrix},
\qquad
BA=\begin{bmatrix}2&1\\0&1\end{bmatrix}.
$$

$AB$ 右上角用 $A$ 第 1 行同 $B$ 第 2 欄，得到 $2(1)+0(1)=2$。到 $BA$，用 $B$ 第 1 行同 $A$ 第 2 欄，得到 $1(0)+1(1)=1$。

[GeoGebra 矩陣文件](https://geogebra.github.io/docs/manual/en/Matrices/)

:::

::: tip 想一想🤔

如果 $AB$ 乘到，掉轉次序做 $BA$ 又乘唔乘到？如果兩個都乘到，答案會一樣嗎？

<strong>例 1｜先睇尺寸。</strong> 用頭先雞兔同籠嘅例子，$A$ 係 $2\times2$，而 $B$ 係 $2\times1$。「$AB$」中間係 $2$ 同 $2$，可以乘。「$BA$」中間變成 $1$ 同 $2$，乘唔到。

<strong>例 2｜兩邊都乘到。</strong> 用返上面兩個 $2\times2$ 矩陣。試計 $BA$ 嘅右上角，記得今次用 $B$ 嘅第 1 行同 $A$ 嘅第 2 欄。

$$
AB=\begin{bmatrix}2&2\\0&1\end{bmatrix},
\qquad
BA=\begin{bmatrix}2&1\\0&1\end{bmatrix}
$$

今次右上角係 $1(0)+1(1)=1$，而 $AB$ 嘅右上角係 $2$，所以 $AB\ne BA$。

:::

## 章末練習

### A. GeoGebra 計算（8 題）

全部用 [GeoGebra Calculator Suite](https://www.geogebra.org/calculator) 嘅運算區（CAS）計算。每題重新定義矩陣，記低結果同尺寸。例如 $\begin{bmatrix}1&2\\3&4\end{bmatrix}$ 輸入為 <code v-pre>{{1, 2}, {3, 4}}</code>。

| 題 | 已知矩陣 | 用 GeoGebra 計 |
| --- | --- | --- |
| 1 | $A=\begin{bmatrix}3&-2\\0&5\end{bmatrix}$，$B=\begin{bmatrix}1&4\\-3&2\end{bmatrix}$ | `A + B` |
| 2 | $A=\begin{bmatrix}2&-1&4\\0&3&-2\end{bmatrix}$，$B=\begin{bmatrix}-1&2&0\\5&1&-4\end{bmatrix}$ | `A - B` |
| 3 | $A=\begin{bmatrix}-2&0&3\\1&-4&2\end{bmatrix}$ | `-3 * A` |
| 4 | $A=\begin{bmatrix}1&2&-1\\3&0&4\end{bmatrix}$，$v=\begin{bmatrix}2\\-1\\3\end{bmatrix}$ | `A * v` |
| 5 | $A=\begin{bmatrix}1&-2\\3&0\end{bmatrix}$，$B=\begin{bmatrix}2&1\\-1&4\end{bmatrix}$ | `A * B` |
| 6 | $A=\begin{bmatrix}1&2&0\\-1&3&2\end{bmatrix}$，$B=\begin{bmatrix}2&1\\0&-1\\4&2\end{bmatrix}$ | `A * B` |
| 7 | $A=\begin{bmatrix}1&2&3\end{bmatrix}$，$B=\begin{bmatrix}4\\5\\6\end{bmatrix}$ | `A * B` |
| 8 | 沿用第 7 題嘅 $A$ 同 $B$ | `B * A` |

### B. 概念選擇題（5 題）

每題揀一個答案。

1. 矩陣 $A$ 有 3 行、2 欄。$A$ 嘅尺寸係咩？  
   A. $2\times3$　 B. $3\times2$　 C. $3\times3$　 D. $2\times2$
2. $A$ 係 $2\times3$。邊個尺寸嘅 $B$ 可以同 $A$ 相加？  
   A. $3\times2$　 B. $2\times2$　 C. $2\times3$　 D. $3\times3$
3. 要計乘積 $AB$ 嘅第 2 行、第 1 欄，要揀邊一行同邊一欄？  
   A. $A$ 第 2 行、$B$ 第 1 欄  
   B. $A$ 第 1 行、$B$ 第 2 欄  
   C. $B$ 第 2 行、$A$ 第 1 欄  
   D. $B$ 第 1 行、$A$ 第 2 欄
4. $A$ 係 $2\times3$，$B$ 係 $3\times4$。邊句正確？  
   A. $AB$ 同 $BA$ 都乘到  
   B. $AB$ 乘到，結果係 $3\times3$  
   C. $BA$ 乘到，結果係 $2\times4$  
   D. $AB$ 乘到，結果係 $2\times4$
5. $A$ 同 $B$ 都係 $2\times2$。只知道尺寸，可以肯定邊句？  
   A. $AB$ 同 $BA$ 一定相等  
   B. $AB$ 同 $BA$ 都乘到，結果都係 $2\times2$  
   C. $AB$ 同 $BA$ 一定唔相等  
   D. 只可以計 $AB$

::: details 參考答案

<strong>A. GeoGebra 計算</strong>

1. $\begin{bmatrix}4&2\\-3&7\end{bmatrix}$，$2\times2$。
2. $\begin{bmatrix}3&-3&4\\-5&2&2\end{bmatrix}$，$2\times3$。
3. $\begin{bmatrix}6&0&-9\\-3&12&-6\end{bmatrix}$，$2\times3$。
4. $\begin{bmatrix}-3\\18\end{bmatrix}$，$2\times1$。
5. $\begin{bmatrix}4&-7\\6&3\end{bmatrix}$，$2\times2$。
6. $\begin{bmatrix}2&-1\\6&0\end{bmatrix}$，$2\times2$。
7. $\begin{bmatrix}32\end{bmatrix}$，$1\times1$。
8. $\begin{bmatrix}4&8&12\\5&10&15\\6&12&18\end{bmatrix}$，$3\times3$。

<strong>B. 概念選擇題</strong>

1. <strong>B</strong>。先數行，再數欄。
2. <strong>C</strong>。相加要兩個矩陣尺寸相同。
3. <strong>A</strong>。結果嘅行由左邊揀，欄由右邊揀。
4. <strong>D</strong>。$AB$ 中間兩個數都係 $3$，結果用外面兩個數。$BA$ 中間係 $4$ 同 $2$。
5. <strong>B</strong>。尺寸可以判斷乘唔乘到同結果嘅尺寸。結果是否相等要睇矩陣元素。

:::
