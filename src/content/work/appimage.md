---
title: "AppImage Manager"
field: "Desktop & mobile"
role: "Independent Linux utility"
stack: "Bash · Fedora · Linux"
summary: "A small command-line tool for installing, updating and removing AppImages in a user account."
flow: ["Choose an AppImage", "Record its location", "Create a launcher entry"]
---

## What happens after download?

An executable on disk is only part of a desktop installation. I wanted the launcher to find it, the correct icon to appear and an update to be manageable later.

## Remembering what changed

I gave each application its own directory and metadata, created desktop entries and added an optional command-line link. Using the user’s own application and icon directories keeps the process rootless.

The utility supports updates and removal as well as installation. Working backwards from uninstall was a practical way to decide which files the installer needed to remember.
