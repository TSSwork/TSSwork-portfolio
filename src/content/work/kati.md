---
title: "KATI PeraBots"
field: "Robotics"
role: "Firmware contributor · University of Colombo team"
stack: "STM32H743 · Embedded C/C++"
summary: "Our team’s autonomous maze robot put navigation code on a microcontroller."
flow: ["Firmware change", "STM32H743 build", "Robot integration"]
---

## Where the program runs

The challenge was translating a maze-solving task into firmware that could run alongside the rest of the robot. On the bench, a change in behavior could come from a software decision or from the hardware it controlled.

## Working on a common target

I contributed embedded C and C++ to the team’s STM32H743 codebase. Keeping one firmware target gave us a shared point of reference as different parts of the robot came together.

This was a team build. I contributed 15 commits to the shared repository. The experience made the boundary between an individual change and an integrated robot especially clear.
