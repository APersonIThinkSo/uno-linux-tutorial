# Lesson 33: Stepper motor controlled by a rotary encoder

[← Lesson 32: Stepper motor controlled by the IR remote](32-stepper-with-ir-remote.md) · [All lessons](../README.md)

> Turn the encoder to step the motor; press the knob to return to the start position.

**References & links:** [Rotary encoders (last minute engineers)](https://lastminuteengineers.com/rotary-encoder-arduino-tutorial/) · [attachInterrupt() reference](https://docs.arduino.cc/language-reference/en/functions/interrupts/attachInterrupt/)


## Overview

A rotary encoder converts shaft rotation into digital pulses — perfect for precise, unlimited rotation input. This lesson uses the kit's incremental encoder to command the stepper: turn the knob one way and the motor follows; press the knob and the motor walks back to its starting position.


## Components


- (1) × Elegoo UNO R3
- (1) × 830 tie-point breadboard
- (1) × rotary encoder module
- (1) × ULN2003 driver module + 28BYJ-48 stepper
- (1) × breadboard power supply module + 9 V 1 A adapter
- (9) × female-male + (1) × male-male jumper wires

![The rotary encoder module: CLK, DT, SW, VCC, GND.](../images/lesson-33/encoder.jpg)
*The rotary encoder module: CLK, DT, SW, VCC, GND.*


## How it works

The encoder's CLK and DT pins emit quadrature pulses — two square waves offset by 90°. Which wave leads tells you the direction. The sketch catches each CLK edge with an interrupt, reads DT to decide CW/CCW, and steps the motor 50 micro-steps per detent. The SW pin goes LOW when the knob is pressed (pull-up enabled).


## Circuit


| Encoder pin | Connect to | Note |
| --- | --- | --- |
| CLK | D2 | interrupt pin (UNO pin 2) |
| DT | D3 | direction bit |
| SW | D4 | press switch, INPUT_PULLUP |
| VCC / GND | UNO 5V / GND | power |
| ULN2003 IN1-IN4 | UNO D8-D11 | stepper, powered from the supply module |
| UNO GND | power-module GND | shared reference |

![Schematic — encoder on D2-D4, stepper on D8-D11.](../images/lesson-33/schematic.jpg)
*Schematic — encoder on D2-D4, stepper on D8-D11.*

![Breadboard wiring.](../images/lesson-33/wiring-diagram.jpg)
*Breadboard wiring.*


## Sketch

```cpp
// Elegoo Lesson 33 - Stepper + rotary encoder
#include <Stepper.h>

#define STEPS 32   // internal-shaft steps; 2048 internal steps = 1 output rev

volatile bool turnDetected;
volatile bool rotationDirection;   // true = CW

const int PIN_CLK = 2;   // interrupts on D2
const int PIN_DT  = 3;
const int PIN_SW  = 4;

int rotaryPosition = 0;  // detents away from start

// In1, In2, In3, In4 in the sequence 1-3-2-4
Stepper small_stepper(STEPS, 8, 10, 9, 11);

void isr() {   // interrupt service routine - keep it short!
  // simple debounce: ignore edges closer than a few microseconds
  static unsigned long lastInterrupt = 0;
  unsigned long now = millis();
  if (now - lastInterrupt < 3) return;
  lastInterrupt = now;

  rotationDirection = digitalRead(PIN_DT);   // which wave leads
  turnDetected = true;
}

void setup() {
  pinMode(PIN_CLK, INPUT_PULLUP);
  pinMode(PIN_DT, INPUT_PULLUP);
  pinMode(PIN_SW, INPUT_PULLUP);

  attachInterrupt(digitalPinToInterrupt(PIN_CLK), isr, FALLING);
  Serial.begin(9600);
}

void loop() {
  small_stepper.setSpeed(700);   // with STEPS=32 this is ~370 micro-steps/s

  // press the knob: walk back to the start position
  if (digitalRead(PIN_SW) == LOW && rotaryPosition != 0) {
    small_stepper.step(-rotaryPosition * 50);
    rotaryPosition = 0;
    Serial.println("Back to start");
  }

  if (turnDetected) {
    turnDetected = false;
    if (rotationDirection) rotaryPosition++;   // one way
    else                   rotaryPosition--;   // the other

    small_stepper.step(rotationDirection ? 50 : -50);
    Serial.print("Position: ");
    Serial.println(rotaryPosition);
  }
}
```

Upload, then turn the knob: the motor follows every detent and the Serial Monitor tracks the position count. Press the knob and the motor unwinds back to zero. Two corrections versus the kit's sketch: `digitalPinToInterrupt(2)` replaces the hard-coded `interrupt 0` (portable and correct), and the debounce no longer uses `delay()` inside the ISR — `delay()` inside an interrupt handler is broken practice (it relies on the timer interrupt it blocks).


## What was corrected vs the original PDF


- Replaced `attachInterrupt(0, …)` with `attachInterrupt(digitalPinToInterrupt(PIN_CLK), …)` — the numeric form is deprecated and UNO-unfriendly.
- Removed `delay(4)` from the ISR (it never works reliably inside an interrupt) and debounce with a timestamp instead.
- Switched encoder pins to INPUT_PULLUP for clean quadrature levels.
- Explained the 50-steps-per-detent trick and the 1-3-2-4 coil sequence instead of leaving them magic.
