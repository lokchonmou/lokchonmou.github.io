---
researchTitle: "AI 與量子電腦，誰更威脅加密？"
researchDate: "2026-12-31"
researchOrigin: "AI 整理／參考"
researchTopic: "科技與產業"
researchDateBasis: "討論／整理日期"
---

# AI 與量子電腦，誰更威脅加密？

**{{ $frontmatter.researchOrigin }}** · {{ $frontmatter.researchDate }}

> 本篇由 AI 整理相關資料及討論，供閱讀及參考；內容並不代表我的個人立場。

*從 PQC、Passkey 到全球密碼學競爭*

前一天我看到香港理工大學的量子通訊報道，今天又看到美國加速淘汰部分現行密碼算法的消息。我想知道，當量子電腦仍受制於實體硬件，而 AI 已經可以大規模使用，對密碼學更迫切的威脅究竟是哪一個？我亦想弄清 PQC、AES、Passkey 以及各國密碼技術的關係。

## 一、為甚麼密碼學界突然加快換代？

2026 年 12 月初，美國國家安全局（NSA）公開指出，前沿 AI 實驗室的數學發現可能威脅部分現行密碼技術。12 月 30 日，NSA、NIST 等五個部門進一步點名 DSA、部分已淘汰的 Diffie–Hellman 群組、配對式橢圓曲線密碼，以及 P-256、Ed25519 等常用橢圓曲線方案。美國國家標準與技術研究院（NIST）亦同步加快過渡時間表。

P-256、Ed25519 等較小橢圓曲線即日起列為不建議使用；2027 年底後，原則上不得再用於施加新保護。RSA 及 P-384 等其他易受量子攻擊的公鑰算法，於 2028 年底後列為不建議使用，並計劃於 2032 年底後普遍停用。這是 NIST 標準下的過渡安排，既有資料的驗證與解密仍有例外，並非全球網站立即禁用這些算法。[1][2]

我特別在意的是，這次加速不只是因為量子電腦的工程進步，亦因為 AI 正在改變密碼分析的研究速度。當前公開證據未顯示 RSA-2048、AES-256 已被實際攻破，美國政府亦未改變月初對威脅的整體判斷，但遷移需要數年，等到算法真正失效才開始更新已經太遲。

## 二、甚麼是後量子密碼學（PQC）？

Post-Quantum Cryptography 是一類可在常規電腦上執行、旨在抵抗已知量子攻擊的密碼方案。它不是量子通訊，也不需要量子電腦或特製光纖。

RSA 的安全性依賴大整數因數分解的困難性；ECC（橢圓曲線密碼學）則依賴橢圓曲線離散對數問題。足夠強大、具有容錯能力的量子電腦，可透過 Shor 演算法有效求解這類問題。PQC 因此轉向其他目前尚未有已知高效破解方法的數學問題，例如高維格（Lattice）上的學習帶誤差問題。

NIST 於 2024 年公布三項核心標準：[3]

- ML-KEM（Kyber，FIPS 203）：金鑰封裝，讓通訊雙方安全建立共享金鑰。
- ML-DSA（Dilithium，FIPS 204）：基於格的數碼簽署，用於驗證身份及資料完整性。
- SLH-DSA（SPHINCS+，FIPS 205）：基於雜湊函數的數碼簽署，提供不同數學基礎的選擇。

PQC 與量子金鑰分發（QKD）用途有重疊，但技術路線完全不同。前者透過數學算法保護金鑰與簽署，通常可在現有網絡和硬件上逐步部署；後者利用量子物理傳遞金鑰，需要專用通訊設備，亦不能自動解決端點、伺服器或帳戶被入侵的問題。

### 以香港理大的 150 公里量子通訊網絡為例

我這次研究的起點，正是香港理工大學在 2026 年 12 月底公布的量子晶片通訊網絡。理大團隊與電訊營運商合作，把紅磡校園、將軍澳及屯門數據中心等連接起來，在實際商業光纖環境測試超過 150 公里。研究採用時脈為 6.7 GHz 的量子晶片，結合 QKD、PQC 與 AES；6.7 GHz 是晶片的工作時脈，而不是資料加密或金鑰分發速度。[22]

我原先的疑問是：如果一個系統仍然連接互聯網，單靠物理層的量子技術究竟有多大意義？

QKD 的作用是協助通訊雙方建立共享秘密金鑰。利用量子態的測量特性，系統可以估計通道有否受到干擾，避免使用不符合安全條件的金鑰。但 QKD 本身不會加密整個資料庫，也不會辨認登入者的身份。理大的做法是把三種技術配合：QKD 提供另一種金鑰分發途徑，PQC 提供抗量子的數學密碼機制，AES 則負責實際資料加密。

它不需要讓整個系統從互聯網斷開。可是，如果應用程式有漏洞、管理員帳戶被盜，或者資料到達伺服器後被直接讀取，光纖上的量子保護就無法解決那些問題。QKD 亦需要額外的身份認證、設備安全及端點保護。

英國 NCSC 的量子安全技術白皮書對 QKD 採取審慎立場：它要求配合抗量子的身份認證，不建議把 QKD 作為關鍵網絡唯一的安全依據，並以可在現有系統部署的抗量子密碼技術作為主要方向。[23]

對我而言，理大的實驗有工程研究價值，尤其適合評估固定數據中心之間的高敏感度專線。但一般企業和互聯網服務，優先投入 PQC 遷移、身份認證和端點安全，通常更具成本效益。

## 三、RSA 退役，AES 是否也要退役？

現代 HTTPS/TLS 通訊並不是單純用 RSA 加密整段資料。以 TLS 1.3 的典型架構為例，ECDHE 負責建立共享金鑰，RSA 或 ECDSA 簽署則用於身份驗證，而大量資料本身由 AES-GCM 或其他對稱算法加密。

遷移至後量子架構後，ML-KEM 可以取代傳統公鑰金鑰建立機制，ML-DSA 等則取代 RSA/ECDSA 數碼簽署；真正負責大量資料加密的 AES 仍可保留。過渡期亦可使用傳統與後量子算法結合的混合方案。

AES 所面對的量子威脅，主要來自 Grover 演算法所提供的平方根級搜尋加速。粗略以查詢次數而言，AES-256 的暴力搜尋由約 2²⁵⁶ 降至 2¹²⁸；實際量子電路、糾錯及執行成本更複雜。NIST 目前仍認可 AES-128、192、256。對需要長期保密的敏感資料，AES-256 是較保守的選擇。[4]

因此，現階段密碼換代的重心是公鑰算法，而非淘汰所有對稱加密。

## 四、一般人應該用 Passkey 嗎？掃描 QR Code 又如何？

Passkey 解決的是身份認證問題。網站保存公鑰，用戶的裝置或受保護的憑證管理器持有私鑰；登入時，裝置以私鑰簽署伺服器發出的挑戰，Face ID、Touch ID 或 PIN 則用於本機授權。不同網站使用獨立憑證，而且認證與服務身份綁定，因而能抵抗傳統釣魚、密碼重用與憑證填充攻擊。

不過，許多現有 Passkey 使用的 P-256 等 ECC 技術亦需要遷移。FIDO Alliance 於 2026 年 12 月確認加速相關工作，並強調這不構成放棄 Passkey、退回密碼的理由。[5]

比較三種無需記憶複雜密碼的方式：

- SMS 驗證碼：簡便及普及，但容易受到社交工程、SIM 交換或短訊被截取等風險影響。
- 一般 QR Code 登入：掃碼後由已登入的手機 App 批准另一個登入工作階段；安全程度取決於實際協議及確認流程。若用戶被誘導批准錯誤工作階段，便可能造成帳戶被冒用。
- Passkey：透過標準化公私鑰認證和網站身份綁定提供抗釣魚能力。它也可以使用 QR Code 跨裝置登入，並以藍牙等接近性驗證配合安全通訊。[6]

QR Code 只是一種資料載體，不是一項加密或認證算法。對一般用戶而言，我傾向只要服務支援，就優先採用 Passkey，重要帳戶設定可靠復原方式和備用硬件安全金鑰；仍不支援 Passkey 的服務，以獨立強密碼配合雙重認證作過渡。

## 五、中國為何常用掃碼？是否落後於 Passkey？

我原先想到中國常見微信、支付寶等超級 App 掃碼登入，查證後覺得這可能與手機實名制、既有用戶習慣、平台生態和身份服務的商業誘因有關；不能單從介面推斷背後密碼技術較落後，也未有證據將這種習慣歸因於中文使用者難以記憶英文密碼。

FIDO Alliance 2026 年調查涵蓋十個國家、11,000 名成年受訪者，中國樣本為 1,000 人。受訪者自報至少部分帳戶啟用 Passkey 的比例，中國為 88%、美國 74%、歐洲 70%。中國數字高於美國和歐洲，但這是自報啟用率，並不等於所有中國網站的支援率或日常登入佔比。阿里巴巴已在 AliExpress 及釘釘等服務部署 Passkey，FIDO 亦設有中國工作組。[7][8]

這使我重新理解掃碼與 Passkey 的關係：兩者並非互斥。服務可以保留用戶熟悉的掃碼介面，底層採用更標準化、可互通的認證技術。

## 六、最前沿的密碼學掌握在哪些國家？

美國對全球密碼標準與科技產業部署有很大影響力，但密碼學並非由美國一家獨佔。AES（原名 Rijndael）由比利時密碼學家 Joan Daemen 和 Vincent Rijmen 設計；Kyber 和 Dilithium 則是歐洲、北美多國研究人員合作的成果。[9][10]

中國亦有世界級密碼學研究。王小雲教授於 2004 至 2005 年對 MD5、SHA-1 等雜湊函數提出突破性碰撞研究，其中 SHA-1 研究獲 CRYPTO 2005 最佳論文獎，亦獲相關研究的時間考驗獎。她參與設計中國 SM3 雜湊標準，並持續研究格密碼。這些都是可在國際同行評審中檢驗的成就。[11]

中國現有國密體系 SM2（橢圓曲線公鑰）、SM3（雜湊）及 SM4（對稱加密）已有標準化及實際部署，其中 SM2 同樣基於 ECC，並非天然抗量子。[12] 中國新一代商用密碼算法全球徵集活動（NGCC）於 2026 年 9 月公布 84 個公鑰候選算法，預計 2027 年 6 月完成第一輪評估。美國 NIST 已於 2024 年完成首批 PQC 標準，而中國自己的新標準仍在遴選階段。[13]

另一項中國突出成就是 QKD 工程部署：2021 年中國研究團隊於 Nature 發表跨越 4,600 公里的天地一體量子通訊網絡，但使用可信中繼架構，其安全性仍依賴相關工程和節點。中國在量子通訊方面的成果，不能直接等同於在後量子密碼算法或破解技術上領先。[14]

討論中，我想起二戰時的恩尼格瑪（Enigma），這是一個有意思的歷史對照。德國採用看似強大的加密系統，但波蘭數學家最早取得關鍵破解成果，後來英國布萊切利園等團隊延續相關工作。今日真正重要的仍是算法接受充分、公開的同行檢驗；各國未公開的國安密碼分析能力，並不能由公開論文數量準確推斷。

## 七、AI 與量子電腦，誰才是更大的威脅？

我認為要先分清兩者的威脅性質。

量子電腦是一種新的物理計算方式，對 RSA、ECC 的結構性威脅在數學上已相當清楚。當前主要障礙是製造具足夠規模及容錯能力、可執行相關計算的量子硬件。即使一般家庭和企業不擁有量子電腦，國家級攻擊者仍可能集中使用大型設備，尤其對長期敏感資料構成風險。今天截取的加密通訊，可以留待未來解密（harvest now, decrypt later）。

AI 則是研究能力與攻擊能力的放大器。它可能加速尋找新的數學方法，亦能協助發現軟件漏洞、配置錯誤及身份認證弱點。相比大型量子硬件，AI 的取得門檻相對較低，而且新數學算法被發現後，有可能轉化為可在傳統電腦上運行的工具。這不表示普通人目前可以使用 AI 破解成熟的密碼學算法，但意味着密碼學的安全預期可能需要更頻繁地重新評估。

兩者結合更值得關注：AI 可以加速量子算法及密碼分析研究，而量子運算可為特定新算法提供計算優勢。2026 年 12 月，英國 NCSC 評估 Anthropic 公開的格密碼相關量子理論研究，認為具有學術意義，但所需資源仍遠超實際可行範圍，未對 ML-KEM、ML-DSA 構成實際破解威脅。[15]

所以業界的主流方向不是在 AI 與量子電腦之間二選一，而是同時應對：OpenAI 與 Anthropic 表示把自身 PQC 過渡提前至 2027 年上半年；Cloudflare 則把全面後量子化目標由 2029 年提前至 2027 年。[16][17]

## 八、真正長遠的答案：Crypto Agility

PQC 並不代表所有密碼學問題從此結束。在 AI 能不斷加快數學研究的時代，安全性可能不再只是選出一套夠強的算法，而是建立一套能持續更新的系統。

Crypto Agility（密碼敏捷性）意味着能在維持安全運作及相容性的前提下，更換密碼算法、協議、憑證和金鑰。NIST 已出版相關策略指引，同時繼續發展與 ML-KEM 不同數學基礎的後量子備用算法，例如基於編碼理論的 HQC。[18][19]

對一般企業而言，最迫切的風險仍往往是 AI 加速利用軟件漏洞、釣魚或竊取金鑰。若攻擊者已經取得伺服器權限、讀取解密後的資料，根本無需破解 AES。因此，PQC 是密碼技術本身的升級，而安全更新、權限管理、Passkey、端點安全及可靠備份，仍是完整資安體系不可欠缺的部分。

我在這次討論中的暫時結論：短期而言，AI 帶來的攻擊成本下降及研究速度上升，是更迫切且廣泛的資安挑戰；長期而言，量子運算對現有公鑰密碼的威脅更加明確。兩者並存，也可能互相加速。未來值得重視的不只是哪一套加密算法最強，更是哪一套系統能在下一次數學突破到來前完成安全換代。

## 參考資料（截至 2026-12-31）

- [1] [NSA 等五部門，USG Follow-Up Joint Statement on Post-Quantum Cryptography（2026-12-30）](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4687735/usg-follow-up-joint-statement-on-post-quantum-cryptography/)
- [2] [NIST，Accelerating Cryptographic Algorithm Transition Timelines（2026-12-30）](https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition)
- [3] [NIST，Post-Quantum Cryptography](https://csrc.nist.gov/Projects/Post-Quantum-Cryptography)
- [4] [NIST，PQC FAQs（AES 與 Grover）](https://csrc.nist.gov/Projects/Post-Quantum-Cryptography/faqs)
- [5] [FIDO Alliance，Why Passkeys Remain Essential as Cryptography Evolves](https://fidoalliance.org/why-passkeys-remain-essential-as-cryptography-evolves/)
- [6] [FIDO Alliance，Passkeys（跨裝置認證）](https://fidoalliance.org/passkeys/)
- [7] [FIDO Alliance，The State of Passkeys 2026，p.10](https://fidoalliance.org/wp-content/uploads/2026/05/The-State-of-Passkeys-Global-Consumer-and-Workforce-Report-1.pdf#page=10)
- [8] [FIDO Alliance，Authenticate 2025: Day 3 Recap（阿里巴巴部署）](https://fidoalliance.org/authenticate-2025-day-3-recap/)
- [9] [NIST，Report on the Development of the AES，p.1](https://csrc.nist.gov/CSRC/media/Projects/Cryptographic-Standards-and-Guidelines/documents/aes-development/aes3report.pdf#page=1)
- [10] [IBM Research，NIST’s quantum-safe standards](https://research.ibm.com/blog/nist-quantum-safe-protocols)
- [11] [清華大學，王小雲學術履歷](https://www.ias.tsinghua.edu.cn/en/info/1059/1173.htm)
- [12] [RFC 8998，ShangMi Cipher Suites for TLS 1.3](https://datatracker.ietf.org/doc/html/rfc8998)
- [13] [騰訊 PQC 資訊中心，NGCC 進度](https://pqc.tencent.com/zh/resources/ngcc/)
- [14] [Chen et al.，An integrated space-to-ground quantum communication network over 4,600 kilometres，Nature（2021）](https://www.nature.com/articles/s41586-020-03093-8)
- [15] [英國 NCSC，Statement on recent post-quantum cryptography research（2026-12-01）](https://www.ncsc.gov.uk/news/ncsc-statement-on-recent-post-quantum-cryptography-research)
- [16] [Anthropic、OpenAI 聯合聲明（2026-12-05）](https://www.anthropic.com/news/joint-statement-cryptography)
- [17] [Cloudflare，Cloudflare will be fully post-quantum in 2027](https://blog.cloudflare.com/project-quantum-leap/)
- [18] [NIST，Considerations for Achieving Crypto Agility](https://csrc.nist.gov/pubs/cswp/39/upd1/considerations-for-achieving-crypto-agility/final)
- [19] [NIST IR 8545，HQC 遴選報告](https://csrc.nist.gov/pubs/ir/8545/final)
- [20] [Reuters，After weeks of speculation, NSA identifies vulnerable cryptographic algorithms（2026-12-30）](https://www.reuters.com/business/finance/after-weeks-speculation-nsa-identifies-vulnerable-cryptographic-algorithms-2026-12-30/)
- [21] [Financial Times，US urges companies to accelerate efforts to upgrade encryption](https://www.ft.com/content/6310144b-27b6-4157-816e-99761d277ee7)
- [22] [香港理工大學，理大建成 150 公里高速量子晶片網絡（2026-12-29）](https://www.polyu.edu.hk/tc/media/media-releases/2026/1229_polyu-establishes-150km-high-speed-quantum-chip-network/)
- [23] [英國 NCSC，Quantum security technologies（QKD 立場）](https://www.ncsc.gov.uk/sites/default/files/2026-05/Quantum-security-technologies.pdf)
