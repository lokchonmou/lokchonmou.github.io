---
title: Appendix 1 | From Rotation Matrices to Quaternions and Game Graphics
---

<script setup>
import { withBase } from "vitepress"
</script>

# Appendix 1 | From Rotation Matrices to Quaternions and Game Graphics

## 1. Can one turn do the job of two?

Start with the spaceship's body axes aligned with the reference axes. Turn it $+90^\circ$ about its body $z$ axis, then $+90^\circ$ about its new body $x$ axis. This is the same example as in M5.

$$
R=R_z(90^\circ)R_x(90^\circ)
=\begin{bmatrix}0&0&1\\1&0&0\\0&1&0\end{bmatrix}.
$$

Read the columns. The original $+x$ points along $+y$, the original $+y$ points along $+z$, and the original $+z$ points along $+x$. One $+120^\circ$ turn about the diagonal axis in the direction $\begin{bmatrix}1\\1\\1\end{bmatrix}$ gives the same final orientation.

Press <strong>Play</strong> and watch the red $x$, green $y$, and blue $z$ arrows. The rotation paths differ, then both views stop at the same final orientation. Use <strong>Show final axes</strong> to compare them straight away.

<iframe :src="withBase('/interactive/rotation-comparison/index.html?lang=en')" title="Compare two turns about body axes with one turn about a diagonal axis" style="display:block;width:100%;height:520px;border:0"></iframe>

## 2. Write the same turn as a quaternion

A <strong>unit quaternion (單位四元數)</strong> can describe this rotation with four real numbers. Start with the rotation axis and angle you already know. Make the axis a unit vector first. The diagonal direction has length $\sqrt{3}$, so its unit vector is $\mathbf u=\frac{1}{\sqrt{3}}\begin{bmatrix}1\\1\\1\end{bmatrix}$.

Use the half-angle to calculate the four numbers. The cosine goes first. Multiply each of the three unit-axis components by the sine.

$$
q=\left(\cos\frac{\omega}{2},\
u_x\sin\frac{\omega}{2},\
u_y\sin\frac{\omega}{2},\
u_z\sin\frac{\omega}{2}\right).
$$

Here $\omega=120^\circ$, so the calculation uses $60^\circ$. The first number is $\cos60^\circ=\frac12$.

For the other three numbers, start with the unit axis. Its $x$, $y$, and $z$ components are each $\frac{1}{\sqrt3}$. Multiply each component by $\sin60^\circ$:

$$
\underbrace{\frac{1}{\sqrt3}}_{\text{unit-axis component}}
\;\times\;
\underbrace{\frac{\sqrt3}{2}}_{\sin60^\circ}
=\frac12.
$$

The factors of $\sqrt3$ cancel, so the last three numbers are all $\frac12$.

$$
q=\left(\frac12,\frac12,\frac12,\frac12\right).
$$

Read the four slots as $(w,x,y,z)$. Here $w=\cos(\omega/2)$, and $x=u_x\sin(\omega/2)$, $y=u_y\sin(\omega/2)$, $z=u_z\sin(\omega/2)$. The values $u_x,u_y,u_z$ are the components of the unit rotation axis. The values $x,y,z$ are the scaled components stored in the quaternion.

The ship turns through the full $120^\circ$. The $60^\circ$ is the angle used to write that turn as four numbers.

::: details Other ways to write a quaternion

The same quaternion can be written in several ways.

| Format | Our example |
| --- | --- |
| Scalar first $(w,x,y,z)$, as in this lesson | $(\tfrac12,\tfrac12,\tfrac12,\tfrac12)$ |
| Scalar last $(x,y,z,w)$, used by some software | $(\tfrac12,\tfrac12,\tfrac12,\tfrac12)$ |
| Scalar and vector parts $(w,\mathbf v)$ | $\left(\tfrac12,\begin{bmatrix}\tfrac12\\\tfrac12\\\tfrac12\end{bmatrix}\right)$ |
| Algebraic form $w+xi+yj+zk$ | $\tfrac12+\tfrac12 i+\tfrac12 j+\tfrac12 k$ |

All four values happen to be equal in this example, so changing their order looks the same. For a $90^\circ$ turn about $+z$, scalar-first order gives $(\tfrac{\sqrt2}{2},0,0,\tfrac{\sqrt2}{2})$. Scalar-last order gives $(0,0,\tfrac{\sqrt2}{2},\tfrac{\sqrt2}{2})$. Check the labels when you read or enter a quaternion.

The symbols $i,j,k$ are the three imaginary basis units of quaternion algebra. Each squares to $-1$. Think of them as three mutually perpendicular basis directions in the vector part, corresponding to its $x,y,z$ components. If you see $w+xi+yj+zk$, you can read off its four real coefficients in order.

Quaternions form an algebra with many uses. For rotation in this lesson, you can use the four real components from the axis and angle formula without doing any arithmetic with $i,j,k$.

:::

::: info A short history

Euler studied rigid-body rotation in the 1770s and showed how one axis and angle can describe a net rotation about a fixed point. Hamilton introduced quaternions in 1843. In 1985, Ken Shoemake showed how unit quaternions can be used to animate smoothly between orientations.

[Euler's paper](https://scholarlycommons.pacific.edu/euler-works/478/) · [Hamilton's research on quaternions](https://www.maths.tcd.ie/pub/HistMath/People/Hamilton/Quaternions.html) · [Shoemake's paper](https://www.cs.cmu.edu/~kiranb/animation/p245-shoemake.pdf)

:::

## 3. Why a game engine uses both

How does a game remember which way the ship faces? Unity is a game engine with an editor for building 3D scenes. It lets you edit angles in the Inspector and stores the object's rotation as a quaternion. A unit quaternion uses four numbers. A $3\times3$ rotation matrix uses nine.

![Unity Editor showing a 3D scene and the Inspector panel](https://docs.unity3d.com/2022.3/Documentation/uploads/Main/using-editor-window.png)

The <strong>Scene view</strong> is where you place 3D objects. The <strong>Inspector</strong> shows the settings for the selected object. [Image from the Unity User Manual](https://docs.unity3d.com/2022.3/Documentation/Manual/UsingTheEditor.html)

Imagine a camera turning between two keyframes. An interpolation method such as SLERP lets it turn smoothly between the two orientations. When a game stores and updates orientation as a quaternion, it avoids the yaw–pitch–roll singularity from [3D Rotations](./3d-rotations.md). That singularity can still appear when the same orientation is expressed as Euler angles.

Game engines also use matrices to transform model points and to project the camera view onto a screen.

[Unity rotation and orientation](https://docs.unity3d.com/6000.0/Documentation/Manual/QuaternionAndEulerRotationsInUnity.html) · [Unity perspective projection matrix](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Matrix4x4.Perspective.html)

## 4. From a 3D point to a 2D screen

Imagine two identical ships facing the camera. One is twice as far away. How wide does each ship look?

Follow one vertex. Move it from the ship's coordinates to world coordinates, then to camera coordinates. A <strong>projection matrix (投影矩陣)</strong> produces homogeneous coordinates. Divide by the new $w$ and map the result to the screen. This division is called the <strong>perspective divide (透視除法)</strong>.

In a simple camera model, let $Z$ be the positive depth in front of the camera and $f$ the focal length. The projection arranges for $w=Z$. Measured from the centre of the image, a point appears at

$$
x=\frac{fX}{Z},\qquad y=\frac{fY}{Z}.
$$

Try changing the ship’s depth from 5 m to 10 m. The purple rectangle marks the part of the ship we measure. It stays 2 m wide, while its blue projection shrinks.

<iframe :src="withBase('/interactive/perspective-projection/index.html?lang=en')" title="3D perspective projection with a moveable spaceship" style="display:block;width:100%;height:545px;border:0"></iframe>

### Worked example. How wide is the ship on screen?

A game camera has a focal length of $400$ pixels. A $2$ m wide spaceship faces the camera, centred at $Z=5$ m. Its left and right edges are at $X=-1$ m and $X=+1$ m at the same depth.

$$
x_{\mathrm{left}}=400\frac{-1}{5}=-80\ \mathrm{px},
\qquad
x_{\mathrm{right}}=400\frac{1}{5}=80\ \mathrm{px}.
$$

The positions are measured from the centre of the image. The ship is $80-(-80)=160$ pixels wide. Move it straight back to $Z=10$ m. The edges now appear at $-40$ and $+40$ pixels, so the same ship is only $80$ pixels wide.

## 5. How early games drew depth

**Elite (BBC Micro, 1984).** Each ship has three orientation vectors. These play the same role as the three basis directions in a rotation matrix. The game uses them to turn the ship's vertices, projects the vertices using depth, then joins the visible edges to draw the wireframe. [Elite orientation vectors](https://elite.bbcelite.com/deep_dives/orientation_vectors.html) · [Elite screen coordinates](https://elite.bbcelite.com/deep_dives/extended_screen_coordinates.html)

<img src="https://elite.bbcelite.com/images/general/Elite-BBCMicro.png" alt="Elite on BBC Micro showing white wireframe spaceship outlines and a cockpit display" loading="lazy" style="display:block;width:100%;max-width:360px;height:auto;margin-inline:auto">

Look at the white ship outlines against the black sky. The cockpit display sits below the view. [Screenshot from Elite on the 6502](https://elite.bbcelite.com/cassette/)

**Wolfenstein 3D (1992).** The game traces rays across a 2D map to find the walls. Each ray gives one vertical strip of the view. A nearby wall produces a taller strip, so the flat map feels like a 3D corridor. [Wolfenstein-style raycasting](https://lodev.org/cgtutor/raycasting)

<img src="https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2270/0000002413.600x338.jpg" alt="Wolfenstein 3D showing a first-person view across a room with textured walls and guards" loading="lazy" style="display:block;width:100%;max-width:360px;height:auto;margin-inline:auto">

Look past the guards at the side walls. The wall texture appears smaller deeper into the scene. [Screenshot from the official Steam listing](https://store.steampowered.com/app/2270/Wolfenstein_3D/)

## Quick check

1. For the $120^\circ$ diagonal turn, where does the first $\frac12$ come from? Why are the other three entries equal?
2. What happens to the width of a ship's image if you double its depth?

::: details Answers

1. The first entry is $\cos60^\circ=\frac12$. The three unit-axis components are equal, and each is multiplied by $\sin60^\circ$.
2. The image becomes half as wide.

:::

[Appendix 2 | From camera pixels to arena coordinates](./camera-pixels-to-arena-coordinates.md)
