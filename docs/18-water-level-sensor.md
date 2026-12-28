# Lesson 18: Water level detection sensor

[← Lesson 17: HC-SR501 PIR motion sensor](17-pir-motion-sensor.md) · [Lesson 19: Real time clock module (DS1307 / DS3231) →](19-real-time-clock.md) · [All lessons](../README.md)

> Turn water depth into an analog voltage and build a simple level alarm.

**References & links:** [Analog input basics](https://docs.arduino.cc/learn/starting-guide/analog-input/) · [map() reference](https://docs.arduino.cc/language-reference/en/functions/math/map/)


## Overview

The water-level sensor is a bare PCB with interleaved conductive traces. Water between the traces conducts, lowering the resistance; the module's transistor amplifier turns that into a clean analog voltage your UNO reads with the ADC.


## Components


- (1) × Elegoo UNO R3
- (1) × water level detection sensor module
- (3) × female-male jumper wires

![The sensor: interlaced sense and ground traces.](../images/lesson-18/water.jpg)
*The sensor: interlaced sense and ground traces.*


## How it works

Exposed parallel traces alternate between grounded and sense lines. A 1 MΩ pull-up holds the sense line high; water shorting portions of it to the grounded traces lowers the voltage the ADC sees. More water = more contact = lower resistance = higher reading. It is not a precision instrument — treat it as a wet/dry indicator with a coarse depth trend — but it is perfect for alarms.


| Spec | Value |
| --- | --- |
| Working voltage | 5 V (module supports 1.8–5 V) |
| Working current | < 20 mA |
| Interface | analog (S pin) |
| Detection area | 40 × 16 mm |
| Output voltage | 0–4.2 V depending on level |


## Circuit


| Sensor pin | Connect to | Note |
| --- | --- | --- |
| + (VCC) | 5V | power |
| S (signal) | A0 | analog out |
| - (GND) | GND | ground |

![Schematic — S to A0.](../images/lesson-18/schematic.jpg)
*Schematic — S to A0.*

![Breadboard wiring.](../images/lesson-18/wiring-diagram.jpg)
*Breadboard wiring.*


## Sketch

```cpp
// Elegoo Lesson 18 - Water level detection
const int SENSOR_PIN = A0;
const int WET_THRESHOLD = 500;   // tune after watching your readings

void setup() {
  Serial.begin(9600);
}

void loop() {
  int value = analogRead(SENSOR_PIN);     // 0 (dry) - 1023 (fully submerged)

  Serial.print("Level: ");
  Serial.print(value);
  if (value > WET_THRESHOLD) {
    Serial.println("  -> WET (alarm!)");
  } else {
    Serial.println();
  }

  delay(500);
}
```

Open the Serial Monitor (9600), dip the traces gradually into a glass of water and note the values at each depth; adjust `WET_THRESHOLD` to suit. Tip the sensor in fully and the reading climbs toward the maximum.

> **Longevity tip:** these traces corrode over time, especially with DC constantly applied. Power the sensor from a digital pin and switch it HIGH only during a measurement, or run the sketch at a slow sample rate, to greatly extend its life.


## What was corrected vs the original PDF


- The original printed no sketch; this one keeps the kit's A0 wiring and adds a wet/dry threshold demo (the kit's delta-change printout hid how the values map to depth).
- Added the corrosion-mitigation tip and corrected the spec table's garbled '<20ma' line.
- Clarified the sensing physics (1 MΩ pull-up, more water = higher reading).
