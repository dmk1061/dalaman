import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaAnchor,
  FaCalculator,
  FaChevronRight,
  FaCompass,
  FaHome,
  FaShieldAlt,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import IslandsBaysHub from '@/app/components/IslandsBaysHub';
import { buildPageMetadata } from '@/lib/seo';
import type { LocaleCode } from '@/lib/islands-bays';

interface IslandsPageCopy {
  metaTitle: string;
  metaDescription: string;
  home: string;
  placesCrumb: string;
  pageCrumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  heroAlt: string;
  btnMap: string;
  btnProfiles: string;
  btnCalc: string;
  btnRules: string;
}

const HERO_IMAGE = '/api/images/locations/gocek/beach/bedri/bedri3.jpg';

const PAGE_COPY: Record<LocaleCode, IslandsPageCopy> = {
  ru: {
    metaTitle:
      'Острова, бухты и заливы (12 островов Гёчека, Седир, Кекова, Сарсала): 3D-карта 2026 | Датча — Каш',
    metaDescription:
      'Интерактивный гид по 15 островам и уединённым бухтам: 3D-карта (о. Седир Клеопатры, 12 островов Гёчека, бухта Бедри Рахми, Терсане, Сарсала, Гемилер, Кекова, Селимие), калькулятор яхт и правила Mavi Kart.',
    home: 'Главная',
    placesCrumb: 'Курорты и места',
    pageCrumb: 'Острова, бухты и заливы',
    eyebrow: 'АРХИПЕЛАГИ И ЯХТ-БУХТЫ • ГЁКОВА — БОЗБУРУН — ГЁЧЕК — КЕКОВА',
    h1: 'Острова, уединённые бухты и заливы Ликийского побережья: 3D-гид 2026',
    lead: '15 морских жемчужин от оолитового песка Седира и тихой гавани Селимие до 12 островов Гёчека и Затопленного города Кекова: куда подъехать на машине, а где брать тихую лодку.',
    heroAlt: 'Бирюзовая бухта Бедри Рахми и парусные лодки среди сосен в заливе Гёчека',
    btnMap: '3D-карта 15 бухт и островов',
    btnProfiles: '8 бухт и островов с фото',
    btnCalc: 'Калькулятор яхты (1–10 чел.)',
    btnRules: 'Mavi Kart и ветер Meltemi',
  },
  en: {
    metaTitle:
      'Islands, Bays & Coves (Göcek 12 Islands, Sedir, Kekova, Sarsala, Selimiye): 3D Map 2026',
    metaDescription:
      'Interactive 3D map & yacht guide to 15 turquoise bays & islands: Sedir Cleopatra Island, Göcek 12 Islands (Bedri Rahmi, Hamam, Tersane, Yassıca), Sarsala, Ekincik, Gemiler & Kekova Sunken City.',
    home: 'Home',
    placesCrumb: 'Places & Beaches',
    pageCrumb: 'Islands, Bays & Coves',
    eyebrow: 'TURQUOISE ARCHIPELAGOS • GÖKOVA — BOZBURUN — GÖCEK — KEKOVA',
    h1: 'Islands, Sheltered Bays & Anchorages of the Lycian Coast: 2026 3D Hub',
    lead: '15 island and cove highlights from Sedir Cleopatra Beach and Selimiye piers to Göcek’s 12 Islands and submerged Kekova ruins: compare boat charters vs car-accessible pine coves.',
    heroAlt: 'Turquoise yacht waters and pine hills inside Bedri Rahmi Bay, Göcek',
    btnMap: '3D Map (15 Points)',
    btnProfiles: '8 Island & Bay Profiles',
    btnCalc: 'Boat Cost Calculator',
    btnRules: 'Mavi Kart & Winds 2026',
  },
  de: {
    metaTitle:
      'Inseln, Buchten & Golf (12 Inseln Göcek, Sedir, Kekova, Selimiye): 3D-Karte 2026',
    metaDescription:
      '3D-Karte für 15 Inseln & Ankerbuchten: Insel Sedir, 12 Inseln von Göcek (Bedri Rahmi, Hamam, Tersane), Sarsala, Selimiye, Gemiler & Versunkene Stadt Kekova + Charter-Rechner.',
    home: 'Startseite',
    placesCrumb: 'Orte & Strände',
    pageCrumb: 'Inseln, Buchten & Golf',
    eyebrow: 'INSELN & ANKERBUCHTEN • GÖKOVA — BOZBURUN — GÖCEK — KEKOVA',
    h1: 'Inseln, Buchten & Segelreviere der Lykischen Küste: 3D-Guide 2026',
    lead: '15 Trauminseln und Naturbuchten von Sedir über Selimiye bis Göcek und Kekova: welche Buchten Sie per Auto erreichen, Bootskostenrechner für Gruppen & alle 2026-Regeln.',
    heroAlt: 'Türkisfarbene Ankerbucht Bedri Rahmi in Göcek mit Kiefernwäldern',
    btnMap: '3D-Karte (15 Orte)',
    btnProfiles: '8 Buchten im Detail',
    btnCalc: 'Bootstour-Rechner',
    btnRules: 'Mavi Kart & Wind',
  },
  tr: {
    metaTitle:
      'Adalar, Koylar ve Körfezler (Göcek 12 Adalar, Sedir, Kekova, Sarsala): 3D Harita 2026',
    metaDescription:
      '15 ada ve saklı koy için interaktif 3D harita: Sedir Adası, Göcek 12 Adalar (Bedri Rahmi, Hamam, Tersane, Yassıca), Sarsala, Ekincik, Selimiye, Gemiler ve Kekova Batık Şehir.',
    home: 'Ana Sayfa',
    placesCrumb: 'Bölgeler & Plajlar',
    pageCrumb: 'Adalar, Koylar ve Körfezler',
    eyebrow: 'ADALAR VE KOYLAR • GÖKOVA — BOZBURUN — GÖCEK — KEKOVA',
    h1: 'Likya ve Karya Kıyılarının Adaları, Saklı Koyları ve Körfezleri: 2026 3D Rehberi',
    lead: 'Sedir Adası ve Selimiye’den Göcek 12 Adalar ile Kekova Batık Şehir’e uzanan 15 deniz rotası: kara ulaşımı olan koylar, tekne maliyeti hesaplayıcı ve Mavi Kart kuralları.',
    heroAlt: 'Göcek Bedri Rahmi koyunda çam ağaçları ve turkuaz deniz',
    btnMap: '3D Harita (15 Nokta)',
    btnProfiles: '8 Koy & Ada Profili',
    btnCalc: 'Tekne Bütçe Hesaplayıcı',
    btnRules: 'Mavi Kart & Meltemi',
  },
};

function resolveLocale(rawLocale?: string): LocaleCode {
  return ['ru', 'en', 'de', 'tr'].includes(rawLocale || '') ? (rawLocale as LocaleCode) : 'en';
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const activeLocale = resolveLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];
  return buildPageMetadata({
    locale: activeLocale,
    pathname: '/islands-bays',
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: HERO_IMAGE,
  });
}

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ru' }, { locale: 'de' }, { locale: 'tr' }];
}

export default function IslandsBaysPage({ params }: { params: { locale: string } }) {
  const activeLocale = resolveLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      <Header locale={activeLocale} />

      <main className="flex-grow">
        {/* Aegean Cyan Hero Banner */}
        <section className="relative min-h-[340px] sm:min-h-[380px] flex items-center overflow-hidden">
          <Image
            src={HERO_IMAGE}
            alt={copy.heroAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-900/70 to-slate-950/90" />

          <div className="relative z-10 portal-container py-12 md:py-16">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex flex-wrap items-center gap-2 text-xs font-semibold text-white/85 bg-slate-900/55 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 mb-5"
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
                href={`/${activeLocale}/city-guide`}
                className="hover:text-cyan-300 transition-colors"
              >
                {copy.placesCrumb}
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
            <p className="text-sm sm:text-base md:text-lg text-slate-100/95 max-w-3xl font-medium leading-relaxed mb-7">
              {copy.lead}
            </p>

            <div className="flex flex-wrap gap-2.5">
              <a
                href="#islands-map"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-extrabold tracking-wide transition-colors shadow-lg shadow-cyan-600/30"
              >
                <FaCompass size={12} />
                <span>{copy.btnMap}</span>
              </a>
              <a
                href="#island-profiles"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/65 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaAnchor size={12} className="text-cyan-300" />
                <span>{copy.btnProfiles}</span>
              </a>
              <a
                href="#boat-calculator"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/65 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaCalculator size={12} className="text-indigo-300" />
                <span>{copy.btnCalc}</span>
              </a>
              <a
                href="#marine-rules"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/65 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaShieldAlt size={12} className="text-rose-300" />
                <span>{copy.btnRules}</span>
              </a>
            </div>
          </div>
        </section>

        <IslandsBaysHub locale={activeLocale} />
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
