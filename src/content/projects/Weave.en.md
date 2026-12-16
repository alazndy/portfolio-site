---
image: "/projects/Weave.webp"
title: "Weave"
category: "Hardware & Embedded"
area: "muhendislik"
status: "Active"
summary: "A standalone editor for system cabling schematics: mark ports on product images, wire them on multi-page sheets and export a pin map and bill of materials."
techStack: [React 19, TypeScript, Vite, Tailwind CSS 4, Radix UI, PDF.js, Electron, Capacitor]
github: https://github.com/alazndy/Weave
manuals:
  - title: "Weave README"
    href: "https://github.com/alazndy/Weave/blob/main/README.md"
    description: "Architecture, main features, development commands and tests."
    format: "Markdown"
gallery:
  - src: "/projects/Weave.webp"
    alt: "Weave schematic design interface"
    caption: "A canvas workspace for multi-page technical drawings."
---

## Overview

Weave is a standalone editor for system cabling schematics: you photograph or import a product, mark its ports, then place products on multi-page drawing sheets and wire them together. The output is an installation document with a title block, a pin map and a bill of materials.

Everything runs locally: no account, no backend and no telemetry.

## Features

- **Product editor:** Import an image or PDF; ports with direction, connector type, voltage, current and power.
- **Libraries:** Several local product libraries with JSON import and export.
- **Canvas:** Grid snapping; curved, straight and orthogonal wires; auto-routing around devices.
- **Sheets:** A3/A4/A6 pages with a title block, portrait or landscape.
- **3D and drawings:** Open STEP models, create views, sections and dimensions, export DXF.
- **Exports:** PNG, CSV bill of materials and pin map.
- **AI (optional):** Schematic review and BOM extraction with your own Google Gemini key.

## Technology

React 19, TypeScript and Vite. Electron for desktop, Capacitor for mobile packaging.

## Status

Active development (alpha).
