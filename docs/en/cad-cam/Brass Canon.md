# Brass Cannon

This chapter models a traditional brass cannon. Course time and available machinery may prevent us from manufacturing it on a lathe and milling machine, but the CAD exercise preserves the machining workflow and prepares you for future CNC work.

<img src="/media/Brass Canon/1111.gif" alt="Completed cannon model" style="width:50%;" />

::: info
<a href="/media/Brass Canon/brass_cannon_Drawing_v52.pdf" target="_blank">Open the dimensioned PDF drawing</a>
:::

::: details Older video tutorial
<iframe style="display:block; margin:0 auto;" width="50%" height="500" src="https://www.youtube.com/embed/Udv2dhx0yJI" title="Brass cannon tutorial" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
:::

## Step 1: Cannon Body

1. Create and activate a component named `cannon body`.
2. Create a sketch and draw the three rectangles and circle forming the front portion of the profile.
3. Open `Change Parameters` and create `stepSize = 1.5 mm` for later adjustment.
4. Search for `Revolve`, select the upper half of the profile and revolve it 360° around the X-axis.

::: warning
Feature-based applications such as Fusion 360 can become very slow when a single 2D sketch contains too much geometry and too many interdependent constraints. Divide a complicated profile among several sketches.
:::

<img src="/media/Brass Canon/Untitled 0.png" alt="Initial cannon profile" style="width:45%;" /> <img src="/media/Brass Canon/Untitled%201.png" alt="Profile dimensions" style="width:45%;" />
<img src="/media/Brass Canon/Untitled%203.png" alt="Revolve setup" style="width:45%;" /><img src="/media/Brass Canon/Untitled%202.png" alt="First revolved feature" style="width:45%;" />

Create another sketch inside `cannon body`. Press `P` to project the existing body, continue the profile to the drawing dimensions, then revolve the new region 360° around the X-axis.

<img src="/media/Brass Canon/Untitled%201.png" alt="Cannon reference profile" style="width:50%;" />
<img src="/media/Brass Canon/Untitled%204.png" alt="Second profile" style="width:45%;" /> <img src="/media/Brass Canon/Untitled%205.png" alt="Second revolve" style="width:45%;" />

Create `cannonBodyHole = 8 mm` in `Change Parameters` and continue modelling the bore and stepped profile.

<img src="/media/Brass Canon/Untitled%206.png" alt="Bore profile" style="width:45%;" /> <img src="/media/Brass Canon/Untitled%207.png" alt="Bore dimension" style="width:45%;" />
<img src="/media/Brass Canon/Untitled%208.png" alt="Cutting the bore" style="width:45%;" /> <img src="/media/Brass Canon/Untitled%209.png" alt="Cannon bore" style="width:45%;" />

Continue from the PDF dimensions. Draw curved sections with `3-Point Arc`, defining their start point, endpoint and radius.

<img src="/media/Brass Canon/Untitled%206.png" alt="Body reference" style="width:46%;" />
<img src="/media/Brass Canon/Untitled%2010.png" alt="Arc profile" style="width:45%;" /> <img src="/media/Brass Canon/Untitled%2011.png" alt="Completed cannon body" style="width:45%;" />

## Step 2: Trunnion Pin

1. Create and activate a component named `pin`.
2. Show the original sketch under `cannon body` and hide the cannon body.
3. Create a sketch and press `P` to project the circle from the **original sketch**.

::: tip
Project the original sketch, not the solid edge, because the solid edge does not provide the circle's centre point.
:::

4. Create `baseWidth = 21 mm`.
5. Press `E`, choose `Symmetric`, and extrude to `baseWidth`.

<img src="/media/Brass Canon/Untitled%2012.png" alt="Projecting the pin circle" style="width:45%;" /><img src="/media/Brass Canon/Untitled%2013.png" alt="Pin profile" style="width:45%;" />
<img src="/media/Brass Canon/Untitled%2014.png" alt="Symmetric pin extrusion" style="width:45%;" /><img src="/media/Brass Canon/Untitled%2015.png" alt="Central pin" style="width:45%;" />

Create `braceHole = 6 mm`. Sketch a circle on one side and extrude it `8.5 mm`. Mirror that extrusion across the world XZ plane. Press `J` and connect `pin` to `cannon body` with a Revolute joint.

<img src="/media/Brass Canon/Untitled%2013.png" alt="Pin reference" style="zoom:33%;" />
<img src="/media/Brass Canon/Untitled%2016.png" alt="Extended pin ends" style="width:45%;" /><img src="/media/Brass Canon/Untitled%2017.png" alt="Pin-to-body joint" style="width:45%;" />

## Step 3: Braces

Create and activate `brace`. Sketch on the outer end of the pin, project its circle and draw the complete support to the dimensions in the PDF.

<img src="/media/Brass Canon/Untitled%2018.png" alt="Brace sketch plane" style="width:35%;" />
<img src="/media/Brass Canon/Untitled%2019.png" alt="Brace profile" style="width:45%;" />
<img src="/media/Brass Canon/Untitled%2020.png" alt="Dimensioned brace" style="width:45%;" />

Extrude by `8 mm` and apply fillets. On the bottom, sketch a point 20 mm from the edge. Use `Hole` to create a straight, threaded M4 hole with `8 mm` depth, following the remaining settings shown.

<img src="/media/Brass Canon/Untitled%2021.png" alt="Extruded brace" style="width:45%;" /><img src="/media/Brass Canon/Untitled%2022.png" alt="Hole location" style="width:45%;" />
<img src="/media/Brass Canon/Untitled%2023.png" alt="Threaded-hole settings" style="width:46%;" />

Reactivate the top level, copy and paste the brace, then attach the second brace to the pin with a Revolute joint. The brace is 8 mm thick while the pin projects 8.5 mm, so a 0.5 mm projection is intentional.

<img src="/media/Brass Canon/Untitled%2024.png" alt="Second brace" style="width:45%;" /><img src="/media/Brass Canon/Untitled%2025.png" alt="Two braces jointed" style="width:45%;" />

## Step 4: Base

Reactivate the top level, create and activate `base`, then sketch on the XY plane or underneath a brace. Follow the PDF. Most rounded corners can be added later; however, the central R4.5 circle does not form a single line with the two lines offset by 8 mm, so construct that transition in the sketch with TTR (tangent–tangent–radius).

<img src="/media/Brass Canon/Untitled%2026.png" alt="Base sketch plane" style="width:45%;" /><img src="/media/Brass Canon/Untitled%2027.png" alt="Base profile" style="width:45%;" />

Extrude the regions and add the fillets. Press `J` and rigid-joint the base to one brace.

<img src="/media/Brass Canon/cannon2.gif" alt="Base assembly" style="width:46%;" />

## Step 5: Spindle

At the top level, create and activate a component named `spinder` (spindle). Sketch on the XY plane or under `base`. Press `P` to project the two 4 mm holes and draw a symmetrical `40 × 7.8 mm` rectangle. Extrude it symmetrically by `7.8 mm`, then sketch and extrude the `12.5 mm` and `7.8 mm` circular sections.

<img src="/media/Brass Canon/Untitled%2028.png" alt="Spindle projections" style="width:45%;" /><img src="/media/Brass Canon/Untitled%2029.png" alt="Spindle rectangle" style="width:45%;" />
<img src="/media/Brass Canon/Untitled%2030.png" alt="Symmetric spindle extrusion" style="width:45%;" /><img src="/media/Brass Canon/Untitled%2031.png" alt="Circular spindle section" style="width:45%;" />
<img src="/media/Brass Canon/Untitled%2032.png" alt="Completed spindle body" style="width:45%;" />

Create a sketch on the outer face and place or project a point. Use `Hole` to create the counterbored threaded hole shown. Mirror the extrusion and hole features across the world XZ plane, then rigid-joint the spindle to the earlier assembly.

<img src="/media/Brass Canon/Untitled%2028.png" alt="Spindle reference" style="width:45%;" /><img src="/media/Brass Canon/Untitled%2033.png" alt="Hole centre" style="width:45%;" />
<img src="/media/Brass Canon/Untitled%2034.png" alt="Counterbored threaded hole" style="width:45%;" /><img src="/media/Brass Canon/Untitled%2035.png" alt="Mirrored spindle features" style="width:45%;" />
<img src="/media/Brass Canon/Untitled%2036.png" alt="Spindle rigid joint" style="width:45%;" />

## Step 6: Wheels

At the top level, create and activate `wheel`. Create a sketch and project the centre point of the spindle. Draw four concentric circles of `8 mm`, `13 mm`, `54 mm` and `64 mm` diameter. Do **not** project the spindle circle itself, because it is 7.8 mm rather than 8 mm.

<img src="/media/Brass Canon/Untitled%2037.png" alt="Wheel sketch plane" style="width:45%;" /><img src="/media/Brass Canon/Untitled%2038.png" alt="Wheel circles" style="width:45%;" />

Following the PDF, extrude the wheel sections symmetrically by `8 mm` and `6 mm`.

<img src="/media/Brass Canon/Untitled%2039.png" alt="First wheel extrusion" style="width:45%;" /><img src="/media/Brass Canon/Untitled%2040.png" alt="Second wheel extrusion" style="width:45%;" />

Sketch and cut one opening, then use `Circular Pattern` to repeat it around the wheel.

<img src="/media/Brass Canon/Untitled%2041.png" alt="Single wheel opening" style="width:45%;" /><img src="/media/Brass Canon/Untitled%2042.png" alt="Circular wheel pattern" style="width:45%;" />

Copy and paste the wheel, then attach both wheels with Revolute joints.

<img src="/media/Brass Canon/1111%201.gif" alt="Completed wheeled cannon" style="zoom:50%;" />

<div style="text-align:center;"><h2>Complete!</h2></div>

> **Translation notice:** This English page was generated automatically by AI and has not yet been reviewed by a human. It will be checked and revised page by page when time permits.
