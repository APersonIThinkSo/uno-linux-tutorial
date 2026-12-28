# Lesson 21: RC522 RFID module

[← Lesson 20: Sound sensor module](20-sound-sensor.md) · [Lesson 22: LCD1602 character display →](22-lcd1602-display.md) · [All lessons](../README.md)

> Read card UIDs over SPI with the MFRC522 library — power it from 3.3 V.

**References & links:** [MFRC522 library (miguelbalboa/rfid)](https://github.com/miguelbalboa/rfid) · [MFRC522 datasheet (NXP)](https://www.nxp.com/docs/en/data-sheet/MFRC522.pdf)


## Overview

The MFRC522 reader/writer talks to MIFARE Classic cards and key fobs at 13.56 MHz (ISO/IEC 14443A). It connects over SPI and powers from **3.3 V**. This lesson reads and prints the UID of any card you tap — the core of door-access projects.


## Components


- (1) × Elegoo UNO R3
- (1) × RC522 RFID module
- (1) × MIFARE card + key fob
- (7) × female-male jumper wires

![The RC522 module with card and key fob.](../images/lesson-21/rc522.jpg)
*The RC522 module with card and key fob.*

> **VCC is 3.3 V, not 5 V!** The chip is not 5-V tolerant on its supply. The UNO's SPI data lines work with it as-is in practice, but never wire VCC to 5 V — you can damage the module.


## Circuit


| RC522 pin | Connect to | Note |
| --- | --- | --- |
| 3.3V | 3.3V | power — never 5 V |
| RST | D9 | reset |
| GND | GND | ground |
| MISO | D12 | SPI master-in, slave-out |
| MOSI | D11 | SPI master-out, slave-in |
| SCK | D13 | SPI clock |
| SDA (SS) | D10 | SPI chip select (labelled SDA/SS/NSS) |
| IRQ | not connected | unused in this lesson |

![Schematic — SPI wiring; note 3.3 V supply.](../images/lesson-21/schematic.jpg)
*Schematic — SPI wiring; note 3.3 V supply.*

![Breadboard wiring: seven wires.](../images/lesson-21/wiring-diagram.jpg)
*Breadboard wiring: seven wires.*


## Sketch

Install the **MFRC522** library (Lesson 1):

```cpp
// Elegoo Lesson 21 - RC522 RFID reader
#include <SPI.h>
#include <MFRC522.h>

#define RST_PIN  9    // configurable, see pin table
#define SS_PIN   10   // SPI chip select

MFRC522 rfid(SS_PIN, RST_PIN);   // create the reader object

void setup() {
  Serial.begin(9600);
  SPI.begin();          // init SPI bus
  rfid.PCD_Init();      // init the RC522
  Serial.println("Tap a card or key fob on the reader...");
}

void loop() {
  // look for a new card
  if (!rfid.PICC_IsNewCardPresent()) return;
  // read the serial (UID)
  if (!rfid.PICC_ReadCardSerial()) return;

  Serial.print("Card UID:");
  for (byte i = 0; i < rfid.uid.size; i++) {
    Serial.print(rfid.uid.uidByte[i] < 0x10 ? " 0" : " ");
    Serial.print(rfid.uid.uidByte[i], HEX);
  }
  Serial.println();

  rfid.PICC_HaltA();      // stop reading this card
  rfid.PCD_StopCrypto1(); // tidy up
}
```

Open the Serial Monitor (9600) and tap the card, then the key fob: each prints its 4-byte UID. Save the UIDs you care about and compare them in `loop()` to build a simple access-control system.


## What was corrected vs the original PDF


- The PDF referenced an '<rfid> library' and shipped a card-UID-changing example — swapped for the standard MFRC522 library and a read-the-UID sketch (safer, clearer, and compiles against the current library).
- Promoted the 3.3 V supply requirement to a visible warning — the PDF never stressed it.
- Added the IRQ-not-connected note and the SPI pin naming (SDA = chip select, not I2C data).
