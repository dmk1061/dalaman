import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaChevronRight,
  FaCompass,
  FaHome,
  FaMapMarkedAlt,
  FaQuestionCircle,
  FaShieldAlt,
  FaUserTie,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import ExcursionsClient from './ExcursionsClient';
import { buildPageMetadata } from '@/lib/seo';
import {
  EXCURSIONS_FAQS,
  resolveExcursionsLocale,
  type LocaleCode,
} from '@/lib/excursions-hub';

type PageProps = {
  params: {
    locale: string;
  };
};

interface ExcursionsPageCopy {
  metaTitle: string;
  metaDescription: string;
  home: string;
  servicesCrumb: string;
  pageCrumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  heroAlt: string;
  kpiPrivate: string;
  kpiGroup: string;
  kpiRefund: string;
  kpiTursab: string;
  btnPortals: string;
  btnTours: string;
  btnRules: string;
  btnFaq: string;
  btnParagliding: string;
}

const HERO_IMAGE = '/images/canyons-rivers/turgut-waterfall.jpg';

const PAGE_COPY: Record<LocaleCode, ExcursionsPageCopy> = {
  ru: {
    metaTitle:
      'Экскурсии и частные гиды в Даламане, Фетхие, Мармарисе и Каше (2026): Tripster, ToursByLocals, Sputnik8, GetYourGuide',
    metaDescription:
      'Где искать проверенных частных гидов (Tripster, ToursByLocals) и групповые экскурсии по региону Даламан (Sputnik8, GetYourGuide, Viator): параглайдинг в Олюденизе, 12 островов, Дальян, Саклыкент, Кекова и Книдос.',
    home: 'Главная',
    servicesCrumb: 'Услуги',
    pageCrumb: 'Экскурсии и частные гиды',
    eyebrow: 'АВТОРСКИЕ ГИДЫ И АКТИВНЫЕ ТУРЫ 2026 • ДАЛАМАН — ФЕТХИЕ — КАШ',
    h1: 'Экскурсии, активные туры и частные гиды от Датчи до Каша',
    lead: 'Прямые переходы на крупнейшие площадки частных гидов (Tripster на русском и ToursByLocals на английском/немецком) и групповых активностей (Sputnik8, GetYourGuide, Viator) — без отельных наценок и заездов на ненужные фабрики.',
    heroAlt: 'Изумрудные каскады водопада Тургут среди соснового леса на полуострове Мармарис',
    kpiPrivate: 'Частные гиды: Tripster · ToursByLocals',
    kpiGroup: 'Групповые: Sputnik8 · GetYourGuide · Viator',
    kpiRefund: 'Отмена по погоде за 24 ч',
    kpiTursab: 'Проверка лицензий TÜRSAB',
    btnPortals: 'Порталы гидов (RU и EN)',
    btnTours: '6 главных маршрутов',
    btnRules: 'Правила и страховка',
    btnFaq: 'FAQ',
    btnParagliding: '3D-хаб параглайдинга →',
  },
  en: {
    metaTitle:
      'Excursions & Private Local Guides Around Dalaman, Fethiye & Kaş (2026): ToursByLocals, GetYourGuide, Viator, Tripster',
    metaDescription:
      'Compare private local guide marketplaces (ToursByLocals, Tripster) and adventure tour platforms (GetYourGuide, Viator, Sputnik8) for Ölüdeniz paragliding, Dalyan, Saklıkent Gorge, and Kekova.',
    home: 'Home',
    servicesCrumb: 'Services',
    pageCrumb: 'Excursions & Private Guides',
    eyebrow: 'PRIVATE GUIDES & ADVENTURE TOURS 2026 • DALAMAN — FETHİYE — KAŞ',
    h1: 'Excursions, Adventure Tours & Private Local Guides Around Dalaman',
    lead: 'Find Ministry-licensed private guides on ToursByLocals (English/German) and Tripster (Russian), or compare shared boat cruises, Ölüdeniz paragliding, and Saklıkent safaris on GetYourGuide, Viator, and Sputnik8.',
    heroAlt: 'Turgut Waterfall cascades surrounded by shaded Mediterranean forest near Marmaris',
    kpiPrivate: 'Private Guides: ToursByLocals · Tripster',
    kpiGroup: 'Shared: GetYourGuide · Viator · Sputnik8',
    kpiRefund: 'Free 24h Weather Rescheduling',
    kpiTursab: 'TÜRSAB & Kokart Vetted',
    btnPortals: 'Guide Marketplaces (EN & RU)',
    btnTours: '6 Top Coastal Tours',
    btnRules: 'Insurance & Scams',
    btnFaq: 'FAQ',
    btnParagliding: 'Paragliding 3D Hub →',
  },
  de: {
    metaTitle:
      'Ausflüge & Privatguides Dalaman, Fethiye & Kaş (2026): ToursByLocals, GetYourGuide, Viator & Tripster',
    metaDescription:
      'Geprüfte Portale für private Reiseleiter (ToursByLocals, Tripster) und Gruppenausflüge (GetYourGuide, Viator, Sputnik8): Paragliding Ölüdeniz, Dalyan, Saklıkent & Kekova.',
    home: 'Startseite',
    servicesCrumb: 'Services',
    pageCrumb: 'Ausflüge & Privatguides',
    eyebrow: 'PRIVATGUIDES & ERLEBNISTOUREN 2026 • DALAMAN — FETHİYE — KAŞ',
    h1: 'Ausflüge, Aktivtouren & private Guides in der Region Dalaman',
    lead: 'Direktzugang zu lizenzierten Privatguides auf ToursByLocals und Tripster sowie geprüften Gruppen- und Bootstouren auf GetYourGuide, Viator und Sputnik8 — ohne überteuerte Hotel-Aufschläge.',
    heroAlt: 'Wasserfall Turgut inmitten schattiger Kiefernwälder auf der Halbinsel Marmaris',
    kpiPrivate: 'Privatguides: ToursByLocals · Tripster',
    kpiGroup: 'Gruppen: GetYourGuide · Viator',
    kpiRefund: '24h kostenlose Umbuchung',
    kpiTursab: 'TÜRSAB & Kokart geprüft',
    btnPortals: 'Guide-Portale (EN & RU)',
    btnTours: '6 Top-Ausflüge',
    btnRules: 'Versicherungs-Check',
    btnFaq: 'FAQ',
    btnParagliding: 'Paragliding 3D-Hub →',
  },
  tr: {
    metaTitle:
      'Dalaman, Fethiye ve Kaş Turları ve Özel Rehberler (2026): ToursByLocals, GetYourGuide, Viator, Tripster',
    metaDescription:
      'Fethiye, Marmaris, Dalyan ve Kaş çevresinde kokartlı özel rehber (ToursByLocals, Tripster) ve grup/aktivite turları (GetYourGuide, Viator, Sputnik8) rehberi.',
    home: 'Ana Sayfa',
    servicesCrumb: 'Hizmetler',
    pageCrumb: 'Turlar ve Özel Rehberler',
    eyebrow: 'ÖZEL REHBERLER VE AKTİF TURLAR 2026 • DALAMAN — FETHİYE — KAŞ',
    h1: 'Dalaman Bölgesinde Günübirlik Turlar, Aktiviteler ve Özel Rehberler',
    lead: 'Bireysel kokartlı rehberler için ToursByLocals (İngilizce) ve Tripster (Rusça), tekne, paraşüt ve kanyon turları için GetYourGuide, Viator ve Sputnik8 platformlarını tek yerden karşılaştırın.',
    heroAlt: 'Marmaris ormanları içinde yer alan serin Turgut Şelalesi',
    kpiPrivate: 'Özel Rehber: ToursByLocals · Tripster',
    kpiGroup: 'Grup: GetYourGuide · Viator · Sputnik8',
    kpiRefund: 'Hava Şartlarında İade Güvencesi',
    kpiTursab: 'TÜRSAB ve Kokart Uyumlu',
    btnPortals: 'Rehber ve Tur Platformları',
    btnTours: '6 Popüler Rota',
    btnRules: 'Sigorta ve Lisans Kuralları',
    btnFaq: 'SSS',
    btnParagliding: 'Yamaç Paraşütü 3D Rehberi →',
  },
};

export function generateStaticParams() {
  return ['en', 'ru', 'de', 'tr'].map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const activeLocale = resolveExcursionsLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];

  return buildPageMetadata({
    locale: activeLocale,
    pathname: '/services/excursions-tours',
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: HERO_IMAGE,
  });
}

export default function ExcursionsToursPage({ params }: PageProps) {
  const activeLocale = resolveExcursionsLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: EXCURSIONS_FAQS.map((faq) => ({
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
              <span className="px-3 py-1.5 rounded-lg bg-amber-500/20 backdrop-blur-sm border border-amber-400/35 text-xs font-bold text-amber-200">
                {copy.kpiPrivate}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-cyan-100">
                {copy.kpiGroup}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-emerald-500/20 backdrop-blur-sm border border-emerald-400/30 text-xs font-bold text-emerald-200">
                {copy.kpiRefund}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-sky-200">
                {copy.kpiTursab}
              </span>
            </div>

            {/* Anchors + Paragliding CTA */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#guide-portals"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-cyan-600/25"
              >
                <FaUserTie size={12} />
                <span>{copy.btnPortals}</span>
              </a>
              <a
                href="#top-tours"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-emerald-600/25"
              >
                <FaMapMarkedAlt size={12} />
                <span>{copy.btnTours}</span>
              </a>
              <a
                href="#booking-rules"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaShieldAlt size={12} className="text-emerald-300" />
                <span>{copy.btnRules}</span>
              </a>
              <a
                href="#excursions-faq"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaQuestionCircle size={12} className="text-indigo-300" />
                <span>{copy.btnFaq}</span>
              </a>
              <Link
                href={`/${activeLocale}/paragliding`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold tracking-wide transition-colors shadow-lg"
              >
                <FaCompass size={12} />
                <span>{copy.btnParagliding}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Main Interactive Excursions Hub */}
        <section className="py-10 md:py-14">
          <div className="portal-container">
            <ExcursionsClient locale={activeLocale} />
          </div>
        </section>
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
