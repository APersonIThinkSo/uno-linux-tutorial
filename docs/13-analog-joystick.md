# Lesson 13: Analog joystick module

[← Lesson 12: DHT11 temperature & humidity sensor](12-dht11-temperature-humidity.md) · [Lesson 14: IR receiver module & remote →](14-ir-receiver.md) · [All lessons](../README.md)

> Read X/Y potentiometer axes on A0/A1 and the press-switch on D2.

**References & links:** [analogRead() reference](https://docs.arduino.cc/language-reference/en/functions/analog-io/analogRead/) · [INPUT_PULLUP tutorial](https://docs.arduino.cc/tutorials/generic/digital-pins/)


## Overview

An analog joystick adds directional control to projects. The thumb stick is really two potentiometers (X and Y) plus a press switch. Analog readings give much finer control than four directional buttons, and pressing the stick down activates a 'select' button.


## Components


- (1) × Elegoo UNO R3
- (1) × joystick module
- (5) × female-male jumper wires

![The joystick module: VCC, GND, VRx, VRy, SW.](../images/lesson-13/joystick.jpg)
*The joystick module: VCC, GND, VRx, VRy, SW.*


## Circuit


| Module pin | Connect to | Note |
| --- | --- | --- |
| VCC | 5V | power |
| GND | GND | ground |
| VRx (X/HORZ) | A0 | horizontal axis, 0–1023 |
| VRy (Y/VERT) | A1 | vertical axis, 0–1023 |
| SW (SEL/Key) | D2 | press switch, active LOW (needs pull-up) |

![Schematic — X to A0, Y to A1, switch to D2.](../images/lesson-13/schematic.jpg)
*Schematic — X to A0, Y to A1, switch to D2.*

![Breadboard wiring: five wires.](../images/lesson-13/wiring-diagram.jpg)
*Breadboard wiring: five wires.*


## Sketch

```cpp
// Elegoo Lesson 13 - Analog Joystick
const int SW_pin = 2;   // digital pin connected to the switch
const int X_pin  = 0;   // analog pin A0: X axis
const int Y_pin  = 1;   // analog pin A1: Y axis

void setup() {
  pinMode(SW_pin, INPUT_PULLUP);  // switch closes to GND when pressed
  Serial.begin(9600);
}

void loop() {
  Serial.print("Switch: ");
  Serial.print(digitalRead(SW_pin));
  Serial.print(" | X: ");
  Serial.print(analogRead(X_pin));
  Serial.print(" | Y: ");
  Serial.println(analogRead(Y_pin));
  delay(500);
}
```

Open the Serial Monitor (9600). The stick resting in the middle reads **≈512 on both axes** — it is a 10-bit ADC, so valid values run **0–1023** (not 1024). Push left/right and up/down and watch the numbers swing; press the stick down and `Switch` drops from 1 to 0. Try the Serial Plotter (Lesson 1) to see the axes move as curves — and note the middle reading may sit at 512 ± a few counts; real joysticks have a small dead zone.


## What was corrected vs the original PDF


- Corrected 'the range of values goes from 0 to 1024' — a 10-bit ADC returns 0–1023.
- Modernized the pull-up setup to INPUT_PULLUP (the original used pinMode INPUT + digitalWrite HIGH).
- Added the dead-zone note and a wiring table with the module's actual pin labels (VRx/VRy/SW vs X/Y/Key vary between boards).
