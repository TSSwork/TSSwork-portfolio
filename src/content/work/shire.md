---
title: SPACE-V2 / SHIRE
field: Web platforms
role: Primary engineer and backend architect, Think Tank Technologies
year: '2025'
scope: 129 commits. I moved the backend from Fastify to NestJS.
stack:
  Separate real-time services: ["NestJS", "TypeScript"]
  Connect nearby teammates: ["WebRTC"]
  Display the shared office: ["React"]
summary: Walking up to a colleague in our virtual office starts a conversation. I moved the backend to NestJS as we added calls and a shared whiteboard.
mockup: browser
address: shire · 2d multiplayer virtual office
cover: /media/shire.webp
flow:
- Google SSO entry
- 2D spatial room
- Proximity voice & video
- Shared whiteboard
highlights:
- Architected proximity voice/video, chat, and shared whiteboard rooms across 129 commits.
- Migrated the real-time backend from Fastify to modular NestJS with production Docker and PM2 process configs.
media:
- file: shire
  label: Sign-In Gate
  alt: SHIRE / SPACE-V2 virtual office entry screen — 'A shared room for your team, always open'.
---

## Making distance meaningful

In a two-dimensional office, movement changes who can hear and see whom. That makes a position update a communications event as well as a change to a drawing.

## A second backend

The first implementation used Fastify directly. As proximity voice and video, chat and a shared whiteboard came together, I moved the backend into NestJS modules. That gave the real-time features clearer boundaries while retaining a browser client.

I prepared Docker Compose and PM2 configurations and contributed across both versions. The biggest design constraint was keeping the social meaning of distance consistent across the map and the call.
