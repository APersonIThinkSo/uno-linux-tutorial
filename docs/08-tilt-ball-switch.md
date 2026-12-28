# Lesson 8: Tilt ball switch

[← Lesson 7: Passive buzzer — play a musical scale](07-passive-buzzer.md) · [Lesson 9: Servo (SG90) →](09-servo.md) · [All lessons](../README.md)

> Detect inclination with a rolling-ball tilt switch and light the L LED when tilted.

**References & links:** [Tilt switch guide (Adafruit)](https://learn.adafruit.com/all-about-tumbler-tilt-switches) · [INPUT_PULLUP explained](https://docs.arduino.cc/tutorials/generic/digital-pins/)


## Overview

A tilt (ball) switch detects orientation or inclination. Inside a small metal cylinder a conductive ball rolls around; when the switch tilts so the ball covers the two contacts, the circuit closes. Simple, cheap, low-power, and it does not wear out — which is why toys and appliances use them. It is far less precise than an accelerometer, but for 'is it tilted?' questions it is perfect.


## Components


- (1) × Elegoo UNO R3
- (1) × tilt ball switch
- (2) × female-male jumper wires


## Circuit


| UNO pin | Connect to | Note |
| --- | --- | --- |
| D2 | either tilt-switch lead | read with INPUT_PULLUP |
| GND | other tilt-switch lead | closes the circuit when tilted |

![The tilt ball switch — a metal tube with a free ball inside.](../images/lesson-08/tilt.jpg)
*The tilt ball switch — a metal tube with a free ball inside.*

![Schematic — switch between D2 and GND.](../images/lesson-08/schematic.jpg)
*Schematic — switch between D2 and GND.*

![Breadboard wiring.](../images/lesson-08/wiring-diagram.jpg)
*Breadboard wiring.*


## Sketch

With the internal pull-up enabled, the pin idles HIGH. Tilt the switch so the ball bridges the contacts and the pin is pulled LOW. The sketch lights the on-board LED while tilted:

```cpp
// Elegoo Lesson 8 - Tilt Ball Switch
const int ledPin = 13;   // built-in L LED

void setup() {
  pinMode(ledPin, OUTPUT);
  pinMode(2, INPUT_PULLUP);   // pin idles HIGH, goes LOW when tilted
}

void loop() {
  int digitalVal = digitalRead(2);
  if (HIGH == digitalVal) {
    digitalWrite(ledPin, LOW);   // upright: LED off
  } else {
    digitalWrite(ledPin, HIGH);  // tilted: LED on
  }
}
```

*Hold the board upright, then tilt it — the L LED lights when the ball closes the switch. If your LED logic is inverted, your switch's 'closed when upright' orientation differs; just swap the if/else branches or mount the sensor the other way round.*


## What was corrected vs the original PDF


- Added the missing sketch and pin (D2 + GND), verified against the kit's code and schematic — the original only said 'open the program in the code folder'.
- Replaced the kit's `pinMode(2, INPUT); digitalWrite(2, HIGH);` with the equivalent, clearer `INPUT_PULLUP`.
- Explained which state means 'tilted' and why it can vary with switch orientation.
