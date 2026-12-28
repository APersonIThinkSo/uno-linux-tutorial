# Lesson 2: Blink — your first sketch

[← Lesson 1: Adding Libraries and the Serial Monitor](01-libraries-and-serial-monitor.md) · [Lesson 3: LED and resistors on a breadboard →](03-led-and-resistors.md) · [All lessons](../README.md)

> Upload the classic Blink sketch to the UNO R3's built-in L LED and learn the upload workflow.

**References & links:** [Blink example (Arduino docs)](https://docs.arduino.cc/built-in-examples/basics/Blink/) · [pinMode() reference](https://docs.arduino.cc/language-reference/en/functions/digital-io/pinMode/) · [digitalWrite() reference](https://docs.arduino.cc/language-reference/en/functions/digital-io/digitalWrite/)


## Overview

In this lesson you program the UNO R3 to blink its built-in LED, and learn the edit → verify → upload cycle that every other lesson uses. The LED is on the board itself, so no wiring is needed.


## The L LED

The UNO R3 has rows of connectors along both edges for wires and plug-in shields, and one LED you control from your sketches. It is labeled **L** on the silkscreen and is wired to pin 13 — in code, the constant `LED_BUILTIN`. Boards ship with a Blink sketch pre-installed, so the L LED probably already blinks when you plug the board in. You are going to reprogram it yourself and change the blink rate.

![The Elegoo UNO R3 — the L LED sits next to the pin-13 header, near the USB socket.](../images/lesson-02/uno-board.jpg)
*The Elegoo UNO R3 — the L LED sits next to the pin-13 header, near the USB socket.*


## Load the example sketch

Choose *File → Examples → 01.Basics → Blink*. Example sketches are read-only, so save your own copy first: *File → Save As…* and name it `MyBlink`. You can reopen it later from *File → Sketchbook*.

Connect the board by USB and confirm the board and port selectors in the toolbar (Lesson 0). Then click **Upload** (the right-arrow button). The status bar shows *Compiling sketch…* — this converts your source into machine code — then *Uploading*, during which the TX/RX LEDs on the board flicker, and finally *Done uploading* along with a line like `Sketch uses 928 bytes (2%) of program storage space`.

> If the upload fails with a port or `avrdude` error, go back to [Lesson 0](00-install-arduino-ide-on-linux.md) — it is almost always the permission/brltty issue.


## The sketch

A large part of the sketch is comments — text between `/* … */` (block comments) or after `//` (single-line comments). The Arduino ignores them; they are there for you.

```cpp
/*
  Blink
  Turns the built-in LED on for one second, then off
  for one second, repeatedly.

  This example code is in the public domain.
  https://www.arduino.cc/en/Tutorial/Blink
*/

// the setup function runs once when you press reset or power the board
void setup() {
  // initialize digital pin LED_BUILTIN as an output
  pinMode(LED_BUILTIN, OUTPUT);
}

// the loop function runs over and over again forever
void loop() {
  digitalWrite(LED_BUILTIN, HIGH); // turn the LED on (HIGH = 5 V)
  delay(1000);                     // wait for a second
  digitalWrite(LED_BUILTIN, LOW);  // turn the LED off
  delay(1000);                     // wait for a second
}
```

Every sketch must have a `setup()` function, which runs once after reset or power-up, and a `loop()` function, which runs over and over forever. Here `setup()` declares the LED pin an output, and `loop()` switches it on, waits 1000 ms, switches it off, waits another 1000 ms. `delay()` counts milliseconds, so changing both `1000` values to `250` makes the LED blink four times faster. Change the values, upload again, and watch the L LED.


## What was corrected vs the original PDF


- All IDE screenshots/steps updated to IDE 2.x (toolbar selectors instead of the Tools menu dance, new status messages).
- The storage figure is now shown as the real message you get ('2% of program storage space') instead of the old '928 bytes of the 32,256 bytes available' wording.
- Explained LED_BUILTIN (pin 13) explicitly.
