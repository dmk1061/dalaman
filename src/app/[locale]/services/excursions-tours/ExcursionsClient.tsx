"use client";

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaArrowRight,
  FaChevronDown,
  FaCompass,
  FaEnvelope,
  FaExternalLinkAlt,
  FaHandshake,
  FaInfoCircle,
  FaMapMarkerAlt,
  FaRoute,
  FaShieldAlt,
  FaUserTie,
  FaUsers,
} from 'react-icons/fa';
import {
  AFFILIATE_LINK_REL,
  getGetYourGuideUrl,
  getSputnik8Url,
  getToursByLocalsUrl,
  getTripsterUrl,
  getViatorUrl,
} from '@/lib/affiliates';
import {
  EXCURSION_CARDS,
  EXCURSIONS_FAQS,
  GUIDE_PORTALS,
  MARINE_3D_HUB_BRIDGES,
  resolveExcursionsLocale,
  type GuidePortalItem,
  type LocaleCode,
  type ResortFilterId,
  type TourFormatFilter,
} from '@/lib/excursions-hub';
import { SITE_CONFIG } from '@/lib/site-config';

interface ExcursionsUiCopy {
  portalsEyebrow: string;
  portalsTitle: string;
  portalsSubtitle: string;
  portalFilterAll: string;
  portalFilterPrivate: string;
  portalFilterGroup: string;
  resortSelectLabel: string;
  resorts: { id: ResortFilterId; label: string }[];
  openPortalBtn: string;
  bestForLabel: string;

  toursEyebrow: string;
  toursTitle: string;
  toursSubtitle: string;
  formatFilters: { id: TourFormatFilter; label: string }[];
  groupRateLbl: string;
  privateRateLbl: string;
  bookViaPrefix: string;

  mythEyebrow: string;
  mythTitle: string;
  mythPoints: { title: string; body: string }[];
  tursabLinkLabel: string;

  bridgesEyebrow: string;
  bridgesTitle: string;
  bridgesSubtitle: string;
  tripChainTitle: string;
  tripChainLinks: { href: string; label: string }[];

  partnerBadge: string;
  partnerTitle: string;
  partnerBody: string;
  partnerBtn: string;
  partnerSubject: string;

  faqTitle: string;
  disclaimerText: string;
}

const UI_COPY: Record<LocaleCode, ExcursionsUiCopy> = {
  ru: {
    portalsEyebrow: 'ПРОВЕРЕННЫЕ ПЛОЩАДКИ ЧАСТНЫХ ГИДОВ И ТУРОВ',
    portalsTitle: 'Где искать частных гидов (RU и EN) и групповые экскурсии без отельных наценок',
    portalsSubtitle:
      'Выберите ваш курорт старта, чтобы все ссылки ниже открывались сразу на Даламан, Фетхие, Мармарис, Дальян или Каш. Для индивидуальных маршрутов — Tripster и ToursByLocals; для морских/групповых — Sputnik8, GetYourGuide и Viator.',
    portalFilterAll: 'Все 5 площадок',
    portalFilterPrivate: 'Частные гиды (Tripster / ToursByLocals)',
    portalFilterGroup: 'Групповые и активные (Sputnik8 / GYG / Viator)',
    resortSelectLabel: 'Курорт старта для ссылок:',
    resorts: [
      { id: 'all', label: 'Весь регион (Фетхие / Даламан)' },
      { id: 'fethiye', label: 'Фетхие и Олюдениз' },
      { id: 'marmaris', label: 'Мармарис и Датча' },
      { id: 'dalyan', label: 'Дальян и Кёйджегиз' },
      { id: 'kas', label: 'Каш и Кекова' },
    ],
    openPortalBtn: 'Смотреть предложения',
    bestForLabel: 'Кому подходит:',

    toursEyebrow: 'КЛЮЧЕВЫЕ ЭКСКУРСИИ РЕГИОНА • 2026',
    toursTitle: '6 главных маршрутов: от Бабадага 1960 м до Книдоса и Кекова',
    toursSubtitle:
      'Фильтруйте по формату (групповой выезд или частный гид на авто) и сразу переходите к бронированию на профильный портал.',
    formatFilters: [
      { id: 'all', label: 'Все форматы' },
      { id: 'private_guide', label: 'Частный гид / индивидуально' },
      { id: 'group_active', label: 'Групповые и активные' },
    ],
    groupRateLbl: 'Группа',
    privateRateLbl: 'Частный / Индивид.',
    bookViaPrefix: 'Искать на',

    mythEyebrow: 'ЧЕСТНЫЕ ПРАВИЛА БЕЗ УЛИЧНЫХ ЛОВУШЕК',
    mythTitle: 'Как сэкономить 30–50% относительно отельного гида и не попасть к нелегалам',
    mythPoints: [
      {
        title: 'Миф о «сгорании страховки» в отеле',
        body: 'Страховой полис действует по факту случая в поездке (при наличии опции активного отдыха для параплана/рафтинга), независимо от того, где куплен тур — у отельного гида или на Tripster/GetYourGuide.',
      },
      {
        title: 'Проверка лицензии TÜRSAB и Kokart',
        body: 'Любой законный организатор экскурсий обязан состоять в TÜRSAB (турфирмы) либо иметь государственный значок гида-экскурсовода (Kokartlı Rehber). Порталы выше проверяют эти документы при регистрации.',
      },
      {
        title: 'Частные гиды для компаний от 3 человек',
        body: 'Вместо автобуса на 45 человек с заездами на фабрики оникса/текстиля, на Tripster или ToursByLocals индивидуальный авто-маршрут в Кекову или Книдос для 3–5 друзей выходит сопоставимо по цене.',
      },
    ],
    tursabLinkLabel: 'Проверить лицензию TÜRSAB в справочнике контактов →',

    bridgesEyebrow: 'САМОСТОЯТЕЛЬНЫЕ МАРШРУТЫ НА НАШЕМ ПОРТАЛЕ',
    bridgesTitle: 'Готовите поездку сами? Откройте наши 3D-атласы по темам',
    bridgesSubtitle:
      'Многие каньоны, руины и пляжи можно объехать на арендованной машине или долмуше совсем без экскурсий.',
    tripChainTitle: 'Соберите всю поездку целиком (по шагам):',
    tripChainLinks: [
      { href: '/services/flights', label: '1. Авиабилеты и чартеры в DLM' },
      { href: '/services/transfers', label: '2. Трансфер / такси из аэропорта' },
      { href: '/services/hotels', label: '3. Отели и апартаменты' },
      { href: '/services/car-rental', label: '4. Аренда авто без депозита' },
      { href: '/services/yacht-rental', label: '5. Аренда яхт и гулет' },
    ],

    partnerBadge: 'ДЛЯ ГИДОВ И АВТОРСКИХ ПРОЕКТОВ РЕГИОНА',
    partnerTitle: 'Вы лицензированный частный гид или организатор туров в Мугле / Каше?',
    partnerBody:
      'Мы открыты к прямому сотрудничеству с проверенными русско-, англо- и немецкоязычными гидами (Kokart / TÜRSAB), чтобы читатели могли находить авторские туры без накруток уличных посредников.',
    partnerBtn: 'Написать редакции на email',
    partnerSubject: 'Партнёрство: частные гиды и экскурсии (dalaman.info)',

    faqTitle: 'Частые вопросы по экскурсиям и частным гидам (FAQ)',
    disclaimerText:
      'Партнёрские ссылки (Tripster, Sputnik8, GetYourGuide, Viator) ведут на внешние площадки бронирования. Проверяйте точное место сбора, включённые входные билеты в музеи и условия отмены по погоде перед оплатой.',
  },
  en: {
    portalsEyebrow: 'PRIVATE GUIDES & GROUP TOUR PLATFORMS',
    portalsTitle: 'Where to Book Vetted Local Guides (EN & RU) & Outdoor Excursions',
    portalsSubtitle:
      'Select your resort hub below so every platform opens directly on Fethiye, Marmaris, Dalyan, or Kaş. Use ToursByLocals & Tripster for private custom guides; GetYourGuide, Viator & Sputnik8 for shared boats and paragliding.',
    portalFilterAll: 'All 5 Platforms',
    portalFilterPrivate: 'Private Guides (ToursByLocals / Tripster)',
    portalFilterGroup: 'Group & Adventure (GetYourGuide / Viator / Sputnik8)',
    resortSelectLabel: 'Departure hub for search links:',
    resorts: [
      { id: 'all', label: 'Full Coast (Fethiye / Dalaman)' },
      { id: 'fethiye', label: 'Fethiye & Ölüdeniz' },
      { id: 'marmaris', label: 'Marmaris & Datça' },
      { id: 'dalyan', label: 'Dalyan & Köyceğiz' },
      { id: 'kas', label: 'Kaş & Kekova' },
    ],
    openPortalBtn: 'Open listings',
    bestForLabel: 'Best suited for:',

    toursEyebrow: 'TOP REGIONAL EXPERIENCES • 2026',
    toursTitle: '6 Signature Tours From Babadağ Paragliding to Private Kekova & Knidos',
    toursSubtitle:
      'Filter by shared adventure vs. private local guide and jump directly to matching listings.',
    formatFilters: [
      { id: 'all', label: 'All Formats' },
      { id: 'private_guide', label: 'Private Custom Guide' },
      { id: 'group_active', label: 'Shared & Active Tours' },
    ],
    groupRateLbl: 'Shared',
    privateRateLbl: 'Private / Guide',
    bookViaPrefix: 'Check on',

    mythEyebrow: 'TRANSPARENT BOOKING RULES',
    mythTitle: 'Avoid Resort Rep Overcharges & Street Scams Around Dalaman',
    mythPoints: [
      {
        title: 'The "Insurance Voids Outside Hotel" Myth',
        body: 'Your medical travel insurance covers you based on policy terms (ensure adventure sports like paragliding/rafting are included) — NOT on whether a hotel rep or an online marketplace sold the ticket.',
      },
      {
        title: 'Always Verify TÜRSAB / Kokart Credentials',
        body: 'Legal Turkish excursion firms require a TÜRSAB agency number, and private cultural guides must wear a Ministry of Tourism badge (Kokart). All 5 marketplaces above screen credentials.',
      },
      {
        title: 'Private Guides Pay Off for 3–6 Guests',
        body: 'Instead of losing two hours to 15-hotel bus pick-ups and forced carpet/onyx factory stops, hiring a private driver-guide on ToursByLocals or Tripster often matches bus ticket prices for families.',
      },
    ],
    tursabLinkLabel: 'Check TÜRSAB registry inside Useful Contacts →',

    bridgesEyebrow: 'SELF-GUIDED 3D HUBS ON DALAMAN.INFO',
    bridgesTitle: 'Prefer Exploring Solo? Open Our Interactive Coastal 3D Guides',
    bridgesSubtitle:
      'Reach canyons, beaches, and ancient ruins independently with a rental car or local dolmuş.',
    tripChainTitle: 'Complete Your Coast Trip Step by Step:',
    tripChainLinks: [
      { href: '/services/flights', label: '1. Flights & Charters to DLM' },
      { href: '/services/transfers', label: '2. DLM Airport Transfers' },
      { href: '/services/hotels', label: '3. Hotels & Stays' },
      { href: '/services/car-rental', label: '4. No-Deposit Car Rental' },
      { href: '/services/yacht-rental', label: '5. Yacht & Gulet Charters' },
    ],

    partnerBadge: 'LICENSED GUIDES & LOCAL OPERATORS',
    partnerTitle: 'Are You a Kokart Private Guide or TÜRSAB Operator Around Muğla / Kaş?',
    partnerBody:
      'We collaborate directly with licensed regional guides offering custom tours without deceptive shopping stops.',
    partnerBtn: 'Email Editorial Team',
    partnerSubject: 'Private Guides & Excursions Partnership (dalaman.info)',

    faqTitle: 'Excursions & Private Guides FAQ (2026)',
    disclaimerText:
      'External links lead to third-party marketplaces (Tripster, Sputnik8, GetYourGuide, Viator, ToursByLocals). Always review museum entry inclusions and weather refund rules before payment.',
  },
  de: {
    portalsEyebrow: 'GEPRÜFTE PLATTFORMEN FÜR PRIVATGUIDES & TOUREN',
    portalsTitle: 'Wo Sie lokale Privatguides (EN / RU) & Erlebnistouren direkt buchen',
    portalsSubtitle:
      'Wählen Sie Ihren Urlaubsort, damit alle Links direkt für Fethiye, Marmaris, Dalyan oder Kaş öffnen. Für Privattouren: ToursByLocals & Tripster; für Gruppen & Action: GetYourGuide, Viator & Sputnik8.',
    portalFilterAll: 'Alle 5 Portale',
    portalFilterPrivate: 'Privatguides (ToursByLocals / Tripster)',
    portalFilterGroup: 'Gruppen & Aktiv (GetYourGuide / Viator / Sputnik8)',
    resortSelectLabel: 'Startort für Suchlinks:',
    resorts: [
      { id: 'all', label: 'Gesamte Region (Fethiye / Dalaman)' },
      { id: 'fethiye', label: 'Fethiye & Ölüdeniz' },
      { id: 'marmaris', label: 'Marmaris & Datça' },
      { id: 'dalyan', label: 'Dalyan & Köyceğiz' },
      { id: 'kas', label: 'Kaş & Kekova' },
    ],
    openPortalBtn: 'Angebote öffnen',
    bestForLabel: 'Ideal für:',

    toursEyebrow: 'TOP-AUSFLÜGE RUND UM DALAMAN • 2026',
    toursTitle: '6 Klassiker vom Babadağ-Paragliding bis zum privaten Knidos-Tagesausflug',
    toursSubtitle:
      'Filtern Sie zwischen Gruppenausflug und privatem Guide mit eigenem Fahrzeug.',
    formatFilters: [
      { id: 'all', label: 'Alle Formate' },
      { id: 'private_guide', label: 'Privater Guide / Individuell' },
      { id: 'group_active', label: 'Gruppen- & Aktivtouren' },
    ],
    groupRateLbl: 'Gruppe',
    privateRateLbl: 'Privat / Guide',
    bookViaPrefix: 'Prüfen auf',

    mythEyebrow: 'FAIRE BUCHUNG OHNE HOTEL-AUFSCHLÄGE',
    mythTitle: '30–50 % sparen gegenüber dem Reiseleiter im Hotel',
    mythPoints: [
      {
        title: 'Der Versicherungs-Mythos im Hotel',
        body: 'Ihre Auslandskrankenversicherung hängt vom Tarif (z. B. Aktiv-/Sportdeckung beim Paragliding) ab, nicht davon, ob der Reiseleiter im Hotel oder ein seriöses Portal das Ticket verkauft.',
      },
      {
        title: 'TÜRSAB- & Kokart-Prüfung',
        body: 'Offizielle Touranbieter brauchen eine TÜRSAB-Lizenz und kulturelle Privatguides einen staatlichen Ausweis (Kokart).',
      },
      {
        title: 'Privatguide ab 3 Personen oft preisgleich',
        body: 'Ohne zweistündige Bus-Abholtouren und Pflichtstopps in Teppich-/Onyxfabriken teilt sich der Preis eines Privatwagens bequem durch 3–5 Gäste.',
      },
    ],
    tursabLinkLabel: 'TÜRSAB-Register in den Nützlichen Kontakten prüfen →',

    bridgesEyebrow: 'SELBST ERKUNDEN MIT UNSEREN 3D-HUBS',
    bridgesTitle: 'Lieber auf eigene Faust? Unsere interaktiven 3D-Atlanten',
    bridgesSubtitle:
      'Mit Mietwagen oder Dolmuş erreichen Sie Schluchten, antike Stätten und Buchten ganz flexibel.',
    tripChainTitle: 'Ihre gesamte Reise Schritt für Schritt verknüpfen:',
    tripChainLinks: [
      { href: '/services/flights', label: '1. Flüge nach DLM' },
      { href: '/services/transfers', label: '2. Flughafentransfer' },
      { href: '/services/hotels', label: '3. Hotels & Villen' },
      { href: '/services/car-rental', label: '4. Mietwagen ohne Kaution' },
      { href: '/services/yacht-rental', label: '5. Yacht- & Guletcharter' },
    ],

    partnerBadge: 'FÜR LIZENZIERTE GUIDES VOR ORT',
    partnerTitle: 'Sie sind offizieller Privatguide (Kokart / TÜRSAB) in Muğla oder Kaş?',
    partnerBody:
      'Schreiben Sie unserer Redaktion für direkte Verlinkungen ausgewählter Qualitätstouren.',
    partnerBtn: 'E-Mail an die Redaktion',
    partnerSubject: 'Partnerschaft Ausflüge & Guides (dalaman.info)',

    faqTitle: 'Häufige Fragen zu Ausflügen & Privatguides (FAQ)',
    disclaimerText:
      'Externe Links führen zu geprüften Tourenportalen. Prüfen Sie vor Zahlung enthaltene Museumstickets und Stornierungsfristen.',
  },
  tr: {
    portalsEyebrow: 'ÖZEL REHBERLER VE TUR PLATFORMLARI',
    portalsTitle: 'Bireysel Rehberleri (TR / EN / RU) ve Grup Turlarını Nereden Bulabilirsiniz?',
    portalsSubtitle:
      'Başlangıç merkezinizi seçerek linkleri doğrudan Fethiye, Marmaris, Dalyan veya Kaş sonuçlarıyla açın. Özel rehberler için ToursByLocals ve Tripster; tekne/paraşüt turları için GetYourGuide, Viator ve Sputnik8.',
    portalFilterAll: 'Tüm 5 Platform',
    portalFilterPrivate: 'Özel Rehberler (ToursByLocals / Tripster)',
    portalFilterGroup: 'Grup ve Aktivite (GetYourGuide / Viator / Sputnik8)',
    resortSelectLabel: 'Arama linkleri için çıkış beldesi:',
    resorts: [
      { id: 'all', label: 'Tüm Bölge (Fethiye / Dalaman)' },
      { id: 'fethiye', label: 'Fethiye ve Ölüdeniz' },
      { id: 'marmaris', label: 'Marmaris ve Datça' },
      { id: 'dalyan', label: 'Dalyan ve Köyceğiz' },
      { id: 'kas', label: 'Kaş ve Kekova' },
    ],
    openPortalBtn: 'Turları incele',
    bestForLabel: 'Kimin için ideal:',

    toursEyebrow: 'BÖLGENİN 6 ÖNE ÇIKAN ROTASI • 2026',
    toursTitle: 'Babadağ Yamaç Paraşütünden Özel Knidos ve Kekova Turlarına',
    toursSubtitle:
      'Grup turları ile özel rehberli rotaları karşılaştırıp ilgili platforma geçin.',
    formatFilters: [
      { id: 'all', label: 'Tüm Formatlar' },
      { id: 'private_guide', label: 'Özel Rehber / Bireysel' },
      { id: 'group_active', label: 'Grup ve Macera Turları' },
    ],
    groupRateLbl: 'Grup',
    privateRateLbl: 'Özel Tur / Rehber',
    bookViaPrefix: 'İncele:',

    mythEyebrow: 'BİLİNÇLİ TUR SEÇİMİ VE YASAL GÜVENCE',
    mythTitle: 'Sokak veya Otel Aracılarına Fazla Ödemeden Güvenli Tur Seçimi',
    mythPoints: [
      {
        title: 'TÜRSAB ve Resmî Kokart Kontrolü',
        body: 'Yasal tur acenteleri TÜRSAB işletme belgesine, bireysel kültür rehberleri ise Kültür Bakanlığı Kokartına sahip olmalıdır.',
      },
      {
        title: 'Hava Şartlarında İade Garantisi',
        body: 'Babadağ uçuş kontrol veya Sahil Güvenlik hava nedeniyle iptal kararı verirse güvenilir platformlar %100 iade ya da ücretsiz gün değişikliği sağlar.',
      },
      {
        title: '3–6 Kişilik Ailelerde Özel Rehber Avantajı',
        body: 'Alışveriş durakları olmayan, kendi hızınızda bir Kekova veya Knidos günü için özel rehber + araç kişi başına bölündüğünde grup turuna yaklaşabilir.',
      },
    ],
    tursabLinkLabel: 'Faydalı Bağlantılar sayfasında TÜRSAB doğrulaması →',

    bridgesEyebrow: 'KENDİ PROGRAMINIZI YAPIN • 3D REHBERLER',
    bridgesTitle: 'Araçla veya Dolmuşla Kendiniz Gezmek İçin 3D Atlaslarımız',
    bridgesSubtitle:
      'Kanyonlar, antik kentler ve koylar için bilet ücretleri ile kendi ulaşım ipuçlarını inceleyin.',
    tripChainTitle: 'Seyahatinizin Tüm Adımlarını Planlayın:',
    tripChainLinks: [
      { href: '/services/flights', label: '1. DLM Uçak Bileti' },
      { href: '/services/transfers', label: '2. Havalimanı Transferi' },
      { href: '/services/hotels', label: '3. Otel ve Konaklama' },
      { href: '/services/car-rental', label: '4. Depozitosuz Araç' },
      { href: '/services/yacht-rental', label: '5. Yat ve Gulet Kiralama' },
    ],

    partnerBadge: 'KOKARTLI REHBERLER VE TÜRSAB ACENTELERİ',
    partnerTitle: 'Muğla veya Kaş Bölgesinde Lisanslı Özel Rehber misiniz?',
    partnerBody:
      'Bölgedeki kaliteli özel turları tanıtmak için editör ekibimizle doğrudan iletişime geçebilirsiniz.',
    partnerBtn: 'Editör Ekibine Yazın',
    partnerSubject: 'Özel Rehber ve Tur İş Birliği (dalaman.info)',

    faqTitle: 'Turlar ve Özel Rehberler Hakkında SSS (2026)',
    disclaimerText:
      'Bağlantılar harici rezervasyon platformlarına yönlendirir; ödeme öncesi müze giriş ücretlerinin dahil olup olmadığını kontrol edin.',
  },
};

export default function ExcursionsClient({ locale }: { locale?: string }) {
  const activeLocale = resolveExcursionsLocale(locale);
  const t = UI_COPY[activeLocale];

  const [resort, setResort] = useState<ResortFilterId>('all');
  const [portalFilter, setPortalFilter] = useState<'all' | 'private_guide' | 'group_active'>('all');
  const [tourFormat, setTourFormat] = useState<TourFormatFilter>('all');
  const [openFaq, setOpenFaq] = useState<string>(EXCURSIONS_FAQS[0].id);

  const resolvePortalUrl = (id: GuidePortalItem['id']): string => {
    switch (id) {
      case 'tripster':
        return getTripsterUrl(resort, 'excursions_hub');
      case 'toursbylocals':
        return getToursByLocalsUrl(resort);
      case 'sputnik8':
        return getSputnik8Url(resort, 'excursions_hub');
      case 'viator':
        return getViatorUrl(resort, 'excursions_hub');
      case 'getyourguide':
      default:
        return getGetYourGuideUrl(resort, 'excursions_hub');
    }
  };

  const visiblePortals = useMemo(
    () =>
      portalFilter === 'all'
        ? GUIDE_PORTALS
        : GUIDE_PORTALS.filter((p) => p.kind === portalFilter),
    [portalFilter]
  );

  const visibleTours = useMemo(
    () =>
      EXCURSION_CARDS.filter((item) => {
        if (resort !== 'all' && item.resort !== resort) return false;
        if (tourFormat !== 'all' && item.format !== tourFormat) return false;
        return true;
      }),
    [resort, tourFormat]
  );

  const partnerMailHref = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    t.partnerSubject
  )}`;

  return (
    <div className="space-y-12 md:space-y-16">
      {/* SECTION 1: Private Guide & Excursion Marketplaces */}
      <section
        id="guide-portals"
        className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8 space-y-6"
      >
        <div className="max-w-3xl">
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

        {/* Resort Picker + Format Tabs */}
        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 md:p-5 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600 mr-2 flex items-center gap-1.5">
              <FaMapMarkerAlt size={11} className="text-cyan-700" />
              <span>{t.resortSelectLabel}</span>
            </span>
            {t.resorts.map((r) => {
              const active = resort === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setResort(r.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all ${
                    active
                      ? 'bg-cyan-700 text-white border-cyan-700 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-cyan-400'
                  }`}
                >
                  {r.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-200">
            {[
              { id: 'all' as const, label: t.portalFilterAll },
              { id: 'private_guide' as const, label: t.portalFilterPrivate },
              { id: 'group_active' as const, label: t.portalFilterGroup },
            ].map((tab) => {
              const active = portalFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPortalFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all ${
                    active
                      ? 'bg-cyan-600 text-white border-cyan-600 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-cyan-300'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visiblePortals.map((portal) => (
            <div
              key={portal.id}
              className={`rounded-3xl border p-5 md:p-6 flex flex-col justify-between transition-colors ${
                portal.kind === 'private_guide'
                  ? 'border-amber-200 bg-amber-50/25 hover:border-amber-400'
                  : 'border-slate-200 bg-white hover:border-cyan-300'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                      portal.kind === 'private_guide'
                        ? 'bg-amber-100 text-amber-900 border-amber-300'
                        : 'bg-cyan-50 text-cyan-800 border-cyan-200'
                    }`}
                  >
                    {portal.kind === 'private_guide' ? (
                      <FaUserTie size={10} />
                    ) : (
                      <FaUsers size={10} />
                    )}
                    <span>{portal.badge[activeLocale]}</span>
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-slate-900 mb-1">{portal.name}</h3>
                <p className="text-[11px] font-bold text-slate-500 mb-3">
                  {portal.languages[activeLocale]} · <code>{portal.domain}</code>
                </p>

                <p className="text-sm text-slate-700 leading-relaxed mb-4">
                  {portal.description[activeLocale]}
                </p>

                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-700 mb-3 leading-relaxed">
                  <strong className="text-slate-900">{t.bestForLabel} </strong>
                  {portal.bestFor[activeLocale]}
                </div>
                <p className="text-xs text-slate-500 italic mb-5 leading-relaxed">
                  {portal.commissionTip[activeLocale]}
                </p>
              </div>

              <a
                href={resolvePortalUrl(portal.id)}
                target="_blank"
                rel={AFFILIATE_LINK_REL}
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-extrabold transition-colors"
              >
                <span>{t.openPortalBtn}</span>
                <FaExternalLinkAlt size={10} />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: Top 6 Excursions Showcase */}
      <section id="top-tours" className="scroll-mt-24 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest text-emerald-700 mb-1.5">
              {t.toursEyebrow}
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
              {t.toursTitle}
            </h2>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              {t.toursSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {t.formatFilters.map((f) => {
              const active = tourFormat === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setTourFormat(f.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all ${
                    active
                      ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-400'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {visibleTours.map((tour) => {
            const portalObj = GUIDE_PORTALS.find((p) => p.id === tour.recommendedPortalId);
            return (
              <div
                key={tour.id}
                className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between hover:border-cyan-300 transition-colors"
              >
                <div>
                  <div className="relative h-48 bg-slate-900">
                    <Image
                      src={tour.image}
                      alt={tour.title[activeLocale]}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-4 right-4 w-fit text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-950/80 text-cyan-200 border border-white/15 backdrop-blur-sm">
                      {tour.badge[activeLocale]}
                    </span>
                  </div>

                  <div className="p-5 md:p-6 space-y-3">
                    <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
                      {tour.title[activeLocale]}
                    </h3>
                    <span className="inline-block text-xs font-bold text-cyan-800">
                      {tour.duration[activeLocale]}
                    </span>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {tour.description[activeLocale]}
                    </p>

                    <div className="grid grid-cols-1 gap-2 pt-1 text-xs">
                      <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2">
                        <span className="font-bold text-slate-500">{t.groupRateLbl}: </span>
                        <span className="font-extrabold text-slate-900">
                          {tour.priceGroupEur[activeLocale]}
                        </span>
                      </div>
                      <div className="rounded-xl bg-amber-50/70 border border-amber-200/70 px-3 py-2">
                        <span className="font-bold text-amber-800">{t.privateRateLbl}: </span>
                        <span className="font-extrabold text-slate-900">
                          {tour.pricePrivateEur[activeLocale]}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-5 md:px-6 pb-5 md:pb-6">
                  <a
                    href={resolvePortalUrl(tour.recommendedPortalId)}
                    target="_blank"
                    rel={AFFILIATE_LINK_REL}
                    className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-extrabold transition-colors"
                  >
                    <span>
                      {t.bookViaPrefix} {portalObj?.name}
                    </span>
                    <FaExternalLinkAlt size={10} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: Insurance Myth & TÜRSAB Rules */}
      <section
        id="booking-rules"
        className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8 space-y-6"
      >
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-emerald-700 text-xs font-extrabold uppercase tracking-widest mb-1.5">
            <FaShieldAlt size={12} />
            <span>{t.mythEyebrow}</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.mythTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {t.mythPoints.map((pt, i) => (
            <div key={i} className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
              <h3 className="text-base font-extrabold text-slate-900 mb-2 leading-snug">
                {pt.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{pt.body}</p>
            </div>
          ))}
        </div>

        <div>
          <Link
            href={`/${activeLocale}/articles/useful-contacts`}
            className="inline-flex items-center gap-2 text-xs font-extrabold text-cyan-700 hover:text-cyan-900"
          >
            <span>{t.tursabLinkLabel}</span>
          </Link>
        </div>
      </section>

      {/* SECTION 4: DIY 3D Hubs + Full Trip Cross-Links + Partner Slot */}
      <section className="rounded-3xl bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 border border-sky-200/80 text-slate-900 shadow-sm p-6 md:p-8 space-y-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-cyan-700 text-xs font-extrabold uppercase tracking-widest mb-1.5">
            <FaCompass size={12} />
            <span>{t.bridgesEyebrow}</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            {t.bridgesTitle}
          </h2>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed">
            {t.bridgesSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {MARINE_3D_HUB_BRIDGES.map((hub) => (
            <Link
              key={hub.href}
              href={`/${activeLocale}${hub.href}`}
              className="group rounded-2xl bg-white hover:bg-sky-50/70 border border-slate-200 hover:border-cyan-300 p-5 flex flex-col justify-between transition-all shadow-sm"
            >
              <div>
                <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-amber-700 mb-2">
                  {hub.badge[activeLocale]}
                </span>
                <h3 className="text-base font-extrabold text-slate-900 mb-2 group-hover:text-cyan-700 transition-colors">
                  {hub.title[activeLocale]}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {hub.description[activeLocale]}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-cyan-700">
                <FaRoute size={10} />
                <FaArrowRight size={10} />
              </span>
            </Link>
          ))}
        </div>

        {/* Full Trip Chain Links */}
        <div className="pt-6 border-t border-sky-200/70">
          <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">
            {t.tripChainTitle}
          </span>
          <div className="flex flex-wrap gap-2">
            {t.tripChainLinks.map((lnk) => (
              <Link
                key={lnk.href}
                href={`/${activeLocale}${lnk.href}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-cyan-600 text-xs font-bold text-slate-700 hover:text-white border border-slate-200 hover:border-cyan-600 transition-colors"
              >
                <span>{lnk.label}</span>
                <FaArrowRight size={10} />
              </Link>
            ))}
          </div>
        </div>

        {/* Partner Slot for Private Guides */}
        <div className="rounded-2xl bg-amber-50/80 border border-amber-200 p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-widest text-amber-800 mb-1.5">
              <FaHandshake size={11} />
              <span>{t.partnerBadge}</span>
            </span>
            <h3 className="text-lg md:text-xl font-extrabold text-slate-900 mb-1">{t.partnerTitle}</h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{t.partnerBody}</p>
          </div>
          <div className="shrink-0">
            <a
              href={partnerMailHref}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold transition-colors shadow-sm"
            >
              <FaEnvelope size={12} />
              <span>{t.partnerBtn}</span>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 5: FAQ Accordion */}
      <section
        id="excursions-faq"
        className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8"
      >
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-6">
          {t.faqTitle}
        </h2>

        <div className="space-y-3 mb-6">
          {EXCURSIONS_FAQS.map((faq) => {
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

        <div className="rounded-2xl bg-slate-100 border border-slate-200 p-4 flex items-start gap-3">
          <FaInfoCircle className="text-slate-500 shrink-0 mt-0.5" size={16} />
          <p className="text-xs text-slate-600 leading-relaxed">{t.disclaimerText}</p>
        </div>
      </section>
    </div>
  );
}
