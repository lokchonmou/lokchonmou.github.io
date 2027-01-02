# Introduction to Rhinoceros 2

[[TOC]]

## 1. Tangent Lines

There are several ways to draw a tangent line.

### Horizontal or Vertical Tangent Line

If two identical circles are aligned horizontally or vertically, use the `Quad` object snap to locate their quadrant points and draw a common tangent.

<img src="/media/Introduction of Rhinoceros 2/tangent line 3.gif" alt="Horizontal tangent line" style="width:45%;" />

### Tangent from a Point to a Circle

1. Select the starting point of the tangent line.
2. Make sure `Tan` is enabled in the `Osnap` toolbar.
   - **Disable `Cen`; otherwise, the cursor may snap to the centre of the circle.**
3. Move the cursor near the tangent point. The `Tangent` indicator should appear and snap to the correct point.

<img src="/media/Introduction of Rhinoceros 2/tangent line 1.gif" alt="Tangent from a point to a circle" style="width:45%;" />

### Circle-to-Circle Tangent Line

1. **Disable `Cen` in the `Osnap` toolbar; otherwise, the cursor may snap to a circle's centre.**
2. Enter `Line` and press `Enter`.
3. Enter `T` and press `Enter`, or select `Tangent` on the command line.
4. Move the cursor near the first circle. When the white tangent preview appears, left-click.
5. Move the cursor near the second circle. Depending on the cursor position, Rhino offers an internal or external common tangent. Left-click the required one.

<img src="/media/Introduction of Rhinoceros 2/tangent line 2.gif" alt="Common tangent between two circles" style="width:45%;" />

## 2. Offset

1. Enter `Offset` on the command line.
2. Select the object to offset, then press the space bar or `Enter`, or right-click to confirm.
3. Select `Distance` and enter the offset distance.
4. Left-click on the required side to define the direction and confirm.

- `Offset` works with lines, circles, rectangles and any closed shape, including curves combined with `Join`.
- It is also useful for positioning geometry at a known distance.

<img src="/media/Introduction of Rhinoceros 2/offset 1.gif" alt="Offsetting geometry" style="width:45%;" />

`Offset` also has a `BothSides` option, which creates offsets on both sides simultaneously.

<img src="/media/Introduction of Rhinoceros 2/offset 2.gif" alt="Offsetting on both sides" style="width:45%;" />

## 3. Mirror

1. Enter `Mirror`.
2. Select the objects to mirror, then press the space bar or `Enter`, or right-click to confirm.
3. Select the start and endpoint of the mirror axis.
4. To keep the original objects, set `Copy=Yes` before defining the mirror axis.

<img src="/media/Introduction of Rhinoceros 2/mirror.gif" alt="Mirroring geometry" style="width:45%;" />

## 4. Fillet

To create a fillet between two objects:

1. Enter `Fillet` on the command line.
2. Select `Radius`, or enter `R` and press `Enter`.
3. Enter the required fillet radius and press `Enter`.
4. Select the first and second objects.

<img src="/media/Introduction of Rhinoceros 2/fillet.gif" alt="Filleting two lines" style="width:45%;" />

Fillet also works between two circles:

<img src="/media/Introduction of Rhinoceros 2/fillet 2.gif" alt="Filleting two circles" style="width:45%;" />

It also works between a circle and a line:

<img src="/media/Introduction of Rhinoceros 2/fillet 3.gif" alt="Filleting a circle and a line" style="width:45%;" />

## Exercises

Exercises 1–3:

<img src="/media/Introduction of Rhinoceros 2/image-20220308201351801.png" alt="Exercise 1" style="width:45%;" /><img src="/media/Introduction of Rhinoceros 2/image-20220308204627751.png" alt="Exercise 2" style="width:45%;" />

<img src="/media/Introduction of Rhinoceros 2/image-20220308205155202.png" alt="Exercise 3" style="width:45%;" />

Exercises 4–7:

<img src="/media/Introduction of Rhinoceros 2/image-20220309110038369.png" alt="Exercise 4" style="width:45%;" /><img src="/media/Introduction of Rhinoceros 2/image-20220309102033227.png" alt="Exercise 5" style="width:45%;" />

<img src="/media/Introduction of Rhinoceros 2/image-20220310181405580.png" alt="Exercise 6" style="width:45%;" /><img src="/media/Introduction of Rhinoceros 2/image-20220311122325621.png" alt="Exercise 7" style="width:45%;" />

Exercises 8–11:

<img src="/media/Introduction of Rhinoceros 2/image-20220308193820988.png" alt="Exercise 8" style="width:45%;" /><img src="/media/Introduction of Rhinoceros 2/image-20220309105129862.png" alt="Exercise 9" style="width:45%;" />

<img src="/media/Introduction of Rhinoceros 2/image-20220309182914898.png" alt="Exercise 10" style="width:45%;" /><img src="/media/Introduction of Rhinoceros 2/image-20220310122246576.png" alt="Exercise 11" style="width:45%;" />

Exercises 12–15:

<img src="/media/Introduction of Rhinoceros 2/image-20220308202144504.png" alt="Exercise 12" style="width:45%;" /><img src="/media/Introduction of Rhinoceros 2/image-20220308202439082.png" alt="Exercise 13" style="width:45%;" />

<img src="/media/Introduction of Rhinoceros 2/image-20220308203714210.png" alt="Exercise 14" style="width:45%;" /><img src="/media/Introduction of Rhinoceros 2/image-20220310124055307.png" alt="Exercise 15" style="width:45%;" />

## Answers

1. <img src="/media/Introduction of Rhinoceros 2/EX1_1.gif" alt="Exercise 1 answer, part 1" style="width:45%;" /><img src="/media/Introduction of Rhinoceros 2/EX1_2.gif" alt="Exercise 1 answer, part 2" style="width:45%;" />
   <img src="/media/Introduction of Rhinoceros 2/EX1_3.gif" alt="Exercise 1 answer, part 3" style="width:45%;" /><img src="/media/Introduction of Rhinoceros 2/EX1_4.gif" alt="Exercise 1 answer, part 4" style="width:45%;" />
2. <img src="/media/Introduction of Rhinoceros 2/EX2.gif" alt="Exercise 2 answer" style="width:45%;" />
3. <img src="/media/Introduction of Rhinoceros 2/EX3.gif" alt="Exercise 3 answer" style="width:45%;" />
4. Complete this exercise yourself.
5. <img src="/media/Introduction of Rhinoceros 2/EX5.gif" alt="Exercise 5 answer" style="width:45%;" />
6. <img src="/media/Introduction of Rhinoceros 2/EX6.gif" alt="Exercise 6 answer" style="width:45%;" />
7. Complete this exercise yourself.
8. Complete this exercise yourself.
9. <img src="/media/Introduction of Rhinoceros 2/EX9.gif" alt="Exercise 9 answer" style="width:45%;" />

> **Translation notice:** This English page was generated automatically by AI and has not yet been reviewed by a human. It will be checked and revised page by page when time permits.
