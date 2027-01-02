# Building Your Own Arduino

This chapter explains how to build a custom Arduino-compatible board. As projects grow, the original board's available pins and a single large program may become difficult to manage. A common solution is to divide a system among several MCUs: a motor module can handle driving and speed control, while an attitude sensor can calculate orientation. The main controller then communicates with those modules rather than performing every low-level task. LEGO robotics commonly uses $I^2C$ for this; many newer educational robots use the more robust CAN bus.

[[toc]]

## 1. What Is a Bootloader?

A bootloader is a small program that runs when a microcontroller starts. On an Arduino, it listens briefly for a new program arriving over the serial port, writes that program into flash memory, and then starts it. This is why a normal Arduino UNO can accept sketches over USB without using a separate hardware programmer every time.

Bare microcontrollers are normally programmed with tools such as an AVR ISP for the ATmega family or an ST-LINK for STM32 devices.

<div style="text-align: CENTER">
<img src="/media/自製Arduino/523b5a4d757b7f91208b456a.jpg" alt="AVR MKII programmer" style="width:45%;" />
<img src="/media/自製Arduino/stlinkv2usbprogrammerarmstm32_lrg.jpg" alt="ST-LINK programmer" style="width:45%;" /></div>

The UNO's ICSP header provides its direct programming connection.

<img src="/media/自製Arduino/Basssss1.jpg" alt="Arduino UNO ICSP header" style="zoom:80%;" />

A custom Arduino-compatible board therefore needs either a pre-programmed bootloader or an accessible ICSP header through which the bootloader can be installed.

## 2. Burning the Bootloader

Possible methods include an AVR USBtinyISP, another AVR programmer, or another Arduino board. The third requires no additional programmer; see the official [Arduino tutorial](https://support.arduino.cc/hc/en-us/articles/4841602539164-Burn-the-bootloader-on-UNO-Mega-and-classic-Nano-using-another-Arduino). The method below is adapted from [Nick Gammon's guide](https://www.gammon.com.au/forum/?id=11635), uses his board-programmer sketch, and also works conveniently with an unsoldered ATmega328.

### Step 1

Upload [Atmega_Board_Programmer](https://github.com/nickgammon/arduino_sketches/tree/master/Atmega_Board_Programmer) to a working Arduino UNO.

### Step 2

Connect that UNO to the target ATmega328:

```text
Programmer UNO       Target ATmega328
D10 (SS)        -->  Reset
D11 (MOSI)      -->  D11 / MOSI
D12 (MISO)      -->  D12 / MISO
D13 (SCK)       -->  D13 / SCK
GND             -->  GND
+5V             -->  +5V
```

<table style="width: 100%;">
<thead><tr><th>DIP-28 ATmega8/48/88/168/328</th><th>TQFP-32 ATmega8/48/88/168/328</th><th>TQFP-32 ATmega48/88/168/328PB</th></tr></thead>
<tbody><tr>
<td><img src="/media/自製Arduino/DIP pinout.jpg" alt="DIP pinout" style="width:100%; height:auto; display:block;" /></td>
<td><img src="/media/自製Arduino/TQFP pinout.jpg" alt="TQFP pinout" style="width:100%; height:auto; display:block;" /></td>
<td><img src="/media/自製Arduino/PB pinout.jpg" alt="ATmega328PB pinout" style="width:100%; height:auto; display:block;" /></td>
</tr></tbody>
</table>

Use the pinout corresponding to your package to locate D11/MOSI, D12/MISO, D13/SCK, Reset, +5 V and GND.

### Step 3

Open Serial Monitor. At the prompt, enter `U` for the UNO 16 MHz bootloader:

```text
Type 'L' to use Lilypad (8 MHz) loader, or 'U' for Uno (16 MHz) loader ...
```

If the wiring is correct, the programmer reports the target signature and fuse data. Enter `G` when prompted. It erases the chip, writes and verifies the bootloader, then writes the fuses. `No errors found` followed by `Done` confirms success.

## 3. Optional Dedicated Programmer

For repeated programming, a TQFP-32-to-DIP-32 adapter is convenient.

<img src="/media/自製Arduino/QFP32-TO-DIP32-INTRO.jpg" alt="TQFP-32 to DIP-32 adapter" style="width:50%;" />

The following programmer was designed from the adapter mapping and the ATmega328/UNO pin assignments.

<img src="/media/自製Arduino/PXL_20231117_081559885.jpg" alt="Home-made ATmega programmer" style="width:25%;" />
<img src="/media/自製Arduino/Screenshot 2023-11-17 190916.png" alt="Programmer schematic" style="width:75%;" />

Because the target is a bare ATmega328 rather than a complete Arduino, it also needs the clock crystal, capacitors, reset resistor and other minimum-support parts.

An Arduino shield version makes the programmer easier to reuse.

<img src="/media/自製Arduino/Screenshot 2023-11-17 191105.png" alt="Programmer shield layout" style="width:45%;" /><img src="/media/自製Arduino/PCB v4.png" alt="Programmer shield PCB" style="width:45%;" />

The shield supports both a TQFP socket adapter and exposed TQFP pads. For occasional programming, a chip can be held carefully against the pads without buying the adapter.

Download the <a href="/media/自製Arduino/PCB v3_2023-11-17.zip" download>Gerber production files</a>.

## 4. Build the Arduino Board

This project combines the previous home-made PCB process with a 12-pixel WS2812 ring. It can also be sent to a board manufacturer using the [PCB manufacturing chapter](./代工生產PCB.md).

### 4.1 Draw the Schematic

Reusable circuits can be stored as a `Design Block`. Download <a href="/media/自製Arduino/pro mini atmega328.dbl" download>pro mini atmega328.dbl</a>, which contains an Arduino Pro Mini-style ATmega328 circuit. A Pro Mini uses the same MCU as the UNO but omits the USB-to-serial interface; with a UNO bootloader it can still be programmed as an UNO through an external serial adapter.

<div style="text-align: CENTER">
<img src="/media/自製Arduino/image-20231118140553869.png" alt="Arduino Pro Mini" style="width:20%;" />
<img src="/media/自製Arduino/image-20231118140457872.png" alt="Pro Mini schematic" style="zoom:80%;" /></div>

Create a `New Electronics Design` in Fusion 360 and use `Insert Design Block` to import it.

<img src="/media/自製Arduino/image-20231118140908088.png" alt="Insert Design Block" style="width:45%;" /><img src="/media/自製Arduino/image-20231118141440775.png" alt="Imported design block" style="width:45%;" />

The block includes a 7805 regulator, pin-13 LED and decoupling capacitors. If the board receives regulated 5 V directly, remove the regulator section and built-in LED. Enter `add`, select `SMD5` from the `wirepad` library and add +5 V and GND input pads.

<img src="/media/自製Arduino/image-20231118141928948.png" alt="Removing unused circuitry" style="zoom:80%;" />
<img src="/media/自製Arduino/image-20231118142625818.png" alt="Adding power pads" style="width:80%;" />

Add twelve `WS2812_5050` parts from `SparkFun-LED`. Connect each `DO` to the next pixel's `DI`, connect power, and connect the first pixel's `DI` to Arduino `D6`.

<img src="/media/自製Arduino/image-20231118143312877.png" alt="WS2812 schematic chain" style="zoom:80%;" />
<img src="/media/自製Arduino/image-20231118143559369.png" alt="Completed LED ring schematic" style="width:70%;" /><img src="/media/自製Arduino/image-20231118143712517.png" alt="Button circuit" style="width:25%;" />

Add a `40-xx` push-button to `D2`, run ERC and review/approve the expected warnings.

### 4.2 Design the PCB

<img src="/media/自製Arduino/image-20231118145246635.png" alt="PCB component layout" style="width:80%;" />

1. Set the grid to millimetres with a `2.54 mm` spacing.
2. Set the board outline to a `75 × 75 mm` square.
3. Position the `40-xx` button at `(37.5, 37.5)`.
4. Select all twelve WS2812s and use `Arrange` to distribute them in a ring.
5. Place the other components while observing these rules:
   - Keep crystal `Y1` and resistor `R7` as close as possible to ATmega328 pins 7 and 8.
   - Place `TP1`–`TP6` in a straight line at `2.54 mm (100 mil)` pitch for programming.
   - Put the +5 V and GND pads at a convenient corner.
   - Plan the placement carefully to minimise vias.
6. In DRC, use `0.5 mm` track width, `0.2 mm` clearance and `0.9 mm` minimum drill. Route all ATmega328 pins manually while using the smaller clearance.

![Manually routed ATmega328](/media/自製Arduino/image-20231118162408240.png)

7. Restore `0.5 mm` clearance, then autoroute the remaining nets. Minimising vias may require rotating the WS2812s and rearranging the capacitors, indicator LED and test points.
8. Use `Show` on +5 V and GND. Since the LED ring draws substantial current, add a via beside the GND input pad to provide a shorter return path to the ATmega328.

<img src="/media/自製Arduino/image-20231118174937222.png" alt="Power-net inspection" style="width:45%;" /><img src="/media/自製Arduino/image-20231118174843502.png" alt="Additional ground via" style="width:45%;" />

9. Add the copper polygon, then set its clearance to `1 mm` in DRC so that the home etching process is more reliable.

<img src="/media/自製Arduino/image-20231118175400972.png" alt="Completed PCB polygon" style="width:50%;" />

10. Manufacture the PCB using the process in the previous chapter.

## 5. Upload a Program

Home etching this dense board has a relatively high failure rate, so professional manufacture is preferable where possible. Refer to [Outsourcing PCB Production](./代工生產PCB.md) and the factory settings in [Drawing Schematics and PCB Layouts](./繪製電路圖與佈線圖.md#design-rules). After soldering, upload a test program through an external USB-to-TTL adapter or a socketed UNO with its MCU removed.

### 5.1 FTDI USB-to-TTL Adapter

<img src="/media/自製Arduino/ft232rl-ftdi-usb-ttl-serial-converter-pack-of-50-.jpg" alt="FTDI USB-to-TTL adapter" style="width:33%;" />

Connect the programming pads as follows:

```text
Custom Arduino          Adapter
TP1  +5V          -->   not connected
TP2  GND          -->   GND
TP3  +5V          -->   +5V
TP4  RX           -->   TX
TP5  TX           -->   RX
TP6  DTR          -->   DTR
```

Then upload as for a normal Arduino UNO.

### 5.2 Socketed UNO with the MCU Removed

If no serial adapter is available, carefully remove the main IC from a socketed UNO with a flat screwdriver, taking care not to bend its pins.

<img src="/media/自製Arduino/FFALOH4J6MGGEFK.jpg" alt="Removing the UNO microcontroller" style="width:45%;" /><img src="/media/自製Arduino/FHYCZ0OJ6MGGEG8.jpg" alt="UNO prepared as a serial adapter" style="width:45%;" />

```text
Custom Arduino          UNO without MCU
TP1  +5V          -->   not connected
TP2  GND          -->   GND
TP3  +5V          -->   +5V
TP4  RX           -->   RX (0)
TP5  TX           -->   TX (1)
TP6  DTR          -->   RESET
```

Upload using the normal UNO workflow.

> **Translation notice:** This English page was generated automatically by AI and has not yet been reviewed by a human. It will be checked and revised page by page when time permits.
