---
title: Neural networks and language
field: AI & data
role: PH 3022 coursework, University of Colombo
year: 2025–2026
scope: Supervised learning, language processing and recurrent networks.
stack:
  Inspect model inputs: ["Python", "Jupyter"]
  Study sequences of words: ["NLP", "RNNs"]
summary: I used Jupyter notebooks to inspect how Python models represent their inputs, including how recurrent networks handle sequences.
mockup: mat
address: ml-labs · neural networks & nlp
cover: /prints/casette.svg
flow:
- Prepare features
- Train a network
- Inspect predictions
---

## What changes when order matters?

In an ordinary supervised task, I could follow the relationship between input features and a target. Language introduced a second question. What information from an earlier step needs to remain available at the next one?

## Keeping the steps visible

I built supervised pipelines and multilayer networks in Python, then worked through natural language processing and recurrent neural networks in Jupyter. Keeping the intermediate representations visible helped me reason about where a change in the input affected the network.

The notebooks are the result of the coursework. The habit I carried forward was checking what actually reaches a model before adjusting its architecture.
