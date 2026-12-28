# Lesson 27: 74HC595 and a one-digit 7-segment display

[← Lesson 26: Photocell (LDR): light meter](26-photocell.md) · [Lesson 28: Four-digit 7-segment display →](28-four-digit-seven-segment.md) · [All lessons](../README.md)

> Count 9→0 on a common-cathode seven-segment display driven through the shift register.

**References & links:** [shiftOut() reference](https://docs.arduino.cc/language-reference/en/functions/advanced-io/shiftOut/) · [Seven-segment displays explained](https://learn.sparkfun.com/tutorials/how-to-drive-a-7-segment-display)


## Overview

This lesson combines the 74HC595 (Lesson 24) with a one-digit seven-segment display. The shift register's eight outputs drive the eight segments (a–g plus dp); the sketch counts from 9 down to 0.


## Components


- (1) × Elegoo UNO R3
- (1) × 830 tie-point breadboard
- (1) × 74HC595 IC
- (1) × one-digit 7-segment display (common cathode)
- (8) × 220 Ω resistors
- (26) × male-male jumper wires

![Seven-segment pin map: two common pins (3 and 8), segments a–g and dp around them.](../images/lesson-27/segmap.jpg)
*Seven-segment pin map: two common pins (3 and 8), segments a–g and dp around them.*


## Segment patterns

Each digit lights a specific set of segments. The kit's table for a **common-cathode** display (1 = segment on; invert every bit for common anode):


| Digit | dp | a | b | c | d | e | f | g |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | 1 | 1 | 1 | 1 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 0 |
| 2 | 0 | 1 | 1 | 0 | 1 | 1 | 0 | 1 |
| 3 | 0 | 1 | 1 | 1 | 1 | 0 | 0 | 1 |
| 4 | 0 | 0 | 1 | 1 | 0 | 0 | 1 | 1 |
| 5 | 0 | 1 | 0 | 1 | 1 | 0 | 1 | 1 |
| 6 | 0 | 1 | 0 | 1 | 1 | 1 | 1 | 1 |
| 7 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 0 |
| 8 | 0 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| 9 | 0 | 1 | 1 | 1 | 1 | 0 | 1 | 1 |


## Circuit


| 74HC595 pin | Connect to | Note |
| --- | --- | --- |
| DS (14) | UNO D2 | data (yellow wire in the diagram) |
| ST_CP (12) | UNO D3 | latch (blue) |
| SH_CP (11) | UNO D4 | clock (white) |
| VCC (16), MR (10) | 5V | power / reset released |
| GND (8), OE (13) | GND | ground / outputs enabled |
| Q0…Q7 | segments a…g, dp | each via a 220 Ω resistor |
| Display pins 3 and 8 | GND | common cathode (use +5 V for common-anode displays) |

![Schematic — shift register between UNO and display.](../images/lesson-27/schematic.jpg)
*Schematic — shift register between UNO and display.*

![Breadboard wiring — one resistor per segment line.](../images/lesson-27/wiring-diagram.jpg)
*Breadboard wiring — one resistor per segment line.*


## Sketch

```cpp
// Elegoo Lesson 27 - 74HC595 + one-digit 7-segment display
// patterns for digits 0-9, bit = Q0..Q7 -> a,b,c,d,e,f,g,dp
byte sevenSegDigits[10] = {
  B11111100,  // 0
  B01100000,  // 1
  B11011010,  // 2
  B11110010,  // 3
  B01100110,  // 4
  B10110110,  // 5
  B10111110,  // 6
  B11100000,  // 7
  B11111110,  // 8
  B11100110   // 9
};

int latchPin = 3;   // ST_CP
int clockPin = 4;   // SH_CP
int dataPin  = 2;   // DS

void setup() {
  pinMode(latchPin, OUTPUT);
  pinMode(clockPin, OUTPUT);
  pinMode(dataPin, OUTPUT);
}

void sevenSegWrite(byte digit) {
  digitalWrite(latchPin, LOW);
  shiftOut(dataPin, clockPin, LSBFIRST, sevenSegDigits[digit]);
  digitalWrite(latchPin, HIGH);
}

void loop() {
  for (byte digit = 10; digit > 0; digit--) {  // 9 -> 0
    sevenSegWrite(digit - 1);
    delay(1000);
  }
}
```

Upload and the display counts 9 down to 0, once per second, forever. The byte patterns encode the segment table above; `LSBFIRST` matches the Q0=a bit order. If your display is common **anode**, invert every pattern byte with `~sevenSegDigits[digit]` and tie its common pin to +5 V.


## What was corrected vs the original PDF


- Kept the kit's correct pin map (DS→D2, ST_CP→D3, SH_CP→D4) and the segment table, now with a working full sketch.
- Explained the common-anode variant concretely (invert the patterns, common to +5 V) instead of the PDF's ambiguous prose.
- Documented the Q0–Q7 → segment mapping table that the sketch's bit patterns assume.
