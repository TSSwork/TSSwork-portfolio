---
title: Casette AI
field: AI & data
role: AI architect and full-stack lead, Think Tank Technologies
year: 2025–2026
scope: 274 commits and 85 automated tests.
stack:
  Hand off live chats: ["Laravel", "Reverb"]
  Build the agent console: ["React", "TypeScript"]
  Find relevant passages: ["PostgreSQL", "pgvector"]
  Embed documents locally: ["Ollama"]
summary: I used pgvector to select passages for a support assistant that answers in English, Sinhala and Tamil. Local embeddings kept costs down on a shared server.
mockup: browser
address: chatbot.momo.lk · trilingual rag + mcp
cover: /media/casette-landing.webp
flow:
- Chunk & embed (Ollama)
- Top-k pgvector retrieval
- Free-first / paid-fallback router
- Reverb live human handoff
highlights:
- Built manual RAG retrieval over PostgreSQL pgvector without paid SaaS wrappers—staying accurate within tight free-tier token windows.
- Implemented hybrid free-first / paid-fallback LLM routing so routine queries cost zero while complex prompts escalate seamlessly.
- Added an admin Ollama keep-alive RAM toggle so local embeddings coexist safely with Laravel and Redis workers on a shared VPS.
- Delivered English, Sinhala, and Tamil support, live Reverb WebSocket human handoff, WordPress embed widget, and custom client MCP integrations.
media:
- file: casette-landing
  label: Landing page
  alt: Casette by MoMo AI chatbot landing page — An AI Chatbot for WordPress That Knows Its Limits.
- file: widget
  label: Widget studio
  alt: Casette AI WordPress widget editor with live theme, avatar, and conversation preview.
- file: knowledge
  label: Knowledge base
  alt: Casette AI RAG knowledge panel syncing 41 WordPress pages and PDFs into PostgreSQL pgvector.
---

## Starting with free models

At first we had no budget for a hosted retrieval service or paid model calls. Sending a whole knowledge base with every question would consume the limited prompt budget. I built the retrieval pipeline so each answer could start with a small set of relevant passages.

I split each organization’s documents into chunks, created embeddings locally with Ollama and used pgvector in PostgreSQL to find the closest matches within that organization. The question became how much context each answer actually needed.

## Two different costs

Once paid models became available, I kept routine questions on the free path and routed harder requests to paid inference. Hosting embeddings ourselves introduced a different trade-off. Keeping the model loaded helps with the next request, but occupies memory that the web application and queue workers also need.

I added a control for how long the embedding model stays resident. That gave the operator a way to tune memory use alongside the other services on the same VPS.

## When a person needs to step in

I built a WordPress widget, live conversations through Reverb and a handoff to human agents. Custom Model Context Protocol integrations connected the assistant to customer systems.

Across 274 commits and 85 automated tests, the most useful habit was treating token size and server memory as parts of the design rather than afterthoughts.
