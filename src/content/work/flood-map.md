---
title: Flood Map
field: Web platforms
role: Full-stack contributor
year: '2025'
scope: Two map prototypes with four levels of urgency.
stack:
  Prototype the map with Prisma: ["Next.js", "Prisma"]
  Test a Laravel alternative: ["Laravel", "React"]
summary: I prototyped a flood relief map in Next.js and Laravel. The map lets readers filter verified SOS reports by severity and check rescue status.
mockup: browser
address: flood-relief · next.js emergency map
cover: /media/flood-map.webp
flow:
- Citizen SOS report
- Location verification
- Clustered severity map
highlights:
- Mapped verified Sri Lankan flood emergency SOS reports with critical/high/medium/low filtering and live status tallies.
media:
- file: flood-map
  label: Incident Map
  alt: Sri Lanka Flood Relief live emergency map displaying verified SOS locations, missing counts, and severity filters.
---

## One question, two application stacks

A map brings the location of a report into focus. Behind it, the application still needs a way to store and return the observations that belong to a location.

## Comparing the implementations

I explored a Next.js version with Prisma and a Laravel version with React. The first included a Vercel configuration, while the second used a container setup and PM2.

Building the two prototypes gave me a comparison of deployment and data access choices around the same map interaction. Both remain exploratory work.
