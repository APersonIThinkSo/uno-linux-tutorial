# Lesson 4: RGB LED with PWM color fades

[← Lesson 3: LED and resistors on a breadboard](03-led-and-resistors.md) · [Lesson 5: Digital inputs: two push buttons →](05-digital-inputs-push-buttons.md) · [All lessons](../README.md)

> Mix any color with one RGB LED driven by three PWM pins, cycling red → green → blue → red.

**References & links:** [analogWrite() / PWM reference](https://docs.arduino.cc/language-reference/en/functions/analog-io/analogWrite/) · [PWM tutorial (Arduino)](https://docs.arduino.cc/learn/microcontrollers/analog-output/)


## Overview

RGB LEDs are like three LEDs (red, green, blue) sharing one package. By varying the brightness of each channel you can mix virtually any color. In this lesson the LED starts red, fades to green, then to blue, then back to red, cycling through most of the color space.


## Components


- (1) × Elegoo UNO R3
- (1) × RGB LED (common cathode)
- (3) × 220 Ω resistors
- (1) × 830 tie-point breadboard
- (4) × male-male jumper wires


## The component

Inside the usual 5 mm package sit three LEDs with separate anodes and one **common cathode** — the single lead connected to all three negative sides. It is the second pin from the flat side of the LED body and also the longest lead; it goes to ground. Each of the three anodes needs its own 220 Ω resistor. (Common-anode variants exist: their long lead goes to 5 V and the channels are switched LOW to light — the wiring table here matches the common-cathode LED in the kit.)

![The kit's common-cathode RGB LED: one leg per color plus the long common cathode.](../images/lesson-04/rgb-led.jpg)
*The kit's common-cathode RGB LED: one leg per color plus the long common cathode.*

![Internally: three LEDs (R, G, B) sharing one cathode.](../images/lesson-04/rgb-leads.jpg)
*Internally: three LEDs (R, G, B) sharing one cathode.*


## Theory: PWM

The UNO's digital pins are 0 V or 5 V, so how do you make a color 'half bright'? With **pulse width modulation (PWM)**: the pin switches on and off so fast that the LED (and your eye) averages it out. `analogWrite(pin, value)` takes a value from 0 to 255; 0 is always off, 255 always on, and 64 produces pulses that are on for roughly 25% of each cycle (~490 Hz on pins 3, 9, 10, 11; ~980 Hz on pins 5 and 6). You cannot see the flicker — only the brightness changes. Pins that support PWM are marked with a ~ on the board.

![PWM duty cycles: 5%, 50%, 30% — same frequency, different average power.](../images/lesson-04/pwm.jpg)
*PWM duty cycles: 5%, 50%, 30% — same frequency, different average power.*


## Circuit


| UNO pin | Connect to | Via |
| --- | --- | --- |
| D6 (~PWM) | RED anode | 220 Ω resistor |
| D5 (~PWM) | GREEN anode | 220 Ω resistor |
| D3 (~PWM) | BLUE anode | 220 Ω resistor |
| GND | Common cathode (longest lead) | directly |

![Schematic — three PWM pins, three resistors, common cathode to GND.](../images/lesson-04/schematic.jpg)
*Schematic — three PWM pins, three resistors, common cathode to GND.*

![Breadboard wiring.](../images/lesson-04/wiring-diagram.jpg)
*Breadboard wiring.*


## Sketch

```cpp
// Elegoo Lesson 4 - RGB LED fade (common cathode)
// Pins: keep the ~PWM pins as in the schematic
#define BLUE  3
#define GREEN 5
#define RED   6

const int delayTime = 10;  // ms between fade steps

void setup() {
  pinMode(RED,   OUTPUT);
  pinMode(GREEN, OUTPUT);
  pinMode(BLUE,  OUTPUT);
  digitalWrite(RED, HIGH);   // start fully red
  digitalWrite(GREEN, LOW);
  digitalWrite(BLUE, LOW);
}

void loop() {
  int redValue, greenValue, blueValue;

  // fade red out while bringing green up
  redValue = 255; greenValue = 0; blueValue = 0;
  for (int i = 0; i < 256; i += 5) {
    analogWrite(RED,   redValue - i);
    analogWrite(GREEN, greenValue + i);
    delay(delayTime);
  }

  // fade green out while bringing blue up
  redValue = 0; greenValue = 255; blueValue = 0;
  for (int i = 0; i < 256; i += 5) {
    analogWrite(GREEN, greenValue - i);
    analogWrite(BLUE,  blueValue + i);
    delay(delayTime);
  }

  // fade blue out while bringing red back up
  redValue = 0; greenValue = 0; blueValue = 255;
  for (int i = 0; i < 256; i += 5) {
    analogWrite(BLUE, blueValue - i);
    analogWrite(RED,  redValue + i);
    delay(delayTime);
  }
}
```

*`analogWrite` values run 0–255 (0 = off, 255 = full). Try mixing your own colors — set all three to the same value for white, red + green for yellow, and switch all three off for 'black'.*


## What was corrected vs the original PDF


- The PDF only printed fragments of this sketch (its setup and three lines of variables, with the fade loops missing). The full, working sketch is given here, keeping Elegoo's pin names and structure.
- Moved the `delayTime` macro out of `loop()` to the top (it was defined inside the loop in the kit file — legal but confusing).
- Corrected 'every 1/500 of a second' to the real PWM frequencies: pins 3/9/10/11 ≈ 490 Hz, pins 5/6 ≈ 980 Hz.
- Fixed the cross-reference 'as we did with in Lesson 2' → it means Lesson 3 (the resistor lesson).
- Clarified which lead is the common cathode and added a note for common-anode variants.
