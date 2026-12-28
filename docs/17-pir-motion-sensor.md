# Lesson 17: HC-SR501 PIR motion sensor

[← Lesson 16: GY-521 IMU module (MPU-6050)](16-gy521-imu.md) · [Lesson 18: Water level detection sensor →](18-water-level-sensor.md) · [All lessons](../README.md)

> Detect people with a passive-infrared motion sensor and understand its delay and trigger modes.

**References & links:** [HC-SR501 overview (Adafruit)](https://learn.adafruit.com/pir-passive-infrared-proximity-motion-sensor) · [PIR sensor theory (Adafruit)](https://learn.adafruit.com/pir-passive-infrared-proximity-motion-sensor/how-pirs-work)


## Overview

The HC-SR501 is a passive-infrared (PIR) motion detector: it notices when a warm body crosses its field of view. The UNO just listens to its output pin and lights an LED when motion is detected — the same logic scales up to alarm systems and automatic lights.


## Components


- (1) × Elegoo UNO R3
- (1) × HC-SR501 PIR sensor
- (3) × female-male jumper wires

![The HC-SR501: sensitivity and delay potentiometers under the dome lens.](../images/lesson-17/pir.jpg)
*The HC-SR501: sensitivity and delay potentiometers under the dome lens.*


## How PIR sensors work

The sensor has two IR-sensitive slots behind a fresnel lens. Idle, both slots see the same ambient infrared. A warm body passing by first hits one slot (positive difference), then the other (negative difference) — those change pulses are what the electronics detect and switch onto the output pin. PIRs detect *change*, not absolute heat, which is why nobody moving makes no signal.


## The adjustment knobs and jumper


| Control | Function |
| --- | --- |
| Sensitivity (Sx) pot | Detection range, roughly 3–7 m |
| Time delay (Tx) pot | How long the output stays HIGH after motion: ~3 s to 5 min |
| Trigger jumper (H/L) | H = retriggerable: delay restarts on each new motion; L = single: delay runs from the first detection |
| Output | LOW when idle, **HIGH (3.3 V) when motion is detected** — safe to feed a 5 V input |
| Power | 5–20 V DC |

![Detection cone: ~110° wide, 3–7 m range.](../images/lesson-17/area.jpg)
*Detection cone: ~110° wide, 3–7 m range.*

> **Give it one minute.** After power-up the sensor needs ~1 minute to stabilize, and during that time it can emit false triggers — ignore them. Also note the sensor blocks detection for ~3 s after its time delay finishes; that is built into the hardware.


## Circuit


| HC-SR501 pin | Connect to | Note |
| --- | --- | --- |
| VCC | 5V | power |
| OUT | D7 | goes HIGH on motion |
| GND | GND | ground |

![Schematic — OUT to D7.](../images/lesson-17/schematic.jpg)
*Schematic — OUT to D7.*

![Breadboard wiring; set the jumper to H (retriggering).](../images/lesson-17/wiring-diagram.jpg)
*Breadboard wiring; set the jumper to H (retriggering).*


## Sketch

```cpp
// Elegoo Lesson 17 - HC-SR501 PIR sensor
int ledPin = 13;   // built-in L LED
int pirPin = 7;    // HC-SR501 output

int pirValue;

void setup() {
  pinMode(ledPin, OUTPUT);
  pinMode(pirPin, INPUT);
  digitalWrite(ledPin, LOW);

  // the sensor needs ~1 minute to stabilize after power-up;
  // ignore any false triggers during that time.
}

void loop() {
  pirValue = digitalRead(pirPin);
  digitalWrite(ledPin, pirValue);   // mirror the sensor state onto the LED
}
```

Upload, then stand still and count to sixty while the sensor settles. Wave a hand in front of the dome: the L LED lights for as long as the delay pot dictates, and re-triggers if the jumper is in the H position. To read the sensor's own LED-free state, print `pirValue` to the Serial Monitor.


## What was corrected vs the original PDF


- Fixed a real error in the PDF's functional description: it says the sensor 'sets its output low' on motion — the opposite is true (the output goes HIGH, 3.3 V, on motion; the PDF's own pin table says so).
- Kept the (correct) initialization-time and 3-second-block warnings, which most beginners miss.
- Explained the H/L jumper in terms of when the delay timer restarts.
