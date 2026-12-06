import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  FaChevronRight,
  FaCompass,
  FaHome,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import PartnersCatalogClient from '@/app/components/partners/PartnersCatalogClient';
import { buildPageMetadata } from '@/lib/seo';
import {
  PARTNER_PROFILES,
  getOffersByPartnerSlug,
  resolvePartnerLocale,
  type ExcursionOffer,
  type LocaleCode,
} from '@/lib/partners';

type PageProps = {
  params: {
    locale: string;
  };
};

interface PartnersDirectoryCopy {
  metaTitle: string;
  metaDescription: string;
  home: string;
  servicesCrumb: string;
  pageCrumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  excursionsCatalogLink: string;
}

const DIRECTORY_COPY: Record<LocaleCode, PartnersDirectoryCopy> = {
  ru: {
    metaTitle: 'Локальные морские операторы и яхты региона Даламан — Каш | Dalaman.info',
    metaDescription:
      'Локальные операторы и суда побережья от Датчи до Каша с фильтром по порту базирования и типу экскурсий: реальные фотографии, маршруты и программы отдыха.',
    home: 'Главная',
    servicesCrumb: 'Услуги',
    pageCrumb: 'Локальные операторы',
    eyebrow: 'ОТ ДАТЧИ ДО КАША • МОРСКИЕ ОПЕРАТОРЫ И СУДА',
    h1: 'Локальные компании и суда региона Даламан — Каш',
    lead: 'Подборка местных лодок, гулетов и операторов вокруг аэропорта Даламан (DLM): фильтруйте по порту базирования и типу экскурсий.',
    excursionsCatalogLink: 'Все экскурсии и туры →',
  },
  en: {
    metaTitle: 'Local Boat Operators & Gulets Between Datça and Kaş | Dalaman.info',
    metaDescription:
      'Local boat operators and vessels along the coast from Datça to Kaş, filterable by base port and excursion type: real onboard photography and itineraries.',
    home: 'Home',
    servicesCrumb: 'Services',
    pageCrumb: 'Local Operators',
    eyebrow: 'DATÇA TO KAŞ • LOCAL VESSELS & OPERATORS',
    h1: 'Local Operators & Vessels Around Dalaman',
    lead: 'Explore local gulets, boats, and coastal operators near Dalaman Airport (DLM) filtered by base port and excursion type.',
    excursionsCatalogLink: 'Browse All Excursions →',
  },
  de: {
    metaTitle: 'Lokale Anbieter & Gulets zwischen Datça und Kaş | Dalaman.info',
    metaDescription:
      'Lokale Bootsbetreiber und Schiffe von Datça bis Kaş, filterbar nach Heimathafen und Tour-Typ.',
    home: 'Startseite',
    servicesCrumb: 'Services',
    pageCrumb: 'Lokale Anbieter',
    eyebrow: 'DATÇA BIS KAŞ • LOKALE SCHIFFE & ANBIETER',
    h1: 'Lokale Anbieter & Schiffe rund um Dalaman',
    lead: 'Ausgewählte Gulets, Boote und lokale Anbieter nahe dem Flughafen Dalaman (DLM) mit Filter nach Heimathafen und Tour-Typ.',
    excursionsCatalogLink: 'Alle Touren & Ausflüge →',
  },
  tr: {
    metaTitle: 'Dalaman — Kaş Bölgesi Yerel Tekne İşletmeleri ve Guletler | Dalaman.info',
    metaDescription:
      'Datça’dan Kaş’a yerel tekne işletmeleri ve guletler: ana liman ve tur türüne göre filtreleyin.',
    home: 'Ana Sayfa',
    servicesCrumb: 'Hizmetler',
    pageCrumb: 'Yerel İşletmeler',
    eyebrow: 'DATÇA’DAN KAŞ’A • YEREL TEKNELER VE İŞLETMELER',
    h1: 'Dalaman — Kaş Bölgesi Yerel İşletmeler ve Tekneler',
    lead: 'Dalaman Havalimanı (DLM) çevresindeki yerel guletler ve tekne işletmeleri: ana liman ve tur türüne göre inceleyin.',
    excursionsCatalogLink: 'Tüm Turları Gör →',
  },
};

export function generateStaticParams() {
  return ['en', 'ru', 'de', 'tr'].map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const activeLocale = resolvePartnerLocale(params.locale);
  const copy = DIRECTORY_COPY[activeLocale];
  return buildPageMetadata({
    locale: activeLocale,
    pathname: '/partners',
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: '/images/partners/afilli-gulet/exterior-day.jpg',
  });
}

export default function PartnersDirectoryPage({ params }: PageProps) {
  const activeLocale = resolvePartnerLocale(params.locale);
  const copy = DIRECTORY_COPY[activeLocale];

  const offersByPartner: Record<string, ExcursionOffer[]> = {};
  for (const p of PARTNER_PROFILES) {
    offersByPartner[p.slug] = getOffersByPartnerSlug(p.slug);
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900">
      <Header locale={activeLocale} />

      <main className="flex-grow">
        <section className="bg-gradient-to-r from-cyan-700 via-cyan-600 to-sky-600 text-white pt-24 pb-12 md:pt-28 md:pb-16">
          <div className="portal-container">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs text-cyan-100 mb-5"
            >
              <Link
                href={`/${activeLocale}`}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <FaHome size={11} className="text-cyan-200" />
                <span>{copy.home}</span>
              </Link>
              <FaChevronRight size={9} className="text-cyan-200/70" />
              <Link
                href={`/${activeLocale}/services`}
                className="hover:text-white transition-colors"
              >
                {copy.servicesCrumb}
              </Link>
              <FaChevronRight size={9} className="text-cyan-200/70" />
              <span className="text-white font-bold">{copy.pageCrumb}</span>
            </nav>

            <span className="block text-cyan-100 font-bold text-xs uppercase tracking-widest mb-2.5">
              {copy.eyebrow}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight max-w-4xl leading-tight mb-4">
              {copy.h1}
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-cyan-50 max-w-3xl font-medium leading-relaxed mb-6">
              {copy.lead}
            </p>

            <Link
              href={`/${activeLocale}/excursions`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-cyan-50 text-cyan-800 text-xs font-extrabold tracking-wide transition-colors shadow-sm"
            >
              <FaCompass size={12} />
              <span>{copy.excursionsCatalogLink}</span>
            </Link>
          </div>
        </section>

        <section className="py-10 md:py-14">
          <div className="portal-container">
            <PartnersCatalogClient
              locale={activeLocale}
              partners={PARTNER_PROFILES}
              offersByPartner={offersByPartner}
            />
          </div>
        </section>
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
