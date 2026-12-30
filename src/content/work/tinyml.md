---
title: TinyML keyword spotting
field: AI & data
role: Embedded machine learning lab, University of Colombo
year: '2026'
scope: Two spoken commands on a microcontroller.
stack:
  Train the audio classifier: ["Edge Impulse", "Python"]
  Run keyword detection: ["C++"]
  Test commands on the device: ["Seeed XIAO"]
summary: I trained a network in Edge Impulse to recognise "on" and "off", then reduced its size so it could run on a Seeed Studio XIAO.
mockup: mat
address: tinyml · seeed studio xiao
cover: /prints/rf-observer.svg
flow:
- Train on two commands
- Quantize the network
- Run on XIAO
---

## A deliberately small vocabulary

Two commands gave me a focused way to study the difference between training a classifier and running it on a device. The small board had to carry the model as well as the audio processing code.

## Fitting the model

I trained an audio classifier with Edge Impulse, quantized the network and deployed it to a Seeed Studio XIAO. Quantization trades numerical precision for a smaller representation, so the deployed model was the one I needed to examine.

I documented the experiment in Typst. Getting inference onto the board changed how I approach model selection. I now start with the device that will run the model and work back to the training setup.
