import React from 'react';
import type { Metadata } from 'next';
import fs from 'fs';
import path from 'path';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaChevronRight,
  FaCompass,
  FaHome,
  FaShieldAlt,
  FaTag,
  FaUmbrellaBeach,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import BeachesClient from './BeachesClient';
import { buildPageMetadata } from '@/lib/seo';
import {
  BEACH_META_BY_KEY,
  type BeachCityId,
  type EnrichedBeachItem,
  type LocaleCode,
} from '@/lib/beaches';

export type BeachItem = EnrichedBeachItem;

const HERO_IMAGE = '/api/images/locations/kas/beach/kaputas/kaputas.jpg';

const PAGE_COPY: Record<
  LocaleCode,
  {
    metaTitle: string;
    metaDescription: string;
    home: string;
    placesCrumb: string;
    pageCrumb: string;
    eyebrow: string;
    h1: string;
    lead: string;
    heroAlt: string;
    btnMap: string;
    btnCatalog: string;
    btnPrices: string;
    btnRules: string;
  }
> = {
  ru: {
    metaTitle:
      'Все 40 пляжей побережья Даламан (Олюдениз, Изтузу, Капуташ, Патара, Датча): 3D-карта и цены 2026',
    metaDescription:
      'Интерактивная 3D-карта 40 пляжей от Датчи до Каша: фильтры песка и гальки, бесплатные муниципальные пляжи vs цены нацпарков и бич-клабов в 2026 году (Кумбурну, Патара, Седир, Изтузу, Капуташ, Sea Me, D-Resort).',
    home: 'Главная',
    placesCrumb: 'Курорты и места',
    pageCrumb: 'Пляжи побережья',
    eyebrow: '40 ПЛЯЖЕЙ ПОБЕРЕЖЬЯ • ДАТЧА — МАРМАРИС — ДАЛАМАН — ГЁЧЕК — ФЕТХИЕ — КАШ',
    h1: 'Пляжи Бирюзового побережья: 3D-карта 40 бухт, покрытие и цены 2026',
    lead: 'Где настоящий пологий песок для детей, где студёная галька или бич-клабы на платформах, какие пляжи полностью бесплатны по Kıyı Kanunu и сколько стоит вход в заповедники и клубы в 2026 году.',
    heroAlt: 'Бирюзовая бухта Капуташ в устье ущелья на трассе D400 между Калканом и Кашем',
    btnMap: '3D-карта 40 пляжей',
    btnCatalog: 'Каталог и фильтры',
    btnPrices: 'Цены платных пляжей 2026',
    btnRules: 'Правила и парковки',
  },
  en: {
    metaTitle:
      '40 Beaches of the Dalaman Coast (Ölüdeniz, İztuzu, Kaputaş, Patara, Datça): 3D Map & 2026 Fees',
    metaDescription:
      'Interactive 3D beach guide from Datça to Kaş: all 40 beaches mapped with sand vs pebble filters, kid-friendly bays and 2026 entry & sunbed fees (Blue Lagoon, Patara, Sedir, İztuzu, Kaputaş, Sea Me, D-Resort).',
    home: 'Home',
    placesCrumb: 'Places & Beaches',
    pageCrumb: 'Beaches Guide',
    eyebrow: '40 COASTAL BEACHES • DATÇA — MARMARIS — DALAMAN — GÖCEK — FETHİYE — KAŞ',
    h1: '40 Beaches from Datça to Kaş: Live 3D Map, Shore Type & 2026 Prices',
    lead: 'Compare silky family sandbars, crystal pebble coves and timber swim decks with transparent 2026 gate tickets, car tolls, beach-club Day Passes and turtle curfew rules.',
    heroAlt: 'Turquoise Kaputaş cliff gorge beach along the D400 coast near Kaş',
    btnMap: '3D Map (40 Beaches)',
    btnCatalog: 'Filters & Directory',
    btnPrices: '2026 Entry & Club Prices',
    btnRules: '2026 Beach Laws',
  },
  de: {
    metaTitle:
      '40 Strände von Datça bis Kaş (Ölüdeniz, İztuzu, Kaputaş, Patara): 3D-Karte & Preise 2026',
    metaDescription:
      'Interaktiver 3D-Strandguide für die Dalaman-Küste: Alle 40 Strände nach Sand/Kies & Familienfreundlichkeit filtern inkl. aktueller Eintrittspreise 2026 für Kumburnu, Patara, Sedir, İztuzu, Kaputaş & Beachclubs.',
    home: 'Startseite',
    placesCrumb: 'Orte & Strände',
    pageCrumb: 'Strände & Buchten',
    eyebrow: '40 STRÄNDE • DATÇA — MARMARIS — DALAMAN — GÖCEK — FETHİYE — KAŞ',
    h1: '40 Strände der Türkisküste: Interaktive 3D-Karte & Eintrittspreise 2026',
    lead: 'Sand, Kiesel oder Holzplattform? Entdecken Sie alle Strände von Datça bis Kaş inkl. 2026-Tarifen für Nationalparks, Liegen und Beachclubs.',
    heroAlt: 'Türkisfarbener Schluchtstrand Kaputaş zwischen Kalkan und Kaş',
    btnMap: '3D-Karte (40 Strände)',
    btnCatalog: 'Strände filtern',
    btnPrices: 'Preise & Clubs 2026',
    btnRules: 'Regeln & Parktipps',
  },
  tr: {
    metaTitle:
      'Dalaman Kıyılarının 40 Plajı (Ölüdeniz, İztuzu, Kaputaş, Patara, Datça): 3D Harita ve 2026 Ücretleri',
    metaDescription:
      'Datça’dan Kaş’a 40 plajın interaktif 3D haritası, kum/çakıl filtreleri ve 2026 güncel giriş-şezlong ücretleri (Kumburnu, Patara, Sedir, İztuzu, Kaputaş, SARÇED, Sea Me, D-Resort).',
    home: 'Ana Sayfa',
    placesCrumb: 'Bölgeler & Plajlar',
    pageCrumb: 'Plajlar Rehberi',
    eyebrow: '40 PLAJ VE KOY • DATÇA — MARMARİS — DALAMAN — GÖCEK — FETHİYE — KAŞ',
    h1: 'Datça’dan Kaş’a 40 Plaj: Canlı 3D Harita, Zemin Yapısı ve 2026 Ücretleri',
    lead: 'Ücretsiz halk plajları, çocuklara uygun sığ kumullar, tabiat parkları ve beach clubların 2026 giriş/şezlong tarifelerini tek haritada kıyaslayın.',
    heroAlt: 'Kalkan ile Kaş arasında kanyon ağzındaki Kaputaş Plajı turkuazı',
    btnMap: '3D Harita (40 Plaj)',
    btnCatalog: 'Plaj Kataloğu',
    btnPrices: '2026 Giriş Ücretleri',
    btnRules: 'Kurallar & Park',
  },
};

function resolveLocale(rawLocale?: string): LocaleCode {
  return ['ru', 'en', 'de', 'tr'].includes(rawLocale || '') ? (rawLocale as LocaleCode) : 'en';
}

function getBeaches(locale: LocaleCode): EnrichedBeachItem[] {
  const locationsDirectory = path.join(process.cwd(), 'content', 'locations');
  const locations = fs
    .readdirSync(locationsDirectory)
    .filter((item) => fs.statSync(path.join(locationsDirectory, item)).isDirectory());

  const locationNames: Record<LocaleCode, Record<string, string>> = {
    en: {
      dacha: 'Datça',
      marmaris: 'Marmaris',
      dalyan: 'Dalyan',
      koycegiz: 'Köyceğiz',
      dalaman: 'Dalaman',
      gocek: 'Göcek',
      fethiye: 'Fethiye',
      kas: 'Kaş',
    },
    ru: {
      dacha: 'Датча',
      marmaris: 'Мармарис',
      dalyan: 'Дальян',
      koycegiz: 'Кёйджегиз',
      dalaman: 'Даламан',
      gocek: 'Гёджек',
      fethiye: 'Фетхие',
      kas: 'Каш',
    },
    de: {
      dacha: 'Datça',
      marmaris: 'Marmaris',
      dalyan: 'Dalyan',
      koycegiz: 'Köyceğiz',
      dalaman: 'Dalaman',
      gocek: 'Göcek',
      fethiye: 'Fethiye',
      kas: 'Kaş',
    },
    tr: {
      dacha: 'Datça',
      marmaris: 'Marmaris',
      dalyan: 'Dalyan',
      koycegiz: 'Köyceğiz',
      dalaman: 'Dalaman',
      gocek: 'Göcek',
      fethiye: 'Fethiye',
      kas: 'Kaş',
    },
  };

  const activeNames = locationNames[locale] || locationNames.en;
  const allBeaches: EnrichedBeachItem[] = [];

  for (const location of locations) {
    const beachDir = path.join(locationsDirectory, location, 'beach');
    if (!fs.existsSync(beachDir) || !fs.statSync(beachDir).isDirectory()) continue;

    const beachItems = fs.readdirSync(beachDir);
    for (const item of beachItems) {
      const itemPath = path.join(beachDir, item);
      if (!fs.statSync(itemPath).isDirectory()) continue;

      const files = fs.readdirSync(itemPath);
      const baseRuFile = files.find(
        (file) => /\.txt$/i.test(file) && !/\.(en|de|tr|ru)\.txt$/i.test(file)
      );

      let textFile: string | undefined;
      if (locale === 'ru') {
        textFile = files.find((file) => /\.ru\.txt$/i.test(file)) || baseRuFile;
      } else {
        textFile =
          files.find((file) => new RegExp(`\\.${locale}\\.txt$`, 'i').test(file)) ||
          files.find((file) => /\.en\.txt$/i.test(file)) ||
          baseRuFile ||
          files.find((file) => /\.txt$/i.test(file));
      }

      let title = item;
      let description = '';
      if (textFile) {
        const textContent = fs.readFileSync(path.join(itemPath, textFile), 'utf8');
        const lines = textContent.split(/\r?\n/);
        title = (lines[0] || item).replace(/^#+\s*/, '').trim();
        description = lines.slice(1).join('\n').trim();
      }

      const imageFiles = files
        .filter((file) => /\.(jpg|jpeg|png|webp)$/i.test(file))
        .sort();
      const key = `${location}/${item}`;
      const meta = BEACH_META_BY_KEY[key];

      const image =
        meta?.imageOverride ||
        (imageFiles.length > 0
          ? `/api/images/locations/${location}/beach/${item}/${imageFiles[0]}`
          : '/hero-bg.jpg');

      const fallbackCoords: [number, number] = [28.62, 36.64];

      allBeaches.push({
        key,
        id: item,
        title,
        description,
        image,
        location: location as BeachCityId,
        locationName: activeNames[location] || location,
        href: `/${location}/beach/${item}`,
        coordinates: meta?.coordinates || fallbackCoords,
        surface: meta?.surface || 'sand-pebble',
        pricingTier: meta?.pricingTier || 'free',
        accessType: meta?.accessType || 'car',
        familyFriendly: meta?.familyFriendly ?? false,
        entryPriceBadge: meta?.entryPriceBadge || {
          ru: 'Вход 0 €',
          en: 'Entry €0',
          de: 'Eintritt 0 €',
          tr: 'Giriş 0 €',
        },
        sunbedPriceBadge: meta?.sunbedPriceBadge || {
          ru: 'Аренда на месте',
          en: 'Local rental',
          de: 'Verleih vor Ort',
          tr: 'Yerel kiralama',
        },
        quickNote: meta?.quickNote || {
          ru: title,
          en: title,
          de: title,
          tr: title,
        },
        mapsUrl:
          meta?.mapsUrl ||
          `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(title)}`,
      });
    }
  }

  return allBeaches;
}

type BeachesPageProps = {
  params: {
    locale: string;
  };
};

export async function generateMetadata({ params }: BeachesPageProps): Promise<Metadata> {
  const activeLocale = resolveLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];
  return buildPageMetadata({
    locale: activeLocale,
    pathname: '/beaches',
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: HERO_IMAGE,
  });
}

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ru' }, { locale: 'de' }, { locale: 'tr' }];
}

export default function BeachesPage({ params }: BeachesPageProps) {
  const activeLocale = resolveLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];
  const beaches = getBeaches(activeLocale);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      <Header locale={activeLocale} />

      <main className="flex-grow">
        <section className="relative min-h-[340px] sm:min-h-[380px] flex items-center overflow-hidden">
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
                className="hover:text-cyan-300 inline-flex items-center gap-1.5 transition-colors"
              >
                <FaHome size={11} className="text-cyan-300" />
                <span>{copy.home}</span>
              </Link>
              <FaChevronRight size={9} className="text-white/40" />
              <Link
                href={`/${activeLocale}/city-guide`}
                className="hover:text-cyan-300 transition-colors"
              >
                {copy.placesCrumb}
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
            <p className="text-sm sm:text-base md:text-lg text-slate-100/95 max-w-3xl font-medium leading-relaxed mb-7">
              {copy.lead}
            </p>

            <div className="flex flex-wrap gap-2.5">
              <a
                href="#beaches-map"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-extrabold tracking-wide transition-colors shadow-lg shadow-cyan-600/30"
              >
                <FaCompass size={12} />
                <span>{copy.btnMap}</span>
              </a>
              <a
                href="#beaches-catalog"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/65 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaUmbrellaBeach size={12} className="text-cyan-300" />
                <span>{copy.btnCatalog}</span>
              </a>
              <a
                href="#beach-prices"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/65 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaTag size={12} className="text-amber-300" />
                <span>{copy.btnPrices}</span>
              </a>
              <a
                href="#beach-rules"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/65 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaShieldAlt size={12} className="text-rose-300" />
                <span>{copy.btnRules}</span>
              </a>
            </div>
          </div>
        </section>

        <BeachesClient beaches={beaches} locale={activeLocale} />
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
