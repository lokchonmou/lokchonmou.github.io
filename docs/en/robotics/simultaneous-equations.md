---
title: Simultaneous equations
---

<script setup>
import { withBase } from 'vitepress'
import "../../zh/robotics/equation-tables.css"
</script>

# Simultaneous equations and matrices

## 1. Write an equation for each condition

A cage contains chickens and rabbits. There are **8 heads and 22 legs**. Would 5 chickens and 3 rabbits fit both conditions? Let the unknowns be $x$ chickens and $y$ rabbits, in that order.

<div class="equation-table">

| Condition | Each chicken ($x$) | Each rabbit ($y$) | Total |
| --- | ---: | ---: | ---: |
| Heads | 1 | 1 | 8 |
| Legs | 2 | 4 | 22 |

</div>

Each row gives one equation. The solution must satisfy both <strong><u>simultaneous equations</u></strong>.

$$
\begin{aligned}
x+y &= 8\\
2x+4y &= 22
\end{aligned}
$$

## 2. Turn each equation into a matrix row

Which column represents the rabbits? Which row represents the number of legs?

$$
\underbrace{\begin{bmatrix}1&1\\2&4\end{bmatrix}}_{A}
\underbrace{\begin{bmatrix}x\\y\end{bmatrix}}_{\mathbf{x}}
=
\underbrace{\begin{bmatrix}8\\22\end{bmatrix}}_{\mathbf{b}}
$$

Each row of the <strong><u>coefficient matrix</u></strong> $A$ comes from one equation. Keep the columns in the order “chickens, rabbits.” The unknowns and the totals each form a <strong><u>column vector</u></strong>. Enter $0$ in the column of any unknown that is missing from an equation.

## 3. Solve in GeoGebra and check

Open [GeoGebra Calculator Suite](https://www.geogebra.org/calculator). Use **CAS** for this example. We will enter the coefficient matrix and the column of totals, then multiply by the inverse of the coefficient matrix.

::: tip Calculate in GeoGebra

1. Select **CAS** and click the input row. Enter the first line and press **Enter**. Repeat for the next two lines.

```text
A := {{1, 1}, {2, 4}}
b := {{8}, {22}}
A^(-1) * b
```

2. In `A`, the first row is `{1, 1}` for $x+y=8$. The second is `{2, 4}` for $2x+4y=22$. Each inner pair of braces is one row. `b` has two rows and one column.
3. Read the result from top to bottom. It gives $x=5$ and $y=3$.
4. To check the same calculation, enter `Invert(A) * b`. Both forms give the same result when $A$ has an inverse. Keep the order $A^{-1}b$.

:::

<div style="display: flex; justify-content: center; align-items: flex-start; gap: 4%;">
  <figure style="width: 45%; margin: 0;">
    <svg viewBox="250 275 325 500" role="img" aria-label="GeoGebra CAS with red outlines around A, b and the solution column" style="display: block; width: 100%; height: auto;">
      <image :href="withBase('/robotics/geogebra-m2/inverse.jpg')" width="1566" height="1346" />
      <g fill="none" stroke="#e21b2d" stroke-width="5">
        <ellipse cx="400" cy="360" rx="130" ry="53" />
        <ellipse cx="380" cy="510" rx="105" ry="61" />
        <ellipse cx="395" cy="706" rx="58" ry="52" />
      </g>
    </svg>
    <figcaption style="font-size: 0.85rem;">Red outlines, from top to bottom, show <strong>A</strong>, <strong>b</strong> and the solution column.</figcaption>
  </figure>
  <figure style="width: 45%; margin: 0;">
    <svg viewBox="145 900 690 446" role="img" aria-label="GeoGebra symbols keyboard with the Matrix template key circled in red" style="display: block; width: 100%; height: auto;">
      <image :href="withBase('/robotics/geogebra-m2/keyboard.jpg')" width="1566" height="1346" />
      <circle cx="503" cy="1204" r="39" fill="none" stroke="#e21b2d" stroke-width="6" />
    </svg>
    <figcaption style="font-size: 0.85rem;">Open <strong>#&amp;¬</strong> on the keyboard. The red circle marks the <strong>Matrix</strong> template key.</figcaption>
  </figure>
</div>

::: tip Enter a matrix with the keyboard

Select the **Matrix** key shown above to insert a matrix template. Fill the entries row by row. For this example, $A$ has two rows and two columns. For $b$, use one column with two entries. You can also type the braces as shown in the code above.

:::

Check both original conditions with 5 chickens and 3 rabbits. We get $5+3=8$ and $2(5)+4(3)=22$.

[GeoGebra matrix documentation](https://geogebra.github.io/docs/manual/en/Matrices/) · [Invert command](https://geogebra.github.io/docs/manual/en/commands/Invert/)

## 4. Two ticket types

Adult tickets cost 50 dollars and student tickets cost 30 dollars. Ten tickets brought in 420 dollars. How many of each type were sold?

Let $a$ be the number of adult tickets and $s$ the number of student tickets. The first row counts tickets. The second gives the revenue.

<div class="equation-table">

| Condition | Each adult ticket ($a$) | Each student ticket ($s$) | Total |
| --- | ---: | ---: | ---: |
| Tickets sold | 1 | 1 | 10 |
| Revenue (dollars) | 50 | 30 | 420 |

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

GeoGebra gives 6 adult tickets and 4 student tickets. Check the revenue: $50(6)+30(4)=420$.

## 5. Three subjects

Each of 90 students signs up for one subject. Construction has 10 more students than Hospitality, and Design has 5 more than Hospitality. How many sign up for each subject?

Let $x,y,z$ be the counts for Construction, Design and Hospitality in that order. Write the total first, then subtract the Hospitality count from each of the other counts. The row comparing Construction with Hospitality has a $0$ in the $y$ column.

<div class="equation-table">

| Condition | Construction $x$ | Design $y$ | Hospitality $z$ | Count or difference |
| --- | ---: | ---: | ---: | ---: |
| Total across all subjects | 1 | 1 | 1 | 90 |
| Construction minus Hospitality | 1 | 0 | −1 | 10 |
| Design minus Hospitality | 0 | 1 | −1 | 5 |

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

GeoGebra gives 35, 30 and 25 students. Check the Design count: $30-25=5$ more than Hospitality.

## Exercises

Define your unknowns and their order. For each problem, write the equations and the matrix equation, solve in GeoGebra, and check at least one original condition.

1. **Bicycles and tricycles.** A garage had 15 cycles, and 3 were lent out. The remaining cycles are bicycles or tricycles and have 31 wheels altogether. How many of each are left?
2. **Two ticket types.** Adult tickets cost 50 dollars and student tickets cost 30 dollars. A show brought in 960 dollars, and eight more student tickets than adult tickets were sold. How many of each were sold?
3. **Three workshops.** Each of 84 students signs up for one workshop: Woodwork, Electronics or Design. Woodwork has 6 more students than Electronics, and Electronics has 3 fewer than Design. How many students sign up for each workshop?

::: details Answers

1. In the order bicycles, tricycles. Since $15-3=12$ cycles remain, $x+y=12$ and $2x+3y=31$. There are 5 bicycles and 7 tricycles. Check the wheels: $2(5)+3(7)=31$.
2. In the order adult, student. $50a+30s=960$ and $s-a=8$. There are 9 adult tickets and 17 student tickets. Check the revenue: $50(9)+30(17)=960$.
3. In the order Woodwork, Electronics, Design. $x+y+z=84$, $x-y=6$ and $z-y=3$. The counts are 31, 25 and 28. Check the differences: $31-25=6$ and $28-25=3$.

:::
