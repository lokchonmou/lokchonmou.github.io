---
researchTitle: "Python 為甚麼未能取代 MATLAB？從矩陣計算器到工程工具鏈"
researchDate: "2027-01-01"
researchOrigin: "AI 整理／參考"
researchTopic: "科技與產業"
researchDateBasis: "討論／整理日期"
---

# Python 為甚麼未能取代 MATLAB？從矩陣計算器到工程工具鏈

**{{ $frontmatter.researchOrigin }}** · {{ $frontmatter.researchDate }}

> 本篇由 AI 整理相關資料及討論，供閱讀及參考；內容並不代表我的個人立場。

最近看到 CodeSource 一段討論 MATLAB 的影片，提出了一個有趣的問題：Python 已經擁有如此成熟的科學運算生態，為甚麼一套昂貴的商業軟件仍然在工程界佔有重要位置？

MathWorks 的 2026 年公司資料顯示，其年度收入達 15 億美元，MATLAB 使用者超過 500 萬，全球逾 6,500 所大專院校在教學或研究中使用其產品。這是 MathWorks 整家公司的收入，而不是單獨出售 MATLAB 的收入。不過，這些數字足以說明，開源科學運算工具的普及，並沒有令這家企業失去市場。[1][2]

我對這個問題特別有興趣，因為最近正在構思一本《Mathematics for Engineers》，嘗試將向量、矩陣、微積分、複數及訊號處理放回工程應用的脈絡之中。從教育的角度看，MATLAB 和 Python 的發展，也正好反映數學知識如何由計算工具，逐步走向一套完整的工程實踐方法。

## 一、MATLAB 最初並不是一種完整的程式語言

1970 年代，數值線性代數已經有相當成熟的 Fortran 程式庫，例如 LINPACK 和 EISPACK。然而，學生若想運用這些程式庫解聯立方程、求特徵值，除了要理解數學，還需要懂得編寫 Fortran 程式及呼叫相應的函式。

數學家 Cleve Moler 最初設計 MATLAB，正是為了消除這層障礙。他希望學生可以直接輸入矩陣和運算指令，而不用先成為一名程式設計師。MATLAB 的名字便源自 Matrix Laboratory。早期版本更像是一部互動式矩陣計算器。[3]

1979 至 1980 年間，Jack Little 在 Stanford 接觸 MATLAB，看到它在控制工程與訊號處理方面的商業潛力。其後，Little、Moler 與 Steve Bangert 將它改寫成可在個人電腦運行的商業產品，MathWorks 於 1984 年成立，1985 年向 MIT 售出十套產品。1990 年推出的 Simulink，則逐步將 MathWorks 的業務由數值計算延伸至系統模擬。[4][5]

甚至連 MATLAB 的標誌也有數學背景：那個不規則的曲面來自 L 形薄膜振動問題的一個特徵函數。它所呈現的並非純粹的幾何裝飾，而是偏微分方程與特徵值問題的數值解。[6]

回看這段歷史，我發現 MATLAB 最初要解決的，正是今天工程教育仍然面對的問題：學生是否一定要先掌握大量計算及程式設計技巧，才可以開始運用數學？

## 二、Python 在數值運算方面，早已成為真正的競爭者

Python 並非以工程運算為起點。它是一種通用程式語言，但伴隨 NumPy、SciPy、Matplotlib、Jupyter、SymPy 等工具的成熟，逐漸形成完整的科學運算環境。[7][8]

假設要解一組簡單的聯立方程：x + y = 3，2x − y = 0。將它寫成矩陣方程 Ax = b，MATLAB 可以利用以下指令求解：

```matlab
A = [1 1; 2 -1];
b = [3; 0];
x = A\b
```

Python 則可使用 NumPy：

```python
import numpy as np

A = np.array([[1, 1], [2, -1]])
b = np.array([3, 0])
x = np.linalg.solve(A, b)
```

兩者都得到 x = 1、y = 2。對大部分數值線性代數、微分方程求解、最佳化及訊號處理問題而言，Python 已有成熟的工具可用，其底層運算亦可以依賴經過長期發展的原生數值程式庫。比較這兩種工具的速度，必須考慮實際演算法、函式庫及硬件，而不是單憑程式語言的名稱。

Python 還有一項天然的優勢：數值運算往往只是整個應用程式的一部分。處理完資料後，可以繼續訓練機器學習模型、製作網站、連接資料庫，甚至部署成一項服務，而不必離開同一個程式語言生態。

所以，如果比較的是編寫程式、矩陣運算、畫圖及資料分析，我認為 Python 已經足以取代許多傳統 MATLAB 的用途。

然而，這並不是工程軟件競爭的全部。

## 三、MATLAB 真正的競爭力：由模型走向實際產品

試想像設計一個房間的自動溫度控制系統。

最簡單的做法是以 Python 求解描述房間溫度變化的微分方程，再將結果畫成圖像。如果需要加入感測器誤差、冷氣機的開關延遲、溫度控制演算法及不同環境條件，我們亦可以逐步將這些功能寫進程式之中。

但對工程團隊而言，問題並不止於能否模擬一條溫度曲線。控制工程師需要設計控制器，其他工程師需要建立設備的物理模型，軟件工程師需要將控制邏輯部署至硬件，測試人員則需要反覆驗證不同條件下的運作結果。

Simulink 所提供的，正是將這些工作連接起來的圖形化系統建模環境。Simscape 則容許工程師以電氣、機械及熱力等物理元件建立模型，讓不同領域的系統可以一併模擬。[9][10]

在 Model-Based Design（基於模型的設計）中，模型不只是用來向別人解釋設計的圖示，也是可以運行、測試及持續修改的工程文件。配合相應工具，部分控制模型還可以生成嵌入式 C 或 C++ 程式碼，並進行軟件與硬件測試。

以汽車工業為例，功能安全標準 ISO 26262 對研發流程、軟件驗證、工具使用等有特定要求。MathWorks 提供相關的工具資格評估及測試支援，協助企業建立可追溯的驗證流程。這些工具不會自動令產品符合安全標準，但有助於團隊處理認證過程中的技術工作。[11]

因此，一家企業購買 MATLAB 及 Simulink，購買的不只是矩陣運算能力，而是一套由設計、模擬、測試到部署的工程工具鏈。

Python 完全可以參與其中，甚至在某些環節做得更好。但若企業改用各種開源工具重新建立相同的工作流程，便要自行承擔工具整合、版本管理、模型遷移、測試、人才培訓及長期維護的成本。軟件免收授權費，不等於整套工程流程沒有成本。

## 四、工業軟件的護城河，也是使用者的依賴

這種工程工具鏈的價值，早在 Python 科學運算生態成熟以前，已經反映在市場競爭之中。

2002 年，美國司法部對 MathWorks 與 Wind River Systems 提出反壟斷訴訟。事件涉及另一套動態控制系統設計軟件 MATRIXx；司法部認為兩家公司在 2001 年達成的協議妨礙了市場競爭。2003 年，法院批准和解安排，相關 MATRIXx 資產最終轉讓予 National Instruments。[12]

這段歷史值得留意。市場爭奪的並非單純一種矩陣計算語言，而是用於控制系統開發的專門軟件及其使用者。

當研究人員、工程部門及大專院校長年使用同一套軟件後，便會累積大量舊模型、測試資料、教學材料及專業經驗。即使市場出現免費而且能力相近的工具，是否值得轉移整個系統，仍然是另一個問題。

這亦解釋了軟件生態為何能夠形成長期的商業優勢。不過，對使用者而言，這種優勢同時意味着供應商依賴。

## 五、2020 年：當軟件授權成為地緣政治問題

2020 年 6 月，美國將哈爾濱工業大學及哈爾濱工程大學等機構加入 Entity List。其後，兩所大學的部分師生遭遇 MATLAB 授權及使用方面的限制。[13][14]

這件事令我想到，平日看似理所當然的軟件工具，原來也可以受到國際政治、出口管制及商業授權制度影響。限制所帶來的麻煩不只是需要另找一套軟件計算矩陣，而是大學可能已將教材、實驗、研究程式及模型建立在原有的軟件生態之上。

若只涉及 MATLAB 語法，GNU Octave 或 Python 可能已可處理不少需求；若涉及大型 Simulink 模型、專用工具箱、既有測試程序及外部硬件的整合，遷移工作便複雜得多。

也有不少值得留意的開源方向，例如 OpenModelica 用於多領域物理系統建模，Python Control 提供控制系統分析工具，FMI（Functional Mock-up Interface）則為不同軟件之間交換及共同模擬動態模型提供了一套標準。[15][16][17]

這些工具未必能一對一地重現所有商業軟件的功能，但提供了另一個重要選擇：讓模型及工程知識有機會脫離某一個特定供應商而繼續使用。

## 六、AI 時代，工程工具的價值會如何改變？

近年 AI Agent 已經可以根據自然語言描述生成 Python 程式、分析數據及建立簡單的模擬模型。

這或會令 MATLAB 當年其中一項優勢逐漸減弱：工程師不需要再花太多時間學習某一種程式語言的指令及語法。以前可能需要熟悉數個 Python 程式庫才可以完成的運算，今天已可以由 AI 協助組合。

但工程模型的需求、測試條件、與實際設備的連接，以及模型在不同情況下是否仍然有效，並不會因為程式碼比較容易產生而消失。若 AI 能降低建立及遷移模型的成本，開源工具會更容易進入原本由商業軟件佔據的領域；同樣地，具備大量現成模型、測試工具與工業整合能力的商業平台，也可能因 AI 而變得更容易使用。

未來競爭的重點，或許不再是誰的程式語言比較好寫，而是誰能提供更可靠、更容易驗證，而且更容易與其他系統交換的工程模型。

## 七、回到工程數學教育

我最近思考的《Mathematics for Engineers》，並不是希望學生在高中階段掌握所有工程軟件，而是讓他們提早認識數學在實際工程中的用途。

例如在學習矩陣時，可以從機械臂的坐標轉換及相機影像校正入手；學習微積分時，可以由運動模擬及數值積分出發；學習複數與 Fourier Transform 時，可以觀察電路、聲音及振動訊號所呈現的現象。

在這個過程之中，GeoGebra CAS 可以成為容易入門的計算工具，Python、NumPy、SciPy 及 SymPy 則適合進一步探索更複雜的工程問題。日後學生有需要接觸 MATLAB 或其他工業軟件時，原有的數學概念依然適用。

這也並不代表學生從此不必學習任何基本計算。正如 Excel 計算得比人快，並不代表四則運算失去了學習價值。只是在有限的課時之中，我們可以重新思考，應花多少時間在熟練某種計算方式，又應花多少時間在理解它與現實世界的關係。

MATLAB 的故事有一個頗有意思的循環。近半世紀前，Moler 為了讓學生不必先學 Fortran 而發明 MATLAB；今天，我們又在思考，能否讓學生不必先熟悉 MATLAB 或 Python 的指令，便開始運用工程數學。

工具變了，但這個教育問題其實一直沒有改變。

## 參考資料

[1] CodeSource, [Why Python Couldn't Kill MATLAB（影片）](https://youtu.be/Nm1I4C9XMw0?si=_DMgQRJlhZLhs2SV)。研究題目的起點，本文另行查證歷史及技術資料。

[2] MathWorks, [2026 Company Fact Sheet](<https://in.mathworks.com/content/dam/mathworks/fact-sheet/2026-company-factsheet-8-5x11-8282v27.pdf?utm_source=chatgpt.com#page=2>)。

[3] Cleve Moler, [A Brief History of MATLAB](<https://www.mathworks.com/company/technical-articles/a-brief-history-of-matlab.html?utm_source=chatgpt.com>)。

[4] Cleve Moler, [MATLAB History: PC-MATLAB Version 1.0](https://blogs.mathworks.com/cleve/2018/03/09/matlab-history-pc-matlab-version-1-0/)。

[5] Cleve Moler, [The Growth of MATLAB and MathWorks over Two Decades](https://www.mathworks.com/content/dam/mathworks/tag-team/Objects/t/72887_92020v00Cleve_Growth_MATLAB_MathWorks_Two_Decades_Jan_2006.pdf)。

[6] MathWorks, [The L-Shaped Membrane](<https://www.mathworks.com/company/technical-articles/the-l-shaped-membrane.html?utm_source=chatgpt.com>)。

[7] Harris et al. (2020), [Array programming with NumPy](<https://www.nature.com/articles/s41586-020-2649-2?utm_source=chatgpt.com>), Nature, 585, 357–362。

[8] Virtanen et al. (2020), [SciPy 1.0: Fundamental algorithms for scientific computing in Python](<https://www.nature.com/articles/s41592-019-0686-2?utm_source=chatgpt.com>), Nature Methods, 17, 261–272。

[9] MathWorks, [Model-Based Design](<https://www.mathworks.com/help/simulink/gs/model-based-design.html?utm_source=chatgpt.com>)。

[10] MathWorks, [Basic Principles of Modeling Physical Networks](<https://www.mathworks.com/help/simscape/ug/basic-principles-of-modeling-physical-networks.html?utm_source=chatgpt.com>)。

[11] MathWorks, [Production Code Generation for Automotive ECUs](<https://www.mathworks.com/solutions/embedded-code-generation/production-code-automotive-ecu.html?utm_source=chatgpt.com>)；[IEC Certification Kit User's Guide](https://www.mathworks.com/help/pdf_doc/certkitiec/certkitiec_ug.pdf)。

[12] U.S. Department of Justice, [2002 antitrust lawsuit](<https://www.justice.gov/archive/opa/pr/2002/June/02_at_365.htm?utm_source=chatgpt.com>)；[2003 court-approved settlement](<https://www.justice.gov/archive/opa/pr/2003/March/03_at_132.htm?utm_source=chatgpt.com>)。

[13] U.S. Department of Commerce, [Addition of Entities to the Entity List, Federal Register, 5 June 2020](<https://www.govinfo.gov/content/pkg/FR-2020-06-05/html/2020-10869.htm?utm_source=chatgpt.com>)。

[14] South China Morning Post, [US military ban locks two Chinese universities out of popular computer software](<https://www.scmp.com/news/china/diplomacy/article/3088854/us-military-ban-locks-two-chinese-universities-out-popular?utm_source=chatgpt.com>)。

[15] [OpenModelica](<https://openmodelica.org/?utm_source=chatgpt.com>)。

[16] [Python Control Systems Library](<https://python-control.readthedocs.io/en/stable/index.html?utm_source=chatgpt.com>)。

[17] [Functional Mock-up Interface (FMI) Standard](<https://fmi-standard.org/?utm_source=chatgpt.com>)。
