---
title: 3D homogeneous transformations
---

<script setup>
import { withBase } from 'vitepress'
</script>

# 3D homogeneous transformations

## 1. What does the top view leave out?

An overhead camera watches the whole workcell. Use a fixed <strong>global frame (全場座標系)</strong> $G$ on the floor. The overhead camera is calibrated to this frame. Its own optical axes are separate.

The mobile camera has frame $B$. It faces along global $+y_G$, with its origin at $(2,1,1)$ metres in $G$. The AprilTag on the block has frame $C$. The robot arm’s <strong>tool centre point (工具中心點)</strong> has frame $T$ at the gripper tip. Its pose is given.

Switch from **Top** to **Side**. Which is highest: the mobile camera, the tag, or the TCP? The height of each origin is its global $z$ coordinate.

<iframe :src="withBase('/interactive/3d-workcell/index.html?lang=en')" title="3D homogeneous transformations" style="display:block;width:100%;height:530px;border:0"></iframe>

## 2. Read a $4\times4$ transformation

::: info General 3D form

$$
{}^AT_B=\begin{bmatrix}R&\mathbf t\\\mathbf{0}_{1\times3}&1\end{bmatrix},\qquad
R=R_z(\psi)R_y(\theta)R_x(\phi),\qquad \mathbf t=\begin{bmatrix}x\\y\\z\end{bmatrix}.
$$

Here $R$ gives the three axis directions and $\mathbf t$ gives the origin in the reference frame. We use the ZYX angles from M5 to multiply the rotations in the GeoGebra steps.

:::

Start with the tag origin in camera coordinates, $(1,0,\tfrac12)$. One metre along camera $+x_B$ is one metre along global $+y_G$. Half a metre along $+z_B$ is half a metre up. Add the camera origin to that offset.

$$
{}^GT_B=\begin{bmatrix}0&-1&0&2\\1&0&0&1\\0&0&1&1\\0&0&0&1\end{bmatrix},\qquad {}^GT_B\begin{bmatrix}1\\0\\\tfrac12\\1\end{bmatrix}=\begin{bmatrix}2\\2\\\tfrac32\\1\end{bmatrix}.
$$

The first three columns of $\,{}^GT_B$ give the camera’s axis directions in $G$. The fourth column gives its origin. The final $1$ lets the matrix add the translation to the point.

::: tip Calculate in GeoGebra

Open [GeoGebra Calculator Suite](https://www.geogebra.org/calculator) and select **CAS**. Start a new worksheet for M7. In M5, $R_x$, $R_y$ and $R_z$ were $3\times3$ matrices. Here we add a fourth row and column so that rotations and translations can be multiplied as $4\times4$ matrices.

Enter these definitions one row at a time and press Enter after each. `X_3` is the translation matrix with origin $(x,y,z)$.

```text
R_x(φ) := {{1,0,0,0},{0,cos(φ),-sin(φ),0},{0,sin(φ),cos(φ),0},{0,0,0,1}}
R_y(θ) := {{cos(θ),0,sin(θ),0},{0,1,0,0},{-sin(θ),0,cos(θ),0},{0,0,0,1}}
R_z(ψ) := {{cos(ψ),-sin(ψ),0,0},{sin(ψ),cos(ψ),0,0},{0,0,1,0},{0,0,0,1}}
X_3(x,y,z) := {{1,0,0,x},{0,1,0,y},{0,0,1,z},{0,0,0,1}}
```

Use only the rotations needed for the pose. In ZYX order, keep the factors in the order $R_z R_y R_x$ and omit any zero-angle rotations. Put $X_3$ on the left to add the translation.

The camera turns $90^\circ$ about $z_G$ and its origin is $(2,1,1)$. Add `°` to the angle and generate `T_{GB}`.

```text
T_{GB} := X_3(2,1,1) * R_z(90°)
```

Keep these functions and matrices in the same worksheet for the next steps.

:::

## 3. Find the tag’s global pose

$\,{}^BT_C$ describes the tag frame $C$ in the camera frame $B$. It converts coordinates from $C$ to $B$. The tag origin is at $(1,0,\tfrac12)$ in $B$, and its axes are turned $+90^\circ$ about camera $+x_B$. The first three columns give the tag axes $+x_B,+z_B,-y_B$. The last column gives the tag origin.

$$
{}^BT_C=\begin{bmatrix}1&0&0&1\\0&0&-1&0\\0&1&0&\tfrac12\\0&0&0&1\end{bmatrix}.
$$

Predict where $+x_C$ points in $G$, then compose $C\to B\to G$.

$$
{}^GT_C={}^GT_B\,{}^BT_C=\begin{bmatrix}0&0&1&2\\1&0&0&2\\0&1&0&\tfrac32\\0&0&0&1\end{bmatrix}.
$$

The result gives the tag origin at $(2,2,\tfrac32)$. Its axes point along $+y_G,+z_G,+x_G$, in that order. The tag and the camera both point along global $+y_G$ with their local $+x$ axes.

::: tip Calculate in GeoGebra

The tag turns $90^\circ$ about camera $+x_B$. Use roll $90^\circ$, yaw and pitch $0^\circ$, and origin $(1,0,1/2)$. Generate `T_{BC}`, then reuse `T_{GB}` to find `T_{GC}`.

```text
T_{BC} := X_3(1,0,1/2) * R_x(90°)
T_{GC} := T_{GB} * T_{BC}
```

The last column of `T_{GC}` is as follows.

$$
\begin{bmatrix}2\\2\\3/2\\1\end{bmatrix}
$$

Keep it for Section 4.

:::

## 4. Find the tag relative to the gripper

The arm controller gives the TCP origin $(3,2,2)$ in $G$. Following common industry practice, $+z_T$ is the approach direction and points down along $-z_G$. The orientation vector $+y_T$ runs along the line joining the fingertips, here along $+x_G$. The right-hand rule gives $+x_T$ along $+y_G$. What is the tag’s pose when measured from the TCP?

::: info Two axes are enough to define the orientation

For our mobile robots, $+x$ points forwards, $+y$ points left, and $+z$ points up. For a robot arm’s TCP, a common industry convention is to use $+z_T$ for the tool’s approach direction and $+y_T$ along the line joining the gripper fingertips. Once these two perpendicular unit axes are known, the third follows from the right-hand rule: $\hat{\mathbf x}_T=\hat{\mathbf y}_T\times\hat{\mathbf z}_T$. Add the origin to specify the full frame.

<img :src="withBase('/robotics/3d-transforms/tcp-axes.png')" alt="Gripper showing the normal x axis, orientation y axis and approach z axis" style="display:block;width:min(100%,440px);margin-inline:auto">

:::

Convert the tag pose to the global frame and then to the TCP frame. Invert the given TCP pose for the second part of the chain.

$$
{}^GT_T=\begin{bmatrix}0&1&0&3\\1&0&0&2\\0&0&-1&2\\0&0&0&1\end{bmatrix},\qquad {}^GT_C=\begin{bmatrix}0&0&1&2\\1&0&0&2\\0&1&0&\tfrac32\\0&0&0&1\end{bmatrix}.
$$

$$
\begin{aligned}
{}^TT_C&=({}^GT_T)^{-1}\,{}^GT_C\\[4pt]
&=\begin{bmatrix}0&1&0&-2\\1&0&0&-3\\0&0&-1&2\\0&0&0&1\end{bmatrix}\,\begin{bmatrix}0&0&1&2\\1&0&0&2\\0&1&0&\tfrac32\\0&0&0&1\end{bmatrix}\\[4pt]
&=\begin{bmatrix}1&0&0&0\\0&0&1&-1\\0&-1&0&\tfrac12\\0&0&0&1\end{bmatrix}.
\end{aligned}
$$

The tag origin is $(0,-1,\tfrac12)$ in $T$. From the TCP, move one metre along $-y_T$ and half a metre down along $+z_T$. The first three columns give $+x_T,-z_T,+y_T$ as the tag’s axes.

::: tip Calculate in GeoGebra

The TCP axes correspond to $R_z(90^\circ)R_x(180^\circ)$ in ZYX order. Its origin is $(3,2,2)$. Generate `T_{GT}`, invert it to get `T_{TG}`, then multiply by the existing `T_{GC}`. Enter each line and press Enter.

```text
T_{GT} := X_3(3,2,2) * R_z(90°) * R_x(180°)
T_{TG} := Invert(T_{GT})
T_{TC} := T_{TG} * T_{GC}
```

The last column of `T_{TC}` is as follows.

$$
\begin{bmatrix}0\\-1\\1/2\\1\end{bmatrix}
$$



:::

## Quick check

The second tag has frame $D$. It aligns with the mobile camera axes, and its origin in $B$ is $(1,0,0)$. Find its origin in $G$ and in $T$.

<iframe :src="withBase('/interactive/3d-workcell/index.html?lang=en&amp;view=practice')" title="Practice workcell showing the second AprilTag D and frames B, T and G" style="display:block;width:100%;height:530px;border:0"></iframe>

::: tip Calculate in GeoGebra

Keep `T_{GB}` and `T_{TG}`. The second tag has no rotation relative to the camera. Translate to $(1,0,0)$, then compose the transforms. Read the last column of each result.

```text
T_{BD} := X_3(1,0,0)
T_{GD} := T_{GB} * T_{BD}
T_{TD} := T_{TG} * T_{GD}
```

:::

::: details Answer

**From camera $B$ to global $G$.** The origin of $D$ is one metre along camera $+x_B$, which points along global $+y_G$. Add that metre to the camera origin $(2,1,1)$ to get $(2,2,1)$.

$$
\mathbf p_G={}^GT_B\mathbf p_B
=\begin{bmatrix}0&-1&0&2\\1&0&0&1\\0&0&1&1\\0&0&0&1\end{bmatrix}
\begin{bmatrix}1\\0\\0\\1\end{bmatrix}
=\begin{bmatrix}2\\2\\1\\1\end{bmatrix}.
$$

**From global $G$ to TCP $T$.** From the TCP at $(3,2,2)$ to the tag at $(2,2,1)$, the offset in global axes is $(-1,0,-1)$. That is one metre along $-y_T$ and one metre along $+z_T$.

$$
\mathbf p_T=({}^GT_T)^{-1}\mathbf p_G
=\begin{bmatrix}0&1&0&-2\\1&0&0&-3\\0&0&-1&2\\0&0&0&1\end{bmatrix}
\begin{bmatrix}2\\2\\1\\1\end{bmatrix}
=\begin{bmatrix}0\\-1\\1\\1\end{bmatrix}.
$$

The origin of $D$ is **$(0,-1,1)$ in $T$**. Switch to **Side** to check the one-metre drop from the TCP to the tag.

:::

## Exercises

Both questions use the poses from the worked example. $\,{}^GT_B$ is the mobile camera pose in the global frame, and $\,{}^GT_T$ is the TCP pose in the global frame.

$$
{}^GT_B=\begin{bmatrix}0&-1&0&2\\1&0&0&1\\0&0&1&1\\0&0&0&1\end{bmatrix},
\qquad
{}^GT_T=\begin{bmatrix}0&1&0&3\\1&0&0&2\\0&0&-1&2\\0&0&0&1\end{bmatrix}.
$$

### 1. Inspect a second block

The AprilTag on the block has frame $E$. Its axes point in the same directions as the camera axes, so the rotation block is the identity. Its origin is two metres along camera $+x_B$, at $(2,0,0)$ in $B$.

$$
{}^BT_E=\begin{bmatrix}1&0&0&2\\0&1&0&0\\0&0&1&0\\0&0&0&1\end{bmatrix}.
$$

Calculate $\,{}^TT_E$. Read the top three entries of its last column to find the tag’s position in TCP frame $T$.

### 2. Locate a block on a raised platform

The AprilTag on the raised block has frame $F$. Compared with the camera frame, its axes are rotated $180^\circ$ about $+z_B$. Its $x$ and $y$ directions reverse, and its $z$ direction stays the same. Its origin is at $(1,1,1)$ in $B$.

$$
{}^BT_F=\begin{bmatrix}-1&0&0&1\\0&-1&0&1\\0&0&1&1\\0&0&0&1\end{bmatrix}.
$$

Calculate $\,{}^TT_F$. Read the top three entries of its last column to find the tag’s position in TCP frame $T$.

::: details Answers

For each tag, compose the transforms from the tag to the camera, then to the global frame, then to the TCP.

Keep `T_{GB}` and `T_{TG}` from the example in the same CAS worksheet. If starting a new worksheet, define the rotations and translation as in Section 2, then enter each line below.

```text
T_{GB} := X_3(2,1,1) * R_z(90°)
T_{GT} := X_3(3,2,2) * R_z(90°) * R_x(180°)
T_{TG} := Invert(T_{GT})
```

**1.**

$$
{}^TT_E=({}^GT_T)^{-1}\,{}^GT_B\,{}^BT_E=\begin{bmatrix}1&0&0&1\\0&-1&0&-1\\0&0&-1&1\\0&0&0&1\end{bmatrix}.
$$

The last column gives $(1,-1,1)$ in $T$.

In GeoGebra, the tag has no rotation relative to the camera. Enter the translation and multiply in the same order as the equation. Press Enter after each line.

```text
T_{BE} := X_3(2,0,0)
T_{TE} := T_{TG} * T_{GB} * T_{BE}
```

**2.**

$$
{}^TT_F=({}^GT_T)^{-1}\,{}^GT_B\,{}^BT_F=\begin{bmatrix}-1&0&0&0\\0&1&0&-2\\0&0&-1&0\\0&0&0&1\end{bmatrix}.
$$

The last column gives $(0,-2,0)$ in $T$.

The tag turns about $+z_B$ by $180^\circ$. Use the same chain in GeoGebra.

```text
T_{BF} := X_3(1,1,1) * R_z(180°)
T_{TF} := T_{TG} * T_{GB} * T_{BF}
```

:::
