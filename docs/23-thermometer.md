# Lesson 23: Thermometer: thermistor + LCD

[← Lesson 22: LCD1602 character display](22-lcd1602-display.md) · [Lesson 24: Eight LEDs with a 74HC595 shift register →](24-shift-register-eight-leds.md) · [All lessons](../README.md)

> Combine Lesson 22's LCD with an NTC thermistor divider and show real temperature in °C.

**References & links:** [Thermistor math explained (Adafruit)](https://learn.adafruit.com/thermistor/using-a-thermistor) · [log() reference](https://docs.arduino.cc/language-reference/en/functions/math/log/)


## Overview

This lesson adds a temperature channel to the LCD from Lesson 22. The sensor is an NTC thermistor: its resistance drops as it gets warmer. A voltage divider converts that resistance into a voltage the ADC can read, and a three-term approximation (Steinhart–Hart style) converts the reading into degrees.


## Components


- (1) × Elegoo UNO R3
- (1) × LCD1602 module + 10 kΩ potentiometer (keep from Lesson 22)
- (1) × thermistor
- (1) × 10 kΩ resistor
- (1) × 830 tie-point breadboard
- (18) × male-male jumper wires


## The thermistor

All resistors drift slightly with temperature, but thermistors are engineered to change a lot — hundreds of ohms per degree. **NTC** (negative temperature coefficient) types are used for measurement; **PTC** types increase resistance with heat and serve as resettable fuses. The kit's NTC thermistor is 10 kΩ at 25 °C.


## Circuit

Start from Lesson 22's LCD wiring, then add the divider:


| Connection | From | To | Note |
| --- | --- | --- | --- |
| Divider top | 5V | thermistor lead 1 | thermistor to the hot side |
| Divider tap | thermistor lead 2 + 10 kΩ resistor | A0 | junction goes to analog pin |
| Divider bottom | 10 kΩ resistor other lead | GND | fixed leg to ground |

![Schematic — LCD plus thermistor divider on A0.](../images/lesson-23/schematic.jpg)
*Schematic — LCD plus thermistor divider on A0.*

![Breadboard wiring — only a few jumpers move versus Lesson 22.](../images/lesson-23/wiring-diagram.jpg)
*Breadboard wiring — only a few jumpers move versus Lesson 22.*


## Sketch

```cpp
// Elegoo Lesson 23 - Thermometer (LCD + thermistor)
#include <LiquidCrystal.h>

int tempPin = 0;   // A0, the divider tap
//        BS  E  D4 D5 D6 D7
LiquidCrystal lcd(7, 8, 9, 10, 11, 12);

void setup() {
  lcd.begin(16, 2);
}

void loop() {
  int tempReading = analogRead(tempPin);

  // resistance -> temperature (Steinhart-Hart approximation)
  double tempK = log(10000.0 * ((1024.0 / tempReading - 1)));
  tempK = 1 / (0.001129148 + (0.000234125 + (0.0000000876741 * tempK * tempK)) * tempK);
  float tempC = tempK - 273.15;            // Kelvin -> Celsius

  // overwrite a fixed-width line so old digits never linger
  lcd.setCursor(0, 0);
  lcd.print("Temp        C     ");   // 16 columns of 'template'
  lcd.setCursor(6, 0);
  lcd.print(tempC, 1);               // show temperature with 1 decimal
  delay(500);
}
```

Upload and the display shows the room temperature; warm the thermistor between your fingers and watch it climb. The `log()` math needs the thermistor between 5 V and A0 with the 10 kΩ resistor from A0 to GND — the divider orientation matters, and this sketch matches the schematic above.


## What was corrected vs the original PDF


- Fixed a display bug the kit's code inherited from an old Adafruit example: the label said 'Temp C' while the code printed tempF (Fahrenheit). Now the Celsius value is printed under the Celsius label.
- Stated the divider orientation explicitly — the formula assumes thermistor-to-5V and 10 kΩ-to-GND.
- Explained the fixed-width template trick for overwriting changing values on an LCD.
