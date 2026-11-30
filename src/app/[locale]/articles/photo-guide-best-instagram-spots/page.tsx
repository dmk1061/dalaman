import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaCamera,
  FaCar,
  FaChevronRight,
  FaHome,
  FaQuestionCircle,
  FaRoute,
  FaShieldAlt,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import PhotoGuideClient from './PhotoGuideClient';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';
import {
  PHOTO_GUIDE_FAQS,
  resolvePhotoGuideLocale,
  type LocaleCode,
} from '@/lib/photo-guide-hub';

type PageProps = {
  params: {
    locale: string;
  };
};

interface PhotoGuidePageCopy {
  metaTitle: string;
  metaDescription: string;
  home: string;
  routesCrumb: string;
  pageCrumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  heroAlt: string;
  kpiSpots: string;
  kpiGps: string;
  kpiRoutes: string;
  kpiDrones: string;
  btnSpots: string;
  btnRoutes: string;
  btnRules: string;
  btnFaq: string;
  btnCar: string;
}

const HERO_IMAGE = '/images/nature-parks/oludeniz-lagoon.jpg';

const PAGE_COPY: Record<LocaleCode, PhotoGuidePageCopy> = {
  ru: {
    metaTitle:
      'Фотогид по побережью Даламана, Фетхие и Каша 2026: 12 лучших панорам, GPS-точек и правила дронов SHGM',
    metaDescription:
      'Лучшие локации для съёмок и закатов от Датчи до Каша: Олюдениз и Фаралья, пляж Капуташ, гробницы Дальяна, Книдос, Кекова и Патара. Точные GPS-координаты, время света, 3 маршрута и законы дронов.',
    home: 'Главная',
    routesCrumb: 'Маршруты',
    pageCrumb: 'Фотогид и панорамы',
    eyebrow: 'ФОТОГИД ПО БИРЮЗОВОМУ ПОБЕРЕЖЬЮ • ДАТЧА — ДАЛАМАН — ФЕТХИЕ — КАШ',
    h1: 'Лучшие фото-панорамы и точки съёмки от Датчи до Каша',
    lead: '12 проверенных видовых площадок с реальными фотографиями, точными GPS-координатами для Google Maps, подсказками по лучшему солнцу (бирюзовый полдень vs золотой час), 3 фото-маршрутами на день и актуальными запретами SHGM для дронов.',
    heroAlt: 'Панорама Голубой лагуны Олюдениз с горной смотровой трассы в районе Фетхие',
    kpiSpots: '12 топовых панорам и бухт',
    kpiGps: 'Точные GPS для Google Maps',
    kpiRoutes: '3 фото-маршрута под свет',
    kpiDrones: 'Правила дронов SHGM 2026',
    btnSpots: '12 фото-точек',
    btnRoutes: 'Маршруты под солнце',
    btnRules: 'Дроны и штативы',
    btnFaq: 'FAQ',
    btnCar: 'Аренда авто для выездов →',
  },
  en: {
    metaTitle:
      'Dalaman, Fethiye & Kaş Photo Guide 2026: 12 Best Viewpoints, GPS Spots & SHGM Drone Laws',
    metaDescription:
      'Top photography locations along Turkey’s Turquoise Coast from Datça to Kaş: Ölüdeniz Lagoon, Butterfly Valley, Kaputaş, Dalyan Tombs, Knidos, Kekova & Patara with GPS pins and best light hours.',
    home: 'Home',
    routesCrumb: 'Routes',
    pageCrumb: 'Coastal Photo Guide',
    eyebrow: 'TURQUOISE COAST PHOTO GUIDE • DATÇA — DALAMAN — FETHİYE — KAŞ',
    h1: '12 Best Scenic Viewpoints & Photo Spots From Datça to Kaş',
    lead: 'Curated coastal overlooks with real photos, Google Maps GPS coordinates, sun-window tips (noon turquoise vs. golden hour), 3 full-day routes, and 2026 Turkish SHGM drone compliance.',
    heroAlt: 'Aerial panoramic view of Ölüdeniz Blue Lagoon surrounded by pine mountains in Fethiye',
    kpiSpots: '12 Curated Photo Spots',
    kpiGps: 'Exact Google Maps GPS',
    kpiRoutes: '3 Sun-Synced Day Runs',
    kpiDrones: 'SHGM Drone Rules 2026',
    btnSpots: 'Explore 12 Spots',
    btnRoutes: '3 Day Itineraries',
    btnRules: 'Drone Rules',
    btnFaq: 'FAQ',
    btnCar: 'Rent a Car →',
  },
  de: {
    metaTitle:
      'Fotoguide Dalaman, Fethiye & Kaş 2026: 12 beste Aussichtspunkte, GPS & SHGM-Drohnenregeln',
    metaDescription:
      'Die besten Fotospots der türkischen Südküste von Datça bis Kaş: Ölüdeniz, Schmetterlingstal, Kaputaş, Dalyan, Knidos, Kekova & Patara mit GPS-Daten, Lichtzeiten und 3 Tagestouren.',
    home: 'Startseite',
    routesCrumb: 'Routen',
    pageCrumb: 'Fotoguide & Panoramen',
    eyebrow: 'FOTOGUIDE TÜRKISKÜSTE • DATÇA — DALAMAN — FETHİYE — KAŞ',
    h1: 'Die 12 schönsten Fotospots & Panoramen von Datça bis Kaş',
    lead: 'Geprüfte Aussichtspunkte mit echten Küstenfotos, Google-Maps-Koordinaten, Tipps für das perfekte Licht, 3 Tages-Fotorouten und aktuellen türkischen Drohnenregeln (SHGM).',
    heroAlt: 'Panoramablick auf die Blaue Lagune von Ölüdeniz bei Fethiye in der Türkei',
    kpiSpots: '12 Top-Panoramen',
    kpiGps: 'Direkte GPS-Links',
    kpiRoutes: '3 Sonnenstands-Routen',
    kpiDrones: 'SHGM Drohnenrecht 2026',
    btnSpots: '12 Fotospots',
    btnRoutes: 'Tagesrouten',
    btnRules: 'Drohnen & Stative',
    btnFaq: 'FAQ',
    btnCar: 'Mietwagen für die Tour →',
  },
  tr: {
    metaTitle:
      'Datça, Fethiye ve Kaş Fotoğraf Rehberi 2026: En İyi 12 Manzara Noktası, GPS ve SHGM Drone Kuralları',
    metaDescription:
      'Datça’dan Kaş’a Turkuaz Kıyı’nın en iyi çekim noktaları: Ölüdeniz, Kelebekler Vadisi, Kaputaş, Dalyan, Knidos, Kekova ve Patara GPS konumları, ışık saatleri ve 3 günlük rota.',
    home: 'Ana Sayfa',
    routesCrumb: 'Rotalar',
    pageCrumb: 'Fotoğraf ve Manzara Rehberi',
    eyebrow: 'TURKUAZ KIYI FOTOĞRAF REHBERİ • DATÇA — DALAMAN — FETHİYE — KAŞ',
    h1: 'Datça’dan Kaş’a En İyi 12 Fotoğraf ve Manzara Noktası',
    lead: 'Gerçek kıyı görselleri, Google Maps GPS konumları, öğle turkuazı ve altın saat tavsiyeleri, 3 günübirlik fotoğraf rotası ve 2026 SHGM İHA kuralları.',
    heroAlt: 'Fethiye Ölüdeniz Mavi Lagün ve çam dağlarının yukarıdan panoramik görünümü',
    kpiSpots: '12 Seçkin Çekim Noktası',
    kpiGps: 'Doğrudan GPS Koordinatı',
    kpiRoutes: '3 Işık Uyumlu Rota',
    kpiDrones: 'SHGM Drone Kuralları 2026',
    btnSpots: '12 Çekim Noktası',
    btnRoutes: '3 Günlük Rotalar',
    btnRules: 'Drone ve Kurallar',
    btnFaq: 'SSS',
    btnCar: 'Rota İçin Araç Kirala →',
  },
};

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ru' }, { locale: 'de' }, { locale: 'tr' }];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const activeLocale = resolvePhotoGuideLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];

  return buildPageMetadata({
    locale: activeLocale,
    pathname: '/articles/photo-guide-best-instagram-spots',
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: HERO_IMAGE,
  });
}

export default function PhotoGuideArticlePage({ params }: PageProps) {
  const activeLocale = resolvePhotoGuideLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/${activeLocale}/articles/photo-guide-best-instagram-spots`;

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
          name: copy.routesCrumb,
          item: `${siteUrl}/${activeLocale}/routes`,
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
      '@type': 'Article',
      headline: copy.h1,
      description: copy.metaDescription,
      url: pageUrl,
      image: `${siteUrl}${HERO_IMAGE}`,
      author: {
        '@type': 'Organization',
        name: 'Dalaman Guide',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: PHOTO_GUIDE_FAQS.map((faq) => ({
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
        {/* Full-bleed Photo Hero */}
        <section className="relative bg-slate-950 overflow-hidden pt-28 pb-16 md:pt-32 md:pb-20">
          <Image
            src={HERO_IMAGE}
            alt={copy.heroAlt}
            fill
            priority
            className="object-cover opacity-55"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/65 to-slate-950/30" />

          <div className="portal-container relative z-10">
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
                href={`/${activeLocale}/routes`}
                className="hover:text-cyan-300 transition-colors"
              >
                {copy.routesCrumb}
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
                {copy.kpiSpots}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-emerald-500/20 backdrop-blur-sm border border-emerald-400/30 text-xs font-bold text-emerald-200">
                {copy.kpiGps}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-amber-500/20 backdrop-blur-sm border border-amber-400/35 text-xs font-bold text-amber-200">
                {copy.kpiRoutes}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-sky-200">
                {copy.kpiDrones}
              </span>
            </div>

            {/* Quick Anchors + Car Rental CTA */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#spots-catalog"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-cyan-600/25"
              >
                <FaCamera size={12} />
                <span>{copy.btnSpots}</span>
              </a>
              <a
                href="#photo-routes"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaRoute size={12} className="text-sky-200" />
                <span>{copy.btnRoutes}</span>
              </a>
              <a
                href="#drone-rules"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaShieldAlt size={12} className="text-emerald-300" />
                <span>{copy.btnRules}</span>
              </a>
              <a
                href="#photo-faq"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaQuestionCircle size={12} className="text-amber-200" />
                <span>{copy.btnFaq}</span>
              </a>
              <Link
                href={`/${activeLocale}/services/car-rental`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold tracking-wide transition-colors shadow-lg"
              >
                <FaCar size={12} />
                <span>{copy.btnCar}</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-10 md:py-14">
          <div className="portal-container">
            <PhotoGuideClient locale={activeLocale} />
          </div>
        </section>
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
