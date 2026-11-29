"use client";

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  FaBus,
  FaCompass,
  FaLayerGroup,
  FaMapMarkedAlt,
  FaPlane,
  FaRoute,
} from 'react-icons/fa';
import LeafletFallbackMap, {
  type LeafletCameraTarget,
  type LeafletMarkerItem,
  type LeafletPolylineItem,
} from './LeafletFallbackMap';
import {
  CORRIDOR_POLYLINES,
  DLM_CAMPUS_CENTER,
  DLM_CAMPUS_PINS,
  DLM_CORRIDOR_RESORTS,
  GOCEK_TUNNEL_MARKER,
  type CampusPinCategory,
  type LocaleCode,
  type MapMode,
} from '@/lib/airport-dlm';

interface AirportDlmMapProps {
  locale: LocaleCode;
  mode: MapMode;
  onModeChange: (mode: MapMode) => void;
  selectedCampusPinId: string | null;
  onSelectCampusPin: (pinId: string) => void;
  selectedResortId: string;
  onSelectResort: (resortId: string) => void;
}

const CORRIDORS_OVERVIEW = {
  center: [28.76, 36.73] as [number, number],
  zoom: 8.1,
};

const CAMPUS_OVERVIEW = {
  center: DLM_CAMPUS_CENTER,
  zoom: 14.3,
};

const CAMPUS_PIN_COLORS: Record<CampusPinCategory, string> = {
  terminal: '#0284c7',
  bus: '#059669',
  taxi: '#d97706',
  car: '#7c3aed',
  road: '#0f172a',
};

const MAP_COPY: Record<
  LocaleCode,
  {
    badgeCampus: string;
    badgeCorridors: string;
    modeCampus: string;
    modeCorridors: string;
    satellite: string;
    topo: string;
    resetView: string;
    openGoogleMaps: string;
    tunnelWarning: string;
    hintCampus: string;
    hintCorridors: string;
    fallbackTitle: string;
    fallbackDesc: string;
    legendTerminals: string;
    legendBuses: string;
    legendTaxi: string;
    legendCar: string;
    legendWest: string;
    legendEast: string;
    legendTunnel: string;
    directBusTag: string;
    transferBusTag: string;
  }
> = {
  ru: {
    badgeCampus: 'Территория DLM · T1, T2, автобусы и прокат',
    badgeCorridors: 'Ворота побережья · DLM → 10 курортов и тоннель Гёджек',
    modeCampus: 'Схема терминалов DLM',
    modeCorridors: 'Лучи к 10 курортам',
    satellite: 'Спутник',
    topo: 'Карта',
    resetView: 'Сбросить вид',
    openGoogleMaps: 'Google Maps',
    tunnelWarning: 'Тоннель Гёджек: 75 ₺, без наличных',
    hintCampus: 'Клик по метке открывает детали терминала, шаттла или выезда на D400',
    hintCorridors: 'Клик по курорту обновляет калькулятор выезда из аэропорта выше',
    fallbackTitle: 'Карта недоступна в этом браузере',
    fallbackDesc: 'Используйте список точек справа и прямые ссылки Google Maps.',
    legendTerminals: 'Терминалы T1/T2',
    legendBuses: 'Шаттлы Muttaş/Havaş',
    legendTaxi: 'Такси',
    legendCar: 'Авто и парковка',
    legendWest: 'Запад (Мармарис/Датча)',
    legendEast: 'Восток (Фетхие/Каш)',
    legendTunnel: 'Тоннель Гёджек (75 ₺)',
    directBusTag: 'Прямой Muttaş/Havaş',
    transferBusTag: 'Пересадка через Otogar',
  },
  en: {
    badgeCampus: 'DLM Campus · T1, T2, Shuttles & Car Hire',
    badgeCorridors: 'Coastal Gateway · DLM to 10 Resorts & Göcek Tunnel',
    modeCampus: 'DLM Campus View',
    modeCorridors: '10 Resort Corridors',
    satellite: 'Satellite',
    topo: 'Map',
    resetView: 'Reset View',
    openGoogleMaps: 'Google Maps',
    tunnelWarning: 'Göcek Tunnel: 75 ₺, no cash',
    hintCampus: 'Click any pin for terminal walkway, shuttle bay & D400 approach notes',
    hintCorridors: 'Click a resort pin to sync the airport transfer estimator above',
    fallbackTitle: 'Interactive map unavailable',
    fallbackDesc: 'Use the directory cards on the right and Google Maps links.',
    legendTerminals: 'T1 / T2 Terminals',
    legendBuses: 'Muttaş / Havaş Bays',
    legendTaxi: 'Taxi Rank',
    legendCar: 'Rentals & Parking',
    legendWest: 'West (Marmaris / Datça)',
    legendEast: 'East (Fethiye / Kaş)',
    legendTunnel: 'Göcek Tunnel (75 ₺)',
    directBusTag: 'Direct Muttaş/Havaş',
    transferBusTag: 'Via Otogar transfer',
  },
  de: {
    badgeCampus: 'DLM Campus · T1, T2, Busse & Mietwagen',
    badgeCorridors: 'Küstentor · DLM zu 10 Orten & Göcek-Tunnel',
    modeCampus: 'DLM Terminal-Plan',
    modeCorridors: '10 Küsten-Korridore',
    satellite: 'Satellit',
    topo: 'Karte',
    resetView: 'Ansicht zurücksetzen',
    openGoogleMaps: 'Google Maps',
    tunnelWarning: 'Göcek-Tunnel: 75 ₺, kein Bargeld',
    hintCampus: 'Pin anklicken für Fußweg T1↔T2, Shuttle-Haltestelle & D400',
    hintCorridors: 'Klick auf einen Urlaubsort synchronisiert den Transferrechner',
    fallbackTitle: 'Karte nicht verfügbar',
    fallbackDesc: 'Nutzen Sie die Liste rechts und die Google-Maps-Links.',
    legendTerminals: 'Terminals T1 / T2',
    legendBuses: 'Muttaş / Havaş Bus',
    legendTaxi: 'Taxistand',
    legendCar: 'Mietwagen & Parkplatz',
    legendWest: 'Westen (Marmaris / Datça)',
    legendEast: 'Osten (Fethiye / Kaş)',
    legendTunnel: 'Göcek-Tunnel (75 ₺)',
    directBusTag: 'Direktbus Muttaş',
    transferBusTag: 'Umstieg am Otogar',
  },
  tr: {
    badgeCampus: 'DLM Yerleşkesi · T1, T2, Otobüs ve Araç',
    badgeCorridors: 'Kıyı Kapısı · DLM’den 10 Belde ve Göcek Tüneli',
    modeCampus: 'DLM Terminal Planı',
    modeCorridors: '10 Belde Güzergahı',
    satellite: 'Uydu',
    topo: 'Harita',
    resetView: 'Görünümü Sıfırla',
    openGoogleMaps: 'Google Haritalar',
    tunnelWarning: 'Göcek Tüneli: 75 ₺, nakit yok',
    hintCampus: 'Terminal yürüyüş yolu, Muttaş durağı ve D400 çıkış detayları için pine tıklayın',
    hintCorridors: 'Bir beldeye tıkladığınızda yukarıdaki ulaşım seçici güncellenir',
    fallbackTitle: 'Harita bu tarayıcıda görüntülenemiyor',
    fallbackDesc: 'Sağdaki liste ve Google Haritalar bağlantılarını kullanın.',
    legendTerminals: 'T1 / T2 Terminaller',
    legendBuses: 'Muttaş / Havaş',
    legendTaxi: 'Taksi Durağı',
    legendCar: 'Kiralama & Otopark',
    legendWest: 'Batı (Marmaris / Datça)',
    legendEast: 'Doğu (Fethiye / Kaş)',
    legendTunnel: 'Göcek Tüneli (75 ₺)',
    directBusTag: 'Direkt Muttaş/Havaş',
    transferBusTag: 'Otogar aktarmalı',
  },
};

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export default function AirportDlmMap({
  locale,
  mode,
  onModeChange,
  selectedCampusPinId,
  onSelectCampusPin,
  selectedResortId,
  onSelectResort,
}: AirportDlmMapProps) {
  const t = MAP_COPY[locale] || MAP_COPY.en;
  const [baseLayer, setBaseLayer] = useState<'satellite' | 'topo'>('satellite');
  const [cameraTarget, setCameraTarget] = useState<LeafletCameraTarget | null>(null);
  const [popupNonce, setPopupNonce] = useState(0);

  const nonceRef = useRef(0);
  const prevModeRef = useRef(mode);
  const prevCampusPinRef = useRef(selectedCampusPinId);
  const prevResortRef = useRef(selectedResortId);

  const markers = useMemo<LeafletMarkerItem[]>(() => {
    if (mode === 'campus') {
      return DLM_CAMPUS_PINS.map((pin) => {
        const mapsUrl = `https://maps.google.com/?q=${pin.coordinates[1]},${pin.coordinates[0]}`;
        const popupHtml = `
          <div style="font-family:system-ui,-apple-system,sans-serif;max-width:260px;padding:2px;">
            <div style="font-size:10px;font-weight:800;text-transform:uppercase;color:${CAMPUS_PIN_COLORS[pin.category]};margin-bottom:4px;">
              #${pin.number} · ${escapeHtml(pin.shortLabel[locale] || pin.shortLabel.en)}
            </div>
            <div style="font-size:13px;font-weight:800;color:#0f172a;line-height:1.25;margin-bottom:5px;">
              ${escapeHtml(pin.title[locale] || pin.title.en)}
            </div>
            <div style="font-size:11px;color:#334155;line-height:1.4;margin-bottom:6px;">
              ${escapeHtml(pin.description[locale] || pin.description.en)}
            </div>
            <div style="font-size:11px;color:#0369a1;background:#f0f9ff;padding:6px 8px;border-radius:8px;margin-bottom:6px;">
              ${escapeHtml(pin.walkingTip[locale] || pin.walkingTip.en)}
            </div>
            <a href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener noreferrer" style="font-size:11px;font-weight:700;color:#0f172a;text-decoration:underline;">
              ${escapeHtml(t.openGoogleMaps)} ↗
            </a>
          </div>
        `;
        return {
          id: pin.id,
          coordinates: pin.coordinates,
          label: String(pin.number),
          title: pin.shortLabel[locale] || pin.shortLabel.en,
          color: CAMPUS_PIN_COLORS[pin.category],
          minWidth: 28,
          height: 28,
          fontSize: 11,
          visible: true,
          active: pin.id === selectedCampusPinId,
          activeRingColor: 'rgba(56, 189, 248, 0.9)',
          popupHtml,
        };
      });
    }

    const dlmHubMarker: LeafletMarkerItem = {
      id: 'dlm-hub-origin',
      coordinates: DLM_CAMPUS_CENTER,
      label: 'DLM',
      title: 'Dalaman Airport (DLM)',
      color: '#0f172a',
      borderColor: '#38bdf8',
      minWidth: 42,
      height: 30,
      paddingX: 8,
      fontSize: 11,
      visible: true,
      popupHtml: `
        <div style="font-family:system-ui,-apple-system,sans-serif;max-width:240px;">
          <div style="font-size:13px;font-weight:800;color:#0f172a;margin-bottom:4px;">✈️ Dalaman Airport (DLM)</div>
          <div style="font-size:11px;color:#475569;">36.7195° N, 28.7905° E · T1 & T2</div>
        </div>
      `,
    };

    const tunnelMarker: LeafletMarkerItem = {
      id: GOCEK_TUNNEL_MARKER.id,
      coordinates: GOCEK_TUNNEL_MARKER.coordinates,
      label: '75₺',
      title: GOCEK_TUNNEL_MARKER.title[locale] || GOCEK_TUNNEL_MARKER.title.en,
      color: '#ea580c',
      borderColor: '#fef08a',
      minWidth: 38,
      height: 28,
      paddingX: 6,
      fontSize: 10,
      visible: true,
      popupHtml: `
        <div style="font-family:system-ui,-apple-system,sans-serif;max-width:265px;">
          <div style="font-size:11px;font-weight:800;color:#ea580c;margin-bottom:4px;">⚠️ ${escapeHtml(t.tunnelWarning)}</div>
          <div style="font-size:12px;font-weight:800;color:#0f172a;margin-bottom:4px;">${escapeHtml(GOCEK_TUNNEL_MARKER.title[locale] || GOCEK_TUNNEL_MARKER.title.en)}</div>
          <div style="font-size:11px;color:#334155;line-height:1.4;">${escapeHtml(GOCEK_TUNNEL_MARKER.description[locale] || GOCEK_TUNNEL_MARKER.description.en)}</div>
        </div>
      `,
    };

    const resortMarkers: LeafletMarkerItem[] = DLM_CORRIDOR_RESORTS.map((r) => {
      const mapsUrl = `https://maps.google.com/?q=${r.coordinates[1]},${r.coordinates[0]}`;
      const color =
        r.corridorSide === 'east' ? '#d97706' : r.corridorSide === 'west' ? '#0284c7' : '#059669';
      const busTag = r.shuttleDirect ? t.directBusTag : t.transferBusTag;
      const popupHtml = `
        <div style="font-family:system-ui,-apple-system,sans-serif;max-width:260px;">
          <div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:5px;">
            <span style="padding:2px 7px;border-radius:9999px;background:${color};color:#fff;font-size:10px;font-weight:800;">
              ${r.distanceKm} km · ~${r.driveMin} min
            </span>
            <span style="padding:2px 7px;border-radius:9999px;background:#f1f5f9;color:#0f172a;font-size:10px;font-weight:700;">
              ${escapeHtml(busTag)}
            </span>
          </div>
          <div style="font-size:13px;font-weight:800;color:#0f172a;margin-bottom:4px;">
            ${escapeHtml(r.name[locale] || r.name.en)}
          </div>
          <div style="font-size:11px;font-weight:700;color:#0369a1;margin-bottom:4px;">
            Bus: ${escapeHtml(r.shuttleFareTry)} · Taxi: ${escapeHtml(r.taxiFixedTry)} (€${r.taxiFixedEur}) · VIP: ${escapeHtml(r.vipMinivanEurRange)}
          </div>
          <div style="font-size:11px;color:#475569;line-height:1.35;margin-bottom:6px;">
            ${escapeHtml(r.publicTransitFromDlm[locale] || r.publicTransitFromDlm.en)}
          </div>
          <a href="${escapeHtml(mapsUrl)}" target="_blank" rel="noopener noreferrer" style="font-size:11px;font-weight:700;color:#0f172a;text-decoration:underline;">
            ${escapeHtml(t.openGoogleMaps)} ↗
          </a>
        </div>
      `;
      return {
        id: r.id,
        coordinates: r.coordinates,
        label: String(r.number),
        title: r.name[locale] || r.name.en,
        color,
        minWidth: 28,
        height: 28,
        fontSize: 11,
        visible: true,
        active: r.id === selectedResortId,
        activeRingColor: 'rgba(56, 189, 248, 0.9)',
        popupHtml,
      };
    });

    return [dlmHubMarker, tunnelMarker, ...resortMarkers];
  }, [mode, locale, selectedCampusPinId, selectedResortId, t]);

  const polylines = useMemo<LeafletPolylineItem[]>(() => {
    if (mode !== 'corridors') return [];
    return CORRIDOR_POLYLINES.map((line) => ({
      id: line.id,
      coordinates: line.coordinates,
      color: line.color,
      weight: 3.5,
      dashArray: '8 6',
      casingColor: '#ffffff',
      casingWeight: 6,
      casingOpacity: 0.45,
    }));
  }, [mode]);

  useEffect(() => {
    if (prevModeRef.current === mode) return;
    prevModeRef.current = mode;
    nonceRef.current += 1;
    const target = mode === 'campus' ? CAMPUS_OVERVIEW : CORRIDORS_OVERVIEW;
    setCameraTarget({
      nonce: nonceRef.current,
      mode: 'flyTo',
      center: target.center,
      zoom: target.zoom,
    });
  }, [mode]);

  useEffect(() => {
    if (mode !== 'campus' || !selectedCampusPinId) return;
    if (prevCampusPinRef.current === selectedCampusPinId) return;
    prevCampusPinRef.current = selectedCampusPinId;
    const pin = DLM_CAMPUS_PINS.find((p) => p.id === selectedCampusPinId);
    if (!pin) return;
    nonceRef.current += 1;
    setCameraTarget({
      nonce: nonceRef.current,
      mode: 'flyTo',
      center: pin.coordinates,
      zoom: 15.2,
    });
    setPopupNonce((n) => n + 1);
  }, [mode, selectedCampusPinId]);

  useEffect(() => {
    if (mode !== 'corridors' || !selectedResortId) return;
    if (prevResortRef.current === selectedResortId) return;
    prevResortRef.current = selectedResortId;
    const resort = DLM_CORRIDOR_RESORTS.find((r) => r.id === selectedResortId);
    if (!resort) return;
    nonceRef.current += 1;
    setCameraTarget({
      nonce: nonceRef.current,
      mode: 'flyTo',
      center: resort.coordinates,
      zoom: 9.8,
    });
    setPopupNonce((n) => n + 1);
  }, [mode, selectedResortId]);

  const handleSelectMarker = (id: string) => {
    if (mode === 'campus') {
      onSelectCampusPin(id);
    } else if (DLM_CORRIDOR_RESORTS.some((r) => r.id === id)) {
      onSelectResort(id);
    }
  };

  return (
    <div className="bg-slate-900 text-white rounded-2xl border border-slate-800 shadow-lg overflow-hidden">
      {/* Toolbar */}
      <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2.5">
        <span className="inline-flex items-center gap-2 text-xs font-bold text-cyan-300">
          <FaCompass /> {mode === 'campus' ? t.badgeCampus : t.badgeCorridors}
        </span>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onModeChange('campus')}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1.5 transition-colors ${
              mode === 'campus'
                ? 'bg-cyan-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <FaPlane size={10} /> {t.modeCampus}
          </button>
          <button
            type="button"
            onClick={() => onModeChange('corridors')}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1.5 transition-colors ${
              mode === 'corridors'
                ? 'bg-cyan-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <FaRoute size={10} /> {t.modeCorridors}
          </button>

          <span className="hidden sm:inline-block w-px h-4 bg-slate-700 mx-0.5" />

          <button
            type="button"
            onClick={() => setBaseLayer('satellite')}
            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1.5 transition-colors ${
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
            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1.5 transition-colors ${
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
              nonceRef.current += 1;
              const target = mode === 'campus' ? CAMPUS_OVERVIEW : CORRIDORS_OVERVIEW;
              setCameraTarget({
                nonce: nonceRef.current,
                mode: 'flyTo',
                center: target.center,
                zoom: target.zoom,
              });
            }}
            className="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
          >
            {t.resetView}
          </button>
        </div>
      </div>

      {/* Map Container */}
      <LeafletFallbackMap
        baseLayer={baseLayer}
        initialCenter={mode === 'campus' ? CAMPUS_OVERVIEW.center : CORRIDORS_OVERVIEW.center}
        initialZoom={mode === 'campus' ? CAMPUS_OVERVIEW.zoom : CORRIDORS_OVERVIEW.zoom}
        minZoom={6}
        maxZoom={17}
        cameraTarget={cameraTarget}
        markers={markers}
        polylines={polylines}
        activePopupId={mode === 'campus' ? selectedCampusPinId : selectedResortId}
        popupNonce={popupNonce}
        onSelectMarker={handleSelectMarker}
        heightClassName="h-[380px] sm:h-[440px]"
        emergencyMapsUrl="https://maps.google.com/?q=36.7181,28.7902"
        emergencyMapsLabel={t.openGoogleMaps}
        emergencyTitle={t.fallbackTitle}
        emergencyDesc={t.fallbackDesc}
      />

      {/* Legend Footer */}
      <div className="px-4 py-2.5 bg-slate-900 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-300">
        {mode === 'campus' ? (
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-600 ring-1 ring-white/50" />
              {t.legendTerminals}
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 ring-1 ring-white/50" />
              <FaBus size={10} className="text-emerald-400" /> {t.legendBuses}
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-600 ring-1 ring-white/50" />
              {t.legendTaxi}
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <span className="w-2.5 h-2.5 rounded-full bg-violet-600 ring-1 ring-white/50" />
              {t.legendCar}
            </span>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-600 ring-1 ring-white/50" />
              {t.legendWest}
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-600 ring-1 ring-white/50" />
              {t.legendEast}
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-orange-300">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-600 ring-1 ring-yellow-200" />
              {t.legendTunnel}
            </span>
          </div>
        )}
        <span className="text-slate-400 font-medium">
          {mode === 'campus' ? t.hintCampus : t.hintCorridors}
        </span>
      </div>
    </div>
  );
}
