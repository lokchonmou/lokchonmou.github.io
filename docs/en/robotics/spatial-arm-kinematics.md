<script setup>
import { withBase } from 'vitepress'
</script>

# 9. 3D Forward Kinematics and DH Parameters

In M8, we used forward kinematics (FK) to find the position and orientation of a planar robot arm's tip in 2D. Real robot arms can also move in three dimensions. How do we work out the tip pose in 3D? In this chapter, we'll read a DH table, build a transformation matrix for each row, and multiply the matrices to find the 3D pose.

## 1. PUMA 560 and its 3R arm model

The electrically driven PUMA 560 appeared in 1978. Its six rotary joints include a three-axis spherical wrist. Many labs used it in the 1980s. Its well-studied parameters made it a common reference for comparing robotics methods.

<img :src="withBase('/robotics/m9/puma-archive.jpg')" alt="PUMA beside a milling machine. UL Digital Library archives." style="display:block;width:45%;height:auto;margin-inline:auto">

PUMA beside a milling machine. UL Digital Library archives. [Source](https://commons.wikimedia.org/wiki/File:Computer_Integrated_Manufacturing_Systems(CMS)Unimate_Pumo_500_%26_Pumo_560_Robots_1986(2).jpg)

<img :src="withBase('/robotics/m9/puma-nasa.jpg')" alt="PUMA at NASA Ames in 1990. Photo by NASA / Dominic Hart." style="display:block;width:45%;height:auto;margin-inline:auto">

PUMA at NASA Ames in 1990. Photo by NASA / Dominic Hart. [Source](https://www.nasa.gov/image-article/robotic-arm-2/)

### Read the DH table

The 3R model focuses on the first three joints of the PUMA arm. The waist turns the arm at the base, the shoulder lifts and lowers the upper arm, and the elbow bends the forearm relative to the upper arm.

::: tip Start with the joint axis and the link direction

In M8, the joint turned about the $z$ axis, and the link extended along its local $x$ direction. Standard DH makes these choices systematic in 3D. For joint $i$, set $z_{i-1}$ along its rotation axis. Set $x_i$ along the common perpendicular from $z_{i-1}$ to $z_i$. This is the direction used to measure the link distance between the two axes.

DH uses a translation and a rotation along or about each of those two axes. Once $x$ and $z$ are set, $y$ follows from the right-hand rule, $\hat{\mathbf y}=\hat{\mathbf z}\times\hat{\mathbf x}$. So the table needs four entries per row.

:::

<iframe :src="withBase('/interactive/spatial-fk/neighbor-frames.html?lang=en')" title="Interactive 3D diagram of two adjacent DH frames" loading="lazy" style="display:block;width:100%;max-width:620px;height:460px;border:0;margin-inline:auto"></iframe>

The blue and red dashed segments mark $d_i$ and $a_i$. Press **Play local moves** to build the moving frame from left to right in the product: $T_z \rightarrow R_z \rightarrow T_x \rightarrow R_x$. Each move uses the moving frame’s current axes.

Waist axis $z_0$ is perpendicular to shoulder axis $z_1$. Shoulder and elbow axes $z_1,z_2$ are parallel. Compare the three blue arrows in the PUMA viewer.

A **Denavit–Hartenberg (DH) row** gives the pose of $F_i$ relative to $F_{i-1}$.

| $i$ | $a_i$ | $\alpha_i$ | $d_i$ | $\theta_i$ |
|---|---:|---:|---:|---:|
| 1 | 0 | $+90^\circ$ | 0 | $q_1$ |
| 2 | $\ell_2$ | 0 | $\ell_1$ | $q_2$ |
| 3 | 0 | $-90^\circ$ | 0 | $q_3$ |

- $d_i$ is the displacement along the previous $z$. $\theta_i$ is the rotation about that axis.
- $a_i$ is the signed displacement along the new $x$. $\alpha_i$ is the twist about that axis.
- The joint input changes $\theta_i$. Geometry fixes $a_i,d_i,\alpha_i$.

### Which axis comes first?

The table lists $a_i,\alpha_i,d_i,\theta_i$ in that order for reference. The product groups its factors by operation: first the two local $z$ moves, then the two local $x$ moves.

Start from frame $F_{i-1}$. In standard DH, place $F_i$ by translating along and rotating about $z$, then translating along and rotating about the current $x$. Build the result by **right-multiplying** a matrix for each move. The two $z$ operations can swap because they share an axis.

$$
{}^{i-1}T_{i}=T_z(d_i)\,R_z(\theta_i)\,T_x(a_i)\,R_x(\alpha_i).
$$

$$
\begin{aligned}
{}^{i-1}T_{i}={}&
\underbrace{\begin{bmatrix}1&0&0&0\\0&1&0&0\\0&0&1&d_i\\0&0&0&1\end{bmatrix}}_{T_z(d_i)}
\underbrace{\begin{bmatrix}\cos\theta_i&-\sin\theta_i&0&0\\\sin\theta_i&\cos\theta_i&0&0\\0&0&1&0\\0&0&0&1\end{bmatrix}}_{R_z(\theta_i)}
\\[0.75em]
&{}\times
\underbrace{\begin{bmatrix}1&0&0&a_i\\0&1&0&0\\0&0&1&0\\0&0&0&1\end{bmatrix}}_{T_x(a_i)}
\underbrace{\begin{bmatrix}1&0&0&0\\0&\cos\alpha_i&-\sin\alpha_i&0\\0&\sin\alpha_i&\cos\alpha_i&0\\0&0&0&1\end{bmatrix}}_{R_x(\alpha_i)}.
\end{aligned}
$$

Multiply rows by columns as in M8. For example, the fourth column of $T_x(a_i)R_x(\alpha_i)$ is $\begin{bmatrix}a_i\\0\\0\\1\end{bmatrix}$. The first row of $R_z(\theta_i)$ gives $a_i\cos\theta_i$ in its top entry. The $z$ translation adds $d_i$ to the third entry. Multiplying the full product gives the matrix below.

$$
{}^{i-1}T_{i}=
\begin{bmatrix}
\cos\theta_i & -\sin\theta_i\cos\alpha_i & \sin\theta_i\sin\alpha_i & a_i\cos\theta_i\\
\sin\theta_i & \cos\theta_i\cos\alpha_i & -\cos\theta_i\sin\alpha_i & a_i\sin\theta_i\\
0 & \sin\alpha_i & \cos\alpha_i & d_i\\
0 & 0 & 0 & 1
\end{bmatrix}.
$$

The animations build the frame by right-multiplying local moves. For a coordinate calculation, $\bar p_{i-1}={}^{i-1}T_{i}\bar p_i$, the **rightmost factor acts first** on the column vector.

### Multiply the three rows

Take $q_1=q_2=q_3=0^\circ$. Use classroom lengths $\ell_1=150$, $\ell_2=430$, $\ell_3=430$ mm. In this model, $F_3$ sits at the elbow. The segment $\ell_3$ continues along $+z_3$ to tip $P$.

$$
{}^{0}T_{1}=\begin{bmatrix}1&0&0&0\\0&0&-1&0\\0&1&0&0\\0&0&0&1\end{bmatrix}
\quad {}^{1}T_{2}=\begin{bmatrix}1&0&0&430\\0&1&0&0\\0&0&1&150\\0&0&0&1\end{bmatrix}
\quad {}^{2}T_{3}=\begin{bmatrix}1&0&0&0\\0&0&1&0\\0&-1&0&0\\0&0&0&1\end{bmatrix}
$$
$$
{}^{0}T_{2}={}^{0}T_{1}\,{}^{1}T_{2}=\begin{bmatrix}1&0&0&430\\0&0&-1&-150\\0&1&0&0\\0&0&0&1\end{bmatrix}
\quad {}^{0}T_{3}=({}^{0}T_{2}){}^{2}T_{3}=\begin{bmatrix}1&0&0&430\\0&1&0&-150\\0&0&1&0\\0&0&0&1\end{bmatrix}.
$$

For column 4, row 2 of ${}^{0}T_{1}\,{}^{1}T_{2}$, calculate $0(430)+0(0)-1(150)+0(1)=-150$. The third column of $\,{}^{0}T_{3}$ points along $+z_0$. Another 430 mm along $z_3$ takes the tip from $(430,-150,0)$ to $(430,-150,430)$ mm. The tip transform is $\,{}^{0}T_{P}={}^{0}T_{1}\,{}^{1}T_{2}\,{}^{2}T_{3}\,T_z(430)$.

Select row 2 and step through both translations. Which arrows does the origin follow? Try row 3 and watch the axes turn with the origin fixed. Then select **Tip · F3 → P** to animate the last 430 mm along $z_3$.

<iframe :src="withBase('/interactive/spatial-fk/index.html?robot=puma&amp;lang=en')" title="PUMA 3R DH" loading="lazy" style="display:block;width:100%;height:680px;border:0"></iframe>

## 2. myCobot 280 M5

Find the two long links on our classroom arm. The two negative $a$ entries and twist pattern resemble those in Universal Robots' DH tables. Use the dimensions and joint offsets for the myCobot. The 280 M5 manual (p. 91) gives this standard DH table, with $\pm1.5708$ rad written as $\pm90^\circ$ here. [Elephant Robotics manual](https://download.elephantrobotics.com/us-website-content/myCobot-280/myCobot_280_M5_EN.pdf#page=91) · [Universal Robots DH tables](https://www.universal-robots.com/articles/ur/application-installation/dh-parameters-for-calculations-of-kinematics-and-dynamics)

| $i$ | $a_i$ (mm) | $\alpha_i$ | $d_i$ (mm) | $\theta_i$ |
|---|---:|---:|---:|---:|
| 1 | 0 | $+90^\circ$ | 131.22 | $q_1$ |
| 2 | −110.4 | 0 | 0 | $q_2-90^\circ$ |
| 3 | −96 | 0 | 0 | $q_3$ |
| 4 | 0 | $+90^\circ$ | 63.4 | $q_4-90^\circ$ |
| 5 | 0 | $-90^\circ$ | 75.05 | $q_5+90^\circ$ |
| 6 | 0 | 0 | 45.6 | $q_6$ |

### Read the offset, then build a row

The last column already includes the zero offset $\delta_i$: $\theta_i=q_i+\delta_i$. With $q_2=0^\circ$, row 2 turns $-90^\circ$ about local $z$, then goes $-110.4$ mm along the new $x$. Predict how the height of $F_2$ changes. The frame-building order stays $z$ then $x$.

$$
{}^{0}T_{1}=\begin{bmatrix}1&0&0&0\\0&0&-1&0\\0&1&0&131.22\\0&0&0&1\end{bmatrix}
\quad {}^{1}T_{2}=\begin{bmatrix}0&1&0&0\\-1&0&0&110.4\\0&0&1&0\\0&0&0&1\end{bmatrix}
$$
$$
{}^{0}T_{2}={}^{0}T_{1}\,{}^{1}T_{2}=\begin{bmatrix}0&1&0&0\\0&0&-1&0\\-1&0&0&241.62\\0&0&0&1\end{bmatrix}
\quad {}^{0}T_{6}={}^{0}T_{1}\,{}^{1}T_{2}\,{}^{2}T_{3}\,{}^{3}T_{4}\,{}^{4}T_{5}\,{}^{5}T_{6}=\begin{bmatrix}0&0&1&45.6\\-1&0&0&-63.4\\0&-1&0&412.67\\0&0&0&1\end{bmatrix}.
$$

With all joint inputs at zero, $F_2$ sits at $(0,0,241.62)$ mm. Column 4 of $\,{}^{0}T_{6}$ gives the flange origin. Column 3 gives its blue $z$ direction. For a fitted tool, append its flange-to-tool transform.

<iframe :src="withBase('/interactive/spatial-fk/index.html?robot=mycobot&amp;lang=en')" title="myCobot 280 M5 DH" loading="lazy" style="display:block;width:100%;height:680px;border:0"></iframe>

Tick **Show myCobot visual meshes** to see the manufacturer’s offset housings and flange move with the joint sliders. The viewer preserves the URDF mesh shapes and places each one at its corresponding DH hinge. The DH table still determines the frame and joint positions. **Download teaching MJCF** saves the separate simplified kinematic model in metres. [Official myCobot CAD drawings](https://docs.elephantrobotics.com/docs/mycobot_280_m5_en/3-FunctionsAndApplications/8.SupportingResources/8.2-ProductDrawings/) · [Official ROS visual model](https://github.com/elephantrobotics/mycobot_ros2/blob/humble/mycobot_description/urdf/mycobot_280_m5/mycobot_280_m5.urdf)

## Check your understanding

You do not need GeoGebra for this chapter. Explain what the DH parameters do, then use the viewer to read the **final TCP frame**: its origin and the directions of its three axes. Read them from the matrix first. Tick **Show TCP origin and axis directions** afterwards to check your reading. For these exercises, PUMA's TCP is at $P$ and myCobot's teaching TCP coincides with frame $F_6$. A physical gripper can add a tool offset.

### Recall the axes

1. Which option correctly matches $a_i,\alpha_i,d_i,\theta_i$ to the four DH operations?
   - A. Translate along $z$, rotate about $z$, translate along $x$, rotate about $x$.
   - B. Translate along $x$, rotate about $x$, translate along $z$, rotate about $z$.
   - C. Rotate about $x$, translate along $x$, rotate about $z$, translate along $z$.
   - D. Translate along $x$, rotate about $z$, translate along $z$, rotate about $x$.
2. Which axes give the joint rotation axis and the DH link direction, respectively?
   - A. $x$ and $y$.
   - B. $y$ and $z$.
   - C. $x$ and $z$.
   - D. $z$ and $x$.
3. Look at the gripper illustration in [M7, Section 4](./3d-homogeneous-transformations.md#_4-find-the-tag-relative-to-the-gripper). Which pair gives the tool’s approach axis and the axis parallel to the line joining its fingertips?
   - A. $+x_T$ and $+z_T$.
   - B. $+y_T$ and $+x_T$.
   - C. $+z_T$ and $+y_T$.
   - D. $+z_T$ and $+x_T$.
4. Set all six myCobot inputs to zero. If the line joining the gripper fingertips is parallel to the green TCP axis $y_T$, is that line **A. vertical** or **B. horizontal** relative to the floor?

### Read a myCobot pose

Use the [myCobot viewer](#read-the-offset-then-build-a-row). For each question, start at zero, then set the listed angles in degrees, in order from $q_1$ to $q_6$. Choose the matching TCP origin in mm and the directions of $(+x_T,+y_T,+z_T)$, in that order. In the base frame, $+x_0$ is forward, $-x_0$ back, $+y_0$ left, $-y_0$ right, $+z_0$ up and $-z_0$ down.

5. $q=(90, 0, 0, 0, 0, 0)$
   - A. $(45.6, -63.4, 412.67)$, $(-y_0, -z_0, +x_0)$
   - B. $(63.4, 45.6, 412.67)$, $(+x_0, -z_0, +y_0)$
   - C. $(63.4, 45.6, 412.67)$, $(+x_0, -y_0, -z_0)$
   - D. $(63.4, -45.6, 412.67)$, $(+x_0, -z_0, +y_0)$

6. $q=(0, 90, 0, 0, 0, 0)$
   - A. $(-281.45, -63.4, 176.82)$, $(+x_0, +y_0, +z_0)$
   - B. $(-171.05, -63.4, 287.22)$, $(-y_0, +x_0, +z_0)$
   - C. $(281.45, -63.4, 176.82)$, $(-y_0, +x_0, +z_0)$
   - D. $(-281.45, -63.4, 176.82)$, $(-y_0, +x_0, +z_0)$

7. $q=(0, 0, 90, 0, 0, 0)$
   - A. $(-171.05, -63.4, 287.22)$, $(-y_0, +x_0, +z_0)$
   - B. $(-171.05, -63.4, 287.22)$, $(-y_0, -z_0, +x_0)$
   - C. $(-281.45, -63.4, 176.82)$, $(-y_0, +x_0, +z_0)$
   - D. $(-171.05, 63.4, 287.22)$, $(-y_0, +x_0, +z_0)$

8. $q=(0, 0, 0, 0, 0, 90)$
   - A. $(63.4, 45.6, 412.67)$, $(+x_0, -z_0, +y_0)$
   - B. $(45.6, -63.4, 412.67)$, $(-y_0, -z_0, +x_0)$
   - C. $(45.6, -63.4, 412.67)$, $(-z_0, +y_0, +x_0)$
   - D. $(45.6, -63.4, 412.67)$, $(+z_0, -y_0, +x_0)$

### Four angle sets for one target

The next chapter starts with a desired pose and asks which joint angles reach it. In the [myCobot viewer](#read-the-offset-then-build-a-row), copy each row into **Paste joint angles (°)** and click **Apply angles**. Record the TCP origin **to the nearest millimetre** and its three axis directions. The target is $(100,120,130)$ mm, with $+x_T$ up, $+y_T$ left and $+z_T$ back.

| Question | Joint angles in order from q1 to q6 (°) |
|---:|---|
| 9 | `59.13, -47.74, -42.51, -89.75, 59.13, 90` |
| 10 | `59.13, -132.24, 41.02, 91.22, 120.87, -90` |
| 11 | `-160.14, 132.24, -41.02, -91.22, -19.86, -90` |
| 12 | `-160.14, 47.74, 42.51, 89.75, -160.14, 90` |

13. **Think:** What stays the same across questions 9–12? Compare the upper arm, elbow and wrist in the four poses. What changes while the tool keeps the same pose?

::: details Answers

1. B.
2. D.
3. C. In the M7 illustration, $+z_T$ points in the tool’s approach direction and $+y_T$ runs along the line joining the fingertips.
4. A. The TCP’s $+y_T$ points along $-z_0$, so the line joining the fingertips is vertical.
5. B. $(63.4, 45.6, 412.67)$, $(+x_0, -z_0, +y_0)$.
6. D. $(-281.45, -63.4, 176.82)$, $(-y_0, +x_0, +z_0)$.
7. A. $(-171.05, -63.4, 287.22)$, $(-y_0, +x_0, +z_0)$.
8. C. $(45.6, -63.4, 412.67)$, $(-z_0, +y_0, +x_0)$.

**9–12.** Each gives $(100,120,130)$ mm to the nearest millimetre. The TCP axes $(+x_T,+y_T,+z_T)$ point along $(+z_0,+y_0,-x_0)$.

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:0.65rem">
  <figure style="margin:0">
    <img :src="withBase('/robotics/m9/mycobot-ik-9.png')" alt="myCobot mesh pose for question 9" loading="lazy" style="display:block;width:100%;height:auto">
    <figcaption style="text-align:center">Question 9</figcaption>
  </figure>
  <figure style="margin:0">
    <img :src="withBase('/robotics/m9/mycobot-ik-10.png')" alt="myCobot mesh pose for question 10" loading="lazy" style="display:block;width:100%;height:auto">
    <figcaption style="text-align:center">Question 10</figcaption>
  </figure>
  <figure style="margin:0">
    <img :src="withBase('/robotics/m9/mycobot-ik-11.png')" alt="myCobot mesh pose for question 11" loading="lazy" style="display:block;width:100%;height:auto">
    <figcaption style="text-align:center">Question 11</figcaption>
  </figure>
  <figure style="margin:0">
    <img :src="withBase('/robotics/m9/mycobot-ik-12.png')" alt="myCobot mesh pose for question 12" loading="lazy" style="display:block;width:100%;height:auto">
    <figcaption style="text-align:center">Question 12</figcaption>
  </figure>
</div>

**13.** All four poses have the same TCP position and orientation. The base, elbow and wrist can take different configurations. For this target, the DH model gives eight angle sets within the viewer’s joint limits. In a static mesh check, six had no overlap between non-adjacent parts. The four shown above are examples from those six. The next chapter returns to these configurations when we discuss IK.

:::

## References

- Reza N. Jazar, *Robotics*. Printed p. 238, Table 5.3 for the 3R PUMA DH table. Printed p. 240, Fig. 5.5 for its frames. Printed p. 242, Eq. (5.5) for the standard DH product.
- Peter Corke, *Robotics, Vision and Control*, Python edition. Chapter 7 for the PUMA 560 background and the two DH conventions. [Book information](https://petercorke.com/rvc/robotics-vision-and-control-fundamental-algorithms-in-python/)

- The Robotics Toolbox supplies [PUMA 560 meshes](https://github.com/petercorke/robotics-toolbox-matlab/tree/master/data/meshes/UNIMATE/puma560) for the physical six-axis arm. The 3R viewer uses the textbook arm geometry, including its own third-frame placement and tip offset.

::: details Teacher reference | Six-axis PUMA 560 and modified DH

Corke's *Robotics, Vision and Control* (Python edition) uses standard DH for the complete six-axis PUMA 560 in Table 7.1 (p. 274) and Fig. 7.28a (p. 297). The table starts at $j=0$, uses metres and has zero angle offsets.

| $j$ | $a_j$ (m) | $\alpha_j$ | $d_j$ (m) | $\theta_j$ |
|---|---:|---:|---:|---:|
| 0 | 0 | $+90^\circ$ | 0.6718 | $q_0$ |
| 1 | 0.4318 | 0 | 0 | $q_1$ |
| 2 | 0.0203 | $-90^\circ$ | 0.1505 | $q_2$ |
| 3 | 0 | $+90^\circ$ | 0.4318 | $q_3$ |
| 4 | 0 | $-90^\circ$ | 0 | $q_4$ |
| 5 | 0 | 0 | 0 | $q_5$ |

$$
{}^{j}T_{j+1}^{\mathrm{SDH}}=R_z(q_j)T_z(d_j)T_x(a_j)R_x(\alpha_j)
$$
$$
{}^{j}T_{j+1}^{\mathrm{MDH}}=T_x(a_{j-1})R_x(\alpha_{j-1})R_z(q_j)T_z(d_j).
$$

The second formula is modified DH from §7.5.3, Eq. (7.8), p. 298. Its $x$ pair comes first and uses index $j-1$. Always read the formula with its table and choice of frames.

:::
