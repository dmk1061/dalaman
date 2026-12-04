import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaChevronRight,
  FaCompass,
  FaHome,
  FaRoute,
  FaShieldAlt,
  FaThermometerHalf,
  FaTint,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import CanyonsRiversHub from '@/app/components/CanyonsRiversHub';
import { buildPageMetadata } from '@/lib/seo';
import type { LocaleCode } from '@/lib/canyons-rivers';

interface CanyonsPageCopy {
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
  btnGear: string;
  btnLoops: string;
  btnRules: string;
}

const HERO_IMAGE = '/api/images/locations/fethiye/todo/saklikent/saklikent.jpg';

const PAGE_COPY: Record<LocaleCode, CanyonsPageCopy> = {
  ru: {
    metaTitle:
      'Каньоны, реки, водопады и озёра (Саклыкент, Юварлакчай, Даламан, Азмак): 3D-карта 2026 | Датча — Каш',
    metaDescription:
      '3D-карта 13 пресноводных и горных локаций побережья Даламан: ущелье Саклыкент (+8 °C), водопад Гизликент, рафтинг 3–4 кат. по Даламану, качели Юварлакчая, река Азмак, оз. Кёйджегиз и термы Султание (+39 °C).',
    home: 'Главная',
    placesCrumb: 'Курорты и места',
    pageCrumb: 'Каньоны, реки, водопады и озёра',
    eyebrow: 'ПРЕСНОВОДНЫЕ МАРШРУТЫ • САКЛЫКЕНТ — ДАЛАМАН — КЁЙДЖЕГИЗ — АЗМАК',
    h1: 'Каньоны, ледяные реки, водопады и озёра побережья: 3D-гид 2026',
    lead: '13 точек спасения от летней жары и адреналина в горах Тавр: от 18-км каньона Саклыкент и рафтинга на реке Даламан до качелей Юварлакчая, аквариума Азмак и терм Султание.',
    heroAlt: 'Стены ущелья Саклыкент и деревянные мостки над ледяной рекой Эшен',
    btnMap: '3D-карта 13 водных локаций',
    btnProfiles: '6 профилей с фото',
    btnGear: 'Чек-лист обуви и экипировки',
    btnLoops: '3 маршрута на день',
    btnRules: 'Правила и паводки 2026',
  },
  en: {
    metaTitle:
      'Canyons, Rivers, Waterfalls & Lakes (Saklıkent, Yuvarlakçay, Dalaman Rafting, Azmak): 3D Map 2026',
    metaDescription:
      'Interactive 3D map & guide to 13 freshwater canyons, springs and lakes: Saklıkent Gorge (+8 °C), Gizlikent Falls, Dalaman Grade 3–4 rafting, Yuvarlakçay swings, Azmak River, Lake Köyceğiz & Sultaniye hot springs.',
    home: 'Home',
    placesCrumb: 'Places & Beaches',
    pageCrumb: 'Canyons, Rivers & Lakes',
    eyebrow: 'FRESHWATER ESCAPES • SAKLIKENT — DALAMAN — KÖYCEĞİZ — AKYAKA',
    h1: 'Canyons, Glacial Rivers, Waterfalls & Tectonic Lakes: 2026 3D Hub',
    lead: 'Explore 13 cool canyon gorges, spring rivers, waterfalls and mineral lakes across Turkey’s Lycian-Carian interior: Grade 3–4 rafting, +8 °C canyon wading checklists and one-day loops.',
    heroAlt: 'Limestone canyon walls and wooden walkway above icy river waters in Saklıkent Gorge',
    btnMap: '3D Map (13 Points)',
    btnProfiles: '6 Water Profiles',
    btnGear: 'Canyon & Rafting Gear',
    btnLoops: '3 One-Day Loops',
    btnRules: 'Flood & Forest Laws',
  },
  de: {
    metaTitle:
      'Schluchten, Flüsse, Wasserfälle & Seen (Saklıkent, Yuvarlakçay, Dalaman, Azmak): 3D-Karte 2026',
    metaDescription:
      '3D-Karte für 13 Naturgewässer an der Dalaman-Küste: Saklıkent-Schlucht (+8 °C), Gizlikent-Wasserfall, Dalaman-Rafting (Kat. 3–4), Yuvarlakçay, Azmak-Fluss & Köyceğiz-See.',
    home: 'Startseite',
    placesCrumb: 'Orte & Strände',
    pageCrumb: 'Schluchten, Flüsse & Seen',
    eyebrow: 'SÜSSWASSER-ROUTEN • SAKLIKENT — DALAMAN — KÖYCEĞİZ — AKYAKA',
    h1: 'Schluchten, Gebirgsflüsse, Wasserfälle & Seen: 3D-Guide 2026',
    lead: '13 eisige Schluchten, Wildwasserstrecken, Wasserfälle und Binnenseen: von der 18 km langen Saklıkent-Schlucht über Dalaman-Rafting bis zum kristallklaren Azmak-Fluss.',
    heroAlt: 'Steile Kalksteinfelsen und Holzsteg in der Saklıkent-Schlucht',
    btnMap: '3D-Karte (13 Orte)',
    btnProfiles: '6 Detail-Profile',
    btnGear: 'Schuh- & Packliste',
    btnLoops: '3 Tagesrouten',
    btnRules: 'Regeln & Pegel 2026',
  },
  tr: {
    metaTitle:
      'Kanyonlar, Nehirler, Şelaleler ve Göller (Saklıkent, Yuvarlakçay, Dalaman Rafting, Azmak): 3D Harita 2026',
    metaDescription:
      'Bölgedeki 13 kanyon, kaynak suyu, şelale ve göl için 3D rehber: Saklıkent Kanyonu (+8 °C), Gizlikent Şelalesi, Dalaman Çayı rafting (3–4), Yuvarlakçay, Kadın Azmağı ve Köyceğiz Gölü.',
    home: 'Ana Sayfa',
    placesCrumb: 'Bölgeler & Plajlar',
    pageCrumb: 'Kanyonlar, Nehirler ve Göller',
    eyebrow: 'TATLI SU ROTALARI • SAKLIKENT — DALAMAN — KÖYCEĞİZ — AZMAK',
    h1: 'Kıyının Kanyonları, Buz Gibi Nehirleri, Şelaleleri ve Gölleri: 2026 3D Rehberi',
    lead: 'Saklıkent Kanyonu ve Dalaman Çayı raftinginden Yuvarlakçay salıncaklarına, Akyaka Azmak akvaryumuna ve Sultaniye kaplıcalarına uzanan 13 doğal su rotası.',
    heroAlt: 'Saklıkent Kanyonu kireçtaşı duvarları ve su üzerindeki ahşap yürüyüş yolu',
    btnMap: '3D Harita (13 Nokta)',
    btnProfiles: '6 Fotoğraflı Profil',
    btnGear: 'Ayakkabı & Hazırlık',
    btnLoops: '3 Günlük Rota',
    btnRules: '2026 Kanyon Kuralları',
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
    pathname: '/canyons-rivers',
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: HERO_IMAGE,
  });
}

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ru' }, { locale: 'de' }, { locale: 'tr' }];
}

export default function CanyonsRiversPage({ params }: { params: { locale: string } }) {
  const activeLocale = resolveLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      <Header locale={activeLocale} />

      <main className="flex-grow">
        {/* Glacial Sky-Blue Hero Banner */}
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
                className="hover:text-sky-300 inline-flex items-center gap-1.5 transition-colors"
              >
                <FaHome size={11} className="text-sky-300" />
                <span>{copy.home}</span>
              </Link>
              <FaChevronRight size={9} className="text-white/40" />
              <Link
                href={`/${activeLocale}/city-guide`}
                className="hover:text-sky-300 transition-colors"
              >
                {copy.placesCrumb}
              </Link>
              <FaChevronRight size={9} className="text-white/40" />
              <span className="text-white font-bold">{copy.pageCrumb}</span>
            </nav>

            <span className="block text-sky-300 font-bold text-xs uppercase tracking-widest mb-2.5">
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
                href="#canyons-map"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-extrabold tracking-wide transition-colors shadow-lg shadow-sky-600/30"
              >
                <FaCompass size={12} />
                <span>{copy.btnMap}</span>
              </a>
              <a
                href="#canyon-profiles"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/65 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaTint size={12} className="text-sky-300" />
                <span>{copy.btnProfiles}</span>
              </a>
              <a
                href="#water-gear"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/65 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaThermometerHalf size={12} className="text-indigo-300" />
                <span>{copy.btnGear}</span>
              </a>
              <a
                href="#day-loops"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/65 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaRoute size={12} className="text-amber-300" />
                <span>{copy.btnLoops}</span>
              </a>
              <a
                href="#canyon-rules"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/65 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaShieldAlt size={12} className="text-rose-300" />
                <span>{copy.btnRules}</span>
              </a>
            </div>
          </div>
        </section>

        <CanyonsRiversHub locale={activeLocale} />
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
