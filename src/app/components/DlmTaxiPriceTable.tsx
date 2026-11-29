"use client";

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  FaCarSide,
  FaExternalLinkAlt,
  FaInfoCircle,
  FaRedo,
  FaSearch,
  FaTaxi,
} from 'react-icons/fa';
import type {
  DlmTaxiPriceRow,
  DlmTaxiPricesApiResponse,
  TaxiPriceZone,
} from '@/app/api/dlm-taxi-prices/route';
import type { LocaleCode } from '@/lib/airport-dlm';
import { AFFILIATE_LINK_REL, getGetTransferUrl, getKiwitaxiUrl } from '@/lib/affiliates';

interface TaxiTableCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  liveBadge: string;
  snapshotBadge: string;
  sourceBtn: string;
  refreshBtn: string;
  searchPlaceholder: string;
  zoneAll: string;
  zoneNear: string;
  zoneEast: string;
  zoneWest: string;
  zoneFar: string;
  colDest: string;
  colKm: string;
  colTry: string;
  colEur: string;
  colGbp: string;
  colUsd: string;
  noMatches: string;
  notePerCar: string;
  compareVipBtn: string;
  compareKiwitaxi: string;
  compareGetTransfer: string;
}

const TAXI_COPY: Record<LocaleCode, TaxiTableCopy> = {
  ru: {
    eyebrow: 'ОФИЦИАЛЬНЫЙ СТЕНД КОПЕРАТИВА DLM · ПРАЙС-ЛИСТ',
    title: 'Актуальный прайс-лист такси аэропорта Даламан (2026)',
    subtitle:
      'Официальные фиксированные тарифы кооператива Dalaman Havalimanı Taksiciler Kooperatifi за всю машину в 4 валютах (₺, €, £, $). Данные синхронизируются с официальным прайсом кооператива.',
    liveBadge: 'Синхронизировано с dalamanairporttaxi.com',
    snapshotBadge: 'Проверенный снимок прайса кооператива',
    sourceBtn: 'Первоисточник (такси DLM)',
    refreshBtn: 'Обновить',
    searchPlaceholder: 'Поиск курорта или отеля (Фетхие, Олюдениз, Каш, Дальян...)',
    zoneAll: 'Все направления',
    zoneNear: 'Рядом с DLM (до 35 км)',
    zoneEast: 'Восток: Фетхие · Олюдениз · Каш',
    zoneWest: 'Запад: Акьяка · Мармарис · Датча',
    zoneFar: 'Дальние: Бодрум · Анталья · Памуккале',
    colDest: 'Курорт / Маршрут от DLM',
    colKm: 'Км',
    colTry: 'Лиры (₺)',
    colEur: 'Евро (€)',
    colGbp: 'Фунты (£)',
    colUsd: 'Доллары ($)',
    noMatches: 'По этому запросу направлений не найдено. Сбросьте фильтр.',
    notePerCar:
      'Все цены указаны ЗА МАШИНУ (до 4 чел.), а не с пассажира; ночной наценки на стенде нет. На дальние маршруты (Фетхие, Мармарис, Каш, Датча) предзаказанный трансфер часто оказывается сопоставимым или дешевле, плюс водитель встречает с табличкой.',
    compareVipBtn: 'Сравнить в калькуляторе трансфера →',
    compareKiwitaxi: 'Kiwitaxi (фикс)',
    compareGetTransfer: 'GetTransfer',
  },
  en: {
    eyebrow: 'OFFICIAL DLM TAXI COOPERATIVE BOARD · LIVE TARIFFS',
    title: 'Official Dalaman Airport Taxi Price List (2026)',
    subtitle:
      'Fixed vehicle rates posted by Dalaman Havalimanı Taksiciler Kooperatifi in Turkish Lira, Euro, GBP, and USD. Automatically synced with the official cooperative tariff sheet.',
    liveBadge: 'Synced with dalamanairporttaxi.com',
    snapshotBadge: 'Verified cooperative tariff snapshot',
    sourceBtn: 'Official Taxi Source',
    refreshBtn: 'Refresh',
    searchPlaceholder: 'Search resort or hotel (Fethiye, Ölüdeniz, Kaş, Dalyan...)',
    zoneAll: 'All Routes',
    zoneNear: 'Near DLM (≤ 35 km)',
    zoneEast: 'East: Fethiye · Ölüdeniz · Kaş',
    zoneWest: 'West: Akyaka · Marmaris · Datça',
    zoneFar: 'Long-Haul: Bodrum · Antalya',
    colDest: 'Destination From DLM',
    colKm: 'Km',
    colTry: 'TRY (₺)',
    colEur: 'EUR (€)',
    colGbp: 'GBP (£)',
    colUsd: 'USD ($)',
    noMatches: 'No destinations match your search. Reset filters to view all routes.',
    notePerCar:
      'Board rates apply PER VEHICLE (up to 4 passengers), not per person, with no night surcharge. For longer drives (Marmaris, Kaş, Datça), pre-booked private transfers often match or beat rank prices with meet-and-greet included.',
    compareVipBtn: 'Compare With VIP Transfer Calculator →',
    compareKiwitaxi: 'Kiwitaxi (Fixed)',
    compareGetTransfer: 'GetTransfer',
  },
  de: {
    eyebrow: 'OFFIZIELLE TAXI-KOOPERATIVE DLM · PREISLISTE',
    title: 'Aktuelle Taxi-Preisliste Flughafen Dalaman (2026)',
    subtitle:
      'Offizielle Festpreise pro Fahrzeug der Flughafentaxi-Genossenschaft in TL, EUR, GBP und USD — automatisch abgeglichen mit der Kooperativen-Liste.',
    liveBadge: 'Abgeglichen mit dalamanairporttaxi.com',
    snapshotBadge: 'Geprüfte Tarifliste der Kooperative',
    sourceBtn: 'Offizielle Quelle',
    refreshBtn: 'Aktualisieren',
    searchPlaceholder: 'Zielort suchen (Fethiye, Ölüdeniz, Kaş, Dalyan...)',
    zoneAll: 'Alle Ziele',
    zoneNear: 'Nahbereich (≤ 35 km)',
    zoneEast: 'Osten: Fethiye · Ölüdeniz · Kaş',
    zoneWest: 'Westen: Akyaka · Marmaris · Datça',
    zoneFar: 'Fernziele: Bodrum · Antalya',
    colDest: 'Zielort ab DLM',
    colKm: 'Km',
    colTry: 'TL (₺)',
    colEur: 'EUR (€)',
    colGbp: 'GBP (£)',
    colUsd: 'USD ($)',
    noMatches: 'Keine passenden Ziele gefunden.',
    notePerCar:
      'Alle Preise gelten PRO FAHRZEUG (bis 4 Personen) ohne Nachtzuschlag. Bei langen Strecken (Marmaris, Kaş, Datça) ist ein vorab gebuchter Privattransfer inklusive Abholung mit Namensschild oft günstiger.',
    compareVipBtn: 'Im Transfer-Rechner vergleichen →',
    compareKiwitaxi: 'Kiwitaxi',
    compareGetTransfer: 'GetTransfer',
  },
  tr: {
    eyebrow: 'RESMİ DLM TAKSİ KOOPERATİFİ · FİYAT LİSTESİ',
    title: 'Dalaman Havalimanı Güncel Taksi Fiyat Listesi (2026)',
    subtitle:
      'Dalaman Havalimanı Taksiciler Kooperatifi resmi panosundaki araç başı sabit ücretler (₺, €, £, $). Veriler resmi kooperatif tarifesiyle senkronize edilir.',
    liveBadge: 'dalamanairporttaxi.com ile senkron',
    snapshotBadge: 'Doğrulanmış kooperatif tarife listesi',
    sourceBtn: 'Resmi Taksi Kaynağı',
    refreshBtn: 'Yenile',
    searchPlaceholder: 'Belde veya otel ara (Fethiye, Ölüdeniz, Kaş, Dalyan...)',
    zoneAll: 'Tüm Güzergahlar',
    zoneNear: 'Yakın Çevre (≤ 35 km)',
    zoneEast: 'Doğu: Fethiye · Ölüdeniz · Kaş',
    zoneWest: 'Batı: Akyaka · Marmaris · Datça',
    zoneFar: 'Uzak Hatlar: Bodrum · Antalya',
    colDest: 'DLM Çıkışlı Güzergah',
    colKm: 'Km',
    colTry: 'TL (₺)',
    colEur: 'EUR (€)',
    colGbp: 'GBP (£)',
    colUsd: 'USD ($)',
    noMatches: 'Aramanıza uygun güzergah bulunamadı.',
    notePerCar:
      'Tablodaki tutarlar kişi başı değil ARAÇ BAŞIDIR (4 kişiye kadar) ve gece farkı yoktur. Uzun mesafelerde (Marmaris, Kaş, Datça) ön rezervasyonlu VIP transfer ile fiyatları kıyaslamanız önerilir.',
    compareVipBtn: 'Transfer Hesaplayıcıda Kıyasla →',
    compareKiwitaxi: 'Kiwitaxi',
    compareGetTransfer: 'GetTransfer',
  },
};

export default function DlmTaxiPriceTable({ locale }: { locale: LocaleCode }) {
  const t = TAXI_COPY[locale] || TAXI_COPY.en;
  const [data, setData] = useState<DlmTaxiPricesApiResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [zone, setZone] = useState<'all' | TaxiPriceZone>('all');
  const [query, setQuery] = useState<string>('');

  const fetchPrices = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/dlm-taxi-prices', { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = (await res.json()) as DlmTaxiPricesApiResponse;
      setData(json);
    } catch {
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPrices();
  }, [fetchPrices]);

  const filteredRoutes = useMemo<DlmTaxiPriceRow[]>(() => {
    const routes = data?.routes || [];
    const q = query.trim().toLowerCase();
    return routes.filter((r) => {
      if (zone !== 'all' && r.zone !== zone) return false;
      if (!q) return true;
      return r.destination.toLowerCase().includes(q) || r.routeRaw.toLowerCase().includes(q);
    });
  }, [data, zone, query]);

  const formatTry = (val: number) =>
    val.toLocaleString(locale === 'ru' ? 'ru-RU' : 'tr-TR');

  return (
    <section
      id="taxi-prices"
      className="scroll-mt-24 bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-700 block">
            {t.eyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            <FaTaxi className="text-amber-500 flex-shrink-0" size={24} />
            <span>{t.title}</span>
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
          {data && (
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border ${
                data.live
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  data.live ? 'bg-emerald-500' : 'bg-amber-500'
                }`}
              />
              {data.live ? t.liveBadge : `${t.snapshotBadge} (${data.verifiedDate})`}
            </span>
          )}
          <button
            type="button"
            onClick={fetchPrices}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors disabled:opacity-60"
          >
            <FaRedo size={11} className={loading ? 'animate-spin' : ''} />
            <span>{t.refreshBtn}</span>
          </button>
          <a
            href={data?.sourceUrl || 'https://www.dalamanairporttaxi.com/tr/fiyat-listesi/'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors"
          >
            <span>{t.sourceBtn}</span>
            <FaExternalLinkAlt size={10} />
          </a>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col xl:flex-row gap-3 xl:items-center justify-between">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'all', label: t.zoneAll },
              { id: 'near', label: t.zoneNear },
              { id: 'east', label: t.zoneEast },
              { id: 'west', label: t.zoneWest },
              { id: 'far', label: t.zoneFar },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setZone(item.id)}
              className={`px-3 py-2 rounded-xl text-xs font-bold border transition-colors ${
                zone === item.id
                  ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="relative flex-grow max-w-sm">
          <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={12} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-amber-500"
          />
        </div>
      </div>

      {/* Table */}
      {loading && !data ? (
        <div className="space-y-2 py-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <div key={n} className="h-10 rounded-xl bg-slate-100 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200/80 max-h-[460px] overflow-y-auto">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead className="sticky top-0 z-10 bg-slate-50 border-b border-slate-200">
              <tr className="text-slate-600 text-[11px] font-extrabold uppercase tracking-wider">
                <th className="py-3.5 px-4">{t.colDest}</th>
                <th className="py-3.5 px-4">{t.colKm}</th>
                <th className="py-3.5 px-4">{t.colTry}</th>
                <th className="py-3.5 px-4">{t.colEur}</th>
                <th className="py-3.5 px-4">{t.colGbp}</th>
                <th className="py-3.5 px-4 text-right">{t.colUsd}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs sm:text-sm font-medium text-slate-700">
              {filteredRoutes.length > 0 ? (
                filteredRoutes.map((row) => (
                  <tr key={row.id} className="hover:bg-amber-50/45 transition-colors">
                    <td className="py-3 px-4 font-extrabold text-slate-900">{row.destination}</td>
                    <td className="py-3 px-4 text-slate-500 whitespace-nowrap">{row.km} km</td>
                    <td className="py-3 px-4 font-extrabold text-amber-900 whitespace-nowrap">
                      {formatTry(row.tryPrice)} ₺
                    </td>
                    <td className="py-3 px-4 font-extrabold text-slate-900 whitespace-nowrap">
                      €{row.eurPrice}
                    </td>
                    <td className="py-3 px-4 text-slate-700 whitespace-nowrap">£{row.gbpPrice}</td>
                    <td className="py-3 px-4 text-right text-slate-700 whitespace-nowrap">
                      ${row.usdPrice}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-10 px-4 text-center text-sm text-slate-500">
                    {t.noMatches}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Footer Note + Transfer Comparison CTA */}
      <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <p className="text-xs text-slate-600 leading-relaxed flex items-start gap-2.5 max-w-3xl">
          <FaInfoCircle className="text-amber-600 mt-0.5 flex-shrink-0" size={14} />
          <span>{t.notePerCar}</span>
        </p>
        <div className="flex flex-wrap gap-2 flex-shrink-0">
          <Link
            href={`/${locale}/services/transfers`}
            className="px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors"
          >
            <FaCarSide size={12} />
            <span>{t.compareVipBtn}</span>
          </Link>
          <a
            href={getKiwitaxiUrl({ subId: 'airport_dlm_taxi_table' })}
            target="_blank"
            rel={AFFILIATE_LINK_REL}
            className="px-3 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold transition-colors"
          >
            {t.compareKiwitaxi}
          </a>
          <a
            href={getGetTransferUrl({ locale, subId: 'airport_dlm_taxi_table' })}
            target="_blank"
            rel={AFFILIATE_LINK_REL}
            className="px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold transition-colors"
          >
            {t.compareGetTransfer}
          </a>
        </div>
      </div>
    </section>
  );
}
