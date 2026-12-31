---
title: 機械臂與移動機械人｜自由度及工作空間
---

# 機械臂與移動機械人｜自由度及工作空間

夾爪要從桌面拾起積木，哪些部分必須移動？先從關節及工具可到達的空間開始。到了 M8，我們會計算二連桿機械臂的關節角。

## 1. 機械人研究的兩個方向

<figure style="width:90%;margin:16px auto;text-align:center">
  <img src="../../en/robotics/assets/manipulators/research-directions.webp" alt="左方是固定底座機械臂，右方是配備感測器的輪式移動機械人" />
  <figcaption>左方為機械臂，右方為移動機械人。</figcaption>
</figure>

### 機械臂

<strong>機械臂（robot manipulator）</strong>移動工具以操作物件。研究問題包括如何設計關節、計算工具位姿、規劃路徑及控制接觸力。固定式機械臂拾起積木就是一個例子。

### 移動機械人

<strong>移動機械人（mobile robot）</strong>的底座會在環境中移動。研究範圍包括定位、建圖、導航及避障，例如輪式機械人在工廠內運送零件。

兩個方向可以結合。移動操作機械人（mobile manipulator）在可移動底座上裝有機械臂，需要協調導航與物件操作。[移動操作研究例子](https://www.dynsyslab.org/wp-content/papercite-data/pdf/heins-crv21.pdf)

## 2. 甚麼是機械臂？

<strong>機械臂（robot manipulator）</strong>移動工具以處理物件。固定式機械臂可在底座保持原位時拾起積木。工具可以是夾爪、相機或焊接工具。

<figure style="width:85%;margin:16px auto;text-align:center">
  <img src="../../en/robotics/assets/manipulators/tcp-spatial.webp" alt="工業機械臂示意圖，標示底座、關節、連桿、末端執行器及右手 TCP 座標系" />
  <figcaption>底座、關節、連桿及末端執行器。橙點標示工具中心點（TCP），箭頭表示工具座標系。</figcaption>
</figure>

<strong>底座（base）</strong>支承機械臂。<strong>連桿（link）</strong>連接關節。<strong>關節（joint）</strong>讓相鄰連桿相對運動。<strong>末端執行器（end-effector）</strong>是末端的工具。其<strong>工具中心點（tool centre point，TCP）</strong>用來描述工具的位置。

本校的 myCobot 280 是具有六個自由度的機械臂，其關節排列與圖中示意不同。[Elephant Robotics 產品參數](https://docs.elephantrobotics.com/docs/mycobot_280_pi_en/1-ProductInformation/2.ProductParameter/2-ProductParameters.html)

## 3. 有多少個自由度？

<strong>轉動關節（revolute joint，R）</strong>繞軸轉動。<strong>移動關節（prismatic joint，P）</strong>沿軸滑動。每個理想關節各有一種獨立運動。

<figure style="width:65%;margin:16px auto;text-align:center">
  <img src="../../en/robotics/assets/manipulators/joint-types.webp" alt="左方為轉動關節，右方為直線移動關節" />
  <figcaption>左方為轉動關節，右方為移動關節。橙色箭頭表示運動方向。</figcaption>
</figure>

### 從工具中心點開始

<strong>自由度（degree of freedom，DOF）</strong>是描述構形所需的獨立變數數目。工具的<strong>位姿（pose）</strong>由 TCP 的位置及工具的方向描述。

在平面上，工具可沿 $x$、$y$ 移動，並轉動角度 $\theta$。其位姿有三個自由度，以 $(x,y,\theta)$ 描述。

<figure style="width:60%;margin:16px auto;text-align:center">
  <img src="../../en/robotics/assets/manipulators/tcp-planar.webp" alt="夾爪俯視圖，工具 z 軸向前，y 軸沿兩指尖連線，x 軸指入紙面" />
  <figcaption>工具座標系的俯視圖。藍色 +z<sub>T</sub> 向前，綠色 +y<sub>T</sub> 沿兩指尖連線，紅色 ⊗ +x<sub>T</sub> 指入紙面。</figcaption>
</figure>

在三維空間，TCP 可沿 $X$、$Y$、$Z$ 移動。工具亦可透過偏航（yaw）、俯仰（pitch）及翻滾（roll）改變方向。因此，自由剛體工具的位姿有六個自由度。以常見的 Z–Y–X 約定為例，偏航繞 Z 軸、俯仰繞 Y 軸、翻滾繞 X 軸。計算三維方向時須說明採用的約定。

在機械臂插圖中，$+\hat{\mathbf{z}}_T$ 指向工具接近工件的方向，$+\hat{\mathbf{y}}_T$ 沿兩指尖連線。依右手規則，

$$
\hat{\mathbf{x}}_T=\hat{\mathbf{y}}_T\times\hat{\mathbf{z}}_T.
$$

工具座標軸隨工具移動。上述位置座標 $X$、$Y$、$Z$ 描述工具在參考座標系中的位置。

### 需要多少個關節？

平面 2R 機械臂有兩個獨立關節角 $q_1$、$q_2$。兩者共同決定末端位置和方向。只有兩個關節角時，無法獨立選擇平面位姿的全部三個自由度。

要在三維空間獨立控制全部六個位姿自由度，一般機械臂至少需要六個獨立的單自由度關節變數。典型 6R 臂有六個轉動關節。對各 R 或 P 關節互相獨立的簡單串聯臂，關節數等於關節自由度數。

六個關節本身並不能保證六個獨立位姿自由度。在奇異構形中，工具會失去至少一個瞬時運動方向。關節限位及障礙物亦會限制可到達的位姿。

::: tip 小知識

<strong>末端執行器（end-effector）</strong>可能是機械人最難設計的部分之一。它必須可靠地接觸實物。夾爪要握住濕滑或易碎的零件，既不能掉落，也不能壓壞零件。設計可能需要力感測、合適的手指形狀及細緻的控制。

稱機械臂為 6R 時，通常只計算臂的六個關節自由度。簡單夾爪的開合是另一個內部自由度，通常不計入機械臂。電動夾爪可為整個系統增加一個自由度。

<strong>趣味知識。</strong> 人手本身就是一個研究領域。BigHand2.2M 研究模型使用 21 個關節及 31 個自由度。數目取決於模型納入哪些運動及約束。靈巧抓取與操作需要協調多個運動，因此機械手亦有獨立的研究方向。

[機械臂自由度與夾爪計數](https://fricke.co.uk/Teaching/CS591_Swarm_Robotics_2017fall/Readings/IntroRobotKinematics5.pdf) · [BigHand2.2M 手部模型，圖 2](https://kcvl-kaist.github.io/bighand2.2M/assets/Yuan_BigHand2.2M_Benchmark_Hand_CVPR_2017_paper.pdf) · [仿人手設計研究](https://arxiv.org/abs/1504.01151)

:::

::: info 為何數關節可能令人誤判？

假設三條平面 2R 支鏈連接至同一移動平台。每條支鏈有兩個連桿及一個肘部關節。支鏈與平台之間亦以轉動關節連接，形成閉鏈機構。

即使有很多關節，所有連桿仍在同一平面內。平台可沿 $x$、$y$ 移動及轉動 $\theta$，卻不能沿 $Z$ 移動。關節運動必須符合閉鏈約束，因此不能獨立選擇所有關節角。

<figure style="width:65%;margin:16px auto;text-align:center">
  <img src="../../en/robotics/assets/manipulators/planar-parallel.webp" alt="三條二連桿支鏈連接三角形平台的俯視圖" />
  <figcaption>平面 3-RRR 機構。橙色銷軸標示九個轉動關節。</figcaption>
</figure>

合適的 3-RRR 機構在非奇異構形下可控制平面位姿的三個自由度。常見設計有三個主動關節及六個被動關節。[平面 3-RRR 機構研究例子](https://www.iri.upc.edu/people/ros/Master/GFR/module-4-05-reciprocal-product-methods.pdf)

:::

## 4. 串聯式還是並聯式？

<strong>串聯式機械臂（serial manipulator）</strong>由底座至工具只有一條連桿鏈。<strong>並聯式機構（parallel manipulator）</strong>則以多條支鏈連接底座與同一移動平台。比較以下兩個三維例子。

<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:16px 0;align-items:start">
  <figure style="margin:0;text-align:center">
    <img src="../../en/robotics/assets/manipulators/serial-spatial.webp" alt="附工具安裝法蘭的多關節工業串聯機械臂" style="display:block;width:100%;height:auto" />
    <figcaption><strong>串聯式 · 6R 臂</strong><br>六個轉動關節形成一條鏈。腕部可改變工具方向。</figcaption>
  </figure>
  <figure style="margin:0;text-align:center">
    <img src="../../en/robotics/assets/manipulators/delta-spatial.webp" alt="三條上臂及成對下連桿連接移動平台的 Delta 並聯機械人" style="display:block;width:100%;height:auto" />
    <figcaption><strong>並聯式 · Delta</strong><br>機構示意。每條主動上臂連接一對下連桿，三對下連桿接至移動平台。</figcaption>
  </figure>
</div>

典型 6R 臂在非奇異構形下可控制六個位姿自由度。常見 Delta 設計可沿 $X$、$Y$、$Z$ 移動平台，同時保持其方向不變。部分型號另設工具旋轉軸。三條支鏈共同決定平台位置。

| 特點 | 串聯式 6R 臂 | 三維 Delta 機械人 |
| --- | --- | --- |
| 結構 | 一條多關節鏈 | 三條支鏈連接同一平台 |
| 工具運動 | 最多三個平移及三個旋轉 | 通常為三個平移，部分型號另有一個旋轉 |
| 主要優點 | 工具方向靈活，觸及範圍廣 | 移動部分質量較小，有利快速拾放 |
| 主要限制 | 長連桿可能降低負載時的剛性 | 觸及範圍及工具方向較受限制 |
| 控制 | 單條鏈較容易建立模型 | 各支鏈須符合閉鏈約束 |
| 典型用途 | 裝配、焊接及從不同角度搬運 | 高速分揀及包裝 |

實際觸及範圍、剛性及速度取決於設計和負載。[Universal Robots 六軸臂規格](https://www.universal-robots.com/manuals/EN/HTML/SW10_8/Content/prod-usr-man/complianceUR5e/H_g5_sections/appendix_g5/tech_spec_sheet.htm) · [ABB IRB 360 Delta 機械人](https://one.robotics.abb.com/en/p/IRB-360) · [ABB IRB 360 規格](https://library.e.abb.com/public/a3759d3f3e7141deba89d1caeb1dd4e4/IRB%20360%20FlexPicker_Datasheet_US%20Letter.pdf)

## 5. 甚麼是工作空間？

<strong>工作空間（workspace）</strong>是機構可到達的工具位置或位姿集合。位置工作空間描述 TCP 可到達哪些位置。位姿工作空間亦考慮在各位置可採用哪些方向。

理想平面 2R 臂的連桿長度為 $L_1=2$、$L_2=1$。若兩個關節均可自由轉動，底座至末端的距離 $d$ 介乎 $|L_1-L_2|=1$ 與 $L_1+L_2=3$。

<figure style="width:80%;margin:16px auto;text-align:center">
  <img src="../../en/robotics/assets/manipulators/planar-workspace.svg" alt="二連桿機械臂可達位置為內半徑 1、外半徑 3 的圓環" />
  <figcaption>連桿長度為 2 和 1 的理想平面 2R 臂位置工作空間。</figcaption>
</figure>

<figure style="width:90%;margin:16px auto;text-align:center">
  <img src="../../en/robotics/assets/manipulators/robot-configurations.webp" alt="直角座標式、圓柱式、球座標式、SCARA、多關節式及 Delta 機械人構型示意" />
  <figcaption>上排由左至右為直角座標式、圓柱式、球座標式。下排為 SCARA、多關節式、Delta。插圖展示典型構造。</figcaption>
</figure>

| 構型 | 典型運動 | 任務例子 |
| --- | --- | --- |
| 直角座標式（Cartesian） | 三個直線軸，PPP | 沿直線移動工具 |
| 圓柱式（Cylindrical） | 一轉兩移，RPP | 到達直立柱周圍 |
| 球座標式（Spherical / polar） | 兩轉一移，RRP | 到達底座周圍的扇形區域 |
| SCARA | 水平兩轉、垂直一移，通常另加工具旋轉，RRPR | 在平面裝配位置放置零件 |
| 多關節式（Articulated） | 多個轉動關節，常見 6R | 從不同方向接近零件 |
| Delta | 多條支鏈移動同一平台 | 快速拾取及包裝 |

以上為典型構造。關節限位、連桿長度、工具及障礙物均會改變可用工作空間。某一位置即使可以到達，工具也可能無法以任務所需的角度到達。

[ABB IRB 360 FlexPicker 例子](https://www.abb.com/global/en/areas/robotics/products/robots/delta-robots/irb-360) · [工業機械人構造](https://www.te.com/en/technologies/industrial-automation/understanding-industrial-robots.html)

## 6. 哪種機械臂適合這項任務？

從平桌拾取積木，可能只需垂直接近及繞垂直軸轉動。若工具要在零件側面工作，可能還要傾斜。先考慮工具要到哪裏、指向哪個方向，以及需要多快移動。

| 任務 | 需要核對的事項 |
| --- | --- |
| 從桌面拾起積木 | TCP 能否到達積木，工具能否從上方接近？ |
| 在移動輸送帶上分揀小零件 | 機械臂能否在所需週期內完成動作？ |
| 在斜面工作 | 工具能否傾斜至所需方向？ |
| 沿直軌移動 | 機械臂能否沿路徑運動而不觸及限位或障礙物？ |

在 [M8](./planar-arm-kinematics.md) 中，我們會使用平面 2R 臂。已知 $q_1,q_2$，正向運動學可求工具位置。已知目標位置，逆向運動學則尋找可到達該位置的關節角。

## 7. 機械人如何完成任務？

以 myCobot 將紅色積木分揀至托盤為例。相機偵測積木並估計其位置。系統將位置轉換至機械臂底座座標系，再選擇拾取時的工具位姿。

1. **感知（perception）** — 從感測資料找出積木並估計其位姿。
2. **規劃（planning）** — 選擇抓取方式及通往積木和托盤的路徑。逆向運動學（IK）可求出目標工具位姿所需的關節角。
3. **控制（control）** — 向關節發出指令，並根據量測結果追蹤規劃的運動。
4. **執行（action）** — 移動機械臂、閉合夾爪，再將積木放入托盤。
5. **回饋（feedback）** — 核對關節位置及抓取結果。若積木移動或抓取失敗，重新觀察並更新計劃。

系統持續接收量測資料並重複這個循環。正向運動學（FK）可由關節值求出工具位姿。M8 會用平面 2R 機械臂說明 FK 和 IK 如何連接關節角與工具位置。後續章節會再介紹運動規劃和回饋控制。

### 快速核對

1. 一個關節只會上下滑動，不會轉動。它是 R 還是 P？
2. 開鏈平面 2R 臂有多少個獨立關節角？
3. 理想機械臂兩節長度為 2 和 1，目標離底座 4 個單位。末端能到達嗎？
4. 工具已到達斜面上一點。使用前還須核對甚麼？
5. 機械人駛過倉庫並拾起箱子。它結合了哪兩個研究方向？
6. 6R 臂配有電動夾爪。夾爪開合的自由度通常計入 6R 臂的數目嗎？

::: details 答案

1. P，移動關節。
2. 兩個，$q_1$ 和 $q_2$。
3. 不能。最大距離為 $2+1=3$。
4. 核對工具能否指向所需方向，以及能否沿無碰撞的路徑移動。
5. 移動機械人與機械臂操作。
6. 通常不計。夾爪的內部自由度一般獨立計算。

:::

::: details 教師備課｜自由度與約束

由獨立單自由度關節組成的開鏈，可按獨立關節變數計數。閉鏈的閉合約束可令關節變數互相依賴。奇異構形可能減少工具可達的瞬時運動方向。完整工作空間取決於機構及其約束。正式約束數目計算及 Jacobian 分析留待延伸學習。

[Modern Robotics — 剛體自由度](https://modernrobotics.northwestern.edu/nu-gm-book-resource/2-1-degrees-of-freedom-of-a-rigid-body/) · [機械人自由度](https://modernrobotics.northwestern.edu/nu-gm-book-resource/2-2-degrees-of-freedom-of-a-robot/) · [構形約束](https://modernrobotics.northwestern.edu/nu-gm-book-resource/2-4-configuration-and-velocity-constraints/)

:::
