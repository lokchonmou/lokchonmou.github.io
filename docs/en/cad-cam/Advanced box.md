# Advanced Box

::: info
Large enclosures made only from thin plastic sheet can break apart easily. Thicker sheet is heavier and harder to machine. A modular aluminium-extrusion frame provides a rigid internal structure while allowing thinner panels.
:::

[[TOC]]

## Files

Download and extract the STEP models, then use `Upload` in Fusion's Data Panel to import them.

<a href="/media/Advanced box/useful_robotics_component_step.zip" download>Download the component files</a>

<img src="/media/Advanced box/advbox14.gif" alt="Uploading the STEP models" style="width:50%;" />

## 1. Create the Six Panels

Create the six panels by following Sections 1 and 2 of the [Simple Box](./Simple%20Box.md) chapter. Open `Change Parameters` and set the internal length, width and height to the values shown.

<img src="/media/Advanced box/image-20220610104616486.png" alt="Advanced-box parameters" style="width:80%;" />
<img src="/media/Advanced box/image-20220610105201818.png" alt="Six box panels" style="width:50%;" />

## 2. Create the Aluminium Frame

### About Aluminium Extrusion

<img src="/media/Advanced box/Aluminium_Profile_Cube.jpg" alt="Aluminium-extrusion cube" style="width:50%;" />

Two common connection methods are:

- **External triangular brackets:** strong and well suited to large loaded structures, but remain visible.

  <img src="/media/Advanced box/large-16548296110601.png" alt="External aluminium corner bracket" style="width:50%;" />
  [Reference model](https://grabcad.com/library/aluminium-corner-bracket-2028-1)

- **Internal L-connectors:** hidden inside the extrusion slots for a cleaner appearance.

  <img src="https://d2t1xqejof9utc.cloudfront.net/screenshots/pics/e39e8a2dd7aa325a263ab2e938b129bc/large.jpg" alt="Internal L-connector" style="width:45%;" /><img src="/media/Advanced box/large-16548296342264.jpeg" alt="L-connector in extrusion" style="width:45%;" />
  [Reference model](https://grabcad.com/library/l-joint-2020-3030-1)

A rectangular frame uses 12 extrusions in three lengths corresponding to the enclosure's length, width and height. Because each extrusion has finite width, those lengths depend on the assembly order and are not always equal to the enclosure dimensions. Plastic panels are normally fixed to 2020 extrusion slots with M5 screws and T-nuts.

<img src="/media/Advanced box/T-Type-M4-Nut-For-20X20-Aluminium-Profile-10-Pcs.png" alt="T-nut for aluminium extrusion" style="width:50%;" />

### Lengthwise Extrusions

Hide the `left` component and press `I` to measure the `300 mm` internal length.

<img src="/media/Advanced box/image-20220610105232307.png" alt="Measuring the internal length" style="width:50%;" />

Use `Insert Derive` to bring the complete extrusion into the design as a component.

<img src="/media/Advanced box/advbox1.gif" alt="Deriving the extrusion" style="width:50%;" />

Measure the imported part. It is `250 mm`, so it must be extended by `50 mm`.

<img src="/media/Advanced box/image-20220610110028591.png" alt="Measuring the extrusion" style="width:50%;" />

Activate the extrusion component and press `E` to extend its end face by `50 mm`; no additional sketch is required.

<img src="/media/Advanced box/image-20220610110059920.png" alt="Selecting the extrusion end" style="width:45%;" /><img src="/media/Advanced box/image-20220610110124397.png" alt="Extending by 50 mm" style="width:45%;" />

Reactivate the top level. Press `J`, select the extrusion's central hole and the inside corner of `back`. Use approximately `X = -10 mm - thickness` and `Y = -10 mm` so that the extrusion sits just inside the enclosure. Axis names and signs may differ according to selection order.

<img src="/media/Advanced box/image-20220610110229796.png" alt="Selecting joint origins" style="width:45%;" /><img src="/media/Advanced box/image-20220610110351273.png" alt="Joint offsets" style="width:45%;" />

At the top level, select `2020 Aluminium v1:1`, copy with `Ctrl-C` and paste with `Ctrl-V`.

<img src="/media/Advanced box/image-20220610110501935.png" alt="Copying the extrusion" style="width:50%;" />

Joint the copy on the opposite side, then repeat until four lengthwise extrusions are installed.

<img src="/media/Advanced box/image-20220610110559902.png" alt="Second lengthwise extrusion" style="width:45%;" /><img src="/media/Advanced box/image-20220610120822909.png" alt="Jointing the opposite extrusion" style="width:45%;" />
<img src="/media/Advanced box/image-20220610153123797.png" alt="Four lengthwise extrusions" style="width:50%;" />

Show all six panels and run `Interference` to check that no parts overlap because of an incorrect joint.

<img src="/media/Advanced box/advbox2.gif" alt="First interference check" style="width:50%;" />

### Widthwise Extrusions

Use `Insert Derive` to import a fresh, unmodified extrusion as a separate component.

::: warning
Do not copy the lengthwise component: copied occurrences share the same definition, so editing one would change every copy to the same length.
:::

<img src="/media/Advanced box/image-20220610153531020.png" alt="Deriving a separate width extrusion" style="width:50%;" />

The enclosure is `200 mm` wide. Subtract two 20 mm extrusions, leaving `160 mm`; shorten the original 250 mm extrusion by `90 mm`.

<img src="/media/Advanced box/image-20220610153625355.png" alt="Width calculation" style="width:45%;" /><img src="/media/Advanced box/image-20220610153701824.png" alt="Shortening the extrusion" style="width:45%;" />

Because the rounded edges do not provide a centreline, joint the extrusion's central hole to the corner of the `right` panel. Use approximately `X = -10 mm`, `Y = -10 mm`, `Z = 20 mm`, adjusting signs for your selection order.

<img src="/media/Advanced box/image-20220610154032317.png" alt="Width-extrusion joint origin" style="width:45%;" /><img src="/media/Advanced box/image-20220610154120564.png" alt="Width-extrusion joint offsets" style="width:45%;" />

At the top level, copy this component three times and create four joints in total.

<img src="/media/Advanced box/advbox3.gif" alt="Installing four widthwise extrusions" style="width:50%;" />

Show all components and run `Interference` again.

<img src="/media/Advanced box/advbox4.gif" alt="Second interference check" style="width:50%;" />

### Vertical Extrusions

Derive a third fresh extrusion component.

<img src="/media/Advanced box/image-20220610160711629.png" alt="Third extrusion component" style="width:50%;" />

The enclosure is `80 mm` high. After subtracting the two 20 mm horizontal members, each vertical extrusion is `40 mm`; shorten the 250 mm source by `210 mm`. Activate the component and press `E`. If other bodies are affected, restrict `Objects to Cut` to the current component or hide the others first.

<img src="/media/Advanced box/image-20220610160753189.png" alt="Selecting the vertical extrusion" style="width:45%;" /><img src="/media/Advanced box/image-20220610160842191.png" alt="Shortening it by 210 mm" style="width:45%;" />

Joint it underneath the `top` panel using the offsets shown.

<img src="/media/Advanced box/image-20220610160924989.png" alt="Vertical joint origin" style="width:45%;" /><img src="/media/Advanced box/image-20220610161009950.png" alt="Vertical joint offsets" style="width:45%;" />

Copy and joint four vertical extrusions, show all components and run a final `Interference` check. The frame now contains all 12 members.

<img src="/media/Advanced box/advbox5.gif" alt="Complete 12-member frame" style="width:50%;" />

## Final Assembly and Mounting Holes

### Final Assembly

Drag the enclosure gently to identify panels that are not yet fully jointed.

<img src="/media/Advanced box/advbox6.gif" alt="Testing unjointed panels" style="width:50%;" />

Press `J` and joint panel corners to one another, not to the aluminium members. If selecting the intended joint origin is difficult, hover over the required face and hold `Ctrl` to lock that face.

<img src="/media/Advanced box/advbox8.gif" alt="Locking a joint face" style="width:45%;" />
<img src="/media/Advanced box/advbox9.gif" alt="Jointing two panels" style="width:45%;" />

Drag the model again; every panel and extrusion should move as one assembly.

<img src="/media/Advanced box/advbox7.gif" alt="Testing the complete assembly" style="width:50%;" />

### Mounting Holes

Activate `right` and create a sketch on its surface. Hide its body temporarily, press `P` to project the extrusion slots, then show the body again.

<img src="/media/Advanced box/advbox10.gif" alt="Projecting the extrusion slots" style="width:50%;" />

Draw four holes approximately as shown. Add a middle hole if the panel may bow without support.

<img src="/media/Advanced box/image-20220613091211185.png" alt="Side-panel hole locations" style="width:45%;" /><img src="/media/Advanced box/image-20220613091308072.png" alt="Dimensioned holes" style="width:45%;" />

Press `E`, choose `To Object`, and cut through to the opposite panel. Under `Objects to Cut`, select only `right` and `left` so that the aluminium remains intact.

<img src="/media/Advanced box/image-20220613091506801.png" alt="Cutting both side panels" style="width:50%;" />

Activate `back` and repeat the projection workflow.

<img src="/media/Advanced box/advbox11.gif" alt="Projecting rear mounting locations" style="width:50%;" />

You can either place holes over the slots and use T-nuts, or screw into the extrusion end holes. End holes are not normally threaded, so confirm with the supplier whether they can tap them, whether the thread is M5 or M6, and how deep it will be.

<img src="/media/Advanced box/image-20220613092526409.png" alt="Extrusion end-hole option" style="width:50%;" />

Use `To Object` to cut both opposite panels, again excluding the extrusion from `Objects to Cut`.

<img src="/media/Advanced box/image-20220613092658316.png" alt="Cutting opposite panels" style="width:50%;" />

Repeat for the remaining panel pairs.

<img src="/media/Advanced box/advbox12.gif" alt="Remaining mounting holes" style="width:45%;" />
<img src="/media/Advanced box/image-20220613093906555.png" alt="Panel hole pattern" style="width:45%;" />
<img src="/media/Advanced box/image-20220613094011322.png" alt="Completed mounting holes" style="width:45%;" />

## Complete

<img src="/media/Advanced box/advbox13.gif" alt="Completed advanced box" style="width:50%;" />

> **Translation notice:** This English page was generated automatically by AI and has not yet been reviewed by a human. It will be checked and revised page by page when time permits.
