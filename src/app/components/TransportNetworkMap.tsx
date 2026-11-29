"use client";

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  FaBus,
  FaCompass,
  FaLayerGroup,
  FaMapMarkedAlt,
  FaPlane,
  FaShip,
} from 'react-icons/fa';
import LeafletFallbackMap, {
  type LeafletCameraTarget,
  type LeafletMarkerItem,
  type LeafletPolylineItem,
} from './LeafletFallbackMap';
import {
  TRANSIT_MAP_NODES,
  TRANSIT_POLYLINES,
  type LocaleCode,
  type TransitNodeCategory,
} from '@/lib/transport-hub';

interface TransportNetworkMapProps {
  locale: LocaleCode;
  categoryFilter: 'all' | TransitNodeCategory;
  onCategoryChange: (cat: 'all' | TransitNodeCategory) => void;
  selectedNodeId: string;
  onSelectNode: (nodeId: string) => void;
}

const REGION_OVERVIEW = {
  center: [28.68, 36.68] as [number, number],
  zoom: 8.1,
};

const NODE_COLORS: Record<TransitNodeCategory, string> = {
  otogar: '#0284c7',
  ferry: '#0d9488',
  airport: '#0f172a',
};

const MAP_COPY: Record<
  LocaleCode,
  {
    badge: string;
    allNodes: string;
    otogars: string;
    ferries: string;
    airport: string;
    satellite: string;
    topo: string;
    resetView: string;
    openGoogleMaps: string;
    legendOtogar: string;
    legendFerry: string;
    legendAirport: string;
    legendRoad: string;
    legendSea: string;
    hint: string;
    fallbackTitle: string;
    fallbackDesc: string;
  }
> = {
  ru: {
    badge: 'Карта транспорта: 10 автовокзалов (Otogar), 4 порта и DLM',
    allNodes: 'Все (15)',
    otogars: 'Автовокзалы (10)',
    ferries: 'Порты (4)',
    airport: 'Аэропорт DLM',
    satellite: 'Спутник',
    topo: 'Карта',
    resetView: 'Весь регион',
    openGoogleMaps: 'Google Maps',
    legendOtogar: 'Автовокзалы (Otogar)',
    legendFerry: 'Паромные порты',
    legendAirport: 'Аэропорт DLM',
    legendRoad: 'Трасса D400',
    legendSea: 'Паромы (Греция / Бодрум)',
    hint: 'Нажмите на маркер автовокзала или порта для ориентиров и ссылки Google Maps',
    fallbackTitle: 'Карта недоступна в этом браузере',
    fallbackDesc: 'Используйте список автовокзалов и портов справа со ссылками на Google Maps.',
  },
  en: {
    badge: 'Transit Map: 10 Bus Terminals (Otogar), 4 Ferry Ports & DLM',
    allNodes: 'All (15)',
    otogars: 'Bus Hubs (10)',
    ferries: 'Ports (4)',
    airport: 'DLM Airport',
    satellite: 'Satellite',
    topo: 'Map',
    resetView: 'Full Coast',
    openGoogleMaps: 'Google Maps',
    legendOtogar: 'Bus Terminals (Otogar)',
    legendFerry: 'Ferry Ports',
    legendAirport: 'DLM Airport',
    legendRoad: 'D400 Highway',
    legendSea: 'Ferry Lines',
    hint: 'Click any Otogar or port pin for departures, payment notes & Google Maps link',
    fallbackTitle: 'Map unavailable',
    fallbackDesc: 'Use the terminal & port list on the right with direct Google Maps links.',
  },
  de: {
    badge: 'Verkehrskarte: 10 Busbahnhöfe (Otogar), 4 Häfen & DLM',
    allNodes: 'Alle (15)',
    otogars: 'Busbahnhöfe (10)',
    ferries: 'Häfen (4)',
    airport: 'Flughafen DLM',
    satellite: 'Satellit',
    topo: 'Karte',
    resetView: 'Ganze Küste',
    openGoogleMaps: 'Google Maps',
    legendOtogar: 'Busbahnhöfe (Otogar)',
    legendFerry: 'Fährhäfen',
    legendAirport: 'Flughafen DLM',
    legendRoad: 'Küstenstraße D400',
    legendSea: 'Fährrouten',
    hint: 'Marker anklicken für Linien, Zahlungshinweise & Google-Maps-Navigation',
    fallbackTitle: 'Karte nicht verfügbar',
    fallbackDesc: 'Nutzen Sie die Liste rechts mit direkten Google-Maps-Links.',
  },
  tr: {
    badge: 'Ulaşım Haritası: 10 Otogar, 4 Feribot Limanı ve DLM',
    allNodes: 'Tümü (15)',
    otogars: 'Otogarlar (10)',
    ferries: 'Limanlar (4)',
    airport: 'DLM Havalimanı',
    satellite: 'Uydu',
    topo: 'Harita',
    resetView: 'Tüm Kıyı',
    openGoogleMaps: 'Google Haritalar',
    legendOtogar: 'Otogarlar',
    legendFerry: 'Feribot Limanları',
    legendAirport: 'DLM Havalimanı',
    legendRoad: 'D400 Karayolu',
    legendSea: 'Feribot Hatları',
    hint: 'Kalkış hatları, ödeme bilgisi ve yol tarifi için herhangi bir pini seçin',
    fallbackTitle: 'Harita bu tarayıcıda görüntülenemiyor',
    fallbackDesc: 'Sağdaki otogar ve liman listesi ile Google Haritalar bağlantılarını kullanın.',
  },
};

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export default function TransportNetworkMap({
  locale,
  categoryFilter,
  onCategoryChange,
  selectedNodeId,
  onSelectNode,
}: TransportNetworkMapProps) {
  const t = MAP_COPY[locale] || MAP_COPY.en;
  const [baseLayer, setBaseLayer] = useState<'satellite' | 'topo'>('satellite');
  const [cameraTarget, setCameraTarget] = useState<LeafletCameraTarget | null>(null);
  const [popupNonce, setPopupNonce] = useState(0);

  const nonceRef = useRef(0);
  const prevNodeRef = useRef(selectedNodeId);

  const markers = useMemo<LeafletMarkerItem[]>(() => {
    return TRANSIT_MAP_NODES.map((node) => {
      const visible = categoryFilter === 'all' || node.category === categoryFilter;
      const mapsUrl = `https://maps.google.com/?q=${node.coordinates[1]},${node.coordinates[0]}`;
      const color = NODE_COLORS[node.category];

      const popupHtml = `
        <div style="font-family:system-ui,-apple-system,sans-serif;max-width:265px;padding:2px;">
          <div style="font-size:10px;font-weight:800;text-transform:uppercase;color:${color};margin-bottom:4px;">
            #${node.number} · ${escapeHtml(node.subtitle[locale] || node.subtitle.en)}
          </div>
          <div style="font-size:13px;font-weight:800;color:#0f172a;line-height:1.25;margin-bottom:4px;">
            ${escapeHtml(node.name[locale] || node.name.en)}
          </div>
          <div style="font-size:11px;color:#475569;line-height:1.35;margin-bottom:5px;">
            ${escapeHtml(node.landmark[locale] || node.landmark.en)}
          </div>
          <div style="font-size:11px;font-weight:700;color:#0369a1;background:#f0f9ff;padding:5px 7px;border-radius:7px;margin-bottom:6px;">
            ${escapeHtml(node.keyLines[locale] || node.keyLines.en)}
          </div>
          <a href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener noreferrer" style="font-size:11px;font-weight:700;color:#0f172a;text-decoration:underline;">
            ${escapeHtml(t.openGoogleMaps)} ↗
          </a>
        </div>
      `;

      return {
        id: node.id,
        coordinates: node.coordinates,
        label: node.category === 'airport' ? 'DLM' : String(node.number),
        title: node.name[locale] || node.name.en,
        color,
        borderColor: node.category === 'airport' ? '#38bdf8' : '#ffffff',
        minWidth: node.category === 'airport' ? 40 : 28,
        height: 28,
        paddingX: node.category === 'airport' ? 7 : 0,
        fontSize: 11,
        visible,
        active: node.id === selectedNodeId,
        activeRingColor: 'rgba(56, 189, 248, 0.9)',
        popupHtml,
      };
    });
  }, [categoryFilter, locale, selectedNodeId, t.openGoogleMaps]);

  const polylines = useMemo<LeafletPolylineItem[]>(() => {
    return TRANSIT_POLYLINES.map((line) => ({
      id: line.id,
      coordinates: line.coordinates,
      color: line.color,
      weight: line.dashed ? 2.5 : 3.5,
      dashArray: line.dashed ? '6 6' : undefined,
      casingColor: '#ffffff',
      casingWeight: line.dashed ? 4 : 6,
      casingOpacity: 0.4,
    }));
  }, []);

  useEffect(() => {
    if (!selectedNodeId || prevNodeRef.current === selectedNodeId) return;
    prevNodeRef.current = selectedNodeId;
    const node = TRANSIT_MAP_NODES.find((n) => n.id === selectedNodeId);
    if (!node) return;
    nonceRef.current += 1;
    setCameraTarget({
      nonce: nonceRef.current,
      mode: 'flyTo',
      center: node.coordinates,
      zoom: 12.2,
    });
    setPopupNonce((n) => n + 1);
  }, [selectedNodeId]);

  return (
    <div className="bg-slate-900 text-white rounded-2xl border border-slate-800 shadow-lg overflow-hidden">
      {/* Toolbar */}
      <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2.5">
        <span className="inline-flex items-center gap-2 text-xs font-bold text-cyan-300">
          <FaCompass /> {t.badge}
        </span>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onCategoryChange('all')}
            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-colors ${
              categoryFilter === 'all'
                ? 'bg-cyan-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {t.allNodes}
          </button>
          <button
            type="button"
            onClick={() => onCategoryChange('otogar')}
            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 transition-colors ${
              categoryFilter === 'otogar'
                ? 'bg-sky-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <FaBus size={10} /> {t.otogars}
          </button>
          <button
            type="button"
            onClick={() => onCategoryChange('ferry')}
            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 transition-colors ${
              categoryFilter === 'ferry'
                ? 'bg-teal-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <FaShip size={10} /> {t.ferries}
          </button>
          <button
            type="button"
            onClick={() => onCategoryChange('airport')}
            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 transition-colors ${
              categoryFilter === 'airport'
                ? 'bg-slate-700 text-white ring-1 ring-cyan-400'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <FaPlane size={10} /> {t.airport}
          </button>

          <span className="hidden sm:inline-block w-px h-4 bg-slate-700 mx-0.5" />

          <button
            type="button"
            onClick={() => setBaseLayer('satellite')}
            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 transition-colors ${
              baseLayer === 'satellite'
                ? 'bg-sky-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <FaLayerGroup size={10} /> {t.satellite}
          </button>
          <button
            type="button"
            onClick={() => setBaseLayer('topo')}
            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1 transition-colors ${
              baseLayer === 'topo'
                ? 'bg-sky-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <FaMapMarkedAlt size={10} /> {t.topo}
          </button>
          <button
            type="button"
            onClick={() => {
              onCategoryChange('all');
              nonceRef.current += 1;
              setCameraTarget({
                nonce: nonceRef.current,
                mode: 'flyTo',
                center: REGION_OVERVIEW.center,
                zoom: REGION_OVERVIEW.zoom,
              });
            }}
            className="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
          >
            {t.resetView}
          </button>
        </div>
      </div>

      {/* Map */}
      <LeafletFallbackMap
        baseLayer={baseLayer}
        initialCenter={REGION_OVERVIEW.center}
        initialZoom={REGION_OVERVIEW.zoom}
        minZoom={7}
        maxZoom={17}
        cameraTarget={cameraTarget}
        markers={markers}
        polylines={polylines}
        activePopupId={selectedNodeId}
        popupNonce={popupNonce}
        onSelectMarker={onSelectNode}
        heightClassName="h-[400px] sm:h-[460px]"
        emergencyMapsUrl="https://maps.google.com/?q=36.68,28.68"
        emergencyMapsLabel={t.openGoogleMaps}
        emergencyTitle={t.fallbackTitle}
        emergencyDesc={t.fallbackDesc}
      />

      {/* Legend */}
      <div className="px-4 py-2.5 bg-slate-900 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-300">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-600 ring-1 ring-white/50" />
            {t.legendOtogar}
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-teal-600 ring-1 ring-white/50" />
            {t.legendFerry}
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-950 ring-1 ring-sky-400" />
            {t.legendAirport}
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <span className="w-4 h-0.5 bg-sky-500" />
            {t.legendRoad}
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <span className="w-4 h-0.5 border-t-2 border-dashed border-teal-400" />
            {t.legendSea}
          </span>
        </div>
        <span className="text-slate-400 font-medium">{t.hint}</span>
      </div>
    </div>
  );
}
