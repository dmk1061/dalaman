'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import {
  FaAnchor,
  FaCompass,
  FaCrosshairs,
  FaExternalLinkAlt,
  FaLayerGroup,
  FaMapMarkerAlt,
  FaSyncAlt,
} from 'react-icons/fa';
import {
  ISLANDS_MAP_POINTS,
  ISLAND_OVERVIEW_VIEW,
  ISLAND_ZONE_PRESETS,
  type IslandMapPoint,
  type IslandPointKind,
  type IslandZoneId,
  type LocaleCode,
} from '@/lib/islands-bays';

interface IslandsBays3DMapProps {
  locale: LocaleCode;
  activeZone: IslandZoneId | 'all';
  onZoneSelect: (zone: IslandZoneId | 'all') => void;
  focusedPointId?: string | null;
  onPointSelect?: (point: IslandMapPoint | null) => void;
}

const KIND_STYLE: Record<
  IslandPointKind,
  { color: string; ring: string; label: Record<LocaleCode, string> }
> = {
  island: {
    color: '#0284c7',
    ring: 'rgba(2, 132, 199, 0.35)',
    label: {
      ru: 'Остров',
      en: 'Island',
      de: 'Insel',
      tr: 'Ada',
    },
  },
  'secluded-bay': {
    color: '#0d9488',
    ring: 'rgba(13, 148, 136, 0.35)',
    label: {
      ru: 'Тихая бухта',
      en: 'Sheltered Bay',
      de: 'Geschützte Bucht',
      tr: 'Korunaklı Koy',
    },
  },
  'sunken-ruins': {
    color: '#7c3aed',
    ring: 'rgba(124, 58, 237, 0.35)',
    label: {
      ru: 'Подводные руины',
      en: 'Sunken Ruins',
      de: 'Versunkene Ruinen',
      tr: 'Batık Kalıntı',
    },
  },
  'sandbar-lagoon': {
    color: '#d97706',
    ring: 'rgba(217, 119, 6, 0.35)',
    label: {
      ru: 'Коса / Лагуна',
      en: 'Sandbar Lagoon',
      de: 'Sandbank-Lagune',
      tr: 'Kumul / Sığlık',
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
  }
> = {
  ru: {
    allZones: 'Весь архипелаг (15 точек)',
    satellite: 'Спутник',
    topo: 'Рельеф / Topo',
    resetView: 'Сбросить обзор',
    tilt3d: '3D-наклон',
    flat2d: 'План 2D',
    quickJump: 'Быстрый подлёт к островам и бухтам:',
    openMaps: 'Открыть в Google Картах',
    pointsVisible: 'точек на карте',
    hint: 'Клик по маркеру или кнопке под картой перенесёт камеру в нужную бухту.',
  },
  en: {
    allZones: 'Full Archipelago (15 Pins)',
    satellite: 'Satellite',
    topo: 'Topo Relief',
    resetView: 'Reset Overview',
    tilt3d: '3D Pitch',
    flat2d: '2D Plan',
    quickJump: 'Quick camera jump to islands & anchorages:',
    openMaps: 'Open in Google Maps',
    pointsVisible: 'pins visible',
    hint: 'Click any marker or quick chip below the map to frame that island or cove.',
  },
  de: {
    allZones: 'Gesamte Küste (15 Punkte)',
    satellite: 'Satellit',
    topo: 'Topo-Relief',
    resetView: 'Übersicht',
    tilt3d: '3D-Neigung',
    flat2d: '2D-Plan',
    quickJump: 'Schnellsprung zu Inseln & Ankerbuchten:',
    openMaps: 'In Google Maps öffnen',
    pointsVisible: 'Orte sichtbar',
    hint: 'Marker oder Chip unter der Karte anklicken, um die Bucht im Zoom zu sehen.',
  },
  tr: {
    allZones: 'Tüm Adalar ve Koylar (15 Nokta)',
    satellite: 'Uydu',
    topo: 'Topo Kabartma',
    resetView: 'Genel Görünüm',
    tilt3d: '3D Açı',
    flat2d: '2D Plan',
    quickJump: 'Ada ve koylara hızlı kamera odağı:',
    openMaps: 'Google Haritalar’da Aç',
    pointsVisible: 'nokta görünür',
    hint: 'Koyu yakından görmek için işarete veya altındaki hızlı butonlara tıklayın.',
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

export default function IslandsBays3DMap({
  locale,
  activeZone,
  onZoneSelect,
  focusedPointId,
  onPointSelect,
}: IslandsBays3DMapProps) {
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
    if (activeZone === 'all') return ISLANDS_MAP_POINTS;
    return ISLANDS_MAP_POINTS.filter((p) => p.zoneId === activeZone);
  }, [activeZone]);

  const activePoint = useMemo(() => {
    if (!selectedId) return null;
    return ISLANDS_MAP_POINTS.find((p) => p.id === selectedId) || null;
  }, [selectedId]);

  // Safe 2D/3D pitched MapLibre setup (no terrain/raster-dem and no flyTo)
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
      center: ISLAND_OVERVIEW_VIEW.center,
      zoom: ISLAND_OVERVIEW_VIEW.zoom,
      pitch: ISLAND_OVERVIEW_VIEW.pitch,
      bearing: ISLAND_OVERVIEW_VIEW.bearing,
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
      const style = KIND_STYLE[point.kind];
      const isSelected = point.id === selectedId;

      const el = document.createElement('button');
      el.type = 'button';
      el.setAttribute('aria-label', point.focusLabel[locale]);
      el.className = 'group relative flex items-center justify-center focus:outline-none';
      el.style.width = isSelected ? '32px' : '24px';
      el.style.height = isSelected ? '32px' : '24px';

      el.innerHTML = `
        <span style="
          position:absolute;inset:-6px;border-radius:9999px;
          background:${style.ring};
          transform:scale(${isSelected ? 1.25 : 0.9});
          transition:transform 0.2s ease;
        "></span>
        <span style="
          position:relative;display:flex;align-items:center;justify-content:center;
          width:100%;height:100%;border-radius:9999px;
          background:${style.color};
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

  // Single coordinated camera transition effect via easeTo
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const targetKey = `${activeZone}|${selectedId || 'none'}|${is3D ? '3d' : '2d'}`;
    if (prevCameraKeyRef.current === targetKey) return;
    prevCameraKeyRef.current = targetKey;

    if (selectedId) {
      const pt = ISLANDS_MAP_POINTS.find((p) => p.id === selectedId);
      if (pt && isValidLngLat(pt.coordinates)) {
        map.easeTo({
          center: pt.coordinates,
          zoom: 13.0,
          pitch: is3D ? 52 : 0,
          bearing: 0,
          duration: 850,
        });
        return;
      }
    }

    if (activeZone !== 'all') {
      const preset = ISLAND_ZONE_PRESETS.find((z) => z.id === activeZone);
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
      center: ISLAND_OVERVIEW_VIEW.center,
      zoom: ISLAND_OVERVIEW_VIEW.zoom,
      pitch: is3D ? ISLAND_OVERVIEW_VIEW.pitch : 0,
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
        center: ISLAND_OVERVIEW_VIEW.center,
        zoom: ISLAND_OVERVIEW_VIEW.zoom,
        pitch: is3D ? ISLAND_OVERVIEW_VIEW.pitch : 0,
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
                ? 'bg-cyan-600 text-white shadow'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {ui.allZones}
          </button>
          {ISLAND_ZONE_PRESETS.map((zone) => (
            <button
              key={zone.id}
              type="button"
              onClick={() => {
                setSelectedId(null);
                onPointSelect?.(null);
                onZoneSelect(zone.id);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                activeZone === zone.id
                  ? 'bg-cyan-600 text-white shadow'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {zone.code} · {zone.title[locale]}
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
      <div className="relative h-[400px] sm:h-[460px] w-full bg-slate-950">
        <div ref={mapContainerRef} className="w-full h-full" />

        <div className="absolute bottom-3 left-3 z-10 bg-slate-950/85 backdrop-blur-md border border-white/15 rounded-2xl px-3 py-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 max-w-[92%]">
          {(Object.keys(KIND_STYLE) as IslandPointKind[]).map((kind) => (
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

      {/* Quick-Jump Chips directly below map */}
      <div className="px-4 py-3.5 bg-slate-50 border-t border-slate-200">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600 inline-flex items-center gap-1.5">
            <FaCrosshairs size={11} className="text-cyan-600" />
            <span>{ui.quickJump}</span>
          </span>
          <span className="text-[11px] text-slate-500 font-medium">{ui.hint}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {visiblePoints.map((pt) => {
            const st = KIND_STYLE[pt.kind];
            const active = pt.id === selectedId;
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
                    ? 'bg-cyan-600 border-cyan-600 text-white shadow-sm'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-cyan-300 hover:text-cyan-700'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: active ? '#ffffff' : st.color }}
                />
                <span>{pt.focusLabel[locale]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Conditional Active Pin Spotlight */}
      {activePoint && (
        <div className="px-5 py-4 bg-gradient-to-r from-cyan-50 via-white to-sky-50 border-t border-cyan-100">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-cyan-600 text-white inline-flex items-center gap-1">
                  <FaAnchor size={10} />
                  <span>{activePoint.accessBadge[locale]}</span>
                </span>
                <span className="text-[11px] font-bold text-slate-500 inline-flex items-center gap-1">
                  <FaMapMarkerAlt size={10} className="text-cyan-600" />
                  <span>
                    {activePoint.coordinates[1].toFixed(4)}, {activePoint.coordinates[0].toFixed(4)}
                  </span>
                </span>
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">
                {activePoint.title[locale]}
              </h3>
              <p className="text-sm text-slate-700 font-medium">
                {activePoint.subtitle[locale]}
              </p>
              <p className="text-xs text-cyan-950 bg-cyan-100/70 border border-cyan-200 rounded-xl px-3 py-2 font-semibold">
                {activePoint.note[locale]}
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={activePoint.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-cyan-700 text-white text-xs font-extrabold transition-colors shadow-sm"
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
