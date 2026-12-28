---
title: RodentCam
field: Electronics
role: University research collaboration · SENTINEL-RAT
ownership: Systems & Provisioning Co-Lead
year: 2025–2026
scale: German Univ. Partner · Raspberry Pi 4
stack: Raspberry Pi 4 · Linux · Go
summary: A way to prepare and check a field camera without a monitor or keyboard attached to the device.
mockup: browser
address: rodentcam.local · raspberry pi 4 diagnostics
cover: /media/rodentcam.webp
flow:
- Headless microSD flash
- Pi 4 field boot
- Browser sensor diagnostics
- Automated upload queue
highlights:
- Co-engineered headless Raspberry Pi 4 provisioning and microSD imaging with classmates and a German university partner (final hardware awaiting shipment).
- Unified camera, GPS, SMS, temperature, AudioMoth, and Pi health checks behind one local browser portal.
media:
- file: rodentcam
  label: Diagnostics Portal
  alt: RodentCam Raspberry Pi 4 browser hub uniting the hardware diagnosis console and recorder dashboard.
---

## Before the hardware arrives

I worked with classmates and a German university research group on the software for a remote camera and sensor unit. Hardware delivery was still pending, so the work we could move forward was provisioning and diagnosis.

## From a blank card to a browser

We built tooling to flash a microSD card, configure a headless Raspberry Pi 4 and expose hardware diagnostics through a browser. A person checking a unit can use that console instead of setting up a local display.

My contribution covered 29 of 78 commits. The software work gives us a repeatable starting point for integration. Verifying the complete assembly in the field still depends on the arriving components.
