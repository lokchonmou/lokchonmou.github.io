---
title: Appendix 2 | From camera pixels to arena coordinates
---

<script setup>
import CameraSketch from '../../.vitepress/theme/CameraSketch.vue'
import CameraRectification from '../../.vitepress/theme/CameraRectification.vue'
</script>

# Appendix 2 | From camera pixels to arena coordinates

A camera sees a red mark at $(350,200)$ pixels. Where is it on the robot arena? This optional appendix starts with shear from M4 and ends with a planar homography. We use a fixed camera and a flat $1200\times600$ mm arena.

## 1. Can a shear straighten the image?

Start with a rectangle. A horizontal shear shifts the top edge sideways while the bottom edge stays in place. Opposite sides remain parallel.

<CameraSketch lang="en" kind="shear" />

The sheared corners are $A(0,0)$, $B(4,0)$, $C(5,2)$ and $D(1,2)$. To undo the shear, subtract half of $y$ from $x$.

$$
\begin{bmatrix}x'\\y'\end{bmatrix}
=\begin{bmatrix}1&-\frac12\\0&1\end{bmatrix}
\begin{bmatrix}x\\y\end{bmatrix}.
$$

For $C(5,2)$, $x'=5-\frac12(2)=4$ and $y'=2$. For $D(1,2)$, $x'=1-\frac12(2)=0$. The rectangle is back.

What if the camera makes two parallel edges appear to meet in the distance? A shear keeps parallel lines parallel. A perspective image needs a projective transformation to straighten the arena.

::: info Where does the $-\frac12$ come from?

Read coordinates as $(x,y)$ here. The diagram's $D$ is $(1,2)$, so the top edge is 2 units high and has moved 1 unit to the right. The bottom edge has not moved.

For every 1 unit of height, the rightward shift is

$$
\frac{\text{horizontal shift}}{\text{height}}=\frac{1}{2}=0.5.
$$

To undo it, move left by $0.5y$ while keeping $y$ unchanged.

$$
x'=x-0.5y,\qquad y'=y.
$$

Where do the two columns come from? Apply these rules to the unit vectors $\mathbf i$ and $\mathbf j$.

$$
\mathbf i=\begin{bmatrix}1\\0\end{bmatrix},\qquad
\mathbf j=\begin{bmatrix}0\\1\end{bmatrix}.
$$

$$
\mathbf i\longmapsto\begin{bmatrix}1\\0\end{bmatrix},\qquad
\mathbf j\longmapsto\begin{bmatrix}-0.5\\1\end{bmatrix}.
$$

Put their outputs in column 1 and column 2:

$$
\begin{bmatrix}1&-0.5\\0&1\end{bmatrix}.
$$

The columns show where the original unit vectors go. The length of the second output vector is $\sqrt{(-0.5)^2+1^2}=\sqrt{1.25}$, which is not 1. A shear can change lengths and angles. Normalising this column would change the transformation.

You can also check with $D$. Dividing $(1,2)$ by 2 gives $(0.5,1)$, a point on the same line as $D$ and the origin. The inverse shear sends it to $(0,1)$, so the original $D$ goes to $(0,2)$. The second column comes from transforming $\mathbf j$.

:::

::: details General form | Shear and inverse shear

Let $k$ be the horizontal shift per unit of height. A horizontal shear sends $(x,y)$ to $(x+ky,y)$.

$$
S_x(k)=\begin{bmatrix}1&k\\0&1\end{bmatrix},
\qquad
\begin{bmatrix}x_s\\y_s\end{bmatrix}
=S_x(k)\begin{bmatrix}x\\y\end{bmatrix}.
$$

To undo it, subtract the same shift. The height stays unchanged.

$$
S_x(k)^{-1}=S_x(-k)=\begin{bmatrix}1&-k\\0&1\end{bmatrix},
\qquad x=x_s-ky_s,\quad y=y_s.
$$

For this example, $k=\frac12$. A vertical shear instead shifts $y$ by an amount proportional to $x$.

$$
S_y(k)=\begin{bmatrix}1&0\\k&1\end{bmatrix},
\qquad
S_y(k)^{-1}=\begin{bmatrix}1&0\\-k&1\end{bmatrix}.
$$

:::

## 2. Match four camera points to the arena

The camera looks down at an angle.

<CameraSketch lang="en" kind="camera" />

::: tip Which coordinates are X and Y?

Lowercase $(u,v)$ are camera pixels (px), increasing right and down. Uppercase $(X,Y)$ are real arena coordinates in millimetres (mm), increasing right and up from the arena's bottom-left corner.

:::

The four marks lie on the floor. Measure their image positions and record their known arena positions.

| Mark | Image $(u,v)$ (px) | Arena $(X,Y)$ (mm) |
| --- | --- | --- |
| A, top-left | $(100,100)$ | $(0,600)$ |
| B, top-right | $(500,100)$ | $(1200,600)$ |
| C, bottom-right | $(400,300)$ | $(1200,0)$ |
| D, bottom-left | $(200,300)$ | $(0,0)$ |

Drag the red point below. Follow the same point from the trapezoid to the rectangular top view. The grid lines show how the arena is straightened.

<CameraRectification lang="en" />

## 3. Build the homography

A <strong>planar homography (平面單應矩陣)</strong> maps points between two planes. To map camera pixels to the arena, first find a $3\times3$ matrix $H$ using known point pairs.

Add a $1$ to the image coordinates and multiply by $H$. The result is a column of homogeneous coordinates $(a,b,w)$.

$$
\begin{bmatrix}a\\b\\w\end{bmatrix}
=H\begin{bmatrix}u\\v\\1\end{bmatrix}.
$$

To read the arena coordinates, divide the **whole output column** by $w$, provided $w\ne0$. The last entry becomes 1.

$$
\frac1w\begin{bmatrix}a\\b\\w\end{bmatrix}
=\begin{bmatrix}a/w\\b/w\\1\end{bmatrix}
=\begin{bmatrix}X\\Y\\1\end{bmatrix}.
$$

### How do we find H?

**Step 1 — Write the unknown matrix.** The nine entries are $h_{ij}$, where $i$ is the row and $j$ is the column. Multiplying all entries by the same nonzero number leaves $a/w$ and $b/w$ unchanged. In this example we can set $h_{33}=1$, leaving eight unknowns.

$$
H=\begin{bmatrix}
h_{11}&h_{12}&h_{13}\\
h_{21}&h_{22}&h_{23}\\
h_{31}&h_{32}&1
\end{bmatrix}.
$$

**Step 2 — Multiply each row by the image column.** Multiply matching entries and add. The first row gives $a$, the second gives $b$, and the third gives $w$.

$$
\begin{aligned}
a&=h_{11}u+h_{12}v+h_{13}\times1,\\
b&=h_{21}u+h_{22}v+h_{23}\times1,\\
w&=h_{31}u+h_{32}v+1\times1.
\end{aligned}
$$

**Step 3 — Use the known arena coordinates.** We know $X=a/w$ and $Y=b/w$. Multiply both sides by $w$ (where $w\ne0$).

$$
X=\frac{a}{w}\ \Longrightarrow\ Xw=a,\qquad
Y=\frac{b}{w}\ \Longrightarrow\ Yw=b.
$$

The three expressions from Step 2 now give two equations for each known point. Replace $a,b,w$ with their expressions.

$$
h_{11}u+h_{12}v+h_{13}=X(h_{31}u+h_{32}v+1),
$$

$$
h_{21}u+h_{22}v+h_{23}=Y(h_{31}u+h_{32}v+1).
$$

**Step 4 — Move the unknown terms to the left.** Expand the brackets and subtract the terms containing $h_{31}$ and $h_{32}$ from both sides.

$$
h_{11}u+h_{12}v+h_{13}-Xh_{31}u-Xh_{32}v=X,
$$

$$
h_{21}u+h_{22}v+h_{23}-Yh_{31}u-Yh_{32}v=Y.
$$

**Step 5 — Use all four marks.** Start with A. Substitute $u=100$, $v=100$, $X=0$ and $Y=600$ into the two equations.

$$
\begin{aligned}
100h_{11}+100h_{12}+h_{13}&=0,\\
100h_{21}+100h_{22}+h_{23}-600(100h_{31}+100h_{32})&=600.
\end{aligned}
$$

Repeat for B, C and D. Four marks give eight equations for the eight unknowns. The teacher detail shows the full calculation.

Solving the eight equations gives the matrix below. We have multiplied the solution by $500$ to remove fractions.

$$
H=\begin{bmatrix}
1200&-600&-60000\\
0&-1200&360000\\
0&-1&500
\end{bmatrix}.
$$

With this $H$, multiply the image column and write out each row.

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

The 500 is in the third row. It contributes $500\times1$ to $w$. Divide the entire result by that $w$ to obtain $(X,Y,1)$.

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

::: details Teacher detail | Solve the eight equations

**1. Substitute the four point pairs.** Use the two equations from the main text. For each mark, put its $u,v,X,Y$ values into the equations. Keep the products visible first.

**A**　A uses $u=100, v=100, X=0, Y=600$. The terms multiplied by $X=0$ vanish.

$$
\begin{aligned}
E_1:\quad 100h_{11}+100h_{12}+h_{13}&=0,\\
E_2:\quad 100h_{21}+100h_{22}+h_{23}-600(100h_{31}+100h_{32})&=600.
\end{aligned}
$$

**B**　B uses $u=500, v=100, X=1200, Y=600$.

$$
\begin{aligned}
E_3:\quad 500h_{11}+100h_{12}+h_{13}-1200(500h_{31}+100h_{32})&=1200,\\
E_4:\quad 500h_{21}+100h_{22}+h_{23}-600(500h_{31}+100h_{32})&=600.
\end{aligned}
$$

**C**　C uses $u=400, v=300, X=1200, Y=0$. The terms multiplied by $Y=0$ vanish.

$$
\begin{aligned}
E_5:\quad 400h_{11}+300h_{12}+h_{13}-1200(400h_{31}+300h_{32})&=1200,\\
E_6:\quad 400h_{21}+300h_{22}+h_{23}&=0.
\end{aligned}
$$

**D**　D uses $u=200, v=300, X=0, Y=0$. Both sets of perspective terms vanish.

$$
\begin{aligned}
E_7:\quad 200h_{11}+300h_{12}+h_{13}&=0,\\
E_8:\quad 200h_{21}+300h_{22}+h_{23}&=0.
\end{aligned}
$$

**Expand the brackets.** Multiply the number outside each bracket by both terms. For example, in $E_2$,

$$
-600(100h_{31}+100h_{32})
=-60000h_{31}-60000h_{32}.
$$

Do the same for $E_3$, $E_4$ and $E_5$. The eight equations now read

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

**2. Turn equations into rows.** Put the unknowns in the order $h_{11},h_{12},h_{13},h_{21},h_{22},h_{23},h_{31},h_{32}$. Each equation becomes one row of coefficients in this order. The number on the right goes into the right-hand column vector.

The eight equations above become the eight rows below, in order from $E_1$ to $E_8$.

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
=
\begin{bmatrix}0\\600\\1200\\600\\1200\\0\\0\\0\end{bmatrix}.
$$

**3. Solve with the inverse matrix.** Call the $8\times8$ coefficient matrix above $M$, the column of unknowns $\mathbf h$, and the right-hand column $\mathbf b$.

$$
\mathbf h=\begin{bmatrix}
h_{11}\\h_{12}\\h_{13}\\h_{21}\\h_{22}\\h_{23}\\h_{31}\\h_{32}
\end{bmatrix},
\qquad
\mathbf b=\begin{bmatrix}0\\600\\1200\\600\\1200\\0\\0\\0\end{bmatrix}.
$$

The system is $M\mathbf h=\mathbf b$. For these four point pairs, $M$ is invertible. Multiply both sides on the left by $M^{-1}$.

$$
M^{-1}M\mathbf h=M^{-1}\mathbf b.
$$

Since $M^{-1}M=I$, we get

$$
\mathbf h=M^{-1}\mathbf b
=\begin{bmatrix}2.4\\-1.2\\-120\\0\\-2.4\\720\\0\\-0.002\end{bmatrix}.
$$

Put the eight values back into $H$ in order, with $h_{33}=1$. Multiplying the whole matrix by $500$ gives the integer form shown in the main text.

### Where do the shortcut formulas come from?

The symmetric trapezoid in this example lets us simplify the formulas from $H$ as shown below, while a general camera view uses at least four corresponding point pairs to find $H$.

$$
X=1200\frac{u-(50+v/2)}{500-v},\qquad
Y=\frac{1200(300-v)}{500-v}.
$$

:::

### Read the arena coordinates

Now use the calibrated $H$ on mark A. Its image point is $(100,100)$ pixels.

$$
\begin{bmatrix}a\\b\\w\end{bmatrix}
=\begin{bmatrix}1200&-600&-60000\\0&-1200&360000\\0&-1&500\end{bmatrix}
\begin{bmatrix}100\\100\\1\end{bmatrix}
=\begin{bmatrix}0\\240000\\400\end{bmatrix}.
$$

Divide all three entries by $w=400$.

$$
\frac1{400}\begin{bmatrix}0\\240000\\400\end{bmatrix}
=\begin{bmatrix}0\\600\\1\end{bmatrix}.
$$

The arena point is $(0,600)$ mm. In this particular matrix, the third row gives $w=0u-v+500=500-v$.

### Check the four marks

During calibration, the image and arena coordinates are both known. To check $H$, multiply each image column by $H$, then divide the whole result by $w$. Compare the recovered $(X,Y)$ with the known arena coordinates in the first column.

| Known point pair | Before multiplication | Homogeneous result | Divide by $w$ |
| --- | --- | --- | --- |
| A　$(u,v)=(100,100)$<br>$(X,Y)=(0,600)$ | $H\begin{bmatrix}100\\100\\1\end{bmatrix}$ | $\begin{bmatrix}0\\240000\\400\end{bmatrix}$ | $\begin{bmatrix}0\\600\\1\end{bmatrix}$ |
| B　$(u,v)=(500,100)$<br>$(X,Y)=(1200,600)$ | $H\begin{bmatrix}500\\100\\1\end{bmatrix}$ | $\begin{bmatrix}480000\\240000\\400\end{bmatrix}$ | $\begin{bmatrix}1200\\600\\1\end{bmatrix}$ |
| C　$(u,v)=(400,300)$<br>$(X,Y)=(1200,0)$ | $H\begin{bmatrix}400\\300\\1\end{bmatrix}$ | $\begin{bmatrix}240000\\0\\200\end{bmatrix}$ | $\begin{bmatrix}1200\\0\\1\end{bmatrix}$ |
| D　$(u,v)=(200,300)$<br>$(X,Y)=(0,0)$ | $H\begin{bmatrix}200\\300\\1\end{bmatrix}$ | $\begin{bmatrix}0\\0\\200\end{bmatrix}$ | $\begin{bmatrix}0\\0\\1\end{bmatrix}$ |

Each output column is divided by its own last entry. In the shear example, that entry stays $1$.

## 4. Find the red mark

The detected point is $P(350,200)$ pixels. Multiply first.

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

Now divide by $w$.

$$
(X,Y)=\left(\frac{240000}{300},\frac{120000}{300}\right)
=(800,400)\ \mathrm{mm}.
$$

::: tip Calculate in GeoGebra

Open [GeoGebra Calculator Suite](https://www.geogebra.org/calculator) and select CAS (the algebraic calculation view). Enter each line in a new row.

```text
H := {{1200,-600,-60000},{0,-1200,360000},{0,-1,500}}
p := H * {{350},{200},{1}}
{p(1,1)/p(3,1), p(2,1)/p(3,1)}
```

The last line gives `{800,400}`. Change the two pixel values in the second line and check again. GeoGebra matrix indices start at 1. See the [GeoGebra matrix guide](https://geogebra.github.io/docs/manual/en/Matrices/).

:::

A homography applies to points on the calibrated plane. A ball has height, so its image centre is generally different from the image of its floor-contact point. Use a flat mark for this example. Correct significant lens distortion first and recalibrate if the camera moves. Check a fifth known floor point that was not used to fit $H$, and measure the error in mm.

## 5. Try it

1. Map $(300,200)$ pixels to arena coordinates. Multiply by $H$, then divide by $w$.
2. Repeat for $(250,250)$ pixels. Which point is closer to the bottom edge of the arena?
3. Why can a shear straighten a parallelogram but not a perspective trapezoid?
4. A camera is moved after calibration. What should you do before using the coordinates for a robot target?

::: details Answers

1. $(a,b,w)=(180000,120000,300)$, so $(X,Y)=(600,400)$ mm.
2. $(a,b,w)=(90000,60000,250)$, so $(X,Y)=(360,240)$ mm. This point is closer to the bottom edge, where $Y=0$.
3. A shear preserves parallel lines. In a perspective trapezoid, the corresponding edges may no longer be parallel.
4. Measure the four marks again, recompute $H$ and check an independent floor point.

:::

[Appendix 1 | From Rotation Matrices to Quaternions and Game Graphics](./quaternions-and-game-graphics.md)
