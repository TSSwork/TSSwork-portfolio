---
title: Dengue in Sri Lanka
field: AI & data
role: Statistical modelling project, University of Colombo
year: 2025–2026
scope: 72 commits across two statistical studies.
stack:
  Compare regional data: ["Python"]
  Explore rainfall and prices: ["Streamlit"]
  Generate written reports: ["Typst"]
summary: I used Streamlit to explore regional dengue reports and compare rainfall with wholesale vegetable prices. Typst generates a report for each study.
mockup: browser
address: statistical-storyboards · python + streamlit
cover: /media/stat-rain-1.webp
flow:
- Regional reports
- Explore in Streamlit
- Document in Typst
highlights:
- Paired interactive Streamlit regional exploration with reproducible Typst statistical reports across Sri Lankan epidemiological and agricultural datasets.
media:
- file: stat-rain-1
  label: Regional Storyboard
  alt: Interactive Sri Lankan rainfall and wholesale price storyboard dashboard with choropleth map and time-series overlay.
- file: stat-rain-2
  label: Lag Correlation
  alt: Lagged rainfall vs price swing scatter plot and correlation bar chart across seven Sri Lankan crops.
---

## From a national picture to a region

A single national series can hide different patterns across regions. I wanted a reader to move between an overview and a more focused comparison without losing track of the question behind a chart.

## Two ways to read the analysis

I built the exploration in Streamlit and paired it with automated Typst reporting. The application lets readers interrogate a pattern. The written document keeps a stable account of the analysis for someone revisiting it later.

Separating exploration from explanation helped me keep the scope of a regional comparison visible. A change in reported cases is a starting point for investigation, and the chart alone cannot establish its cause.
