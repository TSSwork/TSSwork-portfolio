---
title: Greenhouse
field: Web platforms
role: Primary engineer and acting tech lead, Think Tank Technologies
year: 2024–2025
scope: Over 600 commits, 190 database migrations and 91 Pest tests.
stack:
  Record harvest corrections: ["Laravel"]
  Keep earlier quantities: ["MySQL"]
  Build screens for the crew: ["React", "TypeScript"]
  Queue background jobs: ["Redis"]
summary: I went to train the greenhouse crew a month after we started. Their questions changed the next five months of work, including how we recorded harvest corrections.
mockup: browser
address: greenhouse-saas · laravel + react + redis
cover: /media/greenhouse-landing.webp
flow:
- Onsite worker training
- Owner–worker mediation
- 2× UX redesign
- Bare-SSH production rollout
highlights:
- Expanded an initial 1-month farm build into a 6-month multi-tenant production platform after uncovering real worker habits during onsite training.
- Mediated directly between the business owner and floor workers across multiple alignment sessions, redesigning the UX twice for non-technical daily use.
- Engineered 190+ database migrations, 91 automated Pest tests, Redis background queues, and bare-SSH Linux server hardening with TLS.
media:
- file: greenhouse-landing
  label: Platform
  alt: Greenhouse Labs agricultural SaaS landing page.
- file: green_house
  label: Crop Setup
  alt: Greenhouse multi-step crop setup table listing Tomato, Bell pepper, and Cucumber harvest schedules.
---

## What the first brief missed

We delivered the first version against the owner’s description of the farm. During training, with the owner away, the people who would enter the records explained where our screens diverged from the work they did each day.

I took those differences back to the owner. Over several meetings, I worked with both sides to agree on what the software needed to record and how a worker would enter it. I redesigned the interface twice.

## A harvest can change after it’s recorded

Consider a worker correcting a harvest figure. Keeping only the new value would erase what the team had originally entered. I kept revisions alongside the harvest event so staff can follow the correction back to the earlier record.

That decision sits inside a larger model. A crop batch occupies greenhouse units, consumes supplies and produces harvests. The platform connects that work to inventory and billing, from seed and fertilizer through to an invoice. I used Laravel and MySQL for the records and React with Inertia for the screens.

## Six months on

The production system grew through more than 190 database migrations and 91 automated tests. I also handled its server setup and releases. The most useful design review happened on the farm. For a system like this, I want the person who enters the data in the first requirements meeting.
