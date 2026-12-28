---
title: "Nirmali Invoicy"
field: "Web platforms"
role: "Sole full-stack developer · Think Tank Technologies"
stack: "Laravel · React · PM2"
summary: "An invoicing system that can still generate a past invoice when a related record has been archived."
flow: ["Open a past invoice", "Look up archived records", "Regenerate the document"]
---

## The awkward case in billing

A current customer list and a historical invoice have different lifetimes. Removing an old record from day-to-day forms could also make it unavailable to the invoice generator.

## A narrower lookup

I adjusted the generator to include soft-deleted records where it needed them. I also worked through the customer and invoice forms, simplifying required fields and correcting invoice naming and product numbering.

The result lets the billing workflow reach archived information while keeping current forms focused on active records. It taught me to test document generation again after the underlying records change.
