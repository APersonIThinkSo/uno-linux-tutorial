# Lesson 30: Relay: switching with an electrically-operated switch

[← Lesson 29: DC motor with the L293D driver](29-dc-motor-l293d.md) · [Lesson 31: Stepper motor (28BYJ-48 + ULN2003) →](31-stepper-motor.md) · [All lessons](../README.md)

> Drive the kit's 5 V relay through the L293D and hear it click as it powers the motor.

**References & links:** [Relay basics (SparkFun)](https://learn.sparkfun.com/tutorials/integrated-circuits) · [L293D datasheet](https://www.ti.com/lit/ds/symlink/l293d.pdf)


## Overview

A relay is an electrically operated switch: a coil electromagnet pulls a metal contact to open or close another circuit. That gives complete electrical isolation between the control side and the switched side — you can switch mains or motor loads with a tiny control signal. Historically relays repeated telegraph signals and implemented early computer logic; today they still switch high-power loads safely.


## Components


- (1) × Elegoo UNO R3
- (1) × 830 tie-point breadboard
- (1) × 5 V relay
- (1) × L293D IC
- (1) × fan blade + 3–6 V DC motor
- (1) × breadboard power supply module
- (1) × 9 V 1 A adapter
- (8) × male-male jumper wires

![The 5 V relay: coil pins and the switched contact set.](../images/lesson-30/relay.jpg)
*The 5 V relay: coil pins and the switched contact set.*


## Circuit

The kit's bare relay (not a module) draws more coil current than an UNO pin can source, so the L293D from Lesson 29 drives it — the relay's coil takes the place of the motor between OUT1 and OUT2, and the relay's switched contact powers the real motor:


| Connection | From | To | Note |
| --- | --- | --- | --- |
| EN1,2 (L293D pin 1) | UNO D5 | gate |
| IN1 (pin 2) | UNO D3 | coil drive A |
| IN2 (pin 7) | UNO D4 | coil drive B |
| VCC1 (pin 16) | UNO 5V | logic power |
| VCC2 (pin 8) | power-module 5 V | coil/motor power |
| OUT1/OUT2 (pins 3, 6) | relay coil | energizes/de-energizes the relay |
| Relay switched contact | in series with the motor's supply | motor runs only when the relay picks up |

![Schematic — relay coil driven by the L293D; contacts switch the motor.](../images/lesson-30/schematic.jpg)
*Schematic — relay coil driven by the L293D; contacts switch the motor.*

![Breadboard wiring — bend one relay pin slightly to seat it in the breadboard.](../images/lesson-30/wiring-diagram.jpg)
*Breadboard wiring — bend one relay pin slightly to seat it in the breadboard.*


## Sketch

```cpp
// Elegoo Lesson 30 - Relay (coil driven via L293D)
#define ENABLE 5
#define DIRA   3
#define DIRB   4

void setup() {
  pinMode(ENABLE, OUTPUT);
  pinMode(DIRA, OUTPUT);
  pinMode(DIRB, OUTPUT);
  Serial.begin(9600);
}

void relayPickup() {
  digitalWrite(ENABLE, HIGH);
  digitalWrite(DIRA, HIGH);   // coil energized
  digitalWrite(DIRB, LOW);
}

void relayRelease() {
  digitalWrite(ENABLE, LOW);  // coil de-energized
}

void loop() {
  Serial.println("Relay ON - motor runs");
  relayPickup();
  delay(3000);

  Serial.println("Relay OFF - motor stops");
  relayRelease();
  delay(3000);
}
```

Upload, turn on the power switches, and listen: the relay clicks as it picks up and the motor spins; three seconds later it releases and the motor stops. The coil current flows through the L293D, so the UNO stays isolated from the motor circuit.

> **If you have a relay module instead** (a PCB with an optocoupler and IN pin): skip the L293D entirely. Wire VCC→5 V, GND→GND, IN→any digital pin — and note that most modules are **active LOW** (`digitalWrite(pin, LOW)` switches it on).


## What was corrected vs the original PDF


- The PDF printed no sketch or pins; both now come from the kit's actual code (ENABLE=5, DIRA=3, DIRB=4 — identical driver pins to Lesson 29).
- Explained why the bare relay needs the L293D (coil current) — the original jumped straight to the wiring photo.
- Added the relay-module variant note with the active-LOW warning.
