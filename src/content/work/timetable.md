---
title: Exam timetable clashes
field: Web platforms
role: Full-stack developer
year: '2025'
scope: Checks for exam overlaps, room capacity and gaps between exams.
stack:
  Check for exam clashes: ["Express"]
  Show schedule conflicts: ["React"]
  Read exam and room records: ["SQL"]
  Run the services together: ["Docker Compose"]
summary: My Express backend checks for exam clashes, rooms that are too small and exams too close together. The React interface shows each conflict.
mockup: browser
address: uniadmin-pro · exam clash resolver
cover: /media/timetable.webp
flow:
- Check exam periods
- Compare room capacity
- Flag tight schedules
highlights:
- Separated direct time overlaps, room-capacity shortfalls, and tight same-day student exam gaps into actionable planner flags.
media:
- file: timetable
  label: Admin Gateway
  alt: UniAdmin Pro Exam Clash Resolver web application login and scheduling gateway.
---

## When two times don’t overlap

A pair of exams can fit neatly into separate slots and still create a difficult day for students. A room can also be free and too small for the class.

## Separate checks for separate decisions

I worked on a scheduling system that tests time intersections, room capacity and proximity within a day. The Express backend reads the scheduling data from SQL and the React interface presents the clashes.

Keeping the checks distinct gives a planner a reason to change the room, change the time or review a tight sequence. A single conflict flag would lose that distinction.
