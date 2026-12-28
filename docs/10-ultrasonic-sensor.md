# Lesson 10: Ultrasonic distance sensor (HC-SR04)

[← Lesson 9: Servo (SG90)](09-servo.md) · [Lesson 11: Membrane 4×4 keypad →](11-membrane-keypad.md) · [All lessons](../README.md)

> Measure distance 2–400 cm with sound echoes — no library needed.

**References & links:** [HC-SR04 datasheet (Arduino docs)](https://docs.arduino.cc/hardware/hc-sr04/) · [pulseIn() reference](https://docs.arduino.cc/language-reference/en/functions/advanced-io/pulseIn/)


## Overview

The HC-SR04 measures distance by bouncing ultrasound off objects: 2 cm to 400 cm, with accuracy down to about 3 mm. It is ideal for obstacle-avoiding robots, level meters and parking sensors.


## Components


- (1) × Elegoo UNO R3
- (1) × HC-SR04 ultrasonic module
- (4) × female-male jumper wires


## How it works

Send a 10 µs HIGH pulse to the **Trig** pin. The module fires a burst of eight 40 kHz ultrasonic cycles and raises the **Echo** pin. The Echo pin stays HIGH for exactly as long as the echo took to come back. Distance = (echo time × speed of sound 340 m/s) ÷ 2 — divide by two because the sound travels out and back. In practical units: **µs ÷ 58 = centimeters** (or µs ÷ 148 = inches).

![HC-SR04 timing diagram: trigger pulse in, echo pulse out, proportional to distance.](../images/lesson-10/timing.jpg)
*HC-SR04 timing diagram: trigger pulse in, echo pulse out, proportional to distance.*

![The HC-SR04 module: two transducers (T = transmitter, R = receiver), 4 pins.](../images/lesson-10/sr04-photo.jpg)
*The HC-SR04 module: two transducers (T = transmitter, R = receiver), 4 pins.*


## Circuit


| HC-SR04 pin | Connect to | Note |
| --- | --- | --- |
| VCC | 5V | power |
| Trig | D12 | 10 µs trigger pulse out |
| Echo | D11 | echo timing pulse in |
| GND | GND | ground |

![Schematic — Trig to D12, Echo to D11.](../images/lesson-10/schematic.jpg)
*Schematic — Trig to D12, Echo to D11.*

![Breadboard wiring.](../images/lesson-10/wiring-diagram.jpg)
*Breadboard wiring.*


## Sketch

The kit's sketch uses an `SR04` helper library that only ships in the kit's code folder — this edition does the same job with the built-in `pulseIn()`, so it works everywhere:

```cpp
// Elegoo Lesson 10 - HC-SR04 distance (no library needed)
#define TRIG_PIN 12
#define ECHO_PIN 11

void setup() {
  Serial.begin(9600);
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
}

void loop() {
  // 1) make sure the trigger is low, then pulse it 10 us
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);

  // 2) time how long Echo stays HIGH (us); timeout ~25 ms (~4 m)
  long duration = pulseIn(ECHO_PIN, HIGH, 25000);

  // 3) convert to centimeters: us / 58
  if (duration == 0) {
    Serial.println("Out of range");
  } else {
    Serial.print(duration / 58);
    Serial.println(" cm");
  }

  delay(100);   // keep measurements below ~10 per second
}
```

Open the Serial Monitor (9600 baud) and see the distance update once per second. Wave your hand in front of the sensor — if the reading jumps around wildly, the surface is too angled or too soft to reflect sound cleanly.

> Keep at least 60 ms between measurements so the outgoing pulse does not overlap the echo of the previous one.


## What was corrected vs the original PDF


- The original required the kit-only 'HC-SR04' library, which is not in the Library Manager. Replaced with a dependency-free pulseIn() sketch that reproduces the same behavior on the same pins (Trig D12, Echo D11 — verified from the schematic and kit code).
- Rewrote the garbled physics paragraph into a clear formula (µs/58 = cm) and explained the divide-by-two.
- Added an out-of-range check and a measurement-rate note.
