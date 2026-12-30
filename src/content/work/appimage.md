---
title: AppImage Manager
field: Desktop & mobile
role: Independent developer
year: '2025'
scope: Installation, updates and removal without root access.
stack:
  Register desktop entries: ["Bash"]
  Install without root: ["Fedora", "Linux"]
summary: My Bash tool registers AppImages in the Linux desktop launcher and tracks which files to remove on uninstall. It runs without root access.
mockup: terminal
address: appimage-manager · bash · fedora/linux
cover: /media/appimage.webp
flow:
- Choose an AppImage
- Record its location
- Create a launcher entry
highlights:
- Manages rootless ~/Applications/ bundles, ~/.local/share/icons/, .desktop entries, and clean updates/removals on Wayland Linux.
media:
- file: appimage
  label: CLI Output
  alt: AppImage Manager terminal interface showing commands and cleanly registered desktop apps (Bruno, FreeCAD, Joplin).
---

## What happens after download?

An executable on disk is only part of a desktop installation. I wanted the launcher to find it, the correct icon to appear and an update to be manageable later.

## Remembering what changed

I gave each application its own directory and metadata, created desktop entries and added an optional command-line link. Using the user’s own application and icon directories keeps the process rootless.

The utility supports updates and removal as well as installation. Working backwards from uninstall was a practical way to decide which files the installer needed to remember.
