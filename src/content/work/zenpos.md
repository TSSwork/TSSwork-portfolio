---
title: ZenPOS Desktop
field: Desktop & mobile
role: Primary desktop developer, Think Tank Technologies
year: '2025'
scope: 62 commits. Direct receipt printing over ESC/POS.
stack:
  Print receipts at the till: ["C#", ".NET 8", "Avalonia"]
  Reuse store accounts and sales: ["Laravel", "Sanctum"]
summary: A retailer needed to print receipts directly at the till. I built an Avalonia desktop client that uses the existing Laravel sales API.
mockup: desktop
address: ZenPOS.Desktop · C# .NET 8 · Avalonia UI
cover: /media/zenpos-ui.webp
flow:
- Sanctum /api/v1 sync
- Avalonia M3 desktop till
- Direct USB thermal receipt
highlights:
- Unblocked stalled retail adoption when web browser print dialogs could not directly control store receipt printers.
- Reused the existing Laravel Sanctum /api/v1 backend so business logic stayed in one place while desktop handled local hardware.
- Also diagnosed and repaired a broken CI/CD deployment pipeline on the companion retail web SaaS.
media:
- file: zenpos-ui
  label: POS Terminal
  alt: ZenPOS Desktop Avalonia M3 Expressive checkout view reconstructed faithfully from PosView.axaml and Colors.axaml.
---

## The last step at the till

The team had built the sales system and the customer was already trying it. The browser’s print workflow didn’t give the till the direct control the retailer needed. Rebuilding the sales backend would have delayed a fix and introduced a second set of business rules.

## Reuse the sales API

I delivered a desktop client in C# and Avalonia, using the existing Laravel API and Sanctum authentication. The desktop could handle local printing while the web service remained responsible for store data.

I authored 62 commits on the desktop client and also fixed a CI/CD failure on the team’s web application. The lesson was to trace the transaction all the way to the physical receipt before calling checkout complete.
