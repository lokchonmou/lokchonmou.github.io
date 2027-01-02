---
title: Matrices and coordinate transformations
---

<script setup>
import RotationPlot from "../../zh/robotics/RotationPlot.vue"
</script>

# Matrices and coordinate transformations (矩陣與座標轉換)

**Why do we learn matrices in robotics?**

Imagine sitting in an excavator. A large rock is 2 metres to your right and 1 metre in front of you. The spot you want to dig is directly to your right, so you swivel the upper part of the excavator $90^\circ$ to the right without moving the tracks.

The rock stays where it is. Use your new right and forward directions as the coordinate axes. **What are the rock's coordinates relative to you after the turn?**

## 1. Find the rock’s new coordinates

Put the origin at your seat. Let positive $x$ point to your right and positive $y$ point forwards. Each grid square represents 1 metre. Before you turn, the vector to the rock ends at $P(2,1)$. When you swivel $90^\circ$ to the right, your old right becomes your new forward and your old forward becomes your new left. In which quadrant will the rock appear in the new coordinates?


<RotationPlot locale="en" />

| Components before the excavator turns | Components in your new axes after a $90^\circ$ right turn |
| --- | --- |
| 2 metres right | 2 metres forwards |
| 1 metre forwards | 1 metre left |
| The endpoint is $P(2,1)$ | The endpoint is $P'(-1,2)$ |

The rock is now 1 metre to your left and 2 metres ahead. Its new coordinates are $(-1,2)$. The plot uses a single grid so you can compare the two coordinate pairs. A right turn of the excavator gives the same numbers as a $90^\circ$ anticlockwise rotation of the old coordinate vector on that grid. 

Read the <strong><u>rotation matrix (旋轉矩陣)</u></strong> row by row. The input is the rock’s coordinates in the old axes. The output is its coordinates in the new axes.

- Row 1, $[0,-1]$, gives the new $x$: $0x_{\rm old}-y_{\rm old}=-1$.
- Row 2, $[1,0]$, gives the new $y$: $x_{\rm old}+0y_{\rm old}=2$.

$$
R=\begin{bmatrix}0&-1\\1&0\end{bmatrix},
\qquad
R\begin{bmatrix}2\\1\end{bmatrix}
=
\begin{bmatrix}0(2)-1(1)\\1(2)+0(1)\end{bmatrix}
=
\begin{bmatrix}-1\\2\end{bmatrix}
$$

### How do you read a matrix?

Start with the <strong><u>identity matrix (單位矩陣)</u></strong> $I$. Read each column from top to bottom: $x$ first, then $y$. Its two columns are the <strong><u>standard basis vectors (標準基底向量)</u></strong> in the plane.

$$
I=\begin{bmatrix}1&0\\0&1\end{bmatrix},
\qquad
\underbrace{\begin{bmatrix}1\\0\end{bmatrix}}_{\text{col 1 }(\mathbf i)}
\qquad
\underbrace{\begin{bmatrix}0\\1\end{bmatrix}}_{\text{col 2 }(\mathbf j)}
$$

- <strong>Column 1, $\mathbf i$</strong>, has $x=1$ and $y=0$. It points along positive $x$, to your original right.
- <strong>Column 2, $\mathbf j$</strong>, has $x=0$ and $y=1$. It points along positive $y$, in your original forward direction.

In three dimensions, the unit vectors along the axes are often written $\mathbf i,\mathbf j,\mathbf k$ or $\hat{x},\hat{y},\hat{z}$. In the plane we use $\mathbf i$ and $\mathbf j$.

Now read the rotation matrix $R$ in the same way.

$$
R=\begin{bmatrix}0&-1\\1&0\end{bmatrix},
\qquad
\underbrace{\begin{bmatrix}0\\1\end{bmatrix}}_{\text{col 1 }(R\mathbf i)}
\qquad
\underbrace{\begin{bmatrix}-1\\0\end{bmatrix}}_{\text{col 2 }(R\mathbf j)}
$$

- <strong>Column 1</strong> has $x=0$ and $y=1$. On the plot, $\mathbf i$ goes from positive $x$ to positive $y$.
- <strong>Column 2</strong> has $x=-1$ and $y=0$. On the plot, $\mathbf j$ goes from positive $y$ to negative $x$.

<RotationPlot mode="basis" locale="en" />

On a fixed grid, both directions have turned $90^\circ$ anticlockwise. In the excavator example, turning the cabin right makes the old right direction your new forward direction and the old forward direction your new left.

::: tip Think about it 🤔

Given $\begin{bmatrix}0&1\\-1&0\end{bmatrix}$, read its two columns to say where the original positive $x$ and positive $y$ directions go. What are the direction and angle of the rotation on the plot?

:::

### Rotation matrix

After a turn of $\theta$, the horizontal and vertical components of $\mathbf i$ are $\cos\theta$ and $\sin\theta$. The vector $\mathbf j$ is still $90^\circ$ anticlockwise from $\mathbf i$, so the second column is $-\sin\theta$ and $\cos\theta$.

<RotationPlot mode="derivation" locale="en" />

The diagram uses $0^\circ<\theta<90^\circ$. The blue vector $R\mathbf i$ has length 1. Read the horizontal adjacent side $\cos\theta$ and the vertical opposite side $\sin\theta$ from its right triangle. The green vector $R\mathbf j$ makes an angle $\theta$ with positive $y$. Its vertical adjacent side is $\cos\theta$. Its horizontal opposite side has length $\sin\theta$ and points left, so its $x$ component is $-\sin\theta$.

::: info 2D rotation matrix (平面旋轉矩陣)

$$
R(\theta)=
\begin{bmatrix}
\cos\theta & -\sin\theta\\
\sin\theta & \cos\theta
\end{bmatrix}
$$

On the fixed grid, $\theta>0$ means anticlockwise and $\theta<0$ means clockwise. Set $\theta=90^\circ$ to get the matrix from the worked example.

:::

Change how far the excavator swivels and see where the rock appears in the new axes. Positive angles turn the excavator to the right and the plotted coordinate vector anticlockwise.

<RotationPlot mode="lab" locale="en" />

::: details Good to know | Identity, scaling and shear

Move the slider and watch the whole grid. Horizontal scaling changes the spacing between vertical lines. Horizontal shear shifts each row sideways by an amount that depends on its height. The grids overlap at a scale factor of 1 or a shear factor of 0.

<RotationPlot mode="grid" locale="en" />

| Transformation | Column 1: where the rightward basis vector goes | Column 2: where the upward basis vector goes | New endpoint for the vector to $P(2,1)$ |
| --- | --- | --- | --- |
| Identity matrix (單位矩陣) | $(1,0)$ | $(0,1)$ | $(2,1)$ |
| Horizontal scaling (水平縮放) | $(2,0)$ | $(0,1)$ | $(4,1)$ |
| Shear (剪切) | $(1,0)$ | $(1,1)$ | $(3,1)$ |

Use the two transformed basis vectors in each row to write its matrix. In GeoGebra, multiply that matrix by the original column vector to check the endpoint.

:::

::: tip Calculate in GeoGebra

Open [GeoGebra Calculator Suite](https://www.geogebra.org/calculator) and select **CAS** (運算區). Enter each line in a new row and press **Enter**.

1. Define the rotation matrix from the blue formula. `:=` keeps the angle symbolic. Each inner pair of braces is one row.

```text
R(θ) := {{cos(θ), -sin(θ)}, {sin(θ), cos(θ)}}
```

2. Enter an angle directly in the function. Include `°` for degrees. For $90^\circ$, enter

```text
R(90°)
```

You get $\begin{bmatrix}0&-1\\1&0\end{bmatrix}$. You can reuse `R` with another angle, such as `R(20°)`. A number without `°` is treated as radians, so `R(pi/2)` also gives the 90° matrix.

3. To check the rock’s new coordinates, multiply the matrix at 90° by the original column vector.

```text
R(90°) * {{2}, {1}}
```

The result is $\begin{bmatrix}-1\\2\end{bmatrix}$. Try the following for a clockwise rotation on the fixed grid.

```text
R(-90°) * {{2}, {1}}
```

:::

## Exercises

In every question, keep the $x$ and $y$ axes fixed. All rotations are about the origin. Choose one answer per question.

Read the columns to see where the two basis vectors go. Decide the direction of rotation, then identify the angle. Use positive angles for anticlockwise turns and negative angles for clockwise turns. You can check your choice in GeoGebra after you decide.

### A. Identify the rotation from the matrix (5 questions)

Without using a calculator, read each column to see where the unit vectors go. Recall that $\mathbf i$ points along positive $x$ and $\mathbf j$ along positive $y$.

For example, read the rotation matrix $R$ from the excavator example in the same way.

$$
R=\begin{bmatrix}0&-1\\1&0\end{bmatrix},\qquad
\underbrace{\begin{bmatrix}0\\1\end{bmatrix}}_{\text{col 1 }(R\mathbf i)}
\qquad
\underbrace{\begin{bmatrix}-1\\0\end{bmatrix}}_{\text{col 2 }(R\mathbf j)}
$$

- **Column 1** has $x=0$ and $y=1$. On the fixed grid, $\mathbf i$ goes from positive $x$ to positive $y$.
- **Column 2** has $x=-1$ and $y=0$. On the fixed grid, $\mathbf j$ goes from positive $y$ to negative $x$.

Both directions turn $90^\circ$ anticlockwise. Read the columns in the same way for the questions below.

1. $\begin{bmatrix}0&-1\\1&0\end{bmatrix}$
   - A. 90° clockwise
   - B. 90° anticlockwise
   - C. 180° rotation
   - D. No change

2. $\begin{bmatrix}-1&0\\0&-1\end{bmatrix}$
   - A. 90° anticlockwise
   - B. 90° clockwise
   - C. No change
   - D. 180° rotation

3. $\begin{bmatrix}\frac{\sqrt3}{2}&\frac12\\-\frac12&\frac{\sqrt3}{2}\end{bmatrix}$
   - A. 30° clockwise
   - B. 30° anticlockwise
   - C. 60° clockwise
   - D. 60° anticlockwise

4. $\begin{bmatrix}\frac{\sqrt2}{2}&-\frac{\sqrt2}{2}\\\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\end{bmatrix}$
   - A. 30° anticlockwise
   - B. 45° clockwise
   - C. 45° anticlockwise
   - D. 180° rotation

5. $\begin{bmatrix}\frac12&\frac{\sqrt3}{2}\\-\frac{\sqrt3}{2}&\frac12\end{bmatrix}$
   - A. 60° anticlockwise
   - B. 30° clockwise
   - C. 30° anticlockwise
   - D. 60° clockwise

### B. Calculate the rotation matrix in GeoGebra (5 questions)

Open **CAS** in GeoGebra Calculator Suite. If you already defined `R(θ)` in the tutorial above, use it again. Otherwise, enter this definition once.

```text
R(θ) := {{cos(θ), -sin(θ)}, {sin(θ), cos(θ)}}
```

For each question, enter the signed angle directly in `R`. Use a positive angle for anticlockwise rotation and a negative angle for clockwise rotation. For example, to enter 20°,

```text
R(20°)
```

Replace `20°` with the angle for each question. Write down the resulting matrix.

1. 90° clockwise
2. 30° anticlockwise
3. 45° clockwise
4. 60° anticlockwise
5. 180° rotation

::: details Optional | Scaling and shear

1. What does $\begin{bmatrix}2&0\\0&1\end{bmatrix}$ do?
   - A. Doubles horizontal distances
   - B. Doubles vertical distances
   - C. Applies a horizontal shear
   - D. Rotates 90° anticlockwise

2. Keep $y$ unchanged and replace $x$ with $x-y$. Which matrix does this?
   - A. $\begin{bmatrix}1&0\\-1&1\end{bmatrix}$
   - B. $\begin{bmatrix}1&1\\0&1\end{bmatrix}$
   - C. $\begin{bmatrix}1&-1\\0&1\end{bmatrix}$
   - D. $\begin{bmatrix}2&0\\0&1\end{bmatrix}$

:::

::: details Answers

**A.** 1. B　2. D　3. A　4. C　5. D

**B.**

1. $\begin{bmatrix}0&1\\-1&0\end{bmatrix}$
2. $\begin{bmatrix}\frac{\sqrt3}{2}&-\frac12\\\frac12&\frac{\sqrt3}{2}\end{bmatrix}$
3. $\begin{bmatrix}\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\\-\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\end{bmatrix}$
4. $\begin{bmatrix}\frac12&-\frac{\sqrt3}{2}\\\frac{\sqrt3}{2}&\frac12\end{bmatrix}$
5. $\begin{bmatrix}-1&0\\0&-1\end{bmatrix}$

**Optional.** 1. A. Double $x$ and keep $y$ unchanged. 2. C. Row 1 gives $x-y$ and row 2 keeps $y$ unchanged.

:::
