# Lesson 31: Stepper motor (28BYJ-48 + ULN2003)

[← Lesson 30: Relay: switching with an electrically-operated switch](30-relay.md) · [Lesson 32: Stepper motor controlled by the IR remote →](32-stepper-with-ir-remote.md) · [All lessons](../README.md)

> Rotate the 28BYJ-48 exactly one revolution at a time with the built-in Stepper library.

**References & links:** [Stepper library reference](https://docs.arduino.cc/libraries/stepper/) · [28BYJ-48 deep dive (last minute engineers)](https://lastminuteengineers.com/28byj48-stepper-motor-arduino-tutorial/)


## Overview

A stepper motor turns in discrete steps, so position is known without any feedback sensor: count the pulses. This makes steppers ideal for printers, camera sliders and robotics. The kit's 28BYJ-48 comes with its own ULN2003 driver board, which makes wiring trivial.


## Components


- (1) × Elegoo UNO R3
- (1) × 830 tie-point breadboard
- (1) × ULN2003 stepper driver module
- (1) × 28BYJ-48 stepper motor
- (1) × breadboard power supply module
- (1) × 9 V 1 A adapter
- (6) × female-male + (1) × male-male jumper wires

![The 28BYJ-48: geared unipolar stepper, 5 wires to the ULN2003 board.](../images/lesson-31/stepper.jpg)
*The 28BYJ-48: geared unipolar stepper, 5 wires to the ULN2003 board.*

![ULN2003 driver board: IN1-IN4 inputs, A/B/C/D phase LEDs, power pins.](../images/lesson-31/uln2003.jpg)
*ULN2003 driver board: IN1-IN4 inputs, A/B/C/D phase LEDs, power pins.*


## The 28BYJ-48


| Parameter | Value |
| --- | --- |
| Rated voltage | 5 V DC |
| Phases | 4 (unipolar, common center tap) |
| Gear reduction | ≈1/64 (63.683:1 exactly) |
| Stride angle | 5.625° / 64 → 0.088° per output half-step |
| Steps per output revolution | ≈2048 full-step (2038 with the exact gear ratio) |
| Max reliable speed | ≈15 RPM with the Stepper library |

The ULN2003 contains seven Darlington transistor drivers (~500 mA per channel) with built-in clamp diodes — perfect for sinking the motor's four coils. The A/B/C/D LEDs show which phase is energized.

![Coil energizing order: the four-step sequence.](../images/lesson-31/seq1.jpg)
*Coil energizing order: the four-step sequence.*


## Circuit


| Connection | From | To | Note |
| --- | --- | --- | --- |
| IN1, IN2, IN3, IN4 | UNO D8, D9, D10, D11 | phase inputs |
| Motor plug | ULN2003 white socket | polarized, one way only |
| ULN2003 power − / + | power-module GND / 5 V rail | motor power from the supply module, not the UNO |
| UNO GND | power-module GND rail | shared ground reference |

![Schematic — D8-D11 to IN1-IN4.](../images/lesson-31/schematic.jpg)
*Schematic — D8-D11 to IN1-IN4.*

![Breadboard wiring.](../images/lesson-31/wiring-diagram.jpg)
*Breadboard wiring.*


## Sketch

```cpp
// Elegoo Lesson 31 - Stepper: one revolution each way
#include <Stepper.h>

const int stepsPerRevolution = 2048;  // 32 rotor steps x 64:1 gear

// coil order for the ULN2003: IN1, IN3, IN2, IN4 -> pins 8, 10, 9, 11
Stepper myStepper(stepsPerRevolution, 8, 10, 9, 11);

void setup() {
  myStepper.setSpeed(5);   // RPM - 28BYJ-48 tops out around 15 RPM here
  Serial.begin(9600);
}

void loop() {
  Serial.println("clockwise");
  myStepper.step(stepsPerRevolution);    // +2048 = one full turn CW
  delay(500);

  Serial.println("counterclockwise");
  myStepper.step(-stepsPerRevolution);   // one full turn CCW
  delay(500);
}
```

Upload and watch the shaft make exactly one revolution each way — the phase LEDs blink through the sequence. Two details matter: the constructor takes the coil order **8, 10, 9, 11** (IN1, IN3, IN2, IN4) because the Stepper library expects the two coils interleaved; and 2048 is the steps-per-output-revolution figure for this geared motor (2040–2048; the exact ratio 63.683:1 gives 2038 — you will see a tiny drift over many revolutions, which is normal).


## What was corrected vs the original PDF


- The kit's sketch used `stepsPerRevolution = 1500` — an arbitrary number that under-rotates by ~27%. Corrected to the real 2048 (2038 exact-ratio) and explained where it comes from.
- Explained the 8, 10, 9, 11 constructor order instead of leaving it unexplained.
- Added the realistic speed ceiling (~15 RPM) — the kit's setSpeed(20) can make the motor miss steps.
- Clarified the gear ratio: 1/64 is approximate; the true value is 63.683:1.
