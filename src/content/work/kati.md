---
title: KATI PeraBots
field: Robotics
role: Firmware and CAD contributor, University of Colombo team
year: '2026'
scope: I made 15 commits. The team checked the chassis under a 3g load.
stack:
  Drive the motors: ["STM32H743"]
  Run the maze logic: ["Embedded C/C++"]
  Capture camera input: ["ESP32-CAM"]
  Check chassis stress: ["FEA"]
summary: I contributed to the C and C++ firmware for our maze robot. An STM32H743 controls the motors while an ESP32-CAM handles vision.
mockup: hardware
address: KATI · Design 4 'Pocket' · Team Data_LABS
cover: /media/kati.webp
video:
  src: /media/kati-turntable.mp4
  poster: /media/kati.webp
  caption: 360-degree CAD turntable of KATI Design 4 'Pocket' (168.5 × 108 × 177.5 mm) showing articulated gripper and ESP32-CAM vision mast.
flow:
- Parametric CAD + FEA
- 3D print chassis
- STM32H743 motor control
- ESP32-CAM vision loop
highlights:
- Validated structural plates under 3g load cases with von Mises FEA stress maps (FoS 9.0–72.0) before printing.
- Integrated dual-MCU architecture pairing high-speed STM32H743 motion control with an ESP32-CAM perception module.
media:
- file: kati
  label: Hero Render
  alt: KATI Design 4 Pocket robotics assembly render with STM32H743 base and ESP32-CAM mast.
- file: kati-fea
  label: FEA Stress
  alt: Von Mises stress and factor-of-safety FEA comparison validating topology-optimized chassis parts.
---

## Where the program runs

The challenge was translating a maze-solving task into firmware that could run alongside the rest of the robot. On the bench, a change in behavior could come from a software decision or from the hardware it controlled.

## Working on a common target

I contributed embedded C and C++ to the team’s STM32H743 codebase. Keeping one firmware target gave us a shared point of reference as different parts of the robot came together.

This was a team build. I contributed 15 commits to the shared repository. The experience made the boundary between an individual change and an integrated robot especially clear.
