---
title: SuwaLink
field: Web platforms
role: Team lead, architect and developer, University of Colombo
year: '2025'
scope: Best Project in our course. I wrote 146 of 227 commits. The team built over 120 automated tests.
stack:
  Process prescription requests: ["Java", "Spring Boot"]
  Version the pharmacy schema: ["MySQL", "Liquibase"]
  Compare pharmacy replies: ["React", "TypeScript"]
  Serve the app over HTTPS: ["Docker", "Caddy"]
summary: A professor had to call pharmacies one by one to find a medicine. We built SuwaLink so patients can send one request to nearby pharmacies, compare prices and reserve a pickup.
mockup: browser
address: suwalink.lk · spring boot + react + caddy
cover: /media/suwa.webp
flow:
- Search or upload prescription
- Nearby pharmacies quote stock
- Reserve pickup code
highlights:
- Won Best Project in the course after solving a professor's real prescription-search bottleneck; commercialization now planned.
- Authored the full database schema, flowcharts, and event diagrams in Excalidraw to keep the entire engineering team aligned.
- Delivered 146 of 227 commits with 120+ automated tests across Spring Boot, Liquibase, MySQL, React/TypeScript, and Docker + Caddy HTTPS.
media:
- file: suwa
  label: Patient Search
  alt: SuwaLink Sri Lankan medicine search and prescription upload platform.
---

## Start with the reply

A search result can tell someone that a medicine exists. The person standing with a prescription needs to know where it is available, what it costs and whether they can collect it. We designed the experience around the pharmacy’s response.

Patients can search by name or send a prescription request. Pharmacies respond with availability and pricing, so a patient can compare offers and reserve medicine for pickup.

## Giving the team a shared map

I drew the database schema, component relationships and event diagrams in Excalidraw. A prescription request, a pharmacy reply and a reservation are distinct steps. Mapping them out gave us something specific to refer to when two people had different interpretations of a feature.

I coordinated the team and wrote application code. We used Spring Boot, Liquibase and MySQL behind a React and TypeScript client. I handled containerized deployment with Docker and Caddy.

## What we delivered

Our course project included over 120 automated tests across the application. I contributed 146 of the team’s 227 commits. The award recognized the group’s work. The part I’d use again is the event diagram, because it let us settle questions about behavior before we split the implementation.
