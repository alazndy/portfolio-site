---
image: "/projects/localhostmonitor.png"
title: "localhostmonitor"
category: "UI Altyapısı"
status: "Active"
summary: "A lightweight desktop app built with Tauri that shows CPU, RAM, disk and network usage in real time."
techStack: ["Tauri", "Rust", "React 19", "Framer Motion"]
---

## Overview

localhostmonitor is a lightweight desktop application that monitors CPU, RAM, disk and network in real time. Tauri's Rust backend uses much less memory and disk space than Electron.

## Features

- Live CPU, RAM, disk and network metrics
- Rust backend through Tauri
- Animated interface with Framer Motion
- Tailwind CSS and lucide-react interface in TypeScript

## Development

```bash
pnpm install
pnpm tauri dev
pnpm tauri build
```
