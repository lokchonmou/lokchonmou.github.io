# Six-Legged Walking Linkage Robot

::: info
This advanced walking-linkage robot is designed to give you extensive practice with Fusion 360 joints.
:::

<img src="/media/6 legs walking linkage robot/6legs.gif" alt="Six-legged walking robot" style="zoom:50%;" />

::: details Video demonstration
<iframe width="50%" height="500" src="https://www.youtube.com/embed/tlfoqOfY8zQ" title="Six-legged robot tutorial" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
:::

## Step 1: Overall Plan

Create a new design and model only one side of the robot first. Later, derive it into another design and duplicate it. This avoids losing joints when the model is reorganised into layers.

## Step 2: Base

1. Create and activate a component named `base`.
2. Create a sketch and draw the profile shown.
3. Open `Change Parameters` and create `thickness = 3 mm`.
4. Extrude the sketch by `thickness`, then apply `3 mm` fillets to the four corners.

<img src="/media/6 legs walking linkage robot/Untitled26.png" alt="Base dimensions" style="width:45%;" /><img src="/media/6 legs walking linkage robot/Untitled%201%2026.png" alt="Extruded base" style="width:45%;" />

## Step 3: Gearbox

1. Use `Insert Derive` to insert the 70093 gearbox STEP model.
2. Right-click the gearbox and choose `Rigid Group`.
3. Hold `Ctrl` and select the gears, motor and casing, excluding the long output shaft.
4. Attach the remaining long shaft to the casing with a Revolute joint.
5. Extend or shorten both shaft ends with `E` so that each projects `10.5 mm` from the casing.

<img src="/media/6 legs walking linkage robot/Untitled%202%2026.png" alt="Derived gearbox" style="width:45%;" /><img src="/media/6 legs walking linkage robot/Untitled%203%2026.png" alt="Rigid gearbox group" style="width:45%;" />
<img src="/media/6 legs walking linkage robot/Untitled%204%2026.png" alt="Output-shaft joint" style="width:45%;" /><img src="/media/6 legs walking linkage robot/Untitled%205%2026.png" alt="Adjusted shaft" style="width:45%;" />

## Step 4: Cranks

1. Derive a Tamiya crank model.
2. Sketch on its face using the dimensions shown.
3. Press `E` to remove the excess material and apply a `3 mm` fillet.
4. Press `J` and rigid-joint the crank to the gearbox. At the top level, copy, paste and joint a second crank as shown.
5. Right-click `base` and choose `Ground`.
6. Test that both cranks rotate together.

<img src="/media/6 legs walking linkage robot/Untitled%206%2026.png" alt="Crank sketch" style="width:45%;" /><img src="/media/6 legs walking linkage robot/Untitled%207%2026.png" alt="Modified crank" style="width:45%;" />
<img src="/media/6 legs walking linkage robot/Untitled%208%2026.png" alt="First crank joint" style="width:45%;" /><img src="/media/6 legs walking linkage robot/Untitled%209%2026.png" alt="Second crank" style="width:45%;" />
<img src="/media/6 legs walking linkage robot/Untitled%2010%2026.png" alt="Two cranks assembled" style="width:45%;" /><img src="/media/6 legs walking linkage robot/testing.gif" alt="Testing crank rotation" style="width:45%;" />

## Step 5: Short Support

1. Create a sheet-metal component named `support short`.
2. Sketch on the base. Press `P` to project the rear gearbox holes, add a centreline and draw the 10 mm-wide rectangle shown.
3. In the Sheet Metal workspace, use `Flange` to create a 2 mm aluminium part. If necessary, change the material with `Sheet Metal Rules`.

<img src="/media/6 legs walking linkage robot/Untitled%2011%2026.png" alt="Short-support sketch" style="width:45%;" /><img src="/media/6 legs walking linkage robot/Untitled%2012%2026.png" alt="Short-support flange" style="width:45%;" />

4. Use `Flange` to bend both sides up by `16 mm`, with `Outer Faces` and `Inside Bend Position`.
5. Sketch a 3 mm hole on the raised side, level with the gearbox shaft.
6. Cut through both sides and fillet the four corners by 2 or 3 mm.

<img src="/media/6 legs walking linkage robot/Untitled%2013%2026.png" alt="Bent support" style="width:45%;" /><img src="/media/6 legs walking linkage robot/Untitled%2014%2026.png" alt="Support-hole sketch" style="width:45%;" />
<img src="/media/6 legs walking linkage robot/Untitled%2015%2026.png" alt="Cut support holes" style="width:45%;" /><img src="/media/6 legs walking linkage robot/Untitled%2016%2026.png" alt="Finished short support" style="width:45%;" />

## Step 6: Long Support

Create another sheet-metal component named `support long`. Repeat Step 5, but make the initial rectangle 8 mm longer while retaining its 10 mm width. Use 2 mm aluminium, 16 mm side flanges, 3 mm shaft-height holes and 3 mm corner fillets.

<img src="/media/6 legs walking linkage robot/Untitled%2017%2026.png" alt="Long support" style="width:45%;" /><img src="/media/6 legs walking linkage robot/Untitled%2018%2026.png" alt="Long support assembled" style="width:45%;" />

## Step 7: Leg

1. Open `Change Parameters` and add the variables shown.
2. At the top level, create a standard component named `leg`.
3. Hide other components and sketch on the XZ plane, or the robot's side plane.
4. Draw the profile to the dimensions shown.
5. Extrude by `thickness` and apply `3 mm` fillets to the corners.

<img src="/media/6 legs walking linkage robot/Untitled%2019%2026.png" alt="Leg parameters" style="width:45%;" /><img src="/media/6 legs walking linkage robot/Untitled_cr.png" alt="Leg dimensions" style="width:45%;" />
<img src="/media/6 legs walking linkage robot/Untitled%2020%2026.png" alt="Leg sketch" style="width:45%;" /><img src="/media/6 legs walking linkage robot/Untitled%2021%2026.png" alt="Extruded leg" style="width:45%;" />

## Step 8: First Linkage

Reactivate the top level and show the hidden components. Press `J` and attach the leg to the crank's second hole with a Revolute joint and `Z offset = 1 mm`.

This model deliberately avoids putting all legs and links inside one parent component: both sides must move symmetrically, the joints will be retained when the half-model is derived, and the repeated joints provide useful practice.

<img src="/media/6 legs walking linkage robot/Untitled%2022%2026.png" alt="Leg-to-crank joint" style="width:46%;" />

Create a top-level component, sketch the linkage on the side plane to the dimensions shown, and extrude it by `thickness`.

<img src="/media/6 legs walking linkage robot/Untitled%2023%2026.png" alt="Linkage dimensions" style="width:45%;" /><img src="/media/6 legs walking linkage robot/Untitled%2024%2026.png" alt="Linkage sketch" style="width:45%;" />
<img src="/media/6 legs walking linkage robot/Untitled%2025%2026.png" alt="Extruded linkage" style="width:46%;" />

1. Attach one end of the linkage behind the leg with a Revolute joint and `1 mm` spacing.
2. Attach the other end to the support hole with a Cylindrical joint; no offset is required.

::: tip
For a four-bar linkage, use two Revolute joints and one Cylindrical joint among the three connections. Their order can vary. This avoids having to calculate offsets from every part thickness.
:::

<img src="/media/6 legs walking linkage robot/joint.gif" alt="First linkage joint" style="width:45%;" /><img src="/media/6 legs walking linkage robot/joint2.gif" alt="Cylindrical linkage joint" style="width:45%;" />

## Step 9: Second Leg

At the top level, copy the leg and linkage and assemble the second leg using the same two-Revolute-plus-one-Cylindrical arrangement. Keep 1 mm between each leg and linkage. Rotate the mechanism to test it. If it folds into an impossible over-centre position, restrict it with Joint Limits.

<img src="/media/6 legs walking linkage robot/joint3.gif" alt="Two-leg linkage" style="width:45%;" /><img src="/media/6 legs walking linkage robot/20210308134200.png" alt="Over-centre linkage" style="width:45%;" />

::: details Correcting an over-centre linkage
The video demonstrates the process. Exact angle values vary with joint orientation, so display the joint and observe its natural range before entering limits.

<iframe width="50%" height="500" src="https://www.youtube.com/embed/tlfoqOfY8zQ?start=1265" title="Setting joint limits" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
:::

## Step 10: Third Leg

Repeat the same process for the remaining linkage.

::: tip
Remember: each four-bar assembly uses two Revolute joints and one Cylindrical joint.
:::

<img src="/media/6 legs walking linkage robot/joint4.gif" alt="Third leg assembly" style="width:46%;" />

## Step 11: Other Side of the Half-Robot

Build and joint the corresponding legs on the other side of this half-model. This repetition builds familiarity and ensures symmetry. If a linkage goes over centre, step back in the timeline and adjust its starting angle or use Joint Limits. Save the completed half.

<img src="/media/6 legs walking linkage robot/joint5.gif" alt="Completed half-robot" style="width:46%;" />

## Step 12: Complete Robot

1. Create a new design and use `Insert Derive` to insert the half-robot.
2. Ground its `base`; all joints should remain intact.
3. Copy the entire derived component and rigid-joint the two base plates 40 mm apart horizontally.

::: info
A physical robot would need additional plastic or aluminium plates joining the two halves.
:::

<img src="/media/6 legs walking linkage robot/Untitled%2026%2026.png" alt="Two derived halves" style="width:45%;" /><img src="/media/6 legs walking linkage robot/Untitled%2027%2026.png" alt="Completed six-legged robot" style="width:45%;" />

<div style="text-align:CENTER"><h2>Complete!</h2></div>

> **Translation notice:** This English page was generated automatically by AI and has not yet been reviewed by a human. It will be checked and revised page by page when time permits.
