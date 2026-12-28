---
title: "SuwaLink"
field: "Web platforms"
role: "Team lead, architect and developer · University of Colombo"
stack: "Spring Boot · MySQL · React · Docker"
summary: "A professor’s difficulty finding a prescription became our course’s Best Project. We built a way to ask nearby pharmacies what they could supply before making the trip."
media: [{"file":"suwa","alt":"The local SuwaLink search page offers a choice of medicine name or location."}]
---

## Start with the reply

A search result can tell someone that a medicine exists. The person standing with a prescription needs to know where it is available, what it costs and whether they can collect it. We designed the experience around the pharmacy’s response.

Patients can search by name or send a prescription request. Pharmacies respond with availability and pricing, so a patient can compare offers and reserve medicine for pickup.

## Giving the team a shared map

I drew the database schema, component relationships and event diagrams in Excalidraw. A prescription request, a pharmacy reply and a reservation are distinct steps. Mapping them out gave us something specific to refer to when two people had different interpretations of a feature.

I coordinated the team and wrote application code. We used Spring Boot, Liquibase and MySQL behind a React and TypeScript client. I handled containerized deployment with Docker and Caddy.

## What we delivered

Our course project included over 120 automated tests across the application. I contributed 146 of the team’s 227 commits. The award recognized the group’s work. The part I’d use again is the event diagram, because it let us settle questions about behavior before we split the implementation.
