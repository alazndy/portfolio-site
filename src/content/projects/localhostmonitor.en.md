---
image: "/projects/localhostmonitor.png"
title: "localhostmonitor"
category: "UI Altyapısı"
status: "Active"
summary: "A Tauri desktop app that shows local processes, their ports and CPU and memory usage."
techStack: ["Tauri", "Rust", "React 19", "Framer Motion"]
---

## Overview

localhostmonitor is a lightweight desktop application written with Tauri (Rust) and React. It shows locally running processes and the ports they use.

## Features

- CPU and memory usage
- Process list: PID, name, command line and memory
- Port a process listens on (Windows only for now)
- Kill a selected process

## Development

```bash
pnpm install
pnpm tauri dev
pnpm tauri build
```
