---
title: Exportly
field: Web platforms
role: Sole full-stack developer, Think Tank Technologies
year: 2024–2025
scope: 70 commits, 49 migrations and 42 controllers.
stack:
  Handle enquiries before a sale: ["Laravel"]
  Show products and certificates: ["React"]
  Generate invoices: ["DomPDF"]
summary: Buyers can ask about certificates or quantity discounts before placing an order. I kept those conversations independent of invoices in Laravel.
mockup: browser
address: exportly · b2b export marketplace
cover: /prints/schematic-eventflow.svg
flow:
- Ask a seller
- Compare quantity prices
- Order and generate PDF
highlights:
- Engineered pre-order seller enquiry threads, export certificate records, tiered quantity pricing, support tickets, and DomPDF invoices.
---

## Before there’s an invoice

A buyer can have questions about a certificate or a quantity discount before placing an order. A conversation may never become a sale. I had to account for that when handling messages with no linked order or invoice.

## Carrying the sale through

I built seller messaging, product certification records, tiered prices and ordering. DomPDF generated invoices, and support tickets gave the parties a route to follow up.

Across 49 migrations and 42 controllers, the most revealing edge case was the empty relationship. Enquiries needed a lifecycle of their own even when there was no transaction to attach them to.
