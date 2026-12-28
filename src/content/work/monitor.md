---
title: "Rust system monitor"
field: "Desktop & mobile"
role: "Independent developer"
stack: "Rust · Ratatui · sysinfo"
summary: "A terminal dashboard that puts current resource use and recent history on the same screen."
flow: ["Sample the machine", "Keep recent readings", "Draw gauges and traces"]
---

## Reading a spike

A number tells me what the machine is doing at this instant. To tell whether a process has just spiked or stayed busy, I need a little history alongside the current reading.

## Working within a terminal

I used sysinfo to gather measurements and Ratatui to draw gauges, history plots and a sortable process list. A bounded history keeps the plot focused on recent samples while the application continues running.

Building this tool taught me to spend the limited space on comparisons. A gauge, a short trace and a process row each answer a different diagnostic question.
