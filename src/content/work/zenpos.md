---
title: "ZenPOS Desktop"
field: "Desktop & mobile"
role: "Primary desktop developer · Think Tank Technologies"
stack: "C# · .NET 8 · Avalonia · Laravel"
summary: "A retailer already had our web application. Direct receipt printing was holding up adoption."
flow: ["Sale in the Laravel API", "Avalonia desktop client", "Printed receipt"]
---

## The last step at the till

The team had built the sales system and the customer was already trying it. The browser’s print workflow didn’t give the till the direct control the retailer needed. Rebuilding the sales backend would have delayed a fix and introduced a second set of business rules.

## Reuse the sales API

I delivered a desktop client in C# and Avalonia, using the existing Laravel API and Sanctum authentication. The desktop could handle local printing while the web service remained responsible for store data.

I authored 62 commits on the desktop client and also fixed a CI/CD failure on the team’s web application. The lesson was to trace the transaction all the way to the physical receipt before calling checkout complete.
