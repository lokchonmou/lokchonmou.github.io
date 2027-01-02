---
title: "Level 2 | Review 2D and 3D homogeneous transformations"
---

# Level 2 | Review 2D and 3D homogeneous transformations

**Test focus.** Read a transformation, choose a chain, invert a transform when needed, and read a position from the final column. Use $G$ for the reference frame, $B$ for the camera, $C$ for the tag and $T$ for the TCP.

<div class="review-comparison">

<section class="review-panel">

## Worked example 1. Find the tag in the gripper frame in 2D

The camera is at $(2,1)$ in $G$ and faces along $+y_G$. It sees the tag one metre ahead. The tag axes align with the camera. The TCP is at $(3,2)$ in $G$, with its axes aligned with $G$.

$$
\begin{aligned}
{}^GT_B&=\begin{bmatrix}0&-1&2\\1&0&1\\0&0&1\end{bmatrix},\\[4pt]
{}^BT_C&=\begin{bmatrix}1&0&1\\0&1&0\\0&0&1\end{bmatrix},\\[4pt]
{}^GT_T&=\begin{bmatrix}1&0&3\\0&1&2\\0&0&1\end{bmatrix}.
\end{aligned}
$$

First follow $C\to B\to G$. Then invert the TCP pose to get the last step, $G\to T$.

$$
{}^GT_C={}^GT_B\,{}^BT_C=\begin{bmatrix}0&-1&2\\1&0&2\\0&0&1\end{bmatrix},
\qquad
{}^TT_C=({}^GT_T)^{-1}{}^GT_C
=\begin{bmatrix}0&-1&-1\\1&0&0\\0&0&1\end{bmatrix}.
$$

Read the top two entries of the final column. The tag is at $(-1,0)$ in $T$.

</section>

<section class="review-panel">

## Worked example 2. Find the tag in the gripper frame in 3D

Keep the top-view positions. Raise the camera to $1$ m and the tag to $1.5$ m. Turn the tag $90^\circ$ about camera $+x_B$. The TCP is now at $(3,2,2)$ in $G$, with $+z_T$ pointing down and $+y_T$ pointing along $+x_G$.

$$
\begin{aligned}
{}^GT_B&=\begin{bmatrix}0&-1&0&2\\1&0&0&1\\0&0&1&1\\0&0&0&1\end{bmatrix},\\[4pt]
{}^BT_C&=\begin{bmatrix}1&0&0&1\\0&0&-1&0\\0&1&0&\tfrac12\\0&0&0&1\end{bmatrix},\\[4pt]
{}^GT_T&=\begin{bmatrix}0&1&0&3\\1&0&0&2\\0&0&-1&2\\0&0&0&1\end{bmatrix}.
\end{aligned}
$$

The chain is still $C\to B\to G\to T$.

$$
{}^GT_C=\begin{bmatrix}0&0&1&2\\1&0&0&2\\0&1&0&\tfrac32\\0&0&0&1\end{bmatrix},
\qquad
{}^TT_C=({}^GT_T)^{-1}{}^GT_C
=\begin{bmatrix}1&0&0&0\\0&0&1&-1\\0&-1&0&\tfrac12\\0&0&0&1\end{bmatrix}.
$$

Read the top three entries of the final column. The tag is at $(0,-1,\tfrac12)$ in $T$. The $+\tfrac12$ is along $+z_T$, which points down in the global frame.

</section>

</div>

## Practice

For each question, first find the tag position in $G$. Then find the tag position in $T$. Write the matrix products you use and read the relevant entries of the last column. Use GeoGebra to check your calculation.

### M6 | 2D workcell
[Original exercises](./homogeneous-transformations.md#exercises)

#### M6.1 Camera and gripper

Keep the camera and TCP from Worked Example 1. Another tag, frame $E$, has the same axis directions as $B$ and its origin is at $(2,1)$ in $B$.
   $$
   {}^BT_E=\begin{bmatrix}1&0&2\\0&1&1\\0&0&1\end{bmatrix}.
   $$
   a. Find the block pose $\,{}^GT_E$. b. Find the camera pose $\,{}^ET_B$. c. Use the TCP from the example to find $\,{}^TT_E$ and read the block’s position and axis directions.

#### M6.2 Sorting tray

Use the 2D example’s camera pose. The block frame is $H$.

$$
{}^BT_H=\begin{bmatrix}0&-1&2\\1&0&-1\\0&0&1\end{bmatrix},\qquad {}^GT_T=\begin{bmatrix}0&-1&4\\1&0&1\\0&0&1\end{bmatrix}.
$$

a. Find $\,{}^GT_H$ and read the block’s position and axis directions in $G$.

b. Find $\,{}^HT_B$ and read the camera’s position and axis directions in the block frame.

c. Using the gripper pose above, find $\,{}^TT_H$ and read the block’s position and axis directions in $T$.

#### M6.3 Loading station

Use the 2D example’s camera pose. The block frame is $J$.

$$
{}^BT_J=\begin{bmatrix}-1&0&1\\0&-1&2\\0&0&1\end{bmatrix},\qquad {}^GT_T=\begin{bmatrix}-1&0&1\\0&-1&3\\0&0&1\end{bmatrix}.
$$

a. Find $\,{}^GT_J$ and read the block’s position and axis directions in $G$.

b. Find $\,{}^JT_B$ and read the camera’s position and axis directions in the block frame.

c. Using the gripper pose above, find $\,{}^TT_J$ and read the block’s position and axis directions in $T$.

### M7 | 3D workcell
[Original exercises](./3d-homogeneous-transformations.md#exercises)

#### M7.1 Block beside the camera

Keep the camera and TCP from Worked Example 2. Another tag, frame $F$, has its origin at $(2,1,0)$ in $B$. Its axes are turned $180^\circ$ about camera $+z_B$. Calculate $\,{}^TT_F$ and read only the position from the last column.
   $$
   {}^BT_F=\begin{bmatrix}-1&0&0&2\\0&-1&0&1\\0&0&1&0\\0&0&0&1\end{bmatrix}.
   $$

#### M7.2 Raised shelf

Use the 3D example’s camera and TCP poses. Tag $K$ is at $(2,0,1)$ in camera coordinates, with a positive quarter-turn about camera y. Calculate $\,{}^TT_K$ and read only the tag’s position from the last column.

$$
{}^BT_K=\begin{bmatrix}0&0&1&2\\0&1&0&0\\-1&0&0&1\\0&0&0&1\end{bmatrix}.
$$

#### M7.3 Lower shelf

Use the 3D example’s camera and TCP poses. Tag $L$ is at $(1,1,-1)$ in camera coordinates, with a negative quarter-turn about camera z. Calculate $\,{}^TT_L$ and read only the tag’s position from the last column.

$$
{}^BT_L=\begin{bmatrix}0&1&0&1\\-1&0&0&1\\0&0&1&-1\\0&0&0&1\end{bmatrix}.
$$

3. **Choose the chain.** You already have $\,{}^GT_C$ and $\,{}^GT_T$. A classmate writes $\,{}^TT_C={}^GT_T\,{}^GT_C$. Which factor needs to change? Explain the frame mismatch.

::: details Answers

1. $\,{}^GT_E={}^GT_B\,{}^BT_E$ gives $(1,3)$ in $G$. Then $\,{}^TT_E=({}^GT_T)^{-1}{}^GT_E$ gives $(-2,1)$ in $T$. The block axes in both $G$ and $T$ point along $+y,-x$.
   For part b, $\,{}^ET_B=({}^BT_E)^{-1}$, so the camera is at $(-2,-1)$ in $E$ and the axes align.
2. $\,{}^GT_F={}^GT_B\,{}^BT_F$ gives $(1,3,1)$ in $G$. Then $\,{}^TT_F=({}^GT_T)^{-1}{}^GT_F$ gives $(1,-2,1)$ in $T$.
3. The right factor produces $G$ coordinates. The left factor must accept $G$ coordinates and output $T$ coordinates, so use $\,{}^TT_G=({}^GT_T)^{-1}$.


**M6.2**

$$
\begin{aligned}{}^GT_H&=\begin{bmatrix}-1&0&3\\0&-1&3\\0&0&1\end{bmatrix},\\{}^HT_B&=\begin{bmatrix}0&1&1\\-1&0&2\\0&0&1\end{bmatrix},\\{}^TT_H&=\begin{bmatrix}0&-1&2\\1&0&1\\0&0&1\end{bmatrix}.\end{aligned}
$$

For a, b and c respectively, the positions are $(3,3)$, $(1,2)$, $(2,1)$. The axis pairs are $-x,-y$, $-y,+x$, $+y,-x$.

**M6.3**

$$
\begin{aligned}{}^GT_J&=\begin{bmatrix}0&1&0\\-1&0&2\\0&0&1\end{bmatrix},\\{}^JT_B&=\begin{bmatrix}-1&0&1\\0&-1&2\\0&0&1\end{bmatrix},\\{}^TT_J&=\begin{bmatrix}0&-1&1\\1&0&1\\0&0&1\end{bmatrix}.\end{aligned}
$$

For a, b and c respectively, the positions are $(0,2)$, $(1,2)$, $(1,1)$. The axis pairs are $-y,+x$, $-x,-y$, $+y,-x$.

**M7.2**

$$
\begin{aligned}{}^GT_K&={}^GT_B\,{}^BT_K=\begin{bmatrix}0&-1&0&2\\0&0&1&3\\-1&0&0&2\\0&0&0&1\end{bmatrix},\\{}^TT_K&=({}^GT_T)^{-1}\,{}^GT_K=\begin{bmatrix}0&0&1&1\\0&-1&0&-1\\1&0&0&0\\0&0&0&1\end{bmatrix}.\end{aligned}
$$

TCP position: $(1,-1,0)$.

**M7.3**

$$
\begin{aligned}{}^GT_L&={}^GT_B\,{}^BT_L=\begin{bmatrix}1&0&0&1\\0&1&0&2\\0&0&1&0\\0&0&0&1\end{bmatrix},\\{}^TT_L&=({}^GT_T)^{-1}\,{}^GT_L=\begin{bmatrix}0&1&0&0\\1&0&0&-2\\0&0&-1&2\\0&0&0&1\end{bmatrix}.\end{aligned}
$$

TCP position: $(0,-2,2)$.

:::

<style>
.review-comparison { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 1rem; }
.review-panel { min-width: 0; padding: .8rem; border: 1px solid var(--vp-c-divider); border-radius: .6rem; }
.review-panel mjx-container[display="true"] { max-width: 100%; overflow-x: auto; overflow-y: hidden; }
@media (max-width: 760px) { .review-comparison { grid-template-columns: minmax(0,1fr); } }
</style>
