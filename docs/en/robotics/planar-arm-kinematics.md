---
title: "Robot Arm Kinematics | Planar FK and IK"
---

<script setup>
import { withBase } from "vitepress"
import IkTriangle from '../../.vitepress/theme/IkTriangle.vue'
</script>

# Robot Arm Kinematics | Planar FK and IK

In the previous chapters, the gripper pose was given. Now imagine a robot arm on a table. If you turn its joints, where will the gripper go?

## Before you turn a joint

Look down on the arm from above the base. Base $+x_A$ points forwards, towards the top of the diagram, and $+y_A$ points left. Both joints rotate in the $xy$ plane, about axes parallel to the fixed $z$ axis. Positive $z$ points out of the diagram towards you. Point your right thumb along $+z$. Your fingers curl anticlockwise, which is the positive turn.

We draw each link’s local $+x$ from its joint towards the far end of the link. At $q_1=0^\circ$, the first link points along base $+x_A$. At $q_2=0^\circ$, the second link continues straight along the first link’s direction. This is the zero-angle line for the elbow. The green $+y$ axis is $90^\circ$ anticlockwise from local $+x$. A blue dot marks $+z$ coming out of the plane.

## 1. Forward kinematics (FK)

<strong>Forward kinematics (正向運動學)</strong> starts with the joint angles and finds the gripper’s position and direction. In the diagram, $A$ is the base, $B$ is the elbow and $T$ is the tool centre point (TCP).

::: tip Rotation and translation matrices

Use $R(\theta)$ to rotate anticlockwise by $\theta$ in the plane. Use $X(L)$ to translate by $L$ along the local $+x$ axis.

$$
R(\theta)=\begin{bmatrix}\cos\theta&-\sin\theta&0\\\sin\theta&\cos\theta&0\\0&0&1\end{bmatrix},\qquad
X(L)=\begin{bmatrix}1&0&L\\0&1&0\\0&0&1\end{bmatrix}.
$$

:::

### Start with one link

The first link is 2 units long. Set the shoulder angle $q_1$ to $+90^\circ$. Viewed from above, a positive angle turns anticlockwise. The first link points left along base $+y_A$, so its endpoint is $(0,2)$.

In the matrix product $R(q_1)X(L_1)$, $X(L_1)$ places the endpoint along the link’s local $+x$. The rotation expresses that offset in the base frame. Read the last column to find the endpoint.

$$
R(90^\circ)X(2)=
\begin{bmatrix}0&-1&0\\1&0&0\\0&0&1\end{bmatrix}
\begin{bmatrix}1&0&2\\0&1&0\\0&0&1\end{bmatrix}
=\begin{bmatrix}0&-1&0\\1&0&2\\0&0&1\end{bmatrix}.
$$

### Add the second link

The second link is 1 unit long. Set the elbow angle $q_2$ to $-90^\circ$. Measure it from the first link’s direction. The first link goes left 2 units along $+y_A$. The second turns clockwise from there and goes forwards 1 unit along $+x_A$. The tool point is at $(1,2)$ and its local $+x_T$ points forwards.

<iframe :src="withBase('/interactive/planar-arm/index.html?lang=en&amp;mode=fk')" title="Robot Arm Kinematics | Planar FK and IK — FK" style="display:block;width:100%;height:540px;border:0"></iframe>

Use **First link** to stop at the elbow. Then show **Both links** and move one joint at a time. Which slider keeps the elbow in the same place?

Press **Play X then R**. For each link, the rightmost $X(L)$ first puts the endpoint along the parent frame’s $+x$. Then $R(q)$ rotates that offset and its axes about the joint. For the second link, the parent frame is $B$.

Each link contributes a rotation and a translation. Follow $T\to B\to A$ as in M6. In this example the factors are $R(q_1)X(2)$ and $R(q_2)X(1)$.

$$
{}^AT_T={}^AT_B\,{}^BT_T
=\begin{bmatrix}0&-1&0\\1&0&2\\0&0&1\end{bmatrix}
\begin{bmatrix}0&1&0\\-1&0&-1\\0&0&1\end{bmatrix}
=\begin{bmatrix}1&0&1\\0&1&2\\0&0&1\end{bmatrix}.
$$

::: info FK formula

Use $q_1,q_2$ for the shoulder and elbow angles, and $L_1,L_2$ for the link lengths. Keep the same multiplication order $R(q_1)X(L_1)R(q_2)X(L_2)$.

$$
{}^AT_T =
\begin{bmatrix}
\cos(q_1+q_2)&-\sin(q_1+q_2)&L_1\cos q_1+L_2\cos(q_1+q_2)\\
\sin(q_1+q_2)& \cos(q_1+q_2)&L_1\sin q_1+L_2\sin(q_1+q_2)\\
0&0&1
\end{bmatrix}.
$$

The tool points at the total angle $q_1+q_2$. Read its position from the last column. The first link contributes the offset at heading $q_1$. The second adds the offset at heading $q_1+q_2$.

:::

::: details Multiply the matrices in SymPy

Declare the four quantities as symbols. Define $R(q)$ and $X(L)$ as $3\times3$ matrices, then multiply them with <code>*</code>. Apply <code>trigsimp</code> to each entry to combine the sine and cosine terms. When substituting angles, SymPy uses radians, so enter $90^\circ$ as <code>pi/2</code>.

```python
from sympy import Matrix, cos, sin, symbols, trigsimp, pi

q1, q2, L1, L2 = symbols("q1 q2 L1 L2", real=True)

def R(q):
    return Matrix([[cos(q), -sin(q), 0],
                   [sin(q),  cos(q), 0],
                   [0,       0,      1]])

def X(L):
    return Matrix([[1, 0, L],
                   [0, 1, 0],
                   [0, 0, 1]])

T_AT = R(q1) * X(L1) * R(q2) * X(L2)
T_AT = T_AT.applyfunc(trigsimp)
print(T_AT)

example = T_AT.subs({q1: pi/2, q2: -pi/2, L1: 2, L2: 1})
print(example)
```

The second printed matrix should be $\begin{bmatrix}1&0&1\\0&1&2\\0&0&1\end{bmatrix}$, the same result as the numerical example.

:::

::: tip Calculate in GeoGebra

Open [GeoGebra Calculator Suite](https://www.geogebra.org/calculator) and select **CAS**. Enter each line in a new row. Use `:=` to define functions and assign expressions.

Define the rotation and translation matrices as functions.

~~~text
R(θ) := {{cos(θ), -sin(θ), 0}, {sin(θ), cos(θ), 0}, {0, 0, 1}}
X(L) := {{1, 0, L}, {0, 1, 0}, {0, 0, 1}}
~~~

Multiply the matrices using the joint angles and link lengths.

~~~text
m := R(q_1) * X(L_1) * R(q_2) * X(L_2)
Simplify(m)
~~~

Substitute the example values. The angle `pi/2` is 90°.

~~~text
Substitute(m, {q_1 = pi/2, q_2 = -pi/2, L_1 = 2, L_2 = 1})
~~~

The result should be $\begin{bmatrix}1&0&1\\0&1&2\\0&0&1\end{bmatrix}$. Read the last column to check that the tool is at $(1,2)$.

[GeoGebra function guide](https://geogebra.github.io/docs/manual/en/CAS_View/) · [Matrix input](https://geogebra.github.io/docs/manual/en/Matrices/) · [Substitute](https://geogebra.github.io/docs/manual/en/commands/Substitute/)

:::


## 2. Inverse kinematics (IK)

<strong>Inverse kinematics (逆向運動學)</strong> starts with a target. With the same links, which joint angles place the tool point at $(1,2)$?

The elbow must be 2 units from the base and 1 unit from the target. Draw two circles with those radii, one centred at the base and one at the target. Each intersection gives a possible elbow.

<iframe :src="withBase('/interactive/planar-arm/index.html?lang=en&amp;mode=ik')" title="Robot Arm Kinematics | Planar FK and IK — IK" style="display:block;width:100%;height:540px;border:0"></iframe>

Drag the target and compare the two coloured arms. Can you find both angle pairs without measuring them on the diagram?

### Calculate the two solutions

Draw the triangle from the base to the elbow to the target. Its sides are $L_1$, $L_2$ and $d$, the distance from the base to the target.

<IkTriangle lang="en" />

Let $\beta$ be the inside angle at the elbow. The side opposite $\beta$ is $d$. Apply the cosine rule:

$$
 d^2=L_1^2+L_2^2-2L_1L_2\cos\beta.
$$

The joint angle $q_2$ is measured from the straight continuation of the first link. Therefore $\beta=180^\circ-|q_2|$. Since cosine is even,

$$
\cos\beta=\cos(180^\circ-|q_2|)=-\cos q_2.
$$

Substitute this into the cosine rule. The two minus signs give a plus:

$$
\begin{aligned}
d^2&=L_1^2+L_2^2-2L_1L_2(-\cos q_2)\\
&=L_1^2+L_2^2+2L_1L_2\cos q_2.
\end{aligned}
$$

For $(x,y)=(1,2)$ and $(L_1,L_2)=(2,1)$, first find $d^2$.

$$
\begin{aligned}
d^2&=1^2+2^2\\
&=5.
\end{aligned}
$$

Substitute the link lengths and $d^2$ into the cosine rule result.

$$
\begin{aligned}
5&=2^2+1^2+2(2)(1)\cos q_2\\
5&=4+1+4\cos q_2\\
0&=4\cos q_2\\
\cos q_2&=0.
\end{aligned}
$$

The elbow can turn either way.

$$
q_2=+90^\circ \quad \text{or} \quad q_2=-90^\circ.
$$

Now find the shoulder angle. The line from the base to the target makes $\phi=\tan^{-1}(2/1)\approx63.43^\circ$ with base $+x$. Use the cosine rule again to find the angle $\alpha$ between that line and the first link:

$$
\cos\alpha=\frac{L_1^2+d^2-L_2^2}{2L_1d}
=\frac{4+5-1}{4\sqrt5}=\frac{2}{\sqrt5},
\qquad \alpha\approx26.57^\circ.
$$

The two elbow positions lie on opposite sides of the line to the target. For $q_2=+90^\circ$, $q_1=\phi-\alpha\approx36.87^\circ$. For $q_2=-90^\circ$, $q_1=\phi+\alpha=90^\circ$. Substitute both pairs into the FK equations: each gives $(x,y)=(1,2)$, but the tool axes point in different directions.

::: info IK formula

For a reachable target $(x,y)$ with $d>0$, calculate

$$
\begin{aligned}
d&=\sqrt{x^2+y^2},\\
C&=\frac{d^2-L_1^2-L_2^2}{2L_1L_2},\\
\phi&=\operatorname{atan2}(y,x),\\
\alpha&=\cos^{-1}\left(\frac{L_1^2+d^2-L_2^2}{2L_1d}\right).
\end{aligned}
$$

The two branches are

$$
\begin{aligned}
(q_1,q_2)&=(\phi-\alpha,\ \cos^{-1}C),\\
(q_1,q_2)&=(\phi+\alpha,\ -\cos^{-1}C).
\end{aligned}
$$

The function $\operatorname{atan2}(y,x)$ gives the target bearing in the correct quadrant. If $|C|>1$, the target is outside the reachable range. If $d=0$ and $L_1=L_2$, the arm can fold back with $q_2=180^\circ$ and any $q_1$.

:::

::: tip Calculate IK in GeoGebra

Open [GeoGebra Calculator Suite](https://www.geogebra.org/calculator) and select **CAS**. Enter each line in a new row. Use the same symbols as the IK formula above. Leave the target coordinates and link lengths symbolic for now.

~~~text
d := sqrt(x_t^2 + y_t^2)
C := (d^2 - L_1^2 - L_2^2) / (2*L_1*L_2)
φ := atan2(y_t, x_t)
α := acos((L_1^2 + d^2 - L_2^2) / (2*L_1*d))
sol := {{φ-α, acos(C)}, {φ+α, -acos(C)}}
~~~

Each row of `sol` gives one pair $(q_1,q_2)$ in radians. For the target $(1,2)$ and link lengths 2 and 1, substitute the values and convert to degrees.

~~~text
Numeric(Substitute(sol, {x_t = 1, y_t = 2, L_1 = 2, L_2 = 1}) * 180/pi)
~~~

The pairs should be approximately $(36.87^\circ,90^\circ)$ and $(90^\circ,-90^\circ)$. Check either pair by substituting its angles into the FK position equations.

:::

::: tip Reachable range

The target’s distance from the base must be between 1 and 3 units for this ideal arm. At either limit the two solutions meet. Try a target inside the inner limit or beyond the outer limit.

:::

This planar two-joint position problem is the deepest IK calculation in this course. We will not calculate IK for a 3D arm.

## Practise FK and IK

For questions 1 and 2, use the FK formula or multiply $R(q_1)X(L_1)R(q_2)X(L_2)$ one factor at a time. Give $\,{}^AT_T$ and read the tool position from its last column. For questions 3 and 4, use the cosine rule to find both IK angle pairs, then check them with FK.

1. $L_1=3$, $L_2=2$, $q_1=0^\circ$, $q_2=90^\circ$.
2. $L_1=1$, $L_2=2$, $q_1=90^\circ$, $q_2=90^\circ$.
3. $L_1=2$, $L_2=1$; the target is $(2,2)$. Find both $(q_1,q_2)$ pairs.

4. $L_1=3$, $L_2=2$; the target is $(3,1)$. Find both $(q_1,q_2)$ pairs. Can the shoulder angle be negative?

::: details Answers

1. $q_1+q_2=90^\circ$. The first link goes 3 units along base $+x$ and the second goes 2 units along base $+y$.
   $$
   {}^AT_T=\begin{bmatrix}0&-1&3\\1&0&2\\0&0&1\end{bmatrix}.
   $$
   The tool is at $(3,2)$.
2. $q_1+q_2=180^\circ$. The first link goes 1 unit along base $+y$ and the second goes 2 units along base $-x$.
   $$
   {}^AT_T=\begin{bmatrix}-1&0&-2\\0&-1&1\\0&0&1\end{bmatrix}.
   $$
   The tool is at $(-2,1)$.
3. $d^2=2^2+2^2=8$, so $\cos q_2=(8-4-1)/4=0.75$ and $q_2\approx\pm41.41^\circ$. Here $\phi=\tan^{-1}(2/2)=45^\circ$ and $\alpha=\cos^{-1}(11/(4\sqrt8))\approx13.52^\circ$. The pairs are approximately $(31.48^\circ,41.41^\circ)$ and $(58.52^\circ,-41.41^\circ)$. Both give $(x,y)=(2,2)$ when substituted into FK.

4. $d^2=3^2+1^2=10$. The cosine rule gives $\cos q_2=(10-9-4)/12=-0.25$, so $q_2\approx\pm104.48^\circ$. The target bearing is $\phi\approx18.43^\circ$ and $\alpha=\cos^{-1}(15/(6\sqrt{10}))\approx37.76^\circ$. The pairs are $(-19.33^\circ,104.48^\circ)$ and $(56.20^\circ,-104.48^\circ)$. The first shoulder angle is negative. Substituting both pairs into FK gives $(3,1)$.

:::

[Interactive reference: Kinemat](https://k.sengchon.com/kinematics)
