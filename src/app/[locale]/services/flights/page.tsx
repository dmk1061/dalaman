import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaChevronRight,
  FaHome,
  FaPlane,
  FaPlaneArrival,
  FaQuestionCircle,
  FaShuttleVan,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import FlightsClient from './FlightsClient';
import { buildPageMetadata } from '@/lib/seo';
import {
  FLIGHTS_FAQS,
  resolveFlightsLocale,
  type LocaleCode,
} from '@/lib/flights-hub';

type PageProps = {
  params: {
    locale: string;
  };
};

interface FlightsPageCopy {
  metaTitle: string;
  metaDescription: string;
  home: string;
  servicesCrumb: string;
  pageCrumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  heroAlt: string;
  kpiDirect: string;
  kpiIst: string;
  kpiSearch: string;
  kpiClaim: string;
  btnFinder: string;
  btnAirports: string;
  btnFaq: string;
  btnAirportGuide: string;
  btnTransfers: string;
}

const HERO_IMAGE = '/images/airport-dlm/hero-dlm-terminal.jpg';

const PAGE_COPY: Record<LocaleCode, FlightsPageCopy> = {
  ru: {
    metaTitle:
      'Авиабилеты и чартеры в Даламан (DLM) 2026: прямые рейсы летом, стыковки через Стамбул и поиск Aviasales',
    metaDescription:
      'Как выгодно долететь в аэропорт Даламан (DLM) в 2026 году: сезонные прямые чартеры май–октябрь vs рейсы через Стамбул (IST/SAW) круглый год, сравнение с Антальей (AYT) и Бодрумом (BJV), поиск на Aviasales.',
    home: 'Главная',
    servicesCrumb: 'Услуги',
    pageCrumb: 'Авиабилеты и чартеры (DLM)',
    eyebrow: 'АВИАСООБЩЕНИЕ С ДАЛАМАНОМ • ЧАРТЕРЫ И РЕГУЛЯРНЫЕ РЕЙСЫ 2026',
    h1: 'Авиабилеты и прямые чартеры в Даламан (DLM)',
    lead: 'Всё о перелётах на Бирюзовое побережье: когда летают прямые чартеры и регулярные рейсы (май–октябрь), как быстро добираться зимой через Стамбул за 1 ч 15 мин, поиск билетов на Aviasales и прямые переходы к автобусам и трансферам из терминала.',
    heroAlt: 'Здание современного международного терминала аэропорта Даламан (DLM)',
    kpiDirect: 'Прямые и чартеры: май – октябрь',
    kpiIst: 'Через Стамбул (IST/SAW): круглый год',
    kpiSearch: 'Aviasales · Skyscanner · Google Flights',
    kpiClaim: 'Компенсация задержек до €600',
    btnFinder: 'Калькулятор и поиск в DLM',
    btnAirports: 'DLM vs Анталья vs Бодрум',
    btnFaq: 'FAQ',
    btnAirportGuide: 'Схема терминала и автобусов DLM →',
    btnTransfers: 'Заказать трансфер из DLM',
  },
  en: {
    metaTitle:
      'Flights & Seasonal Charters to Dalaman Airport (DLM) 2026: Direct Routes, Istanbul Hops & Comparison',
    metaDescription:
      'Smart 2026 flight planner into Dalaman (DLM): May–October direct leisure charters from UK/EU vs. year-round 75-min Istanbul hops (IST/SAW), DLM vs. Antalya/Bodrum comparison & instant search.',
    home: 'Home',
    servicesCrumb: 'Services',
    pageCrumb: 'Flights & Charters (DLM)',
    eyebrow: 'FLYING INTO DALAMAN • CHARTERS & SCHEDULED ROUTES 2026',
    h1: 'Flights & Direct Seasonal Charters to Dalaman Airport (DLM)',
    lead: 'How Dalaman flight schedules actually work: dense May–October direct leisure routes vs. year-round Istanbul connections (75-minute domestic hop), airport comparisons with Antalya/Bodrum, and direct next steps after landing.',
    heroAlt: 'Exterior of Dalaman International Airport (DLM) passenger terminal in Turkey',
    kpiDirect: 'Direct Charters: May – October',
    kpiIst: 'Via Istanbul (IST/SAW): Year-Round',
    kpiSearch: 'Aviasales · Skyscanner · Google Flights',
    kpiClaim: 'EU 261 / SHY Delay Protection',
    btnFinder: 'Search Flights to DLM',
    btnAirports: 'DLM vs. Antalya vs. Bodrum',
    btnFaq: 'FAQ',
    btnAirportGuide: 'DLM Terminal & Bus Map →',
    btnTransfers: 'DLM Airport Transfers',
  },
  de: {
    metaTitle:
      'Flüge & Direktcharter nach Dalaman (DLM) 2026: Saisonflüge, Istanbul-Umstieg & Preisvergleich',
    metaDescription:
      'Flugplaner nach Dalaman (DLM) 2026: Saisoncharter Mai–Oktober ab DACH vs. ganzjährige Verbindungen via Istanbul (IST/SAW), Vergleich mit Antalya (AYT) & Bodrum (BJV) und direkter Flugsuche.',
    home: 'Startseite',
    servicesCrumb: 'Services',
    pageCrumb: 'Flüge & Charter (DLM)',
    eyebrow: 'FLUGVERBINDUNGEN DALAMAN • CHARTER & LINIE 2026',
    h1: 'Flüge & direkte Saisoncharter zum Flughafen Dalaman (DLM)',
    lead: 'Wann SunExpress, Condor & Corendon direkt nach DLM fliegen (Mai–Oktober), wie man im Winter entspannt über Istanbul anreist und wie es ab dem Terminal direkt per Bus oder Transfer weitergeht.',
    heroAlt: 'Modernes Terminal des internationalen Flughafens Dalaman (DLM)',
    kpiDirect: 'Direktcharter: Mai – Oktober',
    kpiIst: 'Via Istanbul (IST/SAW): Ganzjährig',
    kpiSearch: 'Aviasales · Skyscanner · Google Flights',
    kpiClaim: 'Fluggastrecht bis 600 €',
    btnFinder: 'Flüge nach DLM suchen',
    btnAirports: 'DLM vs. AYT vs. BJV',
    btnFaq: 'FAQ',
    btnAirportGuide: 'Terminal- & Busplan DLM →',
    btnTransfers: 'Flughafentransfer buchen',
  },
  tr: {
    metaTitle:
      'Dalaman Havalimanı (DLM) Uçak Bileti ve Çarter Seferleri 2026: İstanbul Aktarma ve Dış Hatlar',
    metaDescription:
      '2026 Dalaman Havalimanı (DLM) uçuş rehberi: Mayıs–Ekim doğrudan çarterler, yıl boyu İstanbul (IST/SAW) 75 dk iç hat bağlantıları, Antalya/Bodrum karşılaştırması ve canlı bilet arama.',
    home: 'Ana Sayfa',
    servicesCrumb: 'Hizmetler',
    pageCrumb: 'Uçak Bileti ve Çarter (DLM)',
    eyebrow: 'DALAMAN UÇUŞ AĞI • İÇ HAT VE ÇARTER SEFERLERİ 2026',
    h1: 'Dalaman Havalimanı (DLM) Uçak Bileti ve Sezonluk Çarterler',
    lead: 'Dalaman uçuşlarının yaz ve kış çalışma düzeni: Mayıs–Ekim arası Avrupa/Rusya direkt seferleri, kış boyu İstanbul (IST/SAW) iç hat bağlantıları, havalimanı karşılaştırması ve iniş sonrası transfer adımları.',
    heroAlt: 'Dalaman Uluslararası Havalimanı (DLM) yolcu terminali dış görünümü',
    kpiDirect: 'Dış Hat Çarter: Mayıs – Ekim',
    kpiIst: 'İstanbul (IST/SAW) Yıl Boyu',
    kpiSearch: 'Aviasales · Skyscanner · Google Flights',
    kpiClaim: 'SHY-Yolcu / EU 261 Tazminat',
    btnFinder: 'DLM Uçak Bileti Ara',
    btnAirports: 'DLM vs Antalya vs Bodrum',
    btnFaq: 'SSS',
    btnAirportGuide: 'DLM Terminal ve Otobüs Planı →',
    btnTransfers: 'DLM Havalimanı Transferleri',
  },
};

export function generateStaticParams() {
  return ['en', 'ru', 'de', 'tr'].map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const activeLocale = resolveFlightsLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];

  return buildPageMetadata({
    locale: activeLocale,
    pathname: '/services/flights',
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: HERO_IMAGE,
  });
}

export default function FlightsServicePage({ params }: PageProps) {
  const activeLocale = resolveFlightsLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FLIGHTS_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question[activeLocale],
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer[activeLocale],
      },
    })),
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900">
      <Header locale={activeLocale} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main className="flex-grow">
        {/* Full-bleed Hero */}
        <section className="relative bg-slate-950 overflow-hidden pt-28 pb-16 md:pt-32 md:pb-20">
          <Image
            src={HERO_IMAGE}
            alt={copy.heroAlt}
            fill
            priority
            className="object-cover opacity-50"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/35" />

          <div className="portal-container relative z-10">
            {/* Breadcrumbs */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs text-slate-300/90 mb-5"
            >
              <Link
                href={`/${activeLocale}`}
                className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
              >
                <FaHome size={11} className="text-cyan-300" />
                <span>{copy.home}</span>
              </Link>
              <FaChevronRight size={9} className="text-white/40" />
              <Link
                href={`/${activeLocale}/services`}
                className="hover:text-cyan-300 transition-colors"
              >
                {copy.servicesCrumb}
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

            {/* 4 KPI Badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1.5 rounded-lg bg-cyan-500/20 backdrop-blur-sm border border-cyan-400/30 text-xs font-bold text-cyan-100">
                {copy.kpiDirect}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-emerald-500/20 backdrop-blur-sm border border-emerald-400/30 text-xs font-bold text-emerald-200">
                {copy.kpiIst}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-sky-200">
                {copy.kpiSearch}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-amber-500/20 backdrop-blur-sm border border-amber-400/35 text-xs font-bold text-amber-200">
                {copy.kpiClaim}
              </span>
            </div>

            {/* Anchors + Airport Guide & Transfers CTAs */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#flight-finder"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-cyan-600/25"
              >
                <FaPlane size={12} />
                <span>{copy.btnFinder}</span>
              </a>
              <a
                href="#airports-compare"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaPlaneArrival size={12} className="text-sky-300" />
                <span>{copy.btnAirports}</span>
              </a>
              <a
                href="#flights-faq"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaQuestionCircle size={12} className="text-indigo-300" />
                <span>{copy.btnFaq}</span>
              </a>
              <Link
                href={`/${activeLocale}/services/transfers`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg"
              >
                <FaShuttleVan size={12} />
                <span>{copy.btnTransfers}</span>
              </Link>
              <Link
                href={`/${activeLocale}/articles/airport-dalaman`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold tracking-wide transition-colors shadow-lg"
              >
                <span>{copy.btnAirportGuide}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Main Interactive Flights Hub */}
        <section className="py-10 md:py-14">
          <div className="portal-container">
            <FlightsClient locale={activeLocale} />
          </div>
        </section>
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
