# Lesson 7: Passive buzzer — play a musical scale

[← Lesson 6: Active buzzer](06-active-buzzer.md) · [Lesson 8: Tilt ball switch →](08-tilt-ball-switch.md) · [All lessons](../README.md)

> Drive the passive buzzer with tone() and play eight notes: C5 up to C6.

**References & links:** [tone() reference](https://docs.arduino.cc/language-reference/en/functions/advanced-io/tone/) · [pitches.h note frequencies](https://github.com/arduino/arduino-examples/tree/main/examples/DigitalToneMelody)


## Overview

The passive buzzer is a tiny speaker: vibrate the air at a chosen frequency and it plays that note. This lesson plays eight notes for 0.5 s each — C5 523 Hz, D5 587 Hz, E5 659 Hz, F5 698 Hz, G5 784 Hz, A5 880 Hz, B5 988 Hz, C6 1047 Hz — the scale from alto Do to treble Do.


## Components


- (1) × Elegoo UNO R3
- (1) × passive buzzer (green PCB visible)
- (2) × female-male jumper wires


## How it works

The Arduino `tone(pin, frequency)` function generates a square wave of the requested frequency on any digital pin — exactly what a passive buzzer needs. Important: do **not** use `analogWrite()` for this. Its PWM output runs at a fixed ~490/980 Hz and changes duty cycle, not pitch, so it cannot play melodies.


## Circuit


| UNO pin | Connect to | Note |
| --- | --- | --- |
| D8 | Buzzer + (red wire / longer leg) | tone() signal |
| GND | Buzzer − (black wire) | ground |

![Schematic — buzzer to D8.](../images/lesson-07/schematic.jpg)
*Schematic — buzzer to D8.*

![Breadboard wiring.](../images/lesson-07/wiring-diagram.jpg)
*Breadboard wiring.*


## Sketch

The kit's sketch includes a `pitches.h` file from the kit's code folder. That file only contains `#define` lines with note frequencies, so this edition inlines the ones needed — the sketch below is standalone and needs no library at all (the original PDF wrongly told you to 'install the <pitches> library'):

```cpp
// Elegoo Lesson 7 - Passive Buzzer (standalone, no pitches.h needed)
#define NOTE_C5  523   // Alto Do
#define NOTE_D5  587
#define NOTE_E5  659
#define NOTE_F5  698
#define NOTE_G5  784
#define NOTE_A5  880
#define NOTE_B5  988
#define NOTE_C6  1047  // Treble Do

// notes in the melody:
int melody[] = { NOTE_C5, NOTE_D5, NOTE_E5, NOTE_F5,
                 NOTE_G5, NOTE_A5, NOTE_B5, NOTE_C6 };
int duration = 500;   // 500 ms per note

void setup() {
  // nothing needed here
}

void loop() {
  for (int thisNote = 0; thisNote < 8; thisNote++) {
    tone(8, melody[thisNote], duration);  // play the note on pin 8
    delay(1000);                          // note plays 500 ms, then 500 ms pause
  }
  delay(2000);                            // restart after two seconds
}
```

*Want a real song? Replace the melody array with your own note/duration pairs — the tone() reference page shows a full example.*


## What was corrected vs the original PDF


- Removed the incorrect instruction to 'install the <pitches> library' — pitches.h is not a library, just a header of #defines; it is now inlined so the sketch works out of the box.
- Stated the buzzer pins explicitly (D8 = +, GND = −) — the original only mentioned them in a wiring-photo caption.
- Explained why analogWrite() must not be used for pitch generation.
