---
title: "RodentCam"
field: "Electronics"
role: "University research collaboration · SENTINEL-RAT"
stack: "Raspberry Pi 4 · Linux · Go"
summary: "A way to prepare and check a field camera without a monitor or keyboard attached to the device."
media: [{"file": "rodentcam", "alt": "The local interface for choosing between hardware diagnostics and the camera dashboard, shown without a connected device."}]
---

## Before the hardware arrives

I worked with classmates and a German university research group on the software for a remote camera and sensor unit. Hardware delivery was still pending, so the work we could move forward was provisioning and diagnosis.

## From a blank card to a browser

We built tooling to flash a microSD card, configure a headless Raspberry Pi 4 and expose hardware diagnostics through a browser. A person checking a unit can use that console instead of setting up a local display.

My contribution covered 29 of 78 commits. The software work gives us a repeatable starting point for integration. Verifying the complete assembly in the field still depends on the arriving components.
