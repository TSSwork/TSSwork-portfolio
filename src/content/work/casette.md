---
title: "Casette AI"
field: "AI & data"
role: "Primary engineer · Think Tank Technologies"
stack: "Laravel · PostgreSQL · pgvector · Ollama"
summary: "A support assistant in English, Sinhala and Tamil, built around two limits I could measure directly — prompt size and memory on a shared server."
media: [{"file": "widget", "alt": "The widget editor previews a customer\u2019s chat window as its appearance changes."}, {"file": "knowledge", "alt": "The knowledge dashboard lists uploaded documents and their indexing status."}]
---

## Starting with free models

At first we had no budget for a hosted retrieval service or paid model calls. Sending a whole knowledge base with every question would consume the limited prompt budget. I built the retrieval pipeline so each answer could start with a small set of relevant passages.

I split each organization’s documents into chunks, created embeddings locally with Ollama and used pgvector in PostgreSQL to find the closest matches within that organization. The question became how much context each answer actually needed.

## Two different costs

Once paid models became available, I kept routine questions on the free path and routed harder requests to paid inference. Hosting embeddings ourselves introduced a different trade-off. Keeping the model loaded helps with the next request, but occupies memory that the web application and queue workers also need.

I added a control for how long the embedding model stays resident. That gave the operator a way to tune memory use alongside the other services on the same VPS.

## When a person needs to step in

I built a WordPress widget, live conversations through Reverb and a handoff to human agents. Custom Model Context Protocol integrations connected the assistant to customer tools. The platform grew to 38 migrations and 85 automated tests. For me, the important design decision was giving the operator control over both the inference path and the point where a person takes over.
