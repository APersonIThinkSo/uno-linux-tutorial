# Lesson 6: Active buzzer

[← Lesson 5: Digital inputs: two push buttons](05-digital-inputs-push-buttons.md) · [Lesson 7: Passive buzzer — play a musical scale →](07-passive-buzzer.md) · [All lessons](../README.md)

> Make sound with an active buzzer — it has the oscillator built in, so one digitalWrite is enough.

**References & links:** [tone() reference (for the passive buzzer)](https://docs.arduino.cc/language-reference/en/functions/advanced-io/tone/)


## Overview

In this lesson you generate sound with the **active** buzzer. 'Active' means the oscillating circuit is built into the buzzer: feed it DC and it buzzes at its own fixed tone. That is why the sketch only toggles a pin.


## Components


- (1) × Elegoo UNO R3
- (1) × active buzzer
- (2) × female-male jumper wires


## Active vs passive buzzers

Both buzzers look similar, and the kit ships one of each. Turn them pins-up: the one showing a tiny green circuit board inside is the **passive** buzzer; the one sealed with black tape on the back is the **active** buzzer. An active buzzer has a built-in oscillator and sounds as soon as it is powered. A passive buzzer is just a small speaker — it stays silent on DC and only makes tones when driven with a square wave of 2–5 kHz (Lesson 7). Active buzzers cost slightly more because of the built-in oscillator.

![The kit's buzzers — active (black tape) vs passive (green PCB visible).](../images/lesson-06/buzzers.jpg)
*The kit's buzzers — active (black tape) vs passive (green PCB visible).*


## Circuit


| UNO pin | Connect to | Note |
| --- | --- | --- |
| D12 | Buzzer + (longer leg / '+' mark) | signal |
| GND | Buzzer − | ground |

![Schematic — buzzer signal to D12.](../images/lesson-06/schematic.jpg)
*Schematic — buzzer signal to D12.*

![Breadboard wiring with two female-male wires.](../images/lesson-06/wiring-diagram.jpg)
*Breadboard wiring with two female-male wires.*


## Sketch

```cpp
// Elegoo Lesson 6 - Active Buzzer
int buzzer = 12;  // the active buzzer's signal pin

void setup() {
  pinMode(buzzer, OUTPUT);
}

void loop() {
  unsigned char i;
  while (1) {
    // a higher-pitched beep: 1 ms on / 1 ms off, 80 cycles
    for (i = 0; i < 80; i++) {
      digitalWrite(buzzer, HIGH);
      delay(1);
      digitalWrite(buzzer, LOW);
      delay(1);
    }
    // a lower-pitched beep: 2 ms on / 2 ms off, 100 cycles
    for (i = 0; i < 100; i++) {
      digitalWrite(buzzer, HIGH);
      delay(2);
      digitalWrite(buzzer, LOW);
      delay(2);
    }
  }
}
```

*An active buzzer just needs power to sound — the `HIGH`/`LOW` pulsing here creates two different audible pitches by changing the on/off rhythm. On a true active buzzer the change is subtle; that is normal.*


## What was corrected vs the original PDF


- The original printed no sketch and no pin. The kit's sketch uses **pin 12**, confirmed against the schematic — now stated in the wiring table.
- Fixed the PDF's wiring note ('the red positive wire…') to match: the buzzer has a + and a − lead, wired to D12 and GND.
- Explained the two-tone trick instead of implying the buzzer itself changes pitch.
