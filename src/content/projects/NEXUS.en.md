---
image: "/projects/NEXUS.png"
title: NEXUS
category: Hardware & Embedded
area: muhendislik
status: Early
summary: "A local-first documentation platform for Windows and Android that combines Markdown notes, diagrams, a knowledge graph and optional cloud sync in one Flutter app."
techStack: [Flutter, Dart, Provider, SQLite, FTS5, Markdown, Google Drive API, GitHub API]
date: 2026-02-01
gallery:
  - src: "/projects/NEXUS.png"
    alt: "NEXUS documentation and diagram platform"
    caption: "A local-first workspace with a retro-industrial interface."
---

## Overview

NEXUS is a **local-first documentation and drawing platform** for Windows and Android. It manages Markdown notes, diagram files and knowledge links on the device; cloud sync is a separate integration layer.

## Basic Use

- **Workspace:** Open, create and save Markdown and `.diagram` files in a chosen folder.
- **Editor:** Split Markdown view, live preview, tabs, autosave and slash commands.
- **Knowledge network:** `[[wiki-link]]` links, backlinks and a knowledge graph built from your notes.
- **Diagrams:** Shapes, connectors, selection and alignment tools, minimap and PNG/PDF export.
- **Search:** Full-text search based on SQLite FTS5.

## Sync and Privacy

Files are kept in the local workspace first. The codebase contains Google Drive and GitHub sync services, separate from basic local use.

The workspace provider can attach an encryption service to file reads and writes when a password is given. This page does not claim a completed security certification.

## Status

Early stage. The local-first editor, file management, search, diagram and graph parts exist; sync and security layers are in development. No public APK or EXE is published.
