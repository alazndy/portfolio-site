---
image: "/projects/localhostmonitor.png"
title: "localhostmonitor"
category: "UI Altyapısı"
status: "Active"
summary: "Yerel süreçleri, portlarını ve CPU/bellek kullanımını gösteren, Tauri ile yazılmış masaüstü uygulaması."
techStack: ["Tauri", "Rust", "React 19", "Framer Motion"]
---

## Genel Bakış

localhostmonitor, Tauri (Rust) ve React ile yazılmış hafif bir masaüstü uygulamasıdır. Yerelde çalışan süreçleri ve kullandıkları portları gösterir.

## Özellikler

- CPU ve bellek kullanımı
- Süreç listesi: PID, ad, komut satırı ve bellek
- Sürecin dinlediği port (şu an yalnızca Windows)
- Seçilen süreci kapatma

## Geliştirme

```bash
pnpm install
pnpm tauri dev
pnpm tauri build
```
