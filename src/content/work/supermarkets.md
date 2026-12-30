---
title: Sri Lankan supermarket prices
field: AI & data
role: Independent developer
year: '2026'
scope: Four containers for collection, storage, search and web access.
stack:
  Collect shelf prices: ["Playwright"]
  Compare prices by unit: ["Go", "PostgreSQL"]
  Find products across shops: ["Typesense"]
  Run and route the services: ["Podman", "Caddy"]
summary: I used Playwright to collect prices from Sri Lankan supermarkets. My Go service converts pack sizes so shoppers can compare prices per kilogram or litre.
mockup: browser
address: mila.lk · go + typesense + podman
cover: /media/supermarkets.webp
flow:
- Playwright price crawl
- Unit normalization (kg/L)
- Typesense + Postgres index
- Live comparison UI
highlights:
- Packaged a 4-container Podman Compose stack running Go backend API, PostgreSQL 17, Typesense 27 search, and Caddy reverse proxy.
- Normalized pack weights into fair per-kg and per-litre comparisons across Sri Lankan supermarket retailers.
media:
- file: supermarkets
  label: Price Compare
  alt: Mila Sri Lankan supermarket price comparison interface showing cross-store savings and per-kg/litre normalization.
---

## Getting the price a shopper sees

A retailer’s site is built for a person browsing products. A price tracker needs to repeat that visit and collect a consistent result. Browser behavior therefore matters as much as the program that processes the price.

## Running the collection

I combined Go with Playwright for browser-driven collection and packaged the environment with Podman. Keeping the browser and its dependencies together gave the collector a repeatable runtime.

The project produced a working collection engine. It also made the distinction between gathering a displayed price and deciding whether two products are comparable much clearer to me.
