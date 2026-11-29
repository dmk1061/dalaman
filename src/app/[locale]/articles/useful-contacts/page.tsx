import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaChevronRight,
  FaGlobe,
  FaHome,
  FaLandmark,
  FaNotesMedical,
  FaPhoneAlt,
  FaPlaneArrival,
  FaQuestionCircle,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import ContactsClient from './ContactsClient';
import { buildPageMetadata } from '@/lib/seo';
import {
  CONTACTS_FAQS,
  resolveContactsLocale,
  type LocaleCode,
} from '@/lib/contacts-hub';

type PageProps = {
  params: {
    locale: string;
  };
};

interface ContactsPageCopy {
  metaTitle: string;
  metaDescription: string;
  home: string;
  planningCrumb: string;
  pageCrumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  heroAlt: string;
  kpi112: string;
  kpiHelplines: string;
  kpiPharmacy: string;
  kpiVerified: string;
  btnEmergency: string;
  btnPharmacy: string;
  btnConsulates: string;
  btnPortals: string;
  btnFaq: string;
  btnAirport: string;
}

const HERO_IMAGE = '/images/nature-parks/marmaris-national-park.jpg';

const PAGE_COPY: Record<LocaleCode, ContactsPageCopy> = {
  ru: {
    metaTitle:
      'Полезные ссылки и экстренные контакты в Даламане (2026): 112, ночные аптеки Nöbetçi Eczane, консульства и госпорталы',
    metaDescription:
      'Главный справочник туриста в Даламане, Фетхие, Мармарисе и Каше на 2026 год: быстрый набор 112, Alo 176 и YİMER 157, поиск круглосуточных аптек Nöbetçi Eczane, Генконсульство РФ, MUTTAŞ/Obilet и e-Devlet.',
    home: 'Главная',
    planningCrumb: 'Планирование',
    pageCrumb: 'Полезные контакты',
    eyebrow: 'ЭКСТРЕННЫЕ СЛУЖБЫ, АПТЕКИ И ОФИЦИАЛЬНЫЕ ПОРТАЛЫ • 2026',
    h1: 'Полезные ссылки и экстренные контакты в регионе Даламан',
    lead: 'Сохраните эту страницу на телефон до вылета: быстрый набор 112, Alo 176 и YİMER 157, официальный поиск ночных дежурных аптек Nöbetçi Eczane для Муглы и Каша, контакты консульств и только настоящие домены перевозчиков и госпорталов без клонов-посредников.',
    heroAlt: 'Зелёные сосновые бухты национального парка Мармарис на побережье провинции Мугла',
    kpi112: '112 — единый экстренный 24/7',
    kpiHelplines: 'Alo 176 и YİMER 157 (на русском)',
    kpiPharmacy: 'Nöbetçi Eczane 24/7 (Мугла / Анталья)',
    kpiVerified: 'Домены .gov.tr проверены на 2026',
    btnEmergency: 'Экстренные номера 24/7',
    btnPharmacy: 'Дежурные аптеки',
    btnConsulates: 'Консульства и TÜRSAB',
    btnPortals: 'Аэропорт, автобусы и e-Devlet',
    btnFaq: 'FAQ',
    btnAirport: 'Аэропорт Даламан DLM →',
  },
  en: {
    metaTitle:
      'Useful Contacts & Official Links Around Dalaman (2026): 112, 24/7 Nöbetçi Eczane Pharmacies & Embassies',
    metaDescription:
      'Bookmark before flying to Dalaman, Fethiye, Marmaris or Kaş: unified 112 emergency dispatch, Alo 176 & YİMER 157, live 24/7 Nöbetçi Eczane duty pharmacy lookup, UK/US/CA/AU embassies, MUTTAŞ, Obilet & e-Devlet.',
    home: 'Home',
    planningCrumb: 'Planning',
    pageCrumb: 'Useful Contacts',
    eyebrow: 'EMERGENCY LINES, PHARMACIES & OFFICIAL PORTALS • 2026',
    h1: 'Useful Contacts & Official Portals for Dalaman, Fethiye & Kaş',
    lead: 'Save this page before boarding: one-tap 112 emergency dialing, Alo 176 & YİMER 157, verified 24/7 Nöbetçi Eczane pharmacy registries across both Muğla and Antalya provinces, embassy hotlines, and genuine transit portals minus spam clones.',
    heroAlt: 'Pine-clad coastline of Marmaris National Park in Muğla Province',
    kpi112: '112 — Unified 24/7 Dispatch',
    kpiHelplines: 'Alo 176 & YİMER 157',
    kpiPharmacy: '24/7 Nöbetçi Eczane Lookup',
    kpiVerified: 'Verified 2026 .gov.tr Links',
    btnEmergency: '24/7 Emergency Lines',
    btnPharmacy: 'Night Duty Pharmacies',
    btnConsulates: 'Embassies & Consulates',
    btnPortals: 'Transit & Gov Portals',
    btnFaq: 'FAQ',
    btnAirport: 'Dalaman Airport DLM Guide →',
  },
  de: {
    metaTitle:
      'Wichtige Kontakte & Notruf Türkei (2026): 112, Nöbetçi Eczane, Konsulate & Portale für Dalaman',
    metaDescription:
      'Lesezeichen vor Abflug nach Dalaman, Fethiye, Marmaris oder Kaş: Notruf 112, Alo 176 & YİMER 157, Nachtapotheken Nöbetçi Eczane (Muğla & Antalya), deutsche/österreichische/schweizer Vertretungen, MUTTAŞ & e-Devlet.',
    home: 'Startseite',
    planningCrumb: 'Planung',
    pageCrumb: 'Nützliche Kontakte',
    eyebrow: 'NOTRUF, NACHTAPOTHEKEN & BEHÖRDENPORTALE • 2026',
    h1: 'Wichtige Kontakte & offizielle Links für die Region Dalaman',
    lead: 'Speichern Sie diese Seite vor Abflug auf dem Smartphone: Direktanruf 112, Alo 176 & YİMER 157, tagesaktuelle Nachtapotheken (Nöbetçi Eczane) in Muğla und Kaş, DACH-Konsulate samt Bereitschaftsnummer sowie alle echten Bus- und Behördenportale.',
    heroAlt: 'Küstenlandschaft und Kiefernwälder im Nationalpark Marmaris, Provinz Muğla',
    kpi112: '112 — Zentraler Notruf 24/7',
    kpiHelplines: 'Alo 176 & YİMER 157 (DE)',
    kpiPharmacy: 'Nöbetçi Eczane Nachtdienst',
    kpiVerified: 'Geprüfte 2026 .gov.tr-Links',
    btnEmergency: 'Notrufnummern 24/7',
    btnPharmacy: 'Nachtapotheken',
    btnConsulates: 'DACH-Konsulate',
    btnPortals: 'Bus, DLM & e-Devlet',
    btnFaq: 'FAQ',
    btnAirport: 'Flughafen Dalaman DLM →',
  },
  tr: {
    metaTitle:
      'Dalaman Bölgesi Faydalı Bağlantılar, 112 Acil Numaralar ve Nöbetçi Eczaneler (2026)',
    metaDescription:
      'Dalaman, Fethiye, Marmaris ve Kaş için doğrulanmış 2026 rehberi: 112 tek acil hat, Alo 176 ve YİMER 157, Muğla/Antalya Nöbetçi Eczane arama, MUTTAŞ/HAVAŞ/Obilet, TÜRSAB ve e-Devlet bağlantıları.',
    home: 'Ana Sayfa',
    planningCrumb: 'Planlama',
    pageCrumb: 'Faydalı Bağlantılar',
    eyebrow: 'ACİL HATLAR, NÖBETÇİ ECZANELER VE RESMÎ PORTALLAR • 2026',
    h1: 'Dalaman Bölgesi Faydalı Bağlantılar ve Acil Numaralar',
    lead: 'Yola çıkmadan telefonunuza kaydedin: tek dokunuşla 112, Alo 176 ve YİMER 157 hatları, Muğla ile Antalya (Kaş) ayrımına göre resmî Nöbetçi Eczane ekranları, büyükelçilik/konsolosluk telefonları ve taklit sitelerden uzak gerçek resmî bağlantılar.',
    heroAlt: 'Muğla Marmaris Milli Parkı çam ormanları ve turkuaz kıyı şeridi',
    kpi112: '112 — Tek Acil Çağrı 7/24',
    kpiHelplines: 'Alo 176 ve YİMER 157',
    kpiPharmacy: 'Nöbetçi Eczane Sorgulama',
    kpiVerified: '2026 Resmî .gov.tr Adresleri',
    btnEmergency: '7/24 Acil Hatlar',
    btnPharmacy: 'Nöbetçi Eczaneler',
    btnConsulates: 'Konsolosluk ve TÜRSAB',
    btnPortals: 'Ulaşım ve e-Devlet',
    btnFaq: 'SSS',
    btnAirport: 'Dalaman Havalimanı DLM →',
  },
};

export function generateStaticParams() {
  return ['en', 'ru', 'de', 'tr'].map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const activeLocale = resolveContactsLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];

  return buildPageMetadata({
    locale: activeLocale,
    pathname: '/articles/useful-contacts',
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: HERO_IMAGE,
  });
}

export default function UsefulContactsPage({ params }: PageProps) {
  const activeLocale = resolveContactsLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: CONTACTS_FAQS.map((faq) => ({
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
              <span className="px-3 py-1.5 rounded-lg bg-rose-500/20 backdrop-blur-sm border border-rose-400/35 text-xs font-bold text-rose-200">
                {copy.kpi112}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-cyan-100">
                {copy.kpiHelplines}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-emerald-500/20 backdrop-blur-sm border border-emerald-400/30 text-xs font-bold text-emerald-200">
                {copy.kpiPharmacy}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-amber-200">
                {copy.kpiVerified}
              </span>
            </div>

            {/* Anchors + Airport DLM CTA */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#emergency-lines"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-rose-600/25"
              >
                <FaPhoneAlt size={12} />
                <span>{copy.btnEmergency}</span>
              </a>
              <a
                href="#duty-pharmacies"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-emerald-600/25"
              >
                <FaNotesMedical size={12} />
                <span>{copy.btnPharmacy}</span>
              </a>
              <a
                href="#consulates"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaLandmark size={12} className="text-sky-300" />
                <span>{copy.btnConsulates}</span>
              </a>
              <a
                href="#official-portals"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaGlobe size={12} className="text-amber-300" />
                <span>{copy.btnPortals}</span>
              </a>
              <a
                href="#contacts-faq"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaQuestionCircle size={12} className="text-indigo-300" />
                <span>{copy.btnFaq}</span>
              </a>
              <Link
                href={`/${activeLocale}/articles/airport-dalaman`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold tracking-wide transition-colors shadow-lg"
              >
                <FaPlaneArrival size={12} />
                <span>{copy.btnAirport}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Main Interactive Contacts Directory */}
        <section className="py-10 md:py-14">
          <div className="portal-container">
            <ContactsClient locale={activeLocale} />
          </div>
        </section>
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
