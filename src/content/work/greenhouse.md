---
title: "Greenhouse"
field: "Web platforms"
role: "Primary engineer · Think Tank Technologies"
stack: "Laravel · React · TypeScript · MySQL · Redis"
summary: "A month after we started, I went to train the farm workers. Their questions changed the next five months of the project."
media: [{"file": "green_house", "alt": "The crop setup screen running locally with three sample crops."}]
---

## What the first brief missed

We delivered the first version against the owner’s description of the farm. During training, with the owner away, the people who would enter the records explained where our screens diverged from the work they did each day.

I took those differences back to the owner. Over several meetings, I worked with both sides to agree on what the software needed to record and how a worker would enter it. I redesigned the interface twice.

## A harvest can change after it’s recorded

Consider a worker correcting a harvest figure. Keeping only the new value would erase what the team had originally entered. I kept revisions alongside the harvest event so staff can follow the correction back to the earlier record.

That decision sits inside a larger model. A crop batch occupies greenhouse units, consumes supplies and produces harvests. The platform connects that work to inventory and billing, from seed and fertilizer through to an invoice. I used Laravel and MySQL for the records and React with Inertia for the screens.

## Six months on

The production system grew through more than 190 database migrations and 91 automated tests. I also handled its server setup and releases. The most useful design review happened on the farm. For a system like this, I want the person who enters the data in the first requirements meeting.
