---
image: "/projects/UPH.webp"
title: "UPH"
category: "Diğer"
area: "muhendislik"
status: "Pending"
summary: "Unified Project Hub: project, task, risk, engineering change, budget and team workflows for the T-Ecosystem in one dashboard."
techStack: [Next.js 16, TypeScript, React, Zustand, Firebase Auth, Firestore, Firebase Storage, Recharts, Gantt Task React, Electron, Capacitor]
github: https://github.com/alazndy/UPH
manuals:
  - title: "UPH README"
    href: "https://github.com/alazndy/UPH/blob/main/README.md"
    description: "Setup, project management scope and basic commands."
    format: "Markdown"
  - title: "EVM Risk Notları"
    href: "https://github.com/alazndy/UPH/blob/main/wiki/RISK_EVM.md"
    description: "Repository wiki note on the RAID and earned value approach."
    format: "Markdown"
gallery:
  - src: "/projects/UPH.webp"
    alt: "UPH project management dashboard"
    caption: "One place to follow T-Ecosystem projects and operations."
---

## Overview

UPH (Unified Project Hub) is the project management and dashboard layer of the T-Ecosystem. It brings project status, tasks, risks, engineering changes and operational records into one interface.

## Main Modules

- **Projects and tasks:** Status, tasks, subtasks, comments and dates.
- **RAID log:** Risks, assumptions, issues and dependencies per project.
- **ECR/ECO:** Engineering change request and change order flows.
- **Performance:** Earned value metrics, charts and project health view.
- **Finance:** Budget, expense, invoice and PDF report flows.
- **Time and team:** Time entries per project and team coordination.
- **Integrations:** GitHub, Google Drive, ENV-I, Weave and T-SA.

## Technology

A Next.js App Router application in TypeScript, with Zustand for client state and Firebase Auth, Firestore and Storage for identity and data. Electron and Capacitor configurations support desktop and mobile packaging.

## Status

Pending. The modules above exist in the codebase; productisation and distribution are not finished. No public application package is published.
