# 2D Constraints

::: info
Fusion 360 is feature-based and follows the logic of **mathematical geometry**. Coordinate-based applications such as AutoCAD and Rhino may record only the endpoints of a tangent line; if the circles move or change size, that line no longer remains tangent. A parametric modeller records the geometric **Tangent** relationship itself, so the line remains tangent when the circles change.
:::

[[TOC]]

## Constraint Tools

<img src="/media/2D constraints/image20210913091628458.png" alt="Fusion 360 2D constraints" />

### Horizontal/Vertical

Makes a selected line horizontal or vertical, or aligns two selected points horizontally or vertically.

<img src="/media/2D constraints/fusion12.gif" alt="Horizontal constraint" style="width:45%;" />
<img src="/media/2D constraints/fusion13.gif" alt="Vertical constraint" style="width:45%;" />

### Coincident

Constrains two points to the same location, or constrains a point onto a curve.

<img src="/media/2D constraints/fusion14.gif" alt="Coincident constraint" style="width:50%;" />

### Tangent

Makes a line or curve tangent to a circle or arc.

<img src="/media/2D constraints/fusion15.gif" alt="Tangent constraint" style="width:50%;" />

### Equal

Makes selected lines equal in length, or circles and arcs equal in radius. It is particularly useful for repeated screw holes: changing one diameter from M3 to M2 updates every hole linked by the constraint.

<img src="/media/2D constraints/fusion16.gif" alt="Equal constraint" style="width:50%;" />

### Parallel

Makes selected lines parallel.

<img src="/media/2D constraints/fusion17.gif" alt="Parallel constraint" style="width:50%;" />

### Perpendicular

Makes selected lines perpendicular.

<img src="/media/2D constraints/fusion18.gif" alt="Perpendicular constraint" style="width:50%;" />

### Fix/Unfix

Locks or unlocks a point, line or curve at its current position or size.

::: warning
Avoid this constraint whenever a meaningful geometric or dimensional constraint can be used instead.
:::

<img src="/media/2D constraints/fusion19.gif" alt="Fix and Unfix" style="width:50%;" />

### Midpoint

Constrains a point to the midpoint of a line, or aligns the midpoints of two or more lines.

<img src="/media/2D constraints/fusion110.gif" alt="Midpoint constraint" style="width:50%;" />

### Concentric

Places the centres of two circles, ellipses or arcs at the same point.

<img src="/media/2D constraints/fusion111.gif" alt="Concentric constraint" style="width:50%;" />

### Collinear

Places two or more line segments on the same infinite line.

<img src="/media/2D constraints/fusion112.gif" alt="Collinear constraint" style="width:50%;" />

### Symmetry

Makes selected geometry symmetrical about a selected centreline. Unlike `Mirror`, this constraint can be applied after both sides have already been drawn.

<img src="/media/2D constraints/fusion113.gif" alt="Symmetry constraint" style="width:50%;" />

### Curvature

Creates smooth curvature continuity where a spline meets another curve, line or arc. It is intended mainly for Bézier or spline curves.

<img src="/media/2D constraints/fusion114.gif" alt="Curvature constraint" style="width:50%;" />

## Exercises

### Exercise 1

<img src="/media/2D constraints/2dSketch9.gif" alt="Completed exercise 1" style="width:65%;" />

1. Press `L` and sketch the approximate outline.
   <img src="/media/2D constraints/2dSketch1.gif" alt="Approximate outline" style="width:50%;" />
2. Use Horizontal/Vertical or Perpendicular so that all relevant lines are horizontal or vertical.
   <img src="/media/2D constraints/2dSketch2.gif" alt="Applying horizontal and vertical constraints" style="width:50%;" />
3. Use Collinear to align the two feet.
   <img src="/media/2D constraints/2dSketch3.gif" alt="Aligning the feet" style="width:50%;" />
4. Use Equal to make the feet the same width.
   <img src="/media/2D constraints/2dSketch4.gif" alt="Making the feet equal" style="width:50%;" />
5. Press `D`; set the lower-left horizontal line to `20` and the short vertical line to `25`.
   <img src="/media/2D constraints/2dSketch5.gif" alt="Adding the first dimensions" style="width:50%;" />
6. Add the remaining dimensions shown and confirm that every line turns black.
   <img src="/media/2D constraints/2dSketch6.gif" alt="Fully dimensioning the outline" style="width:50%;" />
7. Press `C` and draw two circles. Align their centres horizontally and apply Equal to their diameters.

   > 💡 Fusion 360 does not require extra construction lines simply to position dimensions.

   <img src="/media/2D constraints/2dSketch7.gif" alt="Constraining the circles" style="width:50%;" />
8. Dimension the size and position of the circles.
   <img src="/media/2D constraints/2dSketch8.gif" alt="Dimensioning the circles" style="width:50%;" />
9. Press `S` and search for `Extrude`, or press `E` or `Q`, then extrude the profile by `10 mm`.
   <img src="/media/2D constraints/image-20230328093927930.png" alt="Extruded exercise 1" style="width:50%;" />

### Exercise 2

<img src="/media/2D constraints/2dSketch14.gif" alt="Completed exercise 2" style="width:70%;" />

1. Press `L` and use `S` to find `3-Point Arc`; sketch the approximate shape. Right-click to repeat the previous command.
   <img src="/media/2D constraints/2dSketch10.gif" alt="Sketching lines and arcs" style="width:50%;" />
2. Draw a centreline with `L`, then press `X` to make it construction geometry.
3. Apply Tangent wherever the arcs and lines meet.
   <img src="/media/2D constraints/2dSketch11.gif" alt="Applying tangent constraints" style="width:50%;" />
4. Apply Coincident between the lower-right arc centre and the horizontal line.
5. Select the matching objects and then the centreline with Symmetry to make the entire profile symmetrical.
   <img src="/media/2D constraints/2dSketch12.gif" alt="Applying symmetry" style="width:50%;" />
6. Draw two circles with `C`. Make them concentric with the two outer lobes and Equal to one another.
   <img src="/media/2D constraints/2dSketch13.gif" alt="Constraining the holes" style="width:50%;" />
7. Press `D`, add all dimensions and ensure every line is black.
   <img src="/media/2D constraints/2dSketch14.gif" alt="Fully constrained sketch" style="width:50%;" />
8. Extrude by `10 mm`.
   <img src="/media/2D constraints/image-20230328094324369.png" alt="Extruded exercise 2" style="width:50%;" />

### Exercise 3

<img src="/media/2D constraints/2dSketch21.gif" alt="Completed exercise 3" style="width:60%;" />

1. The part is symmetrical. Starting at the origin, sketch its approximate outer profile.
   <img src="/media/2D constraints/2dSketch15.gif" alt="Initial symmetrical outline" style="width:50%;" />
2. Apply Horizontal/Vertical or Perpendicular to all suitable edges. Align the last edge with Collinear if needed.
3. Draw a centreline through the origin and press `X` to make it construction geometry.
   <img src="/media/2D constraints/2dSketch16.gif" alt="Adding the centreline" style="width:50%;" />
4. Apply Symmetry to the vertical edges and Collinear to matching horizontal edges.
   <img src="/media/2D constraints/2dSketch17.gif" alt="Constraining the outline" style="width:50%;" />
5. Press `D` and add all dimensions. Some measurements must be defined between two selected points.
   <img src="/media/2D constraints/2dSketch18.gif" alt="Dimensioning the outline" style="width:50%;" />
6. Search for `Center Rectangle` and draw a `30 × 50 mm` rectangle whose top is 20 mm below the highest point.
   <img src="/media/2D constraints/2dSketch19.gif" alt="Adding the centre rectangle" style="width:50%;" />
7. Use `Center-to-Center Slot` to create the slot. Apply Symmetry and add its dimensions.
   <img src="/media/2D constraints/2dSketch20.gif" alt="Adding the slot" style="width:50%;" />
8. Extrude by `10 mm`.
   <img src="/media/2D constraints/image-20230328094729773.png" alt="Extruded exercise 3" style="zoom:40%;" />

### Exercises 4–6

Use Tangent, 3-Point Arc, Line and Circle.

#### Exercise 4
<img src="/media/2D constraints/image-20220308201351801.png" alt="Exercise 4 drawing" style="width:50%;" />
<img src="/media/2D constraints/image-20230328101818749.png" alt="Exercise 4 sketch" style="width:45%;" /><img src="/media/2D constraints/image-20230328101845204.png" alt="Exercise 4 model" style="width:45%;" />

#### Exercise 5
<img src="/media/2D constraints/image-20220308204627751.png" alt="Exercise 5 drawing" style="width:50%;" />
<img src="/media/2D constraints/image-20230328102541602.png" alt="Exercise 5 sketch" style="width:45%;" /><img src="/media/2D constraints/image-20230328102605141.png" alt="Exercise 5 model" style="width:45%;" />

#### Exercise 6
<img src="/media/2D constraints/image-20220308205155202.png" alt="Exercise 6 drawing" style="width:50%;" />
<img src="/media/2D constraints/image-20230328102813137.png" alt="Exercise 6 sketch" style="width:45%;" /><img src="/media/2D constraints/image-20230328102836635.png" alt="Exercise 6 model" style="width:45%;" />

### Exercises 7–9

Use Symmetry, Tangent, Center Rectangle, 3-Point Arc, Line and Circle.

#### Exercise 7
<img src="/media/2D constraints/image-20220309110038369.png" alt="Exercise 7" style="width:50%;" />

#### Exercise 8
<img src="/media/2D constraints/image-20220309102033227.png" alt="Exercise 8" style="width:50%;" />

Draw the shapes with Center Rectangle before extruding. Do not delete the original construction lines, because that would break their constraint relationships.

<img src="/media/2D constraints/image-20230328095210708.png" alt="Exercise 8 sketch" style="width:45%;" /><img src="/media/2D constraints/image-20230328095239958.png" alt="Exercise 8 model" style="width:45%;" />

#### Exercise 9
<img src="/media/2D constraints/image-20220311122325621.png" alt="Exercise 9" style="width:50%;" />

Either draw the `R10` quarter-circle in the sketch or add it to the solid afterwards with Fillet.

<img src="/media/2D constraints/image-20230328103051997.png" alt="Exercise 9 sketch" style="width:45%;" /><img src="/media/2D constraints/image-20230328103124797.png" alt="Exercise 9 model" style="width:45%;" />

**For the following exercises, draw complete circles and lines where practical. Avoid Trim and Fillet in the 2D sketch; applying them to the solid greatly reduces constraint errors.**

### Exercise 10
<img src="/media/2D constraints/image-20220308193820988.png" alt="Exercise 10 drawing" style="width:45%;" /><img src="/media/2D constraints/image-20230328100013625.png" alt="Exercise 10 model" style="width:45%;" />

### Exercise 11
<img src="/media/2D constraints/image-20220309105129862.png" alt="Exercise 11 drawing" style="width:50%;" />

> **Do not fillet corners in the 2D sketch; fully constrained black lines may become under-constrained blue lines again.**

<img src="/media/2D constraints/image-20230328100239034.png" alt="Exercise 11 sketch" style="width:45%;" /><img src="/media/2D constraints/image-20230328100311706.png" alt="Exercise 11 model" style="width:45%;" />

### Exercise 12
<img src="/media/2D constraints/image-20220309182914898.png" alt="Exercise 12 drawing" style="width:50%;" />

> **Avoid Trim in the 2D sketch because it can remove existing constraint relationships.**

<img src="/media/2D constraints/image-20230328101258927.png" alt="Exercise 12 sketch" style="width:45%;" /><img src="/media/2D constraints/image-20230328101421826.png" alt="Exercise 12 model" style="width:45%;" />

### Exercise 13
<img src="/media/2D constraints/image-20220310122246576.png" alt="Exercise 13 drawing" style="width:50%;" />

- Either draw the four arcs with `3-Point Arc` before extruding, or ignore them initially and add them to the solid with Fillet.

<img src="/media/2D constraints/image-20230328113209685.png" alt="Exercise 13 initial model" style="width:45%;" /><img src="/media/2D constraints/image-20230328113920796.png" alt="Exercise 13 fillets" style="width:45%;" />

### Exercise 14

**Harder problem:** both rounded areas are easier to add as 3D fillets.

<img src="/media/2D constraints/image-20220308203714210.png" alt="Exercise 14 drawing" style="width:50%;" />
<img src="/media/2D constraints/image-20230328114616781.png" alt="Exercise 14 step 1" style="width:45%;" /><img src="/media/2D constraints/image-20230328114659569.png" alt="Exercise 14 step 2" style="width:45%;" />
<img src="/media/2D constraints/image-20230328114924108.png" alt="Exercise 14 step 3" style="width:45%;" /><img src="/media/2D constraints/image-20230328115022317.png" alt="Exercise 14 result" style="width:45%;" />

### Exercise 15
<img src="/media/2D constraints/image-20220310124055307.png" alt="Exercise 15 drawing" style="width:50%;" />
<img src="/media/2D constraints/image-20230328115245008.png" alt="Exercise 15 step 1" style="width:45%;" /><img src="/media/2D constraints/image-20230328115329604.png" alt="Exercise 15 step 2" style="width:45%;" />
<img src="/media/2D constraints/image-20230328115444080.png" alt="Exercise 15 step 3" style="width:45%;" /><img src="/media/2D constraints/image-20230328115525667.png" alt="Exercise 15 step 4" style="width:45%;" />
<img src="/media/2D constraints/image-20230328115623826.png" alt="Exercise 15 result" style="width:50%;" />

> **Translation notice:** This English page was generated automatically by AI and has not yet been reviewed by a human. It will be checked and revised page by page when time permits.
