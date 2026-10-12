# Sumo Robot

This chapter assembles the sumo robot shown below.

<img src="/media/Sumo Robot/image-20230612111644775.png" alt="Completed sumo robot" style="zoom:80%;" />

[[TOC]]

## Step 1: Preparation and Files

Download and extract the component archive. In Fusion's Data Panel, click `Upload` and drag the extracted files into the upload area.

::: info
<a href="/media/Sumo Robot/SumoComponent.zip">Download SumoComponent.zip</a>
:::

<img src="/media/Sumo Robot/image-20230417102737030.png" alt="Upload button" style="width:46%;" />
<img src="/media/Sumo Robot/image-20230417103121527.png" alt="Selecting component files" style="width:45%;" /><img src="/media/Sumo Robot/image-20230417103138530.png" alt="Uploading the files" style="width:45%;" />

## Step 2: Build the Chassis

### Draw the Bottom Plate

Start a new design and create a component named `bottom`.

<img src="/media/Sumo Robot/Screenshot 2022-03-14 142246.png" alt="New design" style="width:45%;" /> <img src="/media/Sumo Robot/Screenshot 2022-03-14 142311.png" alt="Bottom component" style="width:45%;" />

Activate `bottom`, create a sketch and follow the dimensioned drawing.

<img src="/media/Sumo Robot/Screenshot 2022-03-14 142341-16472534115661.png" alt="Activating bottom" style="width:45%;" /><img src="/media/Sumo Robot/Screenshot 2022-03-14 142411-16472534165382.png" alt="Bottom sketch" style="width:45%;" />
<img src="/media/Sumo Robot/image-20230606110748944.png" alt="Bottom-plate drawing" style="zoom:67%;" />

Draw a rectangle with `R` and a vertical centreline with `L`. Apply Coincident between the centreline and origin.

<img src="/media/Sumo Robot/image-20230606101746797.png" alt="Rectangle and centreline" style="width:45%;" /><img src="/media/Sumo Robot/image-20230606101837636.png" alt="Centreline at origin" style="width:45%;" />

Open `Change Parameters` and add `thickness`, `carLength`, `carWidth`, `gearBoxLength`, `gearBoxWidth` and `ballCastorLength` with the values shown. Parameter names cannot contain spaces; values may include units or expressions.

<img src="/media/Sumo Robot/Screenshot 2022-03-14 143148.png" alt="Change Parameters" style="width:45%;" /><img src="/media/Sumo Robot/image-20230606102804131.png" alt="Add User Parameter" style="width:45%;" />
<img src="/media/Sumo Robot/Screenshot 2022-03-14 143228.png" alt="Parameter fields" style="width:45%;" /><img src="/media/Sumo Robot/image-20230606103019568.png" alt="Chassis parameters" style="width:45%;" />

Set rectangle length and width to `carLength` and `carWidth`, and its lower edge to `gearBoxLength` from the origin. Fully constrain the sketch. From the origin, draw a horizontal construction line to the edge, then add a centre rectangle and two circles. Add a centreline, make the circles Equal and Symmetric, and dimension the layout with `gearBoxWidth`. Mirror it to the opposite side.

<img src="/media/Sumo Robot/image-20230606103859258.png" alt="Parametric chassis rectangle" style="width:45%;" /><img src="/media/Sumo Robot/image-20230606102015921.png" alt="Gearbox mounting geometry" style="width:45%;" />
<img src="/media/Sumo Robot/image-20230606104218744.png" alt="Constrained gearbox mount" style="width:45%;" /><img src="/media/Sumo Robot/image-20230606102217970.png" alt="Mirrored gearbox mount" style="width:45%;" />

Draw the upper geometry about the centreline, using Equal and Symmetry.

<img src="/media/Sumo Robot/image-20230606110706663.png" alt="Completed chassis sketch" style="zoom:67%;" />

Extrude by `thickness` and fillet the four corners to `3 mm` so the manufactured plate has no sharp corners.

<img src="/media/Sumo Robot/image-20230606110845455.png" alt="Extruded bottom plate" style="width:45%;" /><img src="/media/Sumo Robot/image-20230606110929998.png" alt="Filleted plate corners" style="width:45%;" />

Right-click `bottom` and choose `Ground`. All later joints will then be referenced to this fixed component.

<img src="/media/Sumo Robot/Screenshot 2022-03-14 143856.png" alt="Grounding the bottom plate" style="zoom:60%;" />

### Insert Chassis Components

Reactivate the top level. Drag the ball caster from the uploaded library into the design and joint it to the chassis.

<div style="text-align:CENTER"><img src="/media/Sumo Robot/Screenshot 2022-03-14 143522-16472540795493.png" alt="Inserting the caster" style="width:45%;" /><img src="/media/Sumo Robot/image-20230606105710270.png" alt="Caster joint" style="width:45%;" /></div>
<img src="/media/Sumo Robot/image-20230606105803816.png" alt="Caster joint settings" style="width:45%;" /><img src="/media/Sumo Robot/image-20230606111054277.png" alt="Caster installed" style="width:45%;" />

Insert `70093L`, right-click it in the Browser and create a `Rigid Group`, then joint it to the bottom plate.

<img src="/media/Sumo Robot/image-20230606111259719.png" alt="Inserted 70093L" style="width:45%;" /><img src="/media/Sumo Robot/image-20230606111328707.png" alt="Rigid gearbox group" style="width:45%;" />
<img src="/media/Sumo Robot/image-20230606111406545.png" alt="Gearbox jointed to chassis" style="width:46%;" />

Repeat for `70093R` and both Tamiya 56 mm sport tyres. Joint each tyre at the gearbox hex-shaft centre with a `15 mm` offset and Revolute motion.

<img src="/media/Sumo Robot/image-20230606111457653.png" alt="Right gearbox and tyres" style="width:50%;" />
<img src="/media/Sumo Robot/Screenshot 2022-03-14 144205.png" alt="Wheel joint origin" style="width:45%;" /><img src="/media/Sumo Robot/image-20230606111542122.png" alt="Wheel revolute joint" style="width:45%;" />

## Step 3: Create and Assemble the Upper Plate

### Draw the Top Plate

At the top level, create a component named `top`.

<img src="/media/Sumo Robot/image-20230606111715644.png" alt="Top component" style="width:50%;" />

Activate it and create an Offset Plane `40 mm` above the bottom plate. The workshop provides 20 and 8 mm hex spacers; combine available sizes or add printed spacers when another height is required.

<img src="/media/Sumo Robot/image-20230606111904068.png" alt="Offset Plane command" style="width:45%;" /><img src="/media/Sumo Robot/image-20230606112000008.png" alt="40 mm offset plane" style="width:45%;" />

Sketch on the plane and press `P` to project the bottom plate.

<img src="/media/Sumo Robot/image-20230606112102805.png" alt="Top-plate sketch plane" style="width:45%;" /><img src="/media/Sumo Robot/image-20230606112303689.png" alt="Projected bottom plate" style="width:45%;" />

Hide other components. Draw a horizontal line `60 mm` from the bottom edge. Convert the gearbox mounting geometry and two rectangles to construction geometry. Create the top outline 5 mm inside the required boundaries, place four Equal Ø3 mm mounting holes at the corners, extrude by `thickness`, and fillet the remaining sharp corners to `3 mm`.

<img src="/media/Sumo Robot/image-20230606112450050.png" alt="Top-plate reference line" style="width:45%;" /><img src="/media/Sumo Robot/image-20230606112545691.png" alt="Top outline" style="width:45%;" />
<img src="/media/Sumo Robot/image-20230606112723830.png" alt="Top mounting holes" style="width:45%;" /><img src="/media/Sumo Robot/image-20230606112812734.png" alt="Extruded top plate" style="width:45%;" />
<img src="/media/Sumo Robot/image-20230606113047174.png" alt="Filleted top plate" style="width:45%;" />

### Install the Arduino UNO

With `top` active, sketch on its top face and create parameters `unoX` and `unoY` for the UNO position.

<img src="/media/Sumo Robot/Screenshot 2022-03-14 145403.png" alt="UNO mounting sketch" style="width:45%;" /><img src="/media/Sumo Robot/image-20230606114115703.png" alt="UNO position parameters" style="width:45%;" />

Using the inch-derived UNO dimensions shown, draw three Equal Ø3 mm holes. The fourth is omitted because it lies too close to another top-plate feature. Locate them with `unoX` and `unoY`, then cut the holes.

<img src="/media/Sumo Robot/Screenshot 2022-03-14 145653.png" alt="UNO hole dimensions" style="width:45%;" /><img src="/media/Sumo Robot/image-20230606114208144.png" alt="Three UNO holes" style="width:45%;" />
<img src="/media/Sumo Robot/Screenshot 2022-03-14 145923.png" alt="Cut UNO holes" style="width:46%;" />

Show the sketch containing the four chassis-spacer holes and extrude them down through the bottom plate as well.

<img src="/media/Sumo Robot/image-20230606114442833.png" alt="Cutting spacer holes through the bottom" style="width:46%;" />

Insert the Arduino UNO, make its parts a Rigid Group, and joint it to the top plate with `20 mm` offset.

<img src="/media/Sumo Robot/Screenshot 2022-03-14 150119.png" alt="Inserting the UNO" style="width:45%;" /><img src="/media/Sumo Robot/Screenshot 2022-03-14 150148.png" alt="UNO rigid group" style="width:45%;" />
<img src="/media/Sumo Robot/image-20230607132946406.png" alt="UNO installed" style="width:45%;" />

### Insert Hex Spacers

At the top level create `double hex`. Activate it, insert two `hex spacer M3x20` occurrences and joint them end-to-end.

<img src="/media/Sumo Robot/Screenshot 2022-03-14 150401.png" alt="Double-hex component" style="width:45%;" /><img src="/media/Sumo Robot/Screenshot 2022-03-14 150504.png" alt="Two hex spacers" style="width:45%;" />
<img src="/media/Sumo Robot/Screenshot 2022-03-14 150528.png" alt="Jointed 40 mm spacer" style="width:46%;" />

Copy it three times and joint all four assemblies to the chassis.

<img src="/media/Sumo Robot/Screenshot 2022-03-14 150654.png" alt="Four double spacers" style="width:45%;" /><img src="/media/Sumo Robot/image-20230417111522425.png" alt="Spacers jointed to chassis" style="width:45%;" />

Copy one 20 mm spacer three times and joint those three spacers to the UNO holes.

<img src="/media/Sumo Robot/image-20230607133230591.png" alt="Selecting one 20 mm spacer" style="width:45%;" />
<img src="/media/Sumo Robot/image-20230607133156532.png" alt="Copied UNO spacers" style="width:45%;" />
<img src="/media/Sumo Robot/image-20230607133644765.png" alt="UNO spacers installed" style="width:46%;" />

After assembly, drag parts gently to confirm that every intended component is fixed.

## Step 4: Install Sensors and Battery

### Cut the Bottom Plate

Create `sensorX`, `sensorY` and `batteryY` to control line-sensor and battery-holder locations.

<img src="/media/Sumo Robot/image-20230607134343084.png" alt="Sensor parameters" style="width:45%;" /><img src="/media/Sumo Robot/image-20230912094050541.png" alt="Battery parameter" style="width:45%;" />
<img src="/media/Sumo Robot/image-20230607134746583.png" alt="Completed position parameters" style="width:46%;" />

Activate `bottom`, sketch on it and hide other components.

<img src="/media/Sumo Robot/image-20230417112156133.png" alt="Bottom sensor sketch" style="width:46%;" />

For one line sensor, create two mounting holes: the lower hole is positioned by `sensorX` and `sensorY`, and the upper is 11 mm above it. Join their centres with construction geometry and add an `11 × 5.5 mm` centre rectangle at the midpoint. Add an `8 × 8 mm` opening 8 mm from the lower hole for resistor adjustment, plus the indicated wiring rectangle and round hole.

<img src="/media/Sumo Robot/image-20230912125415665.png" alt="Line-sensor openings" style="width:46%;" />

Create a chassis centreline and mirror the complete sensor geometry to the other side.

<img src="/media/Sumo Robot/image-20230912125757947.png" alt="Mirrored line-sensor openings" style="width:46%;" />

On the centreline, draw the battery-holder rectangle. Add a horizontal line constrained by Midpoint to the rectangle centre, place Equal Ø3 mm holes at its ends, and set the rectangle's bottom position to `batteryY`. Cut all openings from the plate.

<img src="/media/Sumo Robot/image-20230607140634450.png" alt="Battery-holder sketch" style="width:45%;" /><img src="/media/Sumo Robot/image-20230912125942013.png" alt="Cut bottom openings" style="width:45%;" />

### Insert Line Sensors and Battery Holder

Return to the top level. Insert two `Line Sensor` components and one `Battery Shell`.

<img src="/media/Sumo Robot/image-20230912105216484.png" alt="Bottom component layout" style="zoom:80%;" />
<img src="/media/Sumo Robot/image-20230912130145641.png" alt="Inserted sensors and battery shell" style="width:65%;" />

Joint both line sensors beneath the chassis, then install the battery holder and show all components.

<img src="/media/Sumo Robot/image-20230912130359051.png" alt="Jointing a line sensor" style="width:65%;" />
<img src="/media/Sumo Robot/image-20230912130537577.png" alt="Bottom components installed" style="width:65%;" />

### Cut the Top Plate and Install IR Sensors

Create `IRSensorX` and `IRSensorY`.

<div style="text-align:CENTER"><img src="/media/Sumo Robot/Screenshot 2022-03-14 154808.png" alt="IR-sensor sketch" style="width:45%;" /><img src="/media/Sumo Robot/image-20230608095813295.png" alt="IR-sensor parameters" style="width:45%;" /></div>

Activate `top`, hide the UNO/spacers and sketch on the top plate. Draw a construction centreline. Place an Ø3 mm hole using `IRSensorX` and `IRSensorY`, mirror it to the other side, and place a third Equal hole on the centreline aligned horizontally with the outer holes. Cut all three.

<img src="/media/Sumo Robot/image-20230608095453257.png" alt="IR-sensor hole sketch" style="width:45%;" /><img src="/media/Sumo Robot/image-20230608100112602.png" alt="Three IR holes" style="width:45%;" />

At the top level, insert three `IR Sensor (FC51)` components and joint them to the top plate. Point the outer sensors 45° left and right. Offset every sensor upward by `3 mm`; physical assembly needs 3 mm washers so the leads are not bent.

<img src="/media/Sumo Robot/image-20230608100830730.png" alt="Three IR sensors" style="width:45%;" /><img src="/media/Sumo Robot/Screenshot 2022-03-14 160003.png" alt="IR sensor joint" style="width:45%;" />
<img src="/media/Sumo Robot/image-20230912130654751.png" alt="Installed IR sensors" style="width:40%;" />

## Step 5: Front Guard and Wedge

### Create the Printed Brackets

At the top level create `triangle`, hide everything except it and `bottom`, activate it and sketch on YZ.

<img src="/media/Sumo Robot/image-20230608101812150.png" alt="Triangle component" style="width:45%;" /><img src="/media/Sumo Robot/image-20230608101955683.png" alt="Triangle sketch plane" style="width:45%;" />

Project the top of the bottom plate and draw the bracket to the dimensions shown. Extrude symmetrically with total length `10 mm`.

<img src="/media/Sumo Robot/image-20230608102058607.png" alt="Bracket reference" style="width:45%;" /><img src="/media/Sumo Robot/image-20230608102350934.png" alt="Bracket profile" style="width:45%;" />
<img src="/media/Sumo Robot/image-20230608102504334.png" alt="Extruded bracket" style="width:45%;" />

Sketch on the 30° face, add a centreline and two Ø3 mm holes, then cut `10 mm` deep.

<img src="/media/Sumo Robot/image-20230612095122448.png" alt="30-degree face sketch" style="width:45%;" /><img src="/media/Sumo Robot/image-20230612095312862.png" alt="30-degree mounting holes" style="width:45%;" />
<img src="/media/Sumo Robot/image-20230612095354125.png" alt="Cut bracket holes" style="width:45%;" />

Repeat on the 45° face using the dimensions shown.

<img src="/media/Sumo Robot/image-20230612095542989.png" alt="45-degree mounting holes" style="width:45%;" /><img src="/media/Sumo Robot/image-20230612095637236.png" alt="Completed sloping-face holes" style="width:45%;" />

Sketch underneath and add two Ø3 mm chassis-mounting holes. Move them rearwards so they do not intersect the holes from the sloping faces.

<img src="/media/Sumo Robot/image-20230612100237460.png" alt="Bottom bracket sketch" style="width:45%;" /><img src="/media/Sumo Robot/image-20230612100316645.png" alt="Bottom mounting holes" style="width:45%;" />
<img src="/media/Sumo Robot/image-20230612100419807.png" alt="Checking hole intersections" style="width:45%;" />

### Mount the Brackets

Show and activate `bottom`, then sketch on it.

<img src="/media/Sumo Robot/image-20230612100510083.png" alt="Bottom mounting sketch" style="width:45%;" /><img src="/media/Sumo Robot/image-20230612100644024.png" alt="Bracket references" style="width:45%;" />

Create parameters `triangleX` and `triangleY`.

<img src="/media/Sumo Robot/image-20230613134513356.png" alt="Bracket position parameters" style="width:46%;" />

Draw a centreline and two horizontal construction lines positioned by `triangleY` and `10 mm`. Place two Equal Ø3 mm holes aligned vertically, mirror them to the other side, and cut all four from the bottom plate.

<img src="/media/Sumo Robot/image-20230613134643619.png" alt="Four bracket holes" style="width:45%;" /><img src="/media/Sumo Robot/image-20230612102956370.png" alt="Cut chassis mounting holes" style="width:45%;" />

At the top level, copy the `triangle` and joint both brackets to the plate.

<img src="/media/Sumo Robot/image-20230612101234261.png" alt="Two brackets" style="width:45%;" /><img src="/media/Sumo Robot/image-20230612103154273.png" alt="Brackets jointed to chassis" style="width:45%;" />

### Draw the Wedge and Front Guard

Create `front plane` and sketch on either bracket's 30° face.

<img src="/media/Sumo Robot/image-20230612103344352.png" alt="Front-plane component" style="width:45%;" /><img src="/media/Sumo Robot/image-20230612103612573.png" alt="30-degree sketch plane" style="width:45%;" />

Project both brackets, draw a centreline through the origin and a rectangle whose top meets the top of the 30° faces. Extrude by `thickness`.

<img src="/media/Sumo Robot/image-20230612103706799.png" alt="Wedge sketch" style="width:45%;" /><img src="/media/Sumo Robot/Screenshot 2023-06-12 103848.png" alt="Dimensioned wedge" style="width:45%;" />
<img src="/media/Sumo Robot/image-20230612104247196.png" alt="Extruded wedge" style="width:50%;" />

Sketch on a 45° face. Project both 45° bracket faces and the **top edge of the wedge**. Draw a 70 mm-wide rectangle using that projected edge and extrude by `thickness`. Joint the wedge/guard component to the brackets.

::: danger
Inspect the side view and make sure the wedge and guard bodies do not overlap or collide.
:::

<img src="/media/Sumo Robot/image-20230612104347794.png" alt="Guard sketch plane" style="width:45%;" /><img src="/media/Sumo Robot/Screenshot 2022-03-14 171823.png" alt="Guard projections" style="width:45%;" />
<img src="/media/Sumo Robot/Screenshot 2022-03-14 172106.png" alt="Guard rectangle" style="width:45%;" /><img src="/media/Sumo Robot/Screenshot 2022-03-14 172642.png" alt="Wedge and guard" style="width:45%;" />

### Make an Opening for the Forward IR Sensor

Activate `front plane` and hide the guard body. Sketch on the face of the forward IR sensor and draw a Ø15 mm circle centred between its emitter and receiver.

<img src="/media/Sumo Robot/image-20230612110101604.png" alt="Hidden front guard" style="width:45%;" /><img src="/media/Sumo Robot/image-20230612110314805.png" alt="IR projection circle" style="width:45%;" />

Extrude the circle as a **new body** farther than the chassis length, with `Taper Angle = 5°`. The taper approximates the sensor's field of view; choose the actual angle from sensor measurements or specifications.

<img src="/media/Sumo Robot/image-20230612110644767.png" alt="Tapered sensor field body" style="width:50%;" />

Show the guard, sketch on its front face and use `Intersect` to obtain the section where the tapered field-of-view body crosses the guard.

<img src="/media/Sumo Robot/image-20230612110947501.png" alt="Guard-face sketch" style="width:45%;" /><img src="/media/Sumo Robot/image-20230612111124576.png" alt="Intersect command" style="width:45%;" />
<img src="/media/Sumo Robot/image-20230612111159449.png" alt="Intersection ellipse" style="width:45%;" />

Using the ellipse centre, draw a `35 × 35 mm` square and cut it through the guard so the emitted and reflected infrared path is unobstructed.

<img src="/media/Sumo Robot/image-20230612111329919.png" alt="Guard opening sketch" style="width:45%;" /><img src="/media/Sumo Robot/image-20230612111412222.png" alt="Completed sensor opening" style="width:45%;" />

The main design is now complete. Drag each part to verify its joints and run `Interference` to detect physical collisions.

<img src="/media/Sumo Robot/image-20230612111644775.png" alt="Complete robot assembly" style="zoom:50%;" />

## Step 6: Refinement Assignment

Reactivate the top level. Run `Section Analysis` on the world YZ plane (or the robot's side plane) to inspect the centre section.

<img src="/media/Sumo Robot/image-20230612112227922.png" alt="Section Analysis command" style="width:45%;" /><img src="/media/Sumo Robot/image-20230612112346334.png" alt="Robot section view" style="width:45%;" />

The current model has several issues to correct:

1. Lengthen the 30° wedge so it reaches the floor more effectively, and add a thin metal or plastic edge closer to the ground.
2. Move the downward-facing line sensors forwards so the robot detects the ring boundary earlier.
3. Move the triangular brackets rearwards or shorten the chassis. Otherwise, extending the wedge makes the robot longer than the 200 mm competition limit.
4. Move the opponent-detection IR sensors forwards so the front-guard opening can be smaller and opponents are detected earlier.

::: danger
Verify the applicable competition rules. A robot exceeding the permitted dimensions cannot compete.
:::

::: tip
The relevant positions were defined as user parameters. Edit them in `Change Parameters`, regenerate the model, and run `Interference` again before exporting manufacturing files.
:::

<img src="/media/Sumo Robot/Screenshot 2023-06-12 112851.png" alt="Refined sumo robot" style="zoom:50%;" />

> **Translation notice:** This English page was generated automatically by AI and has not yet been reviewed by a human. It will be checked and revised page by page when time permits.
