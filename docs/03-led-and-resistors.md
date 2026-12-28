# Lesson 3: LED and resistors on a breadboard

[← Lesson 2: Blink — your first sketch](02-blink.md) · [Lesson 4: RGB LED with PWM color fades →](04-rgb-led.md) · [All lessons](../README.md)

> Build a no-code circuit: limit an LED's current with 220 Ω, 1 kΩ and 10 kΩ resistors and see the difference.

**References & links:** [Breadboard guide (SparkFun)](https://learn.sparkfun.com/tutorials/how-to-use-a-breadboard) · [LED resistor calculator](https://ohmslawcalculator.com/led-resistor-calculator) · [Resistor color code (DigiKey)](https://www.digikey.com/en/resources/conversion-calculators/conversion-calculator-resistor-color-code)


## Overview

In this lesson you build your first circuit on a solderless breadboard: an LED driven from the UNO's 5 V rail through different resistors. The bigger the resistor, the dimmer the LED. There is no programming here — it is pure electronics, and it introduces the breadboard, LED polarity and the resistor color code.


## Components


- (1) × Elegoo UNO R3
- (1) × 5 mm red LED
- (1) × 220 Ω resistor, (1) × 1 kΩ resistor, (1) × 10 kΩ resistor
- (2) × male-male jumper wires
- (1) × 830 tie-point breadboard (MB-102)


## The breadboard

A breadboard lets you prototype circuits without soldering. Under the holes run metal strips that connect rows of holes; pushing two component legs into the same row joins them. A deep channel down the middle marks where the strips break, so a chip can straddle it without shorting its own legs. Along the long edges run separate power rails (usually marked + and −), each a continuous strip for 5 V and ground.

Breadboard connections are push-fit and temporary. If a circuit behaves intermittently, a loose wire or a component in the wrong row is the usual suspect.


## The LED

An LED has a positive lead (anode) and a negative lead (cathode), so it only lights one way round. Two rules identify them: the **anode is the longer lead**, and the cathode side of the plastic body has a **flat rim**. Never connect an LED straight across 5 V — without a current-limiting resistor, too much current flows, the junction overheats and the LED dies, sometimes instantly.


## Resistors and the color code

Resistors resist the flow of current; the unit is the ohm (Ω), with kΩ = 1,000 Ω and MΩ = 1,000,000 Ω. Unlike LEDs, resistors have no polarity — either way round works. The value is printed as colored bands: three value bands plus a gold tolerance band. Read them toward the gold band (gold on the right):


| Color | Digit | Color | Digit |
| --- | --- | --- | --- |
| Black | 0 | Green | 5 |
| Brown | 1 | Blue | 6 |
| Red | 2 | Violet | 7 |
| Orange | 3 | Grey | 8 |
| Yellow | 4 | White | 9 |

So red-red-brown-gold = 22 × 10¹ = **220 Ω**, brown-black-red-gold = 10 × 10² = **1 kΩ**, brown-black-orange-gold = 10 × 10³ = **10 kΩ**. The kit's resistors follow exactly this scheme; when in doubt, measure with a multimeter.


## Circuit

Wiring is simple and symmetric — the resistor position does not matter as long as it is in series with the LED:


| From (UNO R3) | To | Note |
| --- | --- | --- |
| 5V | resistor (any lead) | Power from the USB via the 5 V pin |
| resistor (other lead) | LED anode (long leg) | Use the 220 Ω resistor first |
| LED cathode (short leg, flat side) | GND | Circuit complete |

![Schematic: 5V → resistor → LED → GND.](../images/lesson-03/schematic.jpg)
*Schematic: 5V → resistor → LED → GND.*

![Breadboard wiring: swap the resistor value to change the brightness.](../images/lesson-03/wiring-diagram.jpg)
*Breadboard wiring: swap the resistor value to change the brightness.*

Plug the UNO into USB — nothing to upload. With **220 Ω** the LED is clearly lit; with **1 kΩ** it is noticeably dimmer; with **10 kΩ** it is barely visible. Try touching the red jumper lead in and out of its hole — the LED flickers like a crude switch. Finally, try moving the resistor to the other leg of the LED: the brightness is unchanged, because a series circuit does not care about order.

![The finished circuit with the 220 Ω resistor.](../images/lesson-03/example.jpg)
*The finished circuit with the 220 Ω resistor.*


## What was corrected vs the original PDF


- Added the actual color→digit table so the 220 Ω / 1 kΩ / 10 kΩ bands can be decoded, and gave the band sequences for each kit resistor.
- Clarified LED polarity rules (long lead = anode; flat rim = cathode side).
- Split the mega-blob 'breadboard' paragraph into readable parts; no technical change.
