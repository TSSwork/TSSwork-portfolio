---
title: Lifeline
field: Web platforms
role: Full-stack developer
year: '2025'
scope: Incident reports in English, Sinhala and Tamil.
stack:
  Show verification status: ["Next.js", "TypeScript"]
  Store incident reports: ["SQL"]
  Refresh the community feed: ["TanStack Query"]
summary: My Next.js prototype shows which incident reports in a live community feed still need verification.
mockup: browser
address: lifeline · emergency sos intake
cover: /media/lifeline.webp
flow:
- Community report
- Verification
- Updated feed
highlights:
- Built multilingual (English/Sinhala/Tamil) disaster intake with automatic geolocation and graceful manual district fallback.
media:
- file: lifeline
  label: SOS Intake
  alt: Lifeline multilingual emergency SOS intake form with district fallback, feed, and live map navigation.
---

## A fast report has limits

The earliest report of a disaster may be the least complete. I explored how a live community feed could accommodate new information while still distinguishing a report from a verified event.

## Modelling the difference

The prototype combines a Next.js interface with SQL records and TanStack Query for changing server data. I worked on reporting and verification as separate parts of the experience.

The result was an exploration of how to present status in a fast-moving feed. The design question I took away was whether a reader can tell what has been checked at a glance.
