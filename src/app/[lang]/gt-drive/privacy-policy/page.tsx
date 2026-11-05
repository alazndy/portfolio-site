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

const CONTACT_EMAIL = 'goktugturhan74@gmail.com';

const en: Copy = {
  back: 'Back to AlazLab',
  title: 'GT Drive Privacy Policy',
  updated: 'Last updated: November 5, 2026',
  intro:
    'GT Drive (com.alazndy.gtdrive) is a driving dashboard for Android: speed, map, OBD gauges, trips, maintenance and fuel tracking. It has no user accounts and no servers of its own. Almost everything it does happens on your device. This page lists the few things that leave your device, so you can decide for yourself.',
  summaryLabel: 'Summary:',
  summary:
    'Your trips, vehicles, maintenance records, fuel logs, parking location and settings stay on your device. The app has no analytics, no advertising and no crash reporting.',
  sections: [
    {
      heading: '1. What stays on your device',
      body:
        'Your vehicles, trips, routes, maintenance and fuel records, OBD readings, parking location, settings and any photos or text you scan are stored on your device only. GT Drive does not upload them anywhere. Notification content read for navigation (section 4) is processed in memory and is not stored or sent.',
    },
    {
      heading: '2. What leaves your device',
      body:
        'None of these services is given your name, email, phone number, contacts or messages, because the app has no account to attach them to. GT Drive contains no advertising or analytics SDKs.',
      head: ['Feature', 'Sent to', 'What is sent', 'When'],
      rows: [
        ['Map', 'Google Maps SDK (Google)', 'Data the Maps SDK collects to draw the map, such as location and device information', 'Only when the map is shown'],
        ['Route search', 'OSRM public routing server (router.project-osrm.org); the system geocoder for place names', 'The start and destination coordinates of the route you start, and the place text you search for (the system geocoder, normally Google, receives it)', 'Only when you start in-app navigation or search for a place'],
        ['Text recognition', 'Google Play services ML Kit', 'Text is recognized on the device; the SDK may send diagnostic and device identifiers', 'Only when you use a feature that reads text'],
      ],
    },
    {
      heading: '3. Location',
      body:
        'GT Drive uses your precise location for speed, the map, trip recording and remembering where you parked. While a trip is being recorded the app runs a foreground service with a visible notification so Android allows location access. Location is stored on your device and is sent off the device only as described in section 2. You can stop recording and revoke the permission in Android settings at any time.',
    },
    {
      heading: '4. Permissions and why they are requested',
      body: 'You can withdraw any permission in Android settings. The related feature stops working; the rest of the app continues to work.',
      head: ['Permission', 'Used for', 'Leaves the device?'],
      rows: [
        ['Location (fine and coarse), foreground service location', 'Speed, map, trip recording, remembering where you parked', 'Map and route search only, see section 2'],
        ['Bluetooth', 'Connecting to an OBD adapter and detecting your car\'s Bluetooth to save the parking spot', 'No'],
        ['Camera', 'Camera features and text scanning', 'No'],
        ['Phone (call)', 'Calling a contact you choose from the app', 'No'],
        ['Notifications', 'Showing the trip-recording notification', 'No'],
        ['Notification access', 'Reading the navigation notification of your navigation app (turn, distance, ETA) and now-playing media information to show them on the dashboard. Only these are used; other notifications are ignored and nothing is stored', 'No'],
        ['Internet and network state', 'Map tiles and route search', 'See section 2'],
      ],
    },
    {
      heading: '5. Children',
      body: 'GT Drive is not directed to children under 13 and does not knowingly collect data from them.',
    },
    {
      heading: '6. Retention and deletion',
      body:
        'We keep no user data on our own servers. Data on your device is removed when you uninstall the app or clear its storage. To ask about anything else, contact us using the address below.',
    },
    {
      heading: '7. Changes to this policy',
      body:
        'If we change how data is handled (for example when a paid plan or crash reporting is added), we will update this page and the date above before the change ships.',
    },
  ],
  contactHeading: 'Contact & Developer',
  contactBody: 'Developer: Göktuğ Turhan · Email: ',
};

const tr: Copy = {
  back: "AlazLab'a Dön",
  title: 'GT Drive Gizlilik Politikası',
  updated: 'Son güncelleme: 5 Kasım 2026',
  intro:
    "GT Drive (com.alazndy.gtdrive) Android için bir sürüş paneli uygulamasıdır: hız, harita, OBD göstergeleri, yolculuklar, bakım ve yakıt takibi. Kullanıcı hesabı ve kendi sunucusu yoktur. Yaptığı işin neredeyse tamamı cihazında gerçekleşir. Bu sayfa, cihazdan dışarı çıkan az sayıdaki şeyi listeler, böylece karar sen verirsin.",
  summaryLabel: 'Özet:',
  summary:
    'Yolculukların, araçların, bakım kayıtların, yakıt kayıtların, park konumun ve ayarların cihazında kalır. Uygulamada analitik, reklam ve çökme raporlama yoktur.',
  sections: [
    {
      heading: '1. Cihazında kalanlar',
      body:
        'Araçların, yolculukların, rotaların, bakım ve yakıt kayıtların, OBD okumaların, park konumun, ayarların ve taradığın fotoğraf ya da metinler yalnızca cihazında saklanır. GT Drive bunları hiçbir yere yüklemez. Navigasyon için okunan bildirim içeriği (bölüm 4) bellekte işlenir, saklanmaz ve gönderilmez.',
    },
    {
      heading: '2. Cihazından çıkanlar',
      body:
        'Bu servislerin hiçbirine adın, e-postan, telefon numaran, rehberin veya mesajların verilmez, çünkü uygulamanın bunları bağlayacağı bir hesabı yoktur. GT Drive reklam veya analitik SDK\'sı içermez.',
      head: ['Özellik', 'Gönderilen yer', 'Ne gönderilir', 'Ne zaman'],
      rows: [
        ['Harita', 'Google Maps SDK (Google)', 'Haritayı çizmek için Maps SDK\'sının topladığı veriler (konum, cihaz bilgisi gibi)', 'Yalnızca harita görünürken'],
        ['Rota arama', 'OSRM herkese açık rota sunucusu (router.project-osrm.org); yer adları için sistem geocoder\'ı', 'Başlattığın rotanın başlangıç ve varış koordinatları ile aradığın yer metni (sistem geocoder\'ı, genellikle Google, bunu alır)', 'Yalnızca uygulama içi navigasyon başlatır veya yer aratırsan'],
        ['Metin tanıma', 'Google Play hizmetleri ML Kit', 'Metin cihazda tanınır, SDK tanılama ve cihaz kimliği gönderebilir', 'Yalnızca metin okuyan bir özelliği kullanırsan'],
      ],
    },
    {
      heading: '3. Konum',
      body:
        'GT Drive hassas konumunu hız, harita, yolculuk kaydı ve park yerini hatırlamak için kullanır. Yolculuk kaydedilirken Android konum erişimine izin versin diye görünür bildirimli bir ön plan servisi çalışır. Konum cihazında saklanır ve yalnızca bölüm 2\'de anlatıldığı şekilde cihazdan çıkar. Kaydı istediğin zaman durdurabilir, izni Android ayarlarından geri alabilirsin.',
    },
    {
      heading: '4. İzinler ve neden istendikleri',
      body: 'Herhangi bir izni Android ayarlarından geri alabilirsin. İlgili özellik çalışmaz, uygulamanın geri kalanı çalışmaya devam eder.',
      head: ['İzin', 'Ne için', 'Cihazdan çıkar mı?'],
      rows: [
        ['Konum (hassas ve yaklaşık), ön plan servisi konumu', 'Hız, harita, yolculuk kaydı, park yerini hatırlama', 'Yalnızca harita ve rota arama, bkz. bölüm 2'],
        ['Bluetooth', "OBD adaptörüne bağlanma, aracın Bluetooth'unu algılayıp park yerini kaydetme", 'Hayır'],
        ['Kamera', 'Kamera özellikleri ve metin tarama', 'Hayır'],
        ['Telefon (arama)', 'Uygulamadan seçtiğin bir kişiyi arama', 'Hayır'],
        ['Bildirimler', 'Yolculuk kaydı bildirimini göstermek', 'Hayır'],
        ['Bildirim erişimi', 'Navigasyon uygulamanın bildirimini (dönüş, mesafe, varış süresi) ve şu an çalan medya bilgisini panelde göstermek. Yalnızca bunlar kullanılır, diğer bildirimler yok sayılır ve hiçbir şey saklanmaz', 'Hayır'],
        ['İnternet ve ağ durumu', 'Harita karoları ve rota arama', 'Bkz. bölüm 2'],
      ],
    },
    {
      heading: '5. Çocuklar',
      body: 'GT Drive 13 yaşın altındaki çocuklara yönelik değildir ve onlardan bilerek veri toplamaz.',
    },
    {
      heading: '6. Saklama ve silme',
      body:
        'Kendi sunucularımızda hiçbir kullanıcı verisi tutmayız. Cihazındaki veriler uygulamayı kaldırdığında ya da depolamasını temizlediğinde silinir. Başka bir konuda sormak için aşağıdaki adresle iletişime geç.',
    },
    {
      heading: '7. Bu politikadaki değişiklikler',
      body:
        'Veri işleme şeklimiz değişirse (örneğin ücretli plan veya çökme raporlama eklenirse) değişiklik yayına girmeden önce bu sayfayı ve yukarıdaki tarihi güncelleriz.',
    },
  ],
  contactHeading: 'İletişim ve Geliştirici',
  contactBody: 'Geliştirici: Göktuğ Turhan · E-posta: ',
};

const COPY: Record<string, Copy> = { en, tr };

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
