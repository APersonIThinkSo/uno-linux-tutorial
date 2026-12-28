# Lesson 26: Photocell (LDR): light meter

[← Lesson 25: Controlling the LEDs from the Serial Monitor](25-serial-monitor-led-control.md) · [Lesson 27: 74HC595 and a one-digit 7-segment display →](27-shift-register-seven-segment.md) · [All lessons](../README.md)

> Use a photoresistor divider on A0 to light more or fewer LEDs as the room brightens.

**References & links:** [Photocell guide (Adafruit)](https://learn.adafruit.com/photocells) · [Voltage divider basics](https://learn.sparkfun.com/tutorials/voltage-dividers)


## Overview

A photocell (light-dependent resistor, LDR) changes its resistance with light: roughly 500 Ω in bright light to about 50 kΩ in near darkness for the kit's part. Combined with a fixed resistor into a voltage divider, it becomes a light meter — this lesson drives the 8-LED bar from Lesson 24 according to how bright the room is.


## Components


- (1) × Elegoo UNO R3
- (1) × 830 tie-point breadboard
- (1) × 74HC595 IC
- (8) × LEDs + (8) × 220 Ω resistors
- (1) × 1 kΩ resistor
- (1) × photoresistor (photocell)
- (16) × male-male jumper wires

![The photocell — resistance falls as light rises.](../images/lesson-26/photocell.jpg)
*The photocell — resistance falls as light rises.*


## How the divider works

The photocell and a fixed 1 kΩ resistor act like a potentiometer. In bright light the photocell's resistance is low compared to 1 kΩ, so the junction voltage rises toward 5 V; in darkness it exceeds 1 kΩ by far and the junction falls toward GND. The tap goes to analog pin A0.

![Schematic — photocell to 5V, 1 kΩ to GND, tap to A0, plus the Lesson 24 LED bar.](../images/lesson-26/schematic.jpg)
*Schematic — photocell to 5V, 1 kΩ to GND, tap to A0, plus the Lesson 24 LED bar.*


## Circuit


| Connection | From | To | Note |
| --- | --- | --- | --- |
| Photocell | 5V | A0 | one lead to power, other to the tap |
| Fixed resistor (1 kΩ) | A0 | GND | completes the divider |
| 74HC595 | as in Lesson 24 | — | DS→D12, SH_CP→D9, ST_CP→D11 |

![Breadboard wiring — the photocell sits where the pot was in other lessons.](../images/lesson-26/wiring-diagram.jpg)
*Breadboard wiring — the photocell sits where the pot was in other lessons.*


## Sketch

```cpp
// Elegoo Lesson 26 - Photocell light meter
int lightPin = 0;    // A0, divider tap
int latchPin = 11;
int clockPin = 9;
int dataPin  = 12;

int leds = 0;

void updateShiftRegister() {
  digitalWrite(latchPin, LOW);
  shiftOut(dataPin, clockPin, LSBFIRST, leds);
  digitalWrite(latchPin, HIGH);
}

void setup() {
  pinMode(latchPin, OUTPUT);
  pinMode(dataPin, OUTPUT);
  pinMode(clockPin, OUTPUT);
}

void loop() {
  int reading = analogRead(lightPin);   // 0-1023
  int numLEDSLit = reading / 57;        // 1023 / 9 zones
  if (numLEDSLit > 8) numLEDSLit = 8;   // keep it within the bar

  leds = 0;
  for (int i = 0; i < numLEDSLit; i++) {
    leds = leds + (1 << i);             // set the i-th bit
  }
  updateShiftRegister();
}
```

Upload and cover the photocell with your finger — LEDs go out as it darkens. Hold it near a lamp and the bar climbs. The divisor 57 splits the 0–1023 range into nine zones (no LEDs lit up to all eight lit); with a 1 kΩ fixed resistor the tap reads about 511 at equal resistances, which lands the bar at full.


## What was corrected vs the original PDF


- The kit's sketch lacks a bounds check (a reading of 1023 yields index 17 and sets bits beyond the bar) — added the `numLEDSLit > 8` clamp.
- Clarified the divider orientation (photocell to 5V, 1 kΩ to GND) — reversed dividers invert the LED logic with no error message.
- Explained where 57 comes from (1023 split into 9 zones).
