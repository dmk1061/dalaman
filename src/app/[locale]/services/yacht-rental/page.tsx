import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaAnchor,
  FaCalculator,
  FaChevronRight,
  FaExternalLinkAlt,
  FaHome,
  FaQuestionCircle,
  FaShip,
  FaWallet,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import YachtRentalClient from './YachtRentalClient';
import { buildPageMetadata } from '@/lib/seo';
import {
  YACHT_RENTAL_FAQS,
  resolveYachtRentalLocale,
  type LocaleCode,
} from '@/lib/yacht-rental-hub';

type PageProps = {
  params: {
    locale: string;
  };
};

interface YachtRentalPageCopy {
  metaTitle: string;
  metaDescription: string;
  home: string;
  servicesCrumb: string;
  pageCrumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  heroAlt: string;
  kpiDlm: string;
  kpiFormats: string;
  kpiCalc: string;
  kpiPlatforms: string;
  btnFormats: string;
  btnCalc: string;
  btnCosts: string;
  btnPlatforms: string;
  btnFaq: string;
  btnFleet: string;
}

const HERO_IMAGE = '/images/yachting-fleet/turkish-gulet.jpg';

const PAGE_COPY: Record<LocaleCode, YachtRentalPageCopy> = {
  ru: {
    metaTitle:
      'Аренда яхт и гулет в Гёджеке, Фетхие и Мармарисе (2026): форматы, расчёт на человека и площадки',
    metaDescription:
      'Как снять яхту, катамаран или турецкий гулет в регионе Даламан в 2026 году: дневные прогулки, недельные «Голубые круизы» с поваром и Bareboat, калькулятор с Transitlog и APA, Viravira, Click&Boat и Boataround.',
    home: 'Главная',
    servicesCrumb: 'Услуги',
    pageCrumb: 'Аренда яхт и гулет',
    eyebrow: 'ЧАРТЕР И БРОНИРОВАНИЕ 2026 • ГЁДЖЕК — ФЕТХИЕ — МАРМАРИС',
    h1: 'Аренда яхт, катамаранов и турецких гулет в регионе Даламан',
    lead: 'Прикладной гид по аренде без навязанных посредников: чем дневная прогулка отличается от недельного гулета с шеф-поваром и Bareboat-парусника, сколько выходит на 1 человека со всеми доплатами (Transitlog, APA) и на каких площадках искать суда.',
    heroAlt: 'Традиционный деревянный турецкий гулет на якоре в бирюзовой бухте побережья Муглы',
    kpiDlm: 'Гёджек в 20 мин от аэропорта DLM',
    kpiFormats: '1 день · Гулет 7 дн. · Bareboat',
    kpiCalc: 'Честная смета на 1 человека',
    kpiPlatforms: 'Viravira · Click&Boat · Boataround',
    btnFormats: '3 формата аренды',
    btnCalc: 'Калькулятор на компанию',
    btnCosts: 'Скрытые доплаты и порты',
    btnPlatforms: 'Где бронировать',
    btnFaq: 'FAQ',
    btnFleet: 'Сравнить 26 моделей лодок →',
  },
  en: {
    metaTitle:
      'Yacht & Wooden Gulet Rental in Göcek, Fethiye & Marmaris (2026): Formats, Costs & Platforms',
    metaDescription:
      'Practical 2026 charter booking guide around Dalaman: day boats vs. crewed Blue Cruise gulets vs. bareboat sailing/catamarans, per-person cost calculator (Transitlog, cleaning, APA) & trusted aggregators.',
    home: 'Home',
    servicesCrumb: 'Services',
    pageCrumb: 'Yacht & Gulet Charter',
    eyebrow: 'CHARTER & BOOKING GUIDE 2026 • GÖCEK — FETHİYE — MARMARİS',
    h1: 'Yacht, Catamaran & Wooden Gulet Rental Around Dalaman',
    lead: 'Compare single-day bay escapes, week-long crewed Blue Cruise gulets, and bareboat sailboats clearly. Calculate real per-person costs including Transitlog, cleaning, APA meals, and skippers—then browse trusted charter marketplaces.',
    heroAlt: 'Traditional wooden Turkish gulet anchored inside a sheltered turquoise cove near Göcek',
    kpiDlm: 'Göcek marinas 20 min from DLM',
    kpiFormats: 'Day Trips · Crewed Gulet · Bareboat',
    kpiCalc: 'Transparent per-guest estimator',
    kpiPlatforms: 'Viravira · Click&Boat · Boataround',
    btnFormats: '3 Charter Formats',
    btnCalc: 'Per-Person Calculator',
    btnCosts: 'Mandatory Extras & Ports',
    btnPlatforms: 'Booking Platforms',
    btnFaq: 'FAQ',
    btnFleet: 'Compare 26 Fleet Models →',
  },
  de: {
    metaTitle:
      'Yacht- & Gulet-Charter in Göcek, Fethiye & Marmaris (2026): Formate, Kosten & Portale',
    metaDescription:
      'Praktischer Charter-Ratgeber 2026 rund um Dalaman: Tagesausflug vs. Crewed Holz-Gulet vs. Bareboat Segelyacht/Katamaran, Kostenrechner pro Person inkl. Transitlog & APA sowie geprüfte Portale.',
    home: 'Startseite',
    servicesCrumb: 'Services',
    pageCrumb: 'Yacht- & Gulet-Charter',
    eyebrow: 'CHARTER & BUCHUNG 2026 • GÖCEK — FETHİYE — MARMARİS',
    h1: 'Yacht-, Katamaran- und Gulet-Miete in der Region Dalaman',
    lead: 'Vergleichen Sie Tagesboote, wöchentliche Holz-Gulets mit Privatkoch und Bareboat-Segelyachten. Berechnen Sie den echten Preis pro Person inklusive Transitlog, Reinigung und APA.',
    heroAlt: 'Traditionelles türkisches Holz-Gulet in einer geschützten Bucht vor Göcek',
    kpiDlm: 'Göcek nur 20 Min. ab DLM',
    kpiFormats: 'Tagestour · Crewed Gulet · Bareboat',
    kpiCalc: 'Kostenrechner pro Person',
    kpiPlatforms: 'Viravira · Click&Boat · Boataround',
    btnFormats: '3 Charter-Formate',
    btnCalc: 'Preis pro Person berechnen',
    btnCosts: 'Nebenkosten & Häfen',
    btnPlatforms: 'Buchungsportale',
    btnFaq: 'FAQ',
    btnFleet: '26 Bootsmodelle vergleichen →',
  },
  tr: {
    metaTitle:
      'Göcek, Fethiye ve Marmaris Yat ve Gulet Kiralama (2026): Formatlar, Maliyet ve Platformlar',
    metaDescription:
      '2026 Dalaman bölgesi yat ve gulet kiralama rehberi: günlük özel tur, aşçılı haftalık Mavi Yolculuk guleti ve bareboat yelkenli/katamaran farkları, kişi başı bütçe hesaplayıcı ve güvenilir portallar.',
    home: 'Ana Sayfa',
    servicesCrumb: 'Hizmetler',
    pageCrumb: 'Yat ve Gulet Kiralama',
    eyebrow: 'KİRALAMA VE REZERVASYON 2026 • GÖCEK — FETHİYE — MARMARİS',
    h1: 'Dalaman Bölgesinde Yat, Katamaran ve Ahşap Gulet Kiralama',
    lead: 'Günlük tekne turu, tam mürettebatlı haftalık gulet ve kaptansız yelkenli/katamaran arasındaki gerçek farkları görün; Transitlog, son temizlik ve kumanya dahil kişi başı maliyeti hesaplayın.',
    heroAlt: 'Göcek koylarında demirli geleneksel ahşap Türk guleti',
    kpiDlm: 'Göcek marinaları DLM’ye 20 dk',
    kpiFormats: 'Günlük · Haftalık Gulet · Bareboat',
    kpiCalc: 'Kişi başı şeffaf maliyet',
    kpiPlatforms: 'Viravira · Click&Boat · Boataround',
    btnFormats: '3 Kiralama Formatı',
    btnCalc: 'Kişi Başı Hesaplayıcı',
    btnCosts: 'Ek Masraflar ve Marinalar',
    btnPlatforms: 'Güvenilir Platformlar',
    btnFaq: 'SSS',
    btnFleet: '26 Tekne Modelini Kıyasla →',
  },
};

export function generateStaticParams() {
  return ['en', 'ru', 'de', 'tr'].map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const activeLocale = resolveYachtRentalLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];

  return buildPageMetadata({
    locale: activeLocale,
    pathname: '/services/yacht-rental',
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: HERO_IMAGE,
  });
}

export default function YachtRentalPage({ params }: PageProps) {
  const activeLocale = resolveYachtRentalLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: YACHT_RENTAL_FAQS.map((faq) => ({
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

            {/* 4 Key KPI Badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1.5 rounded-lg bg-emerald-500/20 backdrop-blur-sm border border-emerald-400/30 text-xs font-bold text-emerald-200">
                {copy.kpiDlm}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-cyan-100">
                {copy.kpiFormats}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-amber-200">
                {copy.kpiCalc}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-sky-200">
                {copy.kpiPlatforms}
              </span>
            </div>

            {/* Anchors + Fleet CTA */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#charter-formats"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-cyan-600/25"
              >
                <FaAnchor size={12} />
                <span>{copy.btnFormats}</span>
              </a>
              <a
                href="#charter-calculator"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-emerald-600/25"
              >
                <FaCalculator size={12} />
                <span>{copy.btnCalc}</span>
              </a>
              <a
                href="#hidden-costs"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaWallet size={12} className="text-amber-300" />
                <span>{copy.btnCosts}</span>
              </a>
              <a
                href="#booking-platforms"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaExternalLinkAlt size={11} className="text-sky-300" />
                <span>{copy.btnPlatforms}</span>
              </a>
              <a
                href="#yacht-rental-faq"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaQuestionCircle size={12} className="text-indigo-300" />
                <span>{copy.btnFaq}</span>
              </a>
              <Link
                href={`/${activeLocale}/yachting/fleet`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold tracking-wide transition-colors shadow-lg"
              >
                <FaShip size={12} />
                <span>{copy.btnFleet}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Main Interactive Yacht Rental Hub */}
        <section className="py-10 md:py-14">
          <div className="portal-container">
            <YachtRentalClient locale={activeLocale} />
          </div>
        </section>
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
