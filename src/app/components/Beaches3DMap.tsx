'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import {
  FaArrowRight,
  FaCompass,
  FaCrosshairs,
  FaExternalLinkAlt,
  FaLayerGroup,
  FaMapMarkerAlt,
  FaSyncAlt,
  FaTag,
  FaUmbrellaBeach,
} from 'react-icons/fa';
import {
  BEACH_OVERVIEW_VIEW,
  BEACH_ZONE_PRESETS,
  type BeachCityId,
  type BeachPricingTier,
  type BeachSurfaceType,
  type EnrichedBeachItem,
  type LocaleCode,
} from '@/lib/beaches';

interface Beaches3DMapProps {
  locale: LocaleCode;
  beaches: EnrichedBeachItem[];
  allBeachesCount: number;
  activeCity: BeachCityId | 'all';
  onCitySelect: (city: BeachCityId | 'all') => void;
  focusedBeachKey: string | null;
  onBeachSelect: (key: string | null) => void;
}

const TIER_STYLE: Record<
  BeachPricingTier,
  { color: string; ring: string; badgeBg: string; label: Record<LocaleCode, string> }
> = {
  free: {
    color: '#059669',
    ring: 'rgba(5, 150, 105, 0.35)',
    badgeBg: 'bg-emerald-600',
    label: {
      ru: 'Вход 0 €',
      en: 'Free entry',
      de: 'Freier Eintritt',
      tr: 'Ücretsiz giriş',
    },
  },
  'municipal-fee': {
    color: '#0d9488',
    ring: 'rgba(13, 148, 136, 0.35)',
    badgeBg: 'bg-teal-600',
    label: {
      ru: 'Муниц. сбор / авто',
      en: 'Municipal / car toll',
      de: 'Gebühr / Parken',
      tr: 'Belediye / otopark',
    },
  },
  'paid-park': {
    color: '#d97706',
    ring: 'rgba(217, 119, 6, 0.35)',
    badgeBg: 'bg-amber-600',
    label: {
      ru: 'Нацпарк / билет',
      en: 'Park / Ruin ticket',
      de: 'Park / Ruinen-Ticket',
      tr: 'Park / Müze bileti',
    },
  },
  'club-daypass': {
    color: '#e11d48',
    ring: 'rgba(225, 29, 72, 0.35)',
    badgeBg: 'bg-rose-600',
    label: {
      ru: 'Бич-клаб / депозит',
      en: 'Club / Day Pass',
      de: 'Club / Day Pass',
      tr: 'Beach Club / Limit',
    },
  },
  'boat-only': {
    color: '#0284c7',
    ring: 'rgba(2, 132, 199, 0.35)',
    badgeBg: 'bg-sky-600',
    label: {
      ru: 'Только по воде',
      en: 'Boat-only cove',
      de: 'Nur per Boot',
      tr: 'Tekne ile ulaşım',
    },
  },
};

const SURFACE_LABEL: Record<BeachSurfaceType, Record<LocaleCode, string>> = {
  sand: { ru: 'Песок', en: 'Sand', de: 'Sand', tr: 'Kum' },
  pebble: { ru: 'Галька', en: 'Pebble', de: 'Kies', tr: 'Çakıl' },
  'sand-pebble': { ru: 'Песок + галька', en: 'Sand & pebble', de: 'Sand & Kies', tr: 'Kum + çakıl' },
  platform: { ru: 'Платформы / скалы', en: 'Wood decks / rock', de: 'Holzdecks / Fels', tr: 'Platform / kaya' },
  lake: { ru: 'Озеро (пресн.)', en: 'Freshwater lake', de: 'Süßwassersee', tr: 'Tatlı su gölü' },
};

const UI_TEXT: Record<
  LocaleCode,
  {
    allCities: string;
    satellite: string;
    topo: string;
    resetView: string;
    tilt3d: string;
    flat2d: string;
    quickJump: string;
    openMaps: string;
    openBeachPage: string;
    pinsShown: string;
    sunbedPrefix: string;
    hint: string;
  }
> = {
  ru: {
    allCities: 'Все 8 районов',
    satellite: 'Спутник',
    topo: 'Рельеф / Topo',
    resetView: 'Сбросить обзор',
    tilt3d: '3D-наклон',
    flat2d: 'План 2D',
    quickJump: 'Быстрый подлёт к пляжам (синхронно с фильтром):',
    openMaps: 'Google Карты',
    openBeachPage: 'Страница пляжа',
    pinsShown: 'пляжей на карте',
    sunbedPrefix: 'Шезлонги / формат:',
    hint: 'Кликните маркер или чипс под картой — увидите цену входа и координаты.',
  },
  en: {
    allCities: 'All 8 Areas',
    satellite: 'Satellite',
    topo: 'Topo Relief',
    resetView: 'Reset Overview',
    tilt3d: '3D Pitch',
    flat2d: '2D Plan',
    quickJump: 'Quick camera jump (synced to active filters):',
    openMaps: 'Google Maps',
    openBeachPage: 'Beach Details',
    pinsShown: 'beaches visible',
    sunbedPrefix: 'Sunbeds / access:',
    hint: 'Click any marker or beach chip below to view entry price and open full details.',
  },
  de: {
    allCities: 'Alle 8 Orte',
    satellite: 'Satellit',
    topo: 'Topo-Relief',
    resetView: 'Übersicht',
    tilt3d: '3D-Neigung',
    flat2d: '2D-Plan',
    quickJump: 'Schnellsprung zu den gefilterten Stränden:',
    openMaps: 'Google Maps',
    openBeachPage: 'Strand-Details',
    pinsShown: 'Strände sichtbar',
    sunbedPrefix: 'Liegen / Format:',
    hint: 'Marker oder Strand-Chip unter der Karte anklicken für Preise & Lage.',
  },
  tr: {
    allCities: 'Tüm 8 Bölge',
    satellite: 'Uydu',
    topo: 'Topo Kabartma',
    resetView: 'Genel Bakış',
    tilt3d: '3D Açı',
    flat2d: '2D Plan',
    quickJump: 'Filtrelenen plajlara hızlı kamera odağı:',
    openMaps: 'Google Haritalar',
    openBeachPage: 'Plaj Sayfası',
    pinsShown: 'plaj görünür',
    sunbedPrefix: 'Şezlong / format:',
    hint: 'Giriş ücretini ve detayı görmek için haritadaki noktaya veya alttaki butona tıklayın.',
  },
};

function isValidLngLat(coords: [number, number]): boolean {
  return (
    Array.isArray(coords) &&
    coords.length === 2 &&
    Number.isFinite(coords[0]) &&
    Number.isFinite(coords[1])
  );
}

export default function Beaches3DMap({
  locale,
  beaches,
  allBeachesCount,
  activeCity,
  onCitySelect,
  focusedBeachKey,
  onBeachSelect,
}: Beaches3DMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);
  const prevCameraKeyRef = useRef<string>('');

  const [baseLayer, setBaseLayer] = useState<'satellite' | 'topo'>('satellite');
  const [is3D, setIs3D] = useState<boolean>(true);

  const ui = UI_TEXT[locale];

  const activeBeach = useMemo(() => {
    if (!focusedBeachKey) return null;
    return beaches.find((b) => b.key === focusedBeachKey) || null;
  }, [beaches, focusedBeachKey]);

  // Initialize pitched 2D/3D MapLibre canvas cleanly
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: {
        version: 8,
        sources: {
          esri: {
            type: 'raster',
            tiles: [
              'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
            ],
            tileSize: 256,
            attribution: 'Esri World Imagery',
          },
          topo: {
            type: 'raster',
            tiles: ['https://a.tile.opentopomap.org/{z}/{x}/{y}.png'],
            tileSize: 256,
            attribution: 'OpenTopoMap',
          },
        },
        layers: [
          {
            id: 'esri-satellite',
            type: 'raster',
            source: 'esri',
            layout: { visibility: 'visible' },
          },
          {
            id: 'osm-topo',
            type: 'raster',
            source: 'topo',
            layout: { visibility: 'none' },
          },
        ],
      },
      center: BEACH_OVERVIEW_VIEW.center,
      zoom: BEACH_OVERVIEW_VIEW.zoom,
      pitch: BEACH_OVERVIEW_VIEW.pitch,
      bearing: BEACH_OVERVIEW_VIEW.bearing,
      minZoom: 6,
      maxZoom: 17,
      maxPitch: 60,
      attributionControl: false,
    });

    map.addControl(new maplibregl.NavigationControl({ showCompass: true }), 'top-right');
    mapRef.current = map;

    return () => {
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Switch satellite / topo layers
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const applyVisibility = () => {
      if (map.getLayer('esri-satellite') && map.getLayer('osm-topo')) {
        map.setLayoutProperty(
          'esri-satellite',
          'visibility',
          baseLayer === 'satellite' ? 'visible' : 'none'
        );
        map.setLayoutProperty(
          'osm-topo',
          'visibility',
          baseLayer === 'topo' ? 'visible' : 'none'
        );
      }
    };

    if (map.isStyleLoaded()) {
      applyVisibility();
    } else {
      map.once('styledata', applyVisibility);
    }
  }, [baseLayer]);

  // Sync HTML markers with visible filtered beaches
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    beaches.forEach((beach) => {
      if (!isValidLngLat(beach.coordinates)) return;
      const st = TIER_STYLE[beach.pricingTier];
      const isSelected = beach.key === focusedBeachKey;

      const el = document.createElement('button');
      el.type = 'button';
      el.setAttribute('aria-label', beach.title);
      el.className = 'group relative flex items-center justify-center focus:outline-none';
      el.style.width = isSelected ? '32px' : '22px';
      el.style.height = isSelected ? '32px' : '22px';

      el.innerHTML = `
        <span style="
          position:absolute;inset:-6px;border-radius:9999px;
          background:${st.ring};
          transform:scale(${isSelected ? 1.25 : 0.85});
          transition:transform 0.2s ease;
        "></span>
        <span style="
          position:relative;display:flex;align-items:center;justify-content:center;
          width:100%;height:100%;border-radius:9999px;
          background:${st.color};
          border:${isSelected ? '3px solid #ffffff' : '2px solid #ffffff'};
          box-shadow:0 4px 12px rgba(15,23,42,0.45);
          cursor:pointer;
        ">
          <span style="width:5px;height:5px;border-radius:9999px;background:#ffffff;"></span>
        </span>
      `;

      el.addEventListener('click', (e) => {
        e.stopPropagation();
        onBeachSelect(beach.key);
      });

      const marker = new maplibregl.Marker({ element: el })
        .setLngLat(beach.coordinates)
        .addTo(map);
      markersRef.current.push(marker);
    });
  }, [beaches, focusedBeachKey, onBeachSelect]);

  // Coordinated camera effect with safe easeTo
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const targetKey = `${activeCity}|${focusedBeachKey || 'none'}|${is3D ? '3d' : '2d'}`;
    if (prevCameraKeyRef.current === targetKey) return;
    prevCameraKeyRef.current = targetKey;

    if (focusedBeachKey) {
      const target = beaches.find((b) => b.key === focusedBeachKey);
      if (target && isValidLngLat(target.coordinates)) {
        map.easeTo({
          center: target.coordinates,
          zoom: 13.0,
          pitch: is3D ? 52 : 0,
          bearing: 0,
          duration: 850,
        });
        return;
      }
    }

    if (activeCity !== 'all') {
      const preset = BEACH_ZONE_PRESETS.find((z) => z.id === activeCity);
      if (preset && isValidLngLat(preset.coordinates)) {
        map.easeTo({
          center: preset.coordinates,
          zoom: preset.zoom,
          pitch: is3D ? preset.pitch : 0,
          bearing: is3D ? preset.bearing : 0,
          duration: 850,
        });
        return;
      }
    }

    map.easeTo({
      center: BEACH_OVERVIEW_VIEW.center,
      zoom: BEACH_OVERVIEW_VIEW.zoom,
      pitch: is3D ? BEACH_OVERVIEW_VIEW.pitch : 0,
      bearing: 0,
      duration: 850,
    });
  }, [activeCity, focusedBeachKey, is3D, beaches]);

  const handleResetOverview = () => {
    onBeachSelect(null);
    onCitySelect('all');
    if (mapRef.current) {
      prevCameraKeyRef.current = `all|none|${is3D ? '3d' : '2d'}`;
      mapRef.current.easeTo({
        center: BEACH_OVERVIEW_VIEW.center,
        zoom: BEACH_OVERVIEW_VIEW.zoom,
        pitch: is3D ? BEACH_OVERVIEW_VIEW.pitch : 0,
        bearing: 0,
        duration: 800,
      });
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Toolbar */}
      <div className="px-4 py-3.5 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-cyan-300 mr-1">
            <FaCompass size={13} />
            <span>
              {beaches.length} / {allBeachesCount} {ui.pinsShown}
            </span>
          </span>
          <button
            type="button"
            onClick={() => {
              onBeachSelect(null);
              onCitySelect('all');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              activeCity === 'all'
                ? 'bg-cyan-600 text-white shadow'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {ui.allCities}
          </button>
          {BEACH_ZONE_PRESETS.map((zone) => (
            <button
              key={zone.id}
              type="button"
              onClick={() => {
                onBeachSelect(null);
                onCitySelect(zone.id);
              }}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                activeCity === zone.id
                  ? 'bg-cyan-600 text-white shadow'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {zone.code}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl bg-slate-800 p-0.5 border border-slate-700">
            <button
              type="button"
              onClick={() => setBaseLayer('satellite')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold inline-flex items-center gap-1.5 transition-colors ${
                baseLayer === 'satellite'
                  ? 'bg-cyan-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <FaLayerGroup size={10} />
              <span>{ui.satellite}</span>
            </button>
            <button
              type="button"
              onClick={() => setBaseLayer('topo')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                baseLayer === 'topo'
                  ? 'bg-cyan-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {ui.topo}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIs3D((prev) => !prev)}
            className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition-colors ${
              is3D
                ? 'bg-slate-800 border-cyan-500/60 text-cyan-300'
                : 'bg-slate-800 border-slate-700 text-slate-300'
            }`}
          >
            {is3D ? ui.tilt3d : ui.flat2d}
          </button>

          <button
            type="button"
            onClick={handleResetOverview}
            className="px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 inline-flex items-center gap-1.5 transition-colors"
          >
            <FaSyncAlt size={10} />
            <span>{ui.resetView}</span>
          </button>
        </div>
      </div>

      {/* Interactive Map Canvas */}
      <div className="relative h-[410px] sm:h-[470px] w-full bg-slate-950">
        <div ref={mapContainerRef} className="w-full h-full" />

        <div className="absolute bottom-3 left-3 z-10 bg-slate-950/85 backdrop-blur-md border border-white/15 rounded-2xl px-3 py-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 max-w-[94%]">
          {(Object.keys(TIER_STYLE) as BeachPricingTier[]).map((tier) => (
            <span
              key={tier}
              className="inline-flex items-center gap-1.5 text-[11px] font-bold text-white/90"
            >
              <span
                className="w-2.5 h-2.5 rounded-full border border-white"
                style={{ backgroundColor: TIER_STYLE[tier].color }}
              />
              <span>{TIER_STYLE[tier].label[locale]}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Stationary Quick-Jump Chips Bar */}
      <div className="px-4 py-3.5 bg-slate-50 border-t border-slate-200">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600 inline-flex items-center gap-1.5">
            <FaCrosshairs size={11} className="text-cyan-600" />
            <span>{ui.quickJump}</span>
          </span>
          <span className="text-[11px] text-slate-500 font-medium">{ui.hint}</span>
        </div>
        <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1">
          {beaches.map((b) => {
            const st = TIER_STYLE[b.pricingTier];
            const active = b.key === focusedBeachKey;
            const shortTitle = b.title.split(/[—–(]/)[0].trim();
            return (
              <button
                key={b.key}
                type="button"
                onClick={() => onBeachSelect(b.key)}
                className={`px-2.5 py-1 rounded-xl text-[11px] font-bold inline-flex items-center gap-1.5 border transition-all ${
                  active
                    ? 'bg-cyan-600 border-cyan-600 text-white shadow-sm'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-cyan-300 hover:text-cyan-700'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: active ? '#ffffff' : st.color }}
                />
                <span>{shortTitle}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Beach Spotlight Card */}
      {activeBeach && (
        <div className="px-5 py-4 bg-gradient-to-r from-cyan-50 via-white to-sky-50 border-t border-cyan-100">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold text-white inline-flex items-center gap-1 ${TIER_STYLE[activeBeach.pricingTier].badgeBg}`}
                >
                  <FaTag size={9} />
                  <span>{activeBeach.entryPriceBadge[locale]}</span>
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-200 text-slate-800 inline-flex items-center gap-1">
                  <FaUmbrellaBeach size={10} />
                  <span>{SURFACE_LABEL[activeBeach.surface][locale]}</span>
                </span>
                <span className="text-[11px] font-bold text-slate-500 inline-flex items-center gap-1">
                  <FaMapMarkerAlt size={10} className="text-cyan-600" />
                  <span>{activeBeach.locationName}</span>
                </span>
              </div>

              <h3 className="text-lg font-extrabold text-slate-900">{activeBeach.title}</h3>
              <p className="text-sm text-slate-700 font-medium">
                {activeBeach.quickNote[locale]}
              </p>
              <p className="text-xs text-cyan-950 bg-cyan-100/75 border border-cyan-200 rounded-xl px-3 py-1.5 font-semibold inline-block">
                <span className="font-extrabold mr-1">{ui.sunbedPrefix}</span>
                {activeBeach.sunbedPriceBadge[locale]}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href={activeBeach.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-slate-400 text-slate-800 text-xs font-extrabold transition-colors"
              >
                <span>{ui.openMaps}</span>
                <FaExternalLinkAlt size={10} />
              </a>
              <Link
                href={`/${locale}${activeBeach.href}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-cyan-700 text-white text-xs font-extrabold transition-colors shadow-sm"
              >
                <span>{ui.openBeachPage}</span>
                <FaArrowRight size={10} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
