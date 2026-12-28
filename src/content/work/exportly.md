---
title: "Exportly"
field: "Web platforms"
role: "Sole full-stack developer · Think Tank Technologies"
stack: "Laravel · React · DomPDF"
summary: "A business-to-business export marketplace connecting product certificates, seller conversations and orders."
flow: ["Ask a seller", "Compare quantity prices", "Order and generate PDF"]
---

## Before there’s an invoice

A buyer can have questions about a certificate or a quantity discount before placing an order. A conversation may never become a sale. I had to account for that when handling messages with no linked order or invoice.

## Carrying the sale through

I built seller messaging, product certification records, tiered prices and ordering. DomPDF generated invoices, and support tickets gave the parties a route to follow up.

Across 49 migrations and 42 controllers, the most revealing edge case was the empty relationship. Enquiries needed a lifecycle of their own even when there was no transaction to attach them to.
