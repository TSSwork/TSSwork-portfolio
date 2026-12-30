---
title: An HTTP server in Rust
field: Systems
role: Systems programming, CodeCrafters exercise
year: '2025'
scope: A local HTTP/1.1 server built on a TCP listener.
stack:
  Write the listener: ["Rust"]
  Accept local connections: ["TCP"]
  Format the response: ["HTTP/1.1"]
summary: I wrote a TCP listener in Rust to see what a browser receives. It sends a minimal HTTP/1.1 response and keeps listening after connection errors.
mockup: terminal
address: rust-http-server · std::net::TcpListener
cover: /prints/schematic-http.svg
flow:
- Accept a connection
- Write the status line
- Terminate the headers
---

## Starting below a framework

I wanted to see what a browser receives when a server succeeds. The smallest useful experiment was a listener on a local port and a response I could read byte by byte.

## One response

I bound a Rust TCP listener to the loopback interface and wrote an HTTP/1.1 success status followed by the blank line that ends the headers. The listener logs connection errors and continues accepting connections.

This early exercise returns the same empty success response for every connection. That narrow behavior made it clear where a socket ends and request parsing would need to begin.
