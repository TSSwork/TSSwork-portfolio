---
title: Rust system monitor
field: Desktop & mobile
role: Independent developer
year: '2026'
scope: 12 CPU cores and a rolling minute of measurements.
stack:
  Build the terminal app: ["Rust"]
  Plot a minute of history: ["Ratatui"]
  Read process statistics: ["sysinfo"]
summary: A minute of CPU history stays visible beside a sortable process list in this Rust terminal monitor. I used Ratatui to draw the charts.
mockup: terminal
address: monitor_rattatui · fedora linux
cover: /media/monitor.webp
flow:
- Sample the machine
- Keep recent readings
- Draw gauges and traces
highlights:
- Renders per-core CPU bars, memory/swap/disk gauges, 60-second trend charts, and sortable Linux processes at native terminal speed.
media:
- file: monitor
  label: Live TUI
  alt: Live Ratatui terminal UI displaying 12-core CPU bars, RAM/SWAP/Disk gauges, 60-second history chart, and process list.
---

## Reading a spike

A number tells me what the machine is doing at this instant. To tell whether a process has just spiked or stayed busy, I need a little history alongside the current reading.

## Working within a terminal

I used sysinfo to gather measurements and Ratatui to draw gauges, history plots and a sortable process list. A bounded history keeps the plot focused on recent samples while the application continues running.

Building this tool taught me to spend the limited space on comparisons. A gauge, a short trace and a process row each answer a different diagnostic question.
