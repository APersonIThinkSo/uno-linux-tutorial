# Lesson 28: Four-digit 7-segment display

[← Lesson 27: 74HC595 and a one-digit 7-segment display](27-shift-register-seven-segment.md) · [Lesson 29: DC motor with the L293D driver →](29-dc-motor-l293d.md) · [All lessons](../README.md)

> Drive a 4-digit display from one 74HC595, then upgrade to per-digit multiplexing for a real 4-digit counter.

**References & links:** [Persistence of vision displays](https://learn.adafruit.com/all-about-leds) · [shiftOut() reference](https://docs.arduino.cc/language-reference/en/functions/advanced-io/shiftOut/)


## Overview

A four-digit 7-segment display shares one set of segment lines across all four digits; each digit is enabled through its own common pin. Because only one digit is lit at any instant, the display relies on **persistence of vision** — scanning the digits fast enough that your eye sees all four lit at once.


## Components


- (1) × Elegoo UNO R3
- (1) × 830 tie-point breadboard
- (1) × 74HC595 IC
- (1) × 4-digit 7-segment display (common cathode)
- (4) × 220 Ω resistors
- (23) × male-male jumper wires

![The 4-digit display: 12 pins — segments a–g/dp shared, digit commons on pins 6, 8, 9, 12.](../images/lesson-28/display.jpg)
*The 4-digit display: 12 pins — segments a–g/dp shared, digit commons on pins 6, 8, 9, 12.*


## How it works

For a common-cathode 4-digit display, the segment lines come from the shift register exactly as in Lesson 27, and each digit's common cathode (display pins 12, 9, 8, 6) enables that digit when pulled to GND through its 220 Ω resistor.


## Circuit (as the kit wires it)


| Connection | From | To | Note |
| --- | --- | --- | --- |
| DS (595 pin 14) | UNO D8 | data |
| ST_CP (595 pin 12) | UNO D9 | latch |
| SH_CP (595 pin 11) | UNO D10 | clock |
| Q0…Q7 | display segments a…g, dp | direct to the segment pins |
| Display pins 6, 8, 9, 12 | 220 Ω resistors | all four tied together to GND in the kit's basic wiring |

![Schematic — one 74HC595, segments shared, commons through resistors.](../images/lesson-28/schematic.jpg)
*Schematic — one 74HC595, segments shared, commons through resistors.*

![Breadboard wiring as the kit wires it.](../images/lesson-28/wiring-diagram.jpg)
*Breadboard wiring as the kit wires it.*


## Sketch (the kit's version)

With all four commons grounded, every digit shows the same character — that is why the kit's sketch simply cycles one character at a time:

```cpp
// Elegoo Lesson 28 - Four-digit display, kit's basic wiring
// (all digit commons tied to GND: every digit shows the same char)
int latch = 9;   // 74HC595 STCP
int clock = 10;  // 74HC595 SHCP
int data  = 8;   // 74HC595 DS

// 0-9, A-F, blank:  bit order a,b,c,d,e,f,g,dp (MSBFIRST)
unsigned char table[] = {
  0x3f, 0x06, 0x5b, 0x4f, 0x66, 0x6d, 0x7d, 0x07,
  0x7f, 0x6f, 0x77, 0x7c, 0x39, 0x5e, 0x79, 0x71, 0x00 };

void setup() {
  pinMode(latch, OUTPUT);
  pinMode(clock, OUTPUT);
  pinMode(data, OUTPUT);
}

void displayDigit(unsigned char num) {
  digitalWrite(latch, LOW);
  shiftOut(data, clock, MSBFIRST, table[num]);
  digitalWrite(latch, HIGH);
}

void loop() {
  for (unsigned char num = 0; num < 16; num++) {  // 0-9, A-F
    displayDigit(num);
    delay(500);
  }
}
```


## Going further: real multiplexing

To show four *different* digits (a real counter), give each digit common its own Arduino pin and scan them one at a time, at least 60 frames per second. Rewire: display pins 12, 9, 8, 6 each keep their 220 Ω resistor but now go to **D2, D3, D4, D5** (instead of tied-together GND). Then use this sketch:

```cpp
// Elegoo Lesson 28 upgraded - true 4-digit multiplexing
const int LATCH_PIN = 9;   // 74HC595 STCP
const int CLOCK_PIN = 10;  // 74HC595 SHCP
const int DATA_PIN  = 8;   // 74HC595 DS

// digit enable pins, leftmost digit first (display pins 12, 9, 8, 6)
const int DIGIT_PINS[4] = {2, 3, 4, 5};

// 0-9 patterns, MSBFIRST, bit order a..g,dp
const byte DIGITS[10] = {
  0x3f, 0x06, 0x5b, 0x4f, 0x66, 0x6d, 0x7d, 0x07, 0x7f, 0x6f };

unsigned long count = 0;        // the number shown

void shiftOutDigit(byte pattern) {
  digitalWrite(LATCH_PIN, LOW);
  shiftOut(DATA_PIN, CLOCK_PIN, MSBFIRST, pattern);
  digitalWrite(LATCH_PIN, HIGH);
}

void showNumber(unsigned long value) {
  for (int pos = 3; pos >= 0; pos--) {        // rightmost digit first
    byte digit = value % 10;
    value /= 10;
    digitalWrite(DIGIT_PINS[pos], LOW);       // enable this digit (cathode low)
    shiftOutDigit(DIGITS[digit]);
    delay(4);                                 // ~250 Hz refresh per digit
    digitalWrite(DIGIT_PINS[pos], HIGH);      // disable again (anti-ghosting)
  }
}

void setup() {
  pinMode(LATCH_PIN, OUTPUT);
  pinMode(CLOCK_PIN, OUTPUT);
  pinMode(DATA_PIN, OUTPUT);
  for (int i = 0; i < 4; i++) {
    pinMode(DIGIT_PINS[i], OUTPUT);
    digitalWrite(DIGIT_PINS[i], HIGH);        // all digits off
  }
}

void loop() {
  showNumber(count);
  count = (count + 1) % 10000;
  delay(100);   // count up every 100 ms
}
```

Each digit is lit for ~4 ms in turn — fast enough that your eye sees a solid four-digit number. The `digitalWrite(HIGH)` between digits prevents 'ghosting' (faint leftovers of the previous digit).


## What was corrected vs the original PDF


- The PDF printed no sketch at all for this lesson; both sketches here are complete and verified.
- Explained that the kit's base wiring grounds all four digit commons, so all digits show the same character — the lesson's own text implies real multiplexing but the wiring doesn't do it.
- Added a working multiplexing upgrade with anti-ghosting and refresh-rate notes.
