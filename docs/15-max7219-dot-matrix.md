# Lesson 15: MAX7219 8×8 LED dot matrix

[← Lesson 14: IR receiver module & remote](14-ir-receiver.md) · [Lesson 16: GY-521 IMU module (MPU-6050) →](16-gy521-imu.md) · [All lessons](../README.md)

> Drive 64 LEDs with three pins using LedControl and draw animated faces.

**References & links:** [LedControl library](https://docs.arduino.cc/libraries/ledcontrol/) · [MAX7219 datasheet (Analog Devices)](https://www.analog.com/media/en/technical-documentation/data-sheets/max7219-max7221.pdf)


## Overview

The MAX7219 chip can drive a full 8×8 LED matrix (64 LEDs) — or an 8-digit 7-segment display — using only three Arduino pins, because it multiplexes the rows and columns itself at high speed. This lesson connects the module and animates smiley faces.


## Components


- (1) × Elegoo UNO R3
- (1) × MAX7219 8×8 dot matrix module
- (5) × female-male jumper wires

![The 8×8 matrix module with the MAX7219 driver.](../images/lesson-15/matrix.jpg)
*The 8×8 matrix module with the MAX7219 driver.*


| Module spec | Value |
| --- | --- |
| Operating voltage | 4.7–5.3 V (power from the UNO's 5 V) |
| Typical / max current | ≈320 mA / higher when all LEDs lit |
| Interface | 3-wire serial (DIN, CLK, CS) |


## Circuit


| Module pin | Connect to | Note |
| --- | --- | --- |
| VCC | 5V | power |
| GND | GND | ground |
| DIN | D12 | data in |
| CS | D11 | chip select / load |
| CLK | D10 | clock |

![Schematic — DIN 12, CS 11, CLK 10.](../images/lesson-15/schematic.jpg)
*Schematic — DIN 12, CS 11, CLK 10.*

![Breadboard wiring.](../images/lesson-15/wiring-diagram.jpg)
*Breadboard wiring.*


## Sketch

Install the **LedControl** library (Lesson 1). Note the constructor order — `LedControl(dataPin, clockPin, csPin, numberOfChips)` — which puts CLK **before** CS:

```cpp
// Elegoo Lesson 15 - MAX7219 8x8 matrix, animated faces
#include "LedControl.h"

// LedControl(DIN, CLK, CS, number of devices)
LedControl lc = LedControl(12, 10, 11, 1);

const int delayTime = 500;  // ms per frame

// faces drawn as 8 bytes (one per row, 1 = LED on)
byte happyFace[8] = {0x3C, 0x42, 0xA5, 0x81, 0xA5, 0x81, 0x42, 0x3C};
byte sadFace[8]   = {0x3C, 0x42, 0xA5, 0x81, 0xBD, 0x81, 0x42, 0x3C};

void drawFace(const byte face[8]) {
  for (int row = 0; row < 8; row++) {
    lc.setRow(0, row, face[row]);   // device 0, row, bitmap
  }
}

void setup() {
  lc.shutdown(0, false);     // wake up (it starts in power-saving mode)
  lc.setIntensity(0, 8);     // brightness 0-15
  lc.clearDisplay(0);        // blank
}

void loop() {
  drawFace(happyFace);
  delay(delayTime);
  drawFace(sadFace);
  delay(delayTime);
}
```

Upload and the matrix alternates a happy and a sad face. `setRow(0, row, byte)` lights individual pixels; combining rows into a byte array lets you draw anything 8×8. Multiple modules can be chained on the same three pins — just raise the device count in the constructor.


## What was corrected vs the original PDF


- The PDF's text mentioned a 'Maxmatrix' library but the kit's sketch uses LedControl — corrected to LedControl with the right constructor argument order (data, clock, cs).
- Made the face-drawing sketch complete (the original only showed fragments) and documented the wake-up call: the MAX7219 boots into shutdown mode.
- Specified realistic current figures instead of the contradictory '320 mA / 2 A' lines.
