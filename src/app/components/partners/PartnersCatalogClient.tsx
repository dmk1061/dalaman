'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaAnchor,
  FaCompass,
  FaMapMarkerAlt,
  FaShip,
} from 'react-icons/fa';
import { BASE_PORTS, EXCURSION_CATEGORIES } from '@/lib/partners';
import type {
  BasePortId,
  ExcursionCategory,
  ExcursionOffer,
  LocaleCode,
  PartnerProfile,
} from '@/lib/partners/types';

interface PartnersCatalogClientProps {
  locale: LocaleCode;
  partners: PartnerProfile[];
  offersByPartner: Record<string, ExcursionOffer[]>;
}

const CATALOG_UI: Record<
  LocaleCode,
  {
    portFilterLabel: string;
    allPorts: string;
    categoryFilterLabel: string;
    allCategories: string;
    fromWord: string;
    onRequest: string;
    offersCountLabel: string;
    openPartnerBtn: string;
    emptyState: string;
    resetBtn: string;
  }
> = {
  ru: {
    portFilterLabel: 'Порт базирования:',
    allPorts: 'Все порты',
    categoryFilterLabel: 'Тип экскурсий:',
    allCategories: 'Все типы',
    fromWord: 'от',
    onRequest: 'по запросу',
    offersCountLabel: 'программ:',
    openPartnerBtn: 'Открыть страницу →',
    emptyState: 'По выбранным фильтрам операторы не найдены.',
    resetBtn: 'Сбросить фильтры',
  },
  en: {
    portFilterLabel: 'Base port:',
    allPorts: 'All ports',
    categoryFilterLabel: 'Excursion type:',
    allCategories: 'All types',
    fromWord: 'from',
    onRequest: 'on request',
    offersCountLabel: 'programs:',
    openPartnerBtn: 'Open Profile →',
    emptyState: 'No operators match the selected filters.',
    resetBtn: 'Reset filters',
  },
  de: {
    portFilterLabel: 'Heimathafen:',
    allPorts: 'Alle Häfen',
    categoryFilterLabel: 'Tour-Typ:',
    allCategories: 'Alle Typen',
    fromWord: 'ab',
    onRequest: 'auf Anfrage',
    offersCountLabel: 'Programme:',
    openPartnerBtn: 'Profil öffnen →',
    emptyState: 'Keine Anbieter für die gewählten Filter gefunden.',
    resetBtn: 'Filter zurücksetzen',
  },
  tr: {
    portFilterLabel: 'Ana liman:',
    allPorts: 'Tüm limanlar',
    categoryFilterLabel: 'Tur türü:',
    allCategories: 'Tüm türler',
    fromWord: 'başlangıç',
    onRequest: 'fiyat sorunuz',
    offersCountLabel: 'program:',
    openPartnerBtn: 'Sayfayı Aç →',
    emptyState: 'Seçilen filtrelere uygun işletme bulunamadı.',
    resetBtn: 'Filtreleri sıfırla',
  },
};

export default function PartnersCatalogClient({
  locale,
  partners,
  offersByPartner,
}: PartnersCatalogClientProps) {
  const ui = CATALOG_UI[locale];
  const [portFilter, setPortFilter] = useState<'all' | BasePortId>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | ExcursionCategory>('all');

  const availablePorts = useMemo(() => {
    const set = new Set<BasePortId>();
    partners.forEach((p) => p.basePortIds.forEach((id) => set.add(id)));
    return Array.from(set);
  }, [partners]);

  const availableCategories = useMemo(() => {
    const set = new Set<ExcursionCategory>();
    partners.forEach((p) => {
      p.excursionCategories.forEach((c) => set.add(c));
      (offersByPartner[p.slug] || []).forEach((o) => set.add(o.category));
    });
    return Array.from(set);
  }, [partners, offersByPartner]);

  const filtered = useMemo(() => {
    return partners.filter((p) => {
      if (portFilter !== 'all' && !p.basePortIds.includes(portFilter)) return false;
      const partnerCategories = new Set<ExcursionCategory>([
        ...p.excursionCategories,
        ...(offersByPartner[p.slug] || []).map((o) => o.category),
      ]);
      if (categoryFilter !== 'all' && !partnerCategories.has(categoryFilter)) return false;
      return true;
    });
  }, [partners, offersByPartner, portFilter, categoryFilter]);

  return (
    <div className="space-y-8">
      {/* Structured Filters: Base Port & Excursion Type */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-600 shrink-0 min-w-[160px]">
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
            {availablePorts.map((portId) => (
              <button
                key={portId}
                type="button"
                onClick={() => setPortFilter(portId)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-colors ${
                  portFilter === portId
                    ? 'bg-cyan-700 border-cyan-700 text-white'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-cyan-400'
                }`}
              >
                {BASE_PORTS[portId][locale]}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-100 pt-3 flex flex-col sm:flex-row sm:items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-600 shrink-0 min-w-[160px]">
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
          </div>
        </div>
      </div>

      {/* Compact 3-Column Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center space-y-3">
          <p className="text-sm font-bold text-slate-600">{ui.emptyState}</p>
          <button
            type="button"
            onClick={() => {
              setPortFilter('all');
              setCategoryFilter('all');
            }}
            className="px-4 py-2 rounded-xl bg-cyan-700 hover:bg-cyan-600 text-white text-xs font-extrabold transition-colors"
          >
            {ui.resetBtn}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((partner) => {
            const offers = offersByPartner[partner.slug] || [];
            const numericPrices = offers
              .map((o) => o.pricing.startingPriceEur)
              .filter((p): p is number => typeof p === 'number');
            const minPrice = numericPrices.length > 0 ? Math.min(...numericPrices) : null;
            const requestLabel = offers[0]?.pricing.priceOnRequestLabel?.[locale] || ui.onRequest;
            return (
              <article
                key={partner.slug}
                className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between hover:border-cyan-400 transition-colors"
              >
                <div>
                  <div className="relative aspect-[3/2] w-full bg-sky-50">
                    <Image
                      src={partner.heroImage}
                      alt={partner.heroAlt[locale]}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-700">
                        {partner.partnerTypeLabel[locale]}
                      </span>
                      {minPrice !== null ? (
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-black">
                          {ui.fromWord} €{minPrice.toLocaleString('en-US')}
                        </span>
                      ) : offers.length > 0 ? (
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold">
                          {requestLabel}
                        </span>
                      ) : null}
                    </div>

                    <h2 className="text-xl font-extrabold text-slate-900 leading-snug">
                      {partner.name}
                    </h2>

                    <div className="flex flex-wrap gap-1.5">
                      {partner.basePortIds.map((pid) => (
                        <span
                          key={pid}
                          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-sky-50 border border-cyan-200 text-[11px] font-bold text-cyan-900"
                        >
                          <FaMapMarkerAlt size={9} className="text-cyan-700" />
                          <span>{BASE_PORTS[pid][locale]}</span>
                        </span>
                      ))}
                      {partner.excursionCategories.map((cid) => (
                        <span
                          key={cid}
                          className="px-2.5 py-0.5 rounded-lg bg-slate-100 border border-slate-200 text-[11px] font-bold text-slate-700"
                        >
                          {EXCURSION_CATEGORIES[cid][locale]}
                        </span>
                      ))}
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                      {partner.tagline[locale]}
                    </p>

                    <div className="text-xs font-bold text-slate-600 inline-flex items-center gap-1.5">
                      <FaShip size={11} className="text-cyan-700" />
                      <span>
                        {ui.offersCountLabel} {offers.length}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-1">
                  <Link
                    href={`/${locale}/partners/${partner.slug}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-700 hover:bg-cyan-600 text-white text-xs font-extrabold transition-colors shadow-sm"
                  >
                    <span>{ui.openPartnerBtn}</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
