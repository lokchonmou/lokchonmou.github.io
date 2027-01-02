---
title: 3D rotations and orientation
---

<script setup>
import { withBase } from "vitepress"
</script>

# 3D rotations and orientation (三維旋轉與姿態)

## 1. How does a robot turn in 3D?

Stand behind the robot and face the same way. In the body frame used here, positive **$x$ points forwards, $y$ points left, and $z$ points up**. [ROS REP-103](https://github.com/ros-infrastructure/rep/blob/master/rep-0103.rst#axis-orientation)

<div style="width: 60%; margin-inline: auto;">

![Two coloured right-hand gestures side by side. Left: index finger +x, middle finger +y, and thumb +z. Right: an extended thumb points along the positive axis and the four curled fingers show positive theta.](./assets/m5/right-hand-rules.png)

</div>

**Left — read the axes.** On your right hand, use the index finger for $+x$, middle finger for $+y$, and thumb for $+z$.

**Right — read the angle.** Point your right thumb along the chosen positive rotation axis. The curl of your fingers gives the positive direction. Viewed from the positive end towards the origin, a positive turn looks anticlockwise.

Illustration generated using [Acdx’s three-finger diagram](https://commons.wikimedia.org/wiki/File:Right_hand_rule_cross_product.svg) ([CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)) and [Wizard191’s public-domain grip diagram](https://commons.wikimedia.org/wiki/File:Right-hand_grip_rule.svg) as references. The adapted illustration is shared under CC BY-SA 3.0.

## 2. Read the robot’s orientation from its three axes

Keep the reference axes fixed. Start with the robot’s axes aligned with them. Its orientation is the <strong>identity matrix (單位矩陣)</strong> $I$.

$$
I=
\begin{bmatrix}
1&0&0\\
0&1&0\\
0&0&1
\end{bmatrix},
\qquad
\underbrace{\begin{bmatrix}1\\0\\0\end{bmatrix}}_{\text{col 1: }\mathbf i}
\quad
\underbrace{\begin{bmatrix}0\\1\\0\end{bmatrix}}_{\text{col 2: }\mathbf j}
\quad
\underbrace{\begin{bmatrix}0\\0\\1\end{bmatrix}}_{\text{col 3: }\mathbf k}
$$

Read each column from top to bottom in $x,y,z$ order. The first column is the robot’s forward arrow, the second is its left arrow, and the third is its up arrow. In $I$, they point along reference $+x,+y,+z$.

<strong>Example 1. Predict the orientation.</strong> Turn the robot $+90^\circ$ about its own $z$ axis. Read the new columns in the same order.

$$
R_z(90^\circ)=
\begin{bmatrix}
0&-1&0\\
1&0&0\\
0&0&1
\end{bmatrix},
\qquad
\underbrace{\begin{bmatrix}0\\1\\0\end{bmatrix}}_{\text{col 1: }R\mathbf i}
\quad
\underbrace{\begin{bmatrix}-1\\0\\0\end{bmatrix}}_{\text{col 2: }R\mathbf j}
\quad
\underbrace{\begin{bmatrix}0\\0\\1\end{bmatrix}}_{\text{col 3: }R\mathbf k}
$$

Forward now points along reference $+y$, left points along $-x$, and up still points along $+z$. **The columns tell you where the robot’s own axes point, measured in the fixed reference axes.**

### Predict and write the rotation matrix

The diagrams use the same oblique view. Dashed arrows show the fixed reference axes. Solid arrows show the robot’s axes after the turn.

Keep the reference axes fixed. For each turn, start with the identity matrix $I$. Predict the result, then write the complete $3\times3$ rotation matrix.

1. Rotate $+90^\circ$ about the $x$ axis. Write $R_x(90^\circ)$.

   ![Robot body axes after a positive 90-degree turn about x. Dashed arrows are the reference axes.](./assets/m5/predict-rotation-x.svg)

2. Rotate $+90^\circ$ about the $y$ axis. Write $R_y(90^\circ)$.

   ![Robot body axes after a positive 90-degree turn about y. Dashed arrows are the reference axes.](./assets/m5/predict-rotation-y.svg)

3. Rotate $+90^\circ$ about the $z$ axis. Write $R_z(90^\circ)$.

   ![Robot body axes after a positive 90-degree turn about z. Dashed arrows are the reference axes.](./assets/m5/predict-rotation-z.svg)

::: details Check the rotation matrices

$$
R_x(90^\circ)=\begin{bmatrix}1&0&0\\0&0&-1\\0&1&0\end{bmatrix},
\qquad
R_y(90^\circ)=\begin{bmatrix}0&0&1\\0&1&0\\-1&0&0\end{bmatrix}
$$

$$
R_z(90^\circ)=\begin{bmatrix}0&-1&0\\1&0&0\\0&0&1\end{bmatrix}
$$

:::

Viewed from above, this is the same turn in the $xy$ plane as in the [previous chapter](./rotation-matrices.md#rotation-matrix). The vertical axis stays fixed.

**Example 2. Read the turn from the orientation.** The three arrows point along reference $+z,+y,-x$, in that order. The left arrow still points along $+y$, so the turn was about $y$. A positive quarter-turn would send $+x$ to $-z$. Here $+x$ went to $+z$, so it was a $-90^\circ$ turn.

![Worked example. The robot’s forward arrow points along reference positive z, its left arrow along positive y, and its up arrow along negative x.](./assets/m5/worked-pose.svg)

Write the forward, left and up directions as columns. They are $+z$, $+y$ and $-x$, respectively.

$$
R_y(-90^\circ)=
\begin{bmatrix}
0&0&-1\\
0&1&0\\
1&0&0
\end{bmatrix}
$$

::: tip Try it 🤔

1. Starting from $I$, rotate $180^\circ$ about the fixed $x$ axis. Write the complete $3\times3$ rotation matrix.
2. The robot’s forward, left and up axes point along reference $-y,+x,+z$, respectively. Write the complete $3\times3$ rotation matrix.

:::

::: details Quick check

$$
\text{(1)}\quad \begin{bmatrix}1&0&0\\0&-1&0\\0&0&-1\end{bmatrix}
\qquad
\text{(2)}\quad \begin{bmatrix}0&1&0\\-1&0&0\\0&0&1\end{bmatrix}
$$

:::

::: info Reference | The three rotation matrices

$$
R_x(\theta)=\begin{bmatrix}1&0&0\\0&\cos\theta&-\sin\theta\\0&\sin\theta&\cos\theta\end{bmatrix}
$$

$$
R_y(\theta)=\begin{bmatrix}\cos\theta&0&\sin\theta\\0&1&0\\-\sin\theta&0&\cos\theta\end{bmatrix}
$$

$$
R_z(\theta)=\begin{bmatrix}\cos\theta&-\sin\theta&0\\\sin\theta&\cos\theta&0\\0&0&1\end{bmatrix}
$$

Assessment focuses on reading and predicting axis directions at $+90^\circ$, $180^\circ$ and $-90^\circ$.

:::

## 3. Euler angles and yaw, pitch, roll

We can describe an orientation using three successive axis rotations. There are **12 sequences** when consecutive axes must differ. Six repeat the first axis, such as ZYZ. Six use all three axes, such as ZYX. We use **ZYX yaw, pitch, roll**, an all-distinct sequence also called a Tait–Bryan sequence. [Corke, 3D orientation](https://petercorke.com/rvc3p/i-fundamentals/2-representing-position-orientation/)

| Angle | Axis |
| --- | --- |
| Yaw $\psi$ (偏航) | $z$ |
| Pitch $\theta$ (俯仰) | $y$ |
| Roll $\phi$ (滾轉) | $x$ |

<div style="width: 60%; margin-inline: auto;">

![Aircraft with a red forward x axis labelled Roll, a green leftward y axis labelled Pitch, and a blue upward z axis labelled Yaw.](./assets/m5/aircraft-yaw-pitch-roll.png)

</div>

The aircraft uses the body axes from this chapter. <strong>Roll</strong> about the red $x$ axis tips the wings. <strong>Pitch</strong> about the green $y$ axis raises or lowers the nose. <strong>Yaw</strong> about the blue $z$ axis turns the nose left or right.

::: tip ZYX convention used here

$$
R=R_z(\psi)R_y(\theta)R_x(\phi)
$$

Use the aircraft’s <strong>current body axes</strong> at every step. First yaw about its $z$ axis, then pitch about its new $y$ axis, and finally roll about its new $x$ axis.

:::

::: info Watch the multiplication order

For successive turns about the <strong>moving body axes</strong>, write the factors in the order you perform the turns. With ZYX, yaw gives $R_z$, adding pitch gives $R_zR_y$, and adding roll gives $R_zR_yR_x$. Each new body-axis rotation goes on the right. The columns of the product show the final body axes in the reference frame.

When the completed product acts on a column vector, calculate <strong>rightmost first</strong>: $(R_zR_yR_x)\mathbf v=R_z(R_y(R_x\mathbf v))$. The body-axis turns used to build that product still happen in ZYX order: yaw, then pitch, then roll.

<strong>Example.</strong> Use yaw $+90^\circ$, pitch $-90^\circ$, and roll $-90^\circ$. Write the product $R=R_z(90^\circ)R_y(-90^\circ)R_x(-90^\circ)$ first. Then calculate $R\mathbf v$, rightmost first.

$$
\begin{aligned}
\mathbf v&=\begin{bmatrix}2\\1\\3\end{bmatrix}\\[4pt]
\mathbf v_1=R_x(-90^\circ)\mathbf v
&=\begin{bmatrix}2\\3\\-1\end{bmatrix}\\[4pt]
\mathbf v_2=R_y(-90^\circ)\mathbf v_1
&=\begin{bmatrix}1\\3\\2\end{bmatrix}\\[4pt]
R_z(90^\circ)\mathbf v_2
&=\begin{bmatrix}-3\\1\\2\end{bmatrix}.
\end{aligned}
$$

Keep the factors in the intended order. Swapping them can change the result, as the next example shows.

:::

::: info Combine and undo rotations

<strong>You can also calculate $R$ first, then multiply by $\mathbf v$.</strong> Combine the three turns into one matrix and apply it to the column vector in a single multiplication.

$$
R=R_z(90^\circ)R_y(-90^\circ)R_x(-90^\circ)
=\begin{bmatrix}0&0&-1\\0&1&0\\1&0&0\end{bmatrix}
$$

$$
R\mathbf v
=\begin{bmatrix}0&0&-1\\0&1&0\\1&0&0\end{bmatrix}
\begin{bmatrix}2\\1\\3\end{bmatrix}
=\begin{bmatrix}-3\\1\\2\end{bmatrix}.
$$

Both methods give the same result.

Use the inverse of the same rotation matrix to recover the original vector. Here $\mathbf w=R\mathbf v=\begin{bmatrix}-3\\1\\2\end{bmatrix}$. For a rotation matrix, $R^{-1}=R^{T}$, so transpose the matrix and multiply.

$$
R^{-1}=
\begin{bmatrix}
0&0&1\\
0&1&0\\
-1&0&0
\end{bmatrix},
\qquad
\mathbf v=R^{-1}\mathbf w
=\begin{bmatrix}
0&0&1\\
0&1&0\\
-1&0&0
\end{bmatrix}
\begin{bmatrix}-3\\1\\2\end{bmatrix}
=\begin{bmatrix}2\\1\\3\end{bmatrix}.
$$

<strong>Even after 100 successive turns, the robot can represent its final orientation with one $3\times3$ matrix. Update the matrix at each turn to keep the current orientation without storing the 100-step sequence. To undo the transformation on a vector, use the <strong>inverse matrix (反矩陣)</strong>: if $\mathbf w=R\mathbf v$, then $\mathbf v=R^{-1}\mathbf w$.</strong>

:::

## 4. Multiply the matrices in GeoGebra

::: tip Calculate in GeoGebra

Open [GeoGebra Calculator Suite](https://www.geogebra.org/calculator) and select **CAS**. Enter each definition on a separate row and press **Enter**. The names match the blue reference box.

```text
R_x(θ) := {{1, 0, 0}, {0, cos(θ), -sin(θ)}, {0, sin(θ), cos(θ)}}
R_y(θ) := {{cos(θ), 0, sin(θ)}, {0, 1, 0}, {-sin(θ), 0, cos(θ)}}
R_z(θ) := {{cos(θ), -sin(θ), 0}, {sin(θ), cos(θ), 0}, {0, 0, 1}}
```

Enter the angle directly in the function for the chosen axis. For example, for 20° about x enter

```text
R_x(20°)
```

The ZYX product is $R=R_z(ψ)R_y(θ)R_x(φ)$. Enter yaw $ψ$, pitch $θ$ and roll $φ$ directly in their respective functions. Include the degree symbol `°` after every angle.

For yaw $90^\circ$, pitch $0^\circ$ and roll $90^\circ$, enter

```text
R_z(90°) * R_y(0°) * R_x(90°)
```

The result is

$$
R=\begin{bmatrix}0&0&1\\1&0&0\\0&1&0\end{bmatrix}.
$$

Read the three columns. Forward is $+y$, left is $+z$, and up is $+x$.

<strong>Check whether order matters.</strong> Compare these two products. Both turns are $90^\circ$.

```text
R_x(90°) * R_z(90°)
R_z(90°) * R_x(90°)
```

Compare the second columns to see where the left arrow points in each result.

:::

::: tip Try it 🤔

Set yaw to $-90^\circ$, pitch to $0^\circ$, and roll to $180^\circ$. Predict the final up direction, then use the third column to check.

:::

::: details Quick check

$$
R=R_z(-90^\circ)R_y(0^\circ)R_x(180^\circ)
=\begin{bmatrix}
0&-1&0\\
-1&0&0\\
0&0&-1
\end{bmatrix}
$$

Up is $-z$. The final body axes point along $-y,-x,-z$.

:::

::: details Singularities and Gimbal Lock

At pitch $+90^\circ$ in the ZYX convention, roll and yaw no longer give independent changes in orientation. Compare yaw and roll both $0^\circ$ with yaw and roll both $30^\circ$ at the same pitch. The two products give the same orientation. The matrix still describes that orientation, while the three angles no longer describe it uniquely.

Set pitch to $+90^\circ$, then switch between A and B. Watch the blue yaw axis and the red roll axis, and compare the matrices.

<iframe :src="withBase('/interactive/gimbal-lock/index.html?lang=en')" title="Interactive gimbal rings with yaw, pitch and roll controls" loading="lazy" style="display: block; width: 100%; height: 630px; border: 0;"></iframe>

<strong>What happens in practice?</strong> At pitch $+90^\circ$, adding $10^\circ$ to both yaw and roll makes the two turns cancel. The body orientation stays the same. A physical three-ring gimbal loses one independently controllable rotation direction at that position because two motors act about the same line. In software, the orientation matrix can still be read, but it does not give a unique yaw and roll pair.

<strong>What can happen in a game?</strong> The developers of <em>Rift Frigate</em> reported gimbal lock when pitching their free-flight camera. Watch the prototype footage and consider what would happen if two camera controls started turning about the same line. [Developer retrospective and prototype footage](https://liminalgfx.com/projects/rift-frigate.html)

![A plane turns inside three gimbal rings until two rings align in the same plane, leaving one fewer independent rotation direction.](./assets/m5/gimbal-lock-plane.gif)

**Demonstration animation.** Watch the two rings line up in the same plane. The animation uses its own axis names and colours. [Drummyfish, CC0](https://commons.wikimedia.org/wiki/File:Gimbal_Lock_Plane.gif)

:::

::: details Rotation axis and angle

Any overall 3D rotation about the origin can be represented by one turn about a suitable axis through the origin, with angle $\omega$. For example, $R_z(90^\circ)R_x(90^\circ)$ sends $+x$ to $+y$, $+y$ to $+z$, and $+z$ to $+x$. This is equivalent to a positive $120^\circ$ turn about the direction $\begin{bmatrix}1\\1\\1\end{bmatrix}$. Here $\omega$ is an angle.

The animation pauses briefly at $120^\circ$ each cycle. Use <strong>Show 120°</strong> to hold that orientation and compare the body axes with the dashed reference axes.

<iframe :src="withBase('/interactive/axis-angle/index.html?lang=en')" title="Continuous 3D rotation about one fixed axis" loading="lazy" style="display: block; width: 100%; height: 550px; border: 0;"></iframe>

:::

## Exercises

### A. Calculate the matrix from the angle

Use **CAS** and the definitions above. Enter the angle directly in the rotation function for the stated axis. Include the degree symbol `°` each time.

1. Rotate $+90^\circ$ about $x$.
2. Rotate $180^\circ$ about $y$.
3. Rotate $270^\circ$ about $z$.
4. Rotate $30^\circ$ about $x$.
5. Rotate $45^\circ$ about $y$.
6. Rotate $60^\circ$ about $z$.
7. Rotate $120^\circ$ about $x$.
8. Rotate $135^\circ$ about $y$.
9. Rotate $150^\circ$ about $z$.

### B. Read the angle from the matrix

Without using GeoGebra, identify the axis and angle. Use $90^\circ$, $180^\circ$ or $270^\circ$ for a positive turn about the named axis.

1. $R=\begin{bmatrix}0&0&1\\0&1&0\\-1&0&0\end{bmatrix}$
2. $R=\begin{bmatrix}-1&0&0\\0&-1&0\\0&0&1\end{bmatrix}$
3. $R=\begin{bmatrix}1&0&0\\0&0&1\\0&-1&0\end{bmatrix}$

### C. Combine rotations in GeoGebra

Use **CAS** and include the degree symbol on every angle. Calculate the ZYX product and read the requested directions from its columns.

1. Yaw $90^\circ$, pitch $90^\circ$, roll $0^\circ$. Give the forward and up directions.
2. Yaw $180^\circ$, pitch $0^\circ$, roll $270^\circ$. Give all three axis directions.

::: details Answers

**A.**

1. $\begin{bmatrix}1&0&0\\0&0&-1\\0&1&0\end{bmatrix}$
2. $\begin{bmatrix}-1&0&0\\0&1&0\\0&0&-1\end{bmatrix}$
3. $\begin{bmatrix}0&1&0\\-1&0&0\\0&0&1\end{bmatrix}$
4. $\begin{bmatrix}1&0&0\\0&\frac{\sqrt3}{2}&-\frac12\\0&\frac12&\frac{\sqrt3}{2}\end{bmatrix}$
5. $\begin{bmatrix}\frac{\sqrt2}{2}&0&\frac{\sqrt2}{2}\\0&1&0\\-\frac{\sqrt2}{2}&0&\frac{\sqrt2}{2}\end{bmatrix}$
6. $\begin{bmatrix}\frac12&-\frac{\sqrt3}{2}&0\\\frac{\sqrt3}{2}&\frac12&0\\0&0&1\end{bmatrix}$
7. $\begin{bmatrix}1&0&0\\0&-\frac12&-\frac{\sqrt3}{2}\\0&\frac{\sqrt3}{2}&-\frac12\end{bmatrix}$
8. $\begin{bmatrix}-\frac{\sqrt2}{2}&0&\frac{\sqrt2}{2}\\0&1&0\\-\frac{\sqrt2}{2}&0&-\frac{\sqrt2}{2}\end{bmatrix}$
9. $\begin{bmatrix}-\frac{\sqrt3}{2}&-\frac12&0\\\frac12&-\frac{\sqrt3}{2}&0\\0&0&1\end{bmatrix}$

**B.** 1. About $y$, $90^\circ$. 2. About $z$, $180^\circ$. 3. About $x$, $270^\circ$.

**C.**

1. $R=\begin{bmatrix}0&-1&0\\0&0&1\\-1&0&0\end{bmatrix}$. Forward is $-z$ and up is $+y$.
2. $R=\begin{bmatrix}-1&0&0\\0&0&-1\\0&-1&0\end{bmatrix}$. The axes point along $-x,-z,-y$.

:::
