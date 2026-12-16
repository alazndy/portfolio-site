---
image: "/projects/cisemogrencitakip.png"
title: "cisem_ogrenci_takip"
category: "Diğer"
area: "lab"
status: "Active"
summary: "A web application for language schools: students, courses, enrolment, attendance, payments and messaging with per-institution isolation and role-based access."
techStack: [Next.js 16, React 19, TypeScript, Firebase Auth, Firestore, Zustand, Zod, Twilio, Resend, React PDF]
github: https://github.com/alazndy/cisem_ogrenci_takip
manuals:
  - title: "Cisem Öğrenci Takip README"
    href: "https://github.com/alazndy/cisem_ogrenci_takip/blob/main/README.md"
    description: "Modules, security approach, setup and deployment notes."
    format: "Markdown"
  - title: "Ortam Değişkenleri"
    href: "https://github.com/alazndy/cisem_ogrenci_takip/blob/main/docs/ENV_SETUP.md"
    description: "Environment setup for Firebase and messaging services."
    format: "Markdown"
gallery:
  - src: "/projects/cisemogrencitakip.png"
    alt: "Cisem student tracking dashboard"
    caption: "A dashboard that centralises language course operations, students and finance."
---

## Overview

cisem_ogrenci_takip is a Next.js application for the daily student and operations work of language schools. Dashboard, students, courses, enrolment, attendance, payments, messages and reports are in one panel.

## Main Modules

- **Students:** Create, edit, search and KVKK (Turkish data protection law) consent tracking.
- **Courses and enrolment:** Levels A1–C2, categories, enrolment status and automatic end date.
- **Attendance:** Daily records, course history and statistics.
- **Payments:** Pending and overdue payments, reminders and PDF reports.
- **Messages:** Integration layer for SMS, WhatsApp and e-mail templates.
- **Institutions:** Multi-tenant data isolation and role-based access.

## Security and Data

Firebase Auth and Firestore are the identity and data layer. Firestore rules isolate institutions; the API layer supports authentication, rate limiting and Zod validation. Run your own legal and operational checks before using real institution data.

## Status

Active development. The main pages exist; environment, access and data protection setup must be completed for real use. No public demo account or package is shared.
