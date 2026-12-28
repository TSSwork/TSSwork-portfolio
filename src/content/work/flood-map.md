---
title: "Flood Map"
field: "Web platforms"
role: "Geospatial prototypes"
stack: "Next.js · Prisma · Laravel · React"
summary: "Two implementations of a map for exploring flood information."
flow: ["Stored observations", "Location query", "Map display"]
---

## One question, two application stacks

A map brings the location of a report into focus. Behind it, the application still needs a way to store and return the observations that belong to a location.

## Comparing the implementations

I explored a Next.js version with Prisma and a Laravel version with React. The first included a Vercel configuration, while the second used a container setup and PM2.

Building the two prototypes gave me a comparison of deployment and data access choices around the same map interaction. Both remain exploratory work.
