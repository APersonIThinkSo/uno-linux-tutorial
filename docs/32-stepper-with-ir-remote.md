# Lesson 32: Stepper motor controlled by the IR remote

[← Lesson 31: Stepper motor (28BYJ-48 + ULN2003)](31-stepper-motor.md) · [Lesson 33: Stepper motor controlled by a rotary encoder →](33-stepper-with-rotary-encoder.md) · [All lessons](../README.md)

> Point the remote, press VOL+/VOL- and the stepper turns one revolution each way (IRremote 4.x).

**References & links:** [IRremote 4.x library](https://github.com/Arduino-IRremote/Arduino-IRremote) · [Stepper library reference](https://docs.arduino.cc/libraries/stepper/)


## Overview

Combine Lesson 31's stepper with Lesson 14's IR receiver: pressing VOL+ on the remote rotates the motor one revolution clockwise, VOL− one revolution counterclockwise. The stepper is powered by the breadboard supply (it draws too much for the UNO's regulator); the IR receiver sips power and connects straight to the UNO.


## Components


- (1) × Elegoo UNO R3
- (1) × 830 tie-point breadboard
- (1) × IR receiver module + IR remote
- (1) × ULN2003 driver module + 28BYJ-48 stepper
- (1) × breadboard power supply module + 9 V 1 A adapter
- (9) × female-male + (1) × male-male jumper wires


## Circuit


| Connection | From | To | Note |
| --- | --- | --- | --- |
| ULN2003 IN1-IN4 | UNO D8-D11 | stepper phases (as Lesson 31) |
| ULN2003 power | power-module rail | motor power, not the UNO |
| IR receiver S | UNO D12 | decoded IR data |
| IR receiver VCC / GND | UNO 5V / GND | receiver uses almost no power |

![Schematic — stepper on D8-D11, IR on D12.](../images/lesson-32/schematic.jpg)
*Schematic — stepper on D8-D11, IR on D12.*

![Breadboard wiring.](../images/lesson-32/wiring-diagram.jpg)
*Breadboard wiring.*


## Sketch

Install the **IRremote** library (4.x). Elegoo's original sketch uses the removed pre-4.0 API and mixes up the button codes — this edition is rewritten:

```cpp
// Elegoo Lesson 32 - Stepper + IR remote (IRremote 4.x)
#include <IRremote.hpp>
#include <Stepper.h>

const int STEPS_PER_REV = 2048;   // see Lesson 31
const int IR_PIN = 12;            // IR receiver output

Stepper small_stepper(STEPS_PER_REV, 8, 10, 9, 11);  // IN1,IN3,IN2,IN4

void setup() {
  IrReceiver.begin(IR_PIN, ENABLE_LED_FEEDBACK);
  Serial.begin(9600);
}

void loop() {
  if (IrReceiver.decode()) {
    uint16_t command = IrReceiver.decodedIRData.command;
    Serial.print("Command: 0x");
    Serial.println(command, HEX);

    if (command == 0x15) {                     // VOL+ button
      small_stepper.setSpeed(10);              // RPM (max ~15 for this motor)
      Serial.println("VOL+ -> one revolution CW");
      small_stepper.step(STEPS_PER_REV);
    }
    if (command == 0x07) {                     // VOL- button
      small_stepper.setSpeed(10);
      Serial.println("VOL- -> one revolution CCW");
      small_stepper.step(-STEPS_PER_REV);
    }

    IrReceiver.resume();                       // ready for the next frame
  }
  // leave the coils off between moves to avoid heating the motor
  digitalWrite(8, LOW);
  digitalWrite(9, LOW);
  digitalWrite(10, LOW);
  digitalWrite(11, LOW);
}
```

Upload, aim the remote at the receiver and press VOL+ / VOL−: the shaft steps exactly one revolution in each direction. The sketch prints every decoded command, so if your remote's buttons differ, read the printed codes and put them into the `if` statements (see Lesson 14 for the full mapping).


## What was corrected vs the original PDF


- Rewritten for IRremote 4.x — the kit's `IRrecv`/`decode_results` code no longer compiles.
- Fixed the button codes: the kit's sketch treated 0xFF629D (the CH button) as VOL−. With IRremote 4.x the real VOL+ / VOL− commands are 0x15 / 0x07, and the sketch prints commands so you can verify.
- Removed the stale comment 'Digital Pin 6' (the receiver is on pin 12) and corrected the speed: setSpeed(500) with 2048 steps would be far beyond the motor's ability; 10 RPM is realistic.
