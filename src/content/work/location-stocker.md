---
title: Location Stocker
field: Web platforms
role: Sole full-stack developer, Think Tank Technologies
year: 2024–2025
scope: 417 commits, 51 migrations and 39 controllers.
stack:
  Manage location records: ["Laravel"]
  Store the photo catalogue: ["MySQL"]
  Select photos for clients: ["React"]
  Queue background work: ["Redis"]
summary: Film scouts can upload 100 photos at once, filter locations by city and send clients a PDF shortlist. I built the React interface and Laravel backend.
mockup: browser
address: locationstocker.com · laravel + react + redis
cover: /media/location.webp
flow:
- 100-file batch ingest
- Geo-filter archive
- Assemble lookbook
- Export client PDF
highlights:
- 'Owned the entire product solo: React UI, 51 database migrations, 39 Laravel controllers, Redis queues, and bare-SSH production deployment.'
- Supported 100-file photo batches, country/state/city geographic search, team invitations, guided user tours, and client PDF lookbook exports.
media:
- file: location
  label: Landing
  alt: Location Stocker dark cinematic landing page offering routes to Locations and Look Book PDF tools.
---

## From a gallery to a shortlist

A scout comes back with many photographs of one location. A client needs a small selection of places they can compare. I built the catalogue around the relationship between a place, its photographs and the company branch managing it.

## Two ways through the same collection

I supported batches of up to 100 files and geographic filtering by country, state and city. Staff can invite colleagues into their company workspace, assemble a selection in the editor and generate a PDF. Guided tours walk new users through creating and editing a lookbook.

I handled the interface, 51 database migrations, 39 controllers and production release. The PDF gave clients a portable result while the team retained a searchable library for the next brief.
