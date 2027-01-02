# Making a PCB at Home

[[toc]]

This chapter uses a 555 + 4017 LED chaser to demonstrate toner-transfer PCB fabrication.

## Draw the Schematic

Create the schematic by following [Drawing Schematics and PCB Layouts](./繪製電路圖與佈線圖.md).

<img src="/media/自製PCB/image-20231108135901351.png" alt="555 and 4017 LED-chaser schematic" style="width:80%;" />

| Part | Value | Device | Package | Library |
| :-: | :-: | :-: | :-: | :-: |
| C1–C2 | 10u | C-USC0805K | C0805K | rcl (Version 11) |
| IC1 | NE555_SOIC | NE555_SOIC | SOIC127P599X175-8N | IC_Clock-Timing |
| IC2 | 4017D | 4017D | SO16 | 40xx (Version 7) |
| LED1–LED10 | | LEDCHIP-LED0805 | CHIP-LED0805 | adafruit (Version 2) |
| PAD1–PAD2 | | SMD2 | SMD1,27-2,54 | wirepad (Version 2) |
| R1–R2 | 10k | R-US_R0805 | R0805 | rcl (Version 11) |
| R5 | 560 | R-US_R0805 | R0805 | rcl (Version 11) |

Run ERC when finished. Review the expected warnings and mark them `Approved`; correct any actual errors.

<img src="/media/自製PCB/image-20231108165758461.png" alt="ERC results" style="width:40%;" />

## Create the Board Layout

### Place the Components

Set Grid to `100 mil` and Alt to `50 mil`.

<div style="text-align:center;"><img src="/media/自製PCB/image-20231106163901041.png" alt="Grid settings" style="zoom:100%;" /><img src="/media/自製PCB/image-20231106163935062.png" alt="100 mil grid" style="zoom:100%;" /></div>

Arrange the parts approximately as shown. Follow the airwires and keep connected parts close together.

<img src="/media/自製PCB/image-20231108171619517.png" alt="Component placement" style="width:67%;" />

Factory defaults such as 6 mil tracks are too fine for reliable toner-transfer etching. Enter `drc` and enlarge the design rules.

![Opening DRC](/media/自製PCB/image-20231106174447355.png)

- Under `Clearance`, set every Wire/Pad/Via spacing to `0.5 mm`.
- Under `Distance`, set Dimension to `6 mil`.

::: warning
Enter the `mm` unit explicitly where required.
:::

<img src="/media/自製PCB/image-20231107084612289.png" alt="Clearance settings" style="width:45%;" /><img src="/media/自製PCB/image-20231106174637458.png" alt="Board distance" style="width:45%;" />

- Under `Sizes`, set Minimum Width to `0.5 mm` and Minimum Drill to `0.9 mm`.
- Under `Masks`, set Limit to `3 mm`.

<img src="/media/自製PCB/image-20231106174855554.png" alt="Minimum width and drill" style="width:45%;" /><img src="/media/自製PCB/image-20231106174929466.png" alt="Mask limit" style="width:45%;" />

Click `Apply`, **not** `Check`.

<img src="/media/自製PCB/image-20231106174952522.png" alt="Applying the rules" style="zoom:80%;" />

### Route the Board

Start the autorouter.

<img src="/media/自製PCB/image-20231107085040843.png" alt="Autorouter button" style="zoom:80%;" />

A home-made double-sided board would require many accurately drilled and plated/jumpered vias. For this exercise, route primarily as a single-sided board: leave `1 Top` on `Auto` and set `16 Bottom` to `N/A`.

<img src="/media/自製PCB/image-20231106175228116.png" alt="Single-sided autorouter setup" style="zoom:80%;" />

The autorouter may not reach 100%. If it remains below about 90%, enlarge the outline or improve placement. Choose a result with short routes and click `End Job`.

<img src="/media/自製PCB/image-20231108191238412.png" alt="Autorouter results" style="width:67%;" />

The example leaves three unrouted airwires.

<img src="/media/自製PCB/image-20231108191616833.png" alt="Three remaining airwires" style="zoom:60%;" />

For manual routing, reduce Grid Size to `5 mil` or less.

<img src="/media/自製PCB/image-20231107085947972.png" alt="Fine routing grid" style="zoom:80%;" />

Choose Route and set width to `0.5 mm`.

<div style="text-align:center;"><img src="/media/自製PCB/image-20231108191721669.png" alt="Route tool" style="zoom:80%;" /><img src="/media/自製PCB/image-20231109113141047.png" alt="0.5 mm track width" style="zoom:70%;" /></div>

Click an unrouted airwire to begin a red top-layer track. Middle-click to place a via and continue on the blue bottom layer; middle-click again to place a second via and return to red. The example uses three short bottom-layer links and six vias.

<img src="/media/自製PCB/image-20231108191049558.png" alt="Manual routing with vias" style="zoom:50%;" />

Draw a polygon around the outline. Retaining unused copper reduces etchant consumption and etching time.

<img src="/media/自製PCB/image-20231107090059198.png" alt="Polygon command" style="zoom:80%;" />
<img src="/media/自製PCB/image-20231108191847554.png" alt="Completed copper polygon" style="width:50%;" />

## Fabricate the Board

### Print the Toner Artwork

Under Display Layers, show only `1 Top`, `17 Pads` and `18 Vias`.

<img src="/media/自製PCB/image-20231107102555650.png" alt="Visible print layers" style="width:40%;" />

Open `Print`.

<img src="/media/自製PCB/image-20231107092601708.png" alt="Print command" style="zoom:67%;" />

Choose `Print to File (PDF)`, set an output path, enable `Mirror` and `Black`, and set Scale Factor to exactly `1` for full-size output.

<img src="/media/自製PCB/image-20231107093038702.png" alt="PCB print settings" style="width:67%;" />

Lay out several copies in Illustrator, CorelDRAW or free [Inkscape](https://inkscape.org/) so that a failed transfer can be retried.

<img src="/media/自製PCB/image-20231107093438500.png" alt="Multiple artwork copies" style="width:50%;" />

Print on the **smooth side** of toner-transfer paper with a **laser printer**. Inkjet printing will not work.

<img src="/media/自製PCB/PXL_20231107_0144312812.jpg" alt="Printed toner-transfer paper" style="width:50%;" />

### Prepare and Transfer

Cut copper-clad board to approximately `100 × 75 mm`.

::: warning
Do not make it narrower than the transfer machine can grip; for the demonstrated machine, an edge below about 70 mm will not feed reliably.
:::

<img src="/media/自製PCB/PXL_20231107_015510539_cr.jpg" alt="Cut copper-clad board" style="width:50%;" />

Wet-sand gently with 400-grit paper to remove oxide. Typical copper is only about `0.035 mm` thick, so do not sand aggressively. Degrease both sides with detergent or an appropriate cleaner while wearing the required protection.

<img src="/media/自製PCB/PXL_20231107_015648851.jpg" alt="Cleaned copper board" style="width:50%;" />

Dry with paper without touching the clean copper. Leave a 1–2 cm white margin when trimming the transfer artwork.

<img src="/media/自製PCB/PXL_20231107_020055162.jpg" alt="Trimmed transfer artwork" style="width:50%;" />

Attach it with heat-resistant tape. Do not cover any black toner. Centre the artwork, keep enough tape contact area, tape only one short edge and a small part of the long edges, and make sure the paper lies completely flat.

<img src="/media/自製PCB/PXL_20231107_020557765-1699509416821-6.jpg" alt="Artwork taped to copper" style="width:50%;" />

Set the demonstrated transfer machine to approximately 180°C. Feed the taped edge first and support the rigid board through the rollers. Pass it through twice.

::: danger
The board and rollers are extremely hot. Use suitable tools and heat protection; never touch the hot copper directly.
:::

<img src="/media/自製PCB/PXL_20231107_020620272.jpg" alt="Feeding the transfer machine" style="width:45%;" />
<img src="/media/自製PCB/PXL_20231107_021321606.jpg" alt="Board leaving the transfer machine" style="width:45%;" />

Let the board cool, then peel away the tape and transfer paper.

<img src="/media/自製PCB/PXL_20231107_021918898.jpg" alt="Transferred toner pattern" style="width:50%;" />

Inspect every track under magnification. Repair incomplete toner with a permanent marker, taking care around the 0.5 mm tracks and gaps.

<img src="/media/自製PCB/PXL_20231107_022255235.jpg" alt="Magnified toner inspection" style="width:45%;" />
<img src="/media/自製PCB/PXL_20231107_022323541.jpg" alt="Marker repair" style="width:45%;" />

Protect the toner with A4 paper while trimming the board, leaving a 5–10 mm margin. Drill the 0.9 mm vias carefully and repair toner around their edges.

<img src="/media/自製PCB/PXL_20231107_023250833.jpg" alt="Trimmed board" style="width:45%;" />
<img src="/media/自製PCB/PXL_20231107_025112572.jpg" alt="Drilling vias" style="width:45%;" /><img src="/media/自製PCB/PXL_20231107_025414326.jpg" alt="Drilled vias" style="width:45%;" />

Cover all other copper that must remain. On the reverse, retain small copper links where useful instead of adding wire later.

<img src="/media/自製PCB/PXL_20231107_025601797.jpg" alt="Protecting exposed top copper" style="width:45%;" /><img src="/media/自製PCB/PXL_20231107_025950903.jpg" alt="Protected reverse links" style="width:45%;" />

### Etch the Board

Prepare an electronic scale, measuring cup, chemical-resistant shallow container and the specified PCB etchant.

::: danger
Chemical etching must be supervised in a properly equipped, ventilated workspace. Wear chemical-resistant gloves and splash goggles and follow the etchant manufacturer's Safety Data Sheet. If solution contacts the eyes or mouth, rinse immediately with clean water and seek urgent medical advice. Never use food containers again for food after chemical work.
:::

<img src="/media/自製PCB/PXL_20231107_084127141.jpg" alt="Etching equipment" style="width:50%;" />

The demonstrated product uses 20 g of etching powder with 80 ml of warm water (1:4), enough to cover the board. Use the ratio and temperature specified by the actual chemical manufacturer.

<img src="/media/自製PCB/PXL_20231107_084842027.jpg" alt="Measuring etchant powder" style="width:45%;" /><img src="/media/自製PCB/PXL_20231107_085220576.jpg" alt="Dissolved etchant" style="width:45%;" />

Agitate the container gently and turn the board periodically so fresh solution reaches both sides. The original demonstration uses a moving-bed 3D printer with the downloadable <a href="/media/自製PCB/etching_v=5000_a=60.gcode" download>agitation G-code</a>. Only use equipment in ways approved by its manufacturer and workshop supervisor; protect the printer completely from spills and fumes.

Gas bubbles can obscure the copper, so move the board gently with chemical-resistant tweezers when inspecting it. In the example, etching takes roughly 3–4 minutes; excessive time also attacks copper under the toner.

<video controls style="height:400px; display:block; margin:0 auto;" src="/media/自製PCB/PXL_20231107_085413179.TS.mp4"></video>

<img src="/media/自製PCB/PXL_20231107_090917342.jpg" alt="Etched board front" style="width:45%;" /><img src="/media/自製PCB/PXL_20231107_090923045.MP.jpg" alt="Etched board rear" style="width:45%;" />

Inspect for broken tracks or copper bridges. In the example below the etch ran slightly too long, leaving some tracks thin enough to require reinforcement with solder.

<img src="/media/自製PCB/PXL_20231107_091141177.jpg" alt="Inspecting etched tracks" style="width:50%;" />

Used etchant contains dissolved copper and must be handled as hazardous waste. It may be reusable until the reaction becomes too slow.

::: danger
Do not pour copper-bearing etchant into a drain and do not improvise neutralisation or disposal. Store it in a compatible, clearly labelled container with the venting arrangement specified by the chemical supplier, and use your school's hazardous-waste procedure or an authorised local disposal service. Follow local regulations and the product's Safety Data Sheet.
:::

<img src="/media/自製PCB/PXL_20231107_090306169.jpg" alt="Fresh and used etchant" style="width:45%;" /><img src="/media/自製PCB/PXL_20231107_090541924.jpg" alt="Copper-coloured used solution" style="width:45%;" />

### Solder the Circuit

Commercial fabrication would apply photoimageable solder mask. For a prototype, it may be omitted. Lightly sand toner only from pads that must be soldered, leaving toner elsewhere to slow oxidation. Do not sand through the 0.035 mm copper.

<img src="/media/自製PCB/PXL_20231107_092132164.jpg" alt="Prepared solder pads" style="width:45%;" />

When soldering, heat both pad and lead, then feed solder into the joint—not directly onto the iron. Practise SMD soldering before working on this board and use fume extraction and eye protection.

<video controls style="height:400px; display:block; margin:0 100px;" src="/media/自製PCB/PXL_20231107_100706468.TS~2.mp4"></video>

After every component is soldered, connect the top and bottom of each via with trimmed component lead or suitable wire.

<img src="/media/自製PCB/PXL_20231107_104922424.jpg" alt="Completed soldering" style="width:50%;" />

## Finished Result

<video controls style="height:400px; display:block; margin:0 100px;" src="/media/自製PCB/PXL_20231107_110457411.TS.mp4"></video>

> **Translation notice:** This English page was generated automatically by AI and has not yet been reviewed by a human. It will be checked and revised page by page when time permits.
