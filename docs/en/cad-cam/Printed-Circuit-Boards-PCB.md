# Printed Circuit Boards (PCB)

::: info
A printed circuit board, usually abbreviated **PCB** (or sometimes PWB), mechanically supports electronic components and connects them with metal conductors. Traditional boards were made by printing an etch-resistant pattern, which gave the technology its name. Modern fine-pitch boards more commonly use laminated or coated photoresist, exposure and development before the unwanted copper is etched away.
:::

[[TOC]]

## Introduction

A PCB consists mainly of an insulating substrate and conductive metal layers. Common boards contain 1, 2, 4 or 6 copper layers.

### Single-Sided Board

<img src="/media/Printed-Circuit-Boards-PCB/Single Sided.PNG?url" alt="A single-sided PCB with components on the top and soldering on the bottom" />

A single-sided PCB has a substrate and one copper routing layer. The substrate is usually FR-4 glass-fibre laminate, although aluminium-core boards may be used to improve heat dissipation.

### Double-Sided Board

<div style="text-align: CENTER">
<img src="/media/Printed-Circuit-Boards-PCB/DoubleSided.png?url" alt="Double-sided PCB without plated through-holes" /> <img src="/media/Printed-Circuit-Boards-PCB/Double Sided PTH.PNG?url" alt="Double-sided PCB with plated through-holes" />
</div>

A double-sided board has copper tracks on both sides of the substrate. The circuits on the front and back usually need to connect, so copper plating is added inside selected holes to create electrical connections between the two sides.

### Solder Mask

<img src="/media/Printed-Circuit-Boards-PCB/Double Sided PTH Solder Mask.PNG?url" alt="Double-sided PCB with plated through-holes and solder mask" />

The coloured coating—commonly green—protects and insulates the finished circuit. Openings in this **solder mask** expose copper so that components can be soldered. Copper may also be intentionally exposed so that solder can be added to increase the current-carrying capacity of a track.

### Via

A **via** is a deliberately drilled and copper-plated hole that electrically connects tracks on different copper layers.

### Silkscreen Layers

<img src="/media/Printed-Circuit-Boards-PCB/SilkScreen_fromss-538x308.jpg?url" alt="Silkscreen on a PCB" />

The **silkscreen** is the printed text and markings on a board. It helps the assembler identify and position components correctly.

## PCB Manufacturing Process

1. Begin with copper-clad laminate. Copper weight is commonly specified as **1 oz/ft²** or **2 oz/ft²**. A 2 oz board is substantially more expensive, so 1 oz is normally sufficient.
   <img src="/media/Printed-Circuit-Boards-PCB/Core and Copper.png?url" alt="Blank double-sided copper-clad board" />
2. A CNC machine drills the PCB.
   <img src="/media/Printed-Circuit-Boards-PCB/Drilled.png?url" alt="Board with drilled holes" />
3. Both sides are covered with photosensitive etch resist.
   <img src="/media/Printed-Circuit-Boards-PCB/Core and Photo Resist.png?url" alt="Board coated with photoresist" />
4. A negative artwork masks the areas to be etched and leaves the circuit pattern exposed to UV light of the required wavelength.
   <img src="/media/Printed-Circuit-Boards-PCB/Negative.png?url" alt="Negative artwork over the board" />
   <img src="/media/Printed-Circuit-Boards-PCB/Hardened Photo Resist.png?url" alt="Exposed and hardened photoresist" />
5. Exposure hardens the illuminated resist. The unhardened resist is then developed and washed away.
   <img src="/media/Printed-Circuit-Boards-PCB/Hardened Photo Resist no Negative.png?url" alt="Board after removing the negative" />
   <img src="/media/Printed-Circuit-Boards-PCB/Hardened Photo Resist Copper Exposed.png?url" alt="Copper exposed for etching" />
6. The board is immersed in an etchant that removes unwanted copper, leaving the circuit pattern. The remaining hardened resist is then cleaned away.
   <img src="/media/Printed-Circuit-Boards-PCB/Etched PCB.png?url" alt="Etched PCB" />
   <img src="/media/Printed-Circuit-Boards-PCB/Double Sided non-PTH2.PNG?url" alt="Tracks revealed after removing photoresist" />
7. The board is plated so that the walls of vias and other drilled holes are coated with copper.
   <img src="/media/Printed-Circuit-Boards-PCB/Double Sided PTH2.PNG?url" alt="Copper-plated through-holes" />
8. Similar photographic processes apply the solder mask and white silkscreen. Finally, exposed copper is finished with tin or, in some processes, gold.
   <img src="/media/Printed-Circuit-Boards-PCB/Double Sided PTH and masked.png?url" alt="Finished board with solder mask and plated exposed copper" />

## Surface-Mount and Through-Hole Technology (SMD and THT)

<img src="/media/Printed-Circuit-Boards-PCB/image-20220111140806262.png?url" alt="PCB features and terminology" />

The photograph identifies the features introduced above. White reference text belongs to the **silkscreen**; copper conductors are called **tracks**; and the board also contains through-hole pads, SMD pads and vias.

## Through-Hole vs Surface-Mount Components

<img src="/media/Printed-Circuit-Boards-PCB/image-20220111141956521.png?url" alt="Through-hole and surface-mount components" />

Consumer electronics from the 1980s and 1990s often used mostly through-hole components. Manufacturing was less advanced, circuits were generally less dense, and through-hole parts were easier to solder by hand. Since the 2000s, circuits have become more complex and multilayer boards increasingly common, so most mass-produced electronics use surface-mount devices. SMD parts are much smaller and their leads do not pass through the board, leaving inner and opposite-side layers free for denser routing. Many modern integrated circuits are now released only in SMD packages rather than THT versions.

Source: [Altium](https://www.altium.com/)

> **Translation notice:** This English page was generated automatically by AI and has not yet been reviewed by a human. It will be checked and revised page by page when time permits.
