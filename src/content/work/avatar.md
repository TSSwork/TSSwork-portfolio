---
title: OLED robot face
field: Electronics
role: Independent developer
year: '2025'
scope: 14 animations on a 0.96-inch display.
stack:
  Draw each expression: ["C", "raylib"]
  Send frames to the board: ["Arduino Uno"]
  Show the face on an OLED: ["SSD1306"]
summary: I mirrored 14 animations from a raylib window to a 0.96-inch OLED through an Arduino Uno. A button on the board changes the expression.
mockup: hardware
address: oled-robot-face · raylib → arduino ssd1306
cover: /media/avatar.webp
video:
  src: /media/avatar.mp4
  poster: /media/avatar.webp
  caption: Bench recording showing the desktop C/raylib face animations mirrored in real time onto a 0.96-inch SSD1306 OLED via Arduino Uno.
media:
- file: avatar
  label: Bench Preview
  alt: 0.96-inch SSD1306 OLED displaying expressive robot eyes driven by an Arduino Uno.
---

## How little detail does a face need?

I wanted a robot’s state to be readable on a 0.96-inch display. Listening, thinking and speaking needed distinct movement even when the whole face occupied just a few pixels.

## Two ways to change expression

I wrote the desktop animations in C with raylib and mirrored the frames onto an SSD1306 through an Arduino Uno. The desktop has a sidebar and keyboard controls. A pushbutton lets a person at the board step through the same sequence.

The set grew to 14 animations, including a sleeping face, radar and snow. Comparing both displays at once made it easy to see which small movements survived the change of scale.
