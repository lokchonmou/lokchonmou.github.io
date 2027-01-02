---
title: Vectors and coordinates
---

<script setup>
import VectorLab from '../../zh/robotics/VectorLab.vue'
import { withBase } from 'vitepress'
</script>

# Vectors and coordinates (向量與座標)

You want a robot to move from A to B. “Go 5 metres” tells it how far to go. It also needs to know which way to go. A <strong><u>displacement vector (位移向量)</u></strong> gives both pieces of information in one arrow.

In this lesson, drag arrows to see what changes. Add and subtract vectors, then look at a vector in 3D. Use the dot product (點積) to see how much force acts in the line of motion. Use the cross product (叉積) to find a direction at right angles to two arrows. <strong><u>Predict first, then use the diagram to check.</u></strong>

## 1. From A to B

Drag the <strong><u>blue arrow</u></strong> to move both A and B. Then drag just the small dot at B one square to the right. Compare the components, unit vector and length in the two cases.

<VectorLab mode="displacement" locale="en" />

The blue arrow shows <strong><u>displacement (位移)</u></strong>. Its magnitude (模) is the straight-line distance from A to B. The orange lines show its horizontal and vertical components (水平及垂直分量). Start at $A(1,1)$ and end at $B(4,5)$. <strong><u>Subtract the start from the end.</u></strong> The result is 3 m right and 4 m up.

$$
\begin{aligned}
\overrightarrow{AB} &= \begin{bmatrix}4-1\\5-1\end{bmatrix} = \begin{bmatrix}3\\4\end{bmatrix} \\
\lvert\overrightarrow{AB}\rvert &= \sqrt{3^2+4^2} = 5\,\mathrm{m}
\end{aligned}
$$

::: tip Think about it 🤔
Reset the diagram and drag the blue arrow one square to the right. Both points move. Do the displacement and straight-line distance change?
:::

::: details Good to know | Scalars, unit vectors and the zero vector

- A <strong>scalar (純量)</strong> has a value, such as time (時間) or volume (體積). A <strong>vector (向量)</strong> has a size and a direction, such as displacement or force (力).
  - Mass (質量) is a scalar, such as 2 kg. Weight (重量) is the force of gravity on an object. Near Earth’s surface it points toward Earth’s centre. We measure it in newtons (牛頓，N).
  - Speed (速率) might be 5 m/s. Velocity (速度) also tells you which way, such as 5 m/s east.
  - The <strong>5 m</strong> in the diagram is a scalar. It is the straight-line distance from A to B.
  - We use <strong>single bars</strong> for both. Around a number, they give its <strong>absolute value (絕對值)</strong>, such as $\lvert-5\rvert=5$. Around a vector, they give its <strong>magnitude (模)</strong>, or length, such as $\lvert\overrightarrow{AB}\rvert=5\,\mathrm m$.
- A <strong>unit vector (單位向量)</strong> has length 1. We often mark it with a hat (帽號), as in $\hat{u}$. Divide $\begin{bmatrix}3\\4\end{bmatrix}$ by 5 to get $\begin{bmatrix}3/5\\4/5\end{bmatrix}$, which points the same way.
- The <strong>zero vector (零向量)</strong> has length 0 and no set direction. Drag A onto B to get the displacement $\begin{bmatrix}0\\0\end{bmatrix}$.

:::

::: details Good to know | When a point and a vector use the same numbers

A point (座標點) such as $P(3,4)$ answers “Where is it?” A vector such as $\begin{bmatrix}3\\4\end{bmatrix}$ can answer “How far right and how far up?” Those numbers match here because the <strong><u>position vector (位置向量)</u></strong> $\overrightarrow{OP}$ starts at the origin (原點). Some books also write vectors as $(3,4)$. Here we write points as $P(3,4)$ and use column vectors for vector components.

A <strong><u>free vector (自由向量)</u></strong> can slide without changing its length or direction. Move $A(1,1)$ and $B(4,5)$ one square right to $A'(2,1)$ and $B'(5,5)$. The displacement is still $\begin{bmatrix}3\\4\end{bmatrix}$. If you move just B one square right from its original place, the displacement becomes $\begin{bmatrix}4\\4\end{bmatrix}$. Moving P while O stays fixed also changes $\overrightarrow{OP}$.

:::

::: info Different ways to write a vector

You can write a vector with an arrow, $\vec{v}$, or in bold, $\mathbf v$.

| Form | Same vector |
| --- | --- |
| Column vector (直欄向量), square brackets (方括號) | $\begin{bmatrix}3\\2\\4\end{bmatrix}$ |
| Column vector, round brackets (小括號) | $\begin{pmatrix}3\\2\\4\end{pmatrix}$ |
| Basis expansion (基底寫法) | $3\mathbf i+2\mathbf j+4\mathbf k$ |

The vectors $\mathbf i,\mathbf j,\mathbf k$ point along the positive $x,y,z$ axes. The three forms agree when the basis and the order of the components are the same. <strong><u>We use square brackets</u></strong> in this course. The same form will help when we learn matrix multiplication (矩陣乘法).

:::

## 2. Join two moves

Choose **Add** (加法). The green dashed arrow starts at the tip of the blue arrow. The orange arrow shows where you end up after both moves.

<VectorLab mode="arithmetic" locale="en" />

::: tip From A to B | End minus start

Let $\vec{a}=\overrightarrow{OA}$ and $\vec{b}=\overrightarrow{OB}$. Going from O to A and then to B takes you to the same place as going straight from O to B.

$$
\overrightarrow{OA}+\overrightarrow{AB}=\overrightarrow{OB}
\quad\Longrightarrow\quad
\overrightarrow{AB}=\vec{b}-\vec{a}.
$$

Choose **Subtract** (減法) to see $\vec{a}-\vec{b}=\overrightarrow{BA}$. The orange arrow points from B to A.

:::

| Operation | What to look for | Check with the starting values |
| --- | --- | --- |
| Vector addition (向量加法) | Put the tail of the second arrow at the tip of the first. | $\begin{bmatrix}2\\1\end{bmatrix}+\begin{bmatrix}-1\\2\end{bmatrix}=\begin{bmatrix}1\\3\end{bmatrix}$ |
| Vector subtraction (向量減法) | For $\vec{a}-\vec{b}$, draw from the tip of $\vec{b}$ to the tip of $\vec{a}$. | $\begin{bmatrix}2\\1\end{bmatrix}-\begin{bmatrix}-1\\2\end{bmatrix}=\begin{bmatrix}3\\-1\end{bmatrix}$ |
| Scalar multiplication (純量乘法) | A positive number keeps the direction. A negative number flips it. | $-2\begin{bmatrix}2\\1\end{bmatrix}=\begin{bmatrix}-4\\-2\end{bmatrix}$ |

::: tip Think about it 🤔
Choose **Scale** (純量乘法). Change $k$ from $+1$ to $-1$. Compare $+\vec{a}$ and $-\vec{a}$. What stays the same and what changes: length, direction or components?
:::

::: details Good to know | Parallel vectors and points on one line

<figure class="vector-diagram">
  <svg viewBox="0 0 420 156" role="img" aria-label="Blue and green arrows lie on two parallel lines.">
    <defs>
      <marker id="parallel-blue" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0 0L7 3.5L0 7Z" fill="#2873c8" />
      </marker>
      <marker id="parallel-green" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0 0L7 3.5L0 7Z" fill="#008167" />
      </marker>
    </defs>
    <path class="vector-diagram-axis" d="M24 110L204 20 M160 143L406 20" stroke-dasharray="4 4" />
    <path d="M48 98L144 50" fill="none" stroke="#2873c8" stroke-width="3" marker-end="url(#parallel-blue)" />
    <path d="M184 131L376 35" fill="none" stroke="#008167" stroke-width="3" marker-end="url(#parallel-green)" />
    <g class="vector-diagram-labels">
      <text x="89" y="67">a</text><text x="270" y="74">b</text>
    </g>
  </svg>
  <figcaption>The arrows point the same way on two different lines.</figcaption>
</figure>

Two non-zero vectors are <strong><u>parallel (平行)</u></strong> when they point the same way or in opposite directions. Here $\vec{a}=\begin{bmatrix}2\\1\end{bmatrix}$ and $\vec{b}=\begin{bmatrix}4\\2\end{bmatrix}$. Since $\vec{b}=2\vec{a}$, they are parallel.

<figure class="vector-diagram">
  <svg viewBox="0 0 420 156" role="img" aria-label="A, B and C lie on the same line. AC is twice as long as AB.">
    <path class="vector-diagram-axis" d="M53 142L325 6" stroke-dasharray="4 4" />
    <path d="M89 124L281 28" stroke="#008167" stroke-width="5" />
    <path d="M89 124L185 76" stroke="#2873c8" stroke-width="5" />
    <circle cx="89" cy="124" r="4" fill="#2873c8" />
    <circle cx="185" cy="76" r="4" fill="#2873c8" />
    <circle cx="281" cy="28" r="4" fill="#008167" />
    <g class="vector-diagram-labels">
      <text x="89" y="145" text-anchor="middle">A(0, 0)</text>
      <text x="204" y="94">B(2, 1)</text>
      <text x="296" y="49">C(4, 2)</text>
    </g>
  </svg>
  <figcaption>The arrows from A to B and from A to C follow the same line.</figcaption>
</figure>

Points are <strong><u>collinear (共線)</u></strong> when they lie on one straight line. From A to B, move 2 right and 1 up. From A to C, move 4 right and 2 up. Both start at A and $\overrightarrow{AC}=2\overrightarrow{AB}$, so A, B and C lie on the same line.

:::

## 3. Read 2D and 3D coordinates

The <strong><u>standard basis (標準基底)</u></strong> uses $\mathbf i,\mathbf j,\mathbf k$ along the positive $x,y,z$ axes. The vector $\begin{bmatrix}3\\2\\4\end{bmatrix}$ means 3 units along $x$, 2 along $y$ and 4 along $z$.

Drag the view to turn it. Click **Top view: xy** to see where P sits above the grid. Click **Side view** to see the dashed orange line rise by 4 units.

<iframe class="vector-space-frame" :src="withBase('/interactive/vector-3d/index.html?lang=en')" title="Turn a 3D coordinate diagram with a grid in the xy plane" loading="lazy"></iframe>

To find the magnitude, square the components, add them and take the square root: $\sqrt{3^2+2^2+4^2}=\sqrt{29}$.

## 4. Get started with GeoGebra Calculator Suite

Use [GeoGebra Calculator Suite](https://www.geogebra.org/calculator) for this course. Open the mode selector at the top and choose **CAS** for the calculations below. CAS can keep an expression in symbolic form. Choose **Graphing** to see arrows on the coordinate grid, or **3D** to view them in space.

<img :src="withBase('/robotics/geogebra-m1/cas-vector-en.webp')" alt="GeoGebra Calculator Suite desktop, CAS selected, showing the vector u with components 2, 1, 3" style="display: block; width: 45%; height: auto; margin-inline: auto;">

The top selector shows CAS. The input row is below the algebra results. The screenshot shows the result after entering `u := (2, 1, 3)`.

### Use the GeoGebra keyboard

Click the input row to show the on-screen keyboard. Open **#&¬** to find the vector template and cross-product key. Open **123** for the ordinary multiplication key.

<div style="display: flex; justify-content: center; align-items: flex-start; gap: 4%;">
  <figure style="width: 45%; margin: 0;">
    <svg viewBox="340 1060 1360 450" role="img" aria-label="Vector template and cross-product keys circled in red on the #&¬ keyboard" style="display: block; width: 100%; height: auto;">
      <image :href="withBase('/robotics/geogebra-m1/keyboard-symbols.jpg')" width="2024" height="1510" />
      <circle cx="592" cy="1368" r="37" fill="none" stroke="#e21b2d" stroke-width="7" />
      <circle cx="1292" cy="1192" r="37" fill="none" stroke="#e21b2d" stroke-width="7" />
    </svg>
    <figcaption style="font-size: 0.85rem;">**#&¬** · The left circle marks the vector template. The right circle marks the cross-product key.</figcaption>
  </figure>
  <figure style="width: 45%; margin: 0;">
    <svg viewBox="340 1060 1360 450" role="img" aria-label="Multiplication key circled in red on the 123 keyboard" style="display: block; width: 100%; height: auto;">
      <image :href="withBase('/robotics/geogebra-m1/keyboard-numbers.jpg')" width="2024" height="1510" />
      <circle cx="1445" cy="1192" r="37" fill="none" stroke="#e21b2d" stroke-width="7" />
    </svg>
    <figcaption style="font-size: 0.85rem;">**123** · The circle marks the multiplication key.</figcaption>
  </figure>
</div>

To enter a column vector, select the circled vector template and fill its entries from top to bottom. Add a row if you need a third component. You can also type the coordinates as shown below. For the dot product of vectors in CAS, use the ordinary multiplication key **×** between the two vectors. For the cross product, use **⊗** on the symbols keyboard or the `Cross` command.

::: tip Enter vectors in GeoGebra

1. Select **CAS**. Click the input row.
2. Type each line and press **Enter** before typing the next one.

```text
u := (2, 1)
v := (-1, 3)
u + v
u - v
2 * u
```

The results are $(1,4)$, $(3,-2)$ and $(4,2)$. Each pair gives the horizontal and vertical components. In CAS, use `:=` to name an expression. For three components, enter a triple such as `w := (2, 1, 3)`.

To draw an arrow in **Graphing**, enter `Vector((0, 0), (2, 1))`. The two points give the start and end of the arrow. Use `Vector((0, 0, 0), (2, 1, 3))` in **3D**. In the graphing views, a coordinate pair or triple on its own can create a point. Use `Vector` when you need an arrow.

Try `sqrt(2^2 + 1^2)` in CAS to find the length of $u$. Predict the result before pressing Enter.
:::

### Set up Exam Mode

Use the installed **Calculator Suite desktop app** for this step. Save your work first. The web app cannot lock down the device for an exam.

1. Open **Main Menu** and select **Exam Mode**.
2. In **Start Exam**, select **GeoGebra Calculator Suite** if that is the mode your teacher has approved. Other entries are for specific exam rules.
3. Select **Start** when instructed. Read the on-screen instructions. Exam Mode restricts access to other resources and may use full screen.
4. When the teacher ends the test, use the app's exit or end-exam control and follow the confirmation. Check the exam status before leaving.

<div style="display: flex; justify-content: center; align-items: flex-start; gap: 4%;">
  <img :src="withBase('/robotics/geogebra-m1/exam-menu-en.webp')" alt="GeoGebra desktop Main Menu with Exam Mode visible" style="display: block; width: 45%; height: auto; ">
  <img :src="withBase('/robotics/geogebra-m1/exam-setup-en.webp')" alt="Start Exam dialog with GeoGebra Calculator Suite selected and Start and Cancel buttons" style="display: block; width: 45%; height: auto; ">
</div>

::: tip Practise the setup

Open **Main Menu → Exam Mode** and locate the **Start Exam** screen. Select **Cancel** to return to your work. Start a practice exam only when your teacher asks you to. Available options can vary by platform and app version. If the menu item is missing, check the installed app and your school's instructions.

[GeoGebra Exam Mode help](https://help.geogebra.org/hc/en-us/articles/10469645779229-Exam-Mode) · [GeoGebra on Tests](https://www.geogebra.org/exam)
:::

## 5. Dot product (點積) | Can we multiply two vectors?

We can add and subtract vectors. We can also multiply a vector by a number. How can we multiply <strong><u>two vectors</u></strong>? One way is the dot product. It gives a scalar.

### What is a dot product?

::: info Dot product (點積)

<strong><u>Multiply matching components, then add the results.</u></strong>

$$
\begin{aligned}
\text{2D:}\quad \vec{a}\cdot\vec{b} &= a_xb_x+a_yb_y \\
\text{3D:}\quad \vec{a}\cdot\vec{b} &= a_xb_x+a_yb_y+a_zb_z
\end{aligned}
$$

If both vectors are non-zero, we can also use the angle between the vectors (向量夾角), $\theta$.

$$
\vec{a}\cdot\vec{b}=\lvert\vec{a}\rvert\,\lvert\vec{b}\rvert\cos\theta.
$$

:::

### One physics question, two ways to solve it

A rope pulls a cart at <strong>$30^\circ$ above the ground</strong>. The cart moves 3 m to the right on level ground. The pulling force (拉力) has size $4\sqrt{3}\,\mathrm N$. How much work does the force do (做功)?

<figure class="vector-diagram pulling-diagram">
  <svg viewBox="0 0 420 235" role="img" aria-label="A cart moves 3 metres right. The pulling force points 30 degrees up. The orange dashed lines show its components.">
    <defs>
      <marker id="pull-force-head" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0 0L7 3.5L0 7Z" fill="#2873c8" />
      </marker>
      <marker id="pull-motion-head" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0 0L7 3.5L0 7Z" fill="#008167" />
      </marker>
    </defs>
    <path class="vector-diagram-axis" d="M30 183H390" />
    <rect x="59" y="128" width="94" height="37" rx="5" fill="#788799" />
    <circle cx="80" cy="174" r="9" fill="#536172" />
    <circle cx="131" cy="174" r="9" fill="#536172" />
    <path d="M153 128H288V50" fill="none" stroke="#c45a13" stroke-width="2" stroke-dasharray="5 4" />
    <path d="M153 128L288 50" fill="none" stroke="#2873c8" stroke-width="3" marker-end="url(#pull-force-head)" />
    <path d="M195 128A42 42 0 0 0 189.37 107" fill="none" stroke="#c45a13" stroke-width="1.5" />
    <path d="M153 204H288" fill="none" stroke="#008167" stroke-width="3" marker-end="url(#pull-motion-head)" />
    <g class="vector-diagram-labels">
      <text x="215" y="59">Force F</text>
      <text x="199" y="118">30°</text>
      <text x="205" y="149">Horizontal</text>
      <text x="298" y="93">Vertical</text>
      <text x="195" y="224">Motion: 3 m</text>
    </g>
  </svg>
  <figcaption>Blue shows the pulling force. Orange shows its horizontal and vertical parts. Green shows the motion.</figcaption>
</figure>

**Use force components.** Use $\cos30^\circ$ to find the horizontal part of the force. The cart moves along the ground, so multiply that part by 3 m.

$$
F_x=4\sqrt{3}\cos 30^\circ=6\,\mathrm N,
\qquad W=6\times3=18\,\mathrm J.
$$

**Use vectors.** Write force and displacement in the same $x,y$ coordinates. The vertical part of the force is $4\sqrt{3}\sin30^\circ=2\sqrt{3}\,\mathrm N$. The vertical part of the displacement is 0. The dot product gives the same answer.

$$
W=\vec{F}\cdot\vec{d}=
\begin{bmatrix}6\\2\sqrt{3}\end{bmatrix}\cdot
\begin{bmatrix}3\\0\end{bmatrix}
=6(3)+2\sqrt{3}(0)=18\,\mathrm J.
$$

### Projection (投影) | Drop the tip of the arrow onto a line

Look at the cart diagram. Draw a line from the tip of the blue arrow straight down to the horizontal line. The two lines meet at a right angle. That meeting point is the foot of the perpendicular (垂足). The orange part from the arrow’s start to that point is the force’s <strong><u>projection along the cart’s motion</u></strong>.

Here it points right, so the projection is $+6\,\mathrm N$. If it points left, the value is negative. If the meeting point is at the start, the value is zero. We call this a signed projection (帶符號投影).

In the interactive diagram, blue shows the force and the green unit vector $\hat{u}$ shows the positive direction. The grey dashed line runs from the force arrow’s tip to the direction line. Orange shows the projection. Since $\hat{u}$ has length 1, $\vec{F}\cdot\hat{u}$ gives the force component in N. Multiply by the 3 m moved in that direction to find the work in J.

::: tip Think about it 🤔
What will happen to the orange line if the force is at a right angle to the motion? Predict first, then click **Perpendicular** (垂直).
:::

<VectorLab mode="projection" locale="en" />

::: details Further reading | Why are components helpful in 3D?

**1. Start with a flat mirror.** The mirror lies in the $xy$ plane. The blue arrow shows a force $\vec{F}=\begin{bmatrix}-2\\-3\\-1\end{bmatrix}\,\mathrm N$ pushing into the mirror at an angle. <strong><u>Will the mirror break?</u></strong> For this exercise, it breaks if the part of the force pressing straight into the mirror is greater than 2 N.

<iframe class="vector-space-frame" :src="withBase('/interactive/vector-3d/index.html?mode=mirror&amp;lang=en')" title="3D diagram of a force pushing on a flat or tilted mirror" loading="lazy"></iframe>

When the mirror is flat, the $z$ component is $-1\,\mathrm N$. That means **1 N presses into the mirror**. It stays whole.

**2. Raise and tilt the mirror.** Click **2. Raise and tilt**. The force stays the same. The green <strong><u>unit normal vector (單位法線向量)</u></strong> $\hat n$ is one unit long and points straight out of the mirror. It tells us which way the mirror faces. When the mirror was flat, its normal was $\hat z$.

The orange arrow shows the part of the force along the normal. <strong><u>Use the dot product to find it directly from the components.</u></strong>

$$
\vec{F}\cdot\hat{n}
=\begin{bmatrix}-2\\-3\\-1\end{bmatrix}\cdot\begin{bmatrix}0\\3/5\\4/5\end{bmatrix}
=(-2)(0)+(-3)(3/5)+(-1)(4/5)=-2.6\,\mathrm N.
$$

The minus sign means the force presses into the mirror, opposite to $\hat n$. **2.6 N is greater than 2 N, so the tilted mirror breaks in this exercise.**

**3. Push along the mirror.** Click **3. Push along the mirror**. The blue force arrow lies in the mirror’s plane and makes a $90^\circ$ angle with the green normal. The dot product is $\vec F\cdot\hat n=\lvert\vec F\rvert\cos90^\circ=0$.

**0 N presses into the mirror.** The force acts along the surface, so the mirror stays whole in this exercise.

:::

## 6. Cross product (叉積) | Find a direction at right angles

The dot product gives a scalar. The cross product $\vec{a}\times\vec{b}$ gives <strong><u>a new vector</u></strong>. When the two arrows form a plane, their cross product is perpendicular (垂直) to that plane.

- **Direction.** Use the <strong><u>right-hand rule (右手定則)</u></strong>. Point your right index finger along $\vec{a}$ and your middle finger toward $\vec{b}$. Your thumb points along $\vec{a}\times\vec{b}$. Try $+x$ with your index finger and $+y$ with your middle finger. Your thumb points to $+z$.
- **Length.** It equals the area of the parallelogram (平行四邊形) formed by the two arrows. Parallel arrows, or a zero vector, give zero area and a zero cross product.

::: info Cross product in components

$$
\vec{a}\times\vec{b} =
\begin{bmatrix}
 a_yb_z-a_zb_y \\
 a_zb_x-a_xb_z \\
 a_xb_y-a_yb_x
\end{bmatrix}.
$$

:::

Red is $\vec{a}$, green is $\vec{b}$, and blue is their cross product. The shaded part shows the area. At first, $\vec{a}$ points along $+x$ and $\vec{b}$ along $+y$. **Drag an arrow tip** to change a vector. **Drag an empty part** to turn the view. Click **Lift a** to see what happens when the plane tilts.

<iframe class="vector-space-frame cross-product-frame" :src="withBase('/interactive/vector-3d/index.html?mode=cross&amp;lang=en')" title="Drag two vectors to explore their cross product in 3D" loading="lazy"></iframe>

::: tip Think about it 🤔
Use your right hand to predict whether the blue arrow points to $+z$ or $-z$. Click **Swap a and b**. Does the direction change? Does the length change? Then click **Make parallel** and look at the area and the cross product.
:::

## 7. Calculate dot and cross products in GeoGebra

Predict the type of each result before calculating. Use **CAS** for the commands below. Enter one line at a time.

::: tip Calculate in GeoGebra | Dot product

```text
u := (2, 1, 3)
v := (0, 2, 1)
Dot(u, v)
```

In CAS, you can also enter `u * v` using the **×** key on the 123 keyboard. GeoGebra evaluates the product of these vectors as the dot product. The result is $5$. Check it by hand with $2(0)+1(2)+3(1)=5$. `Dot` also accepts two-component vectors.

:::

::: tip Calculate in GeoGebra | Cross product

Use the **⊗** key on the #&¬ keyboard between `u` and `v`, or enter `Cross(u, v)`. Swap the vectors to check the direction.

```text
Cross(u, v)
Cross(v, u)
```

The results are $(-5,-2,4)$ and $(5,2,-4)$. They point in opposite directions. For two-component inputs, GeoGebra's `Cross` returns the $z$ component of the cross product. Use three components to obtain the full 3D vector.

If you have already used the names $u$ and $v$ in your work, edit their values or open a new worksheet after saving. You can also enter `Dot((2, 1, 3), (0, 2, 1))` or `Cross((2, 1, 3), (0, 2, 1))` directly.

:::

## 8. Practice

### Multiple-choice questions (概念選擇題)

Pick one answer for each question. Try to explain your choice in one sentence.

1. **Position and displacement.** Move A and B two squares to the right. What happens?
   - A. Both positions and the displacement change.
   - B. Both positions change. $\overrightarrow{AB}$ stays the same.
   - C. Both positions stay the same. The displacement gets longer.
   - D. The displacement keeps its length and reverses direction.
2. **Unit vector.** The length of $\vec{a}$ is 5. What do you get when you divide it by 5?
   - A. A vector of length 1 in the opposite direction.
   - B. A vector of length 5 in the same direction.
   - C. The scalar 1.
   - D. A vector of length 1 in the same direction.
3. **End minus start.** Let $\vec{a}=\overrightarrow{OA}$ and $\vec{b}=\overrightarrow{OB}$. Which expression goes from B to A?
   - A. $\vec{a}-\vec{b}$
   - B. $\vec{b}-\vec{a}$
   - C. $\vec{a}+\vec{b}$
   - D. $-\vec{a}-\vec{b}$
4. **Dot product and work.** A cart moves right. A rope pulls it up and to the left. What is true of the work done by the rope?
   - A. It is positive because part of the force points up.
   - B. It is zero because the cart does not move up.
   - C. It is negative because the horizontal force points against the motion.
   - D. It is positive because the cart moves.
5. **Cross product direction.** A non-zero cross product $\vec{a}\times\vec{b}$ points along $+z$. What happens if you swap the two vectors?
   - A. It still points along $+z$, with the same length.
   - B. It points along $-z$, with the same length.
   - C. It points along $-z$, with twice the length.
   - D. It becomes the zero vector.
6. **Dot product and cross product.** Two non-zero vectors point in the same direction. Which is true?
   - A. Both products are zero.
   - B. The dot product is zero and the cross product is a non-zero vector.
   - C. The dot product is positive and the cross product is a non-zero vector.
   - D. The dot product is positive and the cross product is the zero vector.

::: details Multiple-choice answers

1. **B.** Both points move by the same amount. End minus start stays the same.
2. **D.** Dividing by a positive number keeps the direction. The length becomes 1.
3. **A.** For B to A, subtract B’s position vector from A’s.
4. **C.** The part of the force along the motion is negative. The work is negative too.
5. **B.** Swapping the order multiplies the cross product by $-1$. It changes direction and keeps its length.
6. **D.** The angle is zero, so the dot product is the product of the lengths. The two arrows form zero area, so the cross product is the zero vector.

:::

### Check with GeoGebra

There are three questions in each group. Predict the result, use GeoGebra to check it, then explain what it means. Use CAS and the commands in Sections 4 and 7. For a cross product, also swap the order.

#### A. Displacement and magnitude

1. $A(-2,1)$ and $B(1,5)$. Find $\overrightarrow{AB}$ and its length.
2. $A(3,-2)$ and $B(-1,1)$. Find $\overrightarrow{AB}$ and its length.
3. $A(1,2,3)$ and $B(3,1,5)$. Find $\overrightarrow{AB}$ and its length.

#### B. Add, subtract and scale

For each question, find $\vec a+\vec b$, $\vec a-\vec b$ and $2\vec a$.

4. $\vec a=\begin{bmatrix}2\\-1\end{bmatrix}$, $\vec b=\begin{bmatrix}-3\\4\end{bmatrix}$.
5. $\vec a=\begin{bmatrix}-1\\3\end{bmatrix}$, $\vec b=\begin{bmatrix}4\\2\end{bmatrix}$.
6. $\vec a=\begin{bmatrix}1\\-2\\3\end{bmatrix}$, $\vec b=\begin{bmatrix}2\\1\\-1\end{bmatrix}$.

#### C. Dot product

7. $\vec F=\begin{bmatrix}5\\12\end{bmatrix}\,\mathrm N$, $\vec d=\begin{bmatrix}0\\2\end{bmatrix}\,\mathrm m$. Find the work and identify the force component that does work.
8. Find $\vec a\cdot\vec b$ for $\vec a=\begin{bmatrix}3\\-2\end{bmatrix}$ and $\vec b=\begin{bmatrix}4\\6\end{bmatrix}$. What does the result tell you about the angle?
9. Find $\vec a\cdot\vec b$ for $\vec a=\begin{bmatrix}1\\2\\-3\end{bmatrix}$ and $\vec b=\begin{bmatrix}2\\-1\\2\end{bmatrix}$. Is the angle acute or obtuse?

#### D. Cross product

10. $\vec a=\begin{bmatrix}2\\0\\1\end{bmatrix}$, $\vec b=\begin{bmatrix}0\\2\\0\end{bmatrix}$. Find $\vec a\times\vec b$ and $\vec b\times\vec a$.
11. $\vec a=\begin{bmatrix}1\\2\\0\end{bmatrix}$, $\vec b=\begin{bmatrix}0\\1\\3\end{bmatrix}$. Find both orders and compare their lengths.
12. $\vec a=\begin{bmatrix}2\\-1\\3\end{bmatrix}$, $\vec b=\begin{bmatrix}4\\-2\\6\end{bmatrix}$. Find both orders. Explain the result using the area of the parallelogram.

::: details GeoGebra check answers

1. $(3,4)$, length $5$.
2. $(-4,3)$, length $5$.
3. $(2,-1,2)$, length $3$.
4. Sum $(-1,3)$, difference $(5,-5)$, $2\vec a=(4,-2)$.
5. Sum $(3,5)$, difference $(-5,1)$, $2\vec a=(-2,6)$.
6. Sum $(3,-1,2)$, difference $(-1,-3,4)$, $2\vec a=(2,-4,6)$.
7. $24\,\mathrm J$. Only the $y$ component contributes.
8. $0$. The two non-zero vectors are perpendicular, so the angle is $90^\circ$.
9. $-6$. The angle is obtuse.
10. $(-2,0,4)$ and $(2,0,-4)$.
11. $(6,-3,1)$ and $(-6,3,-1)$. Both have length $\sqrt{46}$.
12. Both are $(0,0,0)$. The vectors are parallel, so the area is zero.

:::

<style>
.vp-doc .vector-diagram { margin: 1rem auto; text-align: center; }
.vp-doc .vector-diagram svg { display: block; width: min(100%, 370px); margin: auto; }
.vector-diagram-axis { fill: none; stroke: var(--vp-c-text-2); stroke-width: 1.5; }
.vector-diagram-labels { fill: var(--vp-c-text-1); font-size: 14px; }
.vp-doc .pulling-diagram svg { width: min(100%, 480px); }
.vp-doc .vector-diagram figcaption { color: var(--vp-c-text-2); font-size: 0.9rem; }
.vp-doc .vector-space-frame {
  display: block;
  width: 100%;
  height: clamp(340px, 64vw, 470px);
  margin: 1rem 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
}
.vp-doc .cross-product-frame { height: clamp(410px, 72vw, 520px); }
</style>
