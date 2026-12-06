'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaAnchor,
  FaClock,
  FaCompass,
  FaMapMarkerAlt,
  FaShip,
  FaUsers,
} from 'react-icons/fa';
import { BASE_PORTS, EXCURSION_CATEGORIES } from '@/lib/partners';
import type {
  BasePortId,
  ExcursionCategory,
  ExcursionFormat,
  ExcursionOffer,
  LocaleCode,
  PartnerProfile,
} from '@/lib/partners/types';

interface ExcursionsCatalogClientProps {
  locale: LocaleCode;
  offers: ExcursionOffer[];
  partnersBySlug: Record<string, PartnerProfile>;
}

const CATALOG_UI: Record<
  LocaleCode,
  {
    portFilterLabel: string;
    allPorts: string;
    categoryFilterLabel: string;
    allCategories: string;
    allFormats: string;
    formats: Record<ExcursionFormat, string>;
    fromWord: string;
    onRequest: string;
    operatorPrefix: string;
    openTourBtn: string;
    openPartnerBtn: string;
    emptyState: string;
    resetBtn: string;
  }
> = {
  ru: {
    portFilterLabel: 'Порт выхода:',
    allPorts: 'Все порты',
    categoryFilterLabel: 'Тип экскурсии:',
    allCategories: 'Все типы',
    allFormats: 'Все форматы',
    formats: {
      private: 'Приватный чартер / тур',
      group: 'Групповой выезд',
      cabin: 'Бронь по каютам',
    },
    fromWord: 'от',
    onRequest: 'по запросу',
    operatorPrefix: 'Судно:',
    openTourBtn: 'Подробнее и цены →',
    openPartnerBtn: 'Судно',
    emptyState: 'По выбранным фильтрам пока нет программ — сбросьте фильтр.',
    resetBtn: 'Сбросить фильтры',
  },
  en: {
    portFilterLabel: 'Departure port:',
    allPorts: 'All ports',
    categoryFilterLabel: 'Excursion type:',
    allCategories: 'All types',
    allFormats: 'All formats',
    formats: {
      private: 'Private Charter / Tour',
      group: 'Shared Group Tour',
      cabin: 'By-the-Cabin',
    },
    fromWord: 'from',
    onRequest: 'on request',
    operatorPrefix: 'Vessel:',
    openTourBtn: 'Details & Rates →',
    openPartnerBtn: 'Vessel',
    emptyState: 'No listings match the selected filters—reset filters to view all.',
    resetBtn: 'Reset filters',
  },
  de: {
    portFilterLabel: 'Abfahrtshafen:',
    allPorts: 'Alle Häfen',
    categoryFilterLabel: 'Tour-Typ:',
    allCategories: 'Alle Typen',
    allFormats: 'Alle Formate',
    formats: {
      private: 'Privat-Charter / Tour',
      group: 'Gruppentour',
      cabin: 'Kabinencharter',
    },
    fromWord: 'ab',
    onRequest: 'auf Anfrage',
    operatorPrefix: 'Schiff:',
    openTourBtn: 'Details & Preise →',
    openPartnerBtn: 'Schiff',
    emptyState: 'Keine Touren für diesen Filter gefunden.',
    resetBtn: 'Filter zurücksetzen',
  },
  tr: {
    portFilterLabel: 'Kalkış limanı:',
    allPorts: 'Tüm limanlar',
    categoryFilterLabel: 'Tur türü:',
    allCategories: 'Tüm türler',
    allFormats: 'Tüm formatlar',
    formats: {
      private: 'Özel Kiralama / Tur',
      group: 'Grup Turu',
      cabin: 'Kabin Kiralama',
    },
    fromWord: 'başlangıç',
    onRequest: 'fiyat sorunuz',
    operatorPrefix: 'Tekne:',
    openTourBtn: 'Detaylar ve Fiyatlar →',
    openPartnerBtn: 'Tekne',
    emptyState: 'Seçilen filtrelere uygun program bulunamadı.',
    resetBtn: 'Filtreleri sıfırla',
  },
};

export default function ExcursionsCatalogClient({
  locale,
  offers,
  partnersBySlug,
}: ExcursionsCatalogClientProps) {
  const ui = CATALOG_UI[locale];
  const [portFilter, setPortFilter] = useState<'all' | BasePortId>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | ExcursionCategory>('all');
  const [formatFilter, setFormatFilter] = useState<'all' | ExcursionFormat>('all');

  const availablePorts = useMemo(() => {
    const set = new Set<BasePortId>();
    offers.forEach((o) => o.departurePortIds.forEach((id) => set.add(id)));
    return Array.from(set);
  }, [offers]);

  const availableCategories = useMemo(
    () => Array.from(new Set(offers.map((o) => o.category))),
    [offers]
  );

  const availableFormats = useMemo(
    () => Array.from(new Set(offers.map((o) => o.format))),
    [offers]
  );

  const filtered = useMemo(
    () =>
      offers.filter((o) => {
        if (portFilter !== 'all' && !o.departurePortIds.includes(portFilter)) return false;
        if (categoryFilter !== 'all' && o.category !== categoryFilter) return false;
        if (formatFilter !== 'all' && o.format !== formatFilter) return false;
        return true;
      }),
    [offers, portFilter, categoryFilter, formatFilter]
  );

  return (
    <div className="space-y-8">
      {/* Structured Filters */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-600 shrink-0 min-w-[150px]">
            <FaAnchor className="text-cyan-700" size={12} />
            <span>{ui.portFilterLabel}</span>
          </span>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setPortFilter('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-colors ${
                portFilter === 'all'
                  ? 'bg-cyan-700 border-cyan-700 text-white'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-cyan-400'
              }`}
            >
              {ui.allPorts}
            </button>
            {availablePorts.map((pid) => (
              <button
                key={pid}
                type="button"
                onClick={() => setPortFilter(pid)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-colors ${
                  portFilter === pid
                    ? 'bg-cyan-700 border-cyan-700 text-white'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-cyan-400'
                }`}
              >
                {BASE_PORTS[pid][locale]}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-100 pt-3 flex flex-col sm:flex-row sm:items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-600 shrink-0 min-w-[150px]">
            <FaCompass className="text-emerald-700" size={12} />
            <span>{ui.categoryFilterLabel}</span>
          </span>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-colors ${
                categoryFilter === 'all'
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-emerald-400'
              }`}
            >
              {ui.allCategories}
            </button>
            {availableCategories.map((catId) => (
              <button
                key={catId}
                type="button"
                onClick={() => setCategoryFilter(catId)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-colors ${
                  categoryFilter === catId
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-emerald-400'
                }`}
              >
                {EXCURSION_CATEGORIES[catId][locale]}
              </button>
            ))}

            {availableFormats.length > 1 && (
              <>
                <span className="w-px h-6 bg-slate-200 self-center mx-1 hidden sm:inline-block" />
                <button
                  type="button"
                  onClick={() => setFormatFilter('all')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-colors ${
                    formatFilter === 'all'
                      ? 'bg-sky-700 border-sky-700 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-sky-400'
                  }`}
                >
                  {ui.allFormats}
                </button>
                {availableFormats.map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setFormatFilter(fmt)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-colors ${
                      formatFilter === fmt
                        ? 'bg-sky-700 border-sky-700 text-white'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-sky-400'
                    }`}
                  >
                    {ui.formats[fmt]}
                  </button>
                ))}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Compact Unified 3-Column Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center space-y-3">
          <p className="text-sm font-bold text-slate-600">{ui.emptyState}</p>
          <button
            type="button"
            onClick={() => {
              setPortFilter('all');
              setCategoryFilter('all');
              setFormatFilter('all');
            }}
            className="px-4 py-2 rounded-xl bg-cyan-700 hover:bg-cyan-600 text-white text-xs font-extrabold transition-colors"
          >
            {ui.resetBtn}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
          {filtered.map((offer) => {
            const partner = partnersBySlug[offer.partnerSlug];
            const primaryPort = offer.departurePortIds[0];
            return (
              <article
                key={offer.slug}
                className="rounded-xl bg-white border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between hover:border-cyan-400 transition-colors"
              >
                <div>
                  <Link href={`/${locale}/excursions/${offer.slug}`} className="group block">
                    <div className="relative aspect-[16/10] w-full bg-sky-50 overflow-hidden">
                      <Image
                        src={offer.coverImage}
                        alt={offer.coverAlt[locale]}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, (max-width: 1280px) 20vw, 17vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  </Link>

                  <div className="p-3 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="px-2 py-0.5 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-[9px] font-extrabold uppercase tracking-wider truncate max-w-full">
                        {EXCURSION_CATEGORIES[offer.category][locale]}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-[11px] font-black">
                        {offer.pricing.startingPriceEur != null
                          ? `${ui.fromWord} €${offer.pricing.startingPriceEur.toLocaleString('en-US')}`
                          : offer.pricing.priceOnRequestLabel?.[locale] || ui.onRequest}
                      </span>
                    </div>

                    <Link href={`/${locale}/excursions/${offer.slug}`} className="block group">
                      <h2 className="text-xs sm:text-[13px] font-extrabold text-slate-900 group-hover:text-cyan-800 leading-snug line-clamp-3 transition-colors">
                        {offer.title[locale]}
                      </h2>
                    </Link>

                    <div className="space-y-0.5 text-[11px] font-semibold text-slate-600 pt-0.5">
                      <div className="flex items-center gap-1 min-w-0">
                        <FaClock size={10} className="text-cyan-700 shrink-0" />
                        <span className="truncate">{offer.durationLabel[locale]}</span>
                      </div>
                      <div className="flex items-center gap-1 min-w-0">
                        <FaUsers size={10} className="text-emerald-700 shrink-0" />
                        <span className="truncate">{offer.capacityLabel[locale]}</span>
                      </div>
                      {primaryPort && (
                        <div className="flex items-center gap-1 min-w-0">
                          <FaMapMarkerAlt size={10} className="text-amber-600 shrink-0" />
                          <span className="truncate">{BASE_PORTS[primaryPort][locale]}</span>
                        </div>
                      )}
                    </div>

                    {partner && (
                      <div className="pt-0.5">
                        <Link
                          href={`/${locale}/partners/${partner.slug}`}
                          className="inline-flex items-center gap-1 max-w-full text-[10px] font-extrabold text-cyan-800 bg-sky-50 hover:bg-cyan-100 border border-cyan-200 px-2 py-0.5 rounded-full transition-colors"
                        >
                          <FaShip size={9} className="shrink-0" />
                          <span className="truncate">
                            {ui.operatorPrefix} {partner.name}
                          </span>
                        </Link>
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-3 pb-3 pt-1 flex flex-wrap items-center gap-1.5">
                  <Link
                    href={`/${locale}/excursions/${offer.slug}`}
                    className="flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-cyan-700 hover:bg-cyan-600 text-white text-[11px] font-extrabold transition-colors shadow-sm"
                  >
                    <FaCompass size={10} className="shrink-0" />
                    <span className="truncate">{ui.openTourBtn}</span>
                  </Link>
                  {partner && (
                    <Link
                      href={`/${locale}/partners/${partner.slug}`}
                      className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-sky-50 hover:bg-cyan-50 border border-cyan-200 text-cyan-900 text-[11px] font-extrabold transition-colors"
                    >
                      <span>{ui.openPartnerBtn}</span>
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
