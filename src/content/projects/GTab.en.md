---
image: "/projects/GTab.png"
title: GTab
category: Browser Extensions
area: lab
status: Live
version: v4.3.0
summary: "A customizable new tab page for Chrome with Google Tasks, Calendar and weather widgets in a drag-and-drop grid."
techStack: [React 19, TypeScript, Vite, Chrome Extension Manifest V3, Google OAuth 2.0, Google Tasks API, Google Calendar API]
date: 2026-01-10
github: https://github.com/alazndy/GTab
live: https://chromewebstore.google.com/detail/gtab-ki%C5%9Fiselle%C5%9Ftirilebili/ablekgbicginadinndchdojklkojgbdb
gallery:
  - src: "/projects/GTab.png"
    alt: "GTab Chrome new tab dashboard preview"
    caption: "A modular widget grid for a personal new tab."
---

## Overview

GTab replaces Chrome's default new tab page with a customizable, widget-based dashboard.

## Features

- **Modular grid:** Move and resize widgets with drag and drop.
- **Google Tasks and Calendar:** Your tasks and agenda on the new tab.
- **Weather:** Data from Open-Meteo.
- **Pomodoro and quick notes.**
- **Shortcuts:** Folders, groups and instant filtering.

## Data and Privacy

GTab has no server of its own. Settings are stored in the browser; widgets fetch data directly from the services they use (Google APIs, weather and finance services). See the privacy policy for details.

## Technology

A Manifest V3 Chrome extension written in React 19, TypeScript and Vite.
