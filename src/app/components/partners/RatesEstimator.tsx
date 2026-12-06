'use client';

import React, { useState } from 'react';
import { FaCalculator, FaInfoCircle, FaUsers } from 'react-icons/fa';
import type { LocaleCode, PartnerSeasonRate } from '@/lib/partners/types';

interface RatesEstimatorProps {
  locale: LocaleCode;
  yearLabel: string;
  unitLabel: string;
  referenceDisclaimer: string;
  seasons: PartnerSeasonRate[];
  maxGuests?: number;
  defaultGuests?: number;
}

const RATES_UI: Record<
  LocaleCode,
  {
    eyebrow: string;
    title: string;
    seasonCol: string;
    monthsCol: string;
    nightlyCol: string;
    weeklyCol: string;
    perGuestNightCol: string;
    peakBadge: string;
    guestsLabel: string;
    guestsSuffix: string;
    summaryPrefix: string;
    perNightWord: string;
    perWeekWord: string;
    requestDatesBtn: string;
  }
> = {
  ru: {
    eyebrow: 'ТАРИФЫ И ОЦЕНКА НА КОМПАНИЮ',
    title: 'Ориентировочные сезонные ставки и расчёт на 1 гостя',
    seasonCol: 'Сезон',
    monthsCol: 'Период',
    nightlyCol: 'За ночь (весь борт)',
    weeklyCol: 'За 7 ночей / блок',
    perGuestNightCol: 'На 1 гостя / ночь',
    peakBadge: 'ПИК ЛЕТА',
    guestsLabel: 'Сколько человек в вашей компании:',
    guestsSuffix: 'гостей',
    summaryPrefix: 'При делении на компанию получается от',
    perNightWord: 'с человека в сутки',
    perWeekWord: 'с человека за период',
    requestDatesBtn: 'Запросить свободные даты и точный расчёт ↓',
  },
  en: {
    eyebrow: 'SEASONAL RATES & PER-GUEST ESTIMATOR',
    title: 'Reference Seasonal Rates & Group Cost Split',
    seasonCol: 'Season',
    monthsCol: 'Months',
    nightlyCol: 'Nightly (Whole Boat)',
    weeklyCol: '7 Nights / Block',
    perGuestNightCol: 'Per Guest / Night',
    peakBadge: 'PEAK',
    guestsLabel: 'How many guests in your group:',
    guestsSuffix: 'guests',
    summaryPrefix: 'Split across your group from',
    perNightWord: 'per guest / night',
    perWeekWord: 'per guest / block',
    requestDatesBtn: 'Request Open Dates & Final Quote ↓',
  },
  de: {
    eyebrow: 'SAISONPREISE & PRO-KOPF-RECHNER',
    title: 'Richtpreise nach Saison & Aufteilung pro Gast',
    seasonCol: 'Saison',
    monthsCol: 'Monate',
    nightlyCol: 'Pro Nacht (Schiff)',
    weeklyCol: '7 Nächte / Block',
    perGuestNightCol: 'Pro Gast / Nacht',
    peakBadge: 'HOCHSAISON',
    guestsLabel: 'Personenzahl in Ihrer Gruppe:',
    guestsSuffix: 'Gäste',
    summaryPrefix: 'Bei Aufteilung auf Ihre Gruppe ab',
    perNightWord: 'pro Gast / Nacht',
    perWeekWord: 'pro Gast / Zeitraum',
    requestDatesBtn: 'Freie Termine & Angebot anfragen ↓',
  },
  tr: {
    eyebrow: 'SEZON FİYATLARI VE KİŞİ BAŞI HESAP',
    title: 'Referans Sezon Tarifeleri ve Kişi Başı Bütçe',
    seasonCol: 'Sezon',
    monthsCol: 'Dönem',
    nightlyCol: 'Gecelik (Tüm Tekne)',
    weeklyCol: '7 Gece / Paket',
    perGuestNightCol: 'Kişi Başı / Gece',
    peakBadge: 'ZİRVE',
    guestsLabel: 'Grubunuzdaki kişi sayısı:',
    guestsSuffix: 'misafir',
    summaryPrefix: 'Grup içi paylaşımda kişi başı başlangıç:',
    perNightWord: 'kişi başı / gece',
    perWeekWord: 'kişi başı / paket',
    requestDatesBtn: 'Müsait Tarih ve Net Teklif İste ↓',
  },
};

function formatEur(amount: number): string {
  return `€${Math.round(amount).toLocaleString('en-US')}`;
}

export default function RatesEstimator({
  locale,
  yearLabel,
  unitLabel,
  referenceDisclaimer,
  seasons,
  maxGuests = 10,
  defaultGuests = 8,
}: RatesEstimatorProps) {
  const ui = RATES_UI[locale];
  const [guests, setGuests] = useState<number>(Math.min(maxGuests, Math.max(2, defaultGuests)));

  const minNightly = Math.min(...seasons.map((s) => s.nightlyEur));
  const minWeekly = Math.min(...seasons.map((s) => s.weeklyEur));

  return (
    <section
      id="rates"
      className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8 space-y-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-3xl">
          <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-widest text-emerald-700">
            <FaCalculator size={12} />
            <span>
              {ui.eyebrow} • {yearLabel}
            </span>
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {ui.title}
          </h2>
          <p className="text-xs sm:text-sm font-semibold text-slate-500">{unitLabel}</p>
        </div>

        <a
          href="#booking-desk"
          className="self-start lg:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition-colors shadow-sm"
        >
          <span>{ui.requestDatesBtn}</span>
        </a>
      </div>

      {/* Group Size Slider */}
      <div className="rounded-2xl bg-gradient-to-r from-sky-50 via-cyan-50/70 to-emerald-50/70 border border-cyan-200 p-5 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-2 flex-grow max-w-xl">
          <div className="flex items-center justify-between gap-3">
            <label
              htmlFor="partner-guests-slider"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-slate-800"
            >
              <FaUsers className="text-cyan-700" size={14} />
              <span>{ui.guestsLabel}</span>
            </label>
            <span className="px-3 py-1 rounded-lg bg-white border border-cyan-300 text-sm font-black text-cyan-800">
              {guests} {ui.guestsSuffix}
            </span>
          </div>
          <input
            id="partner-guests-slider"
            type="range"
            min={2}
            max={maxGuests}
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="w-full accent-cyan-600 cursor-pointer"
          />
        </div>

        <div className="rounded-2xl bg-white border border-emerald-200 px-5 py-3.5 shrink-0 shadow-sm">
          <p className="text-[11px] font-bold text-slate-500 mb-0.5">{ui.summaryPrefix}</p>
          <p className="text-xl sm:text-2xl font-black text-emerald-700">
            {formatEur(minNightly / guests)}{' '}
            <span className="text-xs font-bold text-slate-600">{ui.perNightWord}</span>
          </p>
          <p className="text-xs font-bold text-slate-600">
            ≈ {formatEur(minWeekly / guests)} {ui.perWeekWord}
          </p>
        </div>
      </div>

      {/* Rates Table */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
              <th className="py-3.5 px-4">{ui.seasonCol}</th>
              <th className="py-3.5 px-4">{ui.monthsCol}</th>
              <th className="py-3.5 px-4">{ui.nightlyCol}</th>
              <th className="py-3.5 px-4">{ui.weeklyCol}</th>
              <th className="py-3.5 px-4">{ui.perGuestNightCol}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-sm">
            {seasons.map((row) => (
              <tr
                key={row.id}
                className={row.peak ? 'bg-amber-50/40' : 'bg-white hover:bg-slate-50/70'}
              >
                <td className="py-4 px-4 align-top">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-extrabold text-slate-900">{row.season[locale]}</span>
                    {row.peak && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-[10px] font-extrabold text-amber-900">
                        {ui.peakBadge}
                      </span>
                    )}
                  </div>
                  {row.note && (
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      {row.note[locale]}
                    </p>
                  )}
                </td>
                <td className="py-4 px-4 align-top font-bold text-slate-700 whitespace-nowrap">
                  {row.months[locale]}
                </td>
                <td className="py-4 px-4 align-top font-black text-slate-900 whitespace-nowrap">
                  {formatEur(row.nightlyEur)}
                </td>
                <td className="py-4 px-4 align-top font-extrabold text-cyan-800 whitespace-nowrap">
                  {formatEur(row.weeklyEur)}
                </td>
                <td className="py-4 px-4 align-top font-black text-emerald-700 whitespace-nowrap">
                  ≈ {formatEur(row.nightlyEur / guests)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Reference Disclaimer */}
      <div className="rounded-2xl bg-amber-50/70 border border-amber-200 p-4 flex items-start gap-3">
        <FaInfoCircle className="text-amber-700 shrink-0 mt-0.5" size={16} />
        <p className="text-xs sm:text-sm text-amber-950/90 leading-relaxed font-medium">
          {referenceDisclaimer}
        </p>
      </div>
    </section>
  );
}
