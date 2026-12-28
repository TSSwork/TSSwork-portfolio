---
title: "Sri Lankan supermarket prices"
field: "AI & data"
role: "Independent developer"
stack: "Go · Playwright · Podman"
summary: "A containerized price tracker for Sri Lankan supermarkets."
flow: ["Load a product page", "Read the displayed price", "Collect the result"]
---

## Getting the price a shopper sees

A retailer’s site is built for a person browsing products. A price tracker needs to repeat that visit and collect a consistent result. Browser behavior therefore matters as much as the program that processes the price.

## Running the collection

I combined Go with Playwright for browser-driven collection and packaged the environment with Podman. Keeping the browser and its dependencies together gave the collector a repeatable runtime.

The project produced a working collection engine. It also made the distinction between gathering a displayed price and deciding whether two products are comparable much clearer to me.
