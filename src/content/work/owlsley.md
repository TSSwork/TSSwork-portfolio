---
title: Owlsley
field: Desktop & mobile
role: Web and mobile developer
year: 2025–2026
scope: An administration panel and a mobile app with a shared backend.
stack:
  Build phone forms: ["React Native", "Expo"]
  Manage records on the web: ["Laravel", "Inertia"]
summary: I connected a React Native app and an Inertia administration panel to the same Laravel backend. Each has its own forms and navigation.
mockup: mat
address: owlsley · web + mobile
cover: /prints/schematic-mobile.svg
flow:
- Laravel service
- Mobile query
- Expo screen
---

## One service, two working environments

The web panel and phone application needed to use the same operational data. On the web, there was room for administration. On a phone, navigation and forms had to work in a much smaller space.

## Sharing the service

I paired the Laravel and Inertia administration panel with a React Native client built using Expo. I used TanStack Query and form tooling on mobile to handle server data and user input.

The work gave me a concrete way to think about reuse. The two clients can share a backend contract while each keeps navigation that suits its screen.
