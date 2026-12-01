'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ContextualMonetizationBar from './ContextualMonetizationBar';
import {
  FaAnchor,
  FaArrowRight,
  FaCalculator,
  FaCheckCircle,
  FaCompass,
  FaExclamationTriangle,
  FaExternalLinkAlt,
  FaMapMarkedAlt,
  FaShieldAlt,
  FaShip,
  FaUsers,
} from 'react-icons/fa';
import IslandsBays3DMap from './IslandsBays3DMap';
import {
  BOAT_FORMAT_TIERS,
  ISLAND_BAY_PROFILES,
  ISLAND_ZONE_PRESETS,
  MARINE_RULES_2026,
  type IslandProfileFilterId,
  type IslandZoneId,
  type LocaleCode,
} from '@/lib/islands-bays';

interface IslandsBaysHubProps {
  locale: LocaleCode;
}

const HUB_UI: Record<
  LocaleCode,
  {
    zonesEyebrow: string;
    zonesTitle: string;
    zonesDesc: string;
    allZonesBtn: string;
    mapTitle: string;
    profilesEyebrow: string;
    profilesTitle: string;
    profilesDesc: string;
    filterAll: string;
    filterGocek: string;
    filterHistoric: string;
    filterPeninsula: string;
    showOnMap: string;
    readGuide: string;
    googleMaps: string;
    calcEyebrow: string;
    calcTitle: string;
    calcDesc: string;
    partyLabel: string;
    paxUnit: string;
    totalForGroup: string;
    perPersonLabel: string;
    bestDealBadge: string;
    rulesEyebrow: string;
    rulesTitle: string;
    rulesDesc: string;
  }
> = {
  ru: {
    zonesEyebrow: '5 МОРСКИХ КЛАСТЕРОВ ОТ ГЁКОВЫ ДО КЕКОВЫ',
    zonesTitle: 'Выберите акваторию: остров Седир, Бозбурун, Экинджик, 12 островов Гёчека и Кекова',
    zonesDesc:
      'Переключайте заливы, чтобы навести 3D-карту на нужный архипелаг или уединённую бухту.',
    allZonesBtn: 'Все 15 островов и бухт',
    mapTitle: 'Интерактивная 3D-карта островов, бухт и якорных стоянок',
    profilesEyebrow: '8 КУЛЬТОВЫХ БУХТ И ОСТРОВОВ С ФОТО',
    profilesTitle: 'Главные бухты побережья: доступ с моря/суши, глубины и нюансы',
    profilesDesc:
      'Узнайте, куда можно доехать прямо на арендованном авто (Сарсала, Селимие, Экинджик), а где понадобится лодка или морской каяк.',
    filterAll: 'Все 8 локаций',
    filterGocek: '12 островов Гёчека',
    filterHistoric: 'Руины и острова',
    filterPeninsula: 'Полуострова и заливы',
    showOnMap: 'Показать на 3D-карте',
    readGuide: 'Полный гид',
    googleMaps: 'Маршрут',
    calcEyebrow: 'КАЛЬКУЛЯТОР МОРСКОЙ ПРОГУЛКИ 2026',
    calcTitle: 'Групповой корабль, тихий гулет или своя лодка? Посчитайте на компанию',
    calcDesc:
      'Передвигайте число человек в группе — уже с 6–8 человек приватная лодка с капитаном сопоставима по цене на человека с тихим групповым круизом.',
    partyLabel: 'Сколько вас человек:',
    paxUnit: 'чел.',
    totalForGroup: 'Итого за компанию / день:',
    perPersonLabel: 'Выходит на 1 человека:',
    bestDealBadge: 'Оптимально для вашей компании!',
    rulesEyebrow: 'МОРСКИЕ ПРАВИЛА И НАВИГАЦИЯ 2026',
    rulesTitle: 'Контроль Mavi Kart, запрет купания над Кековой, песок Седира и ветер Meltemi',
    rulesDesc:
      'Практические законы акваторий Гёчек–Фетхие и Кекова и советы, как выбрать спокойную лодку в маринах.',
  },
  en: {
    zonesEyebrow: '5 MARINE CLUSTERS • GÖKOVA TO KEKOVA',
    zonesTitle: 'Choose your archipelago: Sedir Island, Bozburun, Ekincik, Göcek 12 Islands & Kekova',
    zonesDesc:
      'Click any gulf cluster below to reposition the 3D map over sheltered harbors and submerged ruins.',
    allZonesBtn: 'All 15 Islands & Bays',
    mapTitle: 'Interactive 3D Map of Islands, Anchorages & Secluded Bays',
    profilesEyebrow: '8 ICONIC ISLANDS & BAYS IN DETAIL',
    profilesTitle: 'Flagship Anchorages & Car-Accessible Coves',
    profilesDesc:
      'Clear breakdown of which turquoise coves you can drive straight to (Sarsala, Selimiye, Ekincik) vs boat-only sanctuaries.',
    filterAll: 'All 8 Locations',
    filterGocek: 'Göcek 12 Islands',
    filterHistoric: 'Islands & Sunken Ruins',
    filterPeninsula: 'Peninsula Coves',
    showOnMap: 'Focus on 3D Map',
    readGuide: 'Full Guide',
    googleMaps: 'Directions',
    calcEyebrow: '2026 DAY-BOAT VS PRIVATE CHARTER CALCULATOR',
    calcTitle: 'Shared cruise, silent gulet or private skipper? Compare per-person cost',
    calcDesc:
      'Select your party size below—around 6–8 guests, chartering a private boat for the day rivals small-group per-person pricing.',
    partyLabel: 'Party size:',
    paxUnit: 'guests',
    totalForGroup: 'Estimated total / day:',
    perPersonLabel: 'Cost per person:',
    bestDealBadge: 'Sweet spot for this group size!',
    rulesEyebrow: '2026 MARITIME & MARINE RESERVE LAWS',
    rulesTitle: 'Mavi Kart zero-discharge, Kekova swim ban, Sedir sand protection & Meltemi winds',
    rulesDesc:
      'Key Coast Guard rules and harbor pier booking insights for stress-free sailing.',
  },
  de: {
    zonesEyebrow: '5 KÜSTEN- & INSELREGIONEN',
    zonesTitle: 'Revier wählen: Sedir, Bozburun, Ekincik, 12 Inseln von Göcek & Kekova',
    zonesDesc:
      'Wechseln Sie zwischen den fünf Golf-Regionen, um direkt zu versteckten Ankerbuchten zu schwenken.',
    allZonesBtn: 'Alle 15 Inseln & Buchten',
    mapTitle: 'Interaktive 3D-Karte: Inseln, Buchten & Versunkene Städte',
    profilesEyebrow: '8 TOP-INSELN & BUCHTEN MIT FOTO',
    profilesTitle: 'Traumbuchten im Vergleich: Anfahrt, Tiefe & Geheimtipps',
    profilesDesc:
      'Welche Buchten Sie direkt mit dem Mietwagen erreichen (Sarsala, Selimiye, Ekincik) und wo nur Boote anlegen.',
    filterAll: 'Alle 8 Orte',
    filterGocek: '12 Inseln (Göcek)',
    filterHistoric: 'Antike Inseln & Ruinen',
    filterPeninsula: 'Halbinsel-Buchten',
    showOnMap: 'Auf 3D-Karte zeigen',
    readGuide: 'Reiseführer',
    googleMaps: 'Route',
    calcEyebrow: 'BOOTSFORMAT-RECHNER 2026',
    calcTitle: 'Gruppenboot, ruhiger Gulet oder eigener Skipper? Preise vergleichen',
    calcDesc:
      'Wählen Sie Ihre Gruppengröße—ab 6–8 Personen lohnt sich ein privater Tagescharter bereits pro Kopf.',
    partyLabel: 'Gruppengröße:',
    paxUnit: 'Pers.',
    totalForGroup: 'Gesamtpreis pro Tag:',
    perPersonLabel: 'Pro Person:',
    bestDealBadge: 'Preis-Leistungs-Tipp für Ihre Gruppe!',
    rulesEyebrow: 'SEERECHT & SCHUTZREGELN 2026',
    rulesTitle: 'Mavi Kart, Badeverbot Kekova, Sandschutz Sedir & Meltemi-Wind',
    rulesDesc:
      'Wichtige Regeln der Küstenwache und Tipps gegen laute Hafen-Partyboote.',
  },
  tr: {
    zonesEyebrow: 'GÖKOVA’DAN KEKOVA’YA 5 DENİZ HAVZASI',
    zonesTitle: 'Bölge seçin: Sedir Adası, Bozburun, Ekincik, Göcek 12 Adalar ve Kekova',
    zonesDesc:
      'Aşağıdaki deniz havzalarına tıklayarak 3D haritayı doğrudan ilgili koy ve adalara çevirin.',
    allZonesBtn: 'Tüm 15 Ada ve Koy',
    mapTitle: 'Adalar, Koylar ve Batık Kentler 3D Haritası',
    profilesEyebrow: '8 İKONİK ADA VE KOY PROFİLİ',
    profilesTitle: 'Kıyıların En Özel Koyları: Ulaşım, Derinlik ve Püf Noktaları',
    profilesDesc:
      'Araçla doğrudan inilebilen koylar (Sarsala, Selimiye, Ekincik) ile yalnızca denizden ulaşılan durakların karşılaştırması.',
    filterAll: 'Tüm 8 Konum',
    filterGocek: 'Göcek 12 Adalar',
    filterHistoric: 'Tarihî Ada & Batık Şehir',
    filterPeninsula: 'Yarımada Koyları',
    showOnMap: '3D Haritada Göster',
    readGuide: 'Bölge Rehberi',
    googleMaps: 'Yol Tarifi',
    calcEyebrow: '2026 TEKNE FORMATI VE BÜTÇE HESAPLAYICI',
    calcTitle: 'Büyük tur teknesi, sessiz gulet mi yoksa özel kaptanlı yat mı?',
    calcDesc:
      'Grup sayınızı seçin—6–8 kişiden itibaren özel günlük tekne kiralamak kişi başı sakin tur fiyatına yaklaşır.',
    partyLabel: 'Kişi sayısı:',
    paxUnit: 'kişi',
    totalForGroup: 'Günlük toplam tahmin:',
    perPersonLabel: 'Kişi başı düşen:',
    bestDealBadge: 'Bu grup sayısı için en avantajlı!',
    rulesEyebrow: '2026 DENİZCİLİK VE KORUMA KURALLARI',
    rulesTitle: 'Mavi Kart, Kekova yüzme yasağı, Sedir kumu ve Meltemi rüzgarı',
    rulesDesc:
      'ÖÇK deniz koruma alanlarında geçerli kurallar ve limanlarda doğru tekneyi seçme tüyoları.',
  },
};

function renderBoldMarkdown(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-extrabold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={idx} className="italic text-slate-700">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export default function IslandsBaysHub({ locale }: IslandsBaysHubProps) {
  const [activeZone, setActiveZone] = useState<IslandZoneId | 'all'>('all');
  const [focusedPointId, setFocusedPointId] = useState<string | null>(null);
  const [profileFilter, setProfileFilter] = useState<IslandProfileFilterId>('all');
  const [partySize, setPartySize] = useState<number>(6);

  const ui = HUB_UI[locale];

  const filteredProfiles = useMemo(() => {
    if (profileFilter === 'all') return ISLAND_BAY_PROFILES;
    return ISLAND_BAY_PROFILES.filter((p) => p.filterGroup === profileFilter);
  }, [profileFilter]);

  const handleFocusProfileOnMap = (zoneId: IslandZoneId, mapPointId: string) => {
    setActiveZone(zoneId);
    setFocusedPointId(mapPointId);
    const el = document.getElementById('islands-map');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="portal-container py-10 md:py-14 space-y-16">
      {/* 1. Interactive Zone Focus & 3D Map */}
      <section id="islands-map" className="scroll-mt-24 space-y-6">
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
              setActiveZone('all');
              setFocusedPointId(null);
            }}
            className={`self-start lg:self-auto px-4 py-2 rounded-xl text-xs font-extrabold border transition-colors ${
              activeZone === 'all'
                ? 'bg-cyan-600 border-cyan-600 text-white shadow'
                : 'bg-white border-slate-300 text-slate-700 hover:border-cyan-400'
            }`}
          >
            {ui.allZonesBtn}
          </button>
        </div>

        {/* 5 Zone Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {ISLAND_ZONE_PRESETS.map((zone) => {
            const isActive = activeZone === zone.id;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => {
                  setActiveZone(zone.id);
                  setFocusedPointId(null);
                }}
                className={`text-left p-4 rounded-2xl border transition-all ${
                  isActive
                    ? 'bg-cyan-50 text-slate-900 border-cyan-500 shadow-sm ring-2 ring-cyan-500/20'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-cyan-300 hover:shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold tracking-wider ${
                      isActive ? 'bg-cyan-600 text-white' : 'bg-cyan-50 text-cyan-800'
                    }`}
                  >
                    {zone.code}
                  </span>
                  <FaMapMarkedAlt
                    size={13}
                    className={isActive ? 'text-cyan-600' : 'text-slate-400'}
                  />
                </div>
                <h3 className="text-sm font-extrabold leading-snug mb-1 text-slate-900">
                  {zone.title[locale]}
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  {zone.subtitle[locale]}
                </p>
              </button>
            );
          })}
        </div>

        <div aria-label={ui.mapTitle}>
          <IslandsBays3DMap
            locale={locale}
            activeZone={activeZone}
            onZoneSelect={setActiveZone}
            focusedPointId={focusedPointId}
            onPointSelect={(pt) => setFocusedPointId(pt ? pt.id : null)}
          />
        </div>
      </section>

      {/* 2. 8 Islands & Bays Photo Profiles */}
      <section id="island-profiles" className="scroll-mt-24 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-sky-700">
              <FaAnchor size={12} />
              <span>{ui.profilesEyebrow}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {ui.profilesTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium">
              {ui.profilesDesc}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                ['all', ui.filterAll],
                ['gocek-12', ui.filterGocek],
                ['historic-sunken', ui.filterHistoric],
                ['peninsula-bays', ui.filterPeninsula],
              ] as [IslandProfileFilterId, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setProfileFilter(id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-colors ${
                  profileFilter === id
                    ? 'bg-cyan-600 border-cyan-600 text-white shadow-sm'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-cyan-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProfiles.map((profile) => (
            <article
              key={profile.id}
              className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <div className="relative h-56 sm:h-64 w-full bg-slate-200">
                  <Image
                    src={profile.image}
                    alt={profile.title[locale]}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
                  <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-slate-950/75 backdrop-blur-md text-[10px] font-extrabold tracking-wider text-cyan-300 border border-white/15">
                      {profile.code}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-cyan-600/95 text-[11px] font-extrabold text-white shadow">
                      {profile.accessBadge[locale]}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <h3 className="text-lg sm:text-xl font-extrabold leading-snug drop-shadow">
                      {profile.title[locale]}
                    </h3>
                    <p className="text-xs text-slate-200/95 line-clamp-2 mt-0.5">
                      {profile.subtitle[locale]}
                    </p>
                  </div>
                </div>

                <div className="p-5 space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 text-[11px] font-bold">
                      {profile.anchorDepthBadge[locale]}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-cyan-50 text-cyan-800 text-[11px] font-bold">
                      {profile.vibeBadge[locale]}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 text-[11px] font-bold">
                      {profile.bestSeason[locale]}
                    </span>
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed">
                    {renderBoldMarkdown(profile.description[locale])}
                  </p>

                  <ul className="space-y-1.5">
                    {profile.highlights[locale].map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"
                      >
                        <FaCheckCircle
                          size={12}
                          className="text-cyan-600 mt-0.5 shrink-0"
                        />
                        <span>{renderBoldMarkdown(item)}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="rounded-2xl bg-amber-50/90 border border-amber-200 px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-amber-950 font-medium">
                    <FaExclamationTriangle
                      size={13}
                      className="text-amber-600 mt-0.5 shrink-0"
                    />
                    <span>{profile.anchorWarning[locale]}</span>
                  </div>
                </div>
              </div>

              <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleFocusProfileOnMap(profile.zoneId, profile.mapPointId)
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-extrabold transition-colors"
                >
                  <FaCompass size={11} />
                  <span>{ui.showOnMap}</span>
                </button>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={profile.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-700 text-xs font-bold transition-colors"
                  >
                    <span>{ui.googleMaps}</span>
                    <FaExternalLinkAlt size={9} />
                  </a>
                  <Link
                    href={`/${locale}/articles/${profile.articleSlug}`}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold transition-colors"
                  >
                    <span>{ui.readGuide}</span>
                    <FaArrowRight size={10} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Interactive Boat Charter vs Group Tour Calculator */}
      <section id="boat-calculator" className="scroll-mt-24 space-y-6">
        <div className="space-y-2 max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-indigo-700">
            <FaCalculator size={12} />
            <span>{ui.calcEyebrow}</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {ui.calcTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium">
            {ui.calcDesc}
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 bg-cyan-50 border-b border-cyan-200/80 text-slate-900 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-sm font-extrabold">
              <FaUsers className="text-cyan-600" size={16} />
              <span>{ui.partyLabel}</span>
              <span className="px-2.5 py-0.5 rounded-lg bg-cyan-600 text-white">
                {partySize} {ui.paxUnit}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[1, 2, 4, 6, 8, 10].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPartySize(num)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-colors ${
                    partySize === num
                      ? 'bg-cyan-600 border-cyan-600 text-white shadow-xs'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-cyan-400'
                  }`}
                >
                  {num} {ui.paxUnit}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-5">
            {BOAT_FORMAT_TIERS.map((tier) => {
              const isPrivate = tier.perPersonEur === null;
              const groupTotalMin = isPrivate
                ? tier.flatBoatMinEur
                : tier.perPersonEur! * partySize;
              const groupTotalMax = isPrivate
                ? tier.flatBoatMaxEur
                : tier.perPersonEur! * partySize;
              const perPaxMin = isPrivate
                ? Math.round(tier.flatBoatMinEur / partySize)
                : tier.perPersonEur!;
              const perPaxMax = isPrivate
                ? Math.round(tier.flatBoatMaxEur / partySize)
                : tier.perPersonEur!;

              const recommended =
                (partySize <= 2 && tier.id === 'chill-gulet') ||
                (partySize >= 6 && tier.id === 'private-charter') ||
                (partySize === 4 && tier.id === 'chill-gulet');

              return (
                <div
                  key={tier.id}
                  className={`rounded-2xl border p-5 flex flex-col justify-between space-y-4 transition-all ${
                    recommended
                      ? 'border-cyan-500 bg-cyan-50/45 shadow-md shadow-cyan-500/10'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-[10px] font-extrabold tracking-wider">
                        {tier.badge[locale]}
                      </span>
                      {recommended && (
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold">
                          {ui.bestDealBadge}
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                      {tier.title[locale]}
                    </h3>

                    <div className="rounded-xl bg-slate-100/90 p-3 space-y-1">
                      <div className="flex items-center justify-between text-xs text-slate-600 font-semibold">
                        <span>{ui.totalForGroup}</span>
                        <span className="text-sm font-extrabold text-slate-900">
                          {isPrivate
                            ? `€${groupTotalMin}–${groupTotalMax}`
                            : `~€${groupTotalMin}`}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-slate-600 font-semibold">
                        <span>{ui.perPersonLabel}</span>
                        <span className="text-base font-extrabold text-cyan-700">
                          {isPrivate
                            ? `~€${perPaxMin}–${perPaxMax}`
                            : `~€${perPaxMin}`}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs font-semibold text-slate-600 inline-flex items-start gap-1.5">
                      <FaShip size={12} className="text-cyan-600 mt-0.5 shrink-0" />
                      <span>{tier.capacityNote[locale]}</span>
                    </p>

                    <p className="text-xs text-slate-700 font-medium bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
                      {tier.stopsSample[locale]}
                    </p>

                    <ul className="space-y-1.5">
                      {tier.includes[locale].map((inc, idx) => (
                        <li
                          key={idx}
                          className="text-xs text-slate-700 flex items-start gap-2"
                        >
                          <FaCheckCircle
                            size={11}
                            className="text-emerald-600 mt-0.5 shrink-0"
                          />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-slate-100 text-xs font-bold text-slate-700">
                    {tier.bestFor[locale]}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. 2026 Marine & Coastal Rules */}
      <section id="marine-rules" className="scroll-mt-24 space-y-6">
        <div className="space-y-2 max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-rose-700">
            <FaShieldAlt size={12} />
            <span>{ui.rulesEyebrow}</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {ui.rulesTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium">
            {ui.rulesDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {MARINE_RULES_2026.map((rule) => {
            const toneStyles: Record<
              typeof rule.tone,
              { badge: string; border: string }
            > = {
              cyan: {
                badge: 'bg-cyan-100 text-cyan-800',
                border: 'border-cyan-200',
              },
              rose: {
                badge: 'bg-rose-100 text-rose-800',
                border: 'border-rose-200',
              },
              amber: {
                badge: 'bg-amber-100 text-amber-800',
                border: 'border-amber-200',
              },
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
                    {rule.eyebrow[locale]}
                  </span>
                  <h3 className="text-base font-extrabold text-slate-900">
                    {rule.title[locale]}
                  </h3>
                  <ul className="space-y-1.5">
                    {rule.points[locale].map((pt, i) => (
                      <li
                        key={i}
                        className="text-xs text-slate-700 leading-relaxed flex items-start gap-2"
                      >
                        <span className="text-slate-400 font-bold">•</span>
                        <span>{renderBoldMarkdown(pt)}</span>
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

      <ContextualMonetizationBar locale={locale} preset="islands" />
    </div>
  );
}
