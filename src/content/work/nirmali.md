---
title: Nirmali Invoicy
field: Web platforms
role: Sole full-stack developer, Think Tank Technologies
year: 2024–2025
scope: 80 commits. PDF invoices remain available for archived records.
stack:
  Recover archived billing data: ["Laravel"]
  Edit customers and invoices: ["React"]
  Manage app processes: ["PM2"]
summary: I changed the Laravel invoice generator so staff can reprint a bill after they archive the customer's record.
mockup: browser
address: nirmali-invoicy · billing & pdf engine
cover: /prints/schematic-energy.svg
flow:
- Open a past invoice
- Look up archived records
- Regenerate the document
highlights:
- Fixed historical invoice regeneration by resolving soft-deleted customer/product lookups without cluttering active billing forms.
---

## The awkward case in billing

A current customer list and a historical invoice have different lifetimes. Removing an old record from day-to-day forms could also make it unavailable to the invoice generator.

## A narrower lookup

I adjusted the generator to include soft-deleted records where it needed them. I also worked through the customer and invoice forms, simplifying required fields and correcting invoice naming and product numbering.

The result lets the billing workflow reach archived information while keeping current forms focused on active records. It taught me to test document generation again after the underlying records change.
