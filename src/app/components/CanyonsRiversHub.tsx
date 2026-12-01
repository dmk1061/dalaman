'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ContextualMonetizationBar from './ContextualMonetizationBar';
import {
  FaArrowRight,
  FaCheckCircle,
  FaClock,
  FaCompass,
  FaExclamationTriangle,
  FaExternalLinkAlt,
  FaMapMarkedAlt,
  FaRoute,
  FaShieldAlt,
  FaThermometerHalf,
  FaTimesCircle,
  FaTint,
} from 'react-icons/fa';
import CanyonsRivers3DMap from './CanyonsRivers3DMap';
import {
  CANYON_RULES_2026,
  CANYON_WATER_PROFILES,
  CANYON_ZONE_PRESETS,
  WATER_DAY_LOOPS,
  WATER_GEAR_PROFILES,
  type CanyonProfileFilterId,
  type CanyonZoneId,
  type LocaleCode,
  type WaterGearProfile,
} from '@/lib/canyons-rivers';

interface CanyonsRiversHubProps {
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
    filterCanyons: string;
    filterRivers: string;
    filterLakes: string;
    showOnMap: string;
    readGuide: string;
    googleMaps: string;
    gearEyebrow: string;
    gearTitle: string;
    gearDesc: string;
    bringTitle: string;
    avoidTitle: string;
    loopsEyebrow: string;
    loopsTitle: string;
    loopsDesc: string;
    rulesEyebrow: string;
    rulesTitle: string;
    rulesDesc: string;
  }
> = {
  ru: {
    zonesEyebrow: '4 ВОДНЫХ И ГОРНЫХ КЛАСТЕРА',
    zonesTitle: 'Выберите район: от ущелья Саклыкент до реки Азмак и Дальяна',
    zonesDesc:
      'Переключайте кластеры, чтобы моментально перенести 3D-камеру к конкретному каньону, водопаду, порогам Даламана или озёрам.',
    allZonesBtn: 'Все 13 водных локаций',
    mapTitle: 'Интерактивная 3D-карта каньонов, рек, водопадов и озёр',
    profilesEyebrow: 'ДЕТАЛЬНЫЕ ПРОФИЛИ С ПРОВЕРЕННЫМИ ФОТО',
    profilesTitle: '6 главных водных локаций с температурой, входом и рисками',
    profilesDesc:
      'Каждая карточка синхронизирована с 3D-картой и ведёт в подробный гид без воды и выдуманных цен.',
    filterAll: 'Все 6 локаций',
    filterCanyons: 'Каньоны и водопады',
    filterRivers: 'Реки и рафтинг',
    filterLakes: 'Озёра и оазисы',
    showOnMap: 'Показать на 3D-карте',
    readGuide: 'Подробный гид',
    googleMaps: 'Маршрут',
    gearEyebrow: 'ЧЕК-ЛИСТ ЭКИПИРОВКИ ПО ФОРМАТАМ',
    gearTitle: 'Что взять в каньон +8 °C, на рафтинг или в серные термы +39 °C',
    gearDesc:
      'Ошибка с обувью или украшениями способна испортить поездку за 5 минут. Переключите сценарий перед выездом.',
    bringTitle: 'Обязательно взять',
    avoidTitle: 'Чего избегать / запрещено',
    loopsEyebrow: '3 ГОТОВЫХ КОЛЬЦЕВЫХ МАРШРУТА ДНЯ',
    loopsTitle: 'Как объединить ледяные каньоны, озёра и водопады без лишних кругов',
    loopsDesc:
      'Оптимальная логистика по времени дня: утренние часы без автобусов и перепад температур до 30 °C.',
    rulesEyebrow: 'БЕЗОПАСНОСТЬ И ЗАКОНЫ 2026',
    rulesTitle: 'Паводки в каньонах, лесные запреты в Мугле и экология рек',
    rulesDesc:
      'Актуальные правила посещения парков DKMP и ограничений губернаторства Мугла на сезон 2026.',
  },
  en: {
    zonesEyebrow: '4 FRESH-WATER & MOUNTAIN CLUSTERS',
    zonesTitle: 'Focus by water basin: Saklıkent Gorge to Azmak & Dalyan Delta',
    zonesDesc:
      'Switch clusters below to pan the 3D map straight to gorges, whitewater rapids, glacial springs or sulfur thermal pools.',
    allZonesBtn: 'All 13 Water Points',
    mapTitle: 'Interactive 3D Map of Canyons, Rivers, Waterfalls & Lakes',
    profilesEyebrow: 'IN-DEPTH PHOTO PROFILES',
    profilesTitle: '6 Signature Water Wonders: Temps, Access & Local Reality',
    profilesDesc:
      'Every card syncs directly with the 3D map camera and links cleanly to detailed field articles.',
    filterAll: 'All 6 Profiles',
    filterCanyons: 'Canyons & Waterfalls',
    filterRivers: 'Rivers & Rafting',
    filterLakes: 'Lakes & Springs',
    showOnMap: 'Focus on 3D Map',
    readGuide: 'Full Guide',
    googleMaps: 'Directions',
    gearEyebrow: 'FORMAT-BASED PACKING ADVISOR',
    gearTitle: 'What to wear for +8 °C canyons, Grade 4 rafting or +39 °C mud baths',
    gearDesc:
      'Wrong footwear or wearing silver into sulfur springs ruins a day fast—select your exact outing below.',
    bringTitle: 'Must Pack',
    avoidTitle: 'Skip / Prohibited',
    loopsEyebrow: '3 READY-MADE ONE-DAY LOOPS',
    loopsTitle: 'How to link canyons, rivers, lakes & ancient overlooks smoothly',
    loopsDesc:
      'Morning timings built to beat jeep-safari crowds and pair extreme water temperature contrasts.',
    rulesEyebrow: '2026 SAFETY & ENVIRONMENTAL LAWS',
    rulesTitle: 'Flash-flood gates, Muğla summer wildfire bans & river wake rules',
    rulesDesc:
      'Updated field regulations for DKMP national parks and Muğla Governorate backcountry zones.',
  },
  de: {
    zonesEyebrow: '4 SÜSSWASSER- & BERGREGIONEN',
    zonesTitle: 'Region wählen: Von der Saklıkent-Schlucht bis Azmak & Dalyan',
    zonesDesc:
      'Schalten Sie unten zwischen den vier Becken um, um die 3D-Kamera direkt auszurichten.',
    allZonesBtn: 'Alle 13 Orte',
    mapTitle: 'Interaktive 3D-Karte: Schluchten, Flüsse, Wasserfälle & Seen',
    profilesEyebrow: 'DETAIL-PROFILE MIT FOTOS',
    profilesTitle: '6 Wasser-Highlights: Temperaturen, Eintritt & Sicherheit',
    profilesDesc:
      'Jedes Profil ist mit der 3D-Karte verknüpft und führt weiter zum ausführlichen Artikel.',
    filterAll: 'Alle 6 Profile',
    filterCanyons: 'Schluchten & Fälle',
    filterRivers: 'Flüsse & Rafting',
    filterLakes: 'Seen & Quellen',
    showOnMap: 'Auf 3D-Karte zeigen',
    readGuide: 'Reiseführer',
    googleMaps: 'Route',
    gearEyebrow: 'PACKLISTE NACH AKTIVITÄT',
    gearTitle: 'Ausrüstung für +8 °C-Canyons, Rafting Kat. 3–4 oder +39 °C-Thermen',
    gearDesc:
      'Falsche Schuhe oder Silberschmuck im Schwefelwasser vermeiden—wählen Sie Ihre geplante Tour.',
    bringTitle: 'Unbedingt mitnehmen',
    avoidTitle: 'Besser zu Hause lassen',
    loopsEyebrow: '3 FERTIGE TAGESRUNDEN',
    loopsTitle: 'So kombinieren Sie Schluchten, Flüsse und Thermalquellen',
    loopsDesc:
      'Optimiertes Timing gegen den Mittagsandrang mit bis zu 30 °C Abkühlung.',
    rulesEyebrow: 'SICHERHEIT & REGELN 2026',
    rulesTitle: 'Hochwasser-Sperren, Waldbrand-Regeln & Fluss-Tempolimits',
    rulesDesc:
      'Aktuelle Vorgaben der Nationalparkbehörde DKMP und der Provinz Muğla für 2026.',
  },
  tr: {
    zonesEyebrow: '4 TATLI SU VE KANYON HAVZASI',
    zonesTitle: 'Bölge seçin: Saklıkent Kanyonu’ndan Azmak ve Dalyan’a',
    zonesDesc:
      'Kanyonları, rafting parkurunu, buzul kaynaklarını ve gölleri incelemek için 3D harita odağını değiştirin.',
    allZonesBtn: 'Tüm 13 Su Noktası',
    mapTitle: 'Kanyonlar, Nehirler, Şelaleler ve Göller 3D Haritası',
    profilesEyebrow: 'FOTOĞRAFLI DETAY PROFİLLERİ',
    profilesTitle: '6 Öne Çıkan Doğa Harikası: Su Sıcaklığı, Giriş ve Uyarılar',
    profilesDesc:
      'Her kart haritadaki tam konumuna bağlanır ve kapsamlı bölge rehberine yönlendirir.',
    filterAll: 'Tüm 6 Profil',
    filterCanyons: 'Kanyon & Şelale',
    filterRivers: 'Nehir & Rafting',
    filterLakes: 'Göl & Kaynak',
    showOnMap: '3D Haritada Göster',
    readGuide: 'Detaylı Rehber',
    googleMaps: 'Yol Tarifi',
    gearEyebrow: 'ETKİNLİĞE GÖRE EKİPMAN REHBERİ',
    gearTitle: '+8 °C kanyon yürüyüşü, rafting veya +39 °C termal için ne götürmeli?',
    gearDesc:
      'Yanlış ayakkabı veya kükürtlü suda gümüş takı gününüzü bozabilir; aktivitenizi seçip listeyi görün.',
    bringTitle: 'Mutlaka Alın',
    avoidTitle: 'Sakının / Yasak',
    loopsEyebrow: '3 HAZIR GÜNLÜK ROTA',
    loopsTitle: 'Kanyonları, gölleri ve şelaleleri tek günde akıllıca birleştirin',
    loopsDesc:
      'Tur otobüslerinden önce serin saatleri yakalayan pratik sürüş döngüleri.',
    rulesEyebrow: '2026 GÜVENLİK VE DOĞA KURALLARI',
    rulesTitle: 'Kanyon debisi, Muğla orman yasakları ve tekne hız sınırları',
    rulesDesc:
      'DKMP Millî Parklar ve Muğla Valiliği 2026 sezonu saha kuralları.',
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

export default function CanyonsRiversHub({ locale }: CanyonsRiversHubProps) {
  const [activeZone, setActiveZone] = useState<CanyonZoneId | 'all'>('all');
  const [focusedPointId, setFocusedPointId] = useState<string | null>(null);
  const [profileFilter, setProfileFilter] = useState<CanyonProfileFilterId>('all');
  const [activeGearId, setActiveGearId] =
    useState<WaterGearProfile['id']>('canyon-wade');

  const ui = HUB_UI[locale];

  const filteredProfiles = useMemo(() => {
    if (profileFilter === 'all') return CANYON_WATER_PROFILES;
    return CANYON_WATER_PROFILES.filter((p) => p.filterGroup === profileFilter);
  }, [profileFilter]);

  const activeGear = useMemo(() => {
    return (
      WATER_GEAR_PROFILES.find((g) => g.id === activeGearId) ||
      WATER_GEAR_PROFILES[0]
    );
  }, [activeGearId]);

  const handleFocusProfileOnMap = (zoneId: CanyonZoneId, mapPointId: string) => {
    setActiveZone(zoneId);
    setFocusedPointId(mapPointId);
    const el = document.getElementById('canyons-map');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="portal-container py-10 md:py-14 space-y-16">
      {/* 1. Interactive Zone Focus & 3D Map */}
      <section id="canyons-map" className="scroll-mt-24 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-sky-700">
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
                ? 'bg-sky-600 border-sky-600 text-white shadow'
                : 'bg-white border-slate-300 text-slate-700 hover:border-sky-400'
            }`}
          >
            {ui.allZonesBtn}
          </button>
        </div>

        {/* 4 Zone Selector Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {CANYON_ZONE_PRESETS.map((zone) => {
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
                    ? 'bg-sky-50 text-slate-900 border-sky-500 shadow-sm ring-2 ring-sky-500/20'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-sky-300 hover:shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold tracking-wider ${
                      isActive ? 'bg-sky-600 text-white' : 'bg-sky-50 text-sky-700'
                    }`}
                  >
                    {zone.code}
                  </span>
                  <FaMapMarkedAlt
                    size={13}
                    className={isActive ? 'text-sky-600' : 'text-slate-400'}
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

        {/* MapLibre 3D Map */}
        <div aria-label={ui.mapTitle}>
          <CanyonsRivers3DMap
            locale={locale}
            activeZone={activeZone}
            onZoneSelect={setActiveZone}
            focusedPointId={focusedPointId}
            onPointSelect={(pt) => setFocusedPointId(pt ? pt.id : null)}
          />
        </div>
      </section>

      {/* 2. 6 Verified Water & Canyon Photo Profiles */}
      <section id="canyon-profiles" className="scroll-mt-24 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-teal-700">
              <FaTint size={12} />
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
                ['canyons-waterfalls', ui.filterCanyons],
                ['rivers-rafting', ui.filterRivers],
                ['lakes-oases', ui.filterLakes],
              ] as [CanyonProfileFilterId, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setProfileFilter(id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-colors ${
                  profileFilter === id
                    ? 'bg-sky-600 border-sky-600 text-white shadow-sm'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-sky-300'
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
                    <span className="px-2.5 py-1 rounded-full bg-slate-950/75 backdrop-blur-md text-[10px] font-extrabold tracking-wider text-sky-300 border border-white/15">
                      {profile.code}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-sky-600/95 text-[11px] font-extrabold text-white shadow">
                      {profile.waterTempBadge[locale]}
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
                  {/* Facts strip */}
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 text-[11px] font-bold">
                      {profile.feeBadge[locale]}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-teal-50 text-teal-800 text-[11px] font-bold">
                      {profile.difficultyBadge[locale]}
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
                          className="text-teal-600 mt-0.5 shrink-0"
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
                    <span>{profile.safetyWarning[locale]}</span>
                  </div>
                </div>
              </div>

              <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleFocusProfileOnMap(profile.zoneId, profile.mapPointId)
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold transition-colors"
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
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-extrabold transition-colors"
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

      {/* 3. Interactive Gear & Prep Picker */}
      <section id="water-gear" className="scroll-mt-24 space-y-6">
        <div className="space-y-2 max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-indigo-700">
            <FaThermometerHalf size={12} />
            <span>{ui.gearEyebrow}</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {ui.gearTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium">
            {ui.gearDesc}
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-3 bg-sky-50 border-b border-sky-200/80 flex flex-wrap gap-2">
            {WATER_GEAR_PROFILES.map((gear) => {
              const selected = gear.id === activeGear.id;
              return (
                <button
                  key={gear.id}
                  type="button"
                  onClick={() => setActiveGearId(gear.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-colors flex items-center gap-2 ${
                    selected
                      ? 'bg-sky-600 border-sky-600 text-white shadow-xs'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-sky-300'
                  }`}
                >
                  <span>{gear.tabLabel[locale]}</span>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] ${selected ? 'bg-black/15 text-white' : 'bg-sky-50 text-sky-800'}`}>
                    {gear.tempRange}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="p-6 space-y-5">
            <div className="space-y-1.5">
              <h3 className="text-xl font-extrabold text-slate-900">
                {activeGear.headline[locale]}
              </h3>
              <p className="text-sm text-slate-600 font-medium">
                {activeGear.summary[locale]}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-4 space-y-2.5">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 inline-flex items-center gap-1.5">
                  <FaCheckCircle size={12} />
                  <span>{ui.bringTitle}</span>
                </h4>
                <ul className="space-y-2">
                  {activeGear.bringList[locale].map((item, idx) => (
                    <li
                      key={idx}
                      className="text-xs sm:text-sm text-slate-800 flex items-start gap-2"
                    >
                      <span className="text-emerald-600 font-extrabold">•</span>
                      <span>{renderBoldMarkdown(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-rose-50/70 border border-rose-200 p-4 space-y-2.5">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-rose-800 inline-flex items-center gap-1.5">
                  <FaTimesCircle size={12} />
                  <span>{ui.avoidTitle}</span>
                </h4>
                <ul className="space-y-2">
                  {activeGear.avoidList[locale].map((item, idx) => (
                    <li
                      key={idx}
                      className="text-xs sm:text-sm text-slate-800 flex items-start gap-2"
                    >
                      <span className="text-rose-600 font-extrabold">✕</span>
                      <span>{renderBoldMarkdown(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl bg-sky-50 border border-sky-200 px-4 py-3 text-xs sm:text-sm text-sky-950 font-semibold">
              {renderBoldMarkdown(activeGear.localTip[locale])}
            </div>
          </div>
        </div>
      </section>

      {/* 4. 3 Ready-Made Water & Canyon Day Loops */}
      <section id="day-loops" className="scroll-mt-24 space-y-6">
        <div className="space-y-2 max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-amber-700">
            <FaRoute size={12} />
            <span>{ui.loopsEyebrow}</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {ui.loopsTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium">
            {ui.loopsDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {WATER_DAY_LOOPS.map((loop) => (
            <div
              key={loop.id}
              className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-[10px] font-extrabold tracking-wider">
                    {loop.code}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-extrabold">
                    {loop.tempContrast}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                  {loop.title[locale]}
                </h3>

                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500">
                  <FaClock size={11} className="text-sky-600" />
                  <span>{loop.durationBadge[locale]}</span>
                </div>

                <ul className="space-y-2 pt-1">
                  {loop.stops[locale].map((stop, idx) => (
                    <li
                      key={idx}
                      className="text-xs text-slate-700 leading-relaxed flex items-start gap-2"
                    >
                      <span className="w-4 h-4 rounded-full bg-sky-100 text-sky-800 text-[10px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{renderBoldMarkdown(stop)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-slate-100 text-xs font-semibold text-slate-600">
                {loop.logisticsNote[locale]}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. 2026 Canyon & Forest Rules */}
      <section id="canyon-rules" className="scroll-mt-24 space-y-6">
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
          {CANYON_RULES_2026.map((rule) => {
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

      <ContextualMonetizationBar locale={locale} preset="canyons" />
    </div>
  );
}
