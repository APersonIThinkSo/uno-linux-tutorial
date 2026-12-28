# Lesson 20: Sound sensor module

[← Lesson 19: Real time clock module (DS1307 / DS3231)](19-real-time-clock.md) · [Lesson 21: RC522 RFID module →](21-rc522-rfid.md) · [All lessons](../README.md)

> Watch sound levels on the Serial Plotter via the analog output, and trigger an LED via the digital output.

**References & links:** [Serial Plotter (IDE 2.x)](https://docs.arduino.cc/software/ide-v2/tutorials/ide-v2-serial-plotter/) · [analogRead() reference](https://docs.arduino.cc/language-reference/en/functions/analog-io/analogRead/)


## Overview

The sound sensor module pairs a microphone with an amplifier and gives two outputs: **AO** (analog — the real-time microphone voltage, great for the Serial Plotter) and **DO** (digital — HIGH/LOW when the sound crosses a threshold set by the on-board potentiometer).


## Components


- (1) × Elegoo UNO R3
- (1) × sound sensor module
- (4) × female-male jumper wires

![The sound sensor: mic, amplifier, pot for threshold; pins DO, VCC, GND, AO.](../images/lesson-20/sound.jpg)
*The sound sensor: mic, amplifier, pot for threshold; pins DO, VCC, GND, AO.*


## Circuit


| Sensor pin | Connect to | Note |
| --- | --- | --- |
| VCC | 5V | 3.5–5 V |
| GND | GND | ground |
| AO | A0 | analog microphone level |
| DO | D3 | threshold-comparator output |

![Schematic — AO to A0, DO to D3.](../images/lesson-20/schematic.jpg)
*Schematic — AO to A0, DO to D3.*

![Breadboard wiring: four wires.](../images/lesson-20/wiring-diagram.jpg)
*Breadboard wiring: four wires.*


## Sketch 1 — analog level

```cpp
// Elegoo Lesson 20 - Sound sensor, analog output on A0
const int sensorAnalogPin = A0;
const int ledPin = 13;

void setup() {
  Serial.begin(9600);              // Serial Monitor/Plotter must match this speed
}

void loop() {
  int analogValue = analogRead(sensorAnalogPin);
  Serial.println(analogValue);     // one number per line = perfect for the plotter
  delay(50);                       // don't flood the serial link
}
```

Upload, then open **Tools → Serial Plotter** (9600 baud) and speak near the microphone — you will see the waveform of your voice. The potentiometer on the module adjusts the comparator threshold for DO, not AO.


## Sketch 2 — digital threshold

```cpp
// Elegoo Lesson 20 - Sound sensor, digital output on D3
const int sensorDigitalPin = 3;
const int ledPin = 13;

void setup() {
  pinMode(ledPin, OUTPUT);
  pinMode(sensorDigitalPin, INPUT);
}

void loop() {
  if (digitalRead(sensorDigitalPin) == HIGH) {
    digitalWrite(ledPin, HIGH);    // sound above threshold -> LED on
  } else {
    digitalWrite(ledPin, LOW);
  }
}
```

Adjust the blue trimmer pot until the module's second LED sits right at the off/on edge when you clap — expect to turn it a good number of revolutions before it reacts. Then a clap blinks the L LED.


## What was corrected vs the original PDF


- The PDF's code snippet used undeclared variables (`analogValue`, `digitalValue`, `sensorDigitalPin`) — declared here, so it compiles.
- Corrected the DO pin: the PDF's schematic/wire color hinted D2, but the kit's code and text both say pin 3 (D3).
- Split the lesson into the two separate sketches the kit actually ships (analog plotter + digital trigger) instead of interleaving them.
- Referenced IDE 2.x's Serial Plotter with the matching-baud requirement.
