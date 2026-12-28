---
title: "RF Observer"
field: "Electronics"
role: "Independent university project"
stack: "Embedded C · KiCad · Rust · C# · Avalonia"
summary: "I designed a receiver board and two desktop applications to see a 433 MHz signal change in real time."
media: [{"file":"board","alt":"The receiver board layout, with the ATmega328P footprint on the right."},{"file":"pcb","alt":"The assembled receiver in its enclosure."},{"file":"rf","alt":"The desktop receiver view plots the live 433 MHz signal."}]
---

## From a radio module to a trace

This was my first substantial IoT project. I wanted to see what the receiver was picking up while I changed the hardware. A static reading would tell me very little about when the signal changed.

I studied the radio modules and the microcontroller’s I/O and clock behavior, designed the PCB in KiCad and worked on the physical fit in Fusion 360 and FreeCAD. The ATmega328P had little memory to spare for collecting readings while also trying to display them.

## Splitting the work at the serial port

I wrote the timing and port handling in embedded C. The board captures radio and motion data, then sends readings over USB serial. The computer handles plotting. That division let me work on the desktop experience without moving display work onto the microcontroller.

I built a Rust version with egui and a C# version with Avalonia. The common reference for both was the stream from the board. Working across those layers taught me to check the clock and the captured samples before blaming an odd-looking plot on the interface.
