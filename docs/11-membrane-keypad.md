# Lesson 11: Membrane 4×4 keypad

[← Lesson 10: Ultrasonic distance sensor (HC-SR04)](10-ultrasonic-sensor.md) · [Lesson 12: DHT11 temperature & humidity sensor →](12-dht11-temperature-humidity.md) · [All lessons](../README.md)

> Read 16 keys with 8 pins using the Keypad library and the matrix encoding scheme.

**References & links:** [Keypad library (Arduino Library Manager)](https://docs.arduino.cc/libraries/keypad/) · [Matrix keypad tutorial (Adafruit)](https://learn.adafruit.com/matrix-keypad)


## Overview

Keypads appear everywhere — phones, microwaves, door locks. The 4×4 membrane keypad in the kit has 16 keys (0–9, A–D, *, #) but only 8 output pins. That is the matrix trick: the keys sit at the crossings of 4 row and 4 column wires, so 16 keys need just 8 lines instead of 17. The library scans rows and columns to work out which key was pressed.


## Components


- (1) × Elegoo UNO R3
- (1) × membrane switch module (4×4 keypad)
- (8) × male-male jumper wires

![The 4×4 membrane keypad and its 8-pin ribbon.](../images/lesson-11/keypad.jpg)
*The 4×4 membrane keypad and its 8-pin ribbon.*


## Circuit

Connect keypad pin 1 to D9, pin 2 to D8, and so on down to pin 8 → D2:


| Keypad pin | UNO pin | Role |
| --- | --- | --- |
| 1 | D9 | row 1 |
| 2 | D8 | row 2 |
| 3 | D7 | row 3 |
| 4 | D6 | row 4 |
| 5 | D5 | column 1 |
| 6 | D4 | column 2 |
| 7 | D3 | column 3 |
| 8 | D2 | column 4 |

![The kit's own keypad-pin → Arduino-pin table.](../images/lesson-11/table.jpg)
*The kit's own keypad-pin → Arduino-pin table.*

![Schematic — keypad rows/columns to D9-D2.](../images/lesson-11/schematic.jpg)
*Schematic — keypad rows/columns to D9-D2.*

![Breadboard wiring with the ribbon cable.](../images/lesson-11/wiring-diagram.jpg)
*Breadboard wiring with the ribbon cable.*


## Sketch

Install the **Keypad** library (Lesson 1) first:

```cpp
// Elegoo Lesson 11 - Membrane Keypad
#include <Keypad.h>

const byte ROWS = 4;  // four rows
const byte COLS = 4;  // four columns

// the key layout, matching the printed keypad
char keys[ROWS][COLS] = {
  {'1','2','3','A'},
  {'4','5','6','B'},
  {'7','8','9','C'},
  {'*','0','#','D'}
};

byte rowPins[ROWS] = {9, 8, 7, 6};  // keypad pins 1-4 -> D9-D6
byte colPins[COLS] = {5, 4, 3, 2};  // keypad pins 5-8 -> D5-D2

Keypad customKeypad = Keypad(makeKeymap(keys), rowPins, colPins, ROWS, COLS);

void setup() {
  Serial.begin(9600);
}

void loop() {
  char key = customKeypad.getKey();
  if (key) {                       // 0 = no key pressed
    Serial.println(key);           // show the pressed key
  }
}
```

Upload, open the Serial Monitor (9600), and every key you press appears in the output. The `Keypad` library also supports `getKeys()` for multi-key detection and event handlers — see its documentation for more.


## What was corrected vs the original PDF


- No technical errors in the original wiring/code, but the sketch itself was never printed — it is now included in full.
- Clarified which keypad pins are rows and which are columns, matching both the kit's table and the Keypad library example.
- Added the Library Manager name (Keypad) and a multi-key pointer.
