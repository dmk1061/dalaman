"use client";

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import ContextualMonetizationBar from '@/app/components/ContextualMonetizationBar';
import {
  FaArrowRight,
  FaCalendarAlt,
  FaChevronDown,
  FaCloudRain,
  FaCompass,
  FaMoon,
  FaSuitcaseRolling,
  FaSun,
  FaTags,
  FaWater,
  FaWind,
} from 'react-icons/fa';
import {
  ACTIVITY_SEASON_GUIDES,
  CLIMATE_FAQS,
  FOUR_SEASONS_CARDS,
  MICROCLIMATE_ZONES,
  MONTHLY_CLIMATE_DATA,
  resolveClimateLocale,
  type ActivityGoalId,
  type LocaleCode,
} from '@/lib/climate-hub';

interface ClimateUiCopy {
  monthEyebrow: string;
  monthTitle: string;
  monthSubtitle: string;
  dayAirLabel: string;
  nightAirLabel: string;
  seaTempLabel: string;
  rainDaysLabel: string;
  daysUnit: string;
  priceTierLabel: string;
  packingLabel: string;
  chartAirLegend: string;
  chartSeaLegend: string;

  actEyebrow: string;
  actTitle: string;
  actSubtitle: string;
  filterAllGoals: string;
  bestMonthsPrefix: string;
  avoidPrefix: string;

  microEyebrow: string;
  microTitle: string;
  microSubtitle: string;
  characterLabel: string;
  bestWindowLabel: string;

  seasonsEyebrow: string;
  seasonsTitle: string;
  seasonsSubtitle: string;
  tipPrefix: string;

  faqTitle: string;
}

const UI_COPY: Record<LocaleCode, ClimateUiCopy> = {
  ru: {
    monthEyebrow: 'ИНТЕРАКТИВНЫЙ КАЛЕНДАРЬ • НОРМЫ MGM ПО МУГЛЕ',
    monthTitle: 'Погода и температура моря по месяцам (Январь — Декабрь)',
    monthSubtitle:
      'Нажмите на любой месяц на графике или в ленте, чтобы увидеть дневную/ночную температуру, прогрев воды, число дождливых дней, уровень цен и что положить в чемодан.',
    dayAirLabel: 'Воздух днём',
    nightAirLabel: 'Ночью',
    seaTempLabel: 'Вода в море',
    rainDaysLabel: 'Дней с дождём',
    daysUnit: 'дн.',
    priceTierLabel: 'Уровень цен на жильё',
    packingLabel: 'Что взять и на что обратить внимание:',
    chartAirLegend: 'Воздух днём (°C)',
    chartSeaLegend: 'Море (°C)',

    actEyebrow: 'ПОДБОР СЕЗОНА ПОД ВАШ ОТПУСК',
    actTitle: 'Когда лучше ехать под конкретную цель: пляж, треккинг, яхта или зимовка',
    actSubtitle:
      'В Даламане не бывает «единственного лучшего месяца» для всех сразу — выберите вашу задачу.',
    filterAllGoals: 'Все 6 сценариев',
    bestMonthsPrefix: 'Лучшее время:',
    avoidPrefix: 'Когда не стоит:',

    microEyebrow: 'ПОЧЕМУ ПОГОДА ОТЛИЧАЕТСЯ В ОДНОМ РЕГИОНЕ',
    microTitle: '5 микроклиматов побережья от Датчи до Каша',
    microSubtitle:
      'За 2 часа езды от полуострова Датча до Саклыкента влажность, ветер и температура вечером меняются кардинально.',
    characterLabel: 'Особенность:',
    bestWindowLabel: 'Оптимум:',

    seasonsEyebrow: 'ПРАКТИЧЕСКАЯ РАЗБИВКА ПО 4 СЕЗОНАМ',
    seasonsTitle: 'Весна, лето, бархатный сезон и зима: тактика комфортного отдыха',
    seasonsSubtitle:
      'Как спастись от августовского зноя +36 °C и что обязательно проверить при аренде квартиры на зиму.',
    tipPrefix: 'Совет:',

    faqTitle: 'Частые вопросы о климате, море, дождях и зимовке',
  },
  en: {
    monthEyebrow: 'INTERACTIVE CALENDAR • MGM PROVINCE AVERAGES',
    monthTitle: 'Month-by-Month Air & Sea Temperature Around Dalaman',
    monthSubtitle:
      'Tap any month bar or pill to inspect daytime highs, evening lows, swimming temperatures, rain frequency, hotel pricing tier, and smart packing tips.',
    dayAirLabel: 'Daytime High',
    nightAirLabel: 'Overnight Low',
    seaTempLabel: 'Sea Temp',
    rainDaysLabel: 'Rainy Days',
    daysUnit: 'days',
    priceTierLabel: 'Lodging Rate Tier',
    packingLabel: 'Packing & Local Reality:',
    chartAirLegend: 'Day Air (°C)',
    chartSeaLegend: 'Sea (°C)',

    actEyebrow: 'SEASON MATCHER BY TRIP STYLE',
    actTitle: 'When to Visit for Beaches, Hiking, Sailing, Kitesurfing or Wintering',
    actSubtitle:
      'Pick your main focus—May/October shine for almost everything, while April rules the Lycian Way and July/August belong to sea & canyons.',
    filterAllGoals: 'All 6 Activities',
    bestMonthsPrefix: 'Best months:',
    avoidPrefix: 'Avoid when:',

    microEyebrow: 'ONE COAST, FIVE CLIMATES',
    microTitle: '5 Coastal Microclimates From Datça to Kaş',
    microSubtitle:
      'Sheltered bays heat fast, fertile valleys turn muggier in summer, and Aegean meltemi headlands keep air crisp.',
    characterLabel: 'Signature:',
    bestWindowLabel: 'Prime window:',

    seasonsEyebrow: '4-SEASON FIELD GUIDE',
    seasonsTitle: 'Spring, Summer, Gold-Standard Autumn & Winter Realities',
    seasonsSubtitle:
      'Local strategies for outsmarting August afternoon heat and picking warm winter rentals.',
    tipPrefix: 'Insider tip:',

    faqTitle: 'Frequently Asked Questions About Coast Weather (2026)',
  },
  de: {
    monthEyebrow: 'INTERAKTIVER KLIMAPLANER • MGM-MESSWERTE',
    monthTitle: 'Luft- & Wassertemperaturen nach Monaten (Januar – Dezember)',
    monthSubtitle:
      'Klicken Sie auf einen Monat im Diagramm: Tages-/Nachtwerte, Meerestemperatur, Regentage, Preisniveau und Packliste auf einen Blick.',
    dayAirLabel: 'Tagestemperatur',
    nightAirLabel: 'Nachtwert',
    seaTempLabel: 'Wassertemperatur',
    rainDaysLabel: 'Regentage',
    daysUnit: 'Tage',
    priceTierLabel: 'Preisniveau',
    packingLabel: 'Ins Gepäck & vor Ort beachten:',
    chartAirLegend: 'Luft Tag (°C)',
    chartSeaLegend: 'Meer (°C)',

    actEyebrow: 'OPTIMALE REISEZEIT NACH INTERESSEN',
    actTitle: 'Wann reisen für Badeurlaub, Wandern, Segeln oder Überwintern?',
    actSubtitle:
      'Wählen Sie Ihren Schwerpunkt zwischen April-Blüte, Hochsommer-Buchten und Goldenem Oktober.',
    filterAllGoals: 'Alle 6 Reisearten',
    bestMonthsPrefix: 'Beste Monate:',
    avoidPrefix: 'Ungünstig:',

    microEyebrow: 'LOKALE WETTERUNTERSCHIEDE',
    microTitle: '5 Mikroklimata von Datça bis Kaş',
    microSubtitle:
      'Zwischen dem trockenen Meltemi auf Datça, geschützten Lagunen und grünen Tälern liegen spürbare Unterschiede.',
    characterLabel: 'Besonderheit:',
    bestWindowLabel: 'Optimal:',

    seasonsEyebrow: '4 JAHRESZEITEN IM DETAIL',
    seasonsTitle: 'Frühling, Hochsommer, Goldener Herbst & milder Winter',
    seasonsSubtitle:
      'Wie Sie im August die Mittagshitze umgehen und worauf Überwinterer bei der Heizung achten müssen.',
    tipPrefix: 'Praxis-Tipp:',

    faqTitle: 'Häufige Fragen zu Klima, Badesaison & Winterregen',
  },
  tr: {
    monthEyebrow: 'ETKİLEŞİMLİ TAKVİM • MGM MUĞLA ORTALAMALARI',
    monthTitle: 'Aylara Göre Hava, Deniz Suyu Sıcaklığı ve Yağış Takvimi',
    monthSubtitle:
      'Grafikten veya listeden istediğiniz ayı seçerek gündüz/gece sıcaklıklarını, deniz suyunu, yağışlı gün sayısını ve bütçe yoğunluğunu inceleyin.',
    dayAirLabel: 'Gündüz Hava',
    nightAirLabel: 'Gece',
    seaTempLabel: 'Deniz Suyu',
    rainDaysLabel: 'Yağışlı Gün',
    daysUnit: 'gün',
    priceTierLabel: 'Konaklama Fiyat Seviyesi',
    packingLabel: 'Yanınıza Almanız Gerekenler & İpucu:',
    chartAirLegend: 'Gündüz Hava (°C)',
    chartSeaLegend: 'Deniz (°C)',

    actEyebrow: 'TATİL AMACINA GÖRE SEZON SEÇİMİ',
    actTitle: 'Deniz, Yürüyüş, Yatçılık, Kitesurf veya Kışlama İçin En İyi Aylar',
    actSubtitle:
      'Likya Yolu yürüyüşü için Nisan, en sakin deniz keyfi için Eylül–Ekim, kitesurf ve rüzgâr için yaz ayları öne çıkar.',
    filterAllGoals: 'Tüm 6 Senaryo',
    bestMonthsPrefix: 'En iyi dönem:',
    avoidPrefix: 'Kaçının:',

    microEyebrow: 'AYNI KIYIDA BEŞ FARKLI İKLİM',
    microTitle: 'Datça’dan Kaş’a 5 Kıyı Mikroiklimi',
    microSubtitle:
      'Meltem alan yarımadalar, kapalı ılık koylar, bereketli nehir ovaları ve +9 °C kanyon suları aynı rotada birleşir.',
    characterLabel: 'Karakter:',
    bestWindowLabel: 'İdeal dönem:',

    seasonsEyebrow: '4 MEVSİM REHBERİ',
    seasonsTitle: 'İlkbahar, Yaz, Sarı Yaz ve Kış Pratikleri',
    seasonsSubtitle:
      'Ağustos öğle sıcağından kaçış taktikleri ve kış konaklamasında ısıtma kontrolü.',
    tipPrefix: 'Yerel ipucu:',

    faqTitle: 'İklim, Deniz Sıcaklığı ve Kış Yağışları Hakkında Sorular',
  },
};

export default function ClimateClient({ locale: rawLocale }: { locale: string }) {
  const locale = resolveClimateLocale(rawLocale);
  const t = UI_COPY[locale];

  // Default to September/October gold standard (index 9 = September)
  const [selectedMonth, setSelectedMonth] = useState<number>(9);
  const [goalFilter, setGoalFilter] = useState<'all' | ActivityGoalId>('all');
  const [openFaqId, setOpenFaqId] = useState<string>(
    CLIMATE_FAQS[0]?.id || 'faq-best-2-weeks'
  );

  const activeMonthData = useMemo(
    () =>
      MONTHLY_CLIMATE_DATA.find((m) => m.monthIndex === selectedMonth) ||
      MONTHLY_CLIMATE_DATA[8],
    [selectedMonth]
  );

  const visibleActivities = useMemo(() => {
    if (goalFilter === 'all') return ACTIVITY_SEASON_GUIDES;
    return ACTIVITY_SEASON_GUIDES.filter((a) => a.id === goalFilter);
  }, [goalFilter]);

  return (
    <div className="space-y-12 md:space-y-16">
      {/* ===================================================================== */}
      {/* 1. 12-MONTH INTERACTIVE CLIMATE EXPLORER & BAR CHART                  */}
      {/* ===================================================================== */}
      <section
        id="month-explorer"
        className="scroll-mt-24 bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-6"
      >
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-700 block">
            {t.monthEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            <FaCalendarAlt className="text-cyan-600 flex-shrink-0" size={22} />
            <span>{t.monthTitle}</span>
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.monthSubtitle}</p>
        </div>

        {/* Interactive 12-Month Temperature Chart */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-end gap-4 text-xs font-bold text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-amber-400" />
              {t.chartAirLegend}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-cyan-500" />
              {t.chartSeaLegend}
            </span>
          </div>

          <div className="grid grid-cols-6 sm:grid-cols-12 gap-2 items-end pt-2">
            {MONTHLY_CLIMATE_DATA.map((m) => {
              const active = m.monthIndex === selectedMonth;
              const airHeightPct = Math.round((m.dayTempC / 38) * 100);
              const seaHeightPct = Math.round((m.seaTempC / 38) * 100);
              return (
                <button
                  key={m.monthIndex}
                  type="button"
                  onClick={() => setSelectedMonth(m.monthIndex)}
                  className={`flex flex-col items-center gap-1.5 p-2 rounded-xl border transition-all ${
                    active
                      ? 'bg-cyan-600 text-white border-cyan-600 shadow-md scale-[1.03]'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-cyan-50'
                  }`}
                >
                  <div className="text-[10px] font-extrabold">
                    {m.dayTempC}° / <span className={active ? 'text-cyan-100' : 'text-cyan-700'}>{m.seaTempC}°</span>
                  </div>
                  <div className="w-full h-24 flex items-end justify-center gap-1 px-1">
                    <div
                      style={{ height: `${airHeightPct}%` }}
                      className="w-2.5 rounded-t bg-amber-400"
                    />
                    <div
                      style={{ height: `${seaHeightPct}%` }}
                      className="w-2.5 rounded-t bg-cyan-500"
                    />
                  </div>
                  <span className="text-xs font-extrabold">{m.shortLabel[locale]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Month Detail Card */}
        <div className="rounded-3xl bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 border border-sky-200/80 text-slate-900 p-6 md:p-7 space-y-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-200/80 pb-4">
            <div>
              <h3 className="text-2xl font-extrabold text-slate-900">{activeMonthData.fullName[locale]}</h3>
              <p className="text-xs sm:text-sm text-cyan-800 font-medium mt-1">{activeMonthData.vibe[locale]}</p>
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-extrabold">
              {t.priceTierLabel}: {activeMonthData.priceTier[locale]}
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-1 shadow-sm">
              <div className="text-[11px] font-bold text-amber-600 flex items-center gap-1.5">
                <FaSun size={12} />
                <span>{t.dayAirLabel}</span>
              </div>
              <div className="text-2xl font-extrabold text-slate-900">+{activeMonthData.dayTempC} °C</div>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-1 shadow-sm">
              <div className="text-[11px] font-bold text-indigo-600 flex items-center gap-1.5">
                <FaMoon size={11} />
                <span>{t.nightAirLabel}</span>
              </div>
              <div className="text-2xl font-extrabold text-slate-900">+{activeMonthData.nightTempC} °C</div>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-1 shadow-sm">
              <div className="text-[11px] font-bold text-cyan-700 flex items-center gap-1.5">
                <FaWater size={12} />
                <span>{t.seaTempLabel}</span>
              </div>
              <div className="text-2xl font-extrabold text-slate-900">+{activeMonthData.seaTempC} °C</div>
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-1 shadow-sm">
              <div className="text-[11px] font-bold text-sky-700 flex items-center gap-1.5">
                <FaCloudRain size={12} />
                <span>{t.rainDaysLabel}</span>
              </div>
              <div className="text-2xl font-extrabold text-slate-900">
                ~{activeMonthData.rainDays} {t.daysUnit}
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-emerald-50/80 border border-emerald-200 p-4 flex items-start gap-3 text-xs sm:text-sm">
            <FaSuitcaseRolling className="text-emerald-600 mt-0.5 flex-shrink-0" size={16} />
            <div>
              <strong className="text-emerald-900">{t.packingLabel}</strong>{' '}
              <span className="text-slate-700">{activeMonthData.packingTip[locale]}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. ACTIVITY SEASON MATCHER                                            */}
      {/* ===================================================================== */}
      <section id="activity-matcher" className="scroll-mt-24 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700 block">
              {t.actEyebrow}
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
              <FaCompass className="text-emerald-600 flex-shrink-0" size={22} />
              <span>{t.actTitle}</span>
            </h2>
            <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.actSubtitle}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setGoalFilter('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-colors ${
                goalFilter === 'all'
                  ? 'bg-cyan-600 text-white border-cyan-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {t.filterAllGoals}
            </button>
            {ACTIVITY_SEASON_GUIDES.map((g) => {
              const active = goalFilter === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGoalFilter(g.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-colors ${
                    active
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {g.badge[locale]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {visibleActivities.map((act) => (
            <article
              key={act.id}
              className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-extrabold uppercase">
                  {act.badge[locale]}
                </span>
                <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                  {act.title[locale]}
                </h3>
                <div className="space-y-1.5 text-xs">
                  <div className="rounded-xl bg-emerald-50/70 border border-emerald-100 px-3 py-2 text-emerald-950">
                    <strong>{t.bestMonthsPrefix}</strong> {act.bestMonthsLabel[locale]}
                  </div>
                  <div className="rounded-xl bg-amber-50/70 border border-amber-100 px-3 py-2 text-amber-950">
                    <strong>{t.avoidPrefix}</strong> {act.avoidLabel[locale]}
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{act.description[locale]}</p>
              </div>

              <Link
                href={`/${locale}${act.linkHref}`}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-cyan-700 hover:text-cyan-800 pt-2 border-t border-slate-100"
              >
                <span>{act.linkLabel[locale]}</span>
                <FaArrowRight size={10} />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3. 5 COASTAL MICROCLIMATES                                            */}
      {/* ===================================================================== */}
      <section
        id="microclimates"
        className="scroll-mt-24 bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-6"
      >
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-sky-700 block">
            {t.microEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            <FaWind className="text-sky-600 flex-shrink-0" size={22} />
            <span>{t.microTitle}</span>
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.microSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {MICROCLIMATE_ZONES.map((zone) => (
            <div
              key={zone.id}
              className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 space-y-2.5"
            >
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-sky-700">
                {zone.code}
              </span>
              <h3 className="text-base font-extrabold text-slate-900">{zone.name[locale]}</h3>
              <div className="text-xs space-y-1">
                <p className="text-slate-700">
                  <strong className="text-slate-900">{t.characterLabel}</strong>{' '}
                  {zone.climateCharacter[locale]}
                </p>
                <p className="text-emerald-800 font-bold">
                  <strong>{t.bestWindowLabel}</strong> {zone.bestMonths[locale]}
                </p>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pt-1">{zone.note[locale]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 4. 4 SEASONS PLAYBOOK                                                 */}
      {/* ===================================================================== */}
      <section id="seasons-playbook" className="scroll-mt-24 space-y-6">
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-700 block">
            {t.seasonsEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.seasonsTitle}
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.seasonsSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {FOUR_SEASONS_CARDS.map((card) => (
            <div
              key={card.id}
              className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-cyan-600 text-white text-[10px] font-extrabold uppercase">
                    {card.monthsBadge[locale]}
                  </span>
                  <span className="text-xs font-extrabold text-cyan-700">
                    {card.tempsSummary[locale]}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">{card.title[locale]}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {card.highlights[locale]}
                </p>
              </div>

              <div className="rounded-xl bg-amber-50/80 border border-amber-200 px-3.5 py-2.5 text-xs text-amber-950 leading-relaxed">
                <strong>{t.tipPrefix}</strong> {card.insiderTip[locale]}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 5. FAQ ACCORDION & BUDGET CROSS-LINK                                  */}
      {/* ===================================================================== */}
      <section
        id="climate-faq"
        className="scroll-mt-24 bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900">{t.faqTitle}</h2>
          <Link
            href={`/${locale}/articles/travel-budget-and-money-saving-tips`}
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-cyan-700 hover:underline"
          >
            <FaTags size={12} />
            <span>{locale === 'ru' ? 'Как сезон влияет на бюджет 2026 →' : 'Season Pricing Impact →'}</span>
          </Link>
        </div>

        <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden">
          {CLIMATE_FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div key={faq.id} className="bg-white">
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors"
                >
                  <span className="text-sm font-extrabold text-slate-900">
                    {faq.question[locale]}
                  </span>
                  <FaChevronDown
                    size={13}
                    className={`text-slate-400 flex-shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-cyan-700' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3 bg-slate-50/40">
                    {faq.answer[locale]}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <ContextualMonetizationBar locale={locale} preset="climate" />
    </div>
  );
}
