---
title: "SPACE-V2 / SHIRE"
field: "Web platforms"
role: "Primary engineer · Think Tank Technologies"
stack: "NestJS · TypeScript · WebRTC · React"
summary: "A virtual office where walking an avatar toward a colleague brings them into a conversation."
media: [{"file":"shire","alt":"The SHIRE sign-in screen running locally."}]
---

## Making distance meaningful

In a two-dimensional office, movement changes who can hear and see whom. That makes a position update a communications event as well as a change to a drawing.

## A second backend

The first implementation used Fastify directly. As proximity voice and video, chat and a shared whiteboard came together, I moved the backend into NestJS modules. That gave the real-time features clearer boundaries while retaining a browser client.

I prepared Docker Compose and PM2 configurations and contributed across both versions. The biggest design constraint was keeping the social meaning of distance consistent across the map and the call.
