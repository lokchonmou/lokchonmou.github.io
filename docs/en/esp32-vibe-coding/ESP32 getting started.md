# Getting Started with ESP32

## ESP32 DevKit 32E

<img src="/media/ESP32%20getting%20started/1.png" alt="ESP32 DevKit 32E" style="zoom:80%;" />

[Official documentation](https://emakefun.github.io/emakefun-docsify/#/zh-cn/esp32/esp32_devkit_32e/esp32_devkit_32e)

<img src="/media/ESP32%20getting%20started/O1CN013BZJvF1QnfPIi3M42_!!138512021.jpg" alt="ESP32 DevKit 32E front" style="width:45%;" /><img src="/media/ESP32%20getting%20started/O1CN012HISPf1QnfPMC7JHb_!!138512021.jpg" alt="ESP32 DevKit 32E back" style="width:45%;" />

| Feature | Arduino (typical AVR / Arduino boards) | ESP32 family |
| --- | --- | --- |
| Type | Microcontroller development board, such as an Uno based on the ATmega328P | SoC (system on a chip) integrating an MCU, **Wi-Fi and Bluetooth** |
| Core / architecture | Usually **8-bit** AVR, such as the ATmega328P; some models use 32-bit ARM | Usually **32-bit** Xtensa LX6/LX7, with newer models using RISC-V |
| Operating voltage | Usually 5 V | Usually **3.3 V**; 5 V compatibility requires care |
| RAM / flash | Relatively small; an Uno has 2 KB SRAM and 32 KB flash | Considerably more; a typical ESP32 has 520 KB SRAM |
| Wireless communication | Wi-Fi and Bluetooth require add-on modules | **Wi-Fi and Bluetooth are built in** |
| Processing power | Relatively low, typically around 16 MHz | Higher, typically 160–240 MHz, with dual-core support on some models |

1. **For teaching basic control concepts to beginners, Arduino is often the better choice.**

   - It has a gentle learning curve, plentiful examples, and a straightforward hardware–software workflow.
   - Many classroom courses and textbooks use Arduino as their introductory platform.
   - It is more than adequate for basic control, digital and analogue I/O, LEDs, buttons and simple sensors.

2. **If a project needs networking, cloud services, remote control or low-power operation, consider ESP32 first.**

   - ESP32 is a natural fit for IoT, remote data uploads and wireless sensor networks.
   - Built-in Wi-Fi and Bluetooth reduce the need for additional modules.
   - Where resources permit, students can move directly into practical IoT applications.

3. **Use a progressive teaching sequence.**

   Start with Arduino, then advance to ESP32. Students can learn fundamental digital and analogue control before adding wireless networking and data communication, avoiding too many new technical details at once.

4. **Check hardware compatibility.**

   - Some ESP32 pins have restrictions or special functions during startup and cannot always be treated as ordinary GPIO pins.
   - Check voltage compatibility before connecting 5 V sensors or modules.
   - Older teaching materials and shields designed for Arduino may use an incompatible pinout.

## Pinout

<img src="/media/ESP32%20getting%20started/5.png" alt="ESP32 pinout" style="width:80%;" />

## Upload Test

1. Open **Arduino IDE 2.0 or later**.
2. This setup is only required once:
   1. Select **Boards** in the left sidebar.
   2. Search for `ESP32`.
   3. Install `ESP32 by Espressif`.

<img src="/media/ESP32%20getting%20started/%E8%9E%A2%E5%B9%95%E6%88%AA%E5%9C%96%202025-10-04%2011.14.27.png" alt="Installing the ESP32 board package" style="width:45%;" />

3. Select `Tools → Board → esp32 → ESP32 Dev Module`.

   <img src="/media/ESP32%20getting%20started/%E8%9E%A2%E5%B9%95%E6%88%AA%E5%9C%96%202025-10-04%2011.30.39.png" alt="Selecting ESP32 Dev Module" style="width:80%;" />

4. Select the appropriate serial connection under `Tools → Port`. On Windows, this is normally a `COM` port. It is often the newest or non-consecutive entry; reconnect the board if you need to identify it.

   <img src="/media/ESP32%20getting%20started/%E8%9E%A2%E5%B9%95%E6%88%AA%E5%9C%96%202025-10-04%2011.32.42.png" alt="Selecting the serial port" style="width:80%;" />

5. Not every ESP32 requires this setting, but this board does: select `460800` under `Tools → Upload Speed`. A lower upload speed can improve reliability, although compilation and uploading already take longer than on a typical Arduino. Use the highest speed that remains stable.

   <img src="/media/ESP32%20getting%20started/%E8%9E%A2%E5%B9%95%E6%88%AA%E5%9C%96%202025-10-04%2011.43.46.png" alt="Setting upload speed to 460800" style="width:80%;" />

6. Upload this test program:

```cpp
void setup() {
  // put your setup code here, to run once:
  Serial.begin(115200);
}

void loop() {
  // put your main code here, to run repeatedly:
  Serial.println("Hello World");
}
```

7. Open `Serial Monitor` from the top-right corner and set its baud rate to `115200`. Repeated text confirms that the program uploaded successfully.
8. <img src="/media/ESP32%20getting%20started/%E8%9E%A2%E5%B9%95%E6%88%AA%E5%9C%96%202025-10-04%2011.56.22.png" alt="Hello World in Serial Monitor" style="width:80%;" />

> **Translation notice:** This English page was generated automatically by AI and has not yet been reviewed by a human. It will be checked and revised page by page when time permits.
