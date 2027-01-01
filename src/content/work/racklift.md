---
title: RackLift 5
field: Robotics
role: CAD and fabrication team member, University of Colombo
year: '2026'
scope: 15 CAD revisions and 89 printable parts for SLIoT.
stack:
  Check fork clearance: ["Parametric CAD"]
  Prepare print jobs: ["OrcaSlicer"]
  Print the parts: ["PETG"]
  Review 15 revisions: ["WebGL"]
summary: We checked a shelf-climbing robot's 240 mm fork reach in CAD. I helped design the assembly and prepared PETG parts for printing.
mockup: hardware
address: RackLift 5 · Stage 15 WebGL CAD Timeline
cover: /media/rack.webp
video:
  src: /media/racklift-demo.mp4
  poster: /media/racklift-demo-poster.webp
  caption: 3D motion demo of RackLift 5 showing the single-lock rail engagement, 90-degree corner rail transfer, and shelf-climbing forklift design.
flow:
- 15 iterative CAD stages
- Collision verification (+240 mm)
- Interactive WebGL review
- Hardware build
highlights:
- Verified zero collisions across Home, +240 mm fork reach, ±90° dual-leg swivels, and Bay 0 → Bay 1 rail traverse.
- Built an interactive WebGL CAD timeline browser covering all 15 builds and 89 printable STL parts.
media:
- file: rack
  label: CAD Timeline
  alt: RackLift 5 interactive 15-stage WebGL timeline inspecting dual swivel climbing legs and 2-stage forklift carriage.
- file: rack-render
  label: Clean Render
  alt: Close-up 3D render of RackLift 5 vertical rail column and telescopic forklift compartment.
---

## Reaching a shelf

Our team’s design combines two different motions. The robot travels along the rack, then a fork has to reach out from the body to collect a load. We had to consider both motions when deciding where a component could fit.

## From CAD to a print bed

I worked with classmates on CAD and fabrication, preparing PETG parts in OrcaSlicer and contributing to the project proposal. The assembly view gave us a way to check how the fork fits among the climbing components before committing to a long print.

The project is still in development. I learned to distinguish the geometry that describes how a mechanism moves from the print orientation that makes each part practical to produce.
