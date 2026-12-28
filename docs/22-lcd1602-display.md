# Lesson 22: LCD1602 character display

[← Lesson 21: RC522 RFID module](21-rc522-rfid.md) · [Lesson 23: Thermometer: thermistor + LCD →](23-thermometer.md) · [All lessons](../README.md)

> Wire a 16×2 character LCD with a contrast pot and print with the built-in LiquidCrystal library.

**References & links:** [LiquidCrystal library reference](https://docs.arduino.cc/learn/electronics/lcd-displays/) · [HD44780 LCD guide](https://learn.adafruit.com/character-lcds)


## Overview

The LCD1602 shows two rows of up to 16 characters, backlit white-on-blue. It speaks the HD44780 protocol; the built-in `LiquidCrystal` library drives it over six data/control pins. In this lesson you wire it up, adjust contrast, and run hello-world with a live counter — Lesson 23 reuses this exact wiring for a thermometer.


## Components


- (1) × Elegoo UNO R3
- (1) × LCD1602 module
- (1) × 10 kΩ potentiometer
- (1) × 830 tie-point breadboard
- (16) × male-male jumper wires

![LCD1602 pinout: VSS, VDD, VO, RS, RW, E, D0–D7, A, K.](../images/lesson-22/lcd.jpg)
*LCD1602 pinout: VSS, VDD, VO, RS, RW, E, D0–D7, A, K.*


## The pins


| Pin | Function |
| --- | --- |
| VSS | ground |
| VDD | +5 V |
| VO | contrast — connect to the pot's wiper |
| RS | register select: command or character data |
| RW | read/write — tie to GND (we only write) |
| E | enable — data is latched on the HIGH→LOW edge |
| D0–D7 | data bus (we use D4–D7 in 4-bit mode) |
| A / K | backlight anode (+5 V) / cathode (GND) |


## Circuit


| LCD pin | Connect to | Note |
| --- | --- | --- |
| VSS, RW, K | GND rail | ground |
| VDD, A | 5V rail | power + backlight |
| VO | 10 kΩ pot wiper | turn the pot until text appears |
| RS | D7 | register select |
| E | D8 | enable |
| D4, D5, D6, D7 | D9, D10, D11, D12 | 4-bit data bus |

![Schematic — 4-bit mode, pot on VO.](../images/lesson-22/schematic.jpg)
*Schematic — 4-bit mode, pot on VO.*

![Breadboard wiring — line the display up with the breadboard's top edge to count pins easily.](../images/lesson-22/wiring-diagram.jpg)
*Breadboard wiring — line the display up with the breadboard's top edge to count pins easily.*


## Sketch

```cpp
// Elegoo Lesson 22 - LCD1602 hello world
#include <LiquidCrystal.h>

//              BS  E  D4 D5 D6 D7
LiquidCrystal lcd(7, 8, 9, 10, 11, 12);

void setup() {
  lcd.begin(16, 2);        // 16 columns, 2 rows
  lcd.print("hello, world!");
}

void loop() {
  lcd.setCursor(0, 1);     // column 0, row 1 (both count from 0)
  lcd.print(millis() / 1000);   // seconds since power-up
}
```

Upload, then turn the potentiometer slowly — the text appears (or disappears) as you sweep the contrast voltage. If the backlight is on but you see only faint boxes, it is a contrast issue, not a wiring issue. `setCursor(col, row)` moves the print position; `millis()/1000` gives seconds since reset.


## What was corrected vs the original PDF


- Fixed the pin-description text: E is latched on the falling edge of a HIGH pulse (the PDF said 'supplied with low-level energy').
- Clarified that LiquidCrystal is built into the IDE — the 'install <LiquidCrystal>' step is a no-op.
- Explained 4-bit mode (D4–D7 only) which the original's six-pin wiring silently implies.
