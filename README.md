# ELEGOO The Most Complete Starter Kit for UNO — Linux Edition

A modernized, corrected, **Linux-only** edition of Elegoo's classic UNO R3 tutorial
(original PDF: *The Most Complete Starter Kit Tutorial for UNO*, V1.0.19.01.23).
It targets **Arduino IDE 2.x** on Linux, keeps the kit's lesson order and wiring,
fixes every error found in the original, and adds a clickable link table and
per-lesson reference links.

This repository is also a **ready-to-publish GitHub Pages website** — a prebuilt
static site plus a GitHub Actions workflow that publishes it automatically on
every push (see [Publish on GitHub Pages](#publish-on-github-pages) below).

![The kit contents](images/kit-photo.jpg)

## What changed vs the original PDF

- **Linux-first setup (Lesson 0 rewritten):** Arduino IDE 2.3.x AppImage install
  (`chmod +x`, `libfuse2`), the `dialout` group fix, `/dev/ttyACM0` vs `/dev/ttyUSB0`,
  and the Ubuntu 22.04+ `brltty` conflict that makes clone boards invisible.
- **Modern APIs:** sketches rewritten for IRremote 4.x (Lessons 14 & 32),
  `attachInterrupt(digitalPinToInterrupt(...))` (Lesson 33), and RTClib (Lesson 19).
  Kit-only libraries (SR04, pitches.h) replaced with standard, dependency-free code.
- **Real specs:** SG90 weighs ~9 g (not 134 g), DHT11 gives 8-bit 1 °C/1 %RH readings
  (the PDF quoted DHT22 numbers), HC-SR04 formula clarified, 28BYJ-48 is 2048 steps/rev
  (the kit's 1500 was wrong), PIR output goes **HIGH** on motion (the PDF said LOW).
- **Corrected code everywhere:** every lesson ships a full, compilable sketch — the
  original printed fragments or none for most lessons. Bugs fixed include the
  thermometer printing °F under a °C label, undeclared variables in the sound-sensor
  sketch, missing bounds check in the photocell sketch, and `delay()` inside an ISR.
- **Tables + original diagrams:** each lesson has a pin-to-pin wiring table *and*
  the schematic/wiring photos extracted from the original PDF (in `images/`).
- **Links on the titles:** the contents table below links every lesson, and every
  lesson title is followed by reference links (datasheets, libraries, docs).

## Contents

| Lesson | Topic | Tutorial | Quick references |
| --- | --- | --- | --- |
| **Lesson 0: Installing the Arduino IDE on Linux** | Install Arduino IDE 2.x on Linux, pick the right serial port, and fix the two classic Linux permission problems. | [Open →](docs/00-install-arduino-ide-on-linux.md) | [Arduino IDE download (arduino.cc)](https://www.arduino.cc/en/software) · [Official IDE 2 Linux install guide](https://docs.arduino.cc/software/ide-v2/tutorials/getting-started/ide-v2-downloading-and-installing) |
| **Lesson 1: Adding Libraries and the Serial Monitor** | Install libraries three ways in IDE 2.x and use the Serial Monitor and Serial Plotter on Linux. | [Open →](docs/01-libraries-and-serial-monitor.md) | [Official: installing additional Arduino libraries](https://docs.arduino.cc/software/ide-v2/tutorials/getting-started/ide-v2-ide-with-libraries) · [Arduino Language Reference](https://docs.arduino.cc/language-reference/) |
| **Lesson 2: Blink — your first sketch** | Upload the classic Blink sketch to the UNO R3's built-in L LED and learn the upload workflow. | [Open →](docs/02-blink.md) | [Blink example (Arduino docs)](https://docs.arduino.cc/built-in-examples/basics/Blink/) · [pinMode() reference](https://docs.arduino.cc/language-reference/en/functions/digital-io/pinMode/) |
| **Lesson 3: LED and resistors on a breadboard** | Build a no-code circuit: limit an LED's current with 220 Ω, 1 kΩ and 10 kΩ resistors and see the difference. | [Open →](docs/03-led-and-resistors.md) | [Breadboard guide (SparkFun)](https://learn.sparkfun.com/tutorials/how-to-use-a-breadboard) · [LED resistor calculator](https://ohmslawcalculator.com/led-resistor-calculator) |
| **Lesson 4: RGB LED with PWM color fades** | Mix any color with one RGB LED driven by three PWM pins, cycling red → green → blue → red. | [Open →](docs/04-rgb-led.md) | [analogWrite() / PWM reference](https://docs.arduino.cc/language-reference/en/functions/analog-io/analogWrite/) · [PWM tutorial (Arduino)](https://docs.arduino.cc/learn/microcontrollers/analog-output/) |
| **Lesson 5: Digital inputs: two push buttons** | Use INPUT_PULLUP so buttons read clean HIGH/LOW levels, and turn an LED on with one button, off with the other. | [Open →](docs/05-digital-inputs-push-buttons.md) | [Digital pins / INPUT_PULLUP tutorial](https://docs.arduino.cc/tutorials/generic/digital-pins/) · [pinMode() reference](https://docs.arduino.cc/language-reference/en/functions/digital-io/pinMode/) |
| **Lesson 6: Active buzzer** | Make sound with an active buzzer — it has the oscillator built in, so one digitalWrite is enough. | [Open →](docs/06-active-buzzer.md) | [tone() reference (for the passive buzzer)](https://docs.arduino.cc/language-reference/en/functions/advanced-io/tone/) |
| **Lesson 7: Passive buzzer — play a musical scale** | Drive the passive buzzer with tone() and play eight notes: C5 up to C6. | [Open →](docs/07-passive-buzzer.md) | [tone() reference](https://docs.arduino.cc/language-reference/en/functions/advanced-io/tone/) · [pitches.h note frequencies](https://github.com/arduino/arduino-examples/tree/main/examples/DigitalToneMelody) |
| **Lesson 8: Tilt ball switch** | Detect inclination with a rolling-ball tilt switch and light the L LED when tilted. | [Open →](docs/08-tilt-ball-switch.md) | [Tilt switch guide (Adafruit)](https://learn.adafruit.com/all-about-tumbler-tilt-switches) · [INPUT_PULLUP explained](https://docs.arduino.cc/tutorials/generic/digital-pins/) |
| **Lesson 9: Servo (SG90)** | Sweep a hobby servo from 0° to 180° using the built-in Servo library. | [Open →](docs/09-servo.md) | [Servo library reference](https://docs.arduino.cc/libraries/servo/) · [SG90 micro servo datasheet (TowerPro)](https://www.datasheet4u.com/datasheet/SG90-TowerPro.pdf.html) |
| **Lesson 10: Ultrasonic distance sensor (HC-SR04)** | Measure distance 2–400 cm with sound echoes — no library needed. | [Open →](docs/10-ultrasonic-sensor.md) | [HC-SR04 datasheet (Arduino docs)](https://docs.arduino.cc/hardware/hc-sr04/) · [pulseIn() reference](https://docs.arduino.cc/language-reference/en/functions/advanced-io/pulseIn/) |
| **Lesson 11: Membrane 4×4 keypad** | Read 16 keys with 8 pins using the Keypad library and the matrix encoding scheme. | [Open →](docs/11-membrane-keypad.md) | [Keypad library (Arduino Library Manager)](https://docs.arduino.cc/libraries/keypad/) · [Matrix keypad tutorial (Adafruit)](https://learn.adafruit.com/matrix-keypad) |
| **Lesson 12: DHT11 temperature & humidity sensor** | Read room temperature and humidity over a single-wire protocol with SimpleDHT. | [Open →](docs/12-dht11-temperature-humidity.md) | [SimpleDHT library](https://github.com/winlinvip/SimpleDHT) · [DHT11 datasheet (Aosong)](https://www.digikey.com/en/datasheets/aosong-electronics/dht11.pdf) |
| **Lesson 13: Analog joystick module** | Read X/Y potentiometer axes on A0/A1 and the press-switch on D2. | [Open →](docs/13-analog-joystick.md) | [analogRead() reference](https://docs.arduino.cc/language-reference/en/functions/analog-io/analogRead/) · [INPUT_PULLUP tutorial](https://docs.arduino.cc/tutorials/generic/digital-pins/) |
| **Lesson 14: IR receiver module & remote** | Decode the kit's infrared remote with the modern IRremote 4.x API. | [Open →](docs/14-ir-receiver.md) | [IRremote library (GitHub)](https://github.com/Arduino-IRremote/Arduino-IRremote) · [IRremote 4.x API migration guide](https://github.com/Arduino-IRremote/Arduino-IRremote/blob/master/README.md) |
| **Lesson 15: MAX7219 8×8 LED dot matrix** | Drive 64 LEDs with three pins using LedControl and draw animated faces. | [Open →](docs/15-max7219-dot-matrix.md) | [LedControl library](https://docs.arduino.cc/libraries/ledcontrol/) · [MAX7219 datasheet (Analog Devices)](https://www.analog.com/media/en/technical-documentation/data-sheets/max7219-max7221.pdf) |
| **Lesson 16: GY-521 IMU module (MPU-6050)** | Read raw accelerometer, gyroscope and temperature data over I2C — no library required. | [Open →](docs/16-gy521-imu.md) | [MPU-6000/6050 register map (InvenSense)](https://invensense.tdk.com/wp-content/uploads/2015/02/MPU-6000-Register-Map1.pdf) · [Wire library reference](https://docs.arduino.cc/language-reference/en/functions/communication-library/wire/) |
| **Lesson 17: HC-SR501 PIR motion sensor** | Detect people with a passive-infrared motion sensor and understand its delay and trigger modes. | [Open →](docs/17-pir-motion-sensor.md) | [HC-SR501 overview (Adafruit)](https://learn.adafruit.com/pir-passive-infrared-proximity-motion-sensor) · [PIR sensor theory (Adafruit)](https://learn.adafruit.com/pir-passive-infrared-proximity-motion-sensor/how-pirs-work) |
| **Lesson 18: Water level detection sensor** | Turn water depth into an analog voltage and build a simple level alarm. | [Open →](docs/18-water-level-sensor.md) | [Analog input basics](https://docs.arduino.cc/learn/starting-guide/analog-input/) · [map() reference](https://docs.arduino.cc/language-reference/en/functions/math/map/) |
| **Lesson 19: Real time clock module (DS1307 / DS3231)** | Keep accurate date and time with a battery-backed RTC and RTClib. | [Open →](docs/19-real-time-clock.md) | [RTClib by Adafruit](https://github.com/adafruit/RTClib) · [DS1307 datasheet (Analog Devices)](https://www.analog.com/media/en/technical-documentation/data-sheets/ds1307.pdf) |
| **Lesson 20: Sound sensor module** | Watch sound levels on the Serial Plotter via the analog output, and trigger an LED via the digital output. | [Open →](docs/20-sound-sensor.md) | [Serial Plotter (IDE 2.x)](https://docs.arduino.cc/software/ide-v2/tutorials/ide-v2-serial-plotter/) · [analogRead() reference](https://docs.arduino.cc/language-reference/en/functions/analog-io/analogRead/) |
| **Lesson 21: RC522 RFID module** | Read card UIDs over SPI with the MFRC522 library — power it from 3.3 V. | [Open →](docs/21-rc522-rfid.md) | [MFRC522 library (miguelbalboa/rfid)](https://github.com/miguelbalboa/rfid) · [MFRC522 datasheet (NXP)](https://www.nxp.com/docs/en/data-sheet/MFRC522.pdf) |
| **Lesson 22: LCD1602 character display** | Wire a 16×2 character LCD with a contrast pot and print with the built-in LiquidCrystal library. | [Open →](docs/22-lcd1602-display.md) | [LiquidCrystal library reference](https://docs.arduino.cc/learn/electronics/lcd-displays/) · [HD44780 LCD guide](https://learn.adafruit.com/character-lcds) |
| **Lesson 23: Thermometer: thermistor + LCD** | Combine Lesson 22's LCD with an NTC thermistor divider and show real temperature in °C. | [Open →](docs/23-thermometer.md) | [Thermistor math explained (Adafruit)](https://learn.adafruit.com/thermistor/using-a-thermistor) · [log() reference](https://docs.arduino.cc/language-reference/en/functions/math/log/) |
| **Lesson 24: Eight LEDs with a 74HC595 shift register** | Control eight LEDs with three pins by shifting bits into a 74HC595. | [Open →](docs/24-shift-register-eight-leds.md) | [74HC595 datasheet (Nexperia)](https://assets.nexperia.com/documents/data-sheet/74HC595.pdf) · [shiftOut() reference](https://docs.arduino.cc/language-reference/en/functions/advanced-io/shiftOut/) |
| **Lesson 25: Controlling the LEDs from the Serial Monitor** | Type 0–7 or 'x' in the IDE's Serial Monitor to light and clear the shift-register LEDs. | [Open →](docs/25-serial-monitor-led-control.md) | [Serial.begin() reference](https://docs.arduino.cc/language-reference/en/functions/communication-library/serial/begin/) · [ASCII table](https://www.asciitable.com/) |
| **Lesson 26: Photocell (LDR): light meter** | Use a photoresistor divider on A0 to light more or fewer LEDs as the room brightens. | [Open →](docs/26-photocell.md) | [Photocell guide (Adafruit)](https://learn.adafruit.com/photocells) · [Voltage divider basics](https://learn.sparkfun.com/tutorials/voltage-dividers) |
| **Lesson 27: 74HC595 and a one-digit 7-segment display** | Count 9→0 on a common-cathode seven-segment display driven through the shift register. | [Open →](docs/27-shift-register-seven-segment.md) | [shiftOut() reference](https://docs.arduino.cc/language-reference/en/functions/advanced-io/shiftOut/) · [Seven-segment displays explained](https://learn.sparkfun.com/tutorials/how-to-drive-a-7-segment-display) |
| **Lesson 28: Four-digit 7-segment display** | Drive a 4-digit display from one 74HC595, then upgrade to per-digit multiplexing for a real 4-digit counter. | [Open →](docs/28-four-digit-seven-segment.md) | [Persistence of vision displays](https://learn.adafruit.com/all-about-leds) · [shiftOut() reference](https://docs.arduino.cc/language-reference/en/functions/advanced-io/shiftOut/) |
| **Lesson 29: DC motor with the L293D driver** | Drive a small DC motor safely: direction control and PWM speed with an L293D half-H bridge. | [Open →](docs/29-dc-motor-l293d.md) | [L293D datasheet (Texas Instruments)](https://www.ti.com/lit/ds/symlink/l293d.pdf) · [Breadboard power supply notes](https://learn.sparkfun.com/tutorials/how-to-power-a-project) |
| **Lesson 30: Relay: switching with an electrically-operated switch** | Drive the kit's 5 V relay through the L293D and hear it click as it powers the motor. | [Open →](docs/30-relay.md) | [Relay basics (SparkFun)](https://learn.sparkfun.com/tutorials/integrated-circuits) · [L293D datasheet](https://www.ti.com/lit/ds/symlink/l293d.pdf) |
| **Lesson 31: Stepper motor (28BYJ-48 + ULN2003)** | Rotate the 28BYJ-48 exactly one revolution at a time with the built-in Stepper library. | [Open →](docs/31-stepper-motor.md) | [Stepper library reference](https://docs.arduino.cc/libraries/stepper/) · [28BYJ-48 deep dive (last minute engineers)](https://lastminuteengineers.com/28byj48-stepper-motor-arduino-tutorial/) |
| **Lesson 32: Stepper motor controlled by the IR remote** | Point the remote, press VOL+/VOL- and the stepper turns one revolution each way (IRremote 4.x). | [Open →](docs/32-stepper-with-ir-remote.md) | [IRremote 4.x library](https://github.com/Arduino-IRremote/Arduino-IRremote) · [Stepper library reference](https://docs.arduino.cc/libraries/stepper/) |
| **Lesson 33: Stepper motor controlled by a rotary encoder** | Turn the encoder to step the motor; press the knob to return to the start position. | [Open →](docs/33-stepper-with-rotary-encoder.md) | [Rotary encoders (last minute engineers)](https://lastminuteengineers.com/rotary-encoder-arduino-tutorial/) · [attachInterrupt() reference](https://docs.arduino.cc/language-reference/en/functions/interrupts/attachInterrupt/) |

## Repository layout

```
README.md                ← this file: contents table + what changed
docs/00-...md            ← Markdown source: one page per lesson, in kit order
images/lesson-XX/        ← schematics, wiring diagrams and photos from the kit's PDF
index.html, lessons/     ← prebuilt website (GitHub Pages), generated from docs/
assets/, search.html     ← stylesheet, JS and full-text search for the website
.github/workflows/       ← Actions workflow: publishes the site on every push
.nojekyll                ← tells GitHub Pages to serve the files as-is
```

## How to use it

1. Install the IDE and sort out serial permissions: [Lesson 0](docs/00-install-arduino-ide-on-linux.md).
2. Follow the lessons in order — each page lists its components, a pin-to-pin wiring
   table, the original wiring diagram, and a complete corrected sketch.
3. Check the *What was corrected* section at the end of every lesson to see what
   differs from the printed PDF.

## Publish on GitHub Pages

The site is **already built** — plain HTML/CSS/JS with relative links — and the
repo ships with `.github/workflows/pages.yml`, so publishing is one push:

```bash
git clone https://github.com/<you>/uno-linux-tutorial.git
cd uno-linux-tutorial
cp -r /path/to/uno-linux-tutorial-folder/* .
git add -A
git commit -m "Publish the tutorial site"
git push
```

The workflow publishes automatically on every push to `main` — and on its first
run it also **enables GitHub Pages for you** (no settings to click). A minute or
two later the site is live at `https://<you>.github.io/uno-linux-tutorial/`
(the *Actions* tab shows the deploy).

Notes:

- Every link in the site is **relative**, so it works under `/<repo-name>/` and
  on a custom domain without any changes.
- GitHub Pages on the free plan requires a **public** repository.
- No command line? Open the repo on github.com and drag the site files onto its
  upload page in a few batches — the web uploader accepts at most 100 files per
  commit, and the `images/lesson-XX/` folders are the bulk of them.
- Prefer the classic branch deploy instead? Delete
  `.github/workflows/pages.yml`, then set *Settings → Pages → Deploy from a
  branch: main / (root)*.

## Credits

Based on *The Most Complete Starter Kit Tutorial for UNO* © [Elegoo Inc.](https://www.elegoo.com)
(lesson structure, circuits and kit sketches), with code originally contributed by
Simon Monk. Reorganized, corrected and modernized for Linux and Arduino IDE 2.x.
All product names and circuits belong to their respective owners.
