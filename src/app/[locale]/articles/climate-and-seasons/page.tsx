import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaCalendarAlt,
  FaChevronRight,
  FaCompass,
  FaHiking,
  FaHome,
  FaQuestionCircle,
  FaSun,
  FaThermometerHalf,
  FaWind,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import ClimateClient from './ClimateClient';
import { buildPageMetadata } from '@/lib/seo';
import {
  CLIMATE_FAQS,
  resolveClimateLocale,
  type LocaleCode,
} from '@/lib/climate-hub';

type PageProps = {
  params: {
    locale: string;
  };
};

interface ClimatePageCopy {
  metaTitle: string;
  metaDescription: string;
  home: string;
  planningCrumb: string;
  pageCrumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  heroAlt: string;
  kpiSun: string;
  kpiSea: string;
  kpiVelvet: string;
  kpiWinter: string;
  btnMonths: string;
  btnGoals: string;
  btnMicroclimates: string;
  btnSeasons: string;
  btnFaq: string;
  btnTrekking: string;
}

const HERO_IMAGE = '/images/nature-parks/oludeniz-lagoon.jpg';

const PAGE_COPY: Record<LocaleCode, ClimatePageCopy> = {
  ru: {
    metaTitle:
      'Климат и сезоны Даламана, Фетхие и Мармариса: температура моря и воздуха по месяцам, когда лучше ехать',
    metaDescription:
      'Подробный календарь погоды от Датчи до Каша (нормы MGM): интерактивный выбор месяца, температура воды до +28 °C, микроклимат мельтеми, треккинг в апреле–октябре и зимовка.',
    home: 'Главная',
    planningCrumb: 'Планирование',
    pageCrumb: 'Климат и сезоны',
    eyebrow: 'ПОГОДА, МОРЕ И МИКРОКЛИМАТ • ДАТЧА — ДАЛАМАН — КАШ',
    h1: 'Климат и сезоны в Даламане, Фетхие и Мармарисе: когда лучше ехать',
    lead: 'Интерактивный календарь всех 12 месяцев (воздух, ночь, температура моря и осадки по нормам MGM), подбор месяца под цель поездки и 5 локальных микроклиматов от ветреной Датчи до ледяного каньона Саклыкент.',
    heroAlt: 'Бирюзовая лагуна Олюдениз и зелёные горы Бабадаг на юге Турции',
    kpiSun: '~300 солнечных дней в году',
    kpiSea: 'Море от +16 °C (фев) до +28 °C (авг)',
    kpiVelvet: 'Бархатный сезон: сер. сен – окт',
    kpiWinter: 'Зимовка ноя–мар: цены ниже в 2×',
    btnMonths: 'Календарь 12 месяцев',
    btnGoals: 'Подбор по цели поездки',
    btnMicroclimates: '5 микроклиматов побережья',
    btnSeasons: '4 сезона и лайфхаки',
    btnFaq: 'FAQ',
    btnTrekking: 'Атлас треккинга (весна/осень) →',
  },
  en: {
    metaTitle:
      'Dalaman, Fethiye & Marmaris Weather by Month: Sea Temp, Meltemi Winds & Best Time to Visit',
    metaDescription:
      'Interactive 12-month climate planner from Datça to Kaş (MGM meteorological averages): air & sea temperatures up to +28 °C, 5 coastal microclimates, Lycian Way months & off-season wintering.',
    home: 'Home',
    planningCrumb: 'Planning',
    pageCrumb: 'Climate & Seasons',
    eyebrow: 'WEATHER, SEA TEMP & MICROCLIMATES • DATÇA — DALAMAN — KAŞ',
    h1: 'Dalaman, Fethiye & Marmaris Weather: Monthly Sea Temps & Best Seasons',
    lead: 'Explore all 12 months interactively (day/night highs, sea surface warmth & rainfall), match seasons to hiking, sailing, kitesurfing, or quiet wintering, and see how Datça breezes differ from inland valleys.',
    heroAlt: 'Turquoise Blue Lagoon in Ölüdeniz framed by pine-clad mountains near Dalaman',
    kpiSun: '~300 sunny days per year',
    kpiSea: 'Sea +16 °C (Feb) to +28 °C (Aug)',
    kpiVelvet: 'Gold standard: mid-Sep – Oct',
    kpiWinter: 'Winter Nov–Mar: -50% stay rates',
    btnMonths: '12-Month Explorer',
    btnGoals: 'Season by Activity',
    btnMicroclimates: '5 Coast Microclimates',
    btnSeasons: '4 Seasons Playbook',
    btnFaq: 'FAQ',
    btnTrekking: 'Lycian Way Trekking Atlas →',
  },
  de: {
    metaTitle:
      'Klima & beste Reisezeit Dalaman, Fethiye & Marmaris: Wassertemperatur & Monate im Vergleich',
    metaDescription:
      'Interaktiver 12-Monats-Klimaplaner von Datça bis Kaş: Luft- & Wassertemperaturen bis +28 °C, 5 Mikroklimata (Meltemi vs. geschützte Buchten), Wanderzeit Frühling/Herbst & Überwintern.',
    home: 'Startseite',
    planningCrumb: 'Reiseplanung',
    pageCrumb: 'Klima & Reisezeit',
    eyebrow: 'WETTER, MEER & MIKROKLIMA • DATÇA — DALAMAN — KAŞ',
    h1: 'Klima & Reisezeiten um Dalaman, Fethiye & Marmaris: Wann lohnt welcher Monat?',
    lead: 'Alle 12 Monate interaktiv (Luft, Nacht, Meerwasser & Regentage), Aktivitäts-Finder für Strand, Wandern, Segeln oder Überwintern und die fünf unterschiedlichen Mikroklimata entlang der Küste.',
    heroAlt: 'Türkisblaue Lagune von Ölüdeniz und grüne Kiefernberge bei Fethiye',
    kpiSun: 'Rund 300 Sonnentage pro Jahr',
    kpiSea: 'Meer +16 °C (Feb) bis +28 °C (Aug)',
    kpiVelvet: 'Goldene Zeit: Mitte Sep – Okt',
    kpiWinter: 'Überwintern Nov–Mär: halbe Preise',
    btnMonths: '12-Monats-Explorer',
    btnGoals: 'Beste Zeit nach Aktivität',
    btnMicroclimates: '5 Mikroklimata',
    btnSeasons: '4 Jahreszeiten & Tipps',
    btnFaq: 'FAQ',
    btnTrekking: 'Lykischer Weg Atlas →',
  },
  tr: {
    metaTitle:
      'Dalaman, Fethiye ve Marmaris İklimi: Aylara Göre Hava, Deniz Sıcaklığı ve En İyi Zaman',
    metaDescription:
      'Datça’dan Kaş’a 12 aylık iklim ve deniz suyu sıcaklığı rehberi (MGM verileri): sarı yaz, meltem esintili Datça/Akyaka, Likya Yolu ayları ve kışlama ipuçları.',
    home: 'Ana Sayfa',
    planningCrumb: 'Seyahat Planı',
    pageCrumb: 'İklim ve Mevsimler',
    eyebrow: 'HAVA, DENİZ SUYU VE MİKROİKLİMLER • DATÇA — DALAMAN — KAŞ',
    h1: 'Dalaman, Fethiye ve Marmaris’te İklim ve Mevsimler: Ne Zaman Gidilmeli?',
    lead: 'MGM verileriyle 12 ayın gündüz/gece ve deniz suyu sıcaklıkları, yüzme-yürüyüş-yatçılık-kitesurf için ideal dönemler ve Datça melteminden Saklıkent serinliğine 5 kıyı mikroiklimi.',
    heroAlt: 'Fethiye Ölüdeniz Lagünü ve Babadağ eteklerindeki turkuaz sular',
    kpiSun: 'Yılda ~300 güneşli gün',
    kpiSea: 'Deniz +16 °C (Şub) – +28 °C (Ağu)',
    kpiVelvet: 'Altın dönem: Eylül ortası – Ekim',
    kpiWinter: 'Kış (Kas–Mar): Yarı fiyatına tatil',
    btnMonths: '12 Ay Takvimi',
    btnGoals: 'Aktiviteye Göre Sezon',
    btnMicroclimates: '5 Kıyı Mikroiklimi',
    btnSeasons: '4 Mevsim & İpuçları',
    btnFaq: 'SSS',
    btnTrekking: 'Likya Yolu Yürüyüş Atlası →',
  },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const activeLocale = resolveClimateLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];
  return buildPageMetadata({
    locale: activeLocale,
    pathname: '/articles/climate-and-seasons',
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: HERO_IMAGE,
  });
}

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ru' }, { locale: 'de' }, { locale: 'tr' }];
}

export default function ClimateSeasonsPage({ params }: PageProps) {
  const activeLocale = resolveClimateLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: CLIMATE_FAQS.map((item) => ({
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
        {/* Full-Width Climate Hero */}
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

            {/* 4 Key KPI Badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1.5 rounded-lg bg-amber-500/20 backdrop-blur-sm border border-amber-400/30 text-xs font-bold text-amber-200">
                {copy.kpiSun}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-cyan-100">
                {copy.kpiSea}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-emerald-500/20 backdrop-blur-sm border border-emerald-400/30 text-xs font-bold text-emerald-200">
                {copy.kpiVelvet}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-sky-200">
                {copy.kpiWinter}
              </span>
            </div>

            {/* Anchors + Trekking CTA */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#month-explorer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-cyan-600/25"
              >
                <FaCalendarAlt size={12} />
                <span>{copy.btnMonths}</span>
              </a>
              <a
                href="#activity-matcher"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-emerald-600/25"
              >
                <FaCompass size={12} />
                <span>{copy.btnGoals}</span>
              </a>
              <a
                href="#microclimates"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaWind size={12} className="text-sky-300" />
                <span>{copy.btnMicroclimates}</span>
              </a>
              <a
                href="#seasons-playbook"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaSun size={12} className="text-amber-300" />
                <span>{copy.btnSeasons}</span>
              </a>
              <a
                href="#climate-faq"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaQuestionCircle size={12} className="text-indigo-300" />
                <span>{copy.btnFaq}</span>
              </a>
              <Link
                href={`/${activeLocale}/routes/trekking`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold tracking-wide transition-colors shadow-lg"
              >
                <FaThermometerHalf size={11} className="hidden" />
                <FaHiking size={12} />
                <span>{copy.btnTrekking}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Main Interactive Climate Hub */}
        <section className="py-10 md:py-14">
          <div className="portal-container">
            <ClimateClient locale={activeLocale} />
          </div>
        </section>
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
