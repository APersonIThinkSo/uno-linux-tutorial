# Lesson 25: Controlling the LEDs from the Serial Monitor

[← Lesson 24: Eight LEDs with a 74HC595 shift register](24-shift-register-eight-leds.md) · [Lesson 26: Photocell (LDR): light meter →](26-photocell.md) · [All lessons](../README.md)

> Type 0–7 or 'x' in the IDE's Serial Monitor to light and clear the shift-register LEDs.

**References & links:** [Serial.begin() reference](https://docs.arduino.cc/language-reference/en/functions/communication-library/serial/begin/) · [ASCII table](https://www.asciitable.com/)


## Overview

This lesson builds on Lesson 24 and adds two-way communication: the UNO prints a prompt, and you type commands in the Serial Monitor to light individual LEDs (0–7) or clear them all ('x'). The serial link is the 'tether' for debugging every project in this kit.


## Circuit

Same as Lesson 24 — same parts, same breadboard layout. If you have not done it yet, follow [Lesson 24](24-shift-register-eight-leds.md) first.

![The Lesson 24 wiring reused here.](../images/lesson-24/wiring-diagram.jpg)
*The Lesson 24 wiring reused here.*


## Sketch

```cpp
// Elegoo Lesson 25 - Serial Monitor control of 8 LEDs
int latchPin = 11;
int clockPin = 9;
int dataPin  = 12;

byte leds = 0;

void updateShiftRegister() {
  digitalWrite(latchPin, LOW);
  shiftOut(dataPin, clockPin, LSBFIRST, leds);
  digitalWrite(latchPin, HIGH);
}

void setup() {
  pinMode(latchPin, OUTPUT);
  pinMode(dataPin, OUTPUT);
  pinMode(clockPin, OUTPUT);
  updateShiftRegister();

  Serial.begin(9600);
  while (!Serial);   // wait for the serial port (harmless on UNO, needed on Leonardo)
  Serial.println("Enter LED Number 0 to 7 or 'x' to clear");
}

void loop() {
  if (Serial.available()) {           // anything arrived?
    char ch = Serial.read();          // read one character

    if (ch >= '0' && ch <= '7') {     // a digit 0..7
      int led = ch - '0';             // ASCII arithmetic: '0'..'7' -> 0..7
      bitSet(leds, led);
      updateShiftRegister();
      Serial.print("Turned on LED ");
      Serial.println(led);
    }
    if (ch == 'x') {
      leds = 0;
      updateShiftRegister();
      Serial.println("Cleared");
    }
  }
}
```

After uploading, open the Serial Monitor (9600, line ending *No line ending*). Type `x`, press Enter — 'Cleared'. Then type `0`, `3`, `5` and watch each LED light. Characters are compared as ASCII values (`ch >= '0'`), and `ch - '0'` converts the character digit into a number — a classic Arduino idiom.


## What was corrected vs the original PDF


- Full sketch included (the PDF only showed fragments) with IDE 2.x monitor instructions and the 'No line ending' setting called out.
- Explained the ASCII subtraction and the Serial.available() buffer pattern clearly.
- Kept the (correct) note that while(!Serial) only matters on boards like the Leonardo.
