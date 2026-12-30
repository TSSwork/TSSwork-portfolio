---
title: Accelerate
field: Web platforms
role: Sole full-stack developer, Think Tank Technologies
year: '2025'
scope: 82 commits. Live currency conversion for tuition fees.
stack:
  Serve programme results: ["Laravel"]
  Compare tuition fees: ["React"]
  Sign in with Google: ["Google OAuth"]
summary: Students can start with a subject or a country. I added live currency conversion so they can compare tuition fees across destinations.
mockup: browser
address: accelerate · university programme directory
cover: /prints/suwalink.svg
flow:
- Choose a destination
- Filter by subject
- Compare converted fees
highlights:
- Connected destination browsing and subject-first search to one unified Laravel API with Google OAuth and live currency conversion.
---

## Different starting points

A student can have a destination in mind before choosing a subject, or know the subject and have little sense of where to study. I worked from both directions, connecting country exploration and programme search to the same directory.

## What belongs in a search result

I updated the API and university cards to surface subjects, built the programme results interface and added Google sign-in. Live currency conversion gave students a common way to read costs across destinations.

The project made me treat the search response as part of the interface. A useful comparison starts with which details the API returns together.
