# Appendix: Exporting DXF, STL and 3MF Files

::: tip
To turn a computer model into a physical object, export the appropriate file in DXF, STL or 3MF format.
:::

::: note
| **Property** | **DXF (Drawing Exchange Format)** | **STL (Stereolithography) / 3MF (3D Manufacturing Format)** |
| --- | --- | --- |
| **Data type** | **Vector** | **Mesh** |
| **Geometry** | Uses mathematically defined points, lines, arcs and splines. | Approximates surfaces with many **triangles**. |
| **Accuracy** | **High.** Preserves the mathematical geometry of the original design. | **Depends on the sampling resolution.** Circles become polygons made of very short edges. |
| **Editability** | **Very high.** Parameters and offsets can be edited directly in CAD software. | **Very low.** In parametric CAD it is effectively “dead geometry” and is difficult to edit as features. |
| **Unit information** | Supports defined units. | Traditionally **unitless** in STL, which can cause scaling errors. 3MF can store units. |
| **Main uses** | 2D laser cutting, CNC milling and exchanging drawings between CAD applications. | 3D printing. STL is the older standard; 3MF is a newer manufacturing format. |
:::

## Exporting a DXF

### Step 1

::: warning
1. Make sure the timeline marker—the small black dot—is at the far right/end of the timeline.
2. Make sure no other sketches are visible on the face you want to export. If there are any, select each sketch in the Browser and press `H` to hide it.
:::

3. Select the face you want to export, press `P` (**Project**), and then click **Finish Sketch**.
4. A new sketch will appear in the Browser on the left.

<img src="/media/匯出DXFSTL3MF/cWDxEgI_pu1X0Emfng1W6GSUFfluQLo1-mzJHcCD_ADTYqoMfPD7zPFpFM_AUZDCvwuiP1_UKAR-ynjF0NBKAEpIc0TVnpk7zkz4fuxGCnBUs-dcXK66-MDNN3q7MvThEA=w1280.gif" alt="Projecting a face into a new sketch" style="width:60%;" />

### Step 2

Select the newly created sketch in the Browser, **right-click** it, and choose **Save as DXF**.

<img src="/media/匯出DXFSTL3MF/W0gYkAnk5XxHQ5xJkbbzZBUKz7yjmUCiRBJjbpeMKc4U5naZIVLUzgt0WMZ8uSXBKjNLtFemxMuSrKcCQv4jeOOXzsUnKbUxMUtrSQod9UmIxahymCWU0gdMi-7l7k_vPQ=w1280.gif" alt="Saving a sketch as DXF" style="width:60%;" />

### Common Mistake ❌

- You can export a DXF from a sketch created during the modelling process—for example, the sketch used for the top plate.
- However, doing so also exports **construction lines (blue dashed lines)** and **projected lines (purple solid lines)**. This may cause the laser cutter to cut parts that should not be cut.

<img src="/media/匯出DXFSTL3MF/0W37MOltHQqHJXA_q8seczfd0hMUUJFoCWXNBNztOyTZOyuMOBTFd7aSog6QsO47Wn7VIrPujJww1aFWepOhD4clIZba1M4eO57c-vFFzrrTWwHijDzBivtfUZuJixauGw=w1280.png" alt="Incorrect DXF export example" style="width:46%;" />

### Correct Example ✔️

::: tip
Finish the entire design first. Then follow Step 1 above to project the final face into a **new** sketch and save that sketch as a DXF.
:::

<img src="/media/匯出DXFSTL3MF/0J6blIlYzPjgWBF5c2bHuxxJbM4SP9TgRlGkWj4FE5_eDkhgT5yGI3NayGy_mWj-Lu3X-1hFSbAHER7WKeWkDPdipFc1zVc9uHxhD60Ncl1rcXBxv73_IIeydVzcF2dEHA=w1280.png" alt="Correct DXF export example" style="width:50%;" />

## Exporting an STL or 3MF

- Exporting an STL or 3MF is simpler than exporting a DXF. Find the object's body in the Browser, **right-click** it, and choose **Save as Mesh**.
- A single STL or 3MF file should contain one body for this workflow. Do **not** export several bodies together as one file.

<img src="/media/匯出DXFSTL3MF/W0UX9WL3y6cXZV7GQRQKDerCnMNPLwcRWAmZAbGtjuBtY9ETzw-wdXJWpT0cgzeNXdf2nqP6KQ6t4-7jhpsSdbh0l-dos3cDezk8A09TknTtkQxRLtUGyI-tbZPL_9mr8A=w1280.gif" alt="Save as Mesh command" style="width:45%;" /><img src="/media/匯出DXFSTL3MF/擷取.png" alt="Mesh export settings" style="width:45%;" />

> Special thanks to Mr Chan Long Wai. [Original reference](https://sites.google.com/ism.edu.mo/f4dat/topic-5-fusion360/4-%E5%8C%AF%E5%87%BAdxfstl)

> **Translation notice:** This English page was generated automatically by AI and has not yet been reviewed by a human. It will be checked and revised page by page when time permits.
