# Basic Drawing

This chapter introduces basic 3D parts built mainly from 2D sketches. You will practise combining sketches on different faces to form a complete model, followed by several exercises.

[[TOC]]

## 1. Bracket

<a href="/media/Basic Drawing/image20210913110350355.png" target="_blank"><img src="/media/Basic Drawing/image20210913110350355.png" alt="Bracket drawing" style="width:70%;" /></a>

### Step 1

1. Press `S` to open the command search.
2. Search for `New Component` and create a component.

<img src="/media/Basic Drawing/fusion41.gif" alt="Creating a component" style="width:50%;" />

### Step 2

1. Use `New Sketch` to create a 2D sketch on the XZ plane.

<img src="/media/Basic Drawing/fusion42.gif" alt="Creating a sketch on the XZ plane" style="width:50%;" />

2. Press `C` and `R` to create circles and rectangles.

::: tip
Press `D` to add dimensions.
:::

<img src="/media/Basic Drawing/fusion43.png" alt="Initial bracket sketch" style="width:50%;" />

3. Apply 2D constraints to make the rectangle tangent and fully constrained, then draw the remaining geometry to the specified dimensions.

<img src="/media/Basic Drawing/fusion44.gif" alt="Constraining the sketch" style="width:45%;" />
<img src="/media/Basic Drawing/fusion45.png" alt="Dimensioned bracket sketch" style="width:45%;" />

4. Press `E` and extrude the profile by `32.5 mm`. A symmetric extrusion is recommended because it simplifies work on the opposite face, although it is not essential.

<img src="/media/Basic Drawing/fusion46.gif" alt="Extruding the bracket" style="width:50%;" />

### Step 3

1. Create a sketch on the right-hand face.

<img src="/media/Basic Drawing/fusion47.gif" alt="Sketch on the right face" style="width:50%;" />

2. Draw a centreline and a circle to the specified dimensions.
3. Press `X` to turn the centreline into construction geometry.
4. Create the sloping sides in either of two ways:
   1. Draw one side and use `Mirror`; or
   2. Draw both sides approximately, then apply the Symmetry constraint.

<img src="/media/Basic Drawing/fusion48.gif" alt="Drawing one sloping side" style="width:45%;" /><img src="/media/Basic Drawing/fusion49.gif" alt="Constraining the sloping sides" style="width:45%;" />

5. Press `E`, select the regions to remove and use `To Object` with the rear face as the extent.

<img src="/media/Basic Drawing/fusion410.gif" alt="Cutting to the rear face" style="width:50%;" />

### Step 4

1. Create a sketch on the top face.

<img src="/media/Basic Drawing/fusion411.gif" alt="Sketch on the top face" style="width:50%;" />

2. Draw a centreline and press `X` to make it construction geometry.
3. Draw two circles approximately.
4. Apply Equal, Horizontal/Vertical and Symmetry constraints to the circles.

::: tip
Alternatively, draw one circle and use `Mirror`.
:::

5. Add the remaining dimensions.

<img src="/media/Basic Drawing/fusion412.gif" alt="Constraining the two holes" style="width:45%;" />
<img src="/media/Basic Drawing/fusion413.png" alt="Dimensioned top sketch" style="width:45%;" />

6. Press `E` and cut both holes using `To Object`, as before.

<img src="/media/Basic Drawing/fusion414.gif" alt="Cutting the holes" style="width:50%;" />

### Step 5

Press `F` for Fillet, select the three edges and apply a `2 mm` radius.

<img src="/media/Basic Drawing/fusion415.gif" alt="Adding the final fillets" style="width:50%;" />

## 2. Guide Block

<a href="/media/Basic Drawing/fusion416.png" target="_blank"><img src="/media/Basic Drawing/fusion416.png" alt="Guide-block drawing" style="zoom:75%;" /></a>

### Step 1

1. Press `S`, search for `New Component` and create a component.

<img src="/media/Basic Drawing/fusion417.gif" alt="Creating the guide-block component" style="width:50%;" />

2. Search for `Sketch` and create a sketch on the XY plane.
3. Search for `Center Rectangle` and draw a rectangle of any initial size from the origin.

<img src="/media/Basic Drawing/fusion418.gif" alt="Drawing a centre rectangle" style="width:50%;" />

4. Press `D` and dimension the rectangle.

<img src="/media/Basic Drawing/fusion419.png" alt="Dimensioned base rectangle" style="width:50%;" />

5. Press `E` and extrude the rectangle to `5 mm`.

<img src="/media/Basic Drawing/fusion420.png" alt="Extruded base" style="width:50%;" />

### Step 2

1. Create a new sketch on top of the base.

<img src="/media/Basic Drawing/fusion421.png" alt="Sketch on the top face" style="width:50%;" />

2. Draw a slightly smaller centre rectangle.

<img src="/media/Basic Drawing/fusion422.gif" alt="Drawing the upper rectangle" style="width:50%;" />

3. Extrude it by `20 mm`.

<img src="/media/Basic Drawing/fusion423.png" alt="Extruding the upper block" style="width:50%;" />

### Step 3

1. Create a new sketch on the right-hand face.

<img src="/media/Basic Drawing/fusion424.png" alt="Sketch on the side face" style="width:50%;" />

2. Press `R` and draw a rectangle approximately.
3. Use the Midpoint constraint to centre it on the edge.
4. Press `D` and add its dimensions.

<img src="/media/Basic Drawing/fusion425.gif" alt="Centring and dimensioning the cut-out" style="width:50%;" />

5. Press `E` and cut the central opening, using `To Object` with the left-hand face.

<img src="/media/Basic Drawing/fusion426.png" alt="Central cut-out" style="width:50%;" />

### Step 4

1. Create a new sketch on the front face.

<img src="/media/Basic Drawing/fusion427.png" alt="Sketch on the front face" style="width:50%;" />

2. Draw the two diagonal corner lines approximately and use the Symmetry constraint to make them symmetrical.

<img src="/media/Basic Drawing/fusion428.gif" alt="Constraining the diagonal cuts" style="width:45%;" />
<img src="/media/Basic Drawing/fusion429.png" alt="Dimensioned diagonal cuts" style="width:45%;" />

3. Press `E` and remove the corners using `To Object`.

<img src="/media/Basic Drawing/fusion430.gif" alt="Cutting the corners" style="width:50%;" />

## 3. Exercises

### 3.1
<img src="/media/Basic Drawing/image-20230328124547865.png" alt="Exercise 3.1" style="width:50%; border: 3px solid #ccc;" />

### 3.2
<img src="/media/Basic Drawing/image-20230328121150309.png" alt="Exercise 3.2" style="width:60%; border: 3px solid #ccc;" />

### 3.3
<img src="/media/Basic Drawing/image-20230328121346411.png" alt="Exercise 3.3" style="width:60%; border: 3px solid #ccc;" />

### 3.4
<img src="/media/Basic Drawing/image-20230328121801169.png" alt="Exercise 3.4" style="width:60%; border: 3px solid #ccc;" />

### 3.5
<img src="/media/Basic Drawing/image-20230328122225175.png" alt="Exercise 3.5" style="width:60%; border: 3px solid #ccc;" />

### 3.6
<img src="/media/Basic Drawing/image-20230328122726944.png" alt="Exercise 3.6" style="width:60%; border: 3px solid #ccc;" />

### 3.7
<img src="/media/Basic Drawing/image-20230328123754394.png" alt="Exercise 3.7" style="width:60%; border: 3px solid #ccc;" />

### 3.8
<img src="/media/Basic Drawing/image-20230328125042180.png" alt="Exercise 3.8" style="width:60%; border: 3px solid #ccc;" />

### 3.9
<img src="/media/Basic Drawing/image-20220530154626720.png" alt="Exercise 3.9" style="width:60%; border: 3px solid #ccc;" />

::: details Hints
1. Ignore the fillets initially. Sketch the approximate side view, add the dimensions, and extrude it symmetrically.

   <img src="/media/Basic Drawing/image-20220530155531093.png" alt="Initial side profile" style="width:90%;" />

2. `Ø20 THRU ALL ⌵24×82°` specifies a 20 mm through-hole with a 24 mm, 82° countersink. Create it with the `Hole` command:
   - Press `H` or select `Hole` from the menu.
   - Position the hole 32 mm from the left vertical edge and 31 mm from the upper horizontal edge.
   - Set **Hole Type** to `Countersink` and the angle to `82°`.
   - Set **Hole Tap Type** to `Simple`, since no thread is required.
   - Either drill-point option is acceptable because the hole passes through the part.

   <img src="/media/Basic Drawing/image-20220601174113685.png" alt="Countersink-hole settings" style="width:50%;" />

3. Finally:
   - Sketch the remaining holes and remove them with Extrude, or use the Hole command.
   - Use Chamfer on the bevelled corners.
   - Use Fillet on the rounded corners.

   <img src="/media/Basic Drawing/image-20220530160228432.png" alt="Completed exercise" style="width:50%;" />
:::

> **Translation notice:** This English page was generated automatically by AI and has not yet been reviewed by a human. It will be checked and revised page by page when time permits.
