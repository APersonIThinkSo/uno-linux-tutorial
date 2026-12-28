# Lesson 1: Adding Libraries and the Serial Monitor

[← Lesson 0: Installing the Arduino IDE on Linux](00-install-arduino-ide-on-linux.md) · [Lesson 2: Blink — your first sketch →](02-blink.md) · [All lessons](../README.md)

> Install libraries three ways in IDE 2.x and use the Serial Monitor and Serial Plotter on Linux.

**References & links:** [Official: installing additional Arduino libraries](https://docs.arduino.cc/software/ide-v2/tutorials/getting-started/ide-v2-ide-with-libraries) · [Arduino Language Reference](https://docs.arduino.cc/language-reference/) · [Arduino Library Manager guide](https://docs.arduino.cc/learn/starting-guide/libraries)


## What are libraries?

A library is a collection of ready-made code that makes it easy to talk to a sensor or display: the library knows the protocol, timing and register details so your sketch can make simple calls. For example, the built-in `LiquidCrystal` library speaks the HD44780 protocol for character LCDs, and the `Servo` library generates the 50 Hz pulse train that a servo expects. There are hundreds more in the Arduino Library Manager.

Several lessons in this tutorial need a third-party library. Install them once, before you start the lessons:


| Lesson | Library (search this name) | Installed by |
| --- | --- | --- |
| 12 — DHT11 | SimpleDHT | Library Manager |
| 14, 32 — IR receiver | IRremote | Library Manager (version 4.x) |
| 15 — MAX7219 matrix | LedControl | Library Manager |
| 11 — Membrane keypad | Keypad | Library Manager |
| 21 — RC522 RFID | MFRC522 | Library Manager |
| 19 — RTC module | RTClib | Library Manager |
| 9, 31-33 — Servo/Stepper | Servo, Stepper | Built-in, nothing to install |
| 22, 23 — LCD1602 | LiquidCrystal | Built-in, nothing to install |


## Method 1 — the Library Manager (preferred)

In IDE 2.x, click the **bookshelf icon** in the left toolbar (or `Ctrl+Shift+I`, or *Sketch → Include Library → Manage Libraries…*). Type the library name in the search box, click the entry to select it, choose the latest version in the version dropdown, and click **Install**.

Some libraries depend on others — for example `RTClib` asks to install `RTClib` dependencies when you press Install. Accept the prompt and the IDE installs everything. An **INSTALLED** tag appears next to the library when it is done.


## Method 2 — import a .zip library

Libraries are also distributed as ZIP files (for example, a library the kit ships on its download page). Do **not** unzip it. In the IDE choose *Sketch → Include Library → Add .ZIP Library…*, navigate to the ZIP file and open it. The IDE unpacks it into your sketchbook's `libraries` folder automatically. Restart the IDE afterwards so its examples show up under *File → Examples*.


## Method 3 — manual installation

If you already have an unzipped library folder, move it into your sketchbook's libraries folder. On Linux that folder is:

```cpp
~/Arduino/libraries/
```

So a library called `ArduinoParty` ends up as `~/Arduino/libraries/ArduinoParty/` containing `ArduinoParty.h`, `ArduinoParty.cpp` (or a `src/` folder) and an `examples/` folder. The library will not work if the `.h`/`.cpp` files sit directly in `libraries/` or if they are nested one level too deep (`libraries/ArduinoParty/ArduinoParty/…`). Restart the IDE and the library appears in *Sketch → Include Library*.


## The Serial Monitor

The Serial Monitor is the text channel between your UNO and the IDE over USB. Every sketch in this tutorial prints to it. Open it with the **magnifier icon** in the top-right toolbar (or `Ctrl+Shift+M`), or *Tools → Serial Monitor*.

Two settings matter:


- **Baud rate** (bottom right) must match the value used in `Serial.begin()` — this tutorial uses 9600 everywhere. A mismatch shows garbage characters.
- **Line ending** (bottom right dropdown): set it to *No line ending* unless a sketch tells you otherwise. It controls what the IDE appends when you press Enter in the send box.

IDE 2.x can also show **timestamps** for each incoming line (the stopwatch icon) and toggles autoscroll. To send data *to* the board, type into the input line at the top and press Enter — Lesson 25 uses this to control LEDs.


## The Serial Plotter

*Tools → Serial Plotter* (`Ctrl+Shift+L`) draws incoming numbers as a live graph — perfect for the analog sensors in Lessons 13, 20 and 26. It reads the same output as the Serial Monitor, so the baud rate must match too.

> **Linux tip:** while the Serial Monitor is open, it holds the port. If an upload fails with 'the port is busy', close the monitor (and any `screen`/`minicom` session) and upload again.


## What was corrected vs the original PDF


- Rewritten for IDE 2.x: the Library Manager is no longer buried in Sketch → Include Library, and the Serial Monitor has a new UI with line-ending and timestamp options.
- Library install paths are now Linux paths (`~/Arduino/libraries/`) — the original showed Windows and macOS folders and only mentioned Linux in passing.
- Removed the 'move RobotIRremote out of the libraries folder' instruction: IDE 2.x does not bundle RobotIRremote, so the conflict it caused does not exist anymore.
- Added the 'port busy while monitor is open' Linux gotcha and the Serial Plotter section used by later lessons.
