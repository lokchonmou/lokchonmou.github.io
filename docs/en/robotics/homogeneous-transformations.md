---
title: Homogeneous transformations and frame composition
---

<script setup>
import { withBase } from 'vitepress'
</script>

# Homogeneous transformations and frame composition

## 1. One object, two sets of coordinates

Three small <strong>collaborative robots (協作機械人)</strong> on wheels share a workcell. The camera on one vehicle sees a block resting on the work surface. The block is one metre along the camera’s positive $x$ axis. The camera origin is at $(2,1)$ in the robot base frame, and its positive $x$ axis points along the base’s positive $y$. Where is the block in base coordinates?

On the grid below, follow the camera’s positive $x$ arrow one metre from $(2,1)$ to the block at $(2,2)$. The base frame is $A$ and the camera frame is $B$. The block stays put as we change which frame we read from.

Each vehicle’s local $+x$ points forwards. B faces $90^\circ$ anticlockwise from A, while the vehicle carrying G faces the same way as A.

The scene starts from above so you can read the base and camera axes on the grid. Switch to **Perspective** to look around.

<iframe :src="withBase('/interactive/m6-workcell/index.html?lang=en&amp;frames=ab')" title="Top view of the base, camera and block" style="display:block;width:100%;height:525px;border:0"></iframe>

<iframe :src="withBase('/interactive/m6-frame-diagram/index.html?lang=en&amp;frames=ab&amp;diagram=only')" title="Frame diagram: base A and camera B" style="display:block;width:100%;height:315px;border:0"></iframe>

## 2. Put rotation and translation into one matrix

Look back at the grid. From the camera origin, the block is one metre along the camera's $+x$ axis and zero metres along its $y$ axis. That's where the column $\begin{bmatrix}1\\0\end{bmatrix}$ comes from. Those two numbers tell us how much of each <strong>camera axis</strong> to follow.

To express that offset in the base frame, replace the camera axes with their directions on the base grid. Camera $+x$ points along base $+y$, so the first column of $R$ is $\begin{bmatrix}0\\1\end{bmatrix}$. Camera $+y$ points along base $-x$, so the second column is $\begin{bmatrix}-1\\0\end{bmatrix}$.

Multiplying by $\begin{bmatrix}1\\0\end{bmatrix}$ takes one copy of the first column and zero copies of the second. This gives the offset $\begin{bmatrix}0\\1\end{bmatrix}$ in the base axes. To get the block's position in the base frame, add that offset to the camera origin $(2,1)$.

$$
\underbrace{\begin{bmatrix}0&-1\\1&0\end{bmatrix}\begin{bmatrix}1\\0\end{bmatrix}}_{\text{rotate the offset}}
+\underbrace{\begin{bmatrix}2\\1\end{bmatrix}}_{\text{add the camera origin}}
=\begin{bmatrix}0\\1\end{bmatrix}+\begin{bmatrix}2\\1\end{bmatrix}
=\begin{bmatrix}2\\2\end{bmatrix}.
$$

### Turn the sum into one matrix multiplication

Start with the same calculation above. Write $2$ and $1$ as $2(1)$ and $1(1)$, so all three terms in each row have a multiplier. Read those multipliers down the input column: $1,0,1$.

$$
\begin{aligned}
\begin{bmatrix}0&-1\\1&0\end{bmatrix}
\begin{bmatrix}1\\0\end{bmatrix}
+\begin{bmatrix}2\\1\end{bmatrix}
&=\begin{bmatrix}
0(1)+(-1)(0)+2(1)\\
1(1)+0(0)+1(1)
\end{bmatrix}\\[6pt]
&=\begin{bmatrix}0&-1&2\\1&0&1\end{bmatrix}
\begin{bmatrix}1\\0\\1\end{bmatrix}
=\begin{bmatrix}2\\2\end{bmatrix}.
\end{aligned}
$$

The $2\times3$ matrix now calculates both coordinates in one multiplication. Add the row $[0\quad0\quad1]$ to copy the extra $1$ into the output: $0(1)+0(0)+1(1)=1$. That gives the $3\times3$ <strong>homogeneous transformation matrix (齊次變換矩陣)</strong>.

$$
\begin{bmatrix}0&-1&2\\1&0&1\\0&0&1\end{bmatrix}
\begin{bmatrix}1\\0\\1\end{bmatrix}
=\begin{bmatrix}2\\2\\1\end{bmatrix}.
$$

You can also build the same matrix by multiplying a pure translation matrix by a pure rotation matrix. The rightmost factor rotates first.

$$
T_{\mathrm{translate}}T_{\mathrm{rotate}}
=\begin{bmatrix}1&0&2\\0&1&1\\0&0&1\end{bmatrix}
\begin{bmatrix}0&-1&0\\1&0&0\\0&0&1\end{bmatrix}
=\begin{bmatrix}0&-1&2\\1&0&1\\0&0&1\end{bmatrix}.
$$

### How to read the finished matrix

- **Top-left $2\times2$ block $R$**. Its columns show where the camera's $x$ and $y$ axes point in the base frame.
- **Top two entries of the last column $\mathbf t$**. This $2\times1$ column gives the camera origin in base coordinates.
- **Bottom row $[0\quad0\quad1]$**. It copies the input's last entry to the output.

$$
{}^AT_B=\begin{bmatrix}r_{11}&r_{12}&t_x\\r_{21}&r_{22}&t_y\\0&0&1\end{bmatrix}.
$$

The general 2D form is

$$
T(\theta,t_x,t_y)=
\begin{bmatrix}
\cos\theta&-\sin\theta&t_x\\
\sin\theta&\cos\theta&t_y\\
0&0&1
\end{bmatrix}.
$$

::: tip Calculate in GeoGebra

Open [GeoGebra Calculator Suite](https://www.geogebra.org/calculator) and select **CAS**. First define the general form $T(\theta,t_x,t_y)$ once. In the input, use `x` for $t_x$ and `y` for $t_y$.

```text
T(θ,x,y) := {{cos(θ),-sin(θ),x},{sin(θ),cos(θ),y},{0,0,1}}
```

Now generate the camera matrix $\,{}^AT_B$ as `T_{AB}`. The arguments are the angle and the two position components. Add `°` to the angle.

```text
T_{AB} := T(90°,2,1)
```

Keep `T_{AB}` in the same CAS worksheet. We will reuse it in Section 3.

:::

::: info The same layout in 3D

Use a $3\times3$ rotation block and a $3\times1$ position column. The first three columns give the axes, the fourth gives the origin, and the bottom row is $[0\quad0\quad0\quad1]$.

$$
{}^AT_B=\begin{bmatrix}0&-1&0&2\\1&0&0&1\\0&0&1&0\\0&0&0&1\end{bmatrix}.
$$

The camera has turned $90^\circ$ about $+z$ and its origin is at $(2,1,0)$. [3D rotations and orientation](./3d-rotations.md)

:::

## 3. Find the block's position and orientation

Put a square visual marker, such as an AprilTag, on the block on the work surface. Attach frame $C$ to the marker. Its origin is still one metre along camera $+x$, and the marker turns $45^\circ$ anticlockwise relative to the camera axes.

The camera can use the marker's corners and known size to estimate its pose. Here those measurements are given. In this top view, the dashed line shows where the camera is looking. Set the gripper so the line between its jaws is parallel to the marker's $x_C$ axis.

<iframe :src="withBase('/interactive/m6-workcell/index.html?lang=en&amp;frames=abc')" title="Base frame A, camera frame B and frame C attached to the block" style="display:block;width:100%;height:525px;border:0"></iframe>

<iframe :src="withBase('/interactive/m6-frame-diagram/index.html?lang=en&amp;frames=abc&amp;diagram=only')" title="Frame diagram: base A, camera B and AprilTag C" style="display:block;width:100%;height:315px;border:0"></iframe>

<img src="https://april.eecs.umich.edu/media/apriltag/apriltagrobots_overlay.jpg" alt="Photo of robots with printed AprilTags and detection overlays" loading="lazy" style="display:block;width:100%;max-width:420px;height:auto;margin-inline:auto">

Printed AprilTags on real robots. [Photo: University of Michigan APRIL Lab](https://april.eecs.umich.edu/software/apriltag.html)

::: info How to read the frame labels

In $\,{}^BT_C$, the upper-left $B$ tells you which frame you are using to describe the pose. The lower-right $C$ tells you whose pose you are describing. Read it as **“the pose of frame $C$ as seen from frame $B$.”**

When you multiply a point by this matrix, the input is in $C$ coordinates and the output is in $B$ coordinates. For example, the marker origin is $(0,0)$ in its own frame $C$. Multiplying by $\,{}^BT_C$ gives $(1,0)$ in the camera frame $B$.

:::

### From the block to the camera, then to the base

1. **$C\to B$.** The marker axes are turned $45^\circ$ anticlockwise relative to the camera axes. Here $\cos45^\circ=\sin45^\circ=\frac{\sqrt{2}}{2}$. The origin of $C$ is at $(1,0)$ in $B$. Use $\,{}^BT_C$ to convert coordinates from the block frame to the camera frame.
2. **$B\to A$.** The camera's $+x$ points along base $+y$, its $+y$ points along base $-x$, and its origin is at $(2,1)$ in $A$. Use $\,{}^AT_B$ to convert those camera coordinates to base coordinates.

$$
C\xrightarrow{{}^BT_C}B\xrightarrow{{}^AT_B}A.
$$

Put the two transformations together. The rightmost matrix acts first, so the output of $C\to B$ is the input to $B\to A$.

$$
{}^AT_C={}^AT_B\,{}^BT_C
=\begin{bmatrix}0&-1&2\\1&0&1\\0&0&1\end{bmatrix}
\begin{bmatrix}\frac{\sqrt{2}}{2}&-\frac{\sqrt{2}}{2}&1\\\frac{\sqrt{2}}{2}&\frac{\sqrt{2}}{2}&0\\0&0&1\end{bmatrix}
=\begin{bmatrix}-\frac{\sqrt{2}}{2}&-\frac{\sqrt{2}}{2}&2\\\frac{\sqrt{2}}{2}&-\frac{\sqrt{2}}{2}&2\\0&0&1\end{bmatrix}.
$$

::: tip Calculate in GeoGebra

In the same CAS worksheet, keep `T_{AB}` from Section 2. Use the same function to generate the marker pose $\,{}^BT_C$ as `T_{BC}`. The angle is $45^\circ$ and the origin is $(1,0)$ in $B$.

```text
T_{BC} := T(45°,1,0)
```

Then calculate $\,{}^AT_C$ using the two named matrices. Enter

```text
T_{AC} := T_{AB} * T_{BC}
```

The last column should be as follows.

$$
\begin{bmatrix}2\\2\\1\end{bmatrix}
$$

 Keep `T_{AC}` for Section 4.

:::

### Read the block's pose in the base frame

$$
{}^AT_C=
\left[
\underbrace{\begin{matrix}-\frac{\sqrt{2}}{2}\\[2pt]\frac{\sqrt{2}}{2}\\0\end{matrix}}_{+x_C}
\quad
\underbrace{\begin{matrix}-\frac{\sqrt{2}}{2}\\[2pt]-\frac{\sqrt{2}}{2}\\0\end{matrix}}_{+y_C}
\quad
\underbrace{\begin{matrix}2\\[2pt]2\\1\end{matrix}}_{\text{origin of }C}
\right].
$$

- **Position.** The top two entries of the last column are $(2,2)$. That's where the origin of the block's frame lies on the base grid.
- **Orientation.** The first column's top two entries are $\left(-\frac{\sqrt{2}}{2},\frac{\sqrt{2}}{2}\right)$. The block's $+x_C$ points diagonally up and left, at $135^\circ$ anticlockwise from base $+x_A$. The second column gives $\left(-\frac{\sqrt{2}}{2},-\frac{\sqrt{2}}{2}\right)$, so $+y_C$ points down and left.

## 4. Find the block relative to the gripper

The gripper tip is at $(3,2)$ in base frame $A$. For this 2D exercise, $G$ is a planar frame at the tip with $x_G$ forwards and $y_G$ to the side. Its axes point along the base axes. The 3D tool frame $T$ uses $z_T$ forwards and $y_T$ across the fingertips, so $x_G=z_T$ and $y_G=y_T$ in this scene. The AprilTag origin is at $(2,2)$ in $A$. To guide the gripper, ask: **Where is the block as seen from the gripper frame $G$?**

<iframe :src="withBase('/interactive/m6-workcell/index.html?lang=en&amp;frames=inverse')" title="Top view of the AprilTag and gripper tip" style="display:block;width:100%;height:525px;border:0"></iframe>

<iframe :src="withBase('/interactive/m6-frame-diagram/index.html?lang=en&amp;frames=inverse&amp;diagram=only')" title="Frame diagram: A, C and G in base coordinates" style="display:block;width:100%;height:315px;border:0"></iframe>

Section 3 gave us $\,{}^AT_C$. The gripper pose $\,{}^AT_G$ converts gripper coordinates to base coordinates. To go from the base to the gripper, invert it to get $\,{}^GT_A$. Then use $\,{}^GT_A$ and the existing $\,{}^AT_C$ to find the block pose in $G$.

$$
{}^AT_G=\begin{bmatrix}1&0&3\\0&1&2\\0&0&1\end{bmatrix},
\qquad
{}^GT_A=({}^AT_G)^{-1}=\begin{bmatrix}1&0&-3\\0&1&-2\\0&0&1\end{bmatrix}.
$$

Follow the point coordinates from $C$ to $A$ to $G$. The rightmost matrix acts first.

$$
C\xrightarrow{{}^AT_C}A\xrightarrow{{}^GT_A}G,\qquad
{}^GT_C={}^GT_A\,{}^AT_C.
$$

::: tip Calculate in GeoGebra

Keep `T_{AC}` from Section 3. Use the same function to generate the gripper pose $\,{}^AT_G$ as `T_{AG}`, then invert it to get $\,{}^GT_A$. Finally multiply by `T_{AC}` to get $\,{}^GT_C$.

```text
T_{AG} := T(0°,3,2)
T_{GA} := Invert(T_{AG})
T_{GC} := T_{GA} * T_{AC}
```

:::

$$
{}^GT_C=\begin{bmatrix}1&0&-3\\0&1&-2\\0&0&1\end{bmatrix}
\begin{bmatrix}
-\frac{\sqrt2}{2}&-\frac{\sqrt2}{2}&2\\
\frac{\sqrt2}{2}&-\frac{\sqrt2}{2}&2\\
0&0&1
\end{bmatrix}
=\begin{bmatrix}
-\frac{\sqrt2}{2}&-\frac{\sqrt2}{2}&-1\\
\frac{\sqrt2}{2}&-\frac{\sqrt2}{2}&0\\
0&0&1
\end{bmatrix}.
$$

The block origin is at $(-1,0)$ in $G$: one metre to the gripper’s left on this grid, along $-x_G$. The first two columns show its orientation. The tag’s $+x_C$ is $135^\circ$ anticlockwise from $+x_G$.

<iframe :src="withBase('/interactive/m6-workcell/index.html?lang=en&amp;frames=gripper-view')" title="Same 3D scene with its origin at the gripper" style="display:block;width:100%;height:525px;border:0"></iframe>

::: details What if the block is the reference instead?

Invert $\,{}^GT_C$ to swap the reference and the frame being described. The result, $\,{}^CT_G$, gives the gripper origin at $\left(-\frac{\sqrt2}{2},-\frac{\sqrt2}{2}\right)$ in the tag frame. This version of the view has the origin at $C$.

<iframe :src="withBase('/interactive/m6-workcell/index.html?lang=en&amp;frames=tag-view')" title="Same frame diagram rotated 135 degrees clockwise about the AprilTag" style="display:block;width:100%;height:525px;border:0"></iframe>

<iframe :src="withBase('/interactive/m6-frame-diagram/index.html?lang=en&amp;frames=tag-view&amp;diagram=only')" title="Frame diagram: A, C and G in AprilTag coordinates" style="display:block;width:100%;height:315px;border:0"></iframe>

:::

::: details Does the order change the result?

Start at $(1,0)$. Rotate $90^\circ$ anticlockwise about the fixed origin and translate by $(2,1)$. The rightmost matrix acts on the point first.

$$
R_{90}=\begin{bmatrix}0&-1&0\\1&0&0\\0&0&1\end{bmatrix},
\qquad
T=\begin{bmatrix}1&0&2\\0&1&1\\0&0&1\end{bmatrix},
\qquad
\mathbf p=\begin{bmatrix}1\\0\\1\end{bmatrix}.
$$

**Rotate, then translate.** First apply $R_{90}$, then apply $T$.

$$
\begin{aligned}
T R_{90}\mathbf p
&=\begin{bmatrix}1&0&2\\0&1&1\\0&0&1\end{bmatrix}
  \begin{bmatrix}0&-1&0\\1&0&0\\0&0&1\end{bmatrix}
  \begin{bmatrix}1\\0\\1\end{bmatrix}\\
&=\begin{bmatrix}1&0&2\\0&1&1\\0&0&1\end{bmatrix}
  \begin{bmatrix}0\\1\\1\end{bmatrix}
=\begin{bmatrix}2\\2\\1\end{bmatrix}.
\end{aligned}
$$

**Translate, then rotate.** First apply $T$, then apply $R_{90}$.

$$
\begin{aligned}
R_{90} T\mathbf p
&=\begin{bmatrix}0&-1&0\\1&0&0\\0&0&1\end{bmatrix}
  \begin{bmatrix}1&0&2\\0&1&1\\0&0&1\end{bmatrix}
  \begin{bmatrix}1\\0\\1\end{bmatrix}\\
&=\begin{bmatrix}0&-1&0\\1&0&0\\0&0&1\end{bmatrix}
  \begin{bmatrix}3\\1\\1\end{bmatrix}
=\begin{bmatrix}-1\\3\\1\end{bmatrix}.
\end{aligned}
$$

The final point changes from $(2,2)$ to $(-1,3)$ when you switch the order.

:::

## Exercises

Use **CAS** in GeoGebra. For each question, define `T(θ,x,y)` once in a new worksheet as above. Read the angle and origin from each given pose, then generate named matrices, for example `T_{AB} := T(90°,1,2)` in Question 1. Calculate `T_{AC} := T_{AB} * T_{BC}`. To reverse a transformation, use `Invert`, for example `T_{CB} := Invert(T_{BC})`. In each workcell, $A$ is the chassis of a reference vehicle, $B$ is a camera mounted on a second vehicle, and $C$ is the AprilTag frame on a block on the work surface. Frame $G$ is the gripper on a separate vehicle. Give each result as a matrix, then read off the origin and the two axis directions, or give the signed rotation angle.

### 1. A cobot at a sorting station

A camera vehicle observes a marked block resting in a sorting tray. The camera pose in the base frame and the tag pose in the camera frame are:

$$
{}^AT_B=\begin{bmatrix}0&-1&1\\1&0&2\\0&0&1\end{bmatrix},\qquad
{}^BT_C=\begin{bmatrix}0&1&2\\-1&0&1\\0&0&1\end{bmatrix}.
$$

a. Find $\,{}^AT_C$. Where is the block, and how is it oriented, as seen from the cobot base?

b. Find $\,{}^CT_B$. Where is the camera, and how is it oriented, as seen from the block?

c. A separate vehicle brings its gripper to $(1,3)$ in $A$, turned $90^\circ$ anticlockwise from $A$. Its pose is given below. Use your answer to part a to find $\,{}^GT_C$. Read the block’s position and signed rotation in the gripper frame.

$$
{}^AT_G=\begin{bmatrix}0&-1&1\\1&0&3\\0&0&1\end{bmatrix}.
$$

### 2. A cobot at an inspection station

In another workcell, a camera vehicle observes a marked block resting on an inspection mat. The camera and tag poses are:

$$
{}^AT_B=\begin{bmatrix}0&1&-1\\-1&0&2\\0&0&1\end{bmatrix},\qquad
{}^BT_C=\begin{bmatrix}\frac{\sqrt2}{2}&-\frac{\sqrt2}{2}&1\\\frac{\sqrt2}{2}&\frac{\sqrt2}{2}&2\\0&0&1\end{bmatrix}.
$$

a. Find $\,{}^AT_C$. Give the block's position and orientation in base coordinates.

b. Find $\,{}^CT_B$. Give the camera's position and orientation in block coordinates.

c. The gripper is at $(2,0)$ in $A$, turned $135^\circ$ clockwise from $A$. Its pose is given below. Use your answer to part a to find $\,{}^GT_C$. Read the block’s position and signed rotation in the gripper frame.

$$
{}^AT_G=\begin{bmatrix}-\frac{\sqrt2}{2}&\frac{\sqrt2}{2}&2\\-\frac{\sqrt2}{2}&-\frac{\sqrt2}{2}&0\\0&0&1\end{bmatrix}.
$$

::: details Answers

**1. Sorting station**

$$
{}^AT_C=\begin{bmatrix}1&0&0\\0&1&4\\0&0&1\end{bmatrix},\qquad
{}^CT_B=\begin{bmatrix}0&-1&1\\1&0&-2\\0&0&1\end{bmatrix}.
$$

From $A$, the block is at $(0,4)$ and its axes align with $A$. From $C$, the camera is at $(1,-2)$ and turned $90^\circ$ anticlockwise.

c. The block is at $(1,1)$ in $G$ and turned $90^\circ$ clockwise.

$$
{}^GT_C=({}^AT_G)^{-1}\,{}^AT_C=\begin{bmatrix}0&1&1\\-1&0&1\\0&0&1\end{bmatrix}.
$$

**2. Inspection station**

$$
{}^AT_C=\begin{bmatrix}\frac{\sqrt2}{2}&\frac{\sqrt2}{2}&1\\-\frac{\sqrt2}{2}&\frac{\sqrt2}{2}&1\\0&0&1\end{bmatrix},\qquad
{}^CT_B=\begin{bmatrix}\frac{\sqrt2}{2}&\frac{\sqrt2}{2}&-\frac{3\sqrt2}{2}\\-\frac{\sqrt2}{2}&\frac{\sqrt2}{2}&-\frac{\sqrt2}{2}\\0&0&1\end{bmatrix}.
$$

From $A$, the block is at $(1,1)$ and turned $45^\circ$ clockwise. From $C$, the camera is at $\left(-\frac{3\sqrt2}{2},-\frac{\sqrt2}{2}\right)$ and turned $45^\circ$ clockwise.

c. The block is at $(0,-\sqrt2)$ in $G$ and turned $90^\circ$ anticlockwise.

$$
{}^GT_C=({}^AT_G)^{-1}\,{}^AT_C=\begin{bmatrix}0&-1&0\\1&0&-\sqrt2\\0&0&1\end{bmatrix}.
$$

:::
