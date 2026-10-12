# Simple Box

- The finished model is a simple box made from `3 mm` plastic sheet.
- Use separate components for the six panels.
- 3D-printed corner connectors hold the box together without glue.

<img src="/media/Simple box/imagesss39.gif" alt="Finished box" style="width:50%;" />

[[TOC]]

## 1. Define the Internal Dimensions

Press `S`, search for `New Component` and create a component named `inner`. It represents the free space inside the box; changing its parameters will resize the whole design.

::: tip
After creating a component, make sure the activation dot appears beside `inner` in the Browser.
:::

<img src="/media/Simple box/imagesss1.gif" alt="Creating the inner component" style="width:50%;" />

Press `S`, search for `Parameter`, and open `Change Parameters`. Create a parameter named `width`, leave the unit as millimetres and set its expression to `80`.

<img src="/media/Simple box/imagesss2.gif" alt="Creating the width parameter" style="width:50%;" />

Create the other parameters shown: the box `length`, `width`, `height` and sheet `thickness`.

<img src="/media/Simple box/imagesss3.gif" alt="Box parameters" style="width:67%;" />

Click `OK`, create a sketch on the XY plane and draw a centre rectangle at the origin. Enter `width` and `length` as its dimensions; using the parameter names makes the sketch update automatically.

<img src="/media/Simple box/imagesss4.gif" alt="Parametric inner rectangle" style="width:50%;" />

Extrude the rectangle by `height`.

<img src="/media/Simple box/imagesss5.gif" alt="Extruding the inner volume" style="width:50%;" />

## 2. Create the Six Outer Panels

::: tip
Reactivate the top-level assembly before creating each new panel component, then activate the new component before editing it.
:::

Create a component named `right`.

<img src="/media/Simple box/imagesss6.gif" alt="Creating the right component" style="width:50%;" />

Create a sketch, press `P` to project the right side of `inner`, then press `E` and extrude it by `thickness`.

<img src="/media/Simple box/imagesss7.gif" alt="Creating the right panel" style="width:50%;" />

Repeat the process for a component named `left`: project the left side of `inner` and extrude by `thickness`.

<img src="/media/Simple box/imagesss8.gif" alt="Creating the left component" style="width:50%;" />
<img src="/media/Simple box/imagesss9.gif" alt="Creating the left panel" style="width:50%;" />

Create `front`. Project the front of `inner` together with the side faces of the left and right panels, then extrude by `thickness`.

<img src="/media/Simple box/imagesss10.gif" alt="Creating the front panel" style="width:50%;" />

Create `back` in the same way on the rear face, including both side panels in the projection.

<img src="/media/Simple box/imagesss11.gif" alt="Creating the back panel" style="width:50%;" />

Create `top`. Project the top outlines of the front, back, left and right panels, then extrude by `thickness`.

<img src="/media/Simple box/imagesss12.gif" alt="Creating the top panel" style="width:50%;" />

Create `bottom` at the bottom of the box in the same way.

<img src="/media/Simple box/imagesss13.gif" alt="Creating the bottom panel" style="width:50%;" />

## 3. Model the 3D-Printed Connector

Reactivate the top level and create a component named `connector`.

<img src="/media/Simple box/imagesss14.gif" alt="Creating the connector component" style="width:50%;" />

Hide `inner` and enough panels to leave only the three faces around one inside corner. Create a sketch there, project the inner edges with `P`, and draw a 15 × 15 mm right triangle.

<img src="/media/Simple box/imagesss15.gif" alt="Connector profile" style="width:50%;" />

Extrude it by `15 mm`.

<img src="/media/Simple box/imagesss16.gif" alt="Extruding the connector" style="width:50%;" />

Use `Shell`, select the two faces shown and create a `2.5 mm` inside shell.

<img src="/media/Simple box/imagesss17.gif" alt="Selecting shell faces" style="width:45%;" /><img src="/media/Simple box/imagesss18.gif" alt="Shelled connector" style="width:45%;" />

Add the screw holes. Use `3.2 mm` for an M3 machine screw and nut, or about `2.9 mm` for an M3 self-tapping screw. If undecided, create a `screwSize` parameter and use it for every hole.

<img src="/media/Simple box/imagesss19.gif" alt="Creating a screw-size parameter" style="width:45%;" /><img src="/media/Simple box/imagesss20.gif" alt="First connector hole" style="width:45%;" />

Add holes to the left and top faces: draw a diagonal construction line, place a `3.2 mm` circle at its midpoint and cut with `E`.

<img src="/media/Simple box/imagesss21.gif" alt="Positioning the side hole" style="width:45%;" /><img src="/media/Simple box/imagesss22.gif" alt="Cutting the connector holes" style="width:45%;" />

## 4. Add Mounting Holes to the Panels

Activate `top`, create a sketch underneath it and press `P` to project the connector hole. Draw two centrelines and use `Mirror` twice to copy the circle to all four corners. Press `E` and cut the four holes.

<img src="/media/Simple box/imagesss23.gif" alt="Mirroring top-panel holes" style="width:45%;" />
<img src="/media/Simple box/imagesss24.gif" alt="Cutting top-panel holes" style="width:45%;" />

Repeat the projection, two mirrors and cut for the `left` and `back` components.

<img src="/media/Simple box/imagesss25.gif" alt="Side-panel hole pattern" style="width:45%;" />
<img src="/media/Simple box/imagesss26.gif" alt="Rear-panel hole pattern" style="width:45%;" />

Reactivate the top level and show all six panels.

<img src="/media/Simple box/imagesss27.gif" alt="Showing all panels" style="width:50%;" />

Reuse the top-panel cut for the bottom: find the original Extrude feature in the timeline, edit it from `One Side` to `Two Sides`, extend it through the bottom panel and add that body under `Objects to Cut`.

<img src="/media/Simple box/imagesss28.gif" alt="Extending holes into the bottom panel" style="width:50%;" />

Do the same with the `left` and `back` cuts to create matching holes in the right and front panels.

<img src="/media/Simple box/imagesss29.gif" alt="Extending holes into opposite panels" style="width:50%;" />

## 5. Assemble the Box

::: tip
- Press `J` or search for `Joint`.
- Joints work between components, not bodies.
- Hold `Ctrl` while selecting a circular edge to lock the intended face.
:::

Move the six panels apart slightly. Press `J`, select the outside of a connector hole and then the matching panel hole.

<img src="/media/Simple box/imagesss30.gif" alt="Jointing a panel to the connector" style="width:50%;" />

Joint the other two panels to the connector. The connector is not symmetrical, so match each of its three faces correctly. Drag the assembly gently to confirm that all three panels move together.

<img src="/media/Simple box/imagesss31.gif" alt="Three panels jointed" style="width:50%;" />

At the top level, select `connector:1`, copy and paste it in place, then move the copy aside. Repeat until there are four connectors.

<img src="/media/Simple box/imagesss32.gif" alt="Copying four connectors" style="width:50%;" />

Use `J` to attach all four connectors to the back panel. Rotate a connector after selecting the two joint points if necessary.

<img src="/media/Simple box/imagesss33.gif" alt="Jointing four rear connectors" style="width:50%;" />

Move unassembled panels aside and joint the remaining panels.

<img src="/media/Simple box/imagesss34.gif" alt="Assembling the remaining panels" style="width:50%;" />

Hold `Shift` and select `connector:1` through `connector:4`, then copy and paste the group. Move and rotate the copies into a convenient position.

<img src="/media/Simple box/imagesss35.gif" alt="Copying the connector group" style="width:50%;" />

Create four more joints to attach the copied connectors to the top or side panels.

<img src="/media/Simple box/imagesss36.gif" alt="Jointing the upper connectors" style="width:50%;" />

Finally, joint the front panel to any matching connector. Drag the finished box gently; if the whole assembly moves together, the joints are correct.

<img src="/media/Simple box/imagesss37.gif" alt="Completed box assembly" style="width:50%;" />

## 6. Resize the Box with Parameters

Change the box to `width = 100 mm`, `length = 80 mm` and `thickness = 5 mm`. Inspect the timeline for errors. If the complete model updates without warnings, it is ready to submit.

<img src="/media/Simple box/imagesss38.gif" alt="Resizing the parametric box" style="width:50%;" />

> **Translation notice:** This English page was generated automatically by AI and has not yet been reviewed by a human. It will be checked and revised page by page when time permits.
