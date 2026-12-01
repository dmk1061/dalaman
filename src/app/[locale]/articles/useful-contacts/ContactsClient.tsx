"use client";

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import ContextualMonetizationBar from '@/app/components/ContextualMonetizationBar';
import {
  FaArrowRight,
  FaCheck,
  FaChevronDown,
  FaClock,
  FaCopy,
  FaExclamationTriangle,
  FaExternalLinkAlt,
  FaGlobe,
  FaLandmark,
  FaMapMarkerAlt,
  FaMobileAlt,
  FaNotesMedical,
  FaPhoneAlt,
  FaShieldAlt,
} from 'react-icons/fa';
import {
  CONSULATE_ENTRIES,
  CONTACTS_FAQS,
  EMERGENCY_LINES,
  ESSENTIAL_APPS,
  OFFICIAL_PORTALS,
  PHARMACY_DISTRICTS,
  resolveContactsLocale,
  type ConsulateRegionId,
  type LocaleCode,
  type PortalCategoryId,
} from '@/lib/contacts-hub';

interface ContactsUiCopy {
  emergEyebrow: string;
  emergTitle: string;
  emergSubtitle: string;
  callBtn: string;
  copyBtn: string;
  copiedBtn: string;
  intlBackupLabel: string;
  langLabel: string;
  roamingWarnTitle: string;
  roamingWarnBody: string;

  pharmEyebrow: string;
  pharmTitle: string;
  pharmSubtitle: string;
  pharmSelectPrompt: string;
  pharmOpenPrimary: string;
  pharmOpenEDevlet: string;
  pharmHoursTitle: string;
  pharmHoursBody: string;

  consEyebrow: string;
  consTitle: string;
  consSubtitle: string;
  consTabs: { id: ConsulateRegionId; label: string }[];
  whenToUseLabel: string;

  portalsEyebrow: string;
  portalsTitle: string;
  portalsSubtitle: string;
  portalFilters: { id: PortalCategoryId; label: string }[];
  visitPortalLabel: string;

  appsEyebrow: string;
  appsTitle: string;
  appsSubtitle: string;
  relatedTitle: string;
  relatedLinks: { href: string; label: string }[];

  faqTitle: string;
}

const UI_COPY: Record<LocaleCode, ContactsUiCopy> = {
  ru: {
    emergEyebrow: 'СРОЧНАЯ СВЯЗЬ 24/7 В ОДИН КЛИК',
    emergTitle: 'Экстренные и справочные линии Турции (проверено на 2026)',
    emergSubtitle:
      'Нажмите на телефон, чтобы позвонить, или скопируйте длинный международный номер — он выручит, если роуминговая SIM блокирует короткие трёхзначные коды.',
    callBtn: 'Позвонить',
    copyBtn: 'Скопировать',
    copiedBtn: 'Скопировано!',
    intlBackupLabel: 'Из роуминга / с зарубежной SIM:',
    langLabel: 'Языки:',
    roamingWarnTitle: 'Подсказка по роумингу: 112 vs 157/176',
    roamingWarnBody:
      'Единый номер 112 работает бесплатно даже без баланса и с любой зарубежной SIM. Но короткие коды Alo 176 и YİMER 157 в иностранном роуминге иногда не дозваниваются — используйте указанные полные городские номера формата +90 312 ...',

    pharmEyebrow: 'НОЧНЫЕ И ВОСКРЕСНЫЕ АПТЕКИ (NÖBETÇİ ECZANE)',
    pharmTitle: 'Где искать открытую аптеку ночью и в воскресенье',
    pharmSubtitle:
      'Выберите ваш город, чтобы получить прямую ссылку на официальный реестр. Обратите внимание на границу провинций: Каш и Калкан — это Анталья, а Фетхие, Даламан и Мармарис — Мугла.',
    pharmSelectPrompt: 'Выберите курорт или район:',
    pharmOpenPrimary: 'Открыть реестр палаты',
    pharmOpenEDevlet: 'Поиск по всей стране (e-Devlet)',
    pharmHoursTitle: 'График обычных аптек (Eczane) и правило витрины',
    pharmHoursBody:
      'Обычные аптеки работают Пн–Сб примерно с 08:30–09:00 до 19:00 и закрыты по воскресеньям и праздникам. Ночью и в выходные до 08:30 утра дежурит только одна-две Nöbetçi Eczane в районе. Ещё проще: подойдите к двери ЛЮБОЙ закрытой аптеки рядом — на её стекле или электронном табло по закону всегда горит адрес сегодняшней дежурной.',

    consEyebrow: 'ДИПЛОМАТИЧЕСКАЯ ПОМОЩЬ И ПРОВЕРКА ЛИЦЕНЗИЙ',
    consTitle: 'Консульства по странам, реестр турфирм TÜRSAB и дроны SHGM',
    consSubtitle:
      'Вкладка по умолчанию подобрана под язык страницы — при необходимости переключите на любую другую страну или турецкие ведомства.',
    consTabs: [
      { id: 'ru', label: 'РФ (Анталья / Анкара)' },
      { id: 'dach', label: 'DACH (DE / AT / CH)' },
      { id: 'en_intl', label: 'UK / US / CA / AU' },
      { id: 'tr_local', label: 'Проверки TÜRSAB и дроны' },
    ],
    whenToUseLabel: 'Когда обращаться:',

    portalsEyebrow: 'ТОЛЬКО НАСТОЯЩИЕ ДОМЕНЫ БЕЗ КЛОНОВ',
    portalsTitle: 'Официальные порталы: аэропорт DLM, шаттлы, налоги и ВНЖ',
    portalsSubtitle:
      'В турецком сегменте поиска много платных сайтов-посредников. Добавляйте в закладки только прямые адреса ниже.',
    portalFilters: [
      { id: 'all', label: 'Все 13 порталов' },
      { id: 'transport', label: 'Аэропорт и автобусы' },
      { id: 'gov', label: 'Госпорталы (.gov.tr)' },
      { id: 'culture_checks', label: 'Музеи, TÜRSAB и дроны' },
    ],
    visitPortalLabel: 'Перейти на сайт',

    appsEyebrow: 'УСТАНОВИТЬ ДО ВЫЛЕТА ПО WI-FI',
    appsTitle: '4 приложения, которые реально спасают в Даламане',
    appsSubtitle:
      'На перевалах между Гёчеком и Дальяном связь часто пропадает — подготовьте телефон заранее.',
    relatedTitle: 'Полезные гайды из раздела «Планирование»:',
    relatedLinks: [
      { href: '/articles/useful-tips', label: 'Безопасность и страховки' },
      { href: '/articles/airport-dalaman', label: 'Схема аэропорта DLM' },
      { href: '/articles/transport', label: 'Автобусы, долмуши и автовокзалы' },
      { href: '/articles/mobile-connection-and-internet-sim-cards', label: 'Связь, eSIM и 120 дней' },
      { href: '/articles/residency-permit', label: 'ВНЖ (İkamet) 2026' },
    ],

    faqTitle: 'Частые вопросы по экстренным ситуациям и ссылкам (FAQ)',
  },
  en: {
    emergEyebrow: 'ONE-TAP 24/7 EMERGENCY HOTLINES',
    emergTitle: 'Turkey’s Unified 112 & Official Traveler Helplines (2026)',
    emergSubtitle:
      'Tap any number to call directly or copy the full +90 international backup in case a foreign roaming SIM blocks three-digit short codes.',
    callBtn: 'Call now',
    copyBtn: 'Copy',
    copiedBtn: 'Copied!',
    intlBackupLabel: 'From roaming / overseas SIM:',
    langLabel: 'Languages:',
    roamingWarnTitle: 'Roaming dialing tip: 112 vs. 157 / 176',
    roamingWarnBody:
      '112 connects free on any Turkish tower even without airtime credit. By contrast, some foreign carriers block short codes like 176 or 157 while roaming — dial the full +90 312 ... numbers listed above if a short code fails.',

    pharmEyebrow: 'OVERNIGHT & SUNDAY DUTY PHARMACIES (NÖBETÇİ ECZANE)',
    pharmTitle: 'Where to Find an Open Pharmacy at 2 AM or on Sunday',
    pharmSubtitle:
      'Select your resort town below for the exact official registry. Watch the provincial border: Kaş and Kalkan sit inside Antalya Province, while Fethiye, Dalaman, and Marmaris belong to Muğla.',
    pharmSelectPrompt: 'Pick your coastal town:',
    pharmOpenPrimary: 'Open Official Chamber List',
    pharmOpenEDevlet: 'National Lookup (e-Devlet)',
    pharmHoursTitle: 'Normal Eczane Hours & The Illuminated Window Rule',
    pharmHoursBody:
      'Standard neighborhood pharmacies run Mon–Sat roughly 08:30–19:00 and close all day Sunday. After hours until 08:30 next morning, only rotating Nöbetçi Eczane stay staffed. Tip: walk up to ANY closed pharmacy nearby — by law, its doorway displays tonight’s active duty pharmacy address.',

    consEyebrow: 'EMBASSIES, CONSULATES & LICENSE CHECKS',
    consTitle: 'Consulates by Nationality, TÜRSAB Agency Checks & Drones',
    consSubtitle:
      'Switch tabs below to jump straight to UK/US/CA/AU missions, DACH consulates, Russian missions, or Turkish tourism & drone verification portals.',
    consTabs: [
      { id: 'en_intl', label: 'UK / US / CA / AU' },
      { id: 'dach', label: 'DACH (DE / AT / CH)' },
      { id: 'ru', label: 'RU (Antalya / Ankara)' },
      { id: 'tr_local', label: 'TÜRSAB & SHGM Drones' },
    ],
    whenToUseLabel: 'When to use:',

    portalsEyebrow: 'OFFICIAL DOMAINS ONLY — ZERO CLONE FEES',
    portalsTitle: 'Verified Portals: DLM Airport, Coaches, Taxes & Residency',
    portalsSubtitle:
      'Avoid commercial ad clones charging $150+ markups for free Turkish government forms or bus tickets.',
    portalFilters: [
      { id: 'all', label: 'All 13 Portals' },
      { id: 'transport', label: 'Airport & Buses' },
      { id: 'gov', label: 'Gov Portals (.gov.tr)' },
      { id: 'culture_checks', label: 'Museums, TÜRSAB & Drones' },
    ],
    visitPortalLabel: 'Open portal',

    appsEyebrow: 'DOWNLOAD ON WI-FI BEFORE BOARDING',
    appsTitle: '4 Phone Apps That Actually Help Around Dalaman',
    appsSubtitle:
      'Signal frequently drops on coastal passes between Göcek and Dalyan — prepare your handset early.',
    relatedTitle: 'Related Planning Hubs:',
    relatedLinks: [
      { href: '/articles/useful-tips', label: 'Safety & Insurance Rules' },
      { href: '/articles/airport-dalaman', label: 'DLM Airport Map & Taxis' },
      { href: '/articles/transport', label: 'Buses, Dolmuş & Stations' },
      { href: '/articles/mobile-connection-and-internet-sim-cards', label: 'eSIM & 120-Day BTK Rule' },
      { href: '/articles/residency-permit', label: '2026 Residency (İkamet)' },
    ],

    faqTitle: 'Emergency Numbers, Pharmacies & Official Links FAQ',
  },
  de: {
    emergEyebrow: 'NOTRUFE & HOTLINES 24/7 PER KLICK',
    emergTitle: 'Einheitlicher Notruf 112 & wichtige Service-Hotlines (2026)',
    emergSubtitle:
      'Tippen Sie zum Anrufen direkt auf die Nummer oder kopieren Sie die volle +90-Vorwahl für ausländische Roaming-SIMs.',
    callBtn: 'Anrufen',
    copyBtn: 'Kopieren',
    copiedBtn: 'Kopiert!',
    intlBackupLabel: 'Aus dem Roaming / mit DE-AT-CH-SIM:',
    langLabel: 'Sprachen:',
    roamingWarnTitle: 'Roaming-Hinweis: 112 vs. 157/176',
    roamingWarnBody:
      'Der Notruf 112 verbindet kostenlos über jedes türkische Netz, auch ohne Guthaben. Bei dreistelligen Kurzwahlen wie Alo 176 oder YİMER 157 blockieren manche Roaming-Provider — nutzen Sie dann einfach die vollen +90 312 ... Festnetznummern.',

    pharmEyebrow: 'NACHT- & SONNTAGSAPOTHEKEN (NÖBETÇİ ECZANE)',
    pharmTitle: 'So finden Sie nachts und sonntags sofort die geöffnete Apotheke',
    pharmSubtitle:
      'Wählen Sie Ihren Urlaubsort. Wichtig an der Provinzgrenze: Fethiye, Dalaman und Marmaris liegen in Muğla, während Kaş und Kalkan zur Provinz Antalya zählen.',
    pharmSelectPrompt: 'Urlaubsort wählen:',
    pharmOpenPrimary: 'Apothekerkammer öffnen',
    pharmOpenEDevlet: 'Landesweite Suche (e-Devlet)',
    pharmHoursTitle: 'Öffnungszeiten normaler Apotheken & Schaufenster-Regel',
    pharmHoursBody:
      'Normale Eczanen öffnen Mo–Sa ca. 08:30–19:00 Uhr und bleiben sonntags geschlossen. Nachts bis 08:30 Uhr hält pro Bezirk eine rotierende Nöbetçi Eczane Dienst. Praxis-Tipp: An der Tür jeder geschlossenen Apotheke leuchtet tagesaktuell die Adresse der nächsten offenen Nachtapotheke.',

    consEyebrow: 'KONSULATE (DE / AT / CH) & LIZENZPRÜFUNG',
    consTitle: 'Botschaften, Bereitschaftsnummern, TÜRSAB-Check & Drohnen',
    consSubtitle:
      'Standardmäßig für Reisende aus Deutschland, Österreich und der Schweiz vorausgewählt — jederzeit umschaltbar.',
    consTabs: [
      { id: 'dach', label: 'DACH (DE / AT / CH)' },
      { id: 'en_intl', label: 'UK / US / CA / AU' },
      { id: 'ru', label: 'RU (Antalya / Ankara)' },
      { id: 'tr_local', label: 'TÜRSAB & Drohnen (SHGM)' },
    ],
    whenToUseLabel: 'Wann zuständig:',

    portalsEyebrow: 'NUR ORIGINALE OHNE VERMITTLERGEBÜHR',
    portalsTitle: 'Offizielle Portale: Flughafen DLM, Busse, Steuern & İkamet',
    portalsSubtitle:
      'Vermeiden Sie teure Klon-Websites in den Suchanzeigen — speichern Sie nur diese verifizierten Domains.',
    portalFilters: [
      { id: 'all', label: 'Alle 13 Portale' },
      { id: 'transport', label: 'Flughafen & Fernbusse' },
      { id: 'gov', label: 'Behörden (.gov.tr)' },
      { id: 'culture_checks', label: 'Museen, TÜRSAB & Drohnen' },
    ],
    visitPortalLabel: 'Portal öffnen',

    appsEyebrow: 'VOR ABFLUG PER WLAN HERUNTERLADEN',
    appsTitle: '4 praktische Apps für Dalaman, Fethiye und Marmaris',
    appsSubtitle:
      'In Bergpässen zwischen Göcek und Dalyan bricht das Mobilfunknetz teils ab — Offline-Daten lohnen sich.',
    relatedTitle: 'Weitere Planungs-Guides:',
    relatedLinks: [
      { href: '/articles/useful-tips', label: 'Sicherheit & Krankenversicherung' },
      { href: '/articles/airport-dalaman', label: 'Flughafen DLM & Taxis' },
      { href: '/articles/transport', label: 'Busse, Dolmuş & Bahnhöfe' },
      { href: '/articles/mobile-connection-and-internet-sim-cards', label: 'eSIM & 120-Tage-Regel' },
      { href: '/articles/residency-permit', label: 'İkamet & Auswandern 2026' },
    ],

    faqTitle: 'Häufige Fragen zu Notruf, Apotheken & Portalen (FAQ)',
  },
  tr: {
    emergEyebrow: '7/24 TEK DOKUNUŞLA ACİL HATLAR',
    emergTitle: 'Türkiye Tek Acil Numara 112 ve Resmî Danışma Hatları (2026)',
    emergSubtitle:
      'Doğrudan aramak için numaraya dokunun veya yabancı hat kullanan misafirleriniz için tam +90 numarasını kopyalayın.',
    callBtn: 'Ara',
    copyBtn: 'Kopyala',
    copiedBtn: 'Kopyalandı!',
    intlBackupLabel: 'Yurt dışı hatlardan / Roaming:',
    langLabel: 'Dil desteği:',
    roamingWarnTitle: 'Yabancı SIM / Roaming ipucu: 112 ve 157/176',
    roamingWarnBody:
      '112 hattı kontörsüz veya yabancı SIM kartlı tüm cihazlardan ücretsiz bağlanır. Bazı yabancı operatörler 157 veya 176 gibi kısa kodlara izin vermediğinde yukarıdaki +90 312 ... tam numaralarını kullanın.',

    pharmEyebrow: 'GECE VE PAZAR NÖBETÇİ ECZANELER',
    pharmTitle: 'Gece Yarısı ve Pazar Günü Açık Nöbetçi Eczane Bulma',
    pharmSubtitle:
      'İlçenizi seçerek doğrudan resmî sorgulama ekranına gidin. İl sınırı uyarısı: Fethiye, Dalaman ve Marmaris Muğla ilindedir; Kaş ve Kalkan ise Antalya iline bağlıdır.',
    pharmSelectPrompt: 'Bölge veya ilçe seçin:',
    pharmOpenPrimary: 'Eczacı Odası Ekranını Aç',
    pharmOpenEDevlet: 'e-Devlet Üzerinden Sorgula',
    pharmHoursTitle: 'Normal Eczane Saatleri ve Vitrin Panosu Kuralı',
    pharmHoursBody:
      'Standart eczaneler Pzt–Cmt 08:30–19:00 arası çalışır, Pazar ve resmî tatillerde kapalıdır. Gece boyu ertesi sabah 08:30’a kadar yalnızca o gece atanan Nöbetçi Eczane açıktır; ayrıca herhangi bir kapalı eczanenin vitrinindeki ışıklı panoda nöbetçi adresi mutlaka yazar.',

    consEyebrow: 'KONSOLOSLUKLAR VE TÜRSAB / SHGM DOĞRULAMA',
    consTitle: 'Yabancı Misafirler İçin Konsolosluklar ve Resmî Denetim Bağlantıları',
    consSubtitle:
      'Yabancı eşiniz, akrabalarınız veya misafirleriniz için konsolosluk numaralarını ve TÜRSAB / drone doğrulama araçlarını sekmelerden seçin.',
    consTabs: [
      { id: 'tr_local', label: 'TÜRSAB & SHGM İHA' },
      { id: 'en_intl', label: 'UK / US / CA / AU' },
      { id: 'dach', label: 'DACH (DE / AT / CH)' },
      { id: 'ru', label: 'RU (Antalya / Ankara)' },
    ],
    whenToUseLabel: 'Kullanım amacı:',

    portalsEyebrow: 'TAKLİT SİTELERDEN UZAK RESMÎ ADRESLER',
    portalsTitle: 'Doğrulanmış Resmî Portallar: YDA Dalaman, Otobüs ve e-Devlet',
    portalsSubtitle:
      'Arama reklamlarındaki aracı veya sahte portallar yerine sadece aşağıdaki doğrudan bağlantıları kullanın.',
    portalFilters: [
      { id: 'all', label: 'Tüm 13 Bağlantı' },
      { id: 'transport', label: 'Havalimanı ve Otobüs' },
      { id: 'gov', label: 'Kamu ve e-Devlet (.gov.tr)' },
      { id: 'culture_checks', label: 'Müze, TÜRSAB ve İHA' },
    ],
    visitPortalLabel: 'Siteye git',

    appsEyebrow: 'YOLA ÇIKMADAN TELEFONDA BULUNSUN',
    appsTitle: 'Dalaman ve Çevresinde En Çok İşe Yarayan 4 Uygulama',
    appsSubtitle:
      'Göcek–Dalyan arasındaki orman yollarında ve Likya Yolu vadilerinde çekim gücü düşebilir.',
    relatedTitle: 'İlgili Planlama Rehberleri:',
    relatedLinks: [
      { href: '/articles/useful-tips', label: 'Güvenlik ve Seyahat Kuralları' },
      { href: '/articles/airport-dalaman', label: 'DLM Havalimanı ve Taksi' },
      { href: '/articles/transport', label: 'Otobüs, Dolmuş ve Otogarlar' },
      { href: '/articles/mobile-connection-and-internet-sim-cards', label: 'İnternet, eSIM ve 120 Gün' },
      { href: '/articles/residency-permit', label: '2026 İkamet İzni Rehberi' },
    ],

    faqTitle: 'Acil Hatlar, Eczaneler ve Resmî Portallar Hakkında SSS',
  },
};

function defaultConsulateTab(locale: LocaleCode): ConsulateRegionId {
  if (locale === 'ru') return 'ru';
  if (locale === 'de') return 'dach';
  if (locale === 'tr') return 'tr_local';
  return 'en_intl';
}

export default function ContactsClient({ locale }: { locale?: string }) {
  const activeLocale = resolveContactsLocale(locale);
  const t = UI_COPY[activeLocale];

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedDistrictId, setSelectedDistrictId] = useState<string>('dalaman');
  const [consulateTab, setConsulateTab] = useState<ConsulateRegionId>(
    defaultConsulateTab(activeLocale)
  );
  const [portalFilter, setPortalFilter] = useState<PortalCategoryId>('all');
  const [openFaq, setOpenFaq] = useState<string>(CONTACTS_FAQS[0].id);

  const activeDistrict = useMemo(
    () =>
      PHARMACY_DISTRICTS.find((d) => d.id === selectedDistrictId) || PHARMACY_DISTRICTS[0],
    [selectedDistrictId]
  );

  const visibleConsulates = useMemo(
    () => CONSULATE_ENTRIES.filter((entry) => entry.region === consulateTab),
    [consulateTab]
  );

  const visiblePortals = useMemo(
    () =>
      portalFilter === 'all'
        ? OFFICIAL_PORTALS
        : OFFICIAL_PORTALS.filter((p) => p.category === portalFilter),
    [portalFilter]
  );

  const handleCopy = async (id: string, value: string) => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(value);
        setCopiedId(id);
        setTimeout(() => {
          setCopiedId((current) => (current === id ? null : current));
        }, 1800);
      }
    } catch {
      // Clipboard API unavailable in non-HTTPS contexts; ignore quietly
    }
  };

  const emergencyHighlightClass = (highlight?: string) => {
    switch (highlight) {
      case 'rose':
        return 'border-rose-200 bg-gradient-to-br from-rose-50/80 to-white';
      case 'cyan':
        return 'border-cyan-200 bg-gradient-to-br from-cyan-50/70 to-white';
      case 'amber':
        return 'border-amber-200 bg-gradient-to-br from-amber-50/70 to-white';
      default:
        return 'border-slate-200 bg-white';
    }
  };

  return (
    <div className="space-y-12 md:space-y-16">
      {/* SECTION 1: 24/7 Emergency Lines */}
      <section
        id="emergency-lines"
        className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8"
      >
        <div className="max-w-3xl mb-6">
          <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest text-rose-600 mb-1.5">
            {t.emergEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            {t.emergTitle}
          </h2>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed">
            {t.emergSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
          {EMERGENCY_LINES.map((line) => {
            const isCopied = copiedId === line.id;
            return (
              <div
                key={line.id}
                className={`rounded-2xl border p-5 flex flex-col justify-between transition-shadow hover:shadow-md ${emergencyHighlightClass(
                  line.highlight
                )}`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-cyan-600 text-white">
                      {line.badge[activeLocale]}
                    </span>
                    <span className="text-xl md:text-2xl font-black tracking-tight text-slate-900">
                      {line.shortNumber}
                    </span>
                  </div>

                  <h3 className="text-base md:text-lg font-extrabold text-slate-900 mb-2">
                    {line.title[activeLocale]}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                    {line.description[activeLocale]}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-slate-200/80">
                  <div className="text-xs text-slate-600 space-y-1">
                    {line.intlDial !== line.shortNumber && (
                      <div>
                        <span className="font-bold text-slate-700">{t.intlBackupLabel} </span>
                        <code className="font-bold text-slate-900 bg-slate-100 px-1.5 py-0.5 rounded">
                          {line.intlDial}
                        </code>
                      </div>
                    )}
                    <div>
                      <span className="font-bold text-slate-700">{t.langLabel} </span>
                      <span>{line.languages[activeLocale]}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={line.telHref}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-extrabold transition-colors"
                    >
                      <FaPhoneAlt size={11} />
                      <span>
                        {t.callBtn} ({line.intlDial})
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopy(line.id, line.intlDial)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:border-slate-400 text-slate-700 text-xs font-bold transition-colors"
                    >
                      {isCopied ? (
                        <>
                          <FaCheck size={11} className="text-emerald-600" />
                          <span className="text-emerald-700">{t.copiedBtn}</span>
                        </>
                      ) : (
                        <>
                          <FaCopy size={11} className="text-slate-400" />
                          <span>{t.copyBtn}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3">
          <FaExclamationTriangle className="text-amber-600 shrink-0 mt-0.5" size={16} />
          <div className="text-xs sm:text-sm text-amber-950 leading-relaxed">
            <span className="font-extrabold block mb-0.5">{t.roamingWarnTitle}</span>
            {t.roamingWarnBody}
          </div>
        </div>
      </section>

      {/* SECTION 2: 24/7 Duty Pharmacies (Nöbetçi Eczane) */}
      <section
        id="duty-pharmacies"
        className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8"
      >
        <div className="max-w-3xl mb-6">
          <div className="flex items-center gap-2 text-emerald-700 text-xs font-extrabold uppercase tracking-widest mb-1.5">
            <FaNotesMedical size={12} />
            <span>{t.pharmEyebrow}</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            {t.pharmTitle}
          </h2>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed">
            {t.pharmSubtitle}
          </p>
        </div>

        <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">
          {t.pharmSelectPrompt}
        </p>

        {/* City Selector Pills */}
        <div className="flex flex-wrap gap-2 mb-6">
          {PHARMACY_DISTRICTS.map((dist) => {
            const active = dist.id === activeDistrict.id;
            return (
              <button
                key={dist.id}
                type="button"
                onClick={() => setSelectedDistrictId(dist.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold border transition-all ${
                  active
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-400 hover:bg-white'
                }`}
              >
                <FaMapMarkerAlt
                  size={11}
                  className={active ? 'text-emerald-200' : 'text-slate-400'}
                />
                <span>{dist.cityName[activeLocale]}</span>
              </button>
            );
          })}
        </div>

        {/* Active Pharmacy District Panel + Normal Hours Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div
            className={`lg:col-span-7 rounded-2xl border p-5 md:p-6 flex flex-col justify-between ${
              activeDistrict.province === 'antalya'
                ? 'bg-amber-50/70 border-amber-300'
                : 'bg-emerald-50/60 border-emerald-200'
            }`}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h3 className="text-xl font-extrabold text-slate-900">
                  {activeDistrict.cityName[activeLocale]}
                </h3>
                <span
                  className={`text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                    activeDistrict.province === 'antalya'
                      ? 'bg-amber-100 text-amber-900 border-amber-300'
                      : 'bg-emerald-100 text-emerald-900 border-emerald-300'
                  }`}
                >
                  {activeDistrict.provinceLabel[activeLocale]}
                </span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed mb-5">
                {activeDistrict.localNote[activeLocale]}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={activeDistrict.primaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition-colors"
              >
                <span>{activeDistrict.primaryLabel[activeLocale]}</span>
                <FaExternalLinkAlt size={10} />
              </a>
              <a
                href={activeDistrict.eDevletUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs font-extrabold transition-colors"
              >
                <span>{t.pharmOpenEDevlet}</span>
                <FaExternalLinkAlt size={10} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-sky-50/90 border border-sky-200/80 text-slate-900 p-5 md:p-6 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-emerald-700 text-xs font-extrabold uppercase tracking-wider mb-2">
              <FaClock size={12} />
              <span>{t.pharmHoursTitle}</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {t.pharmHoursBody}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: Consulates & Agency Verifications */}
      <section
        id="consulates"
        className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8"
      >
        <div className="max-w-3xl mb-6">
          <div className="flex items-center gap-2 text-cyan-700 text-xs font-extrabold uppercase tracking-widest mb-1.5">
            <FaLandmark size={12} />
            <span>{t.consEyebrow}</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            {t.consTitle}
          </h2>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed">
            {t.consSubtitle}
          </p>
        </div>

        {/* Region Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {t.consTabs.map((tab) => {
            const active = tab.id === consulateTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setConsulateTab(tab.id)}
                className={`px-4 py-2.5 rounded-xl text-xs font-extrabold border transition-all ${
                  active
                    ? 'bg-cyan-600 text-white border-cyan-600 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-cyan-400 hover:bg-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleConsulates.map((entry) => (
            <div
              key={entry.id}
              className="rounded-2xl bg-slate-50/70 border border-slate-200 p-5 flex flex-col justify-between hover:border-cyan-300 hover:bg-white transition-colors"
            >
              <div>
                <h3 className="text-base font-extrabold text-slate-900 mb-2 leading-snug">
                  {entry.name[activeLocale]}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  {entry.jurisdiction[activeLocale]}
                </p>

                {entry.addressOrEmail && (
                  <p className="text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-xl p-2.5 mb-3 break-words">
                    {entry.addressOrEmail[activeLocale]}
                  </p>
                )}

                {entry.phones.length > 0 && (
                  <div className="space-y-2 mb-4">
                    {entry.phones.map((phone, i) => (
                      <a
                        key={i}
                        href={phone.telHref}
                        className="flex items-center justify-between gap-2 rounded-xl bg-white border border-slate-200 hover:border-cyan-400 px-3 py-2 text-xs transition-colors"
                      >
                        <span className="font-bold text-slate-600">
                          {phone.label[activeLocale]}
                        </span>
                        <span className="font-extrabold text-cyan-800 whitespace-nowrap">
                          {phone.display}
                        </span>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-3 pt-3 border-t border-slate-200/80">
                <p className="text-xs text-slate-600 leading-relaxed">
                  <span className="font-extrabold text-slate-800">{t.whenToUseLabel} </span>
                  {entry.whenToUse[activeLocale]}
                </p>
                {entry.websiteUrl && (
                  <a
                    href={entry.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-cyan-700 hover:text-cyan-900"
                  >
                    <FaGlobe size={11} />
                    <span>{entry.websiteLabel || entry.websiteUrl}</span>
                    <FaExternalLinkAlt size={9} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: Official Portals Directory */}
      <section
        id="official-portals"
        className="scroll-mt-24 space-y-6"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest text-cyan-700 mb-1.5">
              {t.portalsEyebrow}
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
              {t.portalsTitle}
            </h2>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              {t.portalsSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {t.portalFilters.map((f) => {
              const active = portalFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setPortalFilter(f.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all ${
                    active
                      ? 'bg-cyan-700 text-white border-cyan-700 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-cyan-400'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {visiblePortals.map((portal) => (
            <div
              key={portal.id}
              className="rounded-3xl bg-white border border-slate-200 p-5 md:p-6 shadow-sm flex flex-col justify-between hover:border-cyan-300 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <code className="text-[11px] font-extrabold text-cyan-800 bg-cyan-50 border border-cyan-200 px-2.5 py-0.5 rounded-full">
                    {portal.domainBadge}
                  </code>
                  <FaShieldAlt size={12} className="text-emerald-600 shrink-0" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 mb-2 leading-snug">
                  {portal.name[activeLocale]}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {portal.description[activeLocale]}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                <a
                  href={portal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-extrabold transition-colors"
                >
                  <span>{t.visitPortalLabel}</span>
                  <FaExternalLinkAlt size={9} />
                </a>

                {portal.internalGuideHref && portal.internalGuideLabel && (
                  <Link
                    href={`/${activeLocale}${portal.internalGuideHref}`}
                    className="text-xs font-extrabold text-cyan-700 hover:text-cyan-900"
                  >
                    {portal.internalGuideLabel[activeLocale]}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: Essential Apps + Related Planning Links */}
      <section
        id="apps-to-download"
        className="scroll-mt-24 rounded-3xl bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 border border-sky-200/80 text-slate-900 shadow-sm p-6 md:p-8"
      >
        <div className="max-w-3xl mb-6">
          <div className="flex items-center gap-2 text-cyan-700 text-xs font-extrabold uppercase tracking-widest mb-1.5">
            <FaMobileAlt size={13} />
            <span>{t.appsEyebrow}</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            {t.appsTitle}
          </h2>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed">
            {t.appsSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
          {ESSENTIAL_APPS.map((app) => (
            <div
              key={app.id}
              className="rounded-2xl bg-white border border-slate-200 p-4 flex flex-col justify-between shadow-sm"
            >
              <div>
                <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-amber-700 mb-1.5">
                  {app.badge[activeLocale]}
                </span>
                <h3 className="text-base font-extrabold text-slate-900 mb-2">{app.name}</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  {app.description[activeLocale]}
                </p>
              </div>
              <p className="text-[11px] text-cyan-900 bg-sky-50 border border-sky-100 rounded-lg px-2.5 py-2 leading-relaxed">
                {app.tip[activeLocale]}
              </p>
            </div>
          ))}
        </div>

        <div className="pt-5 border-t border-sky-200/70">
          <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">
            {t.relatedTitle}
          </span>
          <div className="flex flex-wrap gap-2">
            {t.relatedLinks.map((item) => (
              <Link
                key={item.href}
                href={`/${activeLocale}${item.href}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-cyan-600 text-xs font-bold text-slate-700 hover:text-white border border-slate-200 hover:border-cyan-600 transition-colors"
              >
                <span>{item.label}</span>
                <FaArrowRight size={10} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: FAQ Accordion */}
      <section
        id="contacts-faq"
        className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8"
      >
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-6">
          {t.faqTitle}
        </h2>

        <div className="space-y-3">
          {CONTACTS_FAQS.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-2xl border border-slate-200 overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? '' : faq.id)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 bg-slate-50/70 hover:bg-slate-100/80 transition-colors"
                >
                  <span className="text-sm md:text-base font-extrabold text-slate-900">
                    {faq.question[activeLocale]}
                  </span>
                  <FaChevronDown
                    size={12}
                    className={`shrink-0 text-slate-500 transition-transform ${
                      isOpen ? 'rotate-180 text-cyan-700' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 py-4 bg-white text-sm text-slate-700 leading-relaxed border-t border-slate-100">
                    {faq.answer[activeLocale]}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <ContextualMonetizationBar locale={activeLocale} preset="contacts" />
    </div>
  );
}
