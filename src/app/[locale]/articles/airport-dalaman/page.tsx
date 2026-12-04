import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaBus,
  FaChevronRight,
  FaClock,
  FaCompass,
  FaHome,
  FaPlane,
  FaPlaneArrival,
  FaQuestionCircle,
  FaRegBuilding,
  FaRoute,
  FaTaxi,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import AirportClient from './AirportClient';
import { buildPageMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';
import {
  AIRPORT_FAQS,
  OFFICIAL_AIRPORT_LINKS,
  resolveAirportLocale,
  type LocaleCode,
} from '@/lib/airport-dlm';

type PageProps = {
  params: {
    locale: string;
  };
};

interface AirportPageCopy {
  metaTitle: string;
  metaDescription: string;
  home: string;
  planningCrumb: string;
  pageCrumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  heroAlt: string;
  photoCredit: string;
  kpiTerminals: string;
  kpiHighway: string;
  kpiResorts: string;
  kpiWifi: string;
  btnBoard: string;
  btnSchematic: string;
  btnTransit: string;
  btnTaxiPrices: string;
  btnMap: string;
  btnScenarios: string;
  btnTerminals: string;
  btnFaq: string;
  btnFullTransport: string;
}

const HERO_IMAGE = '/images/airport-dlm/hero-dlm-terminal.jpg';

const PAGE_COPY: Record<LocaleCode, AirportPageCopy> = {
  ru: {
    metaTitle: 'Аэропорт Даламан (DLM) и авиасообщение: живое табло, терминалы, автобусы Muttaş и трансферы | Датча — Каш',
    metaDescription:
      'Единый гид по аэропорту Даламан (DLM / LTBS): живое онлайн-табло YDA, как уехать на шаттлах Muttaş/Havaş и долмушах, карта терминалов T1/T2 и 10 курортов, тоннель Гёджек 75 ₺, Wi-Fi 240 мин, калькулятор выезда и советы 2026.',
    home: 'Главная',
    planningCrumb: 'Планирование',
    pageCrumb: 'Аэропорт Даламан (DLM)',
    eyebrow: 'ВОРОТА БИРЮЗОВОГО ПОБЕРЕЖЬЯ • АЭРОПОРТ ДАЛАМАН (DLM / LTBS)',
    h1: 'Аэропорт Даламан (DLM) и авиасообщение: живое табло, транспорт и гид 2026',
    lead: 'Всё в одном окне: официальное онлайн-табло YDA, переходы T2 ↔ T1 за 3–5 минут, бесплатный Wi-Fi, автобусы Muttaş и пересадки на долмуши, реальные тарифы такси/трансфера, карта 10 курортов, тоннель Гёджек и расчёт времени выезда на рейс.',
    heroAlt: 'Здание международного терминала T2 аэропорта Даламан (DLM / LTBS) в солнечный день',
    photoCredit: 'Фото терминала T2: Tiha0711 / Wikimedia Commons (CC BY 3.0)',
    kpiTerminals: '2 терминала T1/T2 · 3–5 мин пешком',
    kpiHighway: '6 км до города и трассы D400',
    kpiResorts: '20–140 мин до 10 курортов',
    kpiWifi: 'Wi-Fi 240 мин бесплатно',
    btnBoard: 'Живое табло YDA',
    btnSchematic: 'Схема и где автобусы',
    btnTransit: 'Автобусы и выезд из DLM',
    btnTaxiPrices: 'Прайс такси 2026',
    btnMap: 'Карта DLM и курортов',
    btnScenarios: 'Прилёт / Вылет и расчёт',
    btnTerminals: 'Терминалы и авиасеть',
    btnFaq: 'FAQ и фразы',
    btnFullTransport: 'Весь общественный транспорт региона →',
  },
  en: {
    metaTitle: 'Dalaman Airport (DLM) & Flights Hub: Live YDA Board, Terminals, Muttaş Buses & Transfers',
    metaDescription:
      'Complete passenger hub for Dalaman International Airport (DLM / LTBS): live YDA flight board, T1 vs T2 guide, Muttaş/Havaş shuttles & dolmuş transfers, 10-resort map, Göcek Tunnel 75 ₺ toll, free 240-min Wi-Fi & departure calculator.',
    home: 'Home',
    planningCrumb: 'Planning',
    pageCrumb: 'Dalaman Airport (DLM)',
    eyebrow: 'TURQUOISE COAST GATEWAY • DALAMAN AIRPORT (DLM / LTBS)',
    h1: 'Dalaman Airport (DLM) & Flights Hub: Live Board, Transit & 2026 Guide',
    lead: 'Official YDA live departures & arrivals, 3–5 min walk between T2 and T1, free 240-min Wi-Fi, Muttaş/Havaş buses and dolmuş links, transparent 2026 taxi & transfer benchmarks, interactive DLM campus & coast map, and departure timing calculator.',
    heroAlt: 'Dalaman International Airport Terminal 2 (DLM / LTBS) modern facade in Turkey',
    photoCredit: 'T2 terminal photo: Tiha0711 / Wikimedia Commons (CC BY 3.0)',
    kpiTerminals: 'T1 & T2 · 3–5 min walk',
    kpiHighway: '6 km to town & D400',
    kpiResorts: '20–140 min to 10 resorts',
    kpiWifi: 'Free 240-min Wi-Fi',
    btnBoard: 'Live YDA Board',
    btnSchematic: 'Terminal & Bus Map',
    btnTransit: 'Buses & Leaving DLM',
    btnTaxiPrices: 'Taxi Price List 2026',
    btnMap: 'Campus & Coast Map',
    btnScenarios: 'Arrival / Departure Steps',
    btnTerminals: 'Terminals & Airlines',
    btnFaq: 'FAQ & Phrases',
    btnFullTransport: 'Full Regional Public Transport Guide →',
  },
  de: {
    metaTitle: 'Flughafen Dalaman (DLM) & Flugverkehr: Live-Flugplan, Terminals, Muttaş-Busse & Transfers',
    metaDescription:
      'Zentraler Guide für den Flughafen Dalaman (DLM / LTBS): offizielle Live-Flugtafel von YDA, Terminals T1 & T2, Muttaş/Havaş-Shuttles & Dolmuş-Anschlüsse, 10-Orte-Karte, Göcek-Tunnel 75 ₺, kostenloses WLAN & Abfahrtsrechner.',
    home: 'Startseite',
    planningCrumb: 'Reiseplanung',
    pageCrumb: 'Flughafen Dalaman (DLM)',
    eyebrow: 'TOR ZUR TÜRKISKÜSTE • FLUGHAFEN DALAMAN (DLM / LTBS)',
    h1: 'Flughafen Dalaman (DLM) & Flugverkehr: Live-Tafel, ÖPNV & Guide 2026',
    lead: 'Offizielle Live-Flugdaten von YDA, 3–5 Min. Fußweg zwischen T2 und T1, 240 Min. Gratis-WLAN, Muttaş/Havaş-Busse und Dolmuş-Umstiege, transparente Taxitarife 2026, interaktive Campus- & Küstenkarte sowie Abflugzeit-Rechner.',
    heroAlt: 'Internationales Terminal 2 am Flughafen Dalaman (DLM / LTBS) in der Türkei',
    photoCredit: 'Foto Terminal T2: Tiha0711 / Wikimedia Commons (CC BY 3.0)',
    kpiTerminals: 'T1 & T2 · 3–5 Min. Fußweg',
    kpiHighway: '6 km bis Stadt & D400',
    kpiResorts: '20–140 Min. zu 10 Orten',
    kpiWifi: '240 Min. Gratis-WLAN',
    btnBoard: 'Live-Flugtafel YDA',
    btnSchematic: 'Lageplan & Bussteig',
    btnTransit: 'Busse & Weiterfahrt',
    btnTaxiPrices: 'Taxi-Preisliste 2026',
    btnMap: 'Terminal- & Küstenkarte',
    btnScenarios: 'Ankunft / Abflug & Rechner',
    btnTerminals: 'Terminals & Airlines',
    btnFaq: 'FAQ & Sätze',
    btnFullTransport: 'Zum kompletten Nahverkehrs-Guide →',
  },
  tr: {
    metaTitle: 'Dalaman Havalimanı (DLM) ve Uçuş Rehberi: Canlı Uçuş Tablosu, Terminaller, Muttaş & Transfer',
    metaDescription:
      'Dalaman Havalimanı (DLM / LTBS) kapsamlı yolcu rehberi: resmi YDA canlı uçuş tablosu, T1/T2 geçişi, Muttaş/Havaş ve dolmuş bağlantıları, 10 belde haritası, Göcek Tüneli 75 ₺, 240 dk ücretsiz Wi-Fi ve yola çıkış hesaplayıcı.',
    home: 'Ana Sayfa',
    planningCrumb: 'Seyahat Planı',
    pageCrumb: 'Dalaman Havalimanı (DLM)',
    eyebrow: 'TURKUAZ KIYILARIN KAPISI • DALAMAN HAVALİMANI (DLM / LTBS)',
    h1: 'Dalaman Havalimanı (DLM) ve Uçuş Ağı: Canlı Tablo, Ulaşım ve 2026 Rehberi',
    lead: 'Resmi YDA canlı iniş/kalkış ekranı, 3–5 dakikada T2 ↔ T1 yaya geçişi, 240 dk ücretsiz Wi-Fi, Muttaş/Havaş servisleri ve dolmuş aktarmaları, 2026 taksi/transfer rehberi, etkileşimli harita ve havalimanına çıkış hesaplayıcı tek sayfada.',
    heroAlt: 'Dalaman Uluslararası Havalimanı Terminal 2 (DLM / LTBS) dış cephe görünümü',
    photoCredit: 'T2 terminal fotoğrafı: Tiha0711 / Wikimedia Commons (CC BY 3.0)',
    kpiTerminals: 'T1 & T2 · 3–5 dk yürüme',
    kpiHighway: 'İlçeye ve D400’e 6 km',
    kpiResorts: '10 beldeye 20–140 dk',
    kpiWifi: '240 dk ücretsiz Wi-Fi',
    btnBoard: 'Canlı YDA Tablosu',
    btnSchematic: 'Havalimanı Şeması & Otobüs',
    btnTransit: 'Otobüs & Çıkış Seçici',
    btnTaxiPrices: 'Taksi Fiyatları 2026',
    btnMap: 'DLM & Bölge Haritası',
    btnScenarios: 'Geliş / Gidiş & Süre',
    btnTerminals: 'Terminaller & Hatlar',
    btnFaq: 'SSS & İfadeler',
    btnFullTransport: 'Tüm Toplu Taşıma & Dolmuş Rehberi →',
  },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const activeLocale = resolveAirportLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];
  return buildPageMetadata({
    locale: activeLocale,
    pathname: '/articles/airport-dalaman',
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: HERO_IMAGE,
  });
}

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ru' }, { locale: 'de' }, { locale: 'tr' }];
}

export default function AirportPage({ params }: PageProps) {
  const activeLocale = resolveAirportLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Airport',
        name: 'Dalaman International Airport',
        iataCode: 'DLM',
        icaoCode: 'LTBS',
        url: `${SITE_CONFIG.siteUrl}/${activeLocale}/articles/airport-dalaman`,
        sameAs: [OFFICIAL_AIRPORT_LINKS.ydaHome],
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 36.7181,
          longitude: 28.7902,
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Dalaman',
          addressRegion: 'Muğla',
          postalCode: '48770',
          addressCountry: 'TR',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: AIRPORT_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.question[activeLocale] || item.question.en,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer[activeLocale] || item.answer.en,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      <Header locale={activeLocale} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <main className="flex-grow">
        {/* Full-Width Airport Gateway Hero Banner */}
        <section className="relative min-h-[360px] sm:min-h-[410px] flex items-center overflow-hidden">
          <Image
            src={HERO_IMAGE}
            alt={copy.heroAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-900/75 to-slate-950/92" />

          <div className="relative z-10 portal-container py-10 md:py-14">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex flex-wrap items-center gap-2 text-xs font-semibold text-white/85 bg-slate-900/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 mb-5"
            >
              <Link
                href={`/${activeLocale}`}
                className="hover:text-cyan-300 inline-flex items-center gap-1.5 transition-colors"
              >
                <FaHome size={11} className="text-cyan-300" />
                <span>{copy.home}</span>
              </Link>
              <FaChevronRight size={9} className="text-white/40" />
              <Link
                href={`/${activeLocale}/articles`}
                className="hover:text-cyan-300 transition-colors"
              >
                {copy.planningCrumb}
              </Link>
              <FaChevronRight size={9} className="text-white/40" />
              <span className="text-white font-bold">{copy.pageCrumb}</span>
            </nav>

            <span className="block text-cyan-300 font-bold text-xs uppercase tracking-widest mb-2.5">
              {copy.eyebrow}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight max-w-4xl leading-tight mb-4 drop-shadow">
              {copy.h1}
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-slate-100/95 max-w-3xl font-medium leading-relaxed mb-5">
              {copy.lead}
            </p>

            {/* 4 Key Airport Facts */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-cyan-100">
                {copy.kpiTerminals}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-cyan-100">
                {copy.kpiHighway}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-cyan-100">
                {copy.kpiResorts}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-emerald-200">
                {copy.kpiWifi}
              </span>
            </div>

            {/* Quick Anchor Navigation + Prominent Public Transport Link */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#live-board"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-cyan-600/25"
              >
                <FaPlaneArrival size={12} />
                <span>{copy.btnBoard}</span>
              </a>
              <a
                href="#terminal-schematic"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-emerald-600/25"
              >
                <FaRoute size={12} />
                <span>{copy.btnSchematic}</span>
              </a>
              <a
                href="#public-transport-and-exit"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaBus size={12} className="text-emerald-300" />
                <span>{copy.btnTransit}</span>
              </a>
              <a
                href="#taxi-prices"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaTaxi size={12} className="text-amber-300" />
                <span>{copy.btnTaxiPrices}</span>
              </a>
              <a
                href="#dlm-map"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaCompass size={12} className="text-sky-300" />
                <span>{copy.btnMap}</span>
              </a>
              <a
                href="#scenarios"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaClock size={12} className="text-amber-300" />
                <span>{copy.btnScenarios}</span>
              </a>
              <a
                href="#terminals-aviation"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaRegBuilding size={12} className="text-cyan-300" />
                <span>{copy.btnTerminals}</span>
              </a>
              <a
                href="#faq"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaQuestionCircle size={12} className="text-indigo-300" />
                <span>{copy.btnFaq}</span>
              </a>
              <Link
                href={`/${activeLocale}/articles/transport`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold tracking-wide transition-colors shadow-lg"
              >
                <FaPlane size={11} className="hidden" />
                <FaBus size={12} />
                <span>{copy.btnFullTransport}</span>
              </Link>
            </div>

            <div className="mt-4 text-[11px] text-slate-300/80">
              <a
                href={OFFICIAL_AIRPORT_LINKS.wikimediaHeroSource}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline decoration-white/30"
              >
                {copy.photoCredit}
              </a>
            </div>
          </div>
        </section>

        {/* Main Interactive Airport Hub */}
        <section className="py-10 md:py-14">
          <div className="portal-container">
            <AirportClient locale={activeLocale} />
          </div>
        </section>
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
