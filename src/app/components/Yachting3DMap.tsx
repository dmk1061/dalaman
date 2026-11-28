'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import {
  FaAnchor,
  FaBroadcastTower,
  FaCompass,
  FaCrosshairs,
  FaExclamationTriangle,
  FaExternalLinkAlt,
  FaLayerGroup,
  FaPassport,
  FaPlaneDeparture,
  FaSyncAlt,
  FaTools,
} from 'react-icons/fa';
import {
  YACHTING_MAP_POINTS,
  YACHTING_OVERVIEW_VIEW,
  YACHTING_ZONE_PRESETS,
  type LocaleCode,
  type MarinaMapPoint,
  type MarinaPointKind,
  type YachtingZoneId,
} from '@/lib/yachting';

interface Yachting3DMapProps {
  locale: LocaleCode;
  activeZone: YachtingZoneId | 'all';
  onZoneSelect: (zone: YachtingZoneId | 'all') => void;
  focusedPointId?: string | null;
  onPointSelect?: (point: MarinaMapPoint | null) => void;
}

const KIND_STYLE: Record<
  MarinaPointKind,
  { color: string; ring: string; label: Record<LocaleCode, string> }
> = {
  marina: {
    color: '#0284c7',
    ring: 'rgba(2, 132, 199, 0.35)',
    label: {
      ru: 'Марина',
      en: 'Marina',
      de: 'Marina',
      tr: 'Marina',
    },
  },
  'port-of-entry': {
    color: '#7c3aed',
    ring: 'rgba(124, 58, 237, 0.35)',
    label: {
      ru: 'Таможня (Port of Entry)',
      en: 'Port of Entry (Customs)',
      de: 'Zollhafen (Port of Entry)',
      tr: 'Gümrük Kapısı (Port of Entry)',
    },
  },
  boatyard: {
    color: '#ea580c',
    ring: 'rgba(234, 88, 12, 0.35)',
    label: {
      ru: 'Верфь / Ремонт',
      en: 'Boatyard / Refit',
      de: 'Werft / Refit',
      tr: 'Tersane / Çekek',
    },
  },
  'anchorage-hub': {
    color: '#0d9488',
    ring: 'rgba(13, 148, 136, 0.35)',
    label: {
      ru: 'Яхт-пирс / Бухта',
      en: 'Yacht Pier / Shelter',
      de: 'Anleger / Schutzhafen',
      tr: 'Tekne İskelesi / Sığınak',
    },
  },
};

const UI_TEXT: Record<
  LocaleCode,
  {
    allZones: string;
    satellite: string;
    topo: string;
    resetView: string;
    tilt3d: string;
    flat2d: string;
    quickJump: string;
    openMaps: string;
    pointsVisible: string;
    hint: string;
    portEntryYes: string;
    portEntryNo: string;
    maviKartYes: string;
    navDisclaimerTitle: string;
    navDisclaimerBody: string;
    officialChartsLink: string;
  }
> = {
  ru: {
    allZones: 'Весь берег (14 портов и верфей)',
    satellite: 'Спутник',
    topo: 'Рельеф / Topo',
    resetView: 'Сбросить обзор',
    tilt3d: '3D-наклон',
    flat2d: 'План 2D',
    quickJump: 'Быстрый переход к маринам, верфям и таможенным постам:',
    openMaps: 'Открыть в Google Картах',
    pointsVisible: 'портов на карте',
    hint: 'Клик по маркеру покажет VHF-канал, тоннаж Travel-Lift и статус таможни.',
    portEntryYes: 'Port of Entry (выход в Грецию)',
    portEntryNo: 'Внутренний порт (без таможни)',
    maviKartYes: 'Станция Mavi Kart',
    navDisclaimerTitle: 'НЕ ДЛЯ НАВИГАЦИИ',
    navDisclaimerBody:
      'Карта и точки подобраны с участием ИИ исключительно для обзора на берегу. Для выхода в море используйте официальные карты SHOD и картплоттер.',
    officialChartsLink: 'Официальные лоции и карты →',
  },
  en: {
    allZones: 'All 14 Marinas, Yards & Ports',
    satellite: 'Satellite',
    topo: 'Topo Relief',
    resetView: 'Reset Overview',
    tilt3d: '3D Pitch',
    flat2d: '2D Plan',
    quickJump: 'Quick camera jump to marinas, boatyards & customs ports:',
    openMaps: 'Open in Google Maps',
    pointsVisible: 'ports visible',
    hint: 'Click any marker below to inspect VHF channel, travel-lift capacity & customs status.',
    portEntryYes: 'Official Port of Entry (Greece)',
    portEntryNo: 'Domestic Berth Only',
    maviKartYes: 'Mavi Kart Pump-Out',
    navDisclaimerTitle: 'NOT FOR NAVIGATION',
    navDisclaimerBody:
      'Map & coordinates are AI-curated for onshore reference only. Always use official SHOD charts and onboard plotters for passage navigation.',
    officialChartsLink: 'Official Pilot & Charts →',
  },
  de: {
    allZones: 'Alle 14 Marinas, Werften & Häfen',
    satellite: 'Satellit',
    topo: 'Topo-Relief',
    resetView: 'Übersicht',
    tilt3d: '3D-Neigung',
    flat2d: '2D-Plan',
    quickJump: 'Schnellsprung zu Marinas, Werften & Zollhäfen:',
    openMaps: 'In Google Maps öffnen',
    pointsVisible: 'Häfen sichtbar',
    hint: 'Marker anklicken für VHF-Kanal, Travel-Lift-Tonnen und Zollstatus.',
    portEntryYes: 'Zollhafen (Port of Entry)',
    portEntryNo: 'Inlandshafen (ohne Zoll)',
    maviKartYes: 'Mavi Kart Absaugung',
    navDisclaimerTitle: 'NICHT FÜR NAVIGATION',
    navDisclaimerBody:
      'Karte & Punkte wurden KI-gestützt nur zur Vorplanung an Land erstellt. Zur Navigation stets amtliche SHOD-Seekarten verwenden.',
    officialChartsLink: 'Amtliche Revier-Quellen →',
  },
  tr: {
    allZones: 'Tüm 14 Marina, Tersane ve Liman',
    satellite: 'Uydu',
    topo: 'Topo Kabartma',
    resetView: 'Genel Görünüm',
    tilt3d: '3D Açı',
    flat2d: '2D Plan',
    quickJump: 'Marina, çekek yeri ve gümrük kapılarına hızlı odaklan:',
    openMaps: 'Google Haritalar’da Aç',
    pointsVisible: 'liman görünür',
    hint: 'VHF kanalı, lift kapasitesi ve gümrük bilgisi için işarete tıklayın.',
    portEntryYes: 'Resmî Gümrük Kapısı',
    portEntryNo: 'Yurt İçi Liman',
    maviKartYes: 'Mavi Kart Alım İstasyonu',
    navDisclaimerTitle: 'SEYİR AMAÇLI DEĞİLDİR',
    navDisclaimerBody:
      'Harita ve noktalar yapay zekâ desteğiyle yalnızca kıyı planlaması içindir. Deniz seyri için resmî SHOD haritalarını kullanın.',
    officialChartsLink: 'Resmî Kılavuz & Haritalar →',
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

export default function Yachting3DMap({
  locale,
  activeZone,
  onZoneSelect,
  focusedPointId,
  onPointSelect,
}: Yachting3DMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);
  const prevCameraKeyRef = useRef<string>('');

  const [baseLayer, setBaseLayer] = useState<'satellite' | 'topo'>('satellite');
  const [is3D, setIs3D] = useState<boolean>(true);
  const [selectedId, setSelectedId] = useState<string | null>(focusedPointId || null);

  const ui = UI_TEXT[locale];

  useEffect(() => {
    if (focusedPointId !== undefined) {
      setSelectedId(focusedPointId);
    }
  }, [focusedPointId]);

  const visiblePoints = useMemo(() => {
    if (activeZone === 'all') return YACHTING_MAP_POINTS;
    return YACHTING_MAP_POINTS.filter((p) => p.zoneId === activeZone);
  }, [activeZone]);

  const activePoint = useMemo(() => {
    if (!selectedId) return null;
    return YACHTING_MAP_POINTS.find((p) => p.id === selectedId) || null;
  }, [selectedId]);

  // Safe 2D/3D pitched MapLibre setup (using easeTo, no external DEM mesh)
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
      center: YACHTING_OVERVIEW_VIEW.center,
      zoom: YACHTING_OVERVIEW_VIEW.zoom,
      pitch: YACHTING_OVERVIEW_VIEW.pitch,
      bearing: YACHTING_OVERVIEW_VIEW.bearing,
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

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    visiblePoints.forEach((point) => {
      if (!isValidLngLat(point.coordinates)) return;
      const st = KIND_STYLE[point.kind];
      const isSelected = point.id === selectedId;

      const el = document.createElement('button');
      el.type = 'button';
      el.setAttribute('aria-label', point.title[locale]);
      el.className = 'group relative flex items-center justify-center focus:outline-none';
      el.style.width = isSelected ? '32px' : '24px';
      el.style.height = isSelected ? '32px' : '24px';

      el.innerHTML = `
        <span style="
          position:absolute;inset:-6px;border-radius:9999px;
          background:${st.ring};
          transform:scale(${isSelected ? 1.25 : 0.88});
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
          <span style="width:6px;height:6px;border-radius:9999px;background:#ffffff;"></span>
        </span>
      `;

      el.addEventListener('click', (e) => {
        e.stopPropagation();
        setSelectedId(point.id);
        onPointSelect?.(point);
      });

      const marker = new maplibregl.Marker({ element: el })
        .setLngLat(point.coordinates)
        .addTo(map);
      markersRef.current.push(marker);
    });
  }, [visiblePoints, selectedId, locale, onPointSelect]);

  // Coordinated camera effect with easeTo
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const targetKey = `${activeZone}|${selectedId || 'none'}|${is3D ? '3d' : '2d'}`;
    if (prevCameraKeyRef.current === targetKey) return;
    prevCameraKeyRef.current = targetKey;

    if (selectedId) {
      const pt = YACHTING_MAP_POINTS.find((p) => p.id === selectedId);
      if (pt && isValidLngLat(pt.coordinates)) {
        map.easeTo({
          center: pt.coordinates,
          zoom: 13.4,
          pitch: is3D ? 54 : 0,
          bearing: 0,
          duration: 850,
        });
        return;
      }
    }

    if (activeZone !== 'all') {
      const preset = YACHTING_ZONE_PRESETS.find((z) => z.id === activeZone);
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
      center: YACHTING_OVERVIEW_VIEW.center,
      zoom: YACHTING_OVERVIEW_VIEW.zoom,
      pitch: is3D ? YACHTING_OVERVIEW_VIEW.pitch : 0,
      bearing: 0,
      duration: 850,
    });
  }, [activeZone, selectedId, is3D]);

  const handleResetOverview = () => {
    setSelectedId(null);
    onPointSelect?.(null);
    onZoneSelect('all');
    if (mapRef.current) {
      prevCameraKeyRef.current = `all|none|${is3D ? '3d' : '2d'}`;
      mapRef.current.easeTo({
        center: YACHTING_OVERVIEW_VIEW.center,
        zoom: YACHTING_OVERVIEW_VIEW.zoom,
        pitch: is3D ? YACHTING_OVERVIEW_VIEW.pitch : 0,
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
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-sky-300 mr-1">
            <FaCompass size={13} />
            <span>
              {visiblePoints.length} {ui.pointsVisible}
            </span>
          </span>
          <button
            type="button"
            onClick={() => {
              setSelectedId(null);
              onPointSelect?.(null);
              onZoneSelect('all');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              activeZone === 'all'
                ? 'bg-sky-600 text-white shadow'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {ui.allZones}
          </button>
          {YACHTING_ZONE_PRESETS.map((z) => (
            <button
              key={z.id}
              type="button"
              onClick={() => {
                setSelectedId(null);
                onPointSelect?.(null);
                onZoneSelect(z.id);
              }}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                activeZone === z.id
                  ? 'bg-sky-600 text-white shadow'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {z.code} · {z.title[locale].split('(')[0].trim()}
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
                  ? 'bg-sky-600 text-white'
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
                  ? 'bg-sky-600 text-white'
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
                ? 'bg-slate-800 border-sky-500/60 text-sky-300'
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
      <div className="relative h-[400px] sm:h-[460px] w-full bg-slate-950">
        <div ref={mapContainerRef} className="w-full h-full" />

        <div className="absolute bottom-3 left-3 z-10 bg-slate-950/85 backdrop-blur-md border border-white/15 rounded-2xl px-3 py-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 max-w-[92%]">
          {(Object.keys(KIND_STYLE) as MarinaPointKind[]).map((kind) => (
            <span
              key={kind}
              className="inline-flex items-center gap-1.5 text-[11px] font-bold text-white/90"
            >
              <span
                className="w-2.5 h-2.5 rounded-full border border-white"
                style={{ backgroundColor: KIND_STYLE[kind].color }}
              />
              <span>{KIND_STYLE[kind].label[locale]}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Non-Navigational Disclaimer Strip */}
      <div className="px-4 py-2.5 bg-amber-50 border-t border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-start sm:items-center gap-2 text-[11px] text-amber-950 font-semibold leading-snug">
          <FaExclamationTriangle size={13} className="text-amber-600 shrink-0 mt-0.5 sm:mt-0" />
          <span>
            <strong className="font-extrabold mr-1.5">{ui.navDisclaimerTitle}:</strong>
            {ui.navDisclaimerBody}
          </span>
        </div>
        <Link
          href={`/${locale}/yachting/pilot`}
          className="shrink-0 text-[11px] font-extrabold text-amber-900 hover:text-sky-700 underline underline-offset-2"
        >
          {ui.officialChartsLink}
        </Link>
      </div>

      {/* Stationary Quick-Jump Chips */}
      <div className="px-4 py-3.5 bg-slate-50 border-t border-slate-200">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600 inline-flex items-center gap-1.5">
            <FaCrosshairs size={11} className="text-sky-600" />
            <span>{ui.quickJump}</span>
          </span>
          <span className="text-[11px] text-slate-500 font-medium">{ui.hint}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {visiblePoints.map((pt) => {
            const st = KIND_STYLE[pt.kind];
            const active = pt.id === selectedId;
            const shortName = pt.title[locale].split(/[—(]/)[0].trim();
            return (
              <button
                key={pt.id}
                type="button"
                onClick={() => {
                  setSelectedId(pt.id);
                  onPointSelect?.(pt);
                }}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border transition-all ${
                  active
                    ? 'bg-sky-600 border-sky-600 text-white shadow-sm'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-sky-300 hover:text-sky-700'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: active ? '#ffffff' : st.color }}
                />
                <span>{shortName}</span>
                <span
                  className={`text-[10px] font-extrabold ${
                    active ? 'text-sky-100' : 'text-slate-400'
                  }`}
                >
                  {pt.vhfChannel.replace('VHF ', '')}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Marina Technical Spotlight Card */}
      {activePoint && (
        <div className="px-5 py-4 bg-gradient-to-r from-sky-50 via-white to-indigo-50 border-t border-sky-100">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-slate-900 text-sky-300 inline-flex items-center gap-1">
                  <FaBroadcastTower size={10} />
                  <span>{activePoint.vhfChannel}</span>
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-orange-100 text-orange-900 inline-flex items-center gap-1">
                  <FaTools size={10} />
                  <span>{activePoint.travelLift[locale]}</span>
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold inline-flex items-center gap-1 ${
                    activePoint.portOfEntry
                      ? 'bg-violet-600 text-white'
                      : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  <FaPassport size={10} />
                  <span>{activePoint.portOfEntry ? ui.portEntryYes : ui.portEntryNo}</span>
                </span>
                {activePoint.maviKartPumpOut && (
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 inline-flex items-center gap-1">
                    <FaAnchor size={9} />
                    <span>{ui.maviKartYes}</span>
                  </span>
                )}
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-100 text-sky-900 inline-flex items-center gap-1">
                  <FaPlaneDeparture size={10} />
                  <span>{activePoint.distanceDlm[locale]}</span>
                </span>
              </div>

              <h3 className="text-lg font-extrabold text-slate-900">
                {activePoint.title[locale]}
              </h3>
              <p className="text-sm text-slate-700 font-medium">
                {activePoint.subtitle[locale]}
              </p>
              <p className="text-xs text-sky-950 bg-sky-100/75 border border-sky-200 rounded-xl px-3 py-2 font-semibold">
                {activePoint.note[locale]}
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={activePoint.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-sky-700 text-white text-xs font-extrabold transition-colors shadow-sm"
              >
                <span>{ui.openMaps}</span>
                <FaExternalLinkAlt size={10} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
