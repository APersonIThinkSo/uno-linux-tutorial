# Lesson 14: IR receiver module & remote

[← Lesson 13: Analog joystick module](13-analog-joystick.md) · [Lesson 15: MAX7219 8×8 LED dot matrix →](15-max7219-dot-matrix.md) · [All lessons](../README.md)

> Decode the kit's infrared remote with the modern IRremote 4.x API.

**References & links:** [IRremote library (GitHub)](https://github.com/Arduino-IRremote/Arduino-IRremote) · [IRremote 4.x API migration guide](https://github.com/Arduino-IRremote/Arduino-IRremote/blob/master/README.md) · [How IR remotes work (Adafruit)](https://learn.adafruit.com/ir-sensor)


## Overview

An IR remote is a great way to add wireless control. Inside the remote is an IR LED that pulses invisible infrared light in coded bursts; the receiver module demodulates those bursts and hands the code to your sketch. This lesson prints every button you press; Lesson 32 uses the same receiver to drive a stepper motor.


## Components


- (1) × Elegoo UNO R3
- (1) × IR receiver module
- (1) × IR remote
- (3) × female-male jumper wires


## How the receiver works

IR receivers are tuned microchips with a photocell that only listens for IR light modulated at **38 kHz** — that carrier rejects ordinary room light and lamp flicker. They output LOW while detecting a 38 kHz burst and HIGH otherwise. Peak sensitivity is around 940 nm; remotes work best with 930–950 nm LEDs. Photocells (Lesson 26), by contrast, respond to broad visible light and cannot demodulate anything.

![Receiver sensitivity: peak at 38 kHz carrier, ~940 nm wavelength.](../images/lesson-14/datasheet.jpg)
*Receiver sensitivity: peak at 38 kHz carrier, ~940 nm wavelength.*

![The kit's remote — buttons map to NEC codes decoded by the sketch.](../images/lesson-14/remote.jpg)
*The kit's remote — buttons map to NEC codes decoded by the sketch.*


## Circuit


| Receiver pin (labeled) | Connect to | Note |
| --- | --- | --- |
| S (signal) | D11 | decoded data out |
| middle pin | 5V | VCC |
| - (outer pin) | GND | ground |

![Schematic — signal to D11.](../images/lesson-14/schematic.jpg)
*Schematic — signal to D11.*

![Breadboard wiring.](../images/lesson-14/wiring-diagram.jpg)
*Breadboard wiring.*


## Sketch

Install the **IRremote** library (version 4.x) from the Library Manager. **Note:** the old `IRrecv`/`decode_results` API used by Elegoo's original sketch no longer exists in IRremote 4 — this edition uses the new API:

```cpp
// Elegoo Lesson 14 - IR Receiver (IRremote 4.x API)
#include <IRremote.hpp>

const int RECEIVER_PIN = 11;   // IR receiver output

void setup() {
  Serial.begin(9600);
  // start the receiver; LED feedback blinks the on-board LED on traffic
  IrReceiver.begin(RECEIVER_PIN, ENABLE_LED_FEEDBACK);
  Serial.println("Point the remote and press a button...");
}

void loop() {
  if (IrReceiver.decode()) {
    // IrReceiver.decodedIRData holds everything the library worked out
    Serial.print("Protocol : ");
    Serial.println(IrReceiver.getProtocolString());
    Serial.print("Command  : 0x");
    Serial.println(IrReceiver.decodedIRData.command, HEX);
    Serial.print("Raw data : 0x");
    Serial.println(IrReceiver.decodedIRData.rawDataPtr->decodedRawData, HEX);
    Serial.println("----------------");
    IrReceiver.resume();   // be ready for the next signal
  }
}
```

Open the Serial Monitor and press remote buttons. Each press prints the protocol (NEC), the 8-bit command and the full raw frame. For the kit's remote you should see roughly this mapping (verify with the printed commands — remotes vary):


| Button | Command |
| --- | --- |
| CH- | 0x45 |
| CH | 0x46 |
| CH+ | 0x47 |
| PREV | 0x44 |
| NEXT | 0x40 |
| PLAY/PAUSE | 0x43 |
| VOL- | 0x07 |
| VOL+ | 0x15 |
| EQ | 0x09 |
| 0–9 | 0x16, 0x19, 0x0C, 0x18, 0x5E, 0x08, 0x1C, 0x5A, 0x42, 0x4A |

> **Good to know:** holding a button repeats the frame (or sends a special repeat code, protocol `NEC` with `decodedIRData.flags & IRDATA_FLAGS_IS_REPEAT` set). Also, the original tutorial told you to remove the bundled `RobotIRremote` library to avoid conflicts — IDE 2.x does not ship that library, so nothing to do.


## What was corrected vs the original PDF


- Rewrote the sketch for IRremote 4.x (`IrReceiver.begin()`, `decodedIRData.command`, `resume()`). Elegoo's original uses the pre-4.0 API and fails to compile with the current library.
- Removed the RobotIRremote removal step (not bundled in IDE 2.x).
- Explained the 38 kHz demodulation and 940 nm peak instead of pasting datasheet graphs without context.
- The original's button→hex table used the old library's byte-reversed values (e.g. 0xFF629D) which are meaningless with IRremote 4.x.
