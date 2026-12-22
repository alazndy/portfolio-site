import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

export async function generateStaticParams() {
  return [{ lang: 'tr' }, { lang: 'en' }];
}

type Row = readonly string[];

interface Copy {
  back: string;
  title: string;
  updated: string;
  intro: string;
  summaryLabel: string;
  summary: string;
  sections: readonly {
    heading: string;
    body?: string;
    head?: Row;
    rows?: readonly Row[];
  }[];
  contactHeading: string;
  contactBody: string;
}

const CONTACT_EMAIL = 'gt@alazlab.com';

const en: Copy = {
  "back": "Back to AlazLab",
  "title": "GT Drive Privacy Policy",
  "updated": "Last updated: December 22, 2026",
  "intro": "GT-Drive (com.alazndy.gtdrive) is an Android driving dashboard. There are no accounts, no ads, no developer-operated server and no developer analytics or crash reporting.",
  "summaryLabel": "Summary:",
  "summary": "Your vehicle and trip records stay on your device. There are no ads, accounts, in-app purchases or developer-operated analytics and crash-reporting services. Maps and routes use Google services; the table below lists everything that leaves your device.",
  "sections": [
    {
      "heading": "1. Data that stays on your device",
      "body": "Vehicles, trips, saved routes, OBD readings, fuel and maintenance records, the parking position, fast-dial names and numbers, alert rules and settings. Android backup is turned off for the app."
    },
    {
      "heading": "2. Data that leaves your device",
      "head": [
        "When",
        "What",
        "Recipient"
      ],
      "rows": [
        [
          "The map is shown",
          "Location and map requests; the Maps SDK also sends identifiers, device information, IP address and diagnostics",
          "Google (Maps SDK)"
        ],
        [
          "A route is calculated",
          "Start and destination coordinates, app language, app package name and signing-certificate fingerprint",
          "Google (Routes API)"
        ],
        [
          "Google cannot answer (no key, daily limit, too frequent, error) or you choose OSRM",
          "Start and destination coordinates, IP address",
          "Public OSRM server (router.project-osrm.org)"
        ],
        [
          "You search for a place, or an address is shown for your position or parking spot",
          "The search text or coordinates",
          "The geocoding service of your phone (usually Google)"
        ],
        [
          "Text recognition is used",
          "The SDK sends usage and diagnostic data, not your image or its text",
          "Google (ML Kit)"
        ],
        [
          "You start navigation in another map app, or share a trip card, OBD log or export file",
          "What you chose to send",
          "The app or person you pick"
        ]
      ]
    },
    {
      "heading": "3. Permissions",
      "head": [
        "Permission",
        "Use"
      ],
      "rows": [
        [
          "Location",
          "speed, map, routes, trips and the parking position."
        ],
        [
          "Microphone",
          "only for the on-device music visualizer when the system audio signal is not available. Audio is processed in memory. It is never stored or sent. Voice recordings for custom alert sounds are made only when you record one, and stay on your device."
        ],
        [
          "Camera",
          "to scan a fuel receipt. The text is read on your device. The app does not upload the image."
        ],
        [
          "Bluetooth",
          "to connect to your OBD adapter and to recognize your car connection."
        ],
        [
          "Phone",
          "to call a fast-dial number when you tap it. The app does not read call logs or contacts."
        ],
        [
          "Notifications",
          "to show route guidance, the trip session and maintenance reminders."
        ],
        [
          "Notification access (optional)",
          "to read guidance from Google Maps and Waze notifications and to show and control the playing media. Other notifications are ignored. This data is not sent off the phone."
        ]
      ]
    },
    {
      "heading": "4. Transfer from GT Launcher",
      "body": "You can export vehicles, trips, fuel and maintenance records and the screen layout to a file, and import it. You choose the file. The app does not upload it."
    },
    {
      "heading": "5. Keeping and deleting data",
      "body": "Data stays until you delete records in the app, clear the app's storage in Android settings or uninstall it. Files you shared or exported are not deleted by this. External services follow their own retention rules."
    }
  ],
  "contactHeading": "Contact & Developer",
  "contactBody": "Developer: Göktuğ Turhan · Email: "
};

const tr: Copy = {
  "back": "AlazLab’a Dön",
  "title": "GT Drive Gizlilik Politikası",
  "updated": "Son güncelleme: 22 Aralık 2026",
  "intro": "GT-Drive (com.alazndy.gtdrive) bir Android sürüş panelidir. Hesap, reklam, geliştiriciye ait sunucu, analitik veya çökme raporlaması yoktur.",
  "summaryLabel": "Özet:",
  "summary": "Araç ve yolculuk kayıtların cihazında kalır. Reklam, hesap, uygulama içi satın alma, geliştiricinin işlettiği analitik veya çökme raporlama hizmeti yoktur. Harita ve rotalar Google hizmetlerini kullanır; cihazından çıkan her şey aşağıdaki tabloda listelenir.",
  "sections": [
    {
      "heading": "1. Cihazında kalan veriler",
      "body": "Araçlar, yolculuklar, kayıtlı rotalar, OBD ölçümleri, yakıt ve bakım kayıtları, park konumu, hızlı arama adları ve numaraları, uyarı kuralları ve ayarlar. Uygulama için Android yedeklemesi kapalıdır."
    },
    {
      "heading": "2. Cihazından çıkan veriler",
      "head": [
        "Ne zaman",
        "Ne gönderilir",
        "Alıcı"
      ],
      "rows": [
        [
          "Harita gösterilirken",
          "Konum ve harita istekleri; Maps SDK ayrıca kimlikler, cihaz bilgisi, IP adresi ve tanılama verisi gönderir",
          "Google (Maps SDK)"
        ],
        [
          "Rota hesaplanırken",
          "Başlangıç ve varış koordinatları, uygulama dili, uygulama paket adı ve imza sertifikası özeti",
          "Google (Routes API)"
        ],
        [
          "Google yanıt veremezse (anahtar yok, günlük sınır, çok sık istek, hata) veya OSRM seçersen",
          "Başlangıç ve varış koordinatları, IP adresi",
          "Herkese açık OSRM sunucusu (router.project-osrm.org)"
        ],
        [
          "Yer aradığında veya konumunun ya da park yerinin adresi gösterilirken",
          "Arama metni veya koordinatlar",
          "Telefonunun adres çözümleme hizmeti (genellikle Google)"
        ],
        [
          "Metin tanıma kullanılırken",
          "SDK kullanım ve tanılama verisi gönderir; görüntün veya metni gönderilmez",
          "Google (ML Kit)"
        ],
        [
          "Başka bir harita uygulamasında yol tarifi başlattığında veya yolculuk kartı, OBD kaydı ya da dışa aktarma dosyası paylaştığında",
          "Göndermeyi seçtiğin içerik",
          "Seçtiğin uygulama veya kişi"
        ]
      ]
    },
    {
      "heading": "3. İzinler",
      "head": [
        "İzin",
        "Kullanım"
      ],
      "rows": [
        [
          "Konum",
          "hız, harita, rota, yolculuk ve park konumu."
        ],
        [
          "Mikrofon",
          "yalnızca sistem ses sinyali alınamadığında cihaz üzerindeki müzik görselleştirici için. Ses bellekte işlenir; saklanmaz ve gönderilmez. Özel uyarı sesi için kayıt yalnızca sen kaydettiğinde yapılır ve cihazında kalır."
        ],
        [
          "Kamera",
          "yakıt fişi taramak için. Metin cihazında okunur; görüntü yüklenmez."
        ],
        [
          "Bluetooth",
          "OBD adaptörüne bağlanmak ve araç bağlantını tanımak için."
        ],
        [
          "Telefon",
          "hızlı arama numarasına dokunduğunda aramak için. Arama kayıtları ve rehber okunmaz."
        ],
        [
          "Bildirimler",
          "rota yönlendirmesi, yolculuk oturumu ve bakım hatırlatmaları için."
        ],
        [
          "Bildirim erişimi (isteğe bağlı)",
          "Google Haritalar ve Waze bildirimlerindeki yönlendirmeyi okumak, çalan medyayı göstermek ve yönetmek için. Diğer bildirimler yok sayılır. Bu veri telefondan gönderilmez."
        ]
      ]
    },
    {
      "heading": "4. GT Launcher'dan aktarım",
      "body": "Araçları, yolculukları, yakıt ve bakım kayıtlarını ve ekran düzenini dosyaya aktarabilir, dosyadan alabilirsin. Dosyayı sen seçersin; uygulama onu yüklemez."
    },
    {
      "heading": "5. Saklama ve silme",
      "body": "Veriler, uygulamada kayıtları silene, Android ayarlarından uygulama verisini temizleyene veya uygulamayı kaldırana kadar kalır. Paylaştığın veya dışa aktardığın dosyalar bununla silinmez. Dış hizmetler kendi saklama kurallarını uygular."
    }
  ],
  "contactHeading": "İletişim ve Geliştirici",
  "contactBody": "Geliştirici: Göktuğ Turhan · E-posta: "
};

const COPY: Record<string, Copy> = { en, tr };

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return { alternates: { canonical: `/${lang}/gt-drive/privacy-policy` } };
}

export default async function GTDrivePrivacyPolicy({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const copy = lang === 'en' ? en : COPY[lang] ?? tr;

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 max-w-4xl mx-auto animate-in fade-in duration-1000">
      <Link
        href={`/${lang}`}
        className="inline-flex items-center gap-2 text-muted-foreground hover:text-lcars-cyan transition-colors mb-10 text-xs font-mono tracking-widest uppercase"
      >
        <ArrowLeft className="w-4 h-4" />
        {copy.back}
      </Link>

      <div className="space-y-10">
        <header className="space-y-3">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-lcars-cyan" />
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter text-foreground">{copy.title}</h1>
          </div>
          <p className="text-muted-foreground font-mono text-xs tracking-widest uppercase">{copy.updated}</p>
        </header>

        <div className="glass p-6 sm:p-10 rounded-3xl border-border space-y-8 text-foreground/80 leading-relaxed bg-card shadow-lg">
          <section className="space-y-4">
            <p className="text-base text-foreground">{copy.intro}</p>
            <div className="bg-lcars-orange/10 border border-lcars-orange/30 rounded-2xl p-5 text-foreground/80 text-sm">
              <strong className="text-foreground">{copy.summaryLabel}</strong> {copy.summary}
            </div>
          </section>

          {copy.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-black text-lcars-orange uppercase tracking-tight flex items-center gap-3">
                <span className="w-1.5 h-6 bg-lcars-orange rounded-full" />
                {section.heading}
              </h2>
              {section.body && <p className="text-sm text-foreground/75">{section.body}</p>}
              {section.head && section.rows && (
                <div className="overflow-x-auto">
                  <table className="w-full text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-border">
                        {section.head.map((cell) => (
                          <th key={cell} className="text-left py-3 pr-4 text-foreground font-bold">{cell}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="text-foreground/70">
                      {section.rows.map((row) => (
                        <tr key={row[0]} className="border-b border-border/50 align-top">
                          {row.map((cell, index) => (
                            <td key={`${row[0]}-${index}`} className={index === 0 ? 'py-3 pr-4 font-semibold text-foreground' : 'py-3 pr-4'}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}

          <section className="space-y-3 pt-4 border-t border-border">
            <h2 className="text-lg font-bold text-foreground uppercase">{copy.contactHeading}</h2>
            <p className="text-sm text-muted-foreground">
              {copy.contactBody}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-lcars-cyan hover:underline">{CONTACT_EMAIL}</a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
