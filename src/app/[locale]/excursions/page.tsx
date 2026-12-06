import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  FaArrowRight,
  FaChevronRight,
  FaHome,
  FaMapMarkedAlt,
  FaShip,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import ExcursionsCatalogClient from '@/app/components/partners/ExcursionsCatalogClient';
import { buildPageMetadata } from '@/lib/seo';
import {
  EXCURSION_OFFERS,
  PARTNER_PROFILES,
  resolvePartnerLocale,
  type LocaleCode,
  type PartnerProfile,
} from '@/lib/partners';

type PageProps = {
  params: {
    locale: string;
  };
};

interface ExcursionsPageCopy {
  metaTitle: string;
  metaDescription: string;
  home: string;
  pageCrumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  partnersBtn: string;
  guidesBtn: string;
}

const HERO_IMAGE = '/images/partners/afilli-gulet/exterior-day.jpg';

const PAGE_COPY: Record<LocaleCode, ExcursionsPageCopy> = {
  ru: {
    metaTitle: 'Экскурсии, морские туры и чартеры гулетов | Dalaman.info',
    metaDescription:
      'Каталог морских прогулок, экскурсий и чартеров от Датчи до Каша: недельные круизы и короткие выходы на гулете Afilli в Фетхие и Гёджеке, фильтры по курортам.',
    home: 'Главная',
    pageCrumb: 'Экскурсии и туры',
    eyebrow: 'МОРСКИЕ ТУРЫ И ЧАРТЕРЫ • ОТ ДАТЧИ ДО КАША',
    h1: 'Экскурсии, морские прогулки и чартеры гулетов',
    lead: 'Актуальные маршруты и программы от локальных операторов региона вокруг аэропорта Даламан (DLM): живые фото, ориентиры цен и подробное описание каждого выхода в море.',
    partnersBtn: 'Суда и операторы →',
    guidesBtn: 'Гиды и площадки (Tripster, GetYourGuide)',
  },
  en: {
    metaTitle: 'Excursions, Boat Tours & Gulet Charters | Dalaman.info',
    metaDescription:
      'Browse local boat tours and private gulet charters across Dalaman, Göcek, Fethiye, and Kaş—real onboard photography, itineraries, and transparent seasonal rates.',
    home: 'Home',
    pageCrumb: 'Excursions & Tours',
    eyebrow: 'BOAT TOURS & CHARTERS • DATÇA TO KAŞ',
    h1: 'Excursions, Boat Trips & Private Gulet Charters',
    lead: 'Explore coastal trips and private charters from local operators around Dalaman Airport (DLM)—real photos, day-by-day stops, and clear seasonal benchmarks.',
    partnersBtn: 'Vessels & Operators →',
    guidesBtn: 'Private Guides & Platforms',
  },
  de: {
    metaTitle: 'Ausflüge, Bootstouren & Gulet-Charter | Dalaman.info',
    metaDescription:
      'Katalog direkter Touren und privater Gulet-Charter zwischen Datça und Kaş – inklusive Gulet Afilli ab Fethiye & Göcek.',
    home: 'Startseite',
    pageCrumb: 'Ausflüge & Touren',
    eyebrow: 'BOOTSTOUREN & CHARTER • DATÇA BIS KAŞ',
    h1: 'Ausflüge, Bootstouren & Privat-Charter',
    lead: 'Ausgewählte Seerouten und Touren lokaler Anbieter rund um Dalaman (DLM) – mit Originalfotos, Stationen und transparenten Richtpreisen.',
    partnersBtn: 'Schiffe & Anbieter →',
    guidesBtn: 'Reiseleiter & Portale',
  },
  tr: {
    metaTitle: 'Turlar, Tekne Gezileri ve Gulet Kiralama | Dalaman.info',
    metaDescription:
      'Datça’dan Kaş’a yerel işletmelerin sunduğu özel gulet turları, koy gezileri ve aktiviteler: gerçek fotoğraflar ve rota detayları.',
    home: 'Ana Sayfa',
    pageCrumb: 'Turlar ve Aktiviteler',
    eyebrow: 'TEKNE TURLARI VE KİRALAMA • DATÇA — KAŞ',
    h1: 'Turlar, Tekne Gezileri ve Özel Gulet Rotaları',
    lead: 'Dalaman Havalimanı (DLM) çevresindeki yerel tekne ve tur programları: gerçek fotoğraflar, rota durakları ve şeffaf sezon referansları.',
    partnersBtn: 'Tekneler ve İşletmeler →',
    guidesBtn: 'Rehber ve Platformlar',
  },
};

export function generateStaticParams() {
  return ['en', 'ru', 'de', 'tr'].map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const activeLocale = resolvePartnerLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];
  return buildPageMetadata({
    locale: activeLocale,
    pathname: '/excursions',
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: HERO_IMAGE,
  });
}

export default function ExcursionsCatalogPage({ params }: PageProps) {
  const activeLocale = resolvePartnerLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];

  const partnersBySlug: Record<string, PartnerProfile> = {};
  for (const p of PARTNER_PROFILES) {
    partnersBySlug[p.slug] = p;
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

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={`/${activeLocale}/partners`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-cyan-50 text-cyan-800 text-xs font-extrabold tracking-wide transition-colors shadow-sm"
              >
                <FaShip size={12} />
                <span>{copy.partnersBtn}</span>
              </Link>
              <Link
                href={`/${activeLocale}/services/excursions-tours`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-cyan-700/75 hover:bg-cyan-700 border border-white/30 text-white text-xs font-extrabold tracking-wide transition-colors"
              >
                <FaMapMarkedAlt size={12} className="text-cyan-100" />
                <span>{copy.guidesBtn}</span>
                <FaArrowRight size={10} />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-10 md:py-14">
          <div className="portal-container">
            <ExcursionsCatalogClient
              locale={activeLocale}
              offers={EXCURSION_OFFERS}
              partnersBySlug={partnersBySlug}
            />
          </div>
        </section>
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
