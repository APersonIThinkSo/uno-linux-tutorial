# Lesson 9: Servo (SG90)

[← Lesson 8: Tilt ball switch](08-tilt-ball-switch.md) · [Lesson 10: Ultrasonic distance sensor (HC-SR04) →](10-ultrasonic-sensor.md) · [All lessons](../README.md)

> Sweep a hobby servo from 0° to 180° using the built-in Servo library.

**References & links:** [Servo library reference](https://docs.arduino.cc/libraries/servo/) · [SG90 micro servo datasheet (TowerPro)](https://www.datasheet4u.com/datasheet/SG90-TowerPro.pdf.html) · [attach() reference](https://docs.arduino.cc/language-reference/en/functions/servo/attach/)


## Overview

A servo is a geared motor that can hold a position between 0° and 180°. The UNO sends it electrical pulses; the pulse width tells the servo which angle to move to. The SG90 in the kit has three wires: **brown = ground**, **red = power (5 V)**, **orange = signal** — connect the signal to digital pin 9.


## Components


- (1) × Elegoo UNO R3
- (1) × SG90 servo
- (3) × male-male jumper wires


## The SG90


| Parameter | Value |
| --- | --- |
| Working voltage | 3.5–6 V |
| Stall torque | ≈1.8 kg·cm @ 5 V (1.6 kg·cm @ 4.8 V) |
| Speed | ≈0.1 s / 60° @ 5 V (0.12 s @ 4.8 V) |
| Weight | ≈9 g |
| Dimensions | ≈23 × 12 × 12 mm |
| Cable length | ≈25 cm |
| Dead band | 5 µs |

![The SG90 micro servo with its three-wire cable.](../images/lesson-09/servo.jpg)
*The SG90 micro servo with its three-wire cable.*


## Circuit


| Servo wire | Connect to | Note |
| --- | --- | --- |
| Brown | GND | ground |
| Red | 5V | power — fine for one SG90 on USB |
| Orange | D9 | position signal |

![Schematic — signal to D9, power from 5 V.](../images/lesson-09/schematic.jpg)
*Schematic — signal to D9, power from 5 V.*

![Breadboard wiring: black = ground, red = power, yellow = signal.](../images/lesson-09/wiring-diagram.jpg)
*Breadboard wiring: black = ground, red = power, yellow = signal.*


## Sketch

The Servo library ships with the IDE — nothing to install. It generates the 50 Hz control pulses on any digital pin:

```cpp
// Elegoo Lesson 9 - Servo sweep
#include <Servo.h>

Servo myservo;  // create servo object (up to 12 on an UNO)

int pos = 0;    // position in degrees

void setup() {
  myservo.attach(9);  // signal wire on pin 9
}

void loop() {
  for (pos = 0; pos <= 180; pos += 1) {  // 0 -> 180 degrees
    myservo.write(pos);
    delay(15);                           // 15 ms per step lets it settle
  }
  for (pos = 180; pos >= 0; pos -= 1) {  // 180 -> 0 degrees
    myservo.write(pos);
    delay(15);
  }
}
```

*Upload and the horn sweeps back and forth. Calling `myservo.write(x)` asks for angle x; the servo's control chip does the rest. If your board jitters or the Arduino resets when the servo moves, power the servo from an external 5 V supply and join the grounds (it draws little at no load, but stalling pulls much more than USB can give).*


## What was corrected vs the original PDF


- Fixed the SG90 spec sheet: the original claimed 'Weight: 4.73 oz (134 g)' — an SG90 weighs about 9 g (the 134 g figure belongs to a different, much larger servo class).
- Specified the actual pin (D9) in a wiring table instead of burying it in prose, and added a jitter/power note.
- Made explicit that Servo is built into the IDE, so the 'install the <Servo> library' step is automatic.
