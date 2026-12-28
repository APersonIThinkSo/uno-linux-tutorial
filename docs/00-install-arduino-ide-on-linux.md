# Lesson 0: Installing the Arduino IDE on Linux

[← Contents](../README.md) · [Lesson 1: Adding Libraries and the Serial Monitor →](01-libraries-and-serial-monitor.md) · [All lessons](../README.md)

> Install Arduino IDE 2.x on Linux, pick the right serial port, and fix the two classic Linux permission problems.

**References & links:** [Arduino IDE download (arduino.cc)](https://www.arduino.cc/en/software) · [Official IDE 2 Linux install guide](https://docs.arduino.cc/software/ide-v2/tutorials/getting-started/ide-v2-downloading-and-installing) · [Fix port access on Linux (Arduino Support)](https://support.arduino.cc/hc/en-us/articles/360016495679-Fix-port-access-on-Linux)


## Overview

The Arduino IDE is the software side of the Arduino platform: a code editor, a compiler, and an uploader in one program. In this lesson you will install **Arduino IDE 2.x** on Linux, connect your UNO R3, and make the board show up as a serial port. Everything here is Linux-only — the Windows and macOS chapters of the original Elegoo tutorial have been dropped.

At the time of writing, the current release is **Arduino IDE 2.3.x** (2.3.11). If you installed the newest AppImage from arduino.cc, you already have the right version — the screenshots and menu names in this tutorial match that release.


## Step 1 — Download the IDE

Go to [arduino.cc/en/software](https://www.arduino.cc/en/software) and download **Arduino IDE 2.3.x for Linux 64-bit (AppImage)**. The version on the website is always newer than anything bundled with your kit, so ignore the old 1.8.x installer that came on the Elegoo CD/download.

If you prefer a package-manager install, the IDE is also published on Flathub (`flatpak install flathub cc.arduino.IDE2`). The AppImage is the officially recommended route and is what this tutorial assumes.


## Step 2 — Make it executable and run it

An AppImage is a self-contained program; there is no installer wizard. Open a terminal in the download folder and run:

```bash
chmod +x arduino-ide_2.3.6_Linux_64bit.AppImage
./arduino-ide_2.3.6_Linux_64bit.AppImage
```

*The exact file name depends on the version you downloaded — type the first letters and press Tab to autocomplete it.*

On Ubuntu 22.04 and newer, the AppImage needs the FUSE 2 compatibility library. If you see `dlopen(): error loading libfuse.so.2`, install it once and try again:

```bash
sudo apt install libfuse2
```

On Ubuntu 24.04, AppArmor may also ask you to trust the AppImage the first time it runs — accept the prompt. The first launch shows a splash screen while the IDE downloads the AVR toolchain (compiler + `avrdude` uploader); this takes a minute and happens only once.


## Step 3 — Plug in the UNO R3

Connect the board with a USB cable (Type-A to Type-B, the printer-style cable). The power LED on the board lights up immediately. Unlike Windows, **Linux needs no USB driver** — the CH340/ATmega16U2 USB-serial chips are supported by the kernel out of the box.

When the board is detected, a serial device appears. Which one you get depends on the USB chip on your board:


| Board USB chip | Device name | Typical boards |
| --- | --- | --- |
| ATmega16U2 | /dev/ttyACM0 | Official Arduino UNO R3 and faithful clones |
| CH340 / CH341 | /dev/ttyUSB0 | Most budget clones, including many Elegoo boards |
| FT232 | /dev/ttyUSB0 | A few older clones |

Check what you actually got with:

```bash
ls /dev/ttyACM* /dev/ttyUSB* 2>/dev/null
dmesg | tail
```

*Run this right after plugging the board in — the last `dmesg` lines show which kernel driver claimed the board (`ch341`, `cdc_acm`, or `ftdi_sio`).*


## Step 4 — Give yourself permission to use the port

Serial devices belong to the `dialout` group on Linux. If your user is not in that group, the IDE shows **Permission denied** when you try to upload. Add yourself to the group, then log out and back in (a reboot also works):

```bash
sudo usermod -a -G dialout $USER
```

*The change only takes effect after logging out and back in — closing the IDE is not enough. Verify with `groups` — `dialout` should be listed.*


## Step 5 — Select the board and the port

In the IDE, the board and port selectors sit in the toolbar at the top. Pick **Tools → Board → Arduino AVR Boards → Arduino Uno** (Elegoo's UNO R3 reports itself as a classic UNO, not a R4). Then pick your port — on Linux it is listed as `/dev/ttyACM0 (Arduino Uno)` or `/dev/ttyUSB0 (Arduino Uno)`. When the IDE can identify the board, it shows the board name next to the port; that is the port to choose.

> You are ready for [Lesson 2 — Blink](02-blink.md), which uploads your first sketch. If anything went wrong, see the troubleshooting section below.


## Troubleshooting: serial problems on Linux

**The port is greyed out or 'Permission denied'.** Your user is not in the `dialout` group yet (or you have not re-logged-in since adding yourself). Repeat Step 4 and log out/in. Quick test from the terminal: `ls -l /dev/ttyUSB0` — you should be able to read and write it as a `dialout` member.

**No `/dev/ttyUSB0` appears at all (Ubuntu 22.04+).** Ubuntu ships the `brltty` braille-terminal service, whose udev rules claim every CH340-based USB device — which includes most Arduino clones. The port connects and then vanishes a second later. The fix is to remove or disable brltty (unless you actually use a braille display):

```bash
sudo apt remove brltty
# or, keeping the package but disabling its udev claim:
sudo nano /usr/lib/udev/rules.d/85-brltty.rules   # comment out the CH340 lines, then: sudo udevadm control --reload-rules && sudo udevadm trigger
```

**No `/dev/ttyACM0` and no `/dev/ttyUSB0`.** Try another USB cable (charge-only cables have no data lines), another USB socket, and check `dmesg` right after plugging in. If `dmesg` shows nothing at all, the cable or the board's USB chip is the problem — not the IDE.

**Upload fails with `avrdude: stk500_recv()`.** Wrong port selected, wrong board type, or another program is holding the port. Close any serial-monitor window (including `minicom`/`screen` sessions) and retry. Also make sure the correct board is selected — a Mega 2560 or Nano selection will not upload to an UNO.


## What was corrected vs the original PDF


- Replaced the Windows 1.8.x installer walkthrough, the macOS chapter and the one-line 'use make install' Linux note with real, current Linux instructions (AppImage + libfuse2).
- Added the dialout-group step, which the original never mentioned — it is mandatory on Linux.
- Added the Ubuntu brltty/CH340 conflict, the most common reason a clone board shows no port.
- Explained ttyACM0 vs ttyUSB0 instead of 'choose the COM port from Device Manager'.
- Removed the manual driver installation via Device Manager (not applicable on Linux).
