---
title: EventFlow
field: Systems
role: Backend developer
year: '2025'
scope: One gateway and an authentication service connected through Kafka.
stack:
  Build the gateway and auth service: ["NestJS"]
  Send events between services: ["KafkaJS"]
  Run the broker locally: ["Docker"]
summary: I ran a Kafka broker in Docker to trace messages between a NestJS gateway and an authentication service.
mockup: mat
address: eventflow · kafka microservices
cover: /prints/schematic-eventflow.svg
flow:
- API gateway
- Kafka broker
- Authentication service
---

## Moving a call across a process boundary

A function call inside an application has an obvious caller. When a gateway and an authentication service run separately, communication has to be made explicit.

## Setting up the experiment

I used NestJS applications, KafkaJS and a containerized broker to explore how those services could exchange messages. Keeping the example to two services made the handoff easier to follow.

The experiment gave me a way to study the additional configuration that comes with independent services before applying that structure to a larger product.
