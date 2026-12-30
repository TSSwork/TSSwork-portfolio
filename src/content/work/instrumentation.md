---
title: Measuring a filter
field: Electronics
role: University lab work, PH 3039
year: '2026'
scope: A pulse test and a sweep from 100 Hz to 100 kHz.
stack:
  Control the frequency sweep: ["Python", "SCPI"]
  Capture the response: ["Keysight instruments"]
summary: I used Python to measure how a Chebyshev filter responds to a pulse and to a frequency sweep from 100 Hz to 100 kHz.
mockup: hardware
address: ph3039 · chebyshev bode & daq sweep
cover: /media/cheb-bode.webp
flow:
- Vary the input
- Capture the response
- Plot gain and phase
highlights:
- Automated Keysight oscilloscope captures and compared theoretical 10 nF designs against real measured 10.4 nF board response.
media:
- file: cheb-bode
  label: Bode Plot
  alt: Measured vs simulated second-order Chebyshev low-pass filter Bode gain and phase plot across 100 Hz to 10 kHz.
- file: filter-time
  label: Time Domain
  alt: Oscilloscope time-domain step and pulse response captures of the active low-pass filter.
- file: daq-sweep
  label: 10–1000 Hz Sweep
  alt: 100-panel measured vs ideal sine frequency sweep from 10 Hz to 1000 Hz characterizing DAQ response.
---

## Choosing an input

A short pulse shows how a circuit reacts over time. A sweep asks a different question. At each frequency, how much does the filter change a signal’s amplitude and phase?

## Keeping the experiments independent

I worked on instrument capture and analysis using Keysight equipment and Python. The pulse and sweep experiments had separate control code and results. That let me revisit one analysis without changing the conditions of the other.

The sweep covered 100 Hz to 100 kHz. Plotting gain and phase against frequency made the filter’s behavior easier to read than a collection of individual oscilloscope captures.
