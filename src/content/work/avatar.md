---
title: "OLED robot face"
field: "Electronics"
role: "Independent developer"
stack: "C · raylib · Arduino Uno · SSD1306"
summary: "Fourteen animated expressions and effects, mirrored from a desktop window to a tiny OLED display."
---

## How little detail does a face need?

I wanted a robot’s state to be readable on a 0.96-inch display. Listening, thinking and speaking needed distinct movement even when the whole face occupied just a few pixels.

## Two ways to change expression

I wrote the desktop animations in C with raylib and mirrored the frames onto an SSD1306 through an Arduino Uno. The desktop has a sidebar and keyboard controls. A pushbutton lets a person at the board step through the same sequence.

The set grew to 14 animations, including a sleeping face, radar and snow. Comparing both displays at once made it easy to see which small movements survived the change of scale.
