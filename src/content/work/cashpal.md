---
title: CashPal
field: Desktop & mobile
role: Mobile developer
year: '2025'
scope: A signed Android APK.
stack:
  Record and review spending: ["React Native", "Expo"]
  Configure the Android build: ["Kotlin"]
summary: I built a React Native expense tracker and used Expo to package it for Android. Users can record a payment and review their spending in the same app.
mockup: mat
address: cashpal · offline sms expense parser
cover: /prints/schematic-mobile.svg
flow:
- Record spending
- Save an expense
- Review entries
---

## A phone-first record

An expense is easiest to capture close to the moment a person pays. I used the project to work through how a cross-platform interface meets the native Android application it runs inside.

## From interface to device

I built the mobile app with React Native and Expo and worked on its Kotlin configuration. The project combined expense tracking with the interface transitions that connect the entry and review screens.

A working mobile build gave me a clearer division between the behavior I could develop in shared components and the configuration I had to check on Android itself.
