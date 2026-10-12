# Advanced 3D Drawing

Fusion 360 contains many modelling tools beyond basic sketches and extrusions. This chapter introduces several of the most useful ones.

[[TOC]]

## 1. Planes and Axes

Construction planes are frequently used to place sketches away from existing faces.

<img src="/media/Advance 3D drawing/fusion51.png" alt="Construction-plane tools" />

1. **Offset Plane:** creates a plane parallel to a selected face at a specified distance.
2. **Midplane:** creates a plane halfway between two faces, particularly useful for mirroring.
3. **Plane Through Two Edges / Plane Through Three Points:** defines a plane from existing geometry, often for splitting a solid.

### Exercise 1

<img src="/media/Advance 3D drawing/image-20220530162442507.png" alt="Angled-plane exercise" style="zoom:75%; border:3px solid #ccc;" />

1. Sketch the base in Front view.
   <img src="/media/Advance 3D drawing/image-20220530161248922.png" alt="Base sketch" style="zoom:50%;" />
2. Extrude it symmetrically by `65 mm`.
   <img src="/media/Advance 3D drawing/image-20220530161317601.png" alt="Symmetric base extrusion" style="zoom:50%;" />
3. Use `Plane at Angle` to create a plane at 30°.
   <img src="/media/Advance 3D drawing/fdahgjk.gif" alt="Creating a plane at 30 degrees" style="zoom:50%;" />
4. Sketch on the angled plane and extrude the feature.
   <img src="/media/Advance 3D drawing/image-20220530161842815.png" alt="Sketch on angled plane" style="zoom:50%;" />
   <img src="/media/Advance 3D drawing/fdahgjk1.gif" alt="Extruding the angled feature" style="zoom:50%;" />
5. Show `Sketch2` again and cut the hole down to the bottom as specified.
   <img src="/media/Advance 3D drawing/ex11.gif" alt="Cutting the final hole" style="zoom:50%;" />

### Exercise 2

Each grid square represents 10 × 10 mm.

<img src="/media/Advance 3D drawing/image-20220530164054092.png" alt="Three-point-plane exercise" style="zoom:67%;" />

1. On the front plane, sketch the rectangle and define the first sloping face.
   <img src="/media/Advance 3D drawing/image-20220530163256134.png" alt="First profile" style="zoom:50%;" />
2. Extrude the full profile by `40 mm`.
   <img src="/media/Advance 3D drawing/image-20220530163311299.png" alt="Extruded block" style="zoom:50%;" />
3. Sketch the second slope on the side face.
   <img src="/media/Advance 3D drawing/image-20220530163332181.png" alt="Second slope sketch" style="zoom:50%;" />
4. Show both sketches and create `Plane Through Three Points`.
   <img src="/media/Advance 3D drawing/fdahgjk2.gif" alt="Plane through three points" style="zoom:50%;" />
5. Use `Split Body`, then hide the plane and unwanted corner.
   <img src="/media/Advance 3D drawing/fdahgjk3.gif" alt="Splitting the block" style="zoom:50%;" />

## 2. Mirror and Pattern

Mirror and Pattern reproduce repeated features accurately and efficiently.

### Exercise 1

<img src="/media/Advance 3D drawing/image-20220601102151547.png" alt="Mirror and pattern exercise" style="zoom:80%; border:3px solid #ccc;" />

1. Sketch a `130 × 80 mm` centre rectangle on XY and extrude it `50 mm`.

   <img src="/media/Advance 3D drawing/image-20220601103016049.png" alt="Base rectangle" style="width:45%;" /><img src="/media/Advance 3D drawing/image-20220601103051915.png" alt="Base block" style="width:45%;" />

2. On top, sketch a `30 × 25 mm` rectangle and cut it `30 mm` deep.

   <img src="/media/Advance 3D drawing/image-20220601103301111.png" alt="Corner cut sketch" style="width:45%;" /><img src="/media/Advance 3D drawing/image-20220601103343233.png" alt="First corner cut" style="width:45%;" />

3. Run `Mirror`, choose `Feature`, select the cut and use the YZ plane.
4. Mirror again, selecting both the original cut and first Mirror feature, across XZ.

<img src="/media/Advance 3D drawing/fdahgjk4.gif" alt="First feature mirror" style="width:45%;" /><img src="/media/Advance 3D drawing/fdahgjk5.gif" alt="Second feature mirror" style="width:45%;" />

5. Press `H`, place a hole 15 and 12 mm from the two edges, set Extent to `All`, Hole Type to `Counterbore`, Tap Type to `Simple`, and use any drill point because it is through-all.
6. `4 HOLES Ø8 THRU ALL ⌴Ø18 ↧3` means four 8 mm through-holes with an 18 mm counterbore 3 mm deep.

<img src="/media/Advance 3D drawing/fdahgjk6.gif" alt="Creating the counterbored hole" style="width:45%;" /><img src="/media/Advance 3D drawing/image-20220601171701680.png" alt="Counterbore settings" style="width:45%;" />

7. Use `Rectangular Pattern` with type `Feature`, select the Hole feature, choose the two directions and set spacing to `100 mm` and `56 mm`.

<img src="/media/Advance 3D drawing/image-20220601173249910.png" alt="Rectangular-pattern setup" style="width:45%;" /><img src="/media/Advance 3D drawing/image-20220601173315711.png" alt="Four counterbored holes" style="width:45%;" />

8. Create the central circular opening either by sketching the semicircles and cutting them, or with Hole.

<img src="/media/Advance 3D drawing/image-20220601175838025.png" alt="Central opening" style="zoom:50%;" />

9. Create the final threaded hole 15 and 40 mm from the edges. Choose Simple hole, Tapped, the pointed drill tip, M12 × 1.5 and `Modeled` threads.

<img src="/media/Advance 3D drawing/image-20220601180411189.png" alt="M12 threaded-hole settings" style="zoom:50%;" />

10. Mirror the threaded hole across YZ; use `Optimized` as the Compute Option so the complete threaded feature is mirrored.

<img src="/media/Advance 3D drawing/image-20220601182653305.png" alt="Mirrored threaded hole" style="zoom:80%;" />

11. Sketch on the front and remove the specified region with Extrude.

<img src="/media/Advance 3D drawing/image-20220601181302659.png" alt="Front cut sketch" style="width:45%;" /><img src="/media/Advance 3D drawing/image-20220601181342549.png" alt="Front cut" style="width:45%;" />

12. Apply `2 mm` fillets to the specified edges.

<img src="/media/Advance 3D drawing/image-20220601181813753.png" alt="Selecting fillet edges" style="width:45%;" /><img src="/media/Advance 3D drawing/image-20220601181850640.png" alt="Completed exercise" style="width:45%;" />

## 3. Shell

Shell removes selected opening faces and gives the remaining solid a specified wall thickness, avoiding a separate offset body and Boolean subtraction.

<img src="/media/Advance 3D drawing/fusion55.gif" alt="Shell demonstration" style="zoom:33%;" />

### Exercise 1

<img src="/media/Advance 3D drawing/image-20220602115633509.png" alt="LEGO-style shell exercise" style="zoom:80%; border:3px solid #ccc;" />

::: details Hints
Create and extrude the base.

<img src="/media/Advance 3D drawing/image-20220602120548881.png" alt="Base sketch" style="width:45%;" /><img src="/media/Advance 3D drawing/image-20220602120046616.png" alt="Extruded base" style="width:45%;" />

Create one cylinder and use `Rectangular Pattern` to make eight.

<img src="/media/Advance 3D drawing/image-20220602120115590.png" alt="First stud" style="width:45%;" /><img src="/media/Advance 3D drawing/image-20220602120128374.png" alt="Stud pattern" style="width:45%;" />
<img src="/media/Advance 3D drawing/fdahgjk7.gif" alt="Shelling the block" style="width:46%;" />

Sketch the three lower cylinders from underneath. They stop 1.2 mm above the very bottom of the LEGO-style part.

<img src="/media/Advance 3D drawing/image-20220602120244112.png" alt="Lower cylinder sketch" style="width:45%;" /><img src="/media/Advance 3D drawing/image-20220602120309330.png" alt="Completed underside" style="width:45%;" />
:::

## 4. Loft

`Loft` joins profiles of different shapes and sizes. It is useful for transitions such as round-to-square ducts. Profiles can be connected directly or guided by rails/centre lines.

<img src="/media/Advance 3D drawing/fusion58.gif" alt="Loft demonstration" style="zoom:33%;" />

### Exercise 1

<img src="/media/Advance 3D drawing/image-20220602121449150.png" alt="Loft exercise drawing" style="width:45%;" /><img src="/media/Advance 3D drawing/image-20220602121522403.png" alt="Loft exercise result" style="width:45%;" />

1. On XY, draw a circle of radius `170 mm` and extrude it `40 mm`.

<img src="/media/Advance 3D drawing/image-20220602123652258.png" alt="Base circle" style="width:45%;" /><img src="/media/Advance 3D drawing/image-20220602123704727.png" alt="Base cylinder" style="width:45%;" />

2. Offset a plane `315 mm` from the cylinder top.
3. On it, draw a `170 mm`-diameter circle whose centre is `225 mm` from the origin.

<img src="/media/Advance 3D drawing/image-20220602123842630.png" alt="Offset plane" style="width:45%;" /><img src="/media/Advance 3D drawing/image-20220602123944252.png" alt="Upper circle" style="width:45%;" />

4. Loft between the upper circle and cylinder top, with no Rails.

<img src="/media/Advance 3D drawing/image-20220602123453774.png" alt="Lofted transition" style="zoom:45%;" />

5. Extrude the upper circle `40 mm`, then mirror the last two features.

<img src="/media/Advance 3D drawing/image-20220602134316999.png" alt="Upper cylinder" style="width:45%;" /><img src="/media/Advance 3D drawing/image-20220602134343597.png" alt="Mirrored branch" style="width:45%;" />

6. Shell the model inward by `2 mm`, selecting both upper circular faces and the bottom circle as openings.

<img src="/media/Advance 3D drawing/image-20220602134531662.png" alt="Shell openings" style="width:45%;" /><img src="/media/Advance 3D drawing/fdahgjk9.gif" alt="Shell settings" style="width:45%;" />
<img src="/media/Advance 3D drawing/fdahgjk8.gif" alt="Completed hollow branch" style="zoom:50%;" />

### Exercise 2

<img src="/media/Advance 3D drawing/image-20220606103313365.png" alt="Loft exercise 2" style="zoom:80%; border:3px solid #ccc;" />

::: details Hints
<img src="/media/Advance 3D drawing/%25E8%259E%25A2%25E5%25B9%2595%25E6%2588%25AA%25E5%259C%2596%25202025-02-19%2520%25E4%25B8%258B%25E5%258D%25882.58.28.png" alt="Exercise 2 hint 1" style="width:45%;" /><img src="/media/Advance 3D drawing/%25E8%259E%25A2%25E5%25B9%2595%25E6%2588%25AA%25E5%259C%2596%25202025-02-19%2520%25E4%25B8%258B%25E5%258D%25882.59.54.png" alt="Exercise 2 hint 2" style="width:45%;" />
<img src="/media/Advance 3D drawing/%25E8%259E%25A2%25E5%25B9%2595%25E6%2588%25AA%25E5%259C%2596%25202025-02-19%2520%25E4%25B8%258B%25E5%258D%25883.00.22.png" alt="Exercise 2 hint 3" style="width:45%;" />
:::

### Exercise 3

::: note
The drawing is dimensioned in inches. Search for `Change Active Units` and switch the design to inches.
:::

<img src="/media/Advance 3D drawing/fusion57.png" alt="Loft exercise 3" style="width:46%;" />

::: details Hints
<iframe width="560" height="315" src="https://www.youtube.com/embed/8TdObYcsQa0" title="Loft exercise video" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
:::

## 5. Revolve

Revolve is the CAD equivalent of turning on a lathe: a profile rotates around an axis to form a solid.

<img src="/media/Advance 3D drawing/fusion511.gif" alt="Revolve demonstration" style="zoom:33%;" />

### Exercise 1: Printed Bearing

Bearings are standard-sized components and often determine a design's dimensions. Large commercial bearings become expensive quickly. For low-speed, low-precision applications, a printed bearing can use readily available Ø4.5 mm stainless-steel balls.

<img src="/media/Advance 3D drawing/image-20220606110454114.png" alt="Printed bearing drawing" style="width:60%; border:3px solid #ccc;" />

1. On XZ, create a `6 × 6 mm` centre rectangle with its edge `20 mm` from the origin. The 20 mm radius gives a 40 mm bore. Add a Ø4.8 mm circle, a centreline and the two symmetric lines with a 0.5 mm gap.
2. Revolve the solid profile 360° about Z.

::: warning
If two Revolve commands appear, choose the blue solid command. The orange command creates only a surface.
:::

<img src="/media/Advance 3D drawing/image-20220606111438238.png" alt="Bearing race profile" style="width:45%;" /><img src="/media/Advance 3D drawing/image-20220606111511423.png" alt="Revolved bearing races" style="width:45%;" />

3. Sketch on XY. Press `P` to project two edges as points, add a centreline and draw a Ø4.8 mm circle.
4. Cut the ball channel with Extrude.

<img src="/media/Advance 3D drawing/image-20240223164414790.png" alt="Ball-channel geometry" style="width:30%;" />
<img src="/media/Advance 3D drawing/image-20220606112340758.png" alt="Channel sketch" style="width:45%;" /><img src="/media/Advance 3D drawing/image-20220606112408298.png" alt="Cut channel" style="width:45%;" />

5. Chamfer the four circular edges by `0.5 mm`.

<img src="/media/Advance 3D drawing/image-20220606112730659.png" alt="Chamfer selection" style="width:45%;" /><img src="/media/Advance 3D drawing/image-20220606112742341.png" alt="Chamfered races" style="width:45%;" />

6. Use `Sphere` to create a Ø4.5 mm ball at the origin.
7. Move it `23 mm` along X.

<img src="/media/Advance 3D drawing/image-20220606112915853.png" alt="Creating the ball" style="width:45%;" /><img src="/media/Advance 3D drawing/image-20220606112954437.png" alt="Positioning the ball" style="width:45%;" />

8. Use `Circular Pattern` to make 30 balls around the axis.

<img src="/media/Advance 3D drawing/image-20220606113233036.png" alt="Circular ball pattern" style="zoom:50%;" />

### Exercise 2

Model this common 8 mm linear bearing used in 3D printers.

<img src="/media/Advance 3D drawing/image-20220606113755190.png" alt="8 mm linear bearing drawing" style="width:45%;" /><img src="/media/Advance 3D drawing/image-20220606113808241.png" alt="Linear bearing model" style="width:45%;" />

## 6. Sweep

Sweep moves a profile along a path.

<img src="/media/Advance 3D drawing/fusion513.gif" alt="Sweep demonstration" style="zoom:33%;" />

### Exercise 1

<img src="/media/Advance 3D drawing/111_1.png" alt="Swept pipe drawing" style="width:80%;" />

1. On XZ, sketch the pipe centreline to the drawing dimensions.

<img src="/media/Advance 3D drawing/image-20220606115238379.png" alt="Pipe centreline" style="zoom:50%;" />

2. On YZ, sketch the Ø25 mm outside profile.

<img src="/media/Advance 3D drawing/image-20220606115320815.png" alt="Pipe profile plane" style="width:45%;" /><img src="/media/Advance 3D drawing/image-20220606115635556.png" alt="Pipe circle" style="width:45%;" />

3. Sweep the circle as Profile along the centreline Path.

<img src="/media/Advance 3D drawing/image-20220606115456955.png" alt="Swept solid pipe" style="zoom:50%;" />

4. Shell through both ends with `2.5 mm` wall thickness.

<img src="/media/Advance 3D drawing/image-20220606115738958.png" alt="Hollow pipe" style="zoom:50%;" />

5. On one end, sketch the Ø45 mm flange and extrude it `7.5 mm`.

<img src="/media/Advance 3D drawing/image-20220606115901801.png" alt="Flange sketch" style="width:45%;" /><img src="/media/Advance 3D drawing/image-20220606120041439.png" alt="Extruded flange" style="width:45%;" />

6. Sketch the six mounting holes on the flange.
7. Cut them with Extrude set to `To Object`, selecting the rear flange face.

<img src="/media/Advance 3D drawing/image-20220606120228464.png" alt="Flange-hole sketch" style="width:45%;" /><img src="/media/Advance 3D drawing/image-20220606120257088.png" alt="Cut flange holes" style="width:45%;" />

8. Repeat on the other end.

<img src="/media/Advance 3D drawing/image-20220606120421460.png" alt="Completed pipe" style="zoom:50%;" />

### Exercise 2

::: tip
This exercise requires `Plane Along Path`.

<img src="/media/Advance 3D drawing/Inkedfusion51_LI.jpg" alt="Plane Along Path" style="zoom:55%;" />
:::

<img src="/media/Advance 3D drawing/222_1.png" alt="Sweep exercise 2" style="width:80%;" />

## 7. Combined Exercise

This final problem combines several modelling tools.

### Exercise 1

<img src="/media/Advance 3D drawing/fusion517.png" alt="Combined modelling exercise" style="width:85%;" />

::: details Hints
<iframe width="560" height="315" src="https://www.youtube.com/embed/X-XfcftiMkY" title="Combined exercise video" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
:::

> **Translation notice:** This English page was generated automatically by AI and has not yet been reviewed by a human. It will be checked and revised page by page when time permits.
