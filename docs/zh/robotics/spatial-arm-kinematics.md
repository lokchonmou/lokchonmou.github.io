<script setup>
import { withBase } from 'vitepress'
</script>

# 9. 三維正向運動學與 DH 參數

上章我哋用正向運動學（FK），求平面機械臂末端喺二維平面嘅位置同方向。真實機械臂亦可以喺三維空間入面郁。咁點樣求末端嘅三維位姿？今章我哋會學讀 DH 表，將每一行寫成一個變換矩陣，再將矩陣相乘，求出三維位姿。

## 1. PUMA 560 同佢嘅 3R 模型

電動嘅 PUMA 560 喺 1978 年面世，有六個轉動關節，最後三軸組成球形手腕。1980 年代好多實驗室都用佢。研究人員詳細量度過佢嘅參數，所以佢成為比較機械人演算法嘅常用例子。

<img :src="withBase('/robotics/m9/puma-archive.jpg')" alt="PUMA 喺銑床旁。UL Digital Library 館藏。" style="display:block;width:45%;height:auto;margin-inline:auto">

PUMA 喺銑床旁。UL Digital Library 館藏。 [相片來源](https://commons.wikimedia.org/wiki/File:Computer_Integrated_Manufacturing_Systems(CMS)Unimate_Pumo_500_%26_Pumo_560_Robots_1986(2).jpg)

<img :src="withBase('/robotics/m9/puma-nasa.jpg')" alt="NASA Ames 嘅 PUMA，1990 年。攝影 NASA／Dominic Hart。" style="display:block;width:45%;height:auto;margin-inline:auto">

NASA Ames 嘅 PUMA，1990 年。攝影 NASA／Dominic Hart。 [相片來源](https://www.nasa.gov/image-article/robotic-arm-2/)

### 讀 DH 表

3R 模型集中睇 PUMA 機械臂頭三個關節。腰關節（waist）帶動成隻臂喺底座轉動，肩關節（shoulder）抬高或放低上臂，肘關節（elbow）令前臂相對上臂彎曲。

::: tip 先睇關節軸同連桿方向

M8 嘅關節繞 $z$ 軸轉，連桿沿局部 $x$ 方向伸出去。標準 DH 將呢個做法用喺三維。第 $i$ 個關節嘅旋轉軸定為 $z_{i-1}$，再將 $x_i$ 放喺由 $z_{i-1}$ 指向 $z_i$ 嘅共同垂線上。兩條關節軸之間嘅連桿距離就沿呢條方向量。

DH 用呢兩條軸，每條軸各記一次平移同一次旋轉。定咗 $x$ 同 $z$ 之後，右手定則就畀到 $y$，即係 $\hat{\mathbf y}=\hat{\mathbf z}\times\hat{\mathbf x}$。所以每行只需要四個參數。

:::

<iframe :src="withBase('/interactive/spatial-fk/neighbor-frames.html?lang=zh')" title="相鄰 DH 座標框架三維互動圖" loading="lazy" style="display:block;width:100%;max-width:620px;height:460px;border:0;margin-inline:auto"></iframe>

藍、紅虛線標出 $d_i$ 同 $a_i$。撳<strong>播放局部軸變換</strong>，就會跟乘積由左至右砌出移動框架：$T_z \rightarrow R_z \rightarrow T_x \rightarrow R_x$。每一步都用移動框架當前嘅軸。

腰軸 $z_0$ 同肩軸 $z_1$ 垂直，肩軸同肘軸 $z_1,z_2$ 平行。可以喺下方 PUMA 教具對照三支藍箭嘴。

<strong>Denavit–Hartenberg（DH）參數</strong>每行描述 $F_i$ 相對上一個 $F_{i-1}$ 嘅位姿。

| $i$ | $a_i$ | $\alpha_i$ | $d_i$ | $\theta_i$ |
|---|---:|---:|---:|---:|
| 1 | 0 | $+90^\circ$ | 0 | $q_1$ |
| 2 | $\ell_2$ | 0 | $\ell_1$ | $q_2$ |
| 3 | 0 | $-90^\circ$ | 0 | $q_3$ |

- $d_i$ 沿上一個 $z$ 軸平移，$\theta_i$ 繞同一軸轉。
- $a_i$ 沿新嘅 $x$ 量帶正負號嘅位移，$\alpha_i$ 繞同一軸扭轉。
- 關節輸入改變 $\theta_i$。機構幾何決定 $a_i,d_i,\alpha_i$。

### 先行邊條軸？

表格按 $a_i,\alpha_i,d_i,\theta_i$ 排列，方便查數。寫矩陣乘積時就跟操作次序，先放局部 $z$ 嘅兩步，再放局部 $x$ 嘅兩步。

由 $F_{i-1}$ 開始，用標準 DH 放置 $F_i$。先沿 $z$ 平移、繞 $z$ 旋轉，再沿當前 $x$ 平移、繞當前 $x$ 旋轉。每做一步，就<strong>右乘</strong>相應矩陣。頭兩步用同一條 $z$ 軸，所以可以互換。

$$
{}^{i-1}T_{i}=T_z(d_i)\,R_z(\theta_i)\,T_x(a_i)\,R_x(\alpha_i).
$$

$$
\begin{aligned}
{}^{i-1}T_{i}={}&
\underbrace{\begin{bmatrix}1&0&0&0\\0&1&0&0\\0&0&1&d_i\\0&0&0&1\end{bmatrix}}_{T_z(d_i)}
\underbrace{\begin{bmatrix}\cos\theta_i&-\sin\theta_i&0&0\\\sin\theta_i&\cos\theta_i&0&0\\0&0&1&0\\0&0&0&1\end{bmatrix}}_{R_z(\theta_i)}
\\[0.75em]
&{}\times
\underbrace{\begin{bmatrix}1&0&0&a_i\\0&1&0&0\\0&0&1&0\\0&0&0&1\end{bmatrix}}_{T_x(a_i)}
\underbrace{\begin{bmatrix}1&0&0&0\\0&\cos\alpha_i&-\sin\alpha_i&0\\0&\sin\alpha_i&\cos\alpha_i&0\\0&0&0&1\end{bmatrix}}_{R_x(\alpha_i)}.
\end{aligned}
$$

跟 M8 一樣，用橫行乘直欄。例如 $T_x(a_i)R_x(\alpha_i)$ 嘅第四直欄係 $\begin{bmatrix}a_i\\0\\0\\1\end{bmatrix}$。用 $R_z(\theta_i)$ 第一橫行乘呢欄，第一格就係 $a_i\cos\theta_i$。沿 $z$ 嘅平移再喺第三格加上 $d_i$。完整乘積就係下面嘅矩陣。

$$
{}^{i-1}T_{i}=
\begin{bmatrix}
\cos\theta_i & -\sin\theta_i\cos\alpha_i & \sin\theta_i\sin\alpha_i & a_i\cos\theta_i\\
\sin\theta_i & \cos\theta_i\cos\alpha_i & -\cos\theta_i\sin\alpha_i & a_i\sin\theta_i\\
0 & \sin\alpha_i & \cos\alpha_i & d_i\\
0 & 0 & 0 & 1
\end{bmatrix}.
$$

動畫用局部軸逐步右乘去砌 frame。計 $\bar p_{i-1}={}^{i-1}T_{i}\bar p_i$ 時，<strong>最右嘅因子先作用</strong>喺欄向量。

### 將三行矩陣乘埋

取 $q_1=q_2=q_3=0^\circ$。示範用 $\ell_1=150$、$\ell_2=430$、$\ell_3=430$ mm。呢個模型嘅 $F_3$ 喺手肘，$\ell_3$ 沿 $+z_3$ 伸到端點 $P$。

$$
{}^{0}T_{1}=\begin{bmatrix}1&0&0&0\\0&0&-1&0\\0&1&0&0\\0&0&0&1\end{bmatrix}
\quad {}^{1}T_{2}=\begin{bmatrix}1&0&0&430\\0&1&0&0\\0&0&1&150\\0&0&0&1\end{bmatrix}
\quad {}^{2}T_{3}=\begin{bmatrix}1&0&0&0\\0&0&1&0\\0&-1&0&0\\0&0&0&1\end{bmatrix}
$$
$$
{}^{0}T_{2}={}^{0}T_{1}\,{}^{1}T_{2}=\begin{bmatrix}1&0&0&430\\0&0&-1&-150\\0&1&0&0\\0&0&0&1\end{bmatrix}
\quad {}^{0}T_{3}=({}^{0}T_{2}){}^{2}T_{3}=\begin{bmatrix}1&0&0&430\\0&1&0&-150\\0&0&1&0\\0&0&0&1\end{bmatrix}.
$$

計 ${}^{0}T_{1}\,{}^{1}T_{2}$ 第四欄第二格，第二橫行點乘第四直欄，得 $0(430)+0(0)-1(150)+0(1)=-150$。$\,{}^{0}T_{3}$ 第三欄指向 $+z_0$，沿 $z_3$ 再加 430 mm，端點由 $(430,-150,0)$ 去到 $(430,-150,430)$ mm。端點位姿係 $\,{}^{0}T_{P}={}^{0}T_{1}\,{}^{1}T_{2}\,{}^{2}T_{3}\,T_z(430)$。

揀第 2 行，逐步做兩次平移。原點分別跟邊支箭嘴行？再揀第 3 行，睇住原點固定而三條軸轉動。最後揀<strong>端點・F3 → P</strong>，睇沿 $z_3$ 平移 430 mm 到端點。

<iframe :src="withBase('/interactive/spatial-fk/index.html?robot=puma&amp;lang=zh')" title="PUMA 3R DH" loading="lazy" style="display:block;width:100%;height:680px;border:0"></iframe>

## 2. myCobot 280 M5

搵出課堂嗰部臂嘅兩節長連桿。兩個負 $a$ 值同扭角排列同 Universal Robots 嘅 DH 表相似。計算時用 myCobot 自己嘅尺寸同零位補償。下表採用 280 M5 原廠手冊頁 91 嘅標準 DH，將 $\pm1.5708$ rad 寫成 $\pm90^\circ$。 [Elephant Robotics 手冊](https://download.elephantrobotics.com/us-website-content/myCobot-280/myCobot_280_M5_EN.pdf#page=91) · [Universal Robots DH 表](https://www.universal-robots.com/articles/ur/application-installation/dh-parameters-for-calculations-of-kinematics-and-dynamics)

| $i$ | $a_i$ (mm) | $\alpha_i$ | $d_i$ (mm) | $\theta_i$ |
|---|---:|---:|---:|---:|
| 1 | 0 | $+90^\circ$ | 131.22 | $q_1$ |
| 2 | −110.4 | 0 | 0 | $q_2-90^\circ$ |
| 3 | −96 | 0 | 0 | $q_3$ |
| 4 | 0 | $+90^\circ$ | 63.4 | $q_4-90^\circ$ |
| 5 | 0 | $-90^\circ$ | 75.05 | $q_5+90^\circ$ |
| 6 | 0 | 0 | 45.6 | $q_6$ |

### 先讀零位補償，再寫矩陣

最後一欄已將零位補償 $\delta_i$ 計入有效角度，即係 $\theta_i=q_i+\delta_i$。就算 $q_2=0^\circ$，第 2 行依然先繞局部 $z$ 轉 $-90^\circ$，再沿新 $x$ 行 $-110.4$ mm。試估由底座望，$F_2$ 會升高定降低。建立 frame 嘅次序同 PUMA 一樣，先 $z$ 後 $x$。

$$
{}^{0}T_{1}=\begin{bmatrix}1&0&0&0\\0&0&-1&0\\0&1&0&131.22\\0&0&0&1\end{bmatrix}
\quad {}^{1}T_{2}=\begin{bmatrix}0&1&0&0\\-1&0&0&110.4\\0&0&1&0\\0&0&0&1\end{bmatrix}
$$
$$
{}^{0}T_{2}={}^{0}T_{1}\,{}^{1}T_{2}=\begin{bmatrix}0&1&0&0\\0&0&-1&0\\-1&0&0&241.62\\0&0&0&1\end{bmatrix}
\quad {}^{0}T_{6}={}^{0}T_{1}\,{}^{1}T_{2}\,{}^{2}T_{3}\,{}^{3}T_{4}\,{}^{4}T_{5}\,{}^{5}T_{6}=\begin{bmatrix}0&0&1&45.6\\-1&0&0&-63.4\\0&-1&0&412.67\\0&0&0&1\end{bmatrix}.
$$

所有關節輸入為零時，$F_2$ 喺 $(0,0,241.62)$ mm。$\,{}^{0}T_{6}$ 第四欄係法蘭原點，第三欄係藍色 $z$ 軸方向。裝咗工具就再乘法蘭至工具嘅變換。

<iframe :src="withBase('/interactive/spatial-fk/index.html?robot=mycobot&amp;lang=zh')" title="myCobot 280 M5 DH" loading="lazy" style="display:block;width:100%;height:680px;border:0"></iframe>

勾選<strong>顯示 myCobot 原廠外形</strong>，可以睇到左右錯開嘅機殼同法蘭跟關節角一齊郁。教具保留 URDF 嘅外形，逐節掛喺相應嘅 DH 關節軸。座標框架同轉軸位置仍由 DH 表決定。<strong>下載教學版 MJCF</strong> 會儲存另一份簡化運動學模型，單位為米。 [myCobot 原廠圖則](https://docs.elephantrobotics.com/docs/mycobot_280_m5_en/3-FunctionsAndApplications/8.SupportingResources/8.2-ProductDrawings/) · [原廠 ROS 外觀模型](https://github.com/elephantrobotics/mycobot_ros2/blob/humble/mycobot_description/urdf/mycobot_280_m5/mycobot_280_m5.urdf)

## 自我檢查

今章唔需要用 GeoGebra 計數。識得講清楚 DH 參數嘅作用，同埋喺教具讀出<strong>最終 TCP frame</strong> 嘅原點同三條軸方向就夠。先由矩陣讀出答案，再勾選<strong>顯示 TCP 原點同三軸方向</strong>核對。練習入面，PUMA 嘅 TCP 喺 $P$，myCobot 嘅教學 TCP 同 $F_6$ 重合。裝上實體夾爪之後，可以再加工具偏移。

### 重溫各軸嘅作用

1. 邊個選項依次正確講出 $a_i,\alpha_i,d_i,\theta_i$ 嘅作用？
   - A. 沿 $z$ 平移、繞 $z$ 旋轉、沿 $x$ 平移、繞 $x$ 旋轉。
   - B. 沿 $x$ 平移、繞 $x$ 旋轉、沿 $z$ 平移、繞 $z$ 旋轉。
   - C. 繞 $x$ 旋轉、沿 $x$ 平移、繞 $z$ 旋轉、沿 $z$ 平移。
   - D. 沿 $x$ 平移、繞 $z$ 旋轉、沿 $z$ 平移、繞 $x$ 旋轉。
2. 邊條軸係關節旋轉軸？邊條軸係 DH 用嚟量連桿距離嘅方向？依次揀出兩條軸。
   - A. $x$ 同 $y$。
   - B. $y$ 同 $z$。
   - C. $x$ 同 $z$。
   - D. $z$ 同 $x$。
3. 睇返 [M7 第 4 節](./3d-homogeneous-transformations.md#_4-由夾爪睇標記) 嘅夾爪插圖。邊條軸係工具接近工件嘅方向？邊條軸平行於兩隻指尖之間嘅連線？
   - A. $+x_T$ 同 $+z_T$。
   - B. $+y_T$ 同 $+x_T$。
   - C. $+z_T$ 同 $+y_T$。
   - D. $+z_T$ 同 $+x_T$。
4. 將 myCobot 六個關節輸入都設為零。如果夾爪兩隻指尖嘅連線同綠色 TCP 軸 $y_T$ 平行，呢條線相對地面係 **A. 垂直** 定 **B. 水平**？

### 用 myCobot 教具讀位姿

用 [myCobot 教具](#先讀零位補償-再寫矩陣)。每題由全零開始，依次輸入 $q_1$ 到 $q_6$，單位係度。揀出正確嘅 TCP 原點（mm），同埋依次讀出 $(+x_T,+y_T,+z_T)$ 嘅方向。底座嘅 $+x_0$ 向前、$-x_0$ 向後、$+y_0$ 向左、$-y_0$ 向右、$+z_0$ 向上、$-z_0$ 向下。

5. $q=(90, 0, 0, 0, 0, 0)$
   - A. $(45.6, -63.4, 412.67)$, $(-y_0, -z_0, +x_0)$
   - B. $(63.4, 45.6, 412.67)$, $(+x_0, -z_0, +y_0)$
   - C. $(63.4, 45.6, 412.67)$, $(+x_0, -y_0, -z_0)$
   - D. $(63.4, -45.6, 412.67)$, $(+x_0, -z_0, +y_0)$

6. $q=(0, 90, 0, 0, 0, 0)$
   - A. $(-281.45, -63.4, 176.82)$, $(+x_0, +y_0, +z_0)$
   - B. $(-171.05, -63.4, 287.22)$, $(-y_0, +x_0, +z_0)$
   - C. $(281.45, -63.4, 176.82)$, $(-y_0, +x_0, +z_0)$
   - D. $(-281.45, -63.4, 176.82)$, $(-y_0, +x_0, +z_0)$

7. $q=(0, 0, 90, 0, 0, 0)$
   - A. $(-171.05, -63.4, 287.22)$, $(-y_0, +x_0, +z_0)$
   - B. $(-171.05, -63.4, 287.22)$, $(-y_0, -z_0, +x_0)$
   - C. $(-281.45, -63.4, 176.82)$, $(-y_0, +x_0, +z_0)$
   - D. $(-171.05, 63.4, 287.22)$, $(-y_0, +x_0, +z_0)$

8. $q=(0, 0, 0, 0, 0, 90)$
   - A. $(63.4, 45.6, 412.67)$, $(+x_0, -z_0, +y_0)$
   - B. $(45.6, -63.4, 412.67)$, $(-y_0, -z_0, +x_0)$
   - C. $(45.6, -63.4, 412.67)$, $(-z_0, +y_0, +x_0)$
   - D. $(45.6, -63.4, 412.67)$, $(+z_0, -y_0, +x_0)$

### 同一個目標，四組關節角

下一章會由目標位姿出發，反過來搵關節角。喺 [myCobot 教具](#先讀零位補償-再寫矩陣) 複製每行角度，貼入<strong>貼上關節角度（°）</strong>，再撳<strong>套用角度</strong>。記錄 TCP 原點<strong>四捨五入至整毫米</strong>嘅值，同埋三條軸嘅方向。目標係 $(100,120,130)$ mm，$+x_T$ 向上、$+y_T$ 向左、$+z_T$ 向後。

| 題目 | 由 q1 到 q6 嘅關節角度（°） |
|---:|---|
| 9 | `59.13, -47.74, -42.51, -89.75, 59.13, 90` |
| 10 | `59.13, -132.24, 41.02, 91.22, 120.87, -90` |
| 11 | `-160.14, 132.24, -41.02, -91.22, -19.86, -90` |
| 12 | `-160.14, 47.74, 42.51, 89.75, -160.14, 90` |

13. **思考：**第 9 至 12 題有咩相同？比較四個姿勢嘅上臂、手肘同手腕。工具保持同一位姿時，機械臂有咩改變？

::: details 答案

1. B。
2. D。
3. C。M7 插圖嘅 $+z_T$ 指向工具接近工件嘅方向，$+y_T$ 沿兩隻指尖之間嘅連線。
4. A。TCP 嘅 $+y_T$ 指向底座嘅 $-z_0$，所以兩隻指尖嘅連線垂直於地面。
5. B. $(63.4, 45.6, 412.67)$, $(+x_0, -z_0, +y_0)$.
6. D. $(-281.45, -63.4, 176.82)$, $(-y_0, +x_0, +z_0)$.
7. A. $(-171.05, -63.4, 287.22)$, $(-y_0, +x_0, +z_0)$.
8. C. $(45.6, -63.4, 412.67)$, $(-z_0, +y_0, +x_0)$.

**9–12.** 四組角度計出嚟嘅 TCP 原點四捨五入後都係 $(100,120,130)$ mm。$(+x_T,+y_T,+z_T)$ 分別指向 $(+z_0,+y_0,-x_0)$。

<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:0.65rem">
  <figure style="margin:0">
    <img :src="withBase('/robotics/m9/mycobot-ik-9.png')" alt="第 9 題嘅 myCobot 原廠外形姿勢" loading="lazy" style="display:block;width:100%;height:auto">
    <figcaption style="text-align:center">第 9 題</figcaption>
  </figure>
  <figure style="margin:0">
    <img :src="withBase('/robotics/m9/mycobot-ik-10.png')" alt="第 10 題嘅 myCobot 原廠外形姿勢" loading="lazy" style="display:block;width:100%;height:auto">
    <figcaption style="text-align:center">第 10 題</figcaption>
  </figure>
  <figure style="margin:0">
    <img :src="withBase('/robotics/m9/mycobot-ik-11.png')" alt="第 11 題嘅 myCobot 原廠外形姿勢" loading="lazy" style="display:block;width:100%;height:auto">
    <figcaption style="text-align:center">第 11 題</figcaption>
  </figure>
  <figure style="margin:0">
    <img :src="withBase('/robotics/m9/mycobot-ik-12.png')" alt="第 12 題嘅 myCobot 原廠外形姿勢" loading="lazy" style="display:block;width:100%;height:auto">
    <figcaption style="text-align:center">第 12 題</figcaption>
  </figure>
</div>

**13.** 四組嘅 TCP 位置同方向相同，底座、手肘同手腕可以用唔同姿勢。用呢個目標同教具嘅關節限位，DH 模型有八組角度解。逐個姿勢做靜態 mesh 檢查，當中六組嘅非相鄰部件冇重疊。上面四張圖係由呢六組揀出嚟嘅例子。下一章教 IK 時會再討論呢幾個姿勢。

:::

## 參考資料

- Reza N. Jazar，《Robotics》。印刷頁 238 Table 5.3 列出 3R PUMA 嘅 DH 表，頁 240 Fig. 5.5 標示座標框架，頁 242 式 (5.5) 列出標準 DH 乘積。
- Peter Corke，《Robotics, Vision and Control》Python 版。第 7 章介紹 PUMA 560 同兩種 DH 慣例。 [書籍資料](https://petercorke.com/rvc/robotics-vision-and-control-fundamental-algorithms-in-python/)

- Robotics Toolbox 有實體六軸臂嘅 [PUMA 560 mesh](https://github.com/petercorke/robotics-toolbox-matlab/tree/master/data/meshes/UNIMATE/puma560)。3R 教具沿用課堂幾何，包括第三個 frame 嘅擺位同端點偏移。

::: details 教師參考｜六軸 PUMA 560 同 Modified DH

Corke 嘅《Robotics, Vision and Control》Python 版，Table 7.1（頁 274）同 Fig. 7.28a（頁 297）用標準 DH 表示完整六軸 PUMA 560。表由 $j=0$ 開始，用米做單位，各關節角度零位補償都係零。

| $j$ | $a_j$ (m) | $\alpha_j$ | $d_j$ (m) | $\theta_j$ |
|---|---:|---:|---:|---:|
| 0 | 0 | $+90^\circ$ | 0.6718 | $q_0$ |
| 1 | 0.4318 | 0 | 0 | $q_1$ |
| 2 | 0.0203 | $-90^\circ$ | 0.1505 | $q_2$ |
| 3 | 0 | $+90^\circ$ | 0.4318 | $q_3$ |
| 4 | 0 | $-90^\circ$ | 0 | $q_4$ |
| 5 | 0 | 0 | 0 | $q_5$ |

$$
{}^{j}T_{j+1}^{\mathrm{SDH}}=R_z(q_j)T_z(d_j)T_x(a_j)R_x(\alpha_j)
$$
$$
{}^{j}T_{j+1}^{\mathrm{MDH}}=T_x(a_{j-1})R_x(\alpha_{j-1})R_z(q_j)T_z(d_j).
$$

第二條係 §7.5.3 式 (7.8)、頁 298 嘅修訂版 DH（modified DH）。$x$ 嗰組調到前面，參數用 $j-1$。讀表時要同時核對算式同 frame 嘅擺法。

:::
