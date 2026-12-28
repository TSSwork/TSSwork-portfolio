---
title: "Lifeline"
field: "Web platforms"
role: "Disaster response prototype"
stack: "Next.js · TypeScript · SQL · TanStack Query"
summary: "A community reporting prototype that separates posting an incident from verifying it."
flow: ["Community report", "Verification", "Updated feed"]
---

## A fast report has limits

The earliest report of a disaster may be the least complete. I explored how a live community feed could accommodate new information while still distinguishing a report from a verified event.

## Modelling the difference

The prototype combines a Next.js interface with SQL records and TanStack Query for changing server data. I worked on reporting and verification as separate parts of the experience.

The result was an exploration of how to present status in a fast-moving feed. The design question I took away was whether a reader can tell what has been checked at a glance.
