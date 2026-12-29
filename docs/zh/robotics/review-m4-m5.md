---
title: "Lv1.5｜由矩陣欄讀旋轉"
---

# Lv1.5｜由矩陣欄讀旋轉

先溫習點樣讀旋轉矩陣，為下一份齊次變換複習做準備。

## 例題

機械人繞 $+z$ 逆時針轉 $90^\circ$。原本嘅 $+x$ 指向參考軸嘅 $+y$，原本嘅 $+y$ 指向 $-x$，而 $+z$ 方向不變。

$$
R_z(90^\circ)=\begin{bmatrix}0&-1&0\\1&0&0\\0&0&1\end{bmatrix}.
$$

每一欄話你知原本其中一條軸轉完指向邊。左上角嘅 $2\times2$ 區塊就係 M4 學過嘅平面旋轉。

## M4｜平面旋轉
[原有練習](./rotation-matrices.md)

1. 讀矩陣 $\begin{bmatrix}0&1\\-1&0\end{bmatrix}$。佢代表咩旋轉？A. 逆時針 $90^\circ$。B. 順時針 $90^\circ$。C. $180^\circ$。
2. 邊個矩陣代表逆時針 $45^\circ$？A. $\begin{bmatrix}c&s\\-s&c\end{bmatrix}$。B. $\begin{bmatrix}c&-s\\s&c\end{bmatrix}$。用 $c=s=\tfrac{\sqrt2}{2}$。

## M5｜三維旋轉
[原有練習](./3d-rotations.md)

1. 繞 $+y$ 轉 $-90^\circ$。寫出轉完三條本體軸嘅方向同旋轉矩陣。
2. 用旋轉矩陣 $R_z(90^\circ)R_x(90^\circ)$ 乘一個欄向量。邊個矩陣先作用？原本嘅 $+z$ 最後指向邊？

3. 用 GeoGebra 計 yaw $-90^\circ$、pitch $+90^\circ$、roll $0^\circ$ 嘅 ZYX 矩陣。讀出前、左、上方向。

::: details 答案

**M4。** B、B。

**M5。**

1. $R=\begin{bmatrix}0&0&-1\\0&1&0\\1&0&0\end{bmatrix}$。三欄指向 $+z,+y,-x$。
2. 最右邊嘅 $R_x$ 先作用，將 $+z$ 轉到 $-y$；之後 $R_z$ 將 $-y$ 轉到 $+x$。

3. $R=\begin{bmatrix}0&1&0\\0&0&-1\\-1&0&0\end{bmatrix}$，三條軸依次指向 $-z,+x,-y$。

:::
