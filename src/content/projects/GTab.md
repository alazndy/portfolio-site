---
image: "/projects/GTab.png"
title: GTab
category: Browser Extensions
area: lab
status: Live
version: v4.3.0
summary: A highly customizable new tab page for Chrome with Google Tasks, Calendar, and Weather integration — all in a modular drag-and-drop grid.
techStack: [React 19, TypeScript, Vite, Chrome Extension Manifest V3, Google OAuth 2.0, Google Tasks API, Google Calendar API]
date: 2026-01-10
github: https://github.com/alazndy/GTab
live: https://chromewebstore.google.com/detail/gtab-ki%C5%9Fiselle%C5%9Ftirilebili/ablekgbicginadinndchdojklkojgbdb
gallery:
  - src: "/projects/GTab.png"
    alt: "GTab Chrome yeni sekme paneli önizlemesi"
    caption: "Modüler widget ızgarası ve kişiselleştirilebilir yeni sekme deneyimi."
---

## Genel Bakış

GTab, Chrome'un varsayılan yeni sekme sayfasını widget tabanlı, özelleştirilebilir bir panoyla değiştirir.

## Özellikler

- **Modüler ızgara:** Widget'ları sürükle-bırak ile taşı ve boyutlandır.
- **Google Tasks ve Calendar:** Görevlerin ve ajandan yeni sekmede.
- **Hava durumu:** Open-Meteo üzerinden.
- **Pomodoro ve hızlı notlar.**
- **Kısayollar:** Klasörler, gruplar ve anlık filtreleme.

## Veri ve Gizlilik

GTab'in kendi sunucusu yoktur. Ayarlar tarayıcıda saklanır; widget'lar veriyi doğrudan ilgili servisten (Google API'leri, hava ve finans servisleri) alır. Ayrıntı için gizlilik politikasına bak.

## Teknik Yapı

React 19, TypeScript ve Vite ile yazılmış bir Manifest V3 Chrome eklentisi.
