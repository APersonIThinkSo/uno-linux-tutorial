# Lesson 5: Digital inputs: two push buttons

[← Lesson 4: RGB LED with PWM color fades](04-rgb-led.md) · [Lesson 6: Active buzzer →](06-active-buzzer.md) · [All lessons](../README.md)

> Use INPUT_PULLUP so buttons read clean HIGH/LOW levels, and turn an LED on with one button, off with the other.

**References & links:** [Digital pins / INPUT_PULLUP tutorial](https://docs.arduino.cc/tutorials/generic/digital-pins/) · [pinMode() reference](https://docs.arduino.cc/language-reference/en/functions/digital-io/pinMode/)


## Overview

This lesson reads two push buttons as digital inputs. Pressing one button lights the LED; pressing the other switches it off. Along the way you meet the pull-up resistor — the trick that makes a button input stable.


## Components


- (1) × Elegoo UNO R3
- (1) × 830 tie-point breadboard
- (1) × 5 mm red LED
- (1) × 220 Ω resistor
- (2) × tactile push switches
- (7) × male-male jumper wires


## The push switch

Pressing the button connects its two contacts so current can flow. The little tactile switches in the kit have four legs, which looks confusing — but there are really only two electrical contacts. Legs A–D and B–C are joined inside the package (pins opposite each other across the body). This is why the switch must straddle the breadboard's center channel: only that orientation puts the two real contacts on separate rows.

![Tactile switch pinout: A-D are one contact, B-C the other.](../images/lesson-05/switches.jpg)
*Tactile switch pinout: A-D are one contact, B-C the other.*


## Why INPUT_PULLUP

A digital input pin left unconnected is 'floating' — it reads random noise. The fix is a pull-up resistor that gently holds the pin HIGH until something pulls it LOW. The UNO has pull-ups built in; `pinMode(pin, INPUT_PULLUP)` enables one. Then wire the button between the pin and GND: idle = HIGH, pressed = LOW. The logic is 'upside-down' compared to the LED, and the sketch below handles that by testing for LOW.


## Circuit


| UNO pin | Connect to | Via |
| --- | --- | --- |
| D13 | LED anode | 220 Ω resistor in series (LED cathode → GND rail) |
| D9 | Button A (one contact) | directly; button's other contact → GND rail |
| D8 | Button B (one contact) | directly; button's other contact → GND rail |
| 5V / GND rails | breadboard power rails | straddle the center channel correctly |

![Schematic — two buttons to D9/D8, LED to D13 via 220 Ω.](../images/lesson-05/schematic.jpg)
*Schematic — two buttons to D9/D8, LED to D13 via 220 Ω.*

![Breadboard wiring — both switches sit across the center channel.](../images/lesson-05/wiring-diagram.jpg)
*Breadboard wiring — both switches sit across the center channel.*


## Sketch

```cpp
// Elegoo Lesson 5 - Digital Inputs
int ledPin     = 5;   // the LED (via a 220 ohm resistor)
int buttonApin = 9;   // 'on' button (nearer the top of the breadboard)
int buttonBpin = 8;   // 'off' button

void setup() {
  pinMode(ledPin, OUTPUT);
  pinMode(buttonApin, INPUT_PULLUP);  // pin held HIGH until pressed
  pinMode(buttonBpin, INPUT_PULLUP);
}

void loop() {
  if (digitalRead(buttonApin) == LOW) {  // pressed pulls the pin LOW
    digitalWrite(ledPin, HIGH);          // LED on
  }
  if (digitalRead(buttonBpin) == LOW) {
    digitalWrite(ledPin, LOW);           // LED off
  }
}
```

*Upload and press the buttons: one lights the LED, the other extinguishes it. Remember the LED's long (anode) leg goes toward the resistor.*


## What was corrected vs the original PDF


- The PDF's lesson text never printed the pin numbers. The kit's sketch (verified against Elegoo's published code) uses LED = D5, buttons = D9 and D8 — this edition states them in both the wiring table and the sketch so they can never disagree.
- Replaced `pinMode(pin, INPUT); digitalWrite(pin, HIGH);` style pull-ups with the clearer `INPUT_PULLUP` constant (functionally identical).
- Explained the four-leg tactile switch pin pairing, which the original only implied with a picture.
