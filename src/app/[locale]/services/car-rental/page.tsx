import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaCar,
  FaChevronRight,
  FaHome,
  FaMotorcycle,
  FaQuestionCircle,
  FaSearch,
  FaShieldAlt,
  FaShuttleVan,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import CarRentalClient from './CarRentalClient';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';
import {
  CAR_RENTAL_FAQS,
  resolveCarRentalLocale,
  type LocaleCode,
} from '@/lib/car-rental-hub';

type PageProps = {
  params: {
    locale: string;
  };
};

interface CarRentalPageCopy {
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
  kpiLocalrent: string;
  kpiNoDeposit: string;
  kpiScooters: string;
  kpiHgs: string;
  btnPlatforms: string;
  btnFleet: string;
  btnScooters: string;
  btnRules: string;
  btnFaq: string;
  btnTransfers: string;
}

const HERO_IMAGE = '/images/cars/hero-car-rental-dlm.jpg';

const PAGE_COPY: Record<LocaleCode, CarRentalPageCopy> = {
  ru: {
    metaTitle:
      'Аренда авто в аэропорту Даламан (DLM) 2026: Localrent без залога и кредитки, DiscoverCars, Yolcu360 и скутеры',
    metaDescription:
      'Актуальный гид 2026 по аренде авто и скутеров в Даламане (DLM), Фетхие, Мармарисе и Каше: Localrent без депозита, стойки терминала DiscoverCars и Yolcu360, прокат скутеров BikesBooking, тоннель Гёчек и HGS.',
    home: 'Главная',
    servicesCrumb: 'Услуги',
    pageCrumb: 'Аренда авто и скутеров (DLM)',
    eyebrow: 'АВТОПРОКАТ В АЭРОПОРТУ ДАЛАМАН (DLM) И ПОБЕРЕЖЬЕ • 2026',
    h1: 'Аренда авто и скутеров в Даламане (DLM): Localrent, DiscoverCars и Yolcu360',
    lead: 'Живые шлюзы бронирования без посредников и фейковых форм: машины без залога и кредитных карт на Localrent, сравнение международных стоек в терминале DLM на DiscoverCars и турецких парков на Yolcu360, прокат скутеров BikesBooking и разбор правил HGS.',
    heroAlt: 'Автомобиль на живописной прибрежной трассе D400 у моря в районе Даламана и Фетхие',
    serviceName: 'Аренда авто в аэропорту Даламан (DLM)',
    kpiLocalrent: 'Localrent · DiscoverCars · Yolcu360',
    kpiNoDeposit: 'Опции €0 без кредитки',
    kpiScooters: 'Скутеры BikesBooking',
    kpiHgs: 'HGS и тоннель Гёчек',
    btnPlatforms: 'Выбрать агрегатор',
    btnFleet: 'Классы и фото авто',
    btnScooters: 'Скутеры и байки',
    btnRules: 'Правила и HGS',
    btnFaq: 'FAQ',
    btnTransfers: 'Нужен трансфер? →',
  },
  en: {
    metaTitle:
      'Dalaman Airport (DLM) Car Rental 2026: Localrent No Deposit, DiscoverCars, Yolcu360 & Scooters',
    metaDescription:
      '2026 guide to renting a car or scooter at Dalaman Airport (DLM), Fethiye, Göcek, Marmaris & Kaş: €0 deposit Localrent deals, DiscoverCars terminal desks, Yolcu360 fleets, BikesBooking & HGS tolls.',
    home: 'Home',
    servicesCrumb: 'Services',
    pageCrumb: 'Car & Scooter Rental (DLM)',
    eyebrow: 'DALAMAN AIRPORT (DLM) & COASTAL CAR RENTAL • 2026',
    h1: 'Car & Scooter Rental in Dalaman (DLM): Localrent, DiscoverCars & Yolcu360',
    lead: 'Real booking gateways with transparent 2026 coastal benchmarks: €0 no-deposit and debit-friendly cars via Localrent, inside-terminal chain desks on DiscoverCars, Turkish fleets on Yolcu360, plus BikesBooking scooters.',
    heroAlt: 'Modern white sedan driving along Turkey sunlit D400 coastal highway near Dalaman',
    serviceName: 'Dalaman Airport (DLM) Car Rental',
    kpiLocalrent: 'Localrent · DiscoverCars · Yolcu360',
    kpiNoDeposit: '€0 / Cash Deposit Filters',
    kpiScooters: 'BikesBooking Scooters',
    kpiHgs: 'HGS & Göcek Tunnel Guide',
    btnPlatforms: 'Compare Platforms',
    btnFleet: 'Fleet & Photo Showcase',
    btnScooters: 'Scooters',
    btnRules: 'Rules & HGS',
    btnFaq: 'FAQ',
    btnTransfers: 'Prefer a Transfer? →',
  },
  de: {
    metaTitle:
      'Mietwagen Flughafen Dalaman (DLM) 2026: Localrent ohne Kaution, DiscoverCars, Yolcu360 & Roller',
    metaDescription:
      'Aktueller Mietwagen-Guide 2026 ab Flughafen Dalaman (DLM) für Fethiye, Göcek, Marmaris & Kaş: Localrent ohne Kreditkarte, Terminal-Schalter auf DiscoverCars, Yolcu360, BikesBooking Roller & HGS-Maut.',
    home: 'Startseite',
    servicesCrumb: 'Services',
    pageCrumb: 'Mietwagen & Roller (DLM)',
    eyebrow: 'MIETWAGEN AM FLUGHAFEN DALAMAN (DLM) • 2026',
    h1: 'Mietwagen & Roller in Dalaman (DLM): Localrent, DiscoverCars & Yolcu360',
    lead: 'Direkte Anbindung an geprüfte Mietwagenportale: Fahrzeuge ohne Kaution und Kreditkarte bei Localrent, alle Terminal-Schalter auf DiscoverCars, türkische Flotten auf Yolcu360 sowie Roller über BikesBooking.',
    heroAlt: 'Weißer Mietwagen auf der sonnigen Küstenstraße D400 bei Dalaman in der Türkei',
    serviceName: 'Mietwagen Flughafen Dalaman (DLM)',
    kpiLocalrent: 'Localrent · DiscoverCars · Yolcu360',
    kpiNoDeposit: 'Filter „Ohne Kaution (€0)“',
    kpiScooters: 'BikesBooking Roller',
    kpiHgs: 'HGS & Göcek-Tunnel',
    btnPlatforms: 'Portale vergleichen',
    btnFleet: 'Fahrzeuge & Preise',
    btnScooters: 'Roller',
    btnRules: 'Regeln & HGS',
    btnFaq: 'FAQ',
    btnTransfers: 'Lieber Transfer? →',
  },
  tr: {
    metaTitle:
      'Dalaman Havalimanı (DLM) Araç Kiralama 2026: Localrent, DiscoverCars, Yolcu360 ve Scooter',
    metaDescription:
      '2026 Dalaman Havalimanı (DLM), Fethiye, Göcek, Marmaris ve Kaş araç kiralama rehberi: Localrent depozitosuz filtreler, DiscoverCars terminal karşılaştırması, Yolcu360 yerli filolar, BikesBooking ve HGS.',
    home: 'Ana Sayfa',
    servicesCrumb: 'Hizmetler',
    pageCrumb: 'Araç ve Scooter Kiralama',
    eyebrow: 'DALAMAN HAVALİMANI (DLM) ARAÇ KİRALAMA • 2026',
    h1: 'Dalaman’da (DLM) Araç ve Scooter Kiralama: Localrent, DiscoverCars ve Yolcu360',
    lead: 'Gerçek rezervasyon platformlarına doğrudan erişim: Localrent ile depozitosuz ve kredi kartsız yerel araçlar, DiscoverCars ile terminal markaları, Yolcu360 ile yerli TRY filoları ve BikesBooking scooter seçenekleri.',
    heroAlt: 'Dalaman ve Fethiye arasındaki D400 Akdeniz sahil yolunda seyreden beyaz otomobil',
    serviceName: 'Dalaman Havalimanı (DLM) Araç Kiralama',
    kpiLocalrent: 'Localrent · DiscoverCars · Yolcu360',
    kpiNoDeposit: '€0 Depozitosuz Seçenekler',
    kpiScooters: 'BikesBooking Scooter',
    kpiHgs: 'HGS ve Göcek Tüneli Rehberi',
    btnPlatforms: 'Platformları Kıyasla',
    btnFleet: 'Araç Filosu ve Görseller',
    btnScooters: 'Scooter',
    btnRules: 'Kurallar ve HGS',
    btnFaq: 'SSS',
    btnTransfers: 'Transfer mi Lazım? →',
  },
};

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ru' }, { locale: 'de' }, { locale: 'tr' }];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const activeLocale = resolveCarRentalLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];

  return buildPageMetadata({
    locale: activeLocale,
    pathname: '/services/car-rental',
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: HERO_IMAGE,
  });
}

export default function CarRentalServicePage({ params }: PageProps) {
  const activeLocale = resolveCarRentalLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/${activeLocale}/services/car-rental`;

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
        name: 'Dalaman Airport (DLM), Fethiye, Göcek, Marmaris, Kaş, Turkey',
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
      mainEntity: CAR_RENTAL_FAQS.map((faq) => ({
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
            className="object-cover opacity-55"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/30" />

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
                {copy.kpiLocalrent}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-emerald-500/20 backdrop-blur-sm border border-emerald-400/30 text-xs font-bold text-emerald-200">
                {copy.kpiNoDeposit}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-amber-500/20 backdrop-blur-sm border border-amber-400/35 text-xs font-bold text-amber-200">
                {copy.kpiScooters}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-sky-200">
                {copy.kpiHgs}
              </span>
            </div>

            {/* Anchors + Transfer Bridge */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#platforms"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-cyan-600/25"
              >
                <FaSearch size={12} />
                <span>{copy.btnPlatforms}</span>
              </a>
              <a
                href="#fleet-showcase"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaCar size={12} className="text-sky-200" />
                <span>{copy.btnFleet}</span>
              </a>
              <a
                href="#scooters"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaMotorcycle size={12} className="text-amber-300" />
                <span>{copy.btnScooters}</span>
              </a>
              <a
                href="#driving-rules"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaShieldAlt size={12} className="text-emerald-300" />
                <span>{copy.btnRules}</span>
              </a>
              <a
                href="#car-rental-faq"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaQuestionCircle size={12} className="text-sky-200" />
                <span>{copy.btnFaq}</span>
              </a>
              <Link
                href={`/${activeLocale}/services/transfers`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold tracking-wide transition-colors shadow-lg"
              >
                <FaShuttleVan size={12} />
                <span>{copy.btnTransfers}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Main Interactive Car Rental Hub */}
        <section className="py-10 md:py-14">
          <div className="portal-container">
            <CarRentalClient locale={activeLocale} />
          </div>
        </section>
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
