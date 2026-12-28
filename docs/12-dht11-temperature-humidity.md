# Lesson 12: DHT11 temperature & humidity sensor

[← Lesson 11: Membrane 4×4 keypad](11-membrane-keypad.md) · [Lesson 13: Analog joystick module →](13-analog-joystick.md) · [All lessons](../README.md)

> Read room temperature and humidity over a single-wire protocol with SimpleDHT.

**References & links:** [SimpleDHT library](https://github.com/winlinvip/SimpleDHT) · [DHT11 datasheet (Aosong)](https://www.digikey.com/en/datasheets/aosong-electronics/dht11.pdf)


## Overview

The DHT11 is a calibrated digital sensor for temperature and humidity — accurate enough for hobby weather stations, data loggers and climate control. It talks a proprietary single-wire protocol, so you use a library (SimpleDHT) instead of bit-banging the timing yourself.


## Components


- (1) × Elegoo UNO R3
- (1) × DHT11 module (3-pin board)
- (3) × female-male jumper wires

![The DHT11 module: VCC, DATA, GND (the bare sensor has a 4th, unused pin — NC).](../images/lesson-12/dht11.jpg)
*The DHT11 module: VCC, DATA, GND (the bare sensor has a 4th, unused pin — NC).*


## Specifications (corrected)


| Parameter | Value |
| --- | --- |
| Humidity range / resolution | 20–90 % RH, 1 % RH steps |
| Humidity accuracy | ±5 % RH |
| Temperature range / resolution | 0–50 °C, 1 °C steps |
| Temperature accuracy | ±2 °C |
| Power supply | 3.5–5.5 V DC |
| Sampling period | at least 1 s (2 s recommended) |


## Circuit


| DHT11 module pin | Connect to | Note |
| --- | --- | --- |
| VCC | 5V | power (3.5–5.5 V) |
| DATA | D2 | single-wire data |
| GND | GND | ground |

![Schematic — DATA to D2.](../images/lesson-12/schematic.jpg)
*Schematic — DATA to D2.*

![Breadboard wiring: only three connections are needed.](../images/lesson-12/wiring-diagram.jpg)
*Breadboard wiring: only three connections are needed.*


## Sketch

Install the **SimpleDHT** library (Lesson 1) first:

```cpp
// Elegoo Lesson 12 - DHT11 with SimpleDHT
#include <SimpleDHT.h>

int pinDHT11 = 2;           // DATA wire
SimpleDHT11 dht11;          // the sensor object

void setup() {
  Serial.begin(9600);
}

void loop() {
  Serial.println("=================================");
  Serial.println("Sample DHT11...");

  byte temperature = 0;
  byte humidity = 0;
  int err = SimpleDHTErrSuccess;

  if ((err = dht11.read(pinDHT11, &temperature, &humidity, NULL)) != SimpleDHTErrSuccess) {
    Serial.print("Read DHT11 failed, err=");
    Serial.println(err);
    delay(2000);
    return;
  }

  Serial.print("Sample OK: ");
  Serial.print((int)temperature);  Serial.print(" *C, ");
  Serial.print((int)humidity);     Serial.println(" %RH");

  delay(2000);   // DHT11 needs >= 1 s (2 s is safer) between reads
}
```

Open the Serial Monitor (9600): you get one temperature/humidity reading every two seconds. Occasional checksum errors (`err=`) are normal for this sensor — the sketch just retries after the next interval.


## What was corrected vs the original PDF


- The spec table in the PDF mixed up ranges and accuracies ('Range: At 25℃ ±2℃', 'Resolution: 16Bit') — those 16-bit figures belong to the DHT22. The real DHT11 gives 8-bit 1 °C / 1 %RH steps as listed above.
- Clarified the sampling period: reads must be ≥1 s apart (the PDF's 'more than 2 seconds' applies to the DHT22; the DHT11 datasheet allows 1 s).
- Added error handling and a 2-second interval to the sketch, which otherwise hammers the sensor and fails.
- Named the exact library ('SimpleDHT') with its install source.
