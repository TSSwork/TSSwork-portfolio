---
title: "Exam timetable clashes"
field: "Web platforms"
role: "University scheduling project"
stack: "Express · React · SQL · Docker Compose"
summary: "A timetable checker for overlapping examinations, unsuitable rooms and exams scheduled close together."
flow: ["Check exam periods", "Compare room capacity", "Flag tight schedules"]
---

## When two times don’t overlap

A pair of exams can fit neatly into separate slots and still create a difficult day for students. A room can also be free and too small for the class.

## Separate checks for separate decisions

I worked on a scheduling system that tests time intersections, room capacity and proximity within a day. The Express backend reads the scheduling data from SQL and the React interface presents the clashes.

Keeping the checks distinct gives a planner a reason to change the room, change the time or review a tight sequence. A single conflict flag would lose that distinction.
