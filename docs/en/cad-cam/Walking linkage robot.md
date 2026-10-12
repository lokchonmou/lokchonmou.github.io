# Walking Linkage Robot

::: info
This chapter models the four-legged linkage robot shown below. Its main purpose is to practise Fusion 360 joints and combine different joint types to simulate a real mechanism.
:::

<img src="/media/Walking linkage robot/2222.gif" alt="Walking linkage robot" style="zoom:50%;" />

<div style="text-align:center;"><a href="/media/Walking linkage robot/Walking linkage robot.pdf" target="_blank">Dimensioned PDF</a></div>

<div style="display:flex; justify-content:center;">
<iframe width="50%" height="500" src="https://www.youtube.com/embed/MEb5YBgFR4s" title="Walking linkage robot tutorial" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

[[TOC]]

## Files

The 70093L and 70093R models may already be uploaded from an earlier exercise. Otherwise, download and extract the STEP archive, then use `Upload` in Fusion's Data Panel.

::: info
<a href="/media/Walking linkage robot/useful_robotics_component_step.zip" download>Download useful robotics component STEP files</a>
:::

Alternative Fusion models are available from GrabCAD (account required):

- [Tamiya 70093 gearbox](https://grabcad.com/library/tamiya-70093-3-speed-crank-axle-gearbox-kit-1)
- [Tamiya crank](https://grabcad.com/library/tamiya-crank-1)

::: details Upload demonstration
<img src="/media/Walking linkage robot/upload.gif" alt="Uploading a component model" style="zoom:50%;" />
:::

## Step 1: Base

Create and activate a component named `base`.

::: warning
Confirm that the activation dot appears beside `base` before adding its features.
:::

<img src="/media/Walking linkage robot/20210204150029.png" alt="Base component" />

Sketch the base on the XY plane to the dimensions shown.

<img src="/media/Walking linkage robot/2%203%20Walking%20linkage%20robot%20f9bbafb4552c44eda98c4237cfd543fa.png" alt="Base drawing" style="width:45%;" /> <img src="/media/Walking linkage robot/20210204150627.png" alt="Base sketch" style="width:45%;" />

Open `Change Parameters`, create `thickness = 3 mm`, and extrude the base by `thickness`.

<img src="/media/Walking linkage robot/20210204153033.png" alt="Thickness parameter" style="width:45%;" /><img src="/media/Walking linkage robot/20210204150710.png" alt="Extruded base" style="width:45%;" />

## Step 2: Gearboxes

Search for `Insert Derive` and derive the 70093L gearbox. Select its component, right-click and choose `Rigid Group`.

::: warning
Use Insert Derive rather than dragging the gearbox into the design; a directly inserted reference cannot be modified in the required way.
:::

<img src="/media/Walking linkage robot/insert_derive.gif" alt="Deriving the gearbox" style="width:45%;" /> <img src="/media/Walking linkage robot/rigid_group.gif" alt="Creating a rigid group" style="width:45%;" />

Activate the gearbox, press `E` and shorten or extend the output shaft as required. Return to the top level and press `J` to joint the gearbox to the base.

::: tip
When choosing a joint origin, hover over the intended face and hold `Ctrl` to lock that face while selecting its point.
:::

<img src="/media/Walking linkage robot/20210205103611.png" alt="Editing the gearbox shaft" style="width:45%;" /> <img src="/media/Walking linkage robot/20210205103646.png" alt="Gearbox joint" style="width:45%;" />
<img src="/media/Walking linkage robot/20210204150821.png" alt="First gearbox on the base" style="width:45%;" />

Derive the second 70093 gearbox separately, activate it, adjust its shaft and joint it to the base.

::: warning
Do not copy and paste the first derived gearbox. Separate derived components can be modified independently; copied occurrences would update together.
:::

<img src="/media/Walking linkage robot/20210204150936.png" alt="Two gearboxes" style="width:46%;" />

## Step 3: Sheet-Metal Support

Reactivate the top level and create a **Sheet Metal** component named `L support`. Choose the required material and thickness; its icon differs from a standard component.

<img src="/media/Walking linkage robot/image-20230605095618049.png" alt="Sheet-metal component type" style="width:45%;" />
<img src="/media/Walking linkage robot/20210204151001.png" alt="L support component" style="width:45%;" />

With `L support` active, sketch on top of the base. Draw a centreline through the hole centres and a 10 mm-wide rectangle, using Midpoint or Symmetry to centre it.

<img src="/media/Walking linkage robot/20210204151116.png" alt="Support-base sketch" style="width:46%;" />

In the Sheet Metal workspace, use `Edit Rule` if the material properties need adjustment. Use `Flange`—not Extrude—to turn the rectangle into a 2 mm sheet-metal base.

<img src="/media/Walking linkage robot/20210204151605.png" alt="Editing the sheet-metal rule" style="width:45%;" /> <img src="/media/Walking linkage robot/20210204151406.png" alt="Flange command" style="width:45%;" />
<img src="/media/Walking linkage robot/20210204151132.png" alt="Selecting the flange profile" style="width:45%;" /> <img src="/media/Walking linkage robot/20210204151201.png" alt="Flat sheet-metal base" style="width:45%;" />

Use Flange on each long edge. Set Height Datum to `16 mm` and Bend Position to `Inside`.

<img src="/media/Walking linkage robot/20210204151700.png" alt="First side flange" style="width:45%;" /> <img src="/media/Walking linkage robot/20210204151729.png" alt="Two raised sides" style="width:45%;" />

Sketch on a raised face. Show one gearbox and press `P` to project its output-shaft circle so the support hole is at the same height. Add a centreline and a Ø3 mm circle, aligning it horizontally/vertically to the shaft centre.

<img src="/media/Walking linkage robot/20210204151900.png" alt="Support-hole sketch" style="width:45%;" /> <img src="/media/Walking linkage robot/20210204151819.png" alt="Aligned 3 mm hole" style="width:45%;" />

Cut the circle `To Object` through the opposite side, then apply `3 mm` corner fillets.

<img src="/media/Walking linkage robot/20210204151932.png" alt="Through support hole" style="width:45%;" /> <img src="/media/Walking linkage robot/20210204151950.png" alt="Filleted support" style="width:45%;" />

Reactivate the top level and joint the support to the base.

<img src="/media/Walking linkage robot/20210204152038.png" alt="Support jointed to the base" style="width:46%;" />

## Step 4: First Crank

At the top level, derive the Tamiya crank. Activate it, sketch on its face, project the geometry and draw the cut line shown.

<img src="/media/Walking linkage robot/20210204152258.png" alt="Derived crank" style="width:45%;" /> <img src="/media/Walking linkage robot/20210204152420.png" alt="Crank-cut sketch" style="width:45%;" />

Cut away the excess, leaving the nearest hole. Return to the top level and joint the crank to the gearbox shaft.

::: info
If using the Fusion model whose internal gearbox shaft already rotates, use a Rigid joint between crank and shaft. If using a static STEP gearbox, use a Revolute joint to provide that rotation.
:::

<img src="/media/Walking linkage robot/20210204152500.png" alt="Trimmed crank" style="width:45%;" /> <img src="/media/Walking linkage robot/20210204152553.png" alt="Crank-to-shaft joint" style="width:45%;" />

## Step 5: Second Crank

At the top level, copy and paste the crank and joint it to the other gearbox shaft. Orient it 180° opposite the first: if the left crank points backwards, the right points forwards.

<img src="/media/Walking linkage robot/20210204152703.png" alt="Opposed cranks" style="width:46%;" />

## Step 6: Leg Assembly Structure

Create a top-level component named `legs` to contain every left-side leg and linkage. Activate it and create a child component named `leg1`.

::: warning
All legs and linkages that must be copied together need to remain beneath `legs`; otherwise their internal joint relationships will not travel with the copy.
:::

<img src="/media/Walking linkage robot/20210204152803.png" alt="Legs parent component" style="width:45%;" /> <img src="/media/Walking linkage robot/20210204152839.png" alt="Leg1 child component" style="width:45%;" />

## Step 7: First Leg

Activate `leg1`, hide all other components and sketch on the origin XZ plane to the dimensions shown. Define repeated linkage dimensions as user parameters so later changes update every dependent feature.

<img src="/media/Walking linkage robot/20210204153033%201.png" alt="Linkage parameters" style="width:45%;" /> <img src="/media/Walking linkage robot/Untitled.png" alt="Leg dimensions" style="width:45%;" />
<img src="/media/Walking linkage robot/20210204152945.png" alt="Leg sketch" style="width:46%;" />

Extrude by `thickness` and apply approximately `3 mm` fillets.

<img src="/media/Walking linkage robot/20210204172005.png" alt="Extruded leg" style="width:45%;" /> <img src="/media/Walking linkage robot/20210204172031.png" alt="Filleted leg" style="width:45%;" />

## Step 8: First Linkage

Activate `legs`, create a child component named `linkage1`, hide all others and sketch on XZ. Set `L3 = 72 mm` if it was not already defined, then extrude by `thickness`.

<img src="/media/Walking linkage robot/20210204172124.png" alt="Linkage component" style="width:30%;" />
<img src="/media/Walking linkage robot/20210204172309.png" alt="Linkage sketch" style="width:45%;" />
<img src="/media/Walking linkage robot/20210204172419.png" alt="Extruded linkage" style="width:45%;" />

## Step 9: Linkage to Support

Show all parts. Press `J` and connect `linkage1` to the aluminium support with a Revolute joint, leaving `1 mm` between faces for a real spacer and starting at about 25°.

Because the support lies outside `legs`, this joint is created at the design's top level rather than inside `legs`; it will not be included when `legs` is copied.

<img src="/media/Walking linkage robot/20210204172904.png" alt="Linkage-to-support joint" style="width:45%;" /> <img src="/media/Walking linkage robot/20210204172546.png" alt="Revolute joint settings" style="width:45%;" />

## Step 10: Leg to Crank

Joint `leg1` to the crank with an initial `4 mm` offset and choose `Cylindrical` motion. A Cylindrical joint allows both rotation and sliding along its axis, so the initial axial offset is not a fixed constraint.

::: details Revolute vs Cylindrical
| Property | Revolute | Cylindrical |
| --- | --- | --- |
| Rotation | Yes | Yes |
| Axial sliding | No | Yes |
| Degrees of freedom | 1 | 2 |
| Typical use | Rotation at a fixed axial position | Rotation plus axial self-alignment |
:::

<img src="/media/Walking linkage robot/20210204172749.png" alt="Leg-to-crank selection" style="width:45%;" /> <img src="/media/Walking linkage robot/20210204172824.png" alt="Cylindrical joint" style="width:45%;" />
<img src="/media/Walking linkage robot/20210204172639.png" alt="Leg connected to crank" style="width:45%;" />

## Step 11: Close the First Four-Bar

With `legs` active, joint `leg1` to `linkage1` with a `1 mm` face gap and Revolute motion. Confirm that this joint appears beneath `legs` so it will be copied with the subassembly.

::: tip
A robust way to assemble this four-bar model is to use two Revolute joints and one Cylindrical joint among its three moving connections. The Cylindrical joint absorbs the axial spacing, avoiding an over-constrained model.
:::

<img src="/media/Walking linkage robot/20210204173054.png" alt="Leg-to-linkage joint" style="width:45%;" /> <img src="/media/Walking linkage robot/20210204173150.png" alt="Joint under legs component" style="width:45%;" />

## Step 12: Duplicate Leg and Linkage

Keep `legs` active and copy/paste `leg1` and `linkage1`, creating second occurrences beneath the same parent.

<img src="/media/Walking linkage robot/20210204175259.png" alt="Duplicated leg and linkage" style="width:45%;" />

## Step 13: Complete the Left Linkage

1. Joint `leg1:2` to the first linkage with a `1 mm` offset and Revolute motion.
2. Joint `linkage1:2` to `leg1:2` with a `1 mm` offset and Revolute motion.
3. Joint the other end of `linkage1:2` to `leg1` with Cylindrical motion and no fixed offset.

<img src="/media/Walking linkage robot/20210204175357.png" alt="Second leg joint" style="width:45%;" /> <img src="/media/Walking linkage robot/20210204175516.png" alt="Second linkage revolute joint" style="width:45%;" />
<img src="/media/Walking linkage robot/20210204175643.png" alt="Closing the left linkage" style="width:45%;" />

## Step 14: Test the Left Side

Rotate the gearbox and confirm that the legs follow. Change the leg/linkage gap from `1 mm` to `0.5 mm` or another value; a properly constrained parametric model should update without timeline errors.

<img src="/media/Walking linkage robot/testing1.gif" alt="Testing the left linkage" style="width:50%;" />

## Step 15: Duplicate the Leg Assembly

Reactivate the top level and copy/paste the entire `legs` component to create the right-side subassembly. Move the copy aside temporarily.

::: info
Fusion 360's Mirror feature does not duplicate assembly joints, so the external joints to the right crank and support must be created again.
:::

<img src="/media/Walking linkage robot/20210204180800.png" alt="Copied right-side legs" style="width:50%;" />

## Step 16: Connect the Right Crank

Joint the linkage nearest the right crank to its crank hole with Revolute motion and `1 mm` offset.

<img src="/media/Walking linkage robot/20210204180840.png" alt="Right crank joint selection" style="width:45%;" /><img src="/media/Walking linkage robot/20210204180951.png" alt="Right crank revolute joint" style="width:45%;" />

## Step 17: Connect the Right Support

Joint the remaining right-side leg to the unused hole in `L support`. Choose Cylindrical motion and no offset so it can self-align with the previous connections.

<img src="/media/Walking linkage robot/20210204181140.png" alt="Right support cylindrical joint" style="width:46%;" />

## Complete

- Rotate the right-side mechanism and confirm that the complete linkage moves realistically.
- Change spacing parameters and check that the timeline remains free of errors.
- The PDF includes Phase 1 and Phase 2 dimensions. Change the parameters to confirm that the whole design updates immediately.

> **Translation notice:** This English page was generated automatically by AI and has not yet been reviewed by a human. It will be checked and revised page by page when time permits.
