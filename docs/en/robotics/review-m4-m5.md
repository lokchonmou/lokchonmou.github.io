---
title: "Level 1.5 | Read a rotation from its columns"
---

# Level 1.5 | Read a rotation from its columns

This short review prepares you to read the rotation block of a transformation matrix.

## Worked example

A robot turns $90^\circ$ anticlockwise about $+z$. Its original $+x$ points along reference $+y$, its original $+y$ points along $-x$, and $+z$ stays put.

$$
R_z(90^\circ)=\begin{bmatrix}0&-1&0\\1&0&0\\0&0&1\end{bmatrix}.
$$

Each column tells you where one original axis points after the turn. The top-left $2\times2$ block is the same planar rotation from M4.

## M4 | Planar rotation
[Original exercises](./rotation-matrices.md#exercises)

1. Read $\begin{bmatrix}0&1\\-1&0\end{bmatrix}$. Which turn is it? A. $90^\circ$ anticlockwise. B. $90^\circ$ clockwise. C. $180^\circ$.
2. Which matrix rotates $45^\circ$ anticlockwise? A. $\begin{bmatrix}c&s\\-s&c\end{bmatrix}$. B. $\begin{bmatrix}c&-s\\s&c\end{bmatrix}$. Use $c=s=\tfrac{\sqrt2}{2}$.

## M5 | 3D rotation
[Original exercises](./3d-rotations.md#exercises)

1. Turn $-90^\circ$ about $+y$. Give the three final axis directions and write the matrix.
2. A rotation is given as $R_z(90^\circ)R_x(90^\circ)$ and acts on a column vector. Which factor acts on that vector first? Where does the original $+z$ end up?

3. In GeoGebra, calculate the ZYX matrix for yaw $-90^\circ$, pitch $+90^\circ$ and roll $0^\circ$. Read the forward, left and up directions.

::: details Answers

**M4.** B, B.

**M5.**

1. $R=\begin{bmatrix}0&0&-1\\0&1&0\\1&0&0\end{bmatrix}$. The columns give $+z,+y,-x$.
2. The rightmost factor $R_x$ acts first. It sends $+z$ to $-y$. Then $R_z$ sends $-y$ to $+x$.

3. $R=\begin{bmatrix}0&1&0\\0&0&-1\\-1&0&0\end{bmatrix}$. The axes point along $-z,+x,-y$.

:::
