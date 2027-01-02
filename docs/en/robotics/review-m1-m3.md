---
title: "Level 1 | Vectors, simultaneous equations and matrices"
---

# Level 1 | Vectors, simultaneous equations and matrices

## Worked examples

**M1. Read a displacement.** From $(1,2,0)$ to $(4,6,0)$, subtract the starting coordinates from the ending coordinates. The displacement is $\begin{bmatrix}3\\4\\0\end{bmatrix}$, its length is $5$, and its component along $+x$ is $3$.

**M2. Keep the variable order.** Let $x$ be the number of adult tickets and $y$ the number of student tickets. Eight tickets cost $52$ in total, with prices $8$ and $5$.

$$
x+y=8,\quad 8x+5y=52,\qquad
\begin{bmatrix}1&1\\8&5\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}
=\begin{bmatrix}8\\52\end{bmatrix}.
$$

Use GeoGebra to calculate the inverse of the coefficient matrix times the right-hand column. The answer is $x=4,\ y=4$. Check the number of tickets and the total cost.

**M3. Read a product.** A $2\times3$ matrix times a $3\times1$ column gives a $2\times1$ column. Each output entry comes from one row times the input column.

## M1 | Vectors
[Original practice](./vectors.md#_6-practice)

### Multiple choice

1. Move both endpoints of an arrow three units left. What changes?
   - A. Only the displacement
   - B. Only the endpoint positions
   - C. Both the positions and displacement
   - D. Neither

2. A vector has length 13. What is obtained by dividing it by 13?
   - A. A length-13 vector
   - B. A unit vector in the opposite direction
   - C. A unit vector in the same direction
   - D. The scalar 1

3. Which expression gives the displacement from $P$ to $Q$?
   - A. $\overrightarrow{OP}-\overrightarrow{OQ}$
   - B. $\overrightarrow{OP}+\overrightarrow{OQ}$
   - C. $\overrightarrow{OQ}-\overrightarrow{OP}$
   - D. The zero vector

4. A cart moves left. A rope pulls it up and to the right. What is the sign of the work done by the rope?
   - A. Positive
   - B. Negative
   - C. Zero
   - D. There is no way to tell

5. If $\mathbf a\times\mathbf b$ points along $-y$, what happens when the vectors are swapped?
   - A. It points along $+y$ with the same length
   - B. It points along $-y$ with the same length
   - C. It points along $+y$ with double the length
   - D. It becomes zero

6. Two non-zero vectors are perpendicular. What can you say about their dot and cross products?
   - A. Both are zero
   - B. Both are non-zero
   - C. Only the cross product is zero
   - D. Only the dot product is zero

### GeoGebra calculations

1. From $A(-1,2)$ to $B(5,10)$, find the displacement and its length.
2. For $\mathbf a=\begin{bmatrix}3\\-2\end{bmatrix}$ and $\mathbf b=\begin{bmatrix}-1\\5\end{bmatrix}$, find their sum and $\mathbf a-\mathbf b$. Which tip does the difference point from?
3. A force $\begin{bmatrix}4\\9\end{bmatrix}$ N acts through a displacement $\begin{bmatrix}0\\3\end{bmatrix}$ m. Find the work and identify the contributing component.
4. Find $\mathbf a\times\mathbf b$ for $\mathbf a=\begin{bmatrix}1\\0\\2\end{bmatrix}$ and $\mathbf b=\begin{bmatrix}0\\3\\0\end{bmatrix}$. Swap the order and compare directions and lengths.

::: details Answers

Multiple choice: B, C, C, B, A, D.

1. $\begin{bmatrix}6\\8\end{bmatrix}$, $10$.
2. $\begin{bmatrix}2\\3\end{bmatrix}$, $\begin{bmatrix}4\\-7\end{bmatrix}$.
3. $27\,\mathrm J$, $y$.
4. $\begin{bmatrix}-6\\0\\3\end{bmatrix}$, $\begin{bmatrix}6\\0\\-3\end{bmatrix}$, $3\sqrt5$.

The difference in Q2 goes from the tip of B’s vector to the tip of A’s vector. In Q4 the two directions are opposite.

:::

## M2 | Simultaneous equations
[Original exercises](./simultaneous-equations.md#exercises)

Define the unknowns in order, write the equations and matrix equation, solve in GeoGebra and check one condition.

1. A garage had 14 cycles. Two were lent out. The remaining bicycles and tricycles have 30 wheels. How many of each remain?
2. Of 66 students, each signs up for one of Woodwork, Electronics and Design. Woodwork has 3 more than Electronics. Design has 6 more than Electronics. Find each count.


3. A concert earns 840 dollars. Adult tickets cost 40 dollars and student tickets 20 dollars. There are six more student tickets than adult tickets. Find both counts.

::: details Answers

1. Six bicycles and six tricycles.
2. Woodwork 22, Electronics 19, Design 25.
3. Twelve adult and eighteen student tickets.

:::

## M3 | Matrix calculations in GeoGebra
[Original exercises](./matrices.md#exercises)

### GeoGebra calculations

Record each result and its size.

| # | Given matrices | Calculate |
| --- | --- | --- |
| 1 | $A=\begin{bmatrix}2&-1\\3&0\end{bmatrix}$, $B=\begin{bmatrix}-1&3\\2&4\end{bmatrix}$ | <code>A + B</code> |
| 2 | $A=\begin{bmatrix}1&4&0\\-2&3&5\end{bmatrix}$, $B=\begin{bmatrix}2&-1&3\\1&0&2\end{bmatrix}$ | <code>A - B</code> |
| 3 | $A=\begin{bmatrix}2&-1\\-3&4\end{bmatrix}$ | <code>2 * A</code> |
| 4 | $A=\begin{bmatrix}1&-2&3\\2&1&-1\end{bmatrix}$, $v=\begin{bmatrix}2\\-1\\1\end{bmatrix}$ | <code>A * v</code> |
| 5 | $A=\begin{bmatrix}2&1\\-1&3\end{bmatrix}$, $B=\begin{bmatrix}0&2\\4&-1\end{bmatrix}$ | <code>A * B</code> |
| 6 | $A=\begin{bmatrix}2&-1&1\\0&3&-2\end{bmatrix}$, $B=\begin{bmatrix}1&0\\2&1\\-1&4\end{bmatrix}$ | <code>A * B</code> |
| 7 | $A=\begin{bmatrix}2&-1&3\end{bmatrix}$, $B=\begin{bmatrix}1\\4\\-2\end{bmatrix}$ | <code>A * B</code> |
| 8 | $A=\begin{bmatrix}2&-1&3\end{bmatrix}$, $B=\begin{bmatrix}1\\4\\-2\end{bmatrix}$ | <code>B * A</code> |

### Multiple choice

1. A matrix has four rows and two columns. What is its size?
   - A. $2\times4$
   - B. $4\times2$
   - C. $4\times4$
   - D. $2\times2$

2. $A$ is $3\times2$. What size must $B$ be for $A+B$ to exist?
   - A. $2\times3$
   - B. $3\times3$
   - C. $3\times2$
   - D. $2\times2$

3. Which row and column give entry $(1,2)$ of $AB$?
   - A. Row 1 of A and column 2 of B
   - B. Row 2 of A and column 1 of B
   - C. Row 1 of B and column 2 of A
   - D. Row 2 of B and column 1 of A

4. $A$ is $3\times2$ and $B$ is $2\times4$. Which is true?
   - A. $BA$ exists
   - B. $AB$ exists and is $3\times4$
   - C. $AB$ is $2\times2$
   - D. Both products exist

5. $A$ and $B$ are both $3\times3$. What follows from the sizes?
   - A. $AB=BA$
   - B. $AB$ and $BA$ are both undefined
   - C. Both products exist and are $3\times3$
   - D. Only $AB$ exists

::: details Answers

Multiple choice: B, C, A, B, C.

1. $\begin{bmatrix}1&2\\5&4\end{bmatrix}$, $2\times2$.
2. $\begin{bmatrix}-1&5&-3\\-3&3&3\end{bmatrix}$, $2\times3$.
3. $\begin{bmatrix}4&-2\\-6&8\end{bmatrix}$, $2\times2$.
4. $\begin{bmatrix}7\\2\end{bmatrix}$, $2\times1$.
5. $\begin{bmatrix}4&3\\12&-5\end{bmatrix}$, $2\times2$.
6. $\begin{bmatrix}-1&3\\8&-5\end{bmatrix}$, $2\times2$.
7. $\begin{bmatrix}-8\end{bmatrix}$, $1\times1$.
8. $\begin{bmatrix}2&-1&3\\8&-4&12\\-4&2&-6\end{bmatrix}$, $3\times3$.

:::

## Mixed practice

A parking area has 9 bicycles and tricycles with 22 wheels. Use GeoGebra to solve for the numbers of each. Then multiply the coefficient matrix by your solution column. Explain what each entry of the result counts.

::: details Answer

Put bicycles first. The counts are 5 bicycles and 4 tricycles.

$$
\begin{bmatrix}1&1\\2&3\end{bmatrix}
\begin{bmatrix}5\\4\end{bmatrix}
=\begin{bmatrix}9\\22\end{bmatrix}.
$$

The first entry is the number of vehicles. The second is the number of wheels.

:::
