import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaChevronRight,
  FaHome,
  FaPlaneArrival,
  FaQuestionCircle,
  FaShieldAlt,
  FaShuttleVan,
  FaTable,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import TransfersClient from './TransfersClient';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';
import {
  TRANSFER_FAQS,
  resolveTransfersLocale,
  type LocaleCode,
} from '@/lib/transfers-hub';

type PageProps = {
  params: {
    locale: string;
  };
};

interface TransfersPageCopy {
  metaTitle: string;
  metaDescription: string;
  home: string;
  servicesCrumb: string;
  pageCrumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  heroAlt: string;
  serviceName: string;
  kpiPrebook: string;
  kpiVito: string;
  kpiLegal: string;
  kpiWait: string;
  btnPlanner: string;
  btnRates: string;
  btnRules: string;
  btnFaq: string;
  btnAirportGuide: string;
}

const HERO_IMAGE = '/images/transport/yellow-taxi-turkey.jpg';

const PAGE_COPY: Record<LocaleCode, TransfersPageCopy> = {
  ru: {
    metaTitle:
      'Трансферы и такси из аэропорта Даламан (DLM) 2026: цены в Фетхие, Мармарис, Каш, Гёчек и минивэны Vito',
    metaDescription:
      'Удобный подбор трансфера из аэропорта Даламан (DLM) в 2026 году: фиксированный предзаказ Kiwitaxi и GetTransfer, минивэны Mercedes Vito и Sprinter, тарифы официального такси DLM и правила TÜRSAB D2.',
    home: 'Главная',
    servicesCrumb: 'Услуги',
    pageCrumb: 'Трансферы и такси (DLM)',
    eyebrow: 'ПРЕДЗАКАЗ ТРАНСФЕРА ИЗ АЭРОПОРТА ДАЛАМАН (DLM) • 2026',
    h1: 'Индивидуальные трансферы и такси из аэропорта Даламан (DLM)',
    lead: 'Всё для комфортного выезда из терминала сразу к отелю, вилле или яхтенной марине: интерактивный расчёт цены по 8 курортам (Фетхие, Гёчек, Мармарис, Каш, Датча, Дальян), сравнение Kiwitaxi и GetTransfer с официальным такси DLM и правила легальности TÜRSAB D2.',
    heroAlt: 'Такси и пассажирский транспорт у побережья Даламана в Турции',
    serviceName: 'Трансферы из аэропорта Даламан (DLM)',
    kpiPrebook: 'Kiwitaxi и GetTransfer',
    kpiVito: 'Седаны · Vito VIP · Sprinter',
    kpiLegal: 'Лицензия TÜRSAB D2 + U-ETDS',
    kpiWait: 'Ожидание рейса до 60 мин',
    btnPlanner: 'Рассчитать трансфер',
    btnRates: 'Таблица цен 2026',
    btnRules: 'TÜRSAB D2',
    btnFaq: 'FAQ',
    btnAirportGuide: 'Терминалы и автобусы DLM →',
  },
  en: {
    metaTitle:
      'Dalaman Airport (DLM) Transfers & Taxi 2026: Fethiye, Göcek, Marmaris & Kaş Prices',
    metaDescription:
      'Compare private transfers from Dalaman Airport (DLM) in 2026: fixed-rate Kiwitaxi & GetTransfer pre-booking, Mercedes Vito minivans, official DLM yellow taxi fares, and TÜRSAB D2 legality.',
    home: 'Home',
    servicesCrumb: 'Services',
    pageCrumb: 'Transfers & Taxi (DLM)',
    eyebrow: 'DALAMAN AIRPORT (DLM) PRIVATE TRANSFERS • 2026',
    h1: 'Private Transfers & Airport Taxi from Dalaman (DLM)',
    lead: 'Direct door-to-door rides from Dalaman arrivals to your hotel, villa or yacht marina: interactive price estimator across 8 coastal resorts, Kiwitaxi & GetTransfer vs. official rank taxi comparison, and TÜRSAB D2 compliance rules.',
    heroAlt: 'Yellow Turkish taxi and coastal airport transfer transport in Turkey',
    serviceName: 'Dalaman Airport (DLM) Private Transfers',
    kpiPrebook: 'Kiwitaxi & GetTransfer',
    kpiVito: 'Sedan · Vito VIP · Sprinter',
    kpiLegal: 'TÜRSAB D2 + U-ETDS Verified',
    kpiWait: '60 Min Flight-Synced Wait',
    btnPlanner: 'Calculate Transfer',
    btnRates: '2026 Rate Table',
    btnRules: 'TÜRSAB D2',
    btnFaq: 'FAQ',
    btnAirportGuide: 'DLM Terminal & Bus Map →',
  },
  de: {
    metaTitle:
      'Flughafentransfer Dalaman (DLM) & Taxi 2026: Preise nach Fethiye, Göcek, Marmaris & Kaş',
    metaDescription:
      'Privater Flughafentransfer ab Dalaman (DLM) 2026: Festpreise über Kiwitaxi & GetTransfer, Mercedes Vito Minivans, offizielle DLM-Taxitarife und TÜRSAB-D2-Sicherheit.',
    home: 'Startseite',
    servicesCrumb: 'Services',
    pageCrumb: 'Transfers & Taxi (DLM)',
    eyebrow: 'FLUGHAFENTRANSFER AB DALAMAN (DLM) • 2026',
    h1: 'Private Transfers & Flughafentaxi ab Dalaman (DLM)',
    lead: 'Direkt vom Terminal zum Hotel, zur Villa oder in die Marina: interaktiver Routenrechner für 8 Küstenorte, Preisvergleich zwischen Kiwitaxi/GetTransfer und offiziellem Taxistand sowie TÜRSAB-D2-Regeln.',
    heroAlt: 'Türkisches Taxi und Küstentransfer nahe Dalaman',
    serviceName: 'Flughafentransfer Dalaman (DLM)',
    kpiPrebook: 'Kiwitaxi & GetTransfer',
    kpiVito: 'Limousine · Vito VIP · Sprinter',
    kpiLegal: 'TÜRSAB D2 + U-ETDS Legal',
    kpiWait: '60 Min. Flugverfolgung',
    btnPlanner: 'Transfer berechnen',
    btnRates: 'Preistabelle 2026',
    btnRules: 'TÜRSAB D2',
    btnFaq: 'FAQ',
    btnAirportGuide: 'DLM Terminal & Busse →',
  },
  tr: {
    metaTitle:
      'Dalaman Havalimanı (DLM) Transfer ve Taksi 2026: Fethiye, Göcek, Marmaris ve Kaş Fiyatları',
    metaDescription:
      '2026 Dalaman Havalimanı (DLM) özel transfer rehberi: Kiwitaxi ve GetTransfer sabit fiyat karşılaştırması, Mercedes Vito VIP minibüsler, resmi taksi tarifeleri ve TÜRSAB D2 kuralları.',
    home: 'Ana Sayfa',
    servicesCrumb: 'Hizmetler',
    pageCrumb: 'Transfer ve Taksi (DLM)',
    eyebrow: 'DALAMAN HAVALİMANI (DLM) ÖZEL TRANSFER • 2026',
    h1: 'Dalaman Havalimanı (DLM) Özel Transfer ve Taksi Rehberi',
    lead: 'Terminal çıkışından doğrudan otele, villaya veya yat marinasına ulaşım: 8 sahil bölgesi için interaktif fiyat hesaplayıcı, Kiwitaxi / GetTransfer ve resmi sarı taksi karşılaştırması, TÜRSAB D2 yasal kontrol listesi.',
    heroAlt: 'Dalaman bölgesinde sarı taksi ve karayolu ulaşımı',
    serviceName: 'Dalaman Havalimanı (DLM) Özel Transfer',
    kpiPrebook: 'Kiwitaxi ve GetTransfer',
    kpiVito: 'Sedan · Vito VIP · Sprinter',
    kpiLegal: 'TÜRSAB D2 + U-ETDS Uyumlu',
    kpiWait: '60 Dk Uçuş Takipli Bekleme',
    btnPlanner: 'Transfer Hesapla',
    btnRates: '2026 Fiyat Tablosu',
    btnRules: 'TÜRSAB D2',
    btnFaq: 'SSS',
    btnAirportGuide: 'DLM Terminal ve Havaş →',
  },
};

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ru' }, { locale: 'de' }, { locale: 'tr' }];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const activeLocale = resolveTransfersLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];

  return buildPageMetadata({
    locale: activeLocale,
    pathname: '/services/transfers',
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: HERO_IMAGE,
  });
}

export default function TransfersServicePage({ params }: PageProps) {
  const activeLocale = resolveTransfersLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/${activeLocale}/services/transfers`;

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: copy.home,
          item: `${siteUrl}/${activeLocale}`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: copy.servicesCrumb,
          item: `${siteUrl}/${activeLocale}/services`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: copy.pageCrumb,
          item: pageUrl,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: copy.serviceName,
      description: copy.metaDescription,
      url: pageUrl,
      areaServed: {
        '@type': 'Place',
        name: 'Dalaman Airport (DLM), Muğla & Antalya Coast, Turkey',
      },
      provider: {
        '@type': 'Organization',
        name: 'Dalaman Guide',
        url: siteUrl,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: TRANSFER_FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question[activeLocale],
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer[activeLocale],
        },
      })),
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900">
      <Header locale={activeLocale} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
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
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-950/35" />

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
                {copy.kpiPrebook}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-emerald-500/20 backdrop-blur-sm border border-emerald-400/30 text-xs font-bold text-emerald-200">
                {copy.kpiVito}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-sky-200">
                {copy.kpiLegal}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-amber-500/20 backdrop-blur-sm border border-amber-400/35 text-xs font-bold text-amber-200">
                {copy.kpiWait}
              </span>
            </div>

            {/* Anchors + Airport Guide Bridge */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#planner"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-cyan-600/25"
              >
                <FaShuttleVan size={12} />
                <span>{copy.btnPlanner}</span>
              </a>
              <a
                href="#rates"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaTable size={12} className="text-sky-200" />
                <span>{copy.btnRates}</span>
              </a>
              <a
                href="#rules"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaShieldAlt size={12} className="text-emerald-300" />
                <span>{copy.btnRules}</span>
              </a>
              <a
                href="#transfers-faq"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaQuestionCircle size={12} className="text-amber-200" />
                <span>{copy.btnFaq}</span>
              </a>
              <Link
                href={`/${activeLocale}/articles/airport-dalaman`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold tracking-wide transition-colors shadow-lg"
              >
                <FaPlaneArrival size={12} />
                <span>{copy.btnAirportGuide}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Main Interactive Transfers Hub */}
        <section className="py-10 md:py-14">
          <div className="portal-container">
            <TransfersClient locale={activeLocale} />
          </div>
        </section>
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
