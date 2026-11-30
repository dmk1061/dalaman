'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaCamera,
  FaCar,
  FaChevronDown,
  FaClock,
  FaCompass,
  FaExternalLinkAlt,
  FaMapMarkedAlt,
  FaMapMarkerAlt,
  FaRoute,
  FaShieldAlt,
  FaSun,
  FaUserTie,
} from 'react-icons/fa';
import {
  DRONE_AND_PHOTO_RULES,
  PHOTO_GUIDE_FAQS,
  PHOTO_ITINERARIES,
  PHOTO_SPOTS,
  resolvePhotoGuideLocale,
  type BestLightWindow,
  type DronePolicy,
  type LocaleCode,
  type PhotoCategory,
  type PhotoRegionId,
} from '@/lib/photo-guide-hub';

interface PhotoGuideClientProps {
  locale: string;
}

const UI_COPY: Record<
  LocaleCode,
  {
    spotsEyebrow: string;
    spotsTitle: string;
    spotsLead: string;
    regionAll: string;
    regions: Record<PhotoRegionId, string>;
    catAll: string;
    categories: Record<PhotoCategory, string>;
    lightAll: string;
    lights: Record<BestLightWindow, string>;
    foundLabel: string;
    cameraTipLabel: string;
    accessLabel: string;
    droneBadges: Record<DronePolicy, string>;
    openMapsBtn: string;
    emptySpots: string;
    routesEyebrow: string;
    routesTitle: string;
    routesLead: string;
    stopsLabel: string;
    lightPlanLabel: string;
    planCarBtn: string;
    planGuideBtn: string;
    planTrekBtn: string;
    rulesEyebrow: string;
    rulesTitle: string;
    rulesLead: string;
    faqEyebrow: string;
    faqTitle: string;
  }
> = {
  ru: {
    spotsEyebrow: 'Каталог 12 панорам и фото-локаций от Датчи до Каша',
    spotsTitle: 'Выберите регион, жанр и свет для съёмки',
    spotsLead:
      'В каждой карточке — реальное фото побережья, точные GPS-координаты, оптимальные часы солнца, фокусное расстояние и правила полётов дрона SHGM.',
    regionAll: 'Весь регион',
    regions: {
      fethiye: 'Фетхие и Олюдениз',
      kas: 'Каш и Патара',
      dalyan: 'Дальян и Изтузу',
      datca: 'Полуостров Датча',
      marmaris: 'Акьяка и Мармарис',
      gocek: 'Гёчек и Гемилер',
    },
    catAll: 'Любой жанр',
    categories: {
      panorama: 'Панорамы сверху',
      beach: 'Бирюзовые бухты',
      ancient: 'Антика и руины',
      sunset: 'Закатные споты',
    },
    lightAll: 'Любой свет',
    lights: {
      sunrise: 'Рассвет / утро',
      midday: 'Полдень (бирюза)',
      golden_hour: 'Золотой час',
    },
    foundLabel: 'Найдено точек:',
    cameraTipLabel: 'Ракурс и свет:',
    accessLabel: 'Как добраться:',
    droneBadges: {
      allowed_caution: 'Дрон: осторожно',
      restricted_park: 'Дрон: спецразрешение',
      no_fly_crowds: 'Дрон ЗАПРЕЩЁН',
    },
    openMapsBtn: 'Открыть GPS в Google Maps',
    emptySpots: 'По этой комбинации фильтров спотов не найдено — сбросьте жанр или время света.',
    routesEyebrow: 'Готовые фото-выезды на 1 день',
    routesTitle: '3 маршрута, синхронизированных под движение солнца',
    routesLead:
      'Чтобы не стоять против солнца на каньонах и успевать к мягкому закату на античные руины.',
    stopsLabel: 'Тайминг точек:',
    lightPlanLabel: 'Почему такой порядок:',
    planCarBtn: 'Аренда авто для маршрута',
    planGuideBtn: 'Частный гид / фото-экскурсия',
    planTrekBtn: 'Смотреть пешие тропы',
    rulesEyebrow: 'Закон SHGM и правила заповедников 2026',
    rulesTitle: '4 правила съёмки, штативов и дронов в Турции',
    rulesLead: 'Чтобы без штрафов снимать на трассе D400, в античных музеях и бухтах.',
    faqEyebrow: 'Частые вопросы',
    faqTitle: 'Вопросы о съёмках, смотровых и дронах на побережье',
  },
  en: {
    spotsEyebrow: '12 Signature Viewpoints From Datça to Kaş',
    spotsTitle: 'Filter Spots by Coast Hub, Subject & Sunlight',
    spotsLead:
      'Each viewpoint includes verified coastal photography, GPS pins, ideal sun windows, framing advice, and current Turkish SHGM drone compliance.',
    regionAll: 'All Areas',
    regions: {
      fethiye: 'Fethiye & Ölüdeniz',
      kas: 'Kaş & Patara',
      dalyan: 'Dalyan & İztuzu',
      datca: 'Datça Peninsula',
      marmaris: 'Akyaka & Marmaris',
      gocek: 'Göcek & Gemiler',
    },
    catAll: 'All Genres',
    categories: {
      panorama: 'High Panoramas',
      beach: 'Turquoise Coves',
      ancient: 'Ancient Ruins',
      sunset: 'Sunset Spots',
    },
    lightAll: 'Any Light',
    lights: {
      sunrise: 'Sunrise / Early AM',
      midday: 'Midday Water Color',
      golden_hour: 'Golden Hour',
    },
    foundLabel: 'Spots shown:',
    cameraTipLabel: 'Camera & Light Tip:',
    accessLabel: 'Getting there:',
    droneBadges: {
      allowed_caution: 'Drone: Caution',
      restricted_park: 'Drone: Permit Needed',
      no_fly_crowds: 'Drone BANNED',
    },
    openMapsBtn: 'Open GPS in Google Maps',
    emptySpots: 'No spots match all selected filters — reset category or sunlight window.',
    routesEyebrow: '1-Day Coastal Photo Runs',
    routesTitle: '3 Sun-Synced Day Itineraries Across the Coast',
    routesLead:
      'Sequenced so turquoise bays get overhead noon light and cliff ruins catch warm golden hour.',
    stopsLabel: 'Stop timing:',
    lightPlanLabel: 'Light rationale:',
    planCarBtn: 'Rent a Car for the Drive',
    planGuideBtn: 'Hire a Private Guide',
    planTrekBtn: 'Explore Hiking Trails',
    rulesEyebrow: 'SHGM & Park Regulations 2026',
    rulesTitle: '4 Rules for Drones, Tripods & Protected Beaches in Turkey',
    rulesLead: 'Stay compliant around DLM airspace, archaeological ruins, and turtle reserves.',
    faqEyebrow: 'FAQ',
    faqTitle: 'Photography, Viewpoint Parking & Drone FAQ',
  },
  de: {
    spotsEyebrow: '12 Top-Aussichtspunkte von Datça bis Kaş',
    spotsTitle: 'Fotospots nach Region, Motiv & bestem Licht filtern',
    spotsLead:
      'Jeder Spot enthält echte Fotos der Küste, GPS-Koordinaten, optimale Sonnenfenster, Objektiv-Tipps und aktuelle SHGM-Drohnenregeln.',
    regionAll: 'Alle Regionen',
    regions: {
      fethiye: 'Fethiye & Ölüdeniz',
      kas: 'Kaş & Patara',
      dalyan: 'Dalyan & İztuzu',
      datca: 'Halbinsel Datça',
      marmaris: 'Akyaka & Marmaris',
      gocek: 'Göcek & Gemiler',
    },
    catAll: 'Alle Motive',
    categories: {
      panorama: 'Höhen-Panoramen',
      beach: 'Türkis-Buchten',
      ancient: 'Antike Ruinen',
      sunset: 'Sunset-Spots',
    },
    lightAll: 'Jedes Licht',
    lights: {
      sunrise: 'Sonnenaufgang',
      midday: 'Mittagslicht (Wasser)',
      golden_hour: 'Goldene Stunde',
    },
    foundLabel: 'Angezeigte Spots:',
    cameraTipLabel: 'Kamera- & Licht-Tipp:',
    accessLabel: 'Anfahrt:',
    droneBadges: {
      allowed_caution: 'Drohne: Vorsicht',
      restricted_park: 'Drohne: Genehmigung',
      no_fly_crowds: 'Drohne VERBOTEN',
    },
    openMapsBtn: 'GPS in Google Maps öffnen',
    emptySpots: 'Keine Spots für diese Kombination — bitte Filter lockern.',
    routesEyebrow: 'Tages-Fotorouten',
    routesTitle: '3 nach dem Sonnenstand getaktete Tagestouren',
    routesLead:
      'Perfekt abgestimmt auf strahlendes Mittags-Türkis und warmes Abendlicht an Ruinen.',
    stopsLabel: 'Zeitplan:',
    lightPlanLabel: 'Licht-Logik:',
    planCarBtn: 'Mietwagen buchen',
    planGuideBtn: 'Privatguide anfragen',
    planTrekBtn: 'Wanderatlas ansehen',
    rulesEyebrow: 'SHGM & Naturschutz 2026',
    rulesTitle: '4 Regeln für Drohnen, Stative & Schutzstrände in der Türkei',
    rulesLead: 'Sicher unterwegs rund um DLM-Luftraum, Museen und Schildkrötenstrände.',
    faqEyebrow: 'FAQ',
    faqTitle: 'Häufige Fragen zu Fotospots, Parken & Drohnen',
  },
  tr: {
    spotsEyebrow: 'Datça’dan Kaş’a 12 En İyi Manzara Noktası',
    spotsTitle: 'Bölge, Konsept ve En İyi Işık Saatine Göre Filtreleyin',
    spotsLead:
      'Her kartta gerçek bölge fotoğrafı, GPS koordinatı, doğru ışık saati, kadraj önerisi ve güncel SHGM İHA kuralları yer alır.',
    regionAll: 'Tüm Bölgeler',
    regions: {
      fethiye: 'Fethiye ve Ölüdeniz',
      kas: 'Kaş ve Patara',
      dalyan: 'Dalyan ve İztuzu',
      datca: 'Datça Yarımadası',
      marmaris: 'Akyaka ve Marmaris',
      gocek: 'Göcek ve Gemiler',
    },
    catAll: 'Tüm Türler',
    categories: {
      panorama: 'Yüksek Panoramalar',
      beach: 'Turkuaz Koylar',
      ancient: 'Antik Kalıntılar',
      sunset: 'Günbatımı',
    },
    lightAll: 'Tüm Saatler',
    lights: {
      sunrise: 'Gün Doğumu / Sabah',
      midday: 'Öğle (Turkuaz Renk)',
      golden_hour: 'Altın Saat',
    },
    foundLabel: 'Gösterilen nokta:',
    cameraTipLabel: 'Kadraj ve Işık Notu:',
    accessLabel: 'Ulaşım:',
    droneBadges: {
      allowed_caution: 'Drone: Dikkatli',
      restricted_park: 'Drone: İzne Tabi',
      no_fly_crowds: 'Drone YASAK',
    },
    openMapsBtn: 'Google Maps’te GPS Aç',
    emptySpots: 'Bu filtrelere uyan nokta bulunamadı — kategori veya saat filtresini temizleyin.',
    routesEyebrow: '1 Günlük Fotoğraf Rotaları',
    routesTitle: 'Güneş Açısına Göre Planlanmış 3 Günübirlik Rota',
    routesLead: 'Koyların turkuaz rengini ve antik kalıntıların altın saatini kaçırmadan gezin.',
    stopsLabel: 'Durak zamanlaması:',
    lightPlanLabel: 'Işık mantığı:',
    planCarBtn: 'Rota İçin Araç Kirala',
    planGuideBtn: 'Özel Rehber / Tur Seçenekleri',
    planTrekBtn: 'Yürüyüş Rotalarını Gör',
    rulesEyebrow: 'SHGM ve Milli Park Kuralları 2026',
    rulesTitle: 'Türkiye’de Drone, Tripod ve Koruma Plajları İçin 4 Kural',
    rulesLead: 'DLM hava sahası, ören yerleri ve Caretta sahillerinde sorunsuz çekim rehberi.',
    faqEyebrow: 'SSS',
    faqTitle: 'Fotoğraf Noktaları, Park ve Drone Hakkında Sık Sorulan Sorular',
  },
};

export default function PhotoGuideClient({ locale }: PhotoGuideClientProps) {
  const activeLocale = resolvePhotoGuideLocale(locale);
  const t = UI_COPY[activeLocale];

  const [regionFilter, setRegionFilter] = useState<'all' | PhotoRegionId>('all');
  const [catFilter, setCatFilter] = useState<'all' | PhotoCategory>('all');
  const [lightFilter, setLightFilter] = useState<'all' | BestLightWindow>('all');
  const [openFaqId, setOpenFaqId] = useState<string | null>(PHOTO_GUIDE_FAQS[0]?.id ?? null);

  const visibleSpots = useMemo(() => {
    return PHOTO_SPOTS.filter((spot) => {
      if (regionFilter !== 'all' && spot.region !== regionFilter) return false;
      if (catFilter !== 'all' && spot.category !== catFilter) return false;
      if (lightFilter !== 'all' && spot.bestLight !== lightFilter) return false;
      return true;
    });
  }, [regionFilter, catFilter, lightFilter]);

  return (
    <div className="space-y-12 md:space-y-14">
      {/* SECTION 1: INTERACTIVE FILTERS & 12 PHOTO SPOTS (LIGHT PALETTE) */}
      <section id="spots-catalog" className="scroll-mt-24 space-y-6">
        <div className="space-y-2 max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-cyan-700">
            <FaCamera />
            {t.spotsEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.spotsTitle}
          </h2>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed">{t.spotsLead}</p>
        </div>

        {/* Filters Panel */}
        <div className="rounded-3xl bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 border border-sky-200/80 p-5 space-y-4 shadow-xs">
          {/* Regions */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setRegionFilter('all')}
              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-colors ${
                regionFilter === 'all'
                  ? 'bg-cyan-600 text-white border-cyan-600 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-cyan-300'
              }`}
            >
              {t.regionAll}
            </button>
            {(Object.keys(t.regions) as PhotoRegionId[]).map((reg) => {
              const active = regionFilter === reg;
              return (
                <button
                  key={reg}
                  type="button"
                  onClick={() => setRegionFilter(reg)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-colors ${
                    active
                      ? 'bg-cyan-600 text-white border-cyan-600 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-cyan-300'
                  }`}
                >
                  {t.regions[reg]}
                </button>
              );
            })}
          </div>

          {/* Categories + Light Windows */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-sky-200/70">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setCatFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                  catFilter === 'all'
                    ? 'bg-sky-100 text-cyan-900 border-cyan-300'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {t.catAll}
              </button>
              {(Object.keys(t.categories) as PhotoCategory[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCatFilter(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                    catFilter === cat
                      ? 'bg-sky-100 text-cyan-900 border-cyan-300'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {t.categories[cat]}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setLightFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                  lightFilter === 'all'
                    ? 'bg-amber-100 text-amber-900 border-amber-300'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {t.lightAll}
              </button>
              {(Object.keys(t.lights) as BestLightWindow[]).map((lw) => (
                <button
                  key={lw}
                  type="button"
                  onClick={() => setLightFilter(lw)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                    lightFilter === lw
                      ? 'bg-amber-100 text-amber-900 border-amber-300'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {t.lights[lw]}
                </button>
              ))}
            </div>

            <span className="text-xs font-bold text-slate-600">
              {t.foundLabel}{' '}
              <strong className="text-cyan-700 font-extrabold">{visibleSpots.length}</strong>
            </span>
          </div>
        </div>

        {/* Spots Grid */}
        {visibleSpots.length === 0 ? (
          <div className="rounded-3xl bg-white border border-slate-200 p-10 text-center text-sm font-bold text-slate-600">
            {t.emptySpots}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {visibleSpots.map((spot) => {
              const gmapsHref = `https://www.google.com/maps/search/?api=1&query=${spot.lat},${spot.lng}`;
              const droneBadgeClasses =
                spot.dronePolicy === 'no_fly_crowds'
                  ? 'bg-rose-50 text-rose-800 border-rose-200'
                  : spot.dronePolicy === 'restricted_park'
                    ? 'bg-amber-50 text-amber-800 border-amber-200'
                    : 'bg-emerald-50 text-emerald-800 border-emerald-200';

              return (
                <article
                  key={spot.id}
                  className="group rounded-3xl bg-white border border-slate-200 hover:border-cyan-300 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] bg-sky-50 overflow-hidden">
                      <Image
                        src={spot.image}
                        alt={spot.title[activeLocale]}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      />
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                        <span className="px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-cyan-800 text-[10px] font-extrabold uppercase tracking-wider border border-cyan-200 shadow-xs">
                          {spot.locationLabel[activeLocale]}
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-3">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-amber-800 text-[10px] font-extrabold border border-amber-200 shadow-xs">
                          <FaSun size={10} className="text-amber-500" />
                          <span>{t.lights[spot.bestLight]}</span>
                        </span>
                      </div>
                    </div>

                    <div className="p-5 md:p-6 space-y-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${droneBadgeClasses}`}
                        >
                          {t.droneBadges[spot.dronePolicy]}
                        </span>
                        <span className="text-[11px] font-mono font-bold text-slate-400">
                          {spot.lat.toFixed(4)}, {spot.lng.toFixed(4)}
                        </span>
                      </div>

                      <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
                        {spot.title[activeLocale]}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {spot.description[activeLocale]}
                      </p>

                      <div className="rounded-xl bg-sky-50/80 border border-sky-100 p-3 text-xs text-slate-700 leading-relaxed">
                        <strong className="text-cyan-900">{t.cameraTipLabel} </strong>
                        {spot.cameraTip[activeLocale]}
                      </div>

                      <div className="text-xs text-slate-600 leading-relaxed">
                        <strong className="text-slate-900">{t.accessLabel} </strong>
                        {spot.accessNote[activeLocale]}
                      </div>

                      <p className="text-[11px] text-slate-500 leading-relaxed border-t border-slate-100 pt-2.5">
                        {spot.droneNote[activeLocale]}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 md:px-6 pb-5 md:pb-6">
                    <a
                      href={gmapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-extrabold transition-colors"
                    >
                      <FaMapMarkerAlt size={12} />
                      <span>{t.openMapsBtn}</span>
                      <FaExternalLinkAlt size={10} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* SECTION 2: 3 SUN-SYNCED 1-DAY PHOTO ITINERARIES (LIGHT PALETTE) */}
      <section
        id="photo-routes"
        className="scroll-mt-24 rounded-3xl bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 border border-sky-200/80 p-6 md:p-8 space-y-6 shadow-xs"
      >
        <div className="space-y-1.5 max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-cyan-700">
            <FaRoute />
            {t.routesEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.routesTitle}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">{t.routesLead}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {PHOTO_ITINERARIES.map((route) => (
            <div
              key={route.id}
              className="rounded-2xl bg-white border border-slate-200 p-5 md:p-6 flex flex-col justify-between gap-4 shadow-xs"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-cyan-50 text-cyan-800 border border-cyan-200">
                    {route.badge[activeLocale]}
                  </span>
                  <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
                    <FaClock size={10} className="text-amber-500" />
                    <span>{route.duration[activeLocale]}</span>
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                  {route.title[activeLocale]}
                </h3>

                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-700 leading-relaxed">
                  <strong className="text-slate-900 block mb-0.5">{t.stopsLabel}</strong>
                  {route.stops[activeLocale]}
                </div>

                <p className="text-xs text-emerald-900 bg-emerald-50/80 border border-emerald-200 rounded-xl p-3 leading-relaxed">
                  <strong className="block mb-0.5">{t.lightPlanLabel}</strong>
                  {route.lightTiming[activeLocale]}
                </p>
              </div>

              <p className="text-[11px] text-slate-500 leading-relaxed border-t border-slate-100 pt-3">
                {route.transportHint[activeLocale]}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2.5 pt-2">
          <Link
            href={`/${activeLocale}/services/car-rental`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-extrabold transition-colors"
          >
            <FaCar size={12} />
            <span>{t.planCarBtn}</span>
          </Link>
          <Link
            href={`/${activeLocale}/services/excursions-tours`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-sky-50 border border-slate-200 text-slate-800 text-xs font-extrabold transition-colors"
          >
            <FaUserTie size={12} className="text-amber-600" />
            <span>{t.planGuideBtn}</span>
          </Link>
          <Link
            href={`/${activeLocale}/routes/trekking`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-sky-50 border border-slate-200 text-slate-800 text-xs font-extrabold transition-colors"
          >
            <FaCompass size={12} className="text-emerald-600" />
            <span>{t.planTrekBtn}</span>
          </Link>
        </div>
      </section>

      {/* SECTION 3: SHGM DRONE & NATIONAL PARK RULES */}
      <section id="drone-rules" className="scroll-mt-24 space-y-5">
        <div className="space-y-1.5 max-w-3xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-700">
            <FaShieldAlt />
            <span>{t.rulesEyebrow}</span>
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.rulesTitle}
          </h2>
          <p className="text-sm text-slate-600">{t.rulesLead}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DRONE_AND_PHOTO_RULES.map((rule) => (
            <div
              key={rule.id}
              className="rounded-2xl bg-white border border-slate-200 p-5 md:p-6 shadow-xs space-y-2.5"
            >
              <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                {rule.badge[activeLocale]}
              </span>
              <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                {rule.title[activeLocale]}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {rule.description[activeLocale]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: FAQ ACCORDION */}
      <section id="photo-faq" className="scroll-mt-24 space-y-5">
        <div className="space-y-1.5 max-w-3xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-cyan-700">
            <FaMapMarkedAlt />
            <span>{t.faqEyebrow}</span>
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.faqTitle}
          </h2>
        </div>

        <div className="space-y-3">
          {PHOTO_GUIDE_FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                >
                  <span className="text-sm md:text-base font-extrabold text-slate-900">
                    {faq.question[activeLocale]}
                  </span>
                  <FaChevronDown
                    size={13}
                    className={`text-cyan-600 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 pt-3 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                    {faq.answer[activeLocale]}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
