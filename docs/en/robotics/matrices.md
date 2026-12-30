---
title: Matrices and matrix multiplication
---

<script setup>
import "../../zh/robotics/equation-tables.css"
</script>

# M3 | Matrices and matrix multiplication (矩陣與矩陣乘法)

In the previous chapter, you used GeoGebra to solve the chickens and rabbits problem. Start with the same table. Learn to read and multiply matrices, then use GeoGebra to check your results.

## 1. What is a matrix?

Chickens and rabbits each have one head. A chicken has two legs and a rabbit has four. Which cell tells you how many legs one chicken has?

<div class="equation-table">

|  | Chicken | Rabbit |
| --- | ---: | ---: |
| <strong>Heads</strong> | 1 | 1 |
| <strong>Legs</strong> | 2 | 4 |

</div>

Keep the four numbers in the same positions and put square brackets around them. This gives a <strong><u>matrix (矩陣)</u></strong>. Call it $A$.

$$
A=\begin{bmatrix}
1&1\\
2&4
\end{bmatrix}
$$

- A <strong>row (行)</strong> runs across. Row 1 is for heads and row 2 is for legs.
- A <strong>column (欄)</strong> runs down. Column 1 is for chickens and column 2 is for rabbits.
- Each number is an <strong>entry (元素)</strong>. Give its row first, then its column. The entry in row 2, column 1 of $A$ is $2$. Each chicken has two legs.
- The <strong>size (尺寸)</strong> gives the number of rows first, then the number of columns. Matrix $A$ has size $2\times2$. Add a column for ducks and the size becomes $2\times3$.

## 2. How do you add matrices or multiply by a number?

Two groups count animals in the morning and again in the afternoon. They use the same row and column order for both counts.

| Time | Group | Chickens | Rabbits |
| --- | --- | ---: | ---: |
| Morning | Group A | 3 | 2 |
| Morning | Group B | 1 | 4 |
| Afternoon | Group A | 2 | 1 |
| Afternoon | Group B | 3 | 0 |

How many rabbits did Group A count across the day? <strong>Add entries in matching positions</strong> in the morning and afternoon matrices. In row 1, column 2, the sum is $2+1=3$.

$$
\begin{bmatrix}3&2\\1&4\end{bmatrix}
+
\begin{bmatrix}2&1\\3&0\end{bmatrix}
=
\begin{bmatrix}5&3\\4&4\end{bmatrix}
$$

To add or subtract matrices, check that they have the same size. When they represent data, check that the row and column labels match too. For <strong>scalar multiplication (純量乘法)</strong>, multiply every entry by the same number. Doubling the daily totals changes Group A’s counts from 5 chickens and 3 rabbits to 10 chickens and 6 rabbits.

## 3. How do you multiply matrices?

::: info Chinese wordplay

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

There are <strong>5 chickens and 3 rabbits</strong>. How can you use matrix $A$ from Section 1 to find both totals?

| Matrix row | 5 chickens | 3 rabbits | Multiply each pair, then add |
| --- | ---: | ---: | --- |
| <strong>Heads</strong> | 1 each | 1 each | $1(5)+1(3)=8$ |
| <strong>Legs</strong> | 2 each | 4 each | $2(5)+4(3)=22$ |

Write 5 and 3 as a <strong>column vector (欄向量)</strong>, in the order chickens, then rabbits. Use each row of the matrix once. Multiply matching entries and add the products, as in the dot product (點積) from M1. Write the results in row order, from top to bottom.

$$
\begin{bmatrix}1&1\\2&4\end{bmatrix}
\begin{bmatrix}5\\3\end{bmatrix}
=
\begin{bmatrix}1(5)+1(3)\\2(5)+4(3)\end{bmatrix}
=
\begin{bmatrix}8\\22\end{bmatrix}
$$

::: danger Check the sizes

To pair entries, <strong>each row on the left must be as long as each column on the right</strong>. The number of columns on the left must equal the number of rows on the right.

Check the two inner numbers. The result takes its row count from the left matrix and its column count from the right matrix.

$$
(2\times\underbrace{2}_{\text{left columns}})
(\underbrace{2}_{\text{right rows}}\times1)
\longrightarrow 2\times1
$$

:::

### From multiplying one column to multiplying two

Think of the two columns on the right as two column vectors. Multiply the left matrix by column 1 to get column 1 of the result. Repeat with column 2.

$$
A=\begin{bmatrix}2&0\\0&1\end{bmatrix},
\qquad
B=\begin{bmatrix}1&1\\0&1\end{bmatrix}
$$

For the <strong>top-right entry</strong>, use row 1 of $A$ and column 2 of $B$. Multiply each pair and add to get $2(1)+0(1)=2$. Use the position of each remaining entry to choose its row and column.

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

::: tip Calculate in GeoGebra

1. Open [GeoGebra Calculator Suite](https://www.geogebra.org/calculator) and select **CAS**. Save your previous work and open a fresh worksheet if $A$ or $B$ is already defined.
2. Use the two matrices in the example above. Enter one line at a time and press **Enter** after each line.

```text
A := {{2, 0}, {0, 1}}
B := {{1, 1}, {0, 1}}
A * B
B * A
```

Each inner pair of braces is one row. For `A`, the rows are `{2, 0}` and `{0, 1}`. Both matrices have 2 rows and 2 columns. The `*` key multiplies the matrices in the order you enter them.

Read the two results in order.

$$
AB=\begin{bmatrix}2&2\\0&1\end{bmatrix},
\qquad
BA=\begin{bmatrix}2&1\\0&1\end{bmatrix}.
$$

For the top-right entry of $AB$, use row 1 of $A$ and column 2 of $B$. This gives $2(1)+0(1)=2$. In $BA$, row 1 of $B$ and column 2 of $A$ give $1(0)+1(1)=1$.

[GeoGebra matrix documentation](https://geogebra.github.io/docs/manual/en/Matrices/)

:::

::: tip Think about it 🤔

If you can calculate $AB$, can you also calculate $BA$? If both products exist, are they equal?

<strong>Example 1. Check the sizes.</strong> Use the chickens and rabbits example. Matrix $A$ is $2\times2$ and the column vector $B$ is $2\times1$. For $AB$, the inner numbers are 2 and 2, so the product exists. For $BA$, they are 1 and 2, so the product is undefined.

<strong>Example 2. Both products exist.</strong> Use the two $2\times2$ matrices above. Find the top-right entry of $BA$ using row 1 of $B$ and column 2 of $A$.

$$
AB=\begin{bmatrix}2&2\\0&1\end{bmatrix},
\qquad
BA=\begin{bmatrix}2&1\\0&1\end{bmatrix}
$$

The top-right entry of $BA$ is $1(0)+1(1)=1$. In $AB$ it is 2, so $AB\ne BA$.

:::

## Exercises

### A. GeoGebra calculations (8 questions)

Use CAS in [GeoGebra Calculator Suite](https://www.geogebra.org/calculator) for every calculation. Enter the given matrices and record the result and its size. For example, enter $\begin{bmatrix}1&2\\3&4\end{bmatrix}$ as <code v-pre>{{1, 2}, {3, 4}}</code>.

| Question | Given matrices | Calculate in GeoGebra |
| --- | --- | --- |
| 1 | $A=\begin{bmatrix}3&-2\\0&5\end{bmatrix}$, $B=\begin{bmatrix}1&4\\-3&2\end{bmatrix}$ | `A + B` |
| 2 | $A=\begin{bmatrix}2&-1&4\\0&3&-2\end{bmatrix}$, $B=\begin{bmatrix}-1&2&0\\5&1&-4\end{bmatrix}$ | `A - B` |
| 3 | $A=\begin{bmatrix}-2&0&3\\1&-4&2\end{bmatrix}$ | `-3 * A` |
| 4 | $A=\begin{bmatrix}1&2&-1\\3&0&4\end{bmatrix}$, $v=\begin{bmatrix}2\\-1\\3\end{bmatrix}$ | `A * v` |
| 5 | $A=\begin{bmatrix}1&-2\\3&0\end{bmatrix}$, $B=\begin{bmatrix}2&1\\-1&4\end{bmatrix}$ | `A * B` |
| 6 | $A=\begin{bmatrix}1&2&0\\-1&3&2\end{bmatrix}$, $B=\begin{bmatrix}2&1\\0&-1\\4&2\end{bmatrix}$ | `A * B` |
| 7 | $A=\begin{bmatrix}1&2&3\end{bmatrix}$, $B=\begin{bmatrix}4\\5\\6\end{bmatrix}$ | `A * B` |
| 8 | Use $A$ and $B$ from Question 7 | `B * A` |

### B. Multiple-choice questions (5 questions)

Choose one answer for each question.

1. Matrix $A$ has 3 rows and 2 columns. What is its size?  
   A. $2\times3$   B. $3\times2$   C. $3\times3$   D. $2\times2$
2. $A$ is $2\times3$. What size must $B$ be for $A+B$ to exist?  
   A. $3\times2$   B. $2\times2$   C. $2\times3$   D. $3\times3$
3. Which row and column do you use to find the entry in row 2, column 1 of $AB$?  
   A. Row 2 of $A$, column 1 of $B$  
   B. Row 1 of $A$, column 2 of $B$  
   C. Row 2 of $B$, column 1 of $A$  
   D. Row 1 of $B$, column 2 of $A$
4. $A$ is $2\times3$ and $B$ is $3\times4$. Which statement is true?  
   A. Both $AB$ and $BA$ exist  
   B. The product $AB$ exists and has size $3\times3$  
   C. The product $BA$ exists and has size $2\times4$  
   D. The product $AB$ exists and has size $2\times4$
5. $A$ and $B$ are both $2\times2$. What can you tell from their sizes alone?  
   A. $AB$ and $BA$ are always equal  
   B. Both $AB$ and $BA$ exist and have size $2\times2$  
   C. $AB$ and $BA$ are always different  
   D. Only $AB$ exists

::: details Answers

<strong>A. GeoGebra calculations</strong>

1. $\begin{bmatrix}4&2\\-3&7\end{bmatrix}$, $2\times2$.
2. $\begin{bmatrix}3&-3&4\\-5&2&2\end{bmatrix}$, $2\times3$.
3. $\begin{bmatrix}6&0&-9\\-3&12&-6\end{bmatrix}$, $2\times3$.
4. $\begin{bmatrix}-3\\18\end{bmatrix}$, $2\times1$.
5. $\begin{bmatrix}4&-7\\6&3\end{bmatrix}$, $2\times2$.
6. $\begin{bmatrix}2&-1\\6&0\end{bmatrix}$, $2\times2$.
7. $\begin{bmatrix}32\end{bmatrix}$, $1\times1$.
8. $\begin{bmatrix}4&8&12\\5&10&15\\6&12&18\end{bmatrix}$, $3\times3$.

<strong>B. Multiple-choice questions</strong>

1. <strong>B</strong>. Count the rows first, then the columns.
2. <strong>C</strong>. The matrices must have the same size for addition.
3. <strong>A</strong>. Choose the row from the left matrix and the column from the right matrix.
4. <strong>D</strong>. For $AB$, the inner numbers are both 3. The outer numbers give the size of the product. For $BA$, the inner numbers are 4 and 2.
5. <strong>B</strong>. The sizes tell you whether the products exist and what their sizes are. Compare the entries to see whether the products are equal.

:::
