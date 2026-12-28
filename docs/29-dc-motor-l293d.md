# Lesson 29: DC motor with the L293D driver

[← Lesson 28: Four-digit 7-segment display](28-four-digit-seven-segment.md) · [Lesson 30: Relay: switching with an electrically-operated switch →](30-relay.md) · [All lessons](../README.md)

> Drive a small DC motor safely: direction control and PWM speed with an L293D half-H bridge.

**References & links:** [L293D datasheet (Texas Instruments)](https://www.ti.com/lit/ds/symlink/l293d.pdf) · [Breadboard power supply notes](https://learn.sparkfun.com/tutorials/how-to-power-a-project)


## Overview

A DC motor draws far more current than an UNO pin can supply — connecting one directly would damage the board. The L293D chip solves this: it is a dual full-H driver, so it can run a motor in either direction and switch it on/off, with its own power supply for the motor. This lesson drives the kit's fan motor.


## Components


- (1) × Elegoo UNO R3
- (1) × 830 tie-point breadboard
- (1) × L293D IC
- (1) × fan blade + 3–6 V DC motor
- (1) × breadboard power supply module
- (1) × 9 V 1 A power adapter
- (5) × male-male jumper wires

![The breadboard power supply: 6.5–9 V in, jumper-selectable 3.3/5 V out per rail, 700 mA max.](../images/lesson-29/psu.jpg)
*The breadboard power supply: 6.5–9 V in, jumper-selectable 3.3/5 V out per rail, 700 mA max.*

![Mount the supply straddling the breadboard — + to the red line, − to the blue line.](../images/lesson-29/psu-breadboard.jpg)
*Mount the supply straddling the breadboard — + to the red line, − to the blue line.*

![The L293D: one motor per half of the chip; internal clamp diodes protect against kickback.](../images/lesson-29/l293d.jpg)
*The L293D: one motor per half of the chip; internal clamp diodes protect against kickback.*


## Power first

Fit the power-supply module so its − pin lines up with the breadboard's **blue** rail and its + pin with the **red** rail — reversed power is the classic beginner disaster. Feed it with the 9 V adapter, and set the jumper on the motor's rail to **5 V**. The module switches each rail independently and tops out at about 700 mA.


## The L293D


| L293D spec | Value |
| --- | --- |
| Motor supply (VCC2) | 4.5–36 V |
| Logic supply (VCC1) | 5 V |
| Output current | 600 mA per channel (1.2 A peak) |
| Protection | internal clamp diodes, thermal shutdown |

Each half of the chip drives one motor: a direction pair (IN1/IN2) and an enable input. Both inputs HIGH/LOW together stop the motor; HIGH/LOW spins it one way, LOW/HIGH the other. The enable pin gates everything — and since it is speed-controllable, feed it a PWM signal for throttle.


## Circuit


| L293D pin | Connect to | Note |
| --- | --- | --- |
| EN1,2 (pin 1) | UNO D5 | PWM speed control |
| IN1 (pin 2) | UNO D3 | direction bit A |
| IN2 (pin 7) | UNO D4 | direction bit B |
| VCC1 (pin 16) | UNO 5V | logic power |
| VCC2 (pin 8) | power-module 5V rail | motor power — NOT the UNO's 5 V |
| GND (pins 4, 5) | GND rail | also ties UNO ground to motor ground |
| OUT1, OUT2 (pins 3, 6) | motor terminals | the DC motor |

![Schematic — EN→D5, IN1→D3, IN2→D4; motor power from the supply module.](../images/lesson-29/schematic.jpg)
*Schematic — EN→D5, IN1→D3, IN2→D4; motor power from the supply module.*

![Breadboard wiring.](../images/lesson-29/wiring-diagram.jpg)
*Breadboard wiring.*

> The UNO and the motor supply must share ground (the GND wires do that). Never connect a motor straight to a UNO pin — the inductive kickback when it switches off will damage the board.


## Sketch

```cpp
// Elegoo Lesson 29 - DC motor via L293D
#define ENABLE 5   // PWM pin
#define DIRA   3   // direction A
#define DIRB   4   // direction B

void setup() {
  pinMode(ENABLE, OUTPUT);
  pinMode(DIRA, OUTPUT);
  pinMode(DIRB, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  // one way, then reverse, five times, slowly
  Serial.println("One way, then reverse");
  digitalWrite(ENABLE, HIGH);
  for (int i = 0; i < 5; i++) {
    digitalWrite(DIRA, HIGH);  digitalWrite(DIRB, LOW);  delay(500);
    digitalWrite(DIRA, LOW);   digitalWrite(DIRB, HIGH); delay(500);
  }
  digitalWrite(ENABLE, LOW);
  delay(2000);

  // fast, then slow PWM ramp
  Serial.println("PWM speed ramp");
  digitalWrite(DIRA, HIGH);  digitalWrite(DIRB, LOW);
  for (int speed = 0; speed <= 255; speed += 5) {
    analogWrite(ENABLE, speed);
    delay(50);
  }
  for (int speed = 255; speed >= 0; speed -= 5) {
    analogWrite(ENABLE, speed);
    delay(50);
  }

  Serial.println("Stop");
  digitalWrite(ENABLE, LOW);
  delay(10000);   // pause before the next cycle
}
```

Upload, switch the power module on, and watch the fan: slow reversals, then a PWM ramp from stop to full speed and back. `analogWrite(ENABLE, 128)` runs the motor at roughly half speed — that is the throttle.


## What was corrected vs the original PDF


- Pin numbers are now explicit: the kit's sketch uses ENABLE=5, DIRA=3, DIRB=4 (the PDF's prose described a different 5/6/7 example from the chip's datasheet chapter).
- Made the dual-supply wiring unambiguous: VCC1 from the UNO, VCC2 from the power module, shared ground.
- Condensed the L293D datasheet dump into a spec table and an explanation of how direction pairs work.
