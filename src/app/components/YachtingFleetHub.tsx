'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaAnchor,
  FaArrowRight,
  FaBalanceScale,
  FaCheckCircle,
  FaCompass,
  FaExclamationTriangle,
  FaIndustry,
  FaRulerCombined,
  FaSearch,
  FaShip,
  FaTimes,
  FaUsers,
} from 'react-icons/fa';
import {
  ALL_FLEET_MODELS,
  SHIPYARD_BRIEFS,
  type FleetYachtModel,
  type LocaleCode,
  type YachtBrandId,
  type YachtCategoryId,
} from '@/lib/yachting-fleet';

interface YachtingFleetHubProps {
  locale: LocaleCode;
}

type CabinFilterChoice = 'all' | 'up-to-3' | '4' | '5-plus';
type BudgetFilterChoice = 'all' | 'under-3500' | '3500-6500' | 'over-6500';

const CATEGORY_LABELS: Record<YachtCategoryId, Record<LocaleCode, string>> = {
  monohull: { ru: 'Парусник', en: 'Monohull', de: 'Einrumpf', tr: 'Yelkenli' },
  catamaran: { ru: 'Катамаран', en: 'Catamaran', de: 'Katamaran', tr: 'Katamaran' },
  gulet: { ru: 'Турецкий гулет', en: 'Turkish Gulet', de: 'Holz-Gulet', tr: 'Türk Guleti' },
  motor: { ru: 'Моторный флот', en: 'Motor Boat / Yacht', de: 'Motorboot / Yacht', tr: 'Motoryat / Tekne' },
};

const ALL_BRANDS: YachtBrandId[] = [
  'Bavaria',
  'Beneteau',
  'Jeanneau',
  'Dufour',
  'Hanse',
  'Lagoon',
  'Bali',
  'Fountaine Pajot',
  'Turkish Gulet',
  'Motor Fleet',
];

const UI_COPY: Record<
  LocaleCode,
  {
    compareTitle: string;
    compareClear: string;
    compareMaxNote: string;
    filterEyebrow: string;
    filterTitle: string;
    filterDesc: string;
    searchPlaceholder: string;
    resetBtn: string;
    foundCounter: string;
    catAll: string;
    brandLabel: string;
    brandAll: string;
    cabinLabel: string;
    cabinAll: string;
    cabin3: string;
    cabin4: string;
    cabin5: string;
    budgetLabel: string;
    budgetAll: string;
    budgetLow: string;
    budgetMid: string;
    budgetHigh: string;
    loaLabel: string;
    beamLabel: string;
    draftLabel: string;
    cabinsHeadsLabel: string;
    guestsLabel: string;
    priceWkSuffix: string;
    priceDaySuffix: string;
    crewedBadge: string;
    sailScoreLabel: string;
    comfortScoreLabel: string;
    mooringScoreLabel: string;
    prosTitle: string;
    watchOutTitle: string;
    addCompareBtn: string;
    inCompareBtn: string;
    rentCta: string;
    notFound: string;
    shipyardEyebrow: string;
    shipyardTitle: string;
    shipyardDesc: string;
    signatureLabel: string;
    backToHubCta: string;
  }
> = {
  ru: {
    compareTitle: 'Сравнение выбранных моделей (до 3 бок о бок)',
    compareClear: 'Очистить сравнение',
    compareMaxNote: 'Выбрано 3 из 3 яхт — снимите одну, чтобы добавить новую.',
    filterEyebrow: 'ЭНЦИКЛОПЕДИЯ ЧАРТЕРНОГО ФЛОТА (26 МОДЕЛЕЙ)',
    filterTitle: 'Выберите класс, верфь, число кают или бюджет — сравните до 3 яхт',
    filterDesc:
      'Реальные ТТХ, плюсы эргономики и честный список того, что обязательно проверять при приёмке (Check-in) в маринах Гёчека и Мармариса.',
    searchPlaceholder: 'Поиск по модели, верфи или фишке (например: гриль, Lagoon, 46)...',
    resetBtn: 'Сбросить',
    foundCounter: 'Моделей',
    catAll: 'Весь флот (26)',
    brandLabel: 'Верфь:',
    brandAll: 'Все верфи',
    cabinLabel: 'Каюты:',
    cabinAll: 'Любые',
    cabin3: 'До 3 кают',
    cabin4: '4 каюты',
    cabin5: '5+ кают',
    budgetLabel: 'Бюджет / нед.:',
    budgetAll: 'Любой',
    budgetLow: 'До €3 500',
    budgetMid: '€3 500–6 500',
    budgetHigh: '€6 500+',
    loaLabel: 'Длина (LOA)',
    beamLabel: 'Ширина',
    draftLabel: 'Осадка',
    cabinsHeadsLabel: 'Каюты / WC',
    guestsLabel: 'Гостей макс.',
    priceWkSuffix: '/ нед.',
    priceDaySuffix: '/ день (весь катер)',
    crewedBadge: 'Только с командой',
    sailScoreLabel: 'Ход под парусом',
    comfortScoreLabel: 'Простор и уют',
    mooringScoreLabel: 'Простота швартовки',
    prosTitle: 'Сильные стороны',
    watchOutTitle: 'На что смотреть (Check-in)',
    addCompareBtn: '+ Сравнить',
    inCompareBtn: '✓ В сравнении',
    rentCta: 'Подобрать / Бронь',
    notFound: 'По текущим фильтрам моделей не найдено.',
    shipyardEyebrow: 'ДНК ВЕРФЕЙ ТУРЕЦКОГО ЧАРТЕРА',
    shipyardTitle: 'Чем на самом деле отличаются Bavaria, Beneteau, Jeanneau, Lagoon и Bali?',
    shipyardDesc:
      'Короткий разбор характера 8 ключевых производителей, закрывающих 90% флота в маринах Эгейского и Средиземного побережья.',
    signatureLabel: 'Фирменная фишка:',
    backToHubCta: 'Вернуться в яхтенный 3D-хаб (марины и смета)',
  },
  en: {
    compareTitle: 'Side-by-Side Comparison (up to 3 models)',
    compareClear: 'Clear Comparison',
    compareMaxNote: '3 of 3 slots filled — deselect one model to add another.',
    filterEyebrow: 'CHARTER FLEET ENCYCLOPEDIA (26 MODELS)',
    filterTitle: 'Filter by hull class, shipyard, cabins or weekly rate — compare up to 3 yachts',
    filterDesc:
      'Verified LOA, beam & keel draft specs alongside real pros and marina Check-in watch-outs across Göcek, Marmaris & Fethiye fleets.',
    searchPlaceholder: 'Search model or feature (e.g. BBQ grill, Lagoon, 46)...',
    resetBtn: 'Reset',
    foundCounter: 'Models',
    catAll: 'All Fleet (26)',
    brandLabel: 'Shipyard:',
    brandAll: 'All Yards',
    cabinLabel: 'Cabins:',
    cabinAll: 'Any',
    cabin3: 'Up to 3 cab',
    cabin4: '4 cabins',
    cabin5: '5+ cabins',
    budgetLabel: 'Weekly rate:',
    budgetAll: 'Any',
    budgetLow: 'Under €3,500',
    budgetMid: '€3,500–6,500',
    budgetHigh: '€6,500+',
    loaLabel: 'LOA Length',
    beamLabel: 'Beam',
    draftLabel: 'Draft',
    cabinsHeadsLabel: 'Cabins / WC',
    guestsLabel: 'Max Guests',
    priceWkSuffix: '/ wk',
    priceDaySuffix: '/ day (whole boat)',
    crewedBadge: 'Crewed / Skippered',
    sailScoreLabel: 'Sailing feel',
    comfortScoreLabel: 'Living volume',
    mooringScoreLabel: 'Docking ease',
    prosTitle: 'Key Strengths',
    watchOutTitle: 'Check-in Watch-Outs',
    addCompareBtn: '+ Compare',
    inCompareBtn: '✓ Comparing',
    rentCta: 'Check Charter',
    notFound: 'No fleet models match the current filter combination.',
    shipyardEyebrow: 'CHARTER SHIPYARD DNA GUIDE',
    shipyardTitle: 'Bavaria vs Beneteau vs Jeanneau vs Lagoon vs Bali at a glance',
    shipyardDesc:
      'What really separates the 8 boatbuilders behind ~90% of Southwest Turkey’s charter fleet.',
    signatureLabel: 'Signature feature:',
    backToHubCta: 'Back to Yachting 3D Hub (Marinas & Cost Calc)',
  },
  de: {
    compareTitle: 'Direktvergleich (bis zu 3 Yachten)',
    compareClear: 'Vergleich leeren',
    compareMaxNote: '3 von 3 Slots belegt—erst eine Yacht abwählen.',
    filterEyebrow: 'CHARTERFLOTTEN-LEXIKON (26 MODELLE)',
    filterTitle: 'Nach Schiffstyp, Werft, Kabinen oder Budget filtern & direkt vergleichen',
    filterDesc:
      'Echte Werftdaten (Länge, Breite, Tiefgang) sowie Stärken und Check-in-Prüfpunkte für türkische Charterflotten.',
    searchPlaceholder: 'Suche nach Modell oder Detail (z. B. Grill, Lagoon, 46)...',
    resetBtn: 'Zurücksetzen',
    foundCounter: 'Modelle',
    catAll: 'Alle (26)',
    brandLabel: 'Werft:',
    brandAll: 'Alle Werften',
    cabinLabel: 'Kabinen:',
    cabinAll: 'Alle',
    cabin3: 'Bis 3 Kab.',
    cabin4: '4 Kabinen',
    cabin5: '5+ Kabinen',
    budgetLabel: 'Wochenpreis:',
    budgetAll: 'Alle',
    budgetLow: 'Unter €3.500',
    budgetMid: '€3.500–6.500',
    budgetHigh: '€6.500+',
    loaLabel: 'Länge (LOA)',
    beamLabel: 'Breite',
    draftLabel: 'Tiefgang',
    cabinsHeadsLabel: 'Kabinen / WC',
    guestsLabel: 'Max. Gäste',
    priceWkSuffix: '/ Wo.',
    priceDaySuffix: '/ Tag (komplett)',
    crewedBadge: 'Inkl. Crew',
    sailScoreLabel: 'Segeleigenschaft',
    comfortScoreLabel: 'Raumkomfort',
    mooringScoreLabel: 'Hafenmanöver',
    prosTitle: 'Stärken an Bord',
    watchOutTitle: 'Check-in Prüfpunkte',
    addCompareBtn: '+ Vergleichen',
    inCompareBtn: '✓ Im Vergleich',
    rentCta: 'Charter anfragen',
    notFound: 'Keine Yachten für diese Filter gefunden.',
    shipyardEyebrow: 'WERFTEN IM VERGLEICH',
    shipyardTitle: 'Was unterscheidet Bavaria, Beneteau, Jeanneau, Lagoon & Bali?',
    shipyardDesc:
      'Die Charakteristik der 8 wichtigsten Werften in den Häfen von Göcek und Marmaris.',
    signatureLabel: 'Markenzeichen:',
    backToHubCta: 'Zurück zum Yachting 3D-Hub',
  },
  tr: {
    compareTitle: 'Seçili Modelleri Yan Yana Kıyasla (En fazla 3 tekne)',
    compareClear: 'Kıyaslamayı Temizle',
    compareMaxNote: 'En fazla 3 model kıyaslanabilir—yenisini eklemek için birini çıkarın.',
    filterEyebrow: '26 MODELLİK KİRALIK FİLO ANSİKLOPEDİSİ',
    filterTitle: 'Tekne sınıfı, tersane, kabin veya bütçeye göre filtrele ve kıyasla',
    filterDesc:
      'Göcek, Marmaris ve Fethiye marinalarında en çok kiralanan modellerin teknik ölçüleri, artıları ve teslim alma (Check-in) kontrol noktaları.',
    searchPlaceholder: 'Model veya özellik ara (ör. mangal, Lagoon, 46)...',
    resetBtn: 'Sıfırla',
    foundCounter: 'Model',
    catAll: 'Tüm Filo (26)',
    brandLabel: 'Tersane:',
    brandAll: 'Tüm Tersaneler',
    cabinLabel: 'Kabin:',
    cabinAll: 'Tümü',
    cabin3: '3 Kabin ve altı',
    cabin4: '4 Kabin',
    cabin5: '5+ Kabin',
    budgetLabel: 'Haftalık:',
    budgetAll: 'Tümü',
    budgetLow: '€3.500 Altı',
    budgetMid: '€3.500–6.500',
    budgetHigh: '€6.500+',
    loaLabel: 'Tam Boy (LOA)',
    beamLabel: 'Genişlik (En)',
    draftLabel: 'Su Çekimi',
    cabinsHeadsLabel: 'Kabin / WC',
    guestsLabel: 'Maks. Misafir',
    priceWkSuffix: '/ hafta',
    priceDaySuffix: '/ gün (tüm tekne)',
    crewedBadge: 'Kaptanlı / Ekipli',
    sailScoreLabel: 'Yelken Hızı',
    comfortScoreLabel: 'Yaşam Alanı',
    mooringScoreLabel: 'Yanaşma Kolaylığı',
    prosTitle: 'Öne Çıkan Artılar',
    watchOutTitle: 'Teslim Alırken Dikkat',
    addCompareBtn: '+ Kıyasla',
    inCompareBtn: '✓ Kıyaslamada',
    rentCta: 'Kiralama Seçenekleri',
    notFound: 'Mevcut filtrelere uygun model bulunamadı.',
    shipyardEyebrow: 'TERSANELERİN KARAKTERİ',
    shipyardTitle: 'Bavaria, Beneteau, Jeanneau, Lagoon ve Bali arasında gerçek farklar neler?',
    shipyardDesc:
      'Türkiye kiralama filosunun yaklaşık %90’ını oluşturan 8 ana üreticinin özeti.',
    signatureLabel: 'İmza özellik:',
    backToHubCta: 'Yatçılık 3D Portalına Dön (Marinalar & Bütçe)',
  },
};

function ScoreBars({ value, colorClass }: { value: number; colorClass: string }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={`h-1.5 w-3.5 rounded-full ${n <= value ? colorClass : 'bg-slate-200'}`}
        />
      ))}
    </div>
  );
}

export default function YachtingFleetHub({ locale }: YachtingFleetHubProps) {
  const ui = UI_COPY[locale];

  const [category, setCategory] = useState<YachtCategoryId | 'all'>('all');
  const [brand, setBrand] = useState<YachtBrandId | 'all'>('all');
  const [cabinsFilter, setCabinsFilter] = useState<CabinFilterChoice>('all');
  const [budgetFilter, setBudgetFilter] = useState<BudgetFilterChoice>('all');
  const [search, setSearch] = useState<string>('');
  const [compareIds, setCompareIds] = useState<string[]>([
    'bavaria-cruiser-46',
    'oceanis-46-1',
    'lagoon-42',
  ]);

  const filteredModels = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_FLEET_MODELS.filter((m) => {
      if (category !== 'all' && m.category !== category) return false;
      if (brand !== 'all' && m.brand !== brand) return false;
      if (cabinsFilter === 'up-to-3' && m.cabins > 3) return false;
      if (cabinsFilter === '4' && m.cabins !== 4) return false;
      if (cabinsFilter === '5-plus' && m.cabins < 5) return false;
      if (budgetFilter === 'under-3500' && m.weeklyPriceMinEur >= 3500) return false;
      if (
        budgetFilter === '3500-6500' &&
        (m.weeklyPriceMaxEur < 3500 || m.weeklyPriceMinEur > 6500)
      ) {
        return false;
      }
      if (budgetFilter === 'over-6500' && m.weeklyPriceMaxEur < 6500) return false;
      if (q) {
        const hay = `${m.name} ${m.brand} ${m.tagline[locale]} ${m.pros[locale].join(' ')} ${m.bestFor[locale]}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [category, brand, cabinsFilter, budgetFilter, search, locale]);

  const compareModels: FleetYachtModel[] = useMemo(() => {
    return compareIds
      .map((id) => ALL_FLEET_MODELS.find((m) => m.id === id))
      .filter((x): x is FleetYachtModel => Boolean(x));
  }, [compareIds]);

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const hasFilters =
    category !== 'all' ||
    brand !== 'all' ||
    cabinsFilter !== 'all' ||
    budgetFilter !== 'all' ||
    search.trim().length > 0;

  const resetFilters = () => {
    setCategory('all');
    setBrand('all');
    setCabinsFilter('all');
    setBudgetFilter('all');
    setSearch('');
  };

  return (
    <div className="portal-container py-10 md:py-14 space-y-16">
      {/* 1. Side-by-Side Comparison Tray */}
      {compareModels.length > 0 && (
        <section className="bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 text-slate-900 rounded-3xl border border-sky-200/80 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-sky-200/80 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <FaBalanceScale size={15} className="text-sky-600" />
              <h2 className="text-sm sm:text-base font-extrabold text-slate-900">{ui.compareTitle}</h2>
              {compareModels.length >= 3 && (
                <span className="text-[11px] font-bold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                  {ui.compareMaxNote}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => setCompareIds([])}
              className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700 inline-flex items-center gap-1.5"
            >
              <FaTimes size={10} />
              <span>{ui.compareClear}</span>
            </button>
          </div>

          <div className="overflow-x-auto bg-white">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-sky-50/70">
                  <th className="py-3 px-4 text-slate-500 font-bold uppercase tracking-wider w-36">
                    Specs
                  </th>
                  {compareModels.map((m) => (
                    <th key={m.id} className="py-3 px-4 min-w-[210px]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-extrabold text-slate-900">{m.name}</span>
                        <button
                          type="button"
                          aria-label={`Remove ${m.name}`}
                          onClick={() => toggleCompare(m.id)}
                          className="text-slate-400 hover:text-rose-600"
                        >
                          <FaTimes size={12} />
                        </button>
                      </div>
                      <span className="text-[10px] font-bold text-sky-700 uppercase tracking-wider">
                        {m.brand} · {CATEGORY_LABELS[m.category][locale]}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="py-2.5 px-4 font-bold text-slate-500">
                    {ui.loaLabel} / {ui.beamLabel}
                  </td>
                  {compareModels.map((m) => (
                    <td key={m.id} className="py-2.5 px-4 font-extrabold text-slate-900">
                      {m.loaMeters.toFixed(2)} m × {m.beamMeters.toFixed(2)} m
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-bold text-slate-500">{ui.draftLabel}</td>
                  {compareModels.map((m) => (
                    <td key={m.id} className="py-2.5 px-4 font-semibold text-slate-700">
                      {m.draftMeters.toFixed(2)} m
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-bold text-slate-500">
                    {ui.cabinsHeadsLabel} / {ui.guestsLabel}
                  </td>
                  {compareModels.map((m) => (
                    <td key={m.id} className="py-2.5 px-4 font-semibold text-slate-700">
                      {m.cabinsLabel} · {m.heads} WC · max {m.maxGuests}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-bold text-slate-500">2026 Budget</td>
                  {compareModels.map((m) => (
                    <td key={m.id} className="py-2.5 px-4 font-extrabold text-sky-700">
                      €{m.weeklyPriceMinEur.toLocaleString()}–{m.weeklyPriceMaxEur.toLocaleString()}{' '}
                      {m.isDailyRate ? ui.priceDaySuffix : ui.priceWkSuffix}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-bold text-slate-500">{ui.sailScoreLabel}</td>
                  {compareModels.map((m) => (
                    <td key={m.id} className="py-2.5 px-4">
                      <ScoreBars value={m.sailingScore} colorClass="bg-sky-500" />
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-bold text-slate-500">{ui.comfortScoreLabel}</td>
                  {compareModels.map((m) => (
                    <td key={m.id} className="py-2.5 px-4">
                      <ScoreBars value={m.comfortScore} colorClass="bg-emerald-500" />
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-bold text-slate-500">Best For</td>
                  {compareModels.map((m) => (
                    <td key={m.id} className="py-2.5 px-4 text-slate-600 leading-relaxed">
                      {m.bestFor[locale]}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* 2. Fleet Filter Panel & 26 Yacht Dossier Cards */}
      <section id="fleet-directory" className="scroll-mt-24 space-y-6">
        <div className="space-y-2 max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-sky-700">
            <FaShip size={12} />
            <span>{ui.filterEyebrow}</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {ui.filterTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium">{ui.filterDesc}</p>
        </div>

        {/* Filter Controls */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setCategory('all')}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-colors ${
                  category === 'all'
                    ? 'bg-sky-600 border-sky-600 text-white'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-sky-300'
                }`}
              >
                {ui.catAll}
              </button>
              {(['monohull', 'catamaran', 'gulet', 'motor'] as YachtCategoryId[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-colors ${
                    category === cat
                      ? 'bg-sky-600 border-sky-600 text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-sky-300'
                  }`}
                >
                  {CATEGORY_LABELS[cat][locale]}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative w-full sm:w-72">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={ui.searchPlaceholder}
                  className="w-full bg-slate-50 text-slate-800 placeholder-slate-400 rounded-2xl py-2 pl-9 pr-8 text-xs font-medium border border-slate-200 focus:outline-none focus:bg-white focus:ring-2 focus:ring-sky-500/25"
                />
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={12} />
                {search && (
                  <button
                    type="button"
                    aria-label="Clear"
                    onClick={() => setSearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    <FaTimes size={11} />
                  </button>
                )}
              </div>

              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-3 py-2 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold"
                >
                  {ui.resetBtn}
                </button>
              )}

              <span className="px-3 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-extrabold">
                {ui.foundCounter}: {filteredModels.length} / {ALL_FLEET_MODELS.length}
              </span>
            </div>
          </div>

          {/* Shipyard Pills */}
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mr-1">
              {ui.brandLabel}
            </span>
            <button
              type="button"
              onClick={() => setBrand('all')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                brand === 'all'
                  ? 'bg-slate-800 border-slate-800 text-white'
                  : 'bg-white border-slate-200 text-slate-700'
              }`}
            >
              {ui.brandAll}
            </button>
            {ALL_BRANDS.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBrand(b)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors ${
                  brand === b
                    ? 'bg-cyan-600 border-cyan-600 text-white'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-cyan-300'
                }`}
              >
                {b}
              </button>
            ))}
          </div>

          {/* Cabin + Budget Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mr-1">
                {ui.cabinLabel}
              </span>
              {(
                [
                  ['all', ui.cabinAll],
                  ['up-to-3', ui.cabin3],
                  ['4', ui.cabin4],
                  ['5-plus', ui.cabin5],
                ] as [CabinFilterChoice, string][]
              ).map(([cId, label]) => (
                <button
                  key={cId}
                  type="button"
                  onClick={() => setCabinsFilter(cId)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                    cabinsFilter === cId
                      ? 'bg-indigo-600 border-indigo-600 text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mr-1">
                {ui.budgetLabel}
              </span>
              {(
                [
                  ['all', ui.budgetAll],
                  ['under-3500', ui.budgetLow],
                  ['3500-6500', ui.budgetMid],
                  ['over-6500', ui.budgetHigh],
                ] as [BudgetFilterChoice, string][]
              ).map(([bId, label]) => (
                <button
                  key={bId}
                  type="button"
                  onClick={() => setBudgetFilter(bId)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                    budgetFilter === bId
                      ? 'bg-amber-600 border-amber-600 text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-amber-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 26 Cards Grid */}
        {filteredModels.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredModels.map((model) => {
              const inCompare = compareIds.includes(model.id);
              return (
                <article
                  key={model.id}
                  className={`bg-white rounded-3xl border shadow-sm overflow-hidden flex flex-col justify-between transition-all ${
                    inCompare
                      ? 'border-sky-500 ring-2 ring-sky-500/20'
                      : 'border-slate-200 hover:shadow-md'
                  }`}
                >
                  <div>
                    {/* Photo Header */}
                    <div className="relative h-52 sm:h-56 w-full bg-slate-900">
                      <Image
                        src={model.image}
                        alt={model.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />

                      <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-[10px] font-extrabold tracking-wider text-sky-300 border border-white/15">
                          {model.brand.toUpperCase()} · {CATEGORY_LABELS[model.category][locale]}
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-sky-600/95 text-[11px] font-extrabold text-white shadow">
                          €{model.weeklyPriceMinEur.toLocaleString()}–
                          {model.weeklyPriceMaxEur.toLocaleString()}{' '}
                          {model.isDailyRate ? ui.priceDaySuffix : ui.priceWkSuffix}
                        </span>
                      </div>

                      <div className="absolute bottom-3 left-4 right-4 text-white">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="text-[11px] font-bold text-amber-300">
                            {model.turkeyPopularity[locale]}
                          </span>
                          {model.crewedOnly && (
                            <span className="px-2 py-0.5 rounded bg-emerald-600/90 text-[10px] font-extrabold">
                              {ui.crewedBadge}
                            </span>
                          )}
                        </div>
                        <h3 className="text-xl font-extrabold drop-shadow">{model.name}</h3>
                      </div>
                    </div>

                    <div className="p-5 space-y-4">
                      {/* Spec Strip */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-slate-50 border border-slate-200 rounded-2xl p-3 text-center">
                        <div>
                          <div className="text-[10px] font-bold text-slate-400 uppercase flex items-center justify-center gap-1">
                            <FaRulerCombined size={9} />
                            <span>{ui.loaLabel}</span>
                          </div>
                          <div className="text-xs sm:text-sm font-extrabold text-slate-900">
                            {model.loaMeters.toFixed(2)} m
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] font-bold text-slate-400 uppercase">
                            {ui.beamLabel} / {ui.draftLabel}
                          </div>
                          <div className="text-xs sm:text-sm font-extrabold text-slate-900">
                            {model.beamMeters.toFixed(1)} / {model.draftMeters.toFixed(2)} m
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] font-bold text-slate-400 uppercase">
                            {ui.cabinsHeadsLabel}
                          </div>
                          <div className="text-xs sm:text-sm font-extrabold text-slate-900">
                            {model.cabinsLabel} / {model.heads} WC
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] font-bold text-slate-400 uppercase flex items-center justify-center gap-1">
                            <FaUsers size={9} />
                            <span>{ui.guestsLabel}</span>
                          </div>
                          <div className="text-xs sm:text-sm font-extrabold text-slate-900">
                            max {model.maxGuests}
                          </div>
                        </div>
                      </div>

                      {/* 3 Score Ratings */}
                      <div className="grid grid-cols-3 gap-2 text-[11px] font-bold text-slate-600">
                        <div className="space-y-1">
                          <div>{ui.sailScoreLabel}</div>
                          <ScoreBars value={model.sailingScore} colorClass="bg-sky-600" />
                        </div>
                        <div className="space-y-1">
                          <div>{ui.comfortScoreLabel}</div>
                          <ScoreBars value={model.comfortScore} colorClass="bg-emerald-600" />
                        </div>
                        <div className="space-y-1">
                          <div>{ui.mooringScoreLabel}</div>
                          <ScoreBars value={model.mooringEaseScore} colorClass="bg-indigo-600" />
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                        {model.tagline[locale]}
                      </p>

                      {/* Pros + Check-in Watch-Outs */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-3 space-y-1.5">
                          <div className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 inline-flex items-center gap-1">
                            <FaCheckCircle size={10} />
                            <span>{ui.prosTitle}</span>
                          </div>
                          <ul className="space-y-1">
                            {model.pros[locale].map((p, i) => (
                              <li key={i} className="text-[11px] text-slate-700 leading-snug">
                                • {p.replace(/\*\*/g, '')}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-2xl bg-amber-50/80 border border-amber-200 p-3 space-y-1.5">
                          <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-900 inline-flex items-center gap-1">
                            <FaExclamationTriangle size={10} />
                            <span>{ui.watchOutTitle}</span>
                          </div>
                          <ul className="space-y-1">
                            {model.watchOuts[locale].map((w, i) => (
                              <li key={i} className="text-[11px] text-amber-950 leading-snug">
                                ! {w.replace(/\*\*/g, '')}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
                        {model.bestFor[locale]}
                      </div>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => toggleCompare(model.id)}
                      disabled={!inCompare && compareIds.length >= 3}
                      className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-colors ${
                        inCompare
                          ? 'bg-sky-600 border-sky-600 text-white'
                          : compareIds.length >= 3
                          ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                          : 'bg-white border-slate-300 text-slate-800 hover:border-sky-500'
                      }`}
                    >
                      {inCompare ? ui.inCompareBtn : ui.addCompareBtn}
                    </button>

                    <Link
                      href={`/${locale}/services/yacht-rental`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold transition-colors"
                    >
                      <span>{ui.rentCta}</span>
                      <FaArrowRight size={10} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-4">
            <p className="text-slate-500 font-medium">{ui.notFound}</p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-extrabold"
            >
              {ui.resetBtn}
            </button>
          </div>
        )}
      </section>

      {/* 3. Shipyard DNA Guide */}
      <section id="shipyard-dna" className="scroll-mt-24 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-indigo-700">
              <FaIndustry size={12} />
              <span>{ui.shipyardEyebrow}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {ui.shipyardTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium">{ui.shipyardDesc}</p>
          </div>

          <Link
            href={`/${locale}/yachting`}
            className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold transition-colors"
          >
            <FaCompass size={11} />
            <span>{ui.backToHubCta}</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {SHIPYARD_BRIEFS.map((yard) => (
            <div
              key={yard.brand}
              className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-800 text-[10px] font-extrabold">
                    {yard.dnaBadge[locale]}
                  </span>
                  <span className="text-[11px] font-bold text-slate-400">{yard.country}</span>
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 inline-flex items-center gap-2">
                  <FaAnchor size={12} className="text-sky-600" />
                  <span>{yard.brand}</span>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{yard.summary[locale]}</p>
              </div>
              <div className="pt-2.5 border-t border-slate-100 text-[11px] font-semibold text-sky-900">
                <span className="font-extrabold mr-1">{ui.signatureLabel}</span>
                {yard.signatureFeature[locale]}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
