---
researchTitle: "工程數學：從概念到應用"
researchDate: "2026-12-31"
researchOrigin: "AI 整理／參考"
researchTopic: "教育與學習"
researchDateBasis: "討論／整理日期"
---

# 工程數學：從概念到應用

**{{ $frontmatter.researchOrigin }}** · {{ $frontmatter.researchDate }}

> 本篇源於我的教材構想，由 AI 延伸整理，供日後檢視與參考，並非定稿。

## 構想的起點與前因

這個構想源於我與 AI 討論高中數學應使用 GeoGebra CAS 還是 SymPy。我認為 SymPy 的符號計算功能強大，但一般高中生用不着全部功能；Python 的輸入方式又較像寫程式，而非操作計數機。GeoGebra 有數學鍵盤、圖像、矩陣輸入及 Exam Mode，學習門檻較低，較適合成為高中數學的日常工具。SymPy 則適合工程及科研用途。校內可設定容許 CAS 的評核；Pearson IAL 公開試仍禁止符號代數、符號微分積分，須另按考試規定訓練。

隨後，我見到 Alexander Altland、Jan von Delft 合著《Mathematics for Physicists: Introductory Concepts and Methods》（Cambridge University Press, 2019），聯想到我現正編寫的 Robotics 教程。該書以線性代數、微積分、幾何作為大學物理的數學基礎，從物理需要引入概念和方法。我希望為高中工程科技學生編寫類似的 Mathematics for Engineers，但不以 IAL 式計算操練為主，而著重理解數學如何解決真正的工程問題。

在我看來，傳統數學科的教學次序未必配合工程課的需要。例如 Pearson IAL 的向量安排於 P4，矩陣、矩陣變換及複數在 FP1。然而 Robotics 很早就需要向量和矩陣；電子工程的交流電路需要複數、相位與阻抗；聲音、感測器、影像處理需要傅里葉分析及 FFT。學生不必等待考試課程教完相關手算技巧，才開始學習其概念與用途。

## 定位

暫名：《Mathematics for Engineers: From Concepts to Applications》（《工程數學：從概念到應用》）。
我希望它成為高中至大學工程的橋樑，作為 Robotics、微電子、Applied AI、ICT 與設計創新課程的共通數學資源。
我不希望這本書成為縮減版 IAL 或大學工程數學習題集，而希望以工程實際需要安排數學知識：先理解如何表示現實、建立模型、觀察關係、解釋結果，再使用適當工具完成計算；避免冗長、重複的手算，但保留必要的概念、符號、簡短數值例、模型假設及結果驗證。
核心原則：可以外判運算，但不要外判對數學概念的理解。程式、CAS、模擬亦只是理解數學與現象的工具，不把寫程式本身設為所有學生的先決條件。

## 既有基礎：十個遊戲學編程

我早已在個人網站編寫《十個遊戲學編程》，以 Processing.py 及經典遊戲帶學生理解物理、數學與演算法。回顧原來的教材：
- Pong：位置、速度向量與邊界反彈。
- Flappy Bird：每幀累加加速度至速度、再累加速度至位置，為離散數值積分的入門實例。
- Asteroids：translate、rotate、pushMatrix/popMatrix、局部及全局坐標與旋轉矩陣。
- Planet Simulator：萬有引力、物理單位、時間步長、行星軌道的數值模擬。
- Connect Four：遞歸、Fibonacci、Minimax 與搜尋複雜度。
- Pac-Man：Wavefront、A* 路徑搜尋、迷宮生成。
回顧這些教材，我發現已有大量可重用的例子。舊教程以遊戲製作與編程為主軸，我希望新書反過來以數學概念為主軸，用遊戲、交互模擬、電子電路、機械人及真實數據作探究。現有 Robotics 教程中的線代、旋轉、坐標變換可成為第二部分的初稿。不必從零開始，也不必把新書變成另一個寫程式教程。

## 暫定目錄（2026-12-31 討論版本）

### Part I｜工程的數學語言

1. 量度、單位、比例、量級與誤差：感測器校準
2. 函數、圖像及數學模型：馬達轉速與電壓
3. 指數與對數：電容充放電、分貝

### Part II｜空間、幾何與線性代數

4. 向量與坐標系：力、速度、方向、位置
5. Dot Product、Cross Product 與投影：夾角、力矩
6. 矩陣與線性方程組：電路、聯立約束
7. 線性變換、逆矩陣與齊次坐標：CAD、機械臂、相機校正（梯形透視需 homography，不只是 shear）
8. 特徵值、特徵向量及降維：振動模式、PCA

### Part III｜描述變化與動態系統

9. 微分：變化率與局部線性近似；速度、加速度
10. 積分：累積量；位移、能量、電荷
11. 偏微分、Gradient 與 Jacobian：機械臂、AI 訓練
12. 微分方程與數值模擬：RC 電路、彈簧振動、冷卻

### Part IV｜波、複數與訊號處理

13. 三角函數、振幅、頻率與相位
14. 複數、Euler's Formula 與相量：AC 電路、阻抗
15. 取樣、量化與 Aliasing：ADC、數碼音訊
16. Fourier Series、DFT 與 FFT：聲音頻譜、振動分析
17. 濾波與 Convolution：降噪、影像模糊與邊緣偵測

### Part V｜不確定性與數據

18. 概率、分布及量測噪聲
19. 回歸、Least Squares 與模型擬合：相機及感測器校準
20. 相關性、誤差傳播及估計：感測器融合

### Part VI｜最佳化與控制

21. 最佳化與 Gradient Descent：AI、工程設計
22. Feedback 與 PID：循線車、自平衡機械人
23. Laplace Transform 與系統響應（進階）：控制系統

### Part VII｜離散數學與演算法（我與 AI 回顧舊教材後提出的增補建議，待細化）

24. Boolean Logic、離散狀態與有限狀態機
25. 數列、遞歸及計算複雜度
26. 圖論、網格、最短路徑及搜尋：Wavefront、A*
27. 決策樹、Minimax 與組合最佳化

## 我構想的每章設計

1. 以實際工程現象／問題開場，先看見為何需要數學。
2. 建立圖像、直觀理解與數學表示，交代符號及輸入輸出。
3. 一個小型數值例，理解運算過程，而非重複操練。
4. 使用工具處理更真實的數據、模擬或工程任務。
5. 調整參數、觀察結果、解釋與驗證，理解模型適用條件。

例如錄一段聲音，以 FFT 顯示基頻、諧波和噪聲，理解時域與頻域的關係，不必先學手算傅里葉積分；FFT 是高效計算 DFT 的算法。GeoGebra 用於視覺化與探索，SymPy 用於精確符號推導，NumPy/SciPy 用於實測資料、FFT、濾波與數值模擬。工具可隨時代更替，概念及工程問題是主軸。

## 目前進度

我已建立專案及目錄初稿，目前暫放，待有空再開展；課時、章節難度及發佈形式尚未決定。

## 參考與延伸閱讀

- [Altland & von Delft, Mathematics for Physicists (2019)](https://www.cambridge.org/highereducation/books/mathematics-for-physicists/2D3A8F34FA57B4FEB55439B4DD33DAF2)
- [Cambridge 官方目錄](https://assets.cambridge.org/97811084/71220/toc/9781108471220_toc.pdf)
- [Pearson IAL Specification（P4/FP1 與 Appendix 6）](https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf)
- [GeoGebra CAS](https://geogebra.github.io/docs/manual/en/commands/CAS_Specific_Commands/)
- [GeoGebra Exam Mode](https://help.geogebra.org/hc/en-us/articles/10469645779229-Exam-Mode)
- [SymPy](https://docs.sympy.org/latest/tutorials/intro-tutorial/intro.html)
- [NumPy FFT](https://numpy.org/doc/stable/reference/routines.fft.html)
- [我的舊網站教材目錄](https://github.com/lokchonmou/lokchonmou.github.io/blob/master/gamming/sideBarMenu.html)
- [十個遊戲學編程 GitHub](https://github.com/lokchonmou/learn_programming_by_making_10_games)
