---
title: Home Energy Tracker
field: Systems
role: Backend developer
year: '2025'
scope: Separate user and device services.
stack:
  Separate accounts and devices: ["Java", "Spring Boot"]
  Store household records: ["MySQL"]
  Run the database locally: ["Docker Compose"]
summary: I used Spring Boot to explore how an energy tracker links household devices to the accounts that own them.
mockup: mat
address: home-energy-tracker · Spring Boot
cover: /prints/schematic-energy.svg
flow:
- User service
- Account relationship
- Device service
---

## Drawing a boundary

Device records and user accounts belong together in a household energy application, but they describe different things. I used that relationship to explore service boundaries.

## Two services to run

I worked with separate device and user services, SQL storage and a Docker Compose environment. Splitting the services makes their individual concerns easier to identify while adding a coordination step wherever the two need to agree.

The result is a backend experiment. It gave me a small example for weighing the cost of running two services against keeping the same responsibilities in one application.
