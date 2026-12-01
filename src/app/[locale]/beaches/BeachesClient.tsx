'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ContextualMonetizationBar from '@/app/components/ContextualMonetizationBar';
import {
  FaArrowRight,
  FaBaby,
  FaCompass,
  FaMapMarkedAlt,
  FaMapMarkerAlt,
  FaSearch,
  FaShieldAlt,
  FaTag,
  FaTimes,
  FaUmbrellaBeach,
} from 'react-icons/fa';
import Beaches3DMap from '@/app/components/Beaches3DMap';
import {
  BEACH_RULES_2026,
  BEACH_ZONE_PRESETS,
  PAID_BEACHES_PRICE_ROWS,
  type BeachCityId,
  type BeachPricingTier,
  type BeachSurfaceType,
  type EnrichedBeachItem,
  type LocaleCode,
  type PaidBeachPriceRow,
} from '@/lib/beaches';

interface BeachesClientProps {
  beaches: EnrichedBeachItem[];
  locale?: string;
}

type PriceFilterChoice = 'all' | 'free' | 'paid' | 'club-daypass' | 'boat-only';
type SurfaceFilterChoice = 'all' | BeachSurfaceType;

const SURFACE_BADGE: Record<BeachSurfaceType, Record<LocaleCode, string>> = {
  sand: { ru: 'Песок', en: 'Sand', de: 'Sand', tr: 'Kum' },
  pebble: { ru: 'Галька', en: 'Pebble', de: 'Kies', tr: 'Çakıl' },
  'sand-pebble': { ru: 'Песок + галька', en: 'Sand & pebble', de: 'Sand & Kies', tr: 'Kum + çakıl' },
  platform: { ru: 'Платформы', en: 'Platforms', de: 'Plattformen', tr: 'Platform' },
  lake: { ru: 'Озеро', en: 'Lake', de: 'See', tr: 'Göl' },
};

const TIER_BADGE_CLASS: Record<BeachPricingTier, string> = {
  free: 'bg-emerald-600/95 text-white',
  'municipal-fee': 'bg-teal-600/95 text-white',
  'paid-park': 'bg-amber-600/95 text-white',
  'club-daypass': 'bg-rose-600/95 text-white',
  'boat-only': 'bg-sky-600/95 text-white',
};

const UI_COPY: Record<
  LocaleCode,
  {
    zonesEyebrow: string;
    zonesTitle: string;
    zonesDesc: string;
    allRegionsBtn: string;
    beachesCountUnit: string;
    catalogEyebrow: string;
    catalogTitle: string;
    catalogDesc: string;
    allCities: string;
    searchPlaceholder: string;
    priceFilterLabel: string;
    priceAll: string;
    priceFree: string;
    pricePaid: string;
    priceClub: string;
    priceBoat: string;
    surfaceFilterLabel: string;
    surfaceAll: string;
    kidsOnly: string;
    resetFilters: string;
    showingCounter: string;
    outOf: string;
    showOnMap: string;
    readMore: string;
    sunbedsLabel: string;
    notFound: string;
    pricesEyebrow: string;
    pricesTitle: string;
    pricesDesc: string;
    tabParks: string;
    tabClubs: string;
    tabMunicipal: string;
    colBeach: string;
    colWalk: string;
    colCar: string;
    colSunbeds: string;
    colPass: string;
    colTip: string;
    rulesEyebrow: string;
    rulesTitle: string;
    rulesDesc: string;
  }
> = {
  ru: {
    zonesEyebrow: '8 КУРОРТНЫХ ПОБЕРЕЖИЙ НА 3D-КАРТЕ',
    zonesTitle: 'От дикой Датчи до дюн Патары и скальных террас Каша',
    zonesDesc:
      'Выберите район, чтобы перенести 3D-камеру к конкретным пляжам и одновременно отфильтровать каталог ниже.',
    allRegionsBtn: 'Все 8 районов',
    beachesCountUnit: 'пляжей',
    catalogEyebrow: 'ПОЛНЫЙ КАТАЛОГ И ЦЕНЫ 2026',
    catalogTitle: 'Все 40 пляжей: покрытие, вход, шезлонги и фильтр для детей',
    catalogDesc:
      'Отбирайте бесплатные муниципальные пляжи, платные парки или бич-клабы; кнопка «На 3D-карте» покажет точную бухту сверху.',
    allCities: 'Все города',
    searchPlaceholder: 'Найти пляж (например: Капуташ, Изтузу, Седир...)',
    priceFilterLabel: 'Вход и оплата:',
    priceAll: 'Любой',
    priceFree: 'Бесплатный вход (0 €)',
    pricePaid: 'Парки / муниц. сбор',
    priceClub: 'Бич-клабы / Day Pass',
    priceBoat: 'Только лодкой',
    surfaceFilterLabel: 'Покрытие:',
    surfaceAll: 'Любое',
    kidsOnly: 'Для детей (пологий заход)',
    resetFilters: 'Сбросить фильтры',
    showingCounter: 'Показано',
    outOf: 'из',
    showOnMap: 'На 3D-карте',
    readMore: 'Подробнее',
    sunbedsLabel: 'Шезлонги / формат:',
    notFound: 'По текущим фильтрам пляжи не найдены — попробуйте сбросить часть условий.',
    pricesEyebrow: 'СВОДНЫЙ ПРАЙС-ЛИСТ 2026',
    pricesTitle: 'Сколько стоят платные пляжи, нацпарки и бич-клабы вокруг Даламана',
    pricesDesc:
      'Актуальные ориентиры по входным воротам (пешком и на авто), стоимости комплекта шезлонгов и совместимости с MuseumPass.',
    tabParks: 'Нацпарки и заповедники',
    tabClubs: 'Бич-клабы и платформы',
    tabMunicipal: 'Муниципальные и бюджетные',
    colBeach: 'Пляж и район',
    colWalk: 'Вход (пешком)',
    colCar: 'Въезд (авто / лодка)',
    colSunbeds: 'Шезлонги / депозит',
    colPass: 'MuseumPass',
    colTip: 'Практичный нюанс',
    rulesEyebrow: 'ЗАКОНЫ И ЛАЙФХАКИ 2026',
    rulesTitle: 'Бесплатные Halk Plajı, черепахи Caretta caretta, парковки и наличные',
    rulesDesc:
      'Что важно знать перед выездом, чтобы не переплатить за парковку и не упереться в ночной запрет.',
  },
  en: {
    zonesEyebrow: '8 COASTAL ZONES ON THE 3D MAP',
    zonesTitle: 'From Datça coves to Patara dunes and Kaş swim decks',
    zonesDesc:
      'Pick any coastal town below to pan the 3D camera directly to its beaches and sync the catalog filters.',
    allRegionsBtn: 'All 8 Regions',
    beachesCountUnit: 'beaches',
    catalogEyebrow: 'COMPLETE 2026 BEACH DIRECTORY',
    catalogTitle: 'All 40 Beaches: Sand vs Pebble, Entry Fees, Sunbeds & Kids Filter',
    catalogDesc:
      'Filter by free public beaches, paid nature parks or beach clubs; tap "Show on 3D Map" on any card to locate that cove.',
    allCities: 'All Towns',
    searchPlaceholder: 'Search beach (e.g. Kaputaş, İztuzu, Sedir...)',
    priceFilterLabel: 'Entry fee:',
    priceAll: 'Any',
    priceFree: 'Free Entry (€0)',
    pricePaid: 'Parks / Municipal tolls',
    priceClub: 'Beach Clubs / Day Pass',
    priceBoat: 'Boat-only coves',
    surfaceFilterLabel: 'Shore:',
    surfaceAll: 'Any',
    kidsOnly: 'Kid-friendly (gentle entry)',
    resetFilters: 'Reset Filters',
    showingCounter: 'Showing',
    outOf: 'of',
    showOnMap: 'On 3D Map',
    readMore: 'Details',
    sunbedsLabel: 'Sunbeds / format:',
    notFound: 'No beaches match your active filters—try resetting a filter above.',
    pricesEyebrow: '2026 PAID BEACHES & CLUBS CHEAT SHEET',
    pricesTitle: 'Entry fees, car gates, Day Passes & sunbed rates in 2026',
    pricesDesc:
      'Transparent comparison of walk-in tickets vs car entry fees, lounger rentals and Turkish MuseumPass validity.',
    tabParks: 'National Parks & Reserves',
    tabClubs: 'Beach Clubs & Decks',
    tabMunicipal: 'Municipal Public Spots',
    colBeach: 'Beach & Area',
    colWalk: 'Walk-in Fee',
    colCar: 'Car / Boat Access',
    colSunbeds: 'Sunbeds / Min Spend',
    colPass: 'MuseumPass',
    colTip: 'Local Tip',
    rulesEyebrow: '2026 RULES & COASTAL TIPS',
    rulesTitle: 'Free Halk Plajı law, turtle curfews, 09:00 parking & cash booths',
    rulesDesc:
      'Essential rules from Turkey’s Coastal Law, DEKAMER turtle protection and highway bays.',
  },
  de: {
    zonesEyebrow: '8 KÜSTENABSCHNITTE AUF DER 3D-KARTE',
    zonesTitle: 'Von Datça bis Patara und den Badeplattformen von Kaş',
    zonesDesc:
      'Wählen Sie eine Region, um die 3D-Karte auszurichten und den Katalog darunter synchron zu filtern.',
    allRegionsBtn: 'Alle 8 Regionen',
    beachesCountUnit: 'Strände',
    catalogEyebrow: 'STRAND-KATALOG & PREISE 2026',
    catalogTitle: 'Alle 40 Strände: Untergrund, Eintritt, Liegen & Familienfilter',
    catalogDesc:
      'Filtern Sie gezielt nach kostenlosen Stadtstränden, kostenpflichtigen Parks oder Clubs.',
    allCities: 'Alle Orte',
    searchPlaceholder: 'Strand suchen (z. B. Kaputaş, İztuzu, Sedir...)',
    priceFilterLabel: 'Eintritt:',
    priceAll: 'Alle',
    priceFree: 'Freier Eintritt (0 €)',
    pricePaid: 'Parks & Gebühren',
    priceClub: 'Beachclubs / Day Pass',
    priceBoat: 'Nur per Boot',
    surfaceFilterLabel: 'Strandtyp:',
    surfaceAll: 'Alle',
    kidsOnly: 'Familienfreundlich (flach)',
    resetFilters: 'Filter zurücksetzen',
    showingCounter: 'Angezeigt',
    outOf: 'von',
    showOnMap: 'Auf 3D-Karte',
    readMore: 'Mehr Info',
    sunbedsLabel: 'Liegen / Format:',
    notFound: 'Keine Strände für diese Filter gefunden.',
    pricesEyebrow: 'PREISÜBERSICHT 2026',
    pricesTitle: 'Eintrittspreise für Nationalparks, Beachclubs & Gemeindestrände 2026',
    pricesDesc:
      'Fußgänger- vs. PKW-Preise, Liegen-Miete und Akzeptanz des MuseumPass auf einen Blick.',
    tabParks: 'Nationalparks & Reservate',
    tabClubs: 'Beachclubs & Decks',
    tabMunicipal: 'Gemeinde-Strände',
    colBeach: 'Strand & Ort',
    colWalk: 'Fußgänger',
    colCar: 'PKW / Boot',
    colSunbeds: 'Liegen / Mindestverzehr',
    colPass: 'MuseumPass',
    colTip: 'Praxis-Tipp',
    rulesEyebrow: 'REGELN & TIPPS 2026',
    rulesTitle: 'Küstengesetz (Halk Plajı), Schildkröten-Sperren & Parken',
    rulesDesc:
      'Wichtige Vorgaben zu kostenlosen Strandabschnitten, Badeschuhen und Bargeld.',
  },
  tr: {
    zonesEyebrow: '3D HARİTADA 8 KIYI BÖLGESİ',
    zonesTitle: 'Datça koylarından Patara kumullarına ve Kaş platformlarına',
    zonesDesc:
      'Harita odağını ve aşağıdaki plaj listesini senkronize filtrelemek için bir bölge seçin.',
    allRegionsBtn: 'Tüm 8 Bölge',
    beachesCountUnit: 'plaj',
    catalogEyebrow: '2026 PLAJ REHBERİ VE ÜCRETLER',
    catalogTitle: 'Tüm 40 Plaj: Kum/Çakıl, Giriş Ücretleri, Şezlong ve Aile Filtresi',
    catalogDesc:
      'Ücretsiz halk plajlarını, millî parkları veya beach clubları filtreleyin; haritada tek tıkla konumu görün.',
    allCities: 'Tüm Bölgeler',
    searchPlaceholder: 'Plaj ara (ör. Kaputaş, İztuzu, Sedir...)',
    priceFilterLabel: 'Giriş & Ücret:',
    priceAll: 'Tümü',
    priceFree: 'Ücretsiz Giriş (0 €)',
    pricePaid: 'Park / Belediye Girişi',
    priceClub: 'Beach Club / Day Pass',
    priceBoat: 'Sadece Tekneyle',
    surfaceFilterLabel: 'Zemin:',
    surfaceAll: 'Tümü',
    kidsOnly: 'Çocuklara Uygun (Sığ)',
    resetFilters: 'Filtreleri Sıfırla',
    showingCounter: 'Gösterilen',
    outOf: '/',
    showOnMap: '3D Haritada Gör',
    readMore: 'Detay',
    sunbedsLabel: 'Şezlong / format:',
    notFound: 'Seçilen filtrelere uygun plaj bulunamadı.',
    pricesEyebrow: '2026 ÜCRETLİ PLAJLAR VE KULÜPLER LİSTESİ',
    pricesTitle: 'Tabiat Parkları, Ören Yerleri ve Beach Club Giriş Ücretleri (2026)',
    pricesDesc:
      'Yaya/araç giriş farkları, şezlong kiralama aralıkları ve MüzeKart geçerlilik tablosu.',
    tabParks: 'Millî Park & Ören Yerleri',
    tabClubs: 'Beach Club & Platformlar',
    tabMunicipal: 'Belediye & Halk Plajları',
    colBeach: 'Plaj & Bölge',
    colWalk: 'Yaya Giriş',
    colCar: 'Araç / Tekne',
    colSunbeds: 'Şezlong / Harcama',
    colPass: 'MüzeKart',
    colTip: 'Pratik İpucu',
    rulesEyebrow: '2026 KURALLAR VE İPUÇLARI',
    rulesTitle: 'Kıyı Kanunu, Caretta Caretta saatleri, park ve deniz ayakkabısı',
    rulesDesc:
      'Plajlarda gereksiz ücret ödememek ve saat sınırlamalarına takılmamak için temel bilgiler.',
  },
};

export default function BeachesClient({ beaches, locale = 'en' }: BeachesClientProps) {
  const activeLocale: LocaleCode = ['ru', 'en', 'de', 'tr'].includes(locale)
    ? (locale as LocaleCode)
    : 'en';
  const ui = UI_COPY[activeLocale];

  const [selectedCity, setSelectedCity] = useState<BeachCityId | 'all'>('all');
  const [priceFilter, setPriceFilter] = useState<PriceFilterChoice>('all');
  const [surfaceFilter, setSurfaceFilter] = useState<SurfaceFilterChoice>('all');
  const [kidsOnly, setKidsOnly] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [focusedBeachKey, setFocusedBeachKey] = useState<string | null>(null);
  const [activePriceTab, setActivePriceTab] =
    useState<PaidBeachPriceRow['category']>('parks');

  const countByCity = useMemo(() => {
    const counts: Record<string, number> = {};
    beaches.forEach((b) => {
      counts[b.location] = (counts[b.location] || 0) + 1;
    });
    return counts;
  }, [beaches]);

  const filteredBeaches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return beaches.filter((beach) => {
      if (selectedCity !== 'all' && beach.location !== selectedCity) return false;
      if (priceFilter === 'free' && beach.pricingTier !== 'free') return false;
      if (
        priceFilter === 'paid' &&
        beach.pricingTier !== 'municipal-fee' &&
        beach.pricingTier !== 'paid-park'
      ) {
        return false;
      }
      if (priceFilter === 'club-daypass' && beach.pricingTier !== 'club-daypass') {
        return false;
      }
      if (priceFilter === 'boat-only' && beach.pricingTier !== 'boat-only') {
        return false;
      }
      if (surfaceFilter !== 'all' && beach.surface !== surfaceFilter) return false;
      if (kidsOnly && !beach.familyFriendly) return false;
      if (q) {
        const hay = `${beach.title} ${beach.description} ${beach.locationName} ${beach.quickNote[activeLocale]} ${beach.entryPriceBadge[activeLocale]}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [beaches, selectedCity, priceFilter, surfaceFilter, kidsOnly, searchQuery, activeLocale]);

  const priceRows = useMemo(
    () => PAID_BEACHES_PRICE_ROWS.filter((r) => r.category === activePriceTab),
    [activePriceTab]
  );

  const hasActiveFilters =
    selectedCity !== 'all' ||
    priceFilter !== 'all' ||
    surfaceFilter !== 'all' ||
    kidsOnly ||
    searchQuery.trim().length > 0;

  const handleResetAll = () => {
    setSelectedCity('all');
    setPriceFilter('all');
    setSurfaceFilter('all');
    setKidsOnly(false);
    setSearchQuery('');
    setFocusedBeachKey(null);
  };

  const handleFocusBeachOnMap = (key: string, beachCity?: BeachCityId) => {
    // Clear conflicting sub-filters so target pin is guaranteed visible on map
    if (priceFilter !== 'all') setPriceFilter('all');
    if (surfaceFilter !== 'all') setSurfaceFilter('all');
    if (kidsOnly) setKidsOnly(false);
    if (searchQuery) setSearchQuery('');
    if (beachCity && selectedCity !== 'all' && selectedCity !== beachCity) {
      setSelectedCity(beachCity);
    }
    setFocusedBeachKey(key);
    const el = document.getElementById('beaches-map');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="portal-container py-10 md:py-14 space-y-16">
      {/* 1. Interactive Zone Presets + 3D Map */}
      <section id="beaches-map" className="scroll-mt-24 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-cyan-700">
              <FaCompass size={12} />
              <span>{ui.zonesEyebrow}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {ui.zonesTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium">{ui.zonesDesc}</p>
          </div>

          <button
            type="button"
            onClick={() => {
              setSelectedCity('all');
              setFocusedBeachKey(null);
            }}
            className={`self-start lg:self-auto px-4 py-2 rounded-xl text-xs font-extrabold border transition-colors ${
              selectedCity === 'all'
                ? 'bg-cyan-600 border-cyan-600 text-white shadow'
                : 'bg-white border-slate-300 text-slate-700 hover:border-cyan-400'
            }`}
          >
            {ui.allRegionsBtn} ({beaches.length})
          </button>
        </div>

        {/* 8 Coastal Resort Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {BEACH_ZONE_PRESETS.map((zone) => {
            const isActive = selectedCity === zone.id;
            const count = countByCity[zone.id] || 0;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => {
                  setSelectedCity(zone.id);
                  setFocusedBeachKey(null);
                }}
                className={`text-left p-4 rounded-2xl border transition-all ${
                  isActive
                    ? 'bg-cyan-950 text-white border-cyan-700 shadow-lg shadow-cyan-900/15'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-cyan-300 hover:shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold tracking-wider ${
                      isActive ? 'bg-cyan-500 text-white' : 'bg-cyan-50 text-cyan-800'
                    }`}
                  >
                    {zone.code} · {count} {ui.beachesCountUnit}
                  </span>
                  <FaMapMarkedAlt
                    size={13}
                    className={isActive ? 'text-cyan-300' : 'text-slate-400'}
                  />
                </div>
                <h3 className="text-sm font-extrabold leading-snug mb-1">
                  {zone.title[activeLocale]}
                </h3>
                <p
                  className={`text-xs leading-relaxed ${
                    isActive ? 'text-cyan-100/90' : 'text-slate-500'
                  }`}
                >
                  {zone.subtitle[activeLocale]}
                </p>
              </button>
            );
          })}
        </div>

        <Beaches3DMap
          locale={activeLocale}
          beaches={filteredBeaches}
          allBeachesCount={beaches.length}
          activeCity={selectedCity}
          onCitySelect={(city) => {
            setSelectedCity(city);
            setFocusedBeachKey(null);
          }}
          focusedBeachKey={focusedBeachKey}
          onBeachSelect={setFocusedBeachKey}
        />
      </section>

      {/* 2. Interactive Filter Panel & 40-Beach Grid */}
      <section id="beaches-catalog" className="scroll-mt-24 space-y-6">
        <div className="space-y-2 max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-emerald-700">
            <FaUmbrellaBeach size={12} />
            <span>{ui.catalogEyebrow}</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {ui.catalogTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium">{ui.catalogDesc}</p>
        </div>

        {/* Multi-filter Bar */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Search input */}
            <div className="relative w-full lg:w-96">
              <input
                type="text"
                placeholder={ui.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 text-slate-800 placeholder-slate-400 rounded-2xl py-2.5 pl-10 pr-9 text-sm border border-slate-200 focus:outline-none focus:bg-white focus:ring-2 focus:ring-cyan-500/30"
              />
              <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  <FaTimes size={12} />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setKidsOnly((prev) => !prev)}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border inline-flex items-center gap-1.5 transition-colors ${
                  kidsOnly
                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-emerald-400'
                }`}
              >
                <FaBaby size={12} />
                <span>{ui.kidsOnly}</span>
              </button>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 inline-flex items-center gap-1.5 transition-colors"
                >
                  <FaTimes size={11} />
                  <span>{ui.resetFilters}</span>
                </button>
              )}

              <span className="text-xs font-extrabold text-slate-600 bg-slate-100 px-3 py-2 rounded-xl">
                {ui.showingCounter}: {filteredBeaches.length} {ui.outOf} {beaches.length}
              </span>
            </div>
          </div>

          {/* City pills */}
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCity('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                selectedCity === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {ui.allCities}
            </button>
            {BEACH_ZONE_PRESETS.map((z) => (
              <button
                key={z.id}
                type="button"
                onClick={() => setSelectedCity(z.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  selectedCity === z.id
                    ? 'bg-cyan-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {z.title[activeLocale].split(/[(:]/)[0].trim()}
              </button>
            ))}
          </div>

          {/* Price + Surface filters */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mr-1">
                {ui.priceFilterLabel}
              </span>
              {(
                [
                  ['all', ui.priceAll],
                  ['free', ui.priceFree],
                  ['paid', ui.pricePaid],
                  ['club-daypass', ui.priceClub],
                  ['boat-only', ui.priceBoat],
                ] as [PriceFilterChoice, string][]
              ).map(([choice, label]) => (
                <button
                  key={choice}
                  type="button"
                  onClick={() => setPriceFilter(choice)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors ${
                    priceFilter === choice
                      ? 'bg-amber-600 border-amber-600 text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-amber-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mr-1">
                {ui.surfaceFilterLabel}
              </span>
              {(
                [
                  ['all', ui.surfaceAll],
                  ['sand', SURFACE_BADGE.sand[activeLocale]],
                  ['sand-pebble', SURFACE_BADGE['sand-pebble'][activeLocale]],
                  ['pebble', SURFACE_BADGE.pebble[activeLocale]],
                  ['platform', SURFACE_BADGE.platform[activeLocale]],
                  ['lake', SURFACE_BADGE.lake[activeLocale]],
                ] as [SurfaceFilterChoice, string][]
              ).map(([choice, label]) => (
                <button
                  key={choice}
                  type="button"
                  onClick={() => setSurfaceFilter(choice)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors ${
                    surfaceFilter === choice
                      ? 'bg-sky-600 border-sky-600 text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-sky-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Beaches Grid */}
        {filteredBeaches.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBeaches.map((beach) => (
              <article
                key={beach.key}
                className="group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md transition-all"
              >
                <div>
                  <div className="relative h-56 w-full bg-slate-200 overflow-hidden">
                    <Image
                      src={beach.image}
                      alt={beach.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />

                    <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-1.5">
                      <span className="px-2.5 py-1 bg-white/95 backdrop-blur-md rounded-full text-[10px] font-extrabold uppercase tracking-wider text-slate-900 inline-flex items-center gap-1 shadow">
                        <FaMapMarkerAlt size={9} className="text-cyan-600" />
                        <span>{beach.locationName}</span>
                      </span>
                      <span className="px-2.5 py-1 bg-slate-900/80 backdrop-blur-md rounded-full text-[10px] font-bold text-white border border-white/15">
                        {SURFACE_BADGE[beach.surface][activeLocale]}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold inline-flex items-center gap-1.5 shadow ${TIER_BADGE_CLASS[beach.pricingTier]}`}
                      >
                        <FaTag size={9} />
                        <span>{beach.entryPriceBadge[activeLocale]}</span>
                      </span>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <h3 className="font-extrabold text-base sm:text-lg text-slate-900 leading-snug group-hover:text-cyan-700 transition-colors">
                      {beach.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {beach.description.replace(/[#*_`[\]]/g, '')}
                    </p>

                    <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs text-slate-700 font-semibold">
                      <span className="text-slate-500 font-bold mr-1">{ui.sunbedsLabel}</span>
                      {beach.sunbedPriceBadge[activeLocale]}
                    </div>
                  </div>
                </div>

                <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handleFocusBeachOnMap(beach.key, beach.location)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-extrabold transition-colors"
                  >
                    <FaCompass size={11} />
                    <span>{ui.showOnMap}</span>
                  </button>

                  <Link
                    href={`/${activeLocale}${beach.href}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold transition-colors"
                  >
                    <span>{ui.readMore}</span>
                    <FaArrowRight size={10} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm space-y-4">
            <p className="text-slate-500 text-base font-medium">{ui.notFound}</p>
            <button
              type="button"
              onClick={handleResetAll}
              className="px-4 py-2 rounded-xl bg-cyan-600 text-white text-xs font-extrabold"
            >
              {ui.resetFilters}
            </button>
          </div>
        )}
      </section>

      {/* 3. Paid Beaches, National Parks & Clubs 2026 Price Table */}
      <section id="beach-prices" className="scroll-mt-24 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-amber-700">
              <FaTag size={12} />
              <span>{ui.pricesEyebrow}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {ui.pricesTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium">{ui.pricesDesc}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                ['parks', ui.tabParks],
                ['clubs', ui.tabClubs],
                ['municipal', ui.tabMunicipal],
              ] as [PaidBeachPriceRow['category'], string][]
            ).map(([cat, label]) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActivePriceTab(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-colors ${
                  activePriceTab === cat
                    ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-amber-400'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white text-[11px] uppercase tracking-wider">
                  <th className="py-3.5 px-4 font-extrabold">{ui.colBeach}</th>
                  <th className="py-3.5 px-4 font-extrabold">{ui.colWalk}</th>
                  <th className="py-3.5 px-4 font-extrabold">{ui.colCar}</th>
                  <th className="py-3.5 px-4 font-extrabold">{ui.colSunbeds}</th>
                  <th className="py-3.5 px-4 font-extrabold">{ui.colPass}</th>
                  <th className="py-3.5 px-4 font-extrabold">{ui.colTip}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {priceRows.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 align-top">
                      <div className="font-extrabold text-slate-900 text-sm">
                        {row.name[activeLocale]}
                      </div>
                      <div className="text-[11px] font-semibold text-slate-500 mt-0.5">
                        {row.region[activeLocale]}
                      </div>
                      {row.beachKey && (
                        <button
                          type="button"
                          onClick={() => handleFocusBeachOnMap(row.beachKey!)}
                          className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-extrabold text-cyan-700 hover:text-cyan-900"
                        >
                          <FaCompass size={10} />
                          <span>{ui.showOnMap}</span>
                        </button>
                      )}
                    </td>
                    <td className="py-3.5 px-4 align-top font-extrabold text-amber-800 whitespace-nowrap">
                      {row.entryWalk[activeLocale]}
                    </td>
                    <td className="py-3.5 px-4 align-top font-semibold text-slate-700">
                      {row.entryCar[activeLocale]}
                    </td>
                    <td className="py-3.5 px-4 align-top font-semibold text-slate-800">
                      {row.sunbedSet[activeLocale]}
                    </td>
                    <td className="py-3.5 px-4 align-top">
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-800 font-bold whitespace-nowrap">
                        {row.museumPass[activeLocale]}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 align-top text-slate-600 leading-relaxed max-w-xs">
                      {row.note[activeLocale]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. 2026 Rules & Coastal Reality */}
      <section id="beach-rules" className="scroll-mt-24 space-y-6">
        <div className="space-y-2 max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-rose-700">
            <FaShieldAlt size={12} />
            <span>{ui.rulesEyebrow}</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {ui.rulesTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium">{ui.rulesDesc}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {BEACH_RULES_2026.map((rule) => {
            const toneStyles: Record<
              typeof rule.tone,
              { badge: string; border: string }
            > = {
              cyan: { badge: 'bg-cyan-100 text-cyan-800', border: 'border-cyan-200' },
              rose: { badge: 'bg-rose-100 text-rose-800', border: 'border-rose-200' },
              amber: { badge: 'bg-amber-100 text-amber-800', border: 'border-amber-200' },
              emerald: {
                badge: 'bg-emerald-100 text-emerald-800',
                border: 'border-emerald-200',
              },
            };
            const st = toneStyles[rule.tone];

            return (
              <div
                key={rule.id}
                className={`bg-white rounded-3xl border ${st.border} p-5 shadow-sm flex flex-col justify-between space-y-3`}
              >
                <div className="space-y-2.5">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold tracking-wider ${st.badge}`}
                  >
                    {rule.eyebrow[activeLocale]}
                  </span>
                  <h3 className="text-base font-extrabold text-slate-900">
                    {rule.title[activeLocale]}
                  </h3>
                  <ul className="space-y-1.5">
                    {rule.points[activeLocale].map((pt, i) => (
                      <li
                        key={i}
                        className="text-xs text-slate-700 leading-relaxed flex items-start gap-2"
                      >
                        <span className="text-slate-400 font-bold">•</span>
                        <span>{pt.replace(/\*\*/g, '')}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 border-t border-slate-100 text-[11px] font-bold text-slate-400">
                  {rule.sourceLabel}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <ContextualMonetizationBar locale={locale} preset="beaches" />
    </div>
  );
}
