---
title: Home Energy Tracker
field: Systems
role: Backend architecture experiment
ownership: Full-Stack Developer
year: '2025'
scale: ASP.NET Core · EF Core · React
stack: Java · Spring Boot · SQL · Docker Compose
summary: I split household devices and user accounts into separate Spring Boot services to study how they share ownership data.
mockup: mat
address: home-energy-tracker · asp.net core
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
