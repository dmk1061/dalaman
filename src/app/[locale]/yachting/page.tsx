import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaCalculator,
  FaChevronRight,
  FaCompass,
  FaGraduationCap,
  FaHome,
  FaRoute,
  FaTools,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import YachtingHub from '@/app/components/YachtingHub';
import { buildPageMetadata } from '@/lib/seo';
import type { LocaleCode } from '@/lib/yachting';

interface YachtingPageCopy {
  metaTitle: string;
  metaDescription: string;
  home: string;
  todoCrumb: string;
  pageCrumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  heroAlt: string;
  btnMap: string;
  btnRoutes: string;
  btnCalc: string;
  btnShops: string;
  btnSkippers: string;
}

const HERO_IMAGE = '/images/nightlife/fethiye-marina.jpg';

const PAGE_COPY: Record<LocaleCode, YachtingPageCopy> = {
  ru: {
    metaTitle:
      'Яхтинг, марины, маршруты и судовые магазины (Гёчек, Мармарис, Фетхие, Каш): 3D-хаб 2026 | Датча — Каш',
    metaDescription:
      'Полный яхтенный хаб региона Даламан: 3D-карта 14 марин и верфей (VHF, Travel-Lift, Port of Entry), 4 Голубых круиза по дням, честная смета чартера с Transitlog, магазины запчастей/рыбалки/ПО, школы IYT/RYA и FindACrew.',
    home: 'Главная',
    todoCrumb: 'Чем заняться',
    pageCrumb: 'Яхтинг и морские прогулки',
    eyebrow: 'ЯХТЕННЫЙ ХАБ • МАРИНЫ — МАРШРУТЫ — СМЕТА — ВЕРФИ — ШКОЛЫ',
    h1: 'Яхтинг и выход в море от Мармариса до Каша: 3D-карта марин, маршруты и справочник шкипера',
    lead: 'Всё о механике морских походов в 2026 году: 14 марин с VHF-каналами и таможнями на Грецию, 4 готовых «Голубых круиза» по дням, честная смета недели, судовые мастерские и магазины для рыбалки/ПО.',
    heroAlt: 'Яхтенная марина и мачты парусных лодок на закате в заливе Фетхие',
    btnMap: '3D-карта 14 марин и верфей',
    btnRoutes: '4 маршрута по дням',
    btnCalc: 'Честная смета чартера',
    btnShops: 'Мастерские, снасти и ПО',
    btnSkippers: 'Шкиперам: IYT/RYA и попутчики',
  },
  en: {
    metaTitle:
      'Yachting, Marinas, Blue Cruises & Marine Shops (Göcek, Marmaris, Fethiye, Kaş): 3D Hub 2026',
    metaDescription:
      'Complete Dalaman coast sailing & yachting portal: 3D map of 14 marinas & boatyards (VHF, Travel Lift, Port of Entry), 4 day-by-day Blue Cruises, full 2026 charter calculator, marine chandleries, fishing/spearfishing shops & IYT/RYA guide.',
    home: 'Home',
    todoCrumb: 'Things to Do',
    pageCrumb: 'Yachting & Boating',
    eyebrow: 'SAILING & YACHTING PORTAL • GÖCEK — FETHİYE — MARMARİS — KAŞ',
    h1: 'Yachting, Blue Cruises & Marina Guide (Marmaris to Kaş): 2026 3D Hub',
    lead: '14 marinas and boatyards with VHF channels, Travel Lift tonnage & Greek customs ports, 4 day-by-day Blue Cruise itineraries, transparent charter cost breakdown, marine shops & skipper corner.',
    heroAlt: 'Sailboat masts moored inside Fethiye Marina at sunset along Turkey’s Turquoise Coast',
    btnMap: '3D Map (14 Marinas)',
    btnRoutes: '4 Blue Cruises',
    btnCalc: '2026 Charter Calc',
    btnShops: 'Boatyards & Tackle Shops',
    btnSkippers: 'Skippers: IYT/RYA & Crew',
  },
  de: {
    metaTitle:
      'Yachting, Marinas, Blaue Reisen & Schiffsausrüster (Göcek, Marmaris, Fethiye): 3D-Hub 2026',
    metaDescription:
      'Großes Segel-Portal für die Dalaman-Küste: 3D-Karte von 14 Marinas & Werften (VHF, Travel-Lift, Zollhäfen), 4 Blaue-Reisen-Törns, ehrlicher Charter-Rechner, Chandlery- & Angel-Shops sowie IYT/RYA-Infos.',
    home: 'Startseite',
    todoCrumb: 'Aktivitäten',
    pageCrumb: 'Yachting & Bootsfahrten',
    eyebrow: 'YACHTING-PORTAL • GÖCEK — FETHİYE — MARMARİS — KAŞ',
    h1: 'Yachting, Blaue Reisen & Marina-Guide von Marmaris bis Kaş: 3D-Hub 2026',
    lead: '14 Marinas und Werften samt VHF-Kanälen, 4 ausgearbeitete Mehrtagestörns, transparente Nebenkosten-Kalkulation, Schiffsausrüster, Angelshops und Tipps für Skipper & Mitsegler.',
    heroAlt: 'Segelyachten in der Marina von Fethiye am Abend',
    btnMap: '3D-Karte (14 Häfen)',
    btnRoutes: '4 Törn-Vorschläge',
    btnCalc: 'Charter-Kostenrechner',
    btnShops: 'Werften & Ausrüster',
    btnSkippers: 'Skipper: Scheine & Crew',
  },
  tr: {
    metaTitle:
      'Yatçılık, Marinalar, Mavi Yolculuk ve Tekne Marketleri (Göcek, Marmaris, Fethiye, Kaş): 3D Rehber 2026',
    metaDescription:
      'Bölgenin kapsamlı yatçılık portalı: 14 marina ve tersanenin 3D haritası (VHF, Lift, Port of Entry), 4 Mavi Yolculuk rotası, 2026 gerçekçi tekne bütçe hesaplayıcı, yat/balıkçılık mağazaları ve IYT/RYA rehberi.',
    home: 'Ana Sayfa',
    todoCrumb: 'Aktiviteler',
    pageCrumb: 'Yatçılık ve Mavi Yolculuk',
    eyebrow: 'YATÇILIK PORTALI • GÖCEK — FETHİYE — MARMARİS — KAŞ',
    h1: 'Marmaris’ten Kaş’a Yatçılık, Marinalar ve Mavi Yolculuk Rehberi: 2026 3D Portalı',
    lead: 'VHF kanalları ve gümrük kapılarıyla 14 marina/tersane, gün gün 4 Mavi Yolculuk rotası, şeffaf 2026 haftalık kiralama bütçesi, denizcilik-av marketleri ve kaptan köşesi.',
    heroAlt: 'Fethiye marinasında gün batımında yelkenli direkleri',
    btnMap: '3D Harita (14 Liman)',
    btnRoutes: '4 Mavi Yolculuk Rotası',
    btnCalc: 'Haftalık Maliyet Hesabı',
    btnShops: 'Tersaneler & Marketler',
    btnSkippers: 'Kaptan: Eğitim & Ekip',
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
    pathname: '/yachting',
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: HERO_IMAGE,
  });
}

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ru' }, { locale: 'de' }, { locale: 'tr' }];
}

export default function YachtingPage({ params }: { params: { locale: string } }) {
  const activeLocale = resolveLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      <Header locale={activeLocale} />

      <main className="flex-grow">
        <section className="relative min-h-[340px] sm:min-h-[390px] flex items-center overflow-hidden">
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
                href={`/${activeLocale}/collections`}
                className="hover:text-sky-300 transition-colors"
              >
                {copy.todoCrumb}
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
                href="#yachting-map"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-extrabold tracking-wide transition-colors shadow-lg shadow-sky-600/30"
              >
                <FaCompass size={12} />
                <span>{copy.btnMap}</span>
              </a>
              <a
                href="#blue-cruises"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/65 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaRoute size={12} className="text-cyan-300" />
                <span>{copy.btnRoutes}</span>
              </a>
              <a
                href="#charter-calculator"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/65 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaCalculator size={12} className="text-indigo-300" />
                <span>{copy.btnCalc}</span>
              </a>
              <a
                href="#workshops-shops"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/65 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaTools size={12} className="text-orange-300" />
                <span>{copy.btnShops}</span>
              </a>
              <a
                href="#skipper-corner"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/65 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaGraduationCap size={12} className="text-emerald-300" />
                <span>{copy.btnSkippers}</span>
              </a>
            </div>
          </div>
        </section>

        <YachtingHub locale={activeLocale} />
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
