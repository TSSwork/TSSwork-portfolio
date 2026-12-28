---
title: "UNISAGE"
field: "AI & data"
role: "Programme data and web development"
stack: "Python · Scrapy · Laravel · React"
summary: "A university programme directory backed by a pipeline that turns course pages into structured records."
flow: ["Programme pages", "Scrapy extraction", "Searchable records"]
---

## Making a programme searchable

Programme information starts as pages written for prospective students. A directory needs values it can search across institutions. A heading on one page can carry information that appears inside a paragraph on another.

## Keeping collection separate

I used Python and Scrapy to extract programme data into structured storage. The web application could then query those records through a Laravel backend and present the results in React.

Keeping page-specific parsing in the collector meant a change in a source layout could be handled there. That boundary was the most useful result of building the ingestion and directory work together.
