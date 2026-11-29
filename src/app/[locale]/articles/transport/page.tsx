import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaBus,
  FaCar,
  FaChevronRight,
  FaCompass,
  FaGlobeEurope,
  FaHome,
  FaImages,
  FaMapMarkedAlt,
  FaShip,
  FaTaxi,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import TransportClient from './TransportClient';
import { buildPageMetadata } from '@/lib/seo';
import {
  TRANSPORT_FAQS,
  resolveTransportLocale,
  type LocaleCode,
} from '@/lib/transport-hub';

type PageProps = {
  params: {
    locale: string;
  };
};

interface TransportPageCopy {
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
  kpiNodes: string;
  kpiMuglaKart: string;
  kpiFerries: string;
  kpiOverland: string;
  btnVisual: string;
  btnMap: string;
  btnBuses: string;
  btnTaxi: string;
  btnFerries: string;
  btnOverland: string;
  btnRentalsFaq: string;
  btnAirportSchematic: string;
}

const HERO_IMAGE = '/images/transport/dolmus-fethiye.jpg';
const HERO_CREDIT_URL =
  'https://commons.wikimedia.org/wiki/File:Minibus_in_Fethiye_01.JPG';

const PAGE_COPY: Record<LocaleCode, TransportPageCopy> = {
  ru: {
    metaTitle:
      'Транспорт региона Даламан: автобусы MUTTAŞ/HAVAŞ, долмуши, автовокзалы на карте, такси UKOME, паромы и выезды через Анкару',
    metaDescription:
      'Полный гид по транспорту провинции Мугла и Каша 2026: фото транспорта, карта 15 автовокзалов и портов, тарифы MuğlaKart от 50 ₺, калькулятор такси UKOME + прайс-лист DLM, паромы и наземные маршруты через Анкару и Стамбул.',
    home: 'Главная',
    planningCrumb: 'Планирование',
    pageCrumb: 'Транспорт региона',
    eyebrow: 'ТРАНСПОРТНАЯ СЕТЬ МУГЛЫ И КАША • ГИД 2026',
    h1: 'Транспорт региона Даламан: автобусы, долмуши, карта автовокзалов, такси, паромы и международные маршруты',
    lead: 'Как узнать нужный шаттл и долмуш с первого взгляда, найти любой Otogar и паромный причал на карте, не переплатить по счётчику UKOME и уехать из Даламана на автобусах через Анкару или Стамбул в Грузию, Европу и на Северный Кипр.',
    heroAlt: 'Реальный маршрутный микроавтобус-долмуш в Фетхие, провинция Мугла, Турция',
    photoCredit: 'Photo: Ilya Plekhanov / Wikimedia Commons (CC BY-SA 4.0)',
    kpiNodes: '15 узлов на карте (10 Otogar + 4 порта + DLM)',
    kpiMuglaKart: 'От 50 ₺ база MuğlaKart',
    kpiFerries: '4 паромных линии (Греция / Бодрум)',
    kpiOverland: 'Анкара AŞTİ → Грузия / Стамбул → ЕС',
    btnVisual: 'Фото транспорта',
    btnMap: 'Карта автовокзалов',
    btnBuses: 'Автобусы и долмуши',
    btnTaxi: 'Такси UKOME и прайс DLM',
    btnFerries: 'Паромы и катера',
    btnOverland: 'Автобусом за границу',
    btnRentalsFaq: 'Авто, фразы и FAQ',
    btnAirportSchematic: 'Откуда уходят автобусы в DLM →',
  },
  en: {
    metaTitle:
      'Dalaman Region Transport Hub: MUTTAŞ Buses, Dolmuş, Otogar Map, UKOME Taxi, Ferries & Overland Routes',
    metaDescription:
      'Complete 2026 Muğla & Kaş transport guide: real vehicle photos, interactive 15-node Otogar & ferry port map, MuğlaKart 50 ₺ fares, UKOME taxi calculator + DLM price sheet, Greek ferries, and overland connections via Ankara & Istanbul.',
    home: 'Home',
    planningCrumb: 'Planning',
    pageCrumb: 'Regional Transport',
    eyebrow: 'MUĞLA & KAŞ TRANSIT NETWORK • 2026 GUIDE',
    h1: 'Dalaman Region Transport: Coaches, Dolmuş Vans, Otogar Map, Taxis, Ferries & Overland Connections',
    lead: 'Recognize local shuttles and dolmuş minibuses on sight, locate every regional Otogar and ferry terminal on one map, verify UKOME taxi meters, and travel overland via Ankara AŞTİ or Istanbul to Georgia, Europe, and Northern Cyprus.',
    heroAlt: 'Real local dolmuş minibus operating in Fethiye, Muğla Province, Turkey',
    photoCredit: 'Photo: Ilya Plekhanov / Wikimedia Commons (CC BY-SA 4.0)',
    kpiNodes: '15 Map Nodes (10 Otogars + 4 Ports + DLM)',
    kpiMuglaKart: 'From 50 ₺ MuğlaKart base',
    kpiFerries: '4 Sea Ferry Lines (Greece & Bodrum)',
    kpiOverland: 'Ankara AŞTİ → Georgia / Istanbul → EU',
    btnVisual: 'Vehicle Photos',
    btnMap: 'Otogar & Port Map',
    btnBuses: 'Buses & Dolmuş',
    btnTaxi: 'UKOME Taxi & DLM Rates',
    btnFerries: 'Ferries & Boats',
    btnOverland: 'Overland Abroad',
    btnRentalsFaq: 'Car Hire, Phrases & FAQ',
    btnAirportSchematic: 'Where Buses Leave From DLM →',
  },
  de: {
    metaTitle:
      'Nahverkehr Dalaman: MUTTAŞ-Busse, Dolmuş, Otogar-Karte, UKOME-Taxi, Fähren & Fernbusse ab Ankara',
    metaDescription:
      'Kompletter Mobilitäts-Guide für Muğla & Kaş 2026: Fahrzeugfotos, interaktive Karte aller 15 Busbahnhöfe & Häfen, MuğlaKart-Tarife ab 50 ₺, UKOME-Taxirechner + DLM-Preisliste, Fähren und Überlandrouten über Ankara & Istanbul.',
    home: 'Startseite',
    planningCrumb: 'Reiseplanung',
    pageCrumb: 'Verkehr & Mobilität',
    eyebrow: 'VERKEHRSNETZ MUĞLA & KAŞ • GUIDE 2026',
    h1: 'Verkehr in der Region Dalaman: Busse, Dolmuşse, Otogar-Karte, Taxis, Fähren & Fernbus-Drehkreuze',
    lead: 'Erkennen Sie Shuttles und Dolmuş-Kleinbusse auf einen Blick, finden Sie jeden Otogar und Fährhafen auf der Karte, prüfen Sie UKOME-Taxipreise und reisen Sie über Ankara AŞTİ oder Istanbul weiter nach Georgien, Europa und Nordzypern.',
    heroAlt: 'Echter Dolmuş-Kleinbus in Fethiye, Provinz Muğla, Türkei',
    photoCredit: 'Photo: Ilya Plekhanov / Wikimedia Commons (CC BY-SA 4.0)',
    kpiNodes: '15 Kartenpunkte (10 Otogars + 4 Häfen + DLM)',
    kpiMuglaKart: 'Ab 50 ₺ MuğlaKart-Basis',
    kpiFerries: '4 Fährlinien (Griechenland & Bodrum)',
    kpiOverland: 'Ankara AŞTİ → Georgien / Istanbul → EU',
    btnVisual: 'Fahrzeug-Fotos',
    btnMap: 'Otogar- & Hafenkarte',
    btnBuses: 'Busse & Dolmuş',
    btnTaxi: 'UKOME-Taxi & DLM',
    btnFerries: 'Fähren & Boote',
    btnOverland: 'Überland ins Ausland',
    btnRentalsFaq: 'Mietwagen, Sätze & FAQ',
    btnAirportSchematic: 'Bussteige am Flughafen DLM →',
  },
  tr: {
    metaTitle:
      'Dalaman & Muğla Ulaşım Rehberi: MUTTAŞ, Dolmuş, Otogar Haritası, UKOME Taksi, Feribotlar ve Yurt Dışı Hatlar',
    metaDescription:
      '2026 Muğla ve Kaş ulaşım rehberi: araç fotoğrafları, 15 otogar ve limanı gösteren harita, 50 ₺’den MuğlaKart tarifeleri, UKOME taksi hesaplayıcı + DLM listesi, feribotlar ve Ankara/İstanbul aktarmalı yurt dışı otobüs/feribot rehberi.',
    home: 'Ana Sayfa',
    planningCrumb: 'Seyahat Planı',
    pageCrumb: 'Bölge Ulaşımı',
    eyebrow: 'MUĞLA VE KAŞ ULAŞIM AĞI • 2026 REHBERİ',
    h1: 'Dalaman Bölgesi Ulaşımı: Otobüsler, Dolmuşlar, Otogar Haritası, Taksi, Feribotlar ve Yurt Dışı Rotalar',
    lead: 'Havalimanı servislerini ve ilçe dolmuşlarını dış görünüşünden tanıyın, bölgedeki tüm otogarları ve iskeleleri haritada görün, UKOME taksi ücretini hesaplayın ve Ankara AŞTİ veya İstanbul üzerinden Gürcistan, Avrupa ve Kıbrıs’a kara/deniz bağlantısını keşfedin.',
    heroAlt: 'Muğla Fethiye’de çalışan yerel dolmuş minibüsü',
    photoCredit: 'Photo: Ilya Plekhanov / Wikimedia Commons (CC BY-SA 4.0)',
    kpiNodes: '15 Harita Noktası (10 Otogar + 4 Liman + DLM)',
    kpiMuglaKart: '50 ₺’den MuğlaKart kısa mesafe',
    kpiFerries: '4 Feribot Hattı (Yunanistan & Bodrum)',
    kpiOverland: 'Ankara AŞTİ → Gürcistan / İstanbul → AB',
    btnVisual: 'Araç Fotoğrafları',
    btnMap: 'Otogar & Liman Haritası',
    btnBuses: 'Otobüs & Dolmuş',
    btnTaxi: 'UKOME Taksi & DLM',
    btnFerries: 'Feribot & Tekneler',
    btnOverland: 'Yurt Dışı Otobüs/Feribot',
    btnRentalsFaq: 'Kiralama, Kalıplar & SSS',
    btnAirportSchematic: 'DLM Havalimanı Otobüs Peronları →',
  },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const activeLocale = resolveTransportLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];
  return buildPageMetadata({
    locale: activeLocale,
    pathname: '/articles/transport',
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: HERO_IMAGE,
  });
}

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ru' }, { locale: 'de' }, { locale: 'tr' }];
}

export default function TransportPage({ params }: PageProps) {
  const activeLocale = resolveTransportLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: TRANSPORT_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question[activeLocale] || item.question.en,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer[activeLocale] || item.answer.en,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      <Header locale={activeLocale} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <main className="flex-grow">
        {/* Full-Width Regional Transport Hero */}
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

            {/* 4 Key Metrics */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-cyan-100">
                {copy.kpiNodes}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-emerald-200">
                {copy.kpiMuglaKart}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-cyan-100">
                {copy.kpiFerries}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-amber-200">
                {copy.kpiOverland}
              </span>
            </div>

            {/* 7 Section Anchor Pills + DLM Terminal Schematic CTA */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#visual-guide"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-cyan-600/25"
              >
                <FaImages size={12} />
                <span>{copy.btnVisual}</span>
              </a>
              <a
                href="#otogar-map"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-emerald-600/25"
              >
                <FaMapMarkedAlt size={12} />
                <span>{copy.btnMap}</span>
              </a>
              <a
                href="#buses-dolmus"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaBus size={12} className="text-emerald-300" />
                <span>{copy.btnBuses}</span>
              </a>
              <a
                href="#taxi-ukome"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaTaxi size={12} className="text-amber-300" />
                <span>{copy.btnTaxi}</span>
              </a>
              <a
                href="#ferries-boats"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaShip size={12} className="text-teal-300" />
                <span>{copy.btnFerries}</span>
              </a>
              <a
                href="#overland-international"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaGlobeEurope size={12} className="text-sky-300" />
                <span>{copy.btnOverland}</span>
              </a>
              <a
                href="#rentals-faq"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaCar size={12} className="text-indigo-300" />
                <span>{copy.btnRentalsFaq}</span>
              </a>
              <Link
                href={`/${activeLocale}/articles/airport-dalaman#terminal-schematic`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold tracking-wide transition-colors shadow-lg"
              >
                <FaCompass size={12} />
                <span>{copy.btnAirportSchematic}</span>
              </Link>
            </div>

            <div className="mt-4 text-[11px] text-slate-300/80">
              <a
                href={HERO_CREDIT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline decoration-white/30"
              >
                {copy.photoCredit}
              </a>
            </div>
          </div>
        </section>

        {/* Main Interactive Regional Transport Hub */}
        <section className="py-10 md:py-14">
          <div className="portal-container">
            <TransportClient locale={activeLocale} />
          </div>
        </section>
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
