# Lesson 24: Eight LEDs with a 74HC595 shift register

[← Lesson 23: Thermometer: thermistor + LCD](23-thermometer.md) · [Lesson 25: Controlling the LEDs from the Serial Monitor →](25-serial-monitor-led-control.md) · [All lessons](../README.md)

> Control eight LEDs with three pins by shifting bits into a 74HC595.

**References & links:** [74HC595 datasheet (Nexperia)](https://assets.nexperia.com/documents/data-sheet/74HC595.pdf) · [shiftOut() reference](https://docs.arduino.cc/language-reference/en/functions/advanced-io/shiftOut/)


## Overview

Eight LEDs on eight pins would eat most of an UNO's outputs. Instead, this lesson uses a 74HC595 serial-to-parallel shift register: three Arduino pins feed data bits in, and the chip drives all eight LED lines. You lose a little speed (you can update the outputs about 500,000 times a second instead of millions) — still far faster than any human can notice.


## Components


- (1) × Elegoo UNO R3
- (1) × 830 tie-point breadboard
- (1) × 74HC595 IC
- (8) × LEDs
- (8) × 220 Ω resistors
- (14) × male-male jumper wires

![The 74HC595: DS pin 14, SH_CP pin 11, ST_CP pin 12, OE pin 13, MR pin 10, Q0–Q7 outputs.](../images/lesson-24/595.jpg)
*The 74HC595: DS pin 14, SH_CP pin 11, ST_CP pin 12, OE pin 13, MR pin 10, Q0–Q7 outputs.*


## How the chip works

Think of the 74HC595 as eight memory cells. Data is fed one bit at a time into the DS (data serial) pin while SH_CP (shift clock) pulses — each pulse pushes the bit along. When all eight bits are in, pulsing ST_CP (storage clock / latch) copies them to the outputs at once. Without the latch, the LEDs would flicker through every intermediate pattern while the bits stream in. OE (output enable) is active-low — tie it to GND; MR (master reset) is active-low — tie it to 5 V.


## Circuit


| 74HC595 pin | Connect to | Note |
| --- | --- | --- |
| DS (pin 14) | UNO D12 | data |
| SH_CP (pin 11) | UNO D9 | shift clock |
| ST_CP (pin 12) | UNO D11 | latch |
| VCC (16), MR (10) | 5V | power + keep reset released |
| GND (8), OE (13) | GND | ground + outputs enabled |
| Q0–Q7 (pins 15, 1–7) | 8 LEDs | each LED's anode, via its own 220 Ω resistor to GND rail |

![Schematic — three control pins, eight outputs.](../images/lesson-24/schematic.jpg)
*Schematic — three control pins, eight outputs.*

![Breadboard wiring — chip notch towards the top, pin 1 left of the notch.](../images/lesson-24/wiring-diagram.jpg)
*Breadboard wiring — chip notch towards the top, pin 1 left of the notch.*


## Sketch

```cpp
// Elegoo Lesson 24 - Eight LEDs with 74HC595
int latchPin = 11;   // ST_CP pin 12 of the 74HC595
int clockPin = 9;    // SH_CP pin 11
int dataPin  = 12;   // DS pin 14

byte leds = 0;       // one bit per LED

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
  leds = 0;                       // all off
  updateShiftRegister();
  delay(500);
  for (int i = 0; i < 8; i++) {   // light them one by one
    bitSet(leds, i);
    updateShiftRegister();
    delay(500);
  }
}
```

Each LED lights in turn until all eight are on, then everything resets and the cycle repeats. `shiftOut()` sends the eight bits of `leds`; `bitSet()` flips a single bit. To turn an LED off instead, use `bitClear(leds, i)` followed by `updateShiftRegister()`. For brightness control, connect OE to a PWM pin and `analogWrite()` it instead of grounding it.


## What was corrected vs the original PDF


- The sketch is correct in the original; this edition adds the OE/MR tie-downs to the wiring table (they were mentioned once, in prose) and the PWM-brightness idea.
- Explained the latch (ST_CP) purpose — why outputs update all at once — which the original glossed over.
- Labelled the three control pins with both names (DS/SH_CP/ST_CP and their 74HC595 pin numbers).
