---
title: Mini-spectrometer
field: Electronics
role: Hardware and software lead, University of Colombo
year: '2026'
scope: 50 commits and 11 printable parts. The baseplate weighs 24.1% less.
stack:
  Align the optical parts: ["Parametric CAD"]
  Read the photocells: ["Arduino"]
  Measure rotation: ["AS5600"]
  Plot the spectrum: ["Python"]
summary: I designed 11 parts that fit together without glue and wrote Arduino firmware to read the instrument's angle sensor and photocells.
mockup: hardware
address: Mini-Spectrometer · FreeCAD + Arduino + Python
cover: /media/spectro.webp
video:
  src: /media/assembly.mp4
  poster: /media/spectro.webp
  caption: Interactive WebGL exploded assembly separating the 11 topology-optimized 3D-printed components around the Z = 34 mm optical axis.
flow:
- SIMP TopOpt CAD
- Zero-glue 3D print
- AS5600 + Arduino DAQ
- Python spectrum plot
highlights:
- Designed 11 watertight 3D-printable parts (zero supports, zero glue) powered off a single Arduino USB cable.
- Applied SIMP topology optimization (-24.1% baseplate weight) while locking optical alignment strictly to Z = 34.0 mm.
media:
- file: spectro-bench
  label: Bench Build
  alt: Physical 3D-printed mini-spectrometer baseplate, white geared prism table, glass prism, laser diode, breadboard, and Arduino Uno.
- file: spectro
  label: CAD Viewer
  alt: Interactive WebGL LEGO Mini-Spectrometer CAD inspector with live prism incidence and detector arm angle controls.
---

## The angle behind a reading

In a prism experiment, turning the table changes where the outgoing light lands. I wanted students to see how that rotation relates to the reading on a computer. The design had to make sense both on a lab bench and on a printer bed.

## Designing in parts

I used parametric CAD so the mounts, arm and table could share dimensions. The interactive viewer lets someone separate the components and inspect how the arm and prism table fit together. A printed part can look right on its own and still obstruct the next component.

I wrote Arduino firmware for the laser, photocells and AS5600 magnetic angle encoder, then built a Python interface for the instrument. Those two views answer different questions. The CAD model explains where the sensor belongs, while the interface shows what the electronics read.

## Sharing the build

I released the design as an open-source project with printable files and a bill of materials. I would keep the exploded view in any future revision. It makes the order of assembly much easier to explain than a list of filenames.
