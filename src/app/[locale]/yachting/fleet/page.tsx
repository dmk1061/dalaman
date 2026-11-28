import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaChevronRight,
  FaCompass,
  FaHome,
  FaIndustry,
  FaShip,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import YachtingFleetHub from '@/app/components/YachtingFleetHub';
import { buildPageMetadata } from '@/lib/seo';
import type { LocaleCode } from '@/lib/yachting-fleet';

interface FleetPageCopy {
  metaTitle: string;
  metaDescription: string;
  home: string;
  yachtingCrumb: string;
  pageCrumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  heroAlt: string;
  btnCatalog: string;
  btnShipyards: string;
  btnBackYachting: string;
}

const HERO_IMAGE = '/images/yachting-fleet/bavaria-cruiser.jpg';

const PAGE_COPY: Record<LocaleCode, FleetPageCopy> = {
  ru: {
    metaTitle:
      'Энциклопедия чартерного флота Турции (26 моделей: Bavaria, Oceanis, Lagoon, Bali, Гулеты): ТТХ и цены 2026',
    metaDescription:
      'Подробный справочник 26 популярных моделей яхт и катамаранов в аренду в Гёчеке, Мармарисе и Фетхие: реальные габариты (LOA/осадка), плюсы, слабые места на Check-in, сравнение 3 яхт и бюджеты 2026.',
    home: 'Главная',
    yachtingCrumb: 'Яхтинг и морские прогулки',
    pageCrumb: 'Энциклопедия чартерного флота',
    eyebrow: 'УРОВЕНЬ 2 • ЭНЦИКЛОПЕДИЯ ФЛОТА (26 МОДЕЛЕЙ И ВЕРФИ)',
    h1: 'Энциклопедия чартерных яхт Турции: 26 моделей, ТТХ и честный Check-in',
    lead: 'Разбор всех основных однокорпусных парусников, катамаранов, бозбурунских гулетов и моторных лодок в аренду от Мармариса до Каша: реальная осадка, санузлы, слабые места и сравнение 3 моделей бок о бок.',
    heroAlt: 'Парусная яхта Bavaria Cruiser на ходу под парусами в солнечном море',
    btnCatalog: '26 моделей и сравнение',
    btnShipyards: 'ДНК 8 верфей',
    btnBackYachting: 'К 3D-карте марин',
  },
  en: {
    metaTitle:
      'Turkish Charter Fleet Encyclopedia (26 Models: Bavaria, Oceanis, Lagoon, Bali, Gulets): 2026 Guide',
    metaDescription:
      'Side-by-side encyclopedia of 26 sailboat, catamaran, wooden gulet & motorboat models chartered in Göcek, Marmaris & Fethiye: real LOA/beam/draft specs, pros, check-in watch-outs & 2026 rates.',
    home: 'Home',
    yachtingCrumb: 'Yachting & Boating',
    pageCrumb: 'Charter Fleet Encyclopedia',
    eyebrow: 'LEVEL 2 • FLEET ENCYCLOPEDIA (26 MODELS & SHIPYARDS)',
    h1: 'Charter Yacht Encyclopedia: 26 Models, Specs & Marina Check-In Reality',
    lead: 'Compare 14 sailing monohulls, 8 catamarans, classic Bozburun wooden gulets and motor boats operating across Göcek, Fethiye and Marmaris—side-by-side specs and honest trade-offs.',
    heroAlt: 'Bavaria Cruiser sailing yacht under full canvas on crisp coastal waters',
    btnCatalog: 'Browse & Compare 26 Models',
    btnShipyards: '8 Shipyard Profiles',
    btnBackYachting: 'Back to 3D Marina Map',
  },
  de: {
    metaTitle:
      'Charterflotten-Lexikon Türkei (26 Modelle: Bavaria, Oceanis, Lagoon, Bali, Gulets) 2026',
    metaDescription:
      'Detailliertes Nachschlagewerk zu 26 beliebten Charteryachten in Göcek, Marmaris & Fethiye: echte Werftmaße (LOA/Tiefgang), Stärken, Check-in-Tipps & Direktvergleich.',
    home: 'Startseite',
    yachtingCrumb: 'Yachting & Bootsfahrten',
    pageCrumb: 'Charterflotten-Lexikon',
    eyebrow: 'EBENE 2 • FLOTTEN-LEXIKON (26 MODELLE & WERFTEN)',
    h1: 'Charterflotten-Lexikon der Türkei: 26 Modelle, Maße & Check-in-Tipps',
    lead: '14 Segelyachten, 8 Katamarane, klassische Holz-Gulets und Motorboote im direkten Vergleich: echte Tiefgänge, Bäderaufteilung und ehrliche Stärken/Schwächen.',
    heroAlt: 'Bavaria Cruiser Segelyacht unter vollen Segeln auf offenem Meer',
    btnCatalog: '26 Modelle vergleichen',
    btnShipyards: '8 Werften im Überblick',
    btnBackYachting: 'Zurück zur 3D-Marina-Karte',
  },
  tr: {
    metaTitle:
      'Türkiye Kiralık Yat Filosu Ansiklopedisi (26 Model: Bavaria, Oceanis, Lagoon, Bali, Gulet) 2026',
    metaDescription:
      'Göcek, Marmaris ve Fethiye’de kiralanan 26 popüler yelkenli, katamaran ve gulet modelinin teknik ölçüleri (tam boy/su çekimi), artıları, check-in uyarıları ve 3’lü kıyaslama aracı.',
    home: 'Ana Sayfa',
    yachtingCrumb: 'Yatçılık ve Mavi Yolculuk',
    pageCrumb: 'Filo Ansiklopedisi (26 Model)',
    eyebrow: 'SEVİYE 2 • KİRALIK FİLO ANSİKLOPEDİSİ',
    h1: 'Türkiye Kiralık Yat Ansiklopedisi: 26 Model, Teknik Veri ve Check-in Rehberi',
    lead: 'Göcek, Marmaris ve Fethiye’de kiralanan 14 yelkenli, 8 katamaran, geleneksel Bozburun guletleri ve motor teknelerin gerçek ölçülerini yan yana kıyaslayın.',
    heroAlt: 'Açık denizde tam yelken seyreden Bavaria Cruiser yelkenli yat',
    btnCatalog: '26 Modeli Kıyasla',
    btnShipyards: '8 Tersane Karakteri',
    btnBackYachting: '3D Marina Haritasına Dön',
  },
};

function resolveLocale(rawLocale?: string): LocaleCode {
  return ['ru', 'en', 'de', 'tr'].includes(rawLocale || '') ? (rawLocale as LocaleCode) : 'en';
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const activeLocale = resolveLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];
  return buildPageMetadata({
    locale: activeLocale,
    pathname: '/yachting/fleet',
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: HERO_IMAGE,
  });
}

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ru' }, { locale: 'de' }, { locale: 'tr' }];
}

export default function YachtingFleetPage({ params }: { params: { locale: string } }) {
  const activeLocale = resolveLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      <Header locale={activeLocale} />

      <main className="flex-grow">
        <section className="relative min-h-[330px] sm:min-h-[370px] flex items-center overflow-hidden">
          <Image
            src={HERO_IMAGE}
            alt={copy.heroAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-900/70 to-slate-950/90" />

          <div className="relative z-10 portal-container py-12 md:py-16">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex flex-wrap items-center gap-2 text-xs font-semibold text-white/85 bg-slate-900/55 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 mb-5"
            >
              <Link
                href={`/${activeLocale}`}
                className="hover:text-sky-300 inline-flex items-center gap-1.5 transition-colors"
              >
                <FaHome size={11} className="text-sky-300" />
                <span>{copy.home}</span>
              </Link>
              <FaChevronRight size={9} className="text-white/40" />
              <Link
                href={`/${activeLocale}/yachting`}
                className="hover:text-sky-300 transition-colors"
              >
                {copy.yachtingCrumb}
              </Link>
              <FaChevronRight size={9} className="text-white/40" />
              <span className="text-white font-bold">{copy.pageCrumb}</span>
            </nav>

            <span className="block text-sky-300 font-bold text-xs uppercase tracking-widest mb-2.5">
              {copy.eyebrow}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight max-w-4xl leading-tight mb-4 drop-shadow">
              {copy.h1}
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-slate-100/95 max-w-3xl font-medium leading-relaxed mb-7">
              {copy.lead}
            </p>

            <div className="flex flex-wrap gap-2.5">
              <a
                href="#fleet-directory"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-extrabold tracking-wide transition-colors shadow-lg shadow-sky-600/30"
              >
                <FaShip size={12} />
                <span>{copy.btnCatalog}</span>
              </a>
              <a
                href="#shipyard-dna"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/65 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaIndustry size={12} className="text-indigo-300" />
                <span>{copy.btnShipyards}</span>
              </a>
              <Link
                href={`/${activeLocale}/yachting`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/65 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaCompass size={12} className="text-cyan-300" />
                <span>{copy.btnBackYachting}</span>
              </Link>
            </div>
          </div>
        </section>

        <YachtingFleetHub locale={activeLocale} />
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
