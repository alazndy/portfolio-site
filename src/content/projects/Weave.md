---
image: "/projects/Weave.webp"
title: "Weave"
category: "Hardware & Embedded"
area: "muhendislik"
status: "Active"
summary: "Sistem kablolama şemaları için bağımsız editör: ürün görsellerine port işaretle, çok sayfalı paftalarda bağla, pin haritası ve malzeme listesi al."
techStack: [React 19, TypeScript, Vite, Tailwind CSS 4, Radix UI, PDF.js, Electron, Capacitor]
github: https://github.com/alazndy/Weave
manuals:
  - title: "Weave README"
    href: "https://github.com/alazndy/Weave/blob/main/README.md"
    description: "Mimari, temel özellikler, geliştirme komutları ve test akışları."
    format: "Markdown"
gallery:
  - src: "/projects/Weave.webp"
    alt: "Weave şematik tasarım arayüzü"
    caption: "Çok sayfalı teknik çizimler için canvas tabanlı çalışma alanı."
---

## Genel Bakış

Weave, sistem kablolama şemaları için bağımsız bir editördür: bir ürünün fotoğrafını çeker ya da içe aktarırsın, bağlantı noktalarını (port) işaretlersin, ürünleri çok sayfalı çizim paftalarına yerleştirip birbirine bağlarsın. Çıktı; antet, pin haritası ve malzeme listesi (BOM) içeren bir montaj dokümanıdır.

Her şey yerelde çalışır: hesap, sunucu ve telemetri yoktur.

## Özellikler

- **Ürün editörü:** Görsel veya PDF içe aktarma; yön, konnektör tipi, gerilim, akım ve güç bilgili portlar.
- **Kütüphaneler:** Birden fazla yerel ürün kütüphanesi, JSON içe/dışa aktarma.
- **Canvas:** Izgara hizalama; eğri, düz ve dik kablolar; cihaz etrafından otomatik rotalama.
- **Paftalar:** Antetli A3/A4/A6 sayfalar, yatay veya dikey.
- **3D ve teknik resim:** STEP modelleri açma, görünüş, kesit, ölçülendirme ve DXF dışa aktarma.
- **Dışa aktarma:** PNG, CSV BOM ve pin haritası.
- **AI (isteğe bağlı):** Kendi Google Gemini anahtarınla şema inceleme ve görselden BOM çıkarma.

## Teknik Yapı

React 19, TypeScript ve Vite. Masaüstü için Electron, mobil paketleme için Capacitor.

## Durum

Aktif geliştirme (alfa).
