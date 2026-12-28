---
title: "Measuring a filter"
field: "Electronics"
role: "University lab work · PH 3039"
stack: "Python · SCPI · Keysight instruments"
summary: "Two views of a second-order Chebyshev filter, from a single pulse to a sweep across three decades of frequency."
flow: ["Vary the input", "Capture the response", "Plot gain and phase"]
---

## Choosing an input

A short pulse shows how a circuit reacts over time. A sweep asks a different question. At each frequency, how much does the filter change a signal’s amplitude and phase?

## Keeping the experiments independent

I worked on instrument capture and analysis using Keysight equipment and Python. The pulse and sweep experiments had separate control code and results. That let me revisit one analysis without changing the conditions of the other.

The sweep covered 100 Hz to 100 kHz. Plotting gain and phase against frequency made the filter’s behavior easier to read than a collection of individual oscilloscope captures.
