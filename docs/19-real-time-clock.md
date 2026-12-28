# Lesson 19: Real time clock module (DS1307 / DS3231)

[← Lesson 18: Water level detection sensor](18-water-level-sensor.md) · [Lesson 20: Sound sensor module →](20-sound-sensor.md) · [All lessons](../README.md)

> Keep accurate date and time with a battery-backed RTC and RTClib.

**References & links:** [RTClib by Adafruit](https://github.com/adafruit/RTClib) · [DS1307 datasheet (Analog Devices)](https://www.analog.com/media/en/technical-documentation/data-sheets/ds1307.pdf)


## Overview

The DS1307 real-time clock counts seconds, minutes, hours, days, months and years — and keeps counting on its backup coin cell while the UNO is off. It connects over I2C, so only two data wires (plus power) are needed.


## Components


- (1) × Elegoo UNO R3
- (1) × DS1307 RTC module (battery included)
- (4) × female-male jumper wires

![RTC module: DS1307 chip, 32.768 kHz crystal, backup battery holder.](../images/lesson-19/rtc.jpg)
*RTC module: DS1307 chip, 32.768 kHz crystal, backup battery holder.*

> **Two board variants:** some kit batches ship an old-style and a new-style board; both expose the same pins (SDA, SCL, VCC, GND — ignore 32K and SQW). Newer batches may even carry a DS3231 chip — the sketch below works with both, thanks to RTClib.


## Circuit


| RTC pin | Connect to | Note |
| --- | --- | --- |
| VCC | 5V | power (battery takes over when off) |
| GND | GND | ground |
| SDA | A4 (SDA) | I2C data |
| SCL | A5 (SCL) | I2C clock |
| 32K, SQW | not connected | unused here |

![Schematic — I2C wiring.](../images/lesson-19/schematic.jpg)
*Schematic — I2C wiring.*

![Breadboard wiring.](../images/lesson-19/wiring-diagram.jpg)
*Breadboard wiring.*


## Sketch

Install the **RTClib** library by Adafruit (Lesson 1) — it supports the DS1307 *and* DS3231 chips:

```cpp
// Elegoo Lesson 19 - Real Time Clock (RTClib)
#include <Wire.h>
#include <RTClib.h>

RTC_DS1307 rtc;   // use RTC_DS3231 instead if your module has a DS3231

void setup() {
  Serial.begin(9600);
  rtc.begin();

  // Set the RTC to the time this sketch was compiled.
  // Upload once, then COMMENT OUT the next line and upload again
  // so the battery keeps the set time across reboots.
  rtc.adjust(DateTime(F(__DATE__), F(__TIME__)));
}

void loop() {
  DateTime now = rtc.now();

  char buf[24];
  snprintf(buf, sizeof(buf), "%02u:%02u:%02u  %04u-%02u-%02u",
           now.hour(), now.minute(), now.second(),
           now.year(), now.month(), now.day());
  Serial.println(buf);

  delay(1000);
}
```

Open the Serial Monitor (9600): the current date and time tick by every second. The `rtc.adjust(...)` line sets the clock from your computer's compile time — run it once, then comment it out and re-upload, or the clock resets to compile time at every power-up.

> **I2C sanity check:** if `rtc.begin()` reports nothing and the monitor prints garbage dates, run an I2C scanner sketch — the RTC should answer at address 0x68. A missing battery or swapped SDA/SCL wires are the usual culprits.


## What was corrected vs the original PDF


- The PDF's sketch used a DS3231-only library while the module is a DS1307 — a mismatch that confuses beginners. Replaced with Adafruit's RTClib, which handles DS1307 and DS3231 and is actively maintained.
- Explained the set-once-then-comment-out pattern for rtc.adjust() — the original set the time on every boot without noting the side effect.
- Documented the two hardware variants (old/new board, DS1307/DS3231 chip).
