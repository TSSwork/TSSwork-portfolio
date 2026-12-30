---
title: RF Observer
field: Electronics
role: Independent hardware and software developer
year: 2025–2026
scope: A custom receiver board, embedded firmware and two desktop apps.
stack:
  Time incoming pulses: ["Embedded C", "ATmega328P"]
  Lay out the receiver board: ["KiCad"]
  Plot the serial readings: ["Rust", "egui", "C#", "Avalonia"]
summary: I designed a 433 MHz receiver in KiCad and built desktop apps in Rust and C# to plot the pulses as they arrived.
mockup: hardware
address: RF Observer · /dev/ttyUSB0 · 433 MHz
cover: /media/rf.webp
flow:
- 433 MHz + IMU PCB
- ATmega328P clock/I/O timing
- USB-serial stream
- Rust egui / .NET 10 Avalonia
highlights:
- Designed the custom ATmega328P schematic and PCB layout in KiCad and soldered the working 433 MHz + IMU hardware board.
- Implemented low-memory I/O port and hardware clock handling in Embedded C for deterministic burst edge capture.
- Built two native USB-serial telemetry desktop apps—in Rust (egui) and C# (.NET 10 Avalonia)—with live waveform overlay and CSV export.
media:
- file: rf
  label: 433 MHz Telemetry
  alt: RF Observer desktop app plotting live 433 MHz pulse durations in microseconds alongside an IMU polar compass.
- file: pcb
  label: Assembled PCB
  alt: Hand-assembled ATmega328P RF receiver board inside its 3D-printed enclosure with 433 MHz antenna and USB-TTL bridge.
- file: board
  label: KiCad 3D Layout
  alt: KiCad 3D render of the custom single-sided ATmega328P receiver board.
---

## From a radio module to a trace

This was my first substantial IoT project. I wanted to see what the receiver was picking up while I changed the hardware. A static reading would tell me very little about when the signal changed.

I studied the radio modules and the microcontroller’s I/O and clock behavior, designed the PCB in KiCad and worked on the physical fit in Fusion 360 and FreeCAD. The ATmega328P had little memory to spare for collecting readings while also trying to display them.

## Splitting the work at the serial port

I wrote the timing and port handling in embedded C. The board captures radio and motion data, then sends readings over USB serial. The computer handles plotting. That division let me work on the desktop experience without moving display work onto the microcontroller.

I built a Rust version with egui and a C# version with Avalonia. The common reference for both was the stream from the board. Working across those layers taught me to check the clock and the captured samples before blaming an odd-looking plot on the interface.
