# Ordering PCB Manufacturing

This example uses JLCPCB, a service commonly seen in maker videos, because it is based in Shenzhen, ships quickly, accepts orders as small as five boards, and provides interactive options with instant pricing. PCB prices include setup and area costs, so ordering 50 boards does not necessarily cost exactly five times as much as ordering 10.

The website, prices and options may change after this article is written. This is an independent tutorial and not a paid promotion.

[[TOC]]

## Export Manufacturing Files

After checking the design and positioning all value/name labels, export the files for manufacturing. PCB factories accept a standard set of **Gerber** and drill files. This workflow produces eight files:

1. `*.GKO` — mechanical outline and milling paths (`20: Dimension`, `48: Milling`).
2. `*.CMP` — component-side copper, pads and vias (`1: Top`, `17: Pads`, `18: Vias`).
3. `*.SOL` — solder-side copper, pads and vias (`16: Bottom`, `17: Pads`, `18: Vias`).
4. `*.PLC` — top silkscreen. The basic set uses `20 Dimension`, `21 tPlace` and `25 tNames`; add `27 tValue` and `51 tDoc` where useful.
5. `*.PLS` — bottom silkscreen, using `20 Dimension`, `22 bPlace` and `26 bNames`, optionally `28 bValue` and `52 bDoc`.
6. `*.STC` — top solder-mask openings (`29 tStop`). This layer may also be used to make a solder-paste stencil.
7. `*.STS` — bottom solder-mask openings (`30 bStop`).
8. `*.DRD` — drill data (`44 Drills`, `45 Holes` and additionally `46 Milling`).

The CAM job shown below generates these manufacturing outputs.

<img src="/media/代工生產PCB/image-20230508104040580.png" alt="PCB CAM outputs" style="zoom:50%;" />

Open `CAM Processor` from the toolbar.

<img src="/media/代工生產PCB/image-20220125204016833.png" alt="CAM Processor button" style="width:45%;" /><img src="/media/代工生產PCB/image-20230508110828616.png" alt="CAM Processor window" style="width:45%;" />

Choose `Load Job File` and then `Open CAM File`.

<img src="/media/代工生產PCB/image-20230508110929123.png" alt="Open CAM File" style="width:50%;" />

::: info
Download the <a href="/media/代工生產PCB/jlcpcb_2_layer_v9.cam" download="jlcpcb_2_layer_v9.cam">two-layer JLCPCB CAM job</a>.
:::

Locate and open the downloaded file.

<img src="/media/代工生產PCB/image-20230508111433072.png" alt="Opening the CAM job" style="zoom:50%;" />

Confirm that the seven Gerber sections and the drill section are present, and that the unit is `Metric`. Click `Process Job`.

<img src="/media/代工生產PCB/image-20220127115942602.png" alt="CAM job sections" style="width:45%;" /><img src="/media/代工生產PCB/image-20230508111733126.png" alt="Processing the CAM job" style="width:45%;" />

The output folder should contain the CMP, GKO, PLC, PLS, SOL, STC, STS and DRD files.

![Eight manufacturing files](/media/代工生產PCB/image-20230508111913327.png)

## Upload the Manufacturing Files

![JLCPCB website](/media/代工生產PCB/image-20220129153000173.png)

Visit [JLCPCB](https://jlcpcb.com/) and choose `Order Now`.

<img src="/media/代工生產PCB/image-20220129153238229.png" alt="Order Now" style="width:45%;" /><img src="/media/代工生產PCB/image-20230508112315726.png" alt="Gerber upload area" style="width:45%;" />

Select all eight manufacturing files and compress them into one ZIP archive.

<img src="/media/代工生產PCB/image-20220129153603407.png" alt="Compressing the Gerber files" style="zoom:67%;" />

Drag the ZIP file onto the order page. The service should detect a two-layer board and show a preview. Inspect the silkscreen carefully for text that is too small or overlapping. Copper-rule errors should already have been caught by DRC.

<img src="/media/代工生產PCB/image-20220129154148781.png" alt="Gerber preview and order options" style="zoom:67%;" />

Review the main parameters:

1. **Base Material:** normally FR-4 glass-fibre laminate. Aluminium is often used for LED boards that need better heat dissipation.
2. **Layers:** choose 2 for this design.
3. **Dimensions:** detected automatically from the Gerber outline.
4. **PCB Qty:** the number of boards. The minimum is commonly five; price does not rise linearly with quantity.
5. **Different Design:** the number of different designs combined in one panel/order.
   ![Panel with different designs](/media/代工生產PCB/image-20220129170120030.png)
6. **Delivery Format:** `Single PCB` separates every board. Panel options leave multiple boards connected like postage stamps.
7. **PCB Thickness:** `1.6 mm` is common. Other thicknesses may affect cost and lead time.
8. **PCB Color:** solder-mask colour. Some colours cost more or take longer.
9. **Silkscreen:** normally white, or black on a white solder mask.
10. **Surface Finish:** protects exposed copper pads from oxidation and improves solderability. Basic boards commonly use HASL; more expensive finishes include ENIG.
11. **Outer Copper Weight:** normally `1 oz`. Consider `2 oz` only for higher-current designs; it costs more and may take longer.
12. **Gold Fingers:** used on plated edge contacts such as computer RAM connectors.

    <img src="/media/代工生產PCB/image-20220129171205621.png" alt="Gold fingers" style="zoom:80%;" />

13. **Confirm Production File:** asks you to approve factory production artwork. Usually leave this off unless manual confirmation is required.
14. **Flying Probe Test:** electrically checks finished boards for open and short circuits; `Fully Test` is normally appropriate.
15. **Castellated Holes:** plated half-holes used when one PCB is soldered onto another as a module.

    <img src="/media/代工生產PCB/image-20220129171706287.png" alt="Castellated-hole option" style="width:45%;" />
    <img src="/media/代工生產PCB/614dedffed2ad-IMAGE.jpg" alt="Castellated PCB module" style="width:45%;" />

16. **Remove Order Number:** factories usually print a small tracking number on each order. You can pay to remove it or specify its location, but retaining it reduces the risk of factory mix-ups.

## Other Services

![PCB assembly and stencil services](/media/代工生產PCB/image-20220131142520137.png)

PCB manufacturers commonly offer two additional services:

1. **SMT Assembly:** the factory solders surface-mount parts. There is usually a setup charge plus a per-part fee. Check stock availability and any programming requirements, such as burning a bootloader into an Arduino microcontroller. Assembly also requires a BOM and placement/manufacturing files.
2. **Stencil:** a laser-cut metal stencil for applying solder paste. It is useful when a board contains many SMD parts: align the stencil over the pads, spread paste across it, place the parts, then reflow with hot air or a hot plate.

> **Translation notice:** This English page was generated automatically by AI and has not yet been reviewed by a human. It will be checked and revised page by page when time permits.
