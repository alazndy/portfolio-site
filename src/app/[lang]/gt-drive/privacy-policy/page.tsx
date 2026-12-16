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
  "updated": "Last updated: November 5, 2026",
  "intro": "GT Drive (com.alazndy.gtdrive) is an Android driving dashboard with maps, route guidance, OBD gauges, trips, vehicle maintenance and fuel records. There are no user accounts or developer-operated data servers. Some online features send data to external service providers as described below.",
  "summaryLabel": "Summary:",
  "summary": "Vehicle and trip records are stored locally. There are no ads, in-app purchases or developer-operated analytics and crash-reporting services in this version. Maps and text-recognition SDKs can collect their own usage, diagnostic and identifier data.",
  "sections": [
    {
      "heading": "1. Local records and optional sharing",
      "body": "Vehicles, trips, routes, OBD readings, fuel and maintenance records, parking records and settings are stored on your device. Receipt images and recognized text are processed on the device. GT Drive does not automatically upload these local records to its own server. If you choose an Android share action, the generated file and any route or record information it contains are passed to the app or recipient you select. Copies shared this way are outside GT Drive storage."
    },
    {
      "heading": "2. External services and transmitted data",
      "body": "Sending data off the device counts as collection even when the developer does not receive it. External providers can receive IP addresses and request information. Avoid entering private information in place searches. Network requests occur only when the related feature or SDK is used; SDK diagnostics are distinct from your local vehicle records.",
      "head": [
        "Feature",
        "Recipient",
        "Data and purpose",
        "When"
      ],
      "rows": [
        [
          "Map",
          "Google Maps SDK (Google)",
          "Location and map-camera requests needed to display the map; SDK identifiers, device/app metadata, IP address, map interactions and SDK crash/diagnostic metrics may be processed for operation, diagnostics and service improvement.",
          "When maps and their SDK are used"
        ],
        [
          "Place search",
          "Nominatim public service (nominatim.openstreetmap.org); device system geocoder provider",
          "Search text and, when available, a search area derived from the current location to find and rank destinations.",
          "When you search for or resolve a place"
        ],
        [
          "Route calculation",
          "OSRM public server (router.project-osrm.org)",
          "Origin and destination coordinates to calculate driving routes, including recalculation after a deviation.",
          "When you start navigation or a route is recalculated"
        ],
        [
          "Street and parking addresses",
          "Device system geocoder provider",
          "Current or parking coordinates to obtain a readable address. The geocoder provider depends on the device.",
          "When the dashboard resolves an address or a parking location is saved"
        ],
        [
          "Receipt text recognition",
          "Google Play services ML Kit",
          "Images and text are recognized on-device. The SDK can transmit device/app information, installation or device identifiers, performance/error metrics and feature-use events for diagnostics and usage analytics.",
          "When text recognition and its SDK are used"
        ]
      ]
    },
    {
      "heading": "3. Location and foreground navigation",
      "body": "Location supports GPS speed, the map, trip tracking, route progress and parking features. Precise or approximate location depends on the permission you grant; some features need precise fixes. A location foreground service is started for route navigation initiated by you and shows an ongoing navigation notification with a Stop action. This statement does not mean every trip record is maintained by that service. You can stop navigation and revoke location permission in Android settings. Coordinates may leave the device for the online services in section 2."
    },
    {
      "heading": "4. Permissions and notification access",
      "body": "Permissions can be denied or revoked in Android settings. The related feature may stop working. No account or sign-in is required.",
      "head": [
        "Permission",
        "Purpose",
        "Handling"
      ],
      "rows": [
        [
          "Location; foreground service location",
          "Speed, map, trips, navigation and parking",
          "Local records plus transfers in section 2"
        ],
        [
          "Bluetooth connect/scan",
          "Find/connect to a compatible OBD adapter and recognize the configured vehicle Bluetooth connection",
          "OBD readings are processed locally"
        ],
        [
          "Camera",
          "Scan receipt text for fuel records",
          "On-device image recognition; SDK diagnostics are described above"
        ],
        [
          "Phone (call)",
          "Direct-call actions where available in the shared driving module",
          "This permission does not grant call-log or SMS access. This version does not upload telephone numbers or call history."
        ],
        [
          "Notifications",
          "Ongoing navigation and maintenance reminder notifications",
          "Shown on your device"
        ],
        [
          "Notification access",
          "Optionally read supported navigation notifications for turns, distance, arrival time and recognized traffic alerts",
          "The listener filters navigation app packages, ignores other notifications and processes navigation content in memory without uploading it or writing it to the app database. This standalone version does not read media notifications through this listener."
        ],
        [
          "Internet/network state",
          "Online maps, place/address lookup, route calculation and SDK communication",
          "Transfers are described in section 2"
        ]
      ]
    },
    {
      "heading": "5. Security, retention and deletion",
      "body": "OSRM and Nominatim requests use HTTPS. ML Kit documents HTTPS for its collected SDK data. System geocoder handling depends on the device provider; this policy does not promise verified encryption for every provider and device. GT Drive has no account or developer-operated remote user database to delete. Clear storage in Android Settings > Apps > GT Drive, or uninstall the app, to remove local app data. Individual records can be removed where the app provides deletion controls. Uninstalling does not delete exported files, recipient copies or external providers’ logs. Provider retention/deletion is governed by their policies; GT Drive does not promise a 90-day deletion period or a remote deletion service for those records. Contact us with privacy questions."
    },
    {
      "heading": "6. Intended audience",
      "body": "GT Drive is intended for adults aged 18 and over and is not directed to children. Configure the dashboard while parked and follow local road rules."
    },
    {
      "heading": "7. Changes",
      "body": "We will update this page and its date when the app’s data handling changes. The disclosures here apply to this version; external SDK behavior also depends on the versions and services used."
    }
  ],
  "contactHeading": "Contact & Developer",
  "contactBody": "Developer: Göktuğ Turhan · Email: "
};

const tr: Copy = {
  "back": "AlazLab’a Dön",
  "title": "GT Drive Gizlilik Politikası",
  "updated": "Son güncelleme: 5 Kasım 2026",
  "intro": "GT Drive (com.alazndy.gtdrive); harita, rota yönlendirmesi, OBD göstergeleri, yolculuk, araç bakımı ve yakıt kayıtları sunan bir Android sürüş panelidir. Kullanıcı hesabı ve geliştiricinin işlettiği veri sunucusu yoktur. Bazı çevrimiçi özellikler aşağıda açıklanan verileri dış hizmet sağlayıcılarına gönderir.",
  "summaryLabel": "Özet:",
  "summary": "Araç ve yolculuk kayıtları cihazda saklanır. Bu sürümde reklam, uygulama içi satın alma ve geliştirici tarafından işletilen analitik veya çökme raporlama hizmeti yoktur. Harita ve metin tanıma SDK’ları kendi kullanım, tanılama ve kimlik verilerini toplayabilir.",
  "sections": [
    {
      "heading": "1. Yerel kayıtlar ve isteğe bağlı paylaşım",
      "body": "Araçlar, yolculuklar, rotalar, OBD okumaları, yakıt ve bakım kayıtları, park kayıtları ve ayarlar cihazında tutulur. Fiş görselleri ve tanınan metinler cihazda işlenir. GT Drive bu yerel kayıtları kendi sunucusuna otomatik yüklemez. Android paylaşımını seçersen oluşturulan dosya ve içerdiği rota veya kayıt bilgileri seçtiğin uygulamaya ya da alıcıya iletilir. Bu şekilde paylaşılan kopyalar GT Drive depolamasının dışındadır."
    },
    {
      "heading": "2. Dış hizmetler ve aktarılan veriler",
      "body": "Verinin cihaz dışına gönderilmesi, geliştirici veriyi almasa da veri toplama sayılır. Dış hizmet sağlayıcıları IP adresini ve istek bilgilerini alabilir. Yer aramalarına özel bilgi yazmaktan kaçın. Ağ istekleri ilgili özellik veya SDK kullanılırken yapılır; SDK tanılaması yerel araç kayıtlarından ayrıdır.",
      "head": [
        "Özellik",
        "Alıcı",
        "Veri ve amaç",
        "Ne zaman"
      ],
      "rows": [
        [
          "Harita",
          "Google Maps SDK (Google)",
          "Haritayı göstermek için konum ve harita kamerası istekleri; SDK kimlikleri, cihaz/uygulama bilgileri, IP adresi, harita etkileşimleri ve SDK çökme/tanılama ölçümleri hizmetin çalışması, tanılama ve iyileştirme için işlenebilir.",
          "Harita ve SDK kullanıldığında"
        ],
        [
          "Yer arama",
          "Nominatim herkese açık hizmeti (nominatim.openstreetmap.org); cihazın sistem geocoder sağlayıcısı",
          "Hedefleri bulup sıralamak için arama metni ve varsa mevcut konumdan türetilen arama alanı.",
          "Yer arandığında veya adres çözümlendiğinde"
        ],
        [
          "Rota hesaplama",
          "OSRM herkese açık sunucusu (router.project-osrm.org)",
          "Sürüş rotasını ve rotadan sapma sonrası yeni rotayı hesaplamak için başlangıç ve hedef koordinatları.",
          "Navigasyon başlatıldığında veya rota yeniden hesaplandığında"
        ],
        [
          "Cadde ve park adresi",
          "Cihazın sistem geocoder sağlayıcısı",
          "Okunabilir adres elde etmek için mevcut veya park koordinatları. Sağlayıcı cihaza göre değişir.",
          "Panel adres çözümlerken veya park yeri kaydedilirken"
        ],
        [
          "Fişten metin tanıma",
          "Google Play hizmetleri ML Kit",
          "Görsel ve metin cihazda tanınır. SDK; tanılama ve kullanım analitiği için cihaz/uygulama bilgisi, kurulum veya cihaz kimliği, performans/hata ölçümleri ve özellik kullanım olayları gönderebilir.",
          "Metin tanıma ve SDK kullanıldığında"
        ]
      ]
    },
    {
      "heading": "3. Konum ve ön plan navigasyonu",
      "body": "Konum; GPS hızı, harita, yolculuk takibi, rota ilerlemesi ve park özellikleri için kullanılır. Verdiğin izne göre hassas veya yaklaşık konum kullanılabilir; bazı özellikler hassas konum gerektirir. Senin başlattığın rota navigasyonu için görünür navigasyon bildirimi ve Durdur eylemi sunan bir konum ön plan servisi başlatılır. Bu açıklama her yolculuk kaydının bu servis tarafından sürdürüldüğü anlamına gelmez. Navigasyonu durdurabilir, Android ayarlarından konum iznini kaldırabilirsin. Koordinatlar bölüm 2’deki çevrimiçi hizmetler için cihazdan çıkabilir."
    },
    {
      "heading": "4. İzinler ve bildirim erişimi",
      "body": "İzinleri reddedebilir veya Android ayarlarından kaldırabilirsin. İlgili özellik çalışmayabilir. Hesap veya giriş gerekmez.",
      "head": [
        "İzin",
        "Amaç",
        "İşleme"
      ],
      "rows": [
        [
          "Konum; ön plan servisi konumu",
          "Hız, harita, yolculuk, navigasyon ve park",
          "Yerel kayıtlar ve bölüm 2’deki aktarımlar"
        ],
        [
          "Bluetooth bağlantı/tarama",
          "Uyumlu OBD adaptörünü bulup bağlanma ve seçili araç Bluetooth bağlantısını tanıma",
          "OBD okumaları yerel işlenir"
        ],
        [
          "Kamera",
          "Yakıt kaydı için fiş metnini tarama",
          "Görsel cihazda tanınır; SDK tanılaması yukarıda açıklanır"
        ],
        [
          "Telefon (arama)",
          "Ortak sürüş modülünde sunulduğu durumlarda doğrudan arama eylemleri",
          "Bu izin arama günlüğü veya SMS erişimi vermez. Bu sürüm telefon numaralarını veya arama geçmişini yüklemez."
        ],
        [
          "Bildirimler",
          "Devam eden navigasyon ve bakım hatırlatmaları",
          "Cihazında gösterilir"
        ],
        [
          "Bildirim erişimi",
          "Desteklenen navigasyon bildirimlerinden dönüş, mesafe, varış zamanı ve tanınan trafik uyarılarını isteğe bağlı okuma",
          "Dinleyici navigasyon uygulama paketlerini filtreler, diğer bildirimleri yok sayar; yönlendirme içeriğini bellekte işler, yüklemez ve uygulama veritabanına yazmaz. Bu bağımsız sürüm, bu dinleyiciyle medya bildirimlerini okumaz."
        ],
        [
          "İnternet/ağ durumu",
          "Çevrimiçi harita, yer/adres arama, rota hesaplama ve SDK iletişimi",
          "Aktarımlar bölüm 2’de açıklanır"
        ]
      ]
    },
    {
      "heading": "5. Güvenlik, saklama ve silme",
      "body": "OSRM ve Nominatim istekleri HTTPS kullanır. ML Kit, topladığı SDK verileri için HTTPS kullandığını belgeler. Sistem geocoder işleyişi cihazın sağlayıcısına bağlıdır; bu politika her sağlayıcı ve cihaz için şifrelemenin doğrulandığını taahhüt etmez. GT Drive’da hesap veya silinecek, geliştirici tarafından işletilen uzak kullanıcı veritabanı yoktur. Yerel uygulama verilerini silmek için Android Ayarlar > Uygulamalar > GT Drive üzerinden depolamayı temizle veya uygulamayı kaldır. Uygulamada silme kontrolü sunulan kayıtlar ayrıca silinebilir. Kaldırma işlemi dışa aktarılan dosyaları, alıcı kopyalarını veya dış sağlayıcıların kayıtlarını silmez. Sağlayıcıların saklama ve silme işlemleri kendi politikalarına tabidir; GT Drive bu veriler için 90 günde silme veya uzaktan silme hizmeti taahhüt etmez. Gizlilik soruların için bize ulaşabilirsin."
    },
    {
      "heading": "6. Hedef kitle",
      "body": "GT Drive, 18 yaş ve üzeri yetişkinlere yöneliktir; çocukları hedeflemez. Paneli park halindeyken ayarla ve yerel trafik kurallarına uy."
    },
    {
      "heading": "7. Değişiklikler",
      "body": "Uygulamanın veri işleme şekli değiştiğinde bu sayfayı ve tarihini güncelleyeceğiz. Açıklamalar bu sürüm için geçerlidir; dış SDK davranışı kullanılan sürümlere ve hizmetlere de bağlıdır."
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
