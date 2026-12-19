---
title: 開課導讀｜認識不同機械人
---

# 開課導讀｜機械人的歷史

## 歷史速覽

由 1898 年的<strong><u>遙控船</u></strong>，到能<strong><u>自行轉向</u></strong>的電子龜，再到工廠機械臂與今天的自動駕駛。近年，機械人可以<strong><u>按語言指令及畫面選擇動作</u></strong>，也可以用 <strong><u>world model</u></strong> 預測動作可能造成的結果。


### **1898 至 1940 年代末｜由遙控到自主反應**

一八九八年，尼古拉・特斯拉公開展示無線電遙控船。船收到訊號就轉舵或推進，每一步由操作者決定。到一九四〇年代末，格雷・沃爾特的電子龜用<strong><u>兩支真空管</u></strong>、光感器和碰撞開關，能追向光源，碰到障礙就改向。試想像把燈移到另一邊，遙控船要等人發指令，電子龜則會按新的感測訊號改變方向。這個小實驗把感測與動作連在一起。

<div class="robotics-history-gallery">
  <figure>
    <img src="https://tesla-museum.org/wp-content/uploads/2024/03/008-photo-1.jpg" alt="Tesla 無線電遙控船的博物館模型" loading="lazy">
    <figcaption>Tesla 遙控船模型。 <a href="https://tesla-museum.org/en/qr-en/exhibit-008/">來源</a></figcaption>
  </figure>
  <figure>
    <img src="https://coimages.sciencemuseumgroup.org.uk/31/171/medium_l2000_4441.jpg" alt="格雷・沃爾特電子龜的館藏照片" loading="lazy">
    <figcaption>電子龜，Science Museum Group（CC BY-NC-SA 4.0）。 <a href="https://collection.sciencemuseumgroup.org.uk/objects/co531614">來源</a></figcaption>
  </figure>
</div>

[電子龜電路](https://museum.cs.auckland.ac.nz/rutherfordjournal/article020101.html)

### **1961–1969｜工業機械臂進入生產線**

一九六一年，通用汽車在工廠使用早期工業機械臂，將剛壓鑄成形的零件搬離機器。八年後，川崎與美國團隊合作，在日本生產工業機械人。生產線會用<strong><u>治具把零件固定</u></strong>在已知位置，機械臂便可反覆執行同一組動作。後來，發那科、安川、瑞士的艾波比與德國庫卡，常被合稱為四大家族。
::: tip 想一想🤔
試想零件偏離治具，機械臂還能靠原有指令抓中嗎？
:::

<img class="robotics-guide-photo" src="https://collections-media.thehenryford.org/CollectionImages/_detail/photos/thf172780.jpg" alt="一九六一年投入通用汽車生產線的 Unimate 工業機械臂" loading="lazy">

Unimate 工業機械臂，The Henry Ford 館藏 THF172780。[館藏](https://www.thehenryford.org/collections/explore/artifact/183434) · [川崎企業史](https://global.kawasaki.com/en/corp/history/03.html)

### **1986–2020｜人型、四足與共用軟件**

本田從雙足原型起步，後來展示能上下樓梯的全身人型機械人。另一邊，波士頓動力的四足大狗在二〇〇〇年代中期走出實驗室。開源機械人軟件框架其後讓不同研究團隊<strong><u>重用介面和程式</u></strong>。同時，麻省理工的獵豹展示了跑跳，波士頓動力亦把四足機械人推向商用。兩足與四足各有難題，例如一隻腳踏空時，控制器要如何重新分配支撐才能保持平衡？

<div class="robotics-history-gallery">
  <figure>
    <img src="https://global.honda/en/ASIMO/history/images/13.jpg" alt="Honda ASIMO 雙足人型機械人" loading="lazy">
    <figcaption>Honda ASIMO。 <a href="https://global.honda/en/ASIMO/history/">來源</a></figcaption>
  </figure>
  <figure>
    <img src="https://bostondynamics.com/wp-content/uploads/2023/07/bigdog-3-1.jpg" alt="Boston Dynamics BigDog 四足機械人" loading="lazy">
    <figcaption>Boston Dynamics BigDog。 <a href="https://bostondynamics.com/about/">來源</a></figcaption>
  </figure>
  <figure>
    <img src="https://bostondynamics.com/wp-content/uploads/2023/05/atlas-2-1024x528.webp" alt="Boston Dynamics 早期 Atlas 雙足人型機械人" loading="lazy">
    <figcaption>Boston Dynamics Atlas。 <a href="https://bostondynamics.com/about/">來源</a></figcaption>
  </figure>
  <figure>
    <img src="https://news.mit.edu/sites/default/files/styles/news_article__image_gallery/public/images/201903/MIT-Mini-Cheetah-01_0.jpg?itok=9SKc36P1" alt="MIT Mini Cheetah 四足機械人" loading="lazy">
    <figcaption>MIT Mini Cheetah。相片：Bryce Vickmark。 <a href="https://news.mit.edu/2019/mit-mini-cheetah-first-four-legged-robot-to-backflip-0304">來源</a></figcaption>
  </figure>
</div>

[IEEE 的 ROS 歷史](https://spectrum.ieee.org/wizards-of-ros-willow-garage-and-the-making-of-the-robot-operating-system)

### **2008｜協作機械臂走到工人旁邊**

二〇〇八年，丹麥一家工廠引入早期商用協作機械臂，為加工機上下料。部分工序可以讓工人與機械臂共用空間，例如工人擺好零件，再由機械臂接手搬運。設計時要看機械臂的速度、負載、夾具和附近的夾傷位置，才能決定應該<strong><u>限速、監察距離</u></strong>，還是設置隔離。

::: tip 想一想🤔
假如同一支手臂由搬紙盒改為拿尖銳工具，你會重新檢查哪些地方？點解？
:::

<img class="robotics-guide-photo" src="https://a.storyblok.com/f/169662/1540x866/072a6e2d75/robotiq-cnc.jpg/m/735x413" alt="Universal Robots 協作機械臂以 Hand-E 夾爪為 CNC 加工機上下料" loading="lazy">

Universal Robots 協作機械臂為 CNC 加工機上下料。[圖片來源](https://www.universal-robots.com/blog/industrial-parallel-robot-grippers-help-manufacturers-get-more-done/) · [UR5 商用歷史](https://www.universal-robots.com/news-and-media/news-center/the-history-behind-collaborative-robots-cobots/) · [EU-OSHA 協作風險](https://oshwiki.osha.europa.eu/en/themes/collaborating-robots)

### **2009–2020｜從自駕測試到無人載客**

Google 早年用改裝 Toyota Prius 測試自駕。二〇一六年，另一個 NVIDIA 研究團隊將人類駕駛時的相機畫面和方向盤紀錄配對，訓練模型看着道路來<strong><u>預測轉向</u></strong>。二〇二〇年，鳳凰城的指定範圍開放無人乘車服務，讓公眾體驗一整套自動駕駛系統。由辨認車道到載人上路，還要應付遮擋、路口和臨時改道。
::: tip 想一想🤔
假如訓練資料多數是晴天，還要補哪些路況的資料，才能測試車子在下雨時會怎樣反應。
:::

<div class="robotics-history-gallery">
  <figure>
    <img src="https://storage.googleapis.com/waymo-prod-cdn/uploads/dbef0be22ed2758738019f60732e944f-unnamed.webp" alt="Google 自動駕駛計劃早期使用的改裝 Toyota Prius" loading="lazy">
    <figcaption>Google 早期自駕測試車。<a href="https://waymo.com/about/">Waymo 時間線</a></figcaption>
  </figure>
  <figure>
    <img src="https://storage.googleapis.com/waymo-prod-cdn/uploads/735892619376c2e1bb6d93705273527d-unnamed.webp" alt="Waymo One 鳳凰城無人載客服務的自動駕駛車" loading="lazy">
    <figcaption>Waymo One 無人載客服務用車。<a href="https://waymo.com/about/">Waymo 時間線</a></figcaption>
  </figure>
</div>

[Waymo 2020 年服務公告](https://waymo.com/blog/2020/10/waymo-is-opening-its-fully-driverless-service-in-phoenix/) · [NVIDIA 2016 年轉向研究](https://arxiv.org/abs/1604.07316)

### **2022｜用一句話選擇機械人技能**

你同機械人講「我打瀉咗飲品，幫我拎件可以抹枱的東西」，它要先理解你的目的，再從已有技能選擇下一步。二〇二二年的研究用語言模型提出<strong><u>候選步驟</u></strong>，再按機械人當時能做到甚麼來揀。例如，身邊有海綿就可以嘗試拿起；清潔布若在關着的抽屜裏，機械人還需要開抽屜的技能。這個做法讓同一句自然語言可以配合不同場景和技能。

<img class="robotics-guide-photo" src="https://saycan-corl.github.io/img/qualitative_1.png" alt="SayCan 機械臂按語言指令尋找、拿起並送上海綿" loading="lazy">

SayCan 實機示範：聽到有人打瀉飲品，機械臂找來海綿。[論文及示範](https://saycan-corl.github.io/)

### **2023｜VLA 把畫面和語言接到動作**

拿走枱面上快要跌落地的物件，需要把文字要求和相機畫面對上。二〇二三年的早期視覺、語言與動作模型把兩種輸入接起來，<strong><u>產生機械臂的移動與夾爪指令</u></strong>。同年的雙臂模仿學習研究，則用遙操作收集示範時的畫面和動作，讓機械人在新畫面下選擇下一步。

::: tip 想一想🤔
假如物件移了位，試想哪些示範可以幫機械人學會調整抓取位置，甚至重新對準夾爪。
:::

<img class="robotics-guide-photo" src="https://lh3.googleusercontent.com/hspU6wlYJlWD-KxCBjstU5_3dK7cuwyxMDhEOTWAjPBTpfnHvNXIZLdpcZi5ep3UnsfS98mIKilxb0pAWufFA6X_Ir2Q0x-Vl8dMMHsen_4GXam0=w1440-h810-n-nu" alt="RT-2 示範用機械臂在一桌物件中抓起玩具恐龍" loading="lazy">

RT-2 機械臂示範，Google DeepMind。[RT-2](https://deepmind.google/blog/rt-2-new-model-translates-vision-and-language-into-action/) · [ALOHA](https://www.roboticsproceedings.org/rss19/p016.html)

### **2026｜World model 預測動作結果**

相機見到桌上有一條香蕉和一個紅碗。Cosmos 3 根據畫面和指令，產生移近香蕉、合上夾爪、移到紅碗上方再放下的動作。世界模型還可以根據候選動作，<strong><u>預測下一刻的畫面</u></strong>，例如夾爪合上之後，香蕉會被夾起，還是會被推開。這個預測可以幫它判斷要不要先調整位置。機械臂執行後，可以再用相機核對香蕉有沒有落入碗中。如果香蕉滑落，下一步應該點改？

<img class="robotics-guide-photo" src="https://developer-blogs.nvidia.com/wp-content/uploads/2026/07/image-86.webp" alt="機械臂夾爪、桌上的香蕉和紅碗，以及模型輸出的動作計劃" loading="lazy">

Cosmos 3 實機案例：模型根據畫面選擇夾起香蕉並放入紅碗的動作。[Cosmos 3 機械臂案例](https://developer.nvidia.com/blog/beyond-vlas-how-world-action-models-reshape-robot-manipulation) · [技術報告](https://research.nvidia.com/labs/cosmos-lab/cosmos3/technical-report.pdf)


## 常見機械人分類

有些名稱是<strong><u>用途</u></strong>，有些是<strong><u>外形或移動方式</u></strong>。同一部機械人可以有多個分類，例如掃地機械人既提供服務，也會自行移動。

### 工業機械人

在生產線做<strong><u>搬運、焊接或組裝</u></strong>。部分機械臂可以在經評估的工序與人<strong><u>共用工作空間</u></strong>。

<img class="robotics-guide-photo" src="https://www.bmwgroup-werke.com/regensburg/en/_jcr_content/main/container_layout_174/tabs/item_2/columncontrol/columncontrolparsys/image.coreimg.jpeg/1748868722474/1280x854-karobau-front.jpeg" alt="BMW 車身工場的多支工業機械臂圍住車身作業" loading="lazy">

BMW 雷根斯堡工廠的車身生產線。車身工場使用點焊、雷射焊接等工序。[BMW 工廠介紹](https://www.bmwgroup-werke.com/regensburg/en.html)

### 服務機械人

在家庭、醫院等場所<strong><u>協助人工作</u></strong>，例如掃地機械人清潔地板，手術機械人協助醫生操作器械。

<img class="robotics-guide-photo" src="https://www.intuitive.com/en-us/-/media/ISI/Davinci/Images/surgeon-looking-into-davinci-surgeon-console-in-operating-room.jpg" alt="醫生透過 da Vinci 操作台控制手術器械" loading="lazy">

醫生操作 da Vinci 手術系統。[Intuitive](https://www.intuitive.com/en-us/patients/procedures/general-surgery)

### 移動機械人

可以<strong><u>由一處移到另一處</u></strong>，例如倉庫搬貨、餐廳送餐，或者用升降機送物品到酒店客房。

<img class="robotics-guide-photo" src="https://pudu-file-cdn.oss-accelerate.aliyuncs.com/website/ads/google_bellabot/pc/banner.jpg" alt="PUDU BellaBot 送餐機械人在餐廳內，機身有多層送餐托盤" loading="lazy">

PUDU BellaBot 餐廳送餐機械人，可用多層托盤將餐點送到桌邊。[PUDU 官網及圖片來源](https://www.pudurobotics.com/ads/bellabot/en)

### 人型機械人

外形有<strong><u>頭、手臂和雙腿</u></strong>等人體特徵。看看四款機械人的手部、腿部和感測器設計。下列編號供課堂辨認。

<div class="robotics-history-gallery">
  <figure>
    <img src="https://www.blessthisstuff.com/imagens/stuff/figure-03-humanoid-robot.jpg" alt="Figure 03 人型機械人" loading="lazy">
    <figcaption>1. Figure 03（美國）<br><a href="https://www.figure.ai/news/introducing-figure-03">官網</a> · <a href="https://www.blessthisstuff.com/stuff/technology/misc-gadgets/figure-03-humanoid-robot/">圖片來源</a></figcaption>
  </figure>
  <figure>
    <img src="https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Tesla-Bot-AI.jpg" alt="Tesla Optimus 人型機械人" loading="lazy">
    <figcaption>2. Tesla Optimus（美國）<br><a href="https://www.tesla.com/AI">官網及圖片來源</a></figcaption>
  </figure>
  <figure>
    <img src="https://www.latinsatelital.com/pub/media/catalog/product/n/e/neura-robotics-4ne-1.jpg" alt="NEURA Robotics 4NE1 人型機械人" loading="lazy">
    <figcaption>3. NEURA Robotics 4NE1（德國）<br><a href="https://neura-robotics.com/products/4ne1/">官網</a> · <a href="https://www.latinsatelital.com/Neura-Robotics-4NE-1.htm">圖片來源</a></figcaption>
  </figure>
  <figure>
    <img src="https://www.unitree.com/images/773f6a21c6764bc8bfd9da5f9d714ecf_3840x3600.jpg" alt="宇樹 Unitree G1 人型機械人" loading="lazy">
    <figcaption>4. 宇樹 Unitree G1（中國）<br><a href="https://www.unitree.com/g1/">官網及圖片來源</a></figcaption>
  </figure>
</div>

### 社交機械人

以<strong><u>同人互動</u></strong>為主要用途。例如 SoftBank 的 Pepper 可以用說話、手勢同胸前螢幕接待顧客及介紹資訊。

<img class="robotics-guide-photo" src="https://www.softbank.jp/robot/set/data/img/p/biz01_img.png" alt="Pepper 在店內向兩位顧客伸手示意，並以胸前螢幕展示資訊" loading="lazy">

Pepper 在店內示範接待顧客。[SoftBank 官網及圖片來源](https://www.softbank.jp/robot/)

分類導讀參考 [DigiKey 機器人的歷史](https://www.digikey.tw/zh/blog/what-are-robots-tracing-the-evolution-and-future)。

::: details 教師備課｜導讀與課堂討論

- **快速導讀**　建議約十分鐘。從遙控船、電子龜和語言指令機械臂各選一例，請學生說出誰發指令、機械人觀察到甚麼、環境改變時如何調整。
- **補充時間線**　Honda 於 1986 年從雙足原型起步，1996 年公開 P2，2000 年推出 ASIMO。BigDog 先於 ROS 在 2000 年代末形成。其後有 2013 年的人型 Atlas、2014 年的 MIT Cheetah 2、2019 年的 Mini Cheetah，以及 2020 年商售的 Spot。 [Honda](https://global.honda/en/ASIMO/history/) · [Boston Dynamics](https://bostondynamics.com/about/) · [MIT Cheetah 2](https://www.youtube.com/watch?v=XMKQbqnXXhQ) · [IEEE ROS 歷史](https://spectrum.ieee.org/wizards-of-ros-willow-garage-and-the-making-of-the-robot-operating-system)
- **世界模型提問**　用「盒移位」讓學生比較語言選技能、VLA 和 world model 各在哪一步幫忙。請學生指出哪些結果可由新畫面核對，以及需要甚麼資料才能知道抓取是否成功。
- **產業討論**　把大量焊接同款零件與每日換款的工序作對照。各組可選固定治具、協作加視覺定位、示範學習或混合做法，再交一項可驗證的假設及兩項指標。可問「甚麼測試結果會令你改變決定？」

:::

::: details 教師備課｜工業機械人四大家族

以下公司現況按課程大綱於 2026 年 12 月引用的資料整理。

| 品牌 | 現況 |
| --- | --- |
| FANUC（日本） | 供應工業機械人，CRX 系列支援手帶示教。 [FANUC](https://www.fanuc.co.jp/en/product/robot/f_r_collabo.html) |
| 安川電機（日本） | 持續發展 MOTOMAN，並推出 MOTOMAN NEXT 協作機械人。 [安川](https://www.yaskawa-global.com/wp-content/uploads/2026/04/20260410_haifu_en.pdf#page=15) |
| KUKA（德國） | 美的集團自 2022 年起持有全數股份。 [KUKA](https://www.kuka.com/en-us/company/press/news/2022/11/squeeze-out-completed) |
| ABB Robotics（瑞士） | ABB 於 2025 年簽約擬售予 SoftBank。按 2026 年 11 月官方更新，中國主管機關禁止收購其在中國的業務，雙方當時仍在磋商。 [ABB](https://www.abb.com/global/en/news/140154/update-on-divestment-of-abb-robotics) |

IFR 指 2025 年全球工廠約有 500 萬台在役工業機械人，協作機械人約佔當年新增安裝量 11%。討論「四大家族是否式微」時，請學生提出可用來判斷的品牌市佔、安裝量或收入資料。 [IFR 全球數據](https://ifr.org/ifr-press-releases/news/five-million-robots-now-operate-in-factories-globally) · [IFR 協作機械人簡報](https://www.diag.uniroma1.it/~deluca/rob1_en/2026_WorldRobotics_Presentation_Industrial%26Service.pdf#page=12)

:::

<style>
.vp-doc img.robotics-guide-photo {
  width: auto;
  max-width:  45%;
  display: block;
  object-fit: contain;
  margin: 0.5rem auto;
}

.vp-doc .robotics-history-gallery {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 45%));
  justify-content: center;
  gap: 1rem 4%;
  margin: 1rem 0;
}

.vp-doc .robotics-history-gallery figure {
  margin: 0;
}

.vp-doc .robotics-history-gallery img {
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 3;
  object-fit: contain;
  margin: 0;
}

.vp-doc .robotics-history-gallery figcaption {
  margin-top: 0.35rem;
  font-size: 0.875rem;
  line-height: 1.5;
  text-align: center;
}
</style>
