"use client";

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  FaArrowRight,
  FaBed,
  FaBus,
  FaCalculator,
  FaCalendarAlt,
  FaCar,
  FaCheckCircle,
  FaChevronDown,
  FaCoins,
  FaCompass,
  FaExclamationTriangle,
  FaExternalLinkAlt,
  FaFish,
  FaLightbulb,
  FaMapMarkedAlt,
  FaMoneyBillWave,
  FaShieldAlt,
  FaShoppingBasket,
  FaTags,
  FaUmbrellaBeach,
  FaUtensils,
} from 'react-icons/fa';
import {
  ACTIVITY_OPTIONS,
  BUDGET_FAQS,
  FOOD_OPTIONS,
  LODGING_OPTIONS,
  MARKET_FOOD_CARDS,
  MARKET_PRICE_ROWS,
  PRICE_CATALOG_ITEMS,
  RESORT_BUDGET_TIERS,
  SAMPLE_MARKET_DAY_MEALS,
  SAVING_PLAYBOOK,
  SEASON_OPTIONS,
  TRANSIT_OPTIONS,
  WEEKLY_PAZAR_QUICK_LIST,
  resolveBudgetLocale,
  type ActivityStyleId,
  type FoodStyleId,
  type LocaleCode,
  type LodgingTierId,
  type MarketPriceGroup,
  type PriceCatalogCategory,
  type SeasonId,
  type TransitStyleId,
} from '@/lib/budget-hub';
import {
  AFFILIATE_LINK_REL,
  getAiraloTurkeyUrl,
  getLocalrentUrl,
} from '@/lib/affiliates';

// SOURCE [29.11.2026]: Резервные базовые курсы EUR (TRY / USD / RUB) при офлайн-загрузке (URL: https://open.er-api.com/v6/latest/EUR)
const FALLBACK_EUR_RATES = {
  TRY: 40,
  USD: 1.06,
  RUB: 105,
};

interface BudgetUiCopy {
  calcEyebrow: string;
  calcTitle: string;
  calcSubtitle: string;
  daysLabel: string;
  travelersLabel: string;
  seasonLabel: string;
  lodgingLabel: string;
  foodLabel: string;
  transitLabel: string;
  activityLabel: string;
  dailyPerPersonTitle: string;
  tripTotalTitle: string;
  exclFlightsNote: string;
  fxRatePrefix: string;
  fxLive: string;
  fxFallback: string;
  breakdownTitle: string;
  catHousing: string;
  catFood: string;
  catTransit: string;
  catActivity: string;
  marketSavingsTip: (savedEur: number) => string;

  marketEyebrow: string;
  marketTitle: string;
  marketSubtitle: string;
  photoCreditLabel: string;
  marketPricesTitle: string;
  filterAllMarket: string;
  filterEatMarket: string;
  filterBasket: string;
  filterDiscounter: string;
  colMarketItem: string;
  colMarketUnit: string;
  colMarketTry: string;
  colMarketEur: string;
  colMarketNote: string;
  sampleDayTitle: string;
  sampleDayBadge: string;
  sampleDaySubtotal: string;
  sampleDayComparison: string;
  weeklyCalendarTitle: string;
  openFullMarketsBtn: string;
  openFullGastroBtn: string;

  catalogEyebrow: string;
  catalogTitle: string;
  catalogSubtitle: string;
  tabLodging: string;
  tabFood: string;
  tabTransport: string;
  tabActivities: string;
  tabHidden: string;
  colItem: string;
  colPrice: string;
  colDetails: string;

  resortsEyebrow: string;
  resortsTitle: string;
  resortsSubtitle: string;
  housingPrefix: string;
  foodPrefix: string;
  bestForPrefix: string;
  openResortBtn: string;

  playbookEyebrow: string;
  playbookTitle: string;
  playbookSubtitle: string;
  savingsColTitle: string;
  trapsColTitle: string;
  usefulToolsTitle: string;
  btnEsim: string;
  btnCars: string;
  btnTransfers: string;
  btnCurrency: string;

  faqEyebrow: string;
  faqTitle: string;
}

const UI_COPY: Record<LocaleCode, BudgetUiCopy> = {
  ru: {
    calcEyebrow: 'ИНТЕРАКТИВНЫЙ КАЛЬКУЛЯТОР ПОЕЗДКИ • СЕЗОН 2026',
    calcTitle: 'Конструктор сметы: сколько закладывать в день и на весь отпуск',
    calcSubtitle:
      'Переключайте жильё, формат питания (от рынков и локант до ресторанов у марин), транспорт и сезон — смета автоматически пересчитается в EUR, TRY, USD и RUB.',
    daysLabel: 'Длительность (ночей / дней):',
    travelersLabel: 'Путешественников:',
    seasonLabel: '1. Сезон поездки:',
    lodgingLabel: '2. Жильё (доля на 1 чел. при 2-местном размещении):',
    foodLabel: '3. Как планируете питаться:',
    transitLabel: '4. Передвижение по побережью:',
    activityLabel: '5. Пляжи, музеи и активности:',
    dailyPerPersonTitle: 'На 1 человека в день (без перелёта)',
    tripTotalTitle: 'Итого за всю поездку на группу',
    exclFlightsNote: 'Ориентир без учёта авиабилетов',
    fxRatePrefix: 'Курс расчёта: 1 € ≈',
    fxLive: 'живой курс',
    fxFallback: 'ориентир',
    breakdownTitle: 'Структура дневного бюджета:',
    catHousing: 'Жильё',
    catFood: 'Питание',
    catTransit: 'Транспорт',
    catActivity: 'Пляжи и досуг',
    marketSavingsTip: (savedEur) =>
      `Если питаться через рынки (Pazar), палатки гёзлеме и локанты вместо ежедневных кафе/ресторанов, вы сэкономите около ~€${savedEur} за всю поездку на группу.`,

    marketEyebrow: 'ГЛАВНЫЙ СЕКРЕТ ЭКОНОМИИ • ВКУСНО И НЕДОРОГО НА РЫНКАХ',
    marketTitle: 'Еда на рынках (Pazar), Рыбном рынке Фетхие и в локантах: реальные цены 2026',
    marketSubtitle:
      'В Турции рынок (Halk Pazarı) — это не просто овощи в пакет, а полноценная гастрономия без наценки первой линии: горячие лепёшки гёзлеме прямо с саджа за 70–150 ₺, стакан чая за 10–25 ₺, свежайший сыр на пробу и ужин с рыбой по весу.',
    photoCreditLabel: 'Фото:',
    marketPricesTitle: 'Шпаргалка реальных цен на рынке и в дискаунтерах (2026)',
    filterAllMarket: 'Все позиции (14)',
    filterEatMarket: 'Перекус и еда на рынке',
    filterBasket: 'Овощи, фрукты и сыр с Pazar',
    filterDiscounter: 'Вода и база в BİM / A101 / Şok',
    colMarketItem: 'Продукт или блюдо',
    colMarketUnit: 'Порция / вес',
    colMarketTry: 'Цена в лирах (₺)',
    colMarketEur: 'В евро (~€)',
    colMarketNote: 'Совет покупателя',
    sampleDayTitle: 'Наглядный пример: сытный день на 2 человек через рынок и локанту',
    sampleDayBadge: 'Итого ~23–26 € на двоих (~950–1 060 ₺)',
    sampleDaySubtotal: '~12–13 € с человека в день за 3 полноценных приёма пищи!',
    sampleDayComparison: 'Для сравнения: аналогичный день в кафе и ресторанах набережной обойдётся в 90–135 € на двоих.',
    weeklyCalendarTitle: 'Когда ехать за дешёвыми продуктами и гёзлеме (дни базаров Пн–Вс)',
    openFullMarketsBtn: '3D-карта и календарь 16 рынков →',
    openFullGastroBtn: 'Гид по локантам и Рыбному рынку →',

    catalogEyebrow: 'СВОДНЫЙ ПРЕЙСКУРАНТ 2026 · БЕЗ МИФОВ',
    catalogTitle: 'Сколько стоят отели, транспорт, еда, музеи и связь в регионе',
    catalogSubtitle:
      'Все суммы согласованы с актуальными тарифами MUTTAŞ, UKOME, такси DLM, тоннелем Гёджек и официальным прайсом muze.gov.tr.',
    tabLodging: 'Жильё',
    tabFood: 'Еда и напитки',
    tabTransport: 'Транспорт и авто',
    tabActivities: 'Пляжи и музеи',
    tabHidden: 'Связь и комиссии',
    colItem: 'Статья расходов',
    colPrice: 'Ориентир 2026',
    colDetails: 'Нюансы и где искать лучшую цену',

    resortsEyebrow: 'ГЕОГРАФИЯ ЦЕН ОТ ДАТЧИ ДО КАША',
    resortsTitle: 'Где отдых дешевле, а где дороже: сравнение 6 курортов',
    resortsSubtitle:
      'На одном и том же побережье разница в чеке между Даламаном / Дальяном и Гёджеком / Калканом достигает 2–3 раз.',
    housingPrefix: 'Жильё:',
    foodPrefix: 'Питание:',
    bestForPrefix: 'Идеально для:',
    openResortBtn: 'Открыть гид курорта →',

    playbookEyebrow: 'ПРОФЕССИОНАЛЬНАЯ ОПТИМИЗАЦИЯ',
    playbookTitle: '6 рабочих способов сэкономить 30–40% и 2 дорогие ловушки',
    playbookSubtitle:
      'Что действительно снижает бюджет без потери качества моря и впечатлений — и на чём туристы чаще всего переплачивают впустую.',
    savingsColTitle: 'Как экономить с умом',
    trapsColTitle: 'Где теряют деньги впустую',
    usefulToolsTitle: 'Полезные инструменты портала для экономии перед поездкой',
    btnEsim: 'eSIM Airalo до вылета',
    btnCars: 'Авто на Localrent',
    btnTransfers: 'Калькулятор трансфера',
    btnCurrency: 'Обмен валюты и ATM',

    faqEyebrow: 'ОТВЕТЫ НА ЧАСТЫЕ ВОПРОСЫ',
    faqTitle: 'Вопросы про цены, рынки, наличные, алкоголь и MuseumPass',
  },
  en: {
    calcEyebrow: 'INTERACTIVE TRIP COST BUILDER • 2026 SEASON',
    calcTitle: 'Build Your Realistic Daily & Weekly Dalaman Coast Budget',
    calcSubtitle:
      'Mix and match your lodging tier, food style (from weekly markets & lokantas to marina decks), transit mode, and season—updated live across EUR, TRY, USD, and RUB.',
    daysLabel: 'Trip length (days / nights):',
    travelersLabel: 'Travelers:',
    seasonLabel: '1. Travel Season:',
    lodgingLabel: '2. Lodging (1/2 share of double room):',
    foodLabel: '3. Dining Style:',
    transitLabel: '4. Getting Around:',
    activityLabel: '5. Beaches, Ruins & Boat Trips:',
    dailyPerPersonTitle: 'Daily Cost Per Person (Excl. Flights)',
    tripTotalTitle: 'Estimated Trip Total (Whole Group)',
    exclFlightsNote: 'Excludes international flights',
    fxRatePrefix: 'Reference rate: €1 ≈',
    fxLive: 'live FX',
    fxFallback: 'baseline FX',
    breakdownTitle: 'Daily Share Breakdown:',
    catHousing: 'Lodging',
    catFood: 'Food',
    catTransit: 'Transit',
    catActivity: 'Activities',
    marketSavingsTip: (savedEur) =>
      `Choosing weekly Pazars, market gözleme tents & lokantas instead of daily tourist cafés saves ~€${savedEur} across your trip.`,

    marketEyebrow: 'THE BIGGEST MONEY SAVER • EAT WELL AT LOCAL MARKETS',
    marketTitle: 'Eating at Weekly Pazars, Fethiye Fish Market & Lokantas: 2026 Prices',
    marketSubtitle:
      'Turkish farmers’ markets (Halk Pazarı) aren’t just for groceries—they offer hot griddled gözleme for 70–150 ₺ (~€1.8–3.8), brewed çay for 10–25 ₺, free cheese tastings, and pick-and-grill seafood without marina markups.',
    photoCreditLabel: 'Photo:',
    marketPricesTitle: 'Verified 2026 Market & Discounter Price Cheat Sheet',
    filterAllMarket: 'All Items (14)',
    filterEatMarket: 'Hot Market Street Food',
    filterBasket: 'Pazar Produce & Cheese',
    filterDiscounter: 'Water & BİM / A101 Basics',
    colMarketItem: 'Item or Dish',
    colMarketUnit: 'Serving / Weight',
    colMarketTry: 'Lira Price (₺)',
    colMarketEur: 'Euro (~€)',
    colMarketNote: 'Insider Note',
    sampleDayTitle: 'Sample Day For 2 People Eating Via Markets & Backstreet Lokantas',
    sampleDayBadge: 'Total ~€23–26 for 2 adults (~950–1,060 ₺)',
    sampleDaySubtotal: 'Only ~€12–13 per person/day for 3 full, fresh meals!',
    sampleDayComparison: 'Comparison: an identical day along front-row cafés and harbor restaurants averages €90–135 for two.',
    weeklyCalendarTitle: 'Which Town Has the Cheap Pazar Each Day (Mon–Sun)',
    openFullMarketsBtn: 'Full 3D Map of 16 Coast Markets →',
    openFullGastroBtn: 'Lokantas & Fish Market Guide →',

    catalogEyebrow: 'COMPLETE 2026 BENCHMARKS · ZERO GUESSWORK',
    catalogTitle: 'Verified Coast Costs: Lodging, Transit, Food, Ruins & Data',
    catalogSubtitle:
      'Cross-checked against 2026 MUTTAŞ coach fares, UKOME taxi meters, DLM fixed cab boards, the 75 ₺ Göcek Tunnel, and muze.gov.tr museum tickets.',
    tabLodging: 'Lodging',
    tabFood: 'Food & Drink',
    tabTransport: 'Transit & Cars',
    tabActivities: 'Beaches & Ruins',
    tabHidden: 'SIM, ATMs & Fees',
    colItem: 'Category / Service',
    colPrice: '2026 Range',
    colDetails: 'Practical Context & Best Value',

    resortsEyebrow: 'PRICES ACROSS THE COAST',
    resortsTitle: 'Budget-Friendly vs Upscale Bases: 6 Sub-Regions Compared',
    resortsSubtitle:
      'Within 90 minutes of Dalaman Airport, daily living costs vary by 2–3× between Dalaman/Dalyan and Göcek/Kalkan.',
    housingPrefix: 'Lodging:',
    foodPrefix: 'Food:',
    bestForPrefix: 'Best for:',
    openResortBtn: 'Open Resort Guide →',

    playbookEyebrow: 'SMART OPTIMIZATION',
    playbookTitle: '6 Proven Ways to Cut Costs 30–40% & 2 Costly Traps to Dodge',
    playbookSubtitle:
      'Keep full beach comfort and boat days while dodging airport SIM markups, ATM conversion fees, and boardwalk menus.',
    savingsColTitle: 'Smart Local Habits',
    trapsColTitle: 'Costly Tourist Traps',
    usefulToolsTitle: 'Portal Tools to Lock Lower Rates Before Flying',
    btnEsim: 'Airalo eSIM Before Flight',
    btnCars: 'Localrent Car Deals',
    btnTransfers: 'Portal Transfer Calculator',
    btnCurrency: 'Currency & ATM Guide',

    faqEyebrow: 'FREQUENT QUESTIONS',
    faqTitle: 'Answers on Market Meals, Cash vs Card, Excise Taxes & MuseumPass',
  },
  de: {
    calcEyebrow: 'INTERAKTIVER BUDGET-RECHNER • SAISON 2026',
    calcTitle: 'Urlaubsbudget rund um Dalaman realistisch kalkulieren',
    calcSubtitle:
      'Kombinieren Sie Unterkunft, Essensstil (vom Wochenmarkt & Lokanta bis Marina), Transport und Saison — mit Live-Umrechnung in EUR, TRY, USD und RUB.',
    daysLabel: 'Reisedauer (Tage / Nächte):',
    travelersLabel: 'Personen:',
    seasonLabel: '1. Reisezeit:',
    lodgingLabel: '2. Unterkunft (Anteil p. P. im DZ):',
    foodLabel: '3. Verpflegung:',
    transitLabel: '4. Mobilität vor Ort:',
    activityLabel: '5. Strände, Ruinen & Ausflüge:',
    dailyPerPersonTitle: 'Pro Person & Tag (ohne Flug)',
    tripTotalTitle: 'Geschätzte Gesamtkosten (Gruppe)',
    exclFlightsNote: 'Ohne internationale Flüge',
    fxRatePrefix: 'Richtkurs: 1 € ≈',
    fxLive: 'Live-Kurs',
    fxFallback: 'Basiskurs',
    breakdownTitle: 'Verteilung pro Tag:',
    catHousing: 'Unterkunft',
    catFood: 'Verpflegung',
    catTransit: 'Transport',
    catActivity: 'Freizeit',
    marketSavingsTip: (savedEur) =>
      `Wer statt täglicher Touristenlokale auf Wochenmärkte, Gözleme-Stände und Lokantas setzt, spart auf dieser Reise ca. ~€${savedEur}.`,

    marketEyebrow: 'DER BESTE SPAR-HEBEL • GÜNSTIG & FRISCH AUF MÄRKTEN ESSEN',
    marketTitle: 'Essen auf Wochenmärkten (Pazar), Fischmarkt & in Lokantas: Preise 2026',
    marketSubtitle:
      'Türkische Bauernmärkte liefern weit mehr als Obst fürs Apartment: frisch gebackenes Gözleme kostet am Stand nur 70–150 ₺ (~1,8–3,8 €), ein Glas Tee 10–25 ₺, und auf dem Fischmarkt in Fethiye wird Ihr Fang für 150–300 ₺ gegrillt.',
    photoCreditLabel: 'Foto:',
    marketPricesTitle: 'Konkrete Markt- & Discounter-Preise (2026)',
    filterAllMarket: 'Alle 14 Einträge',
    filterEatMarket: 'Warmes Markt-Essen',
    filterBasket: 'Obst, Gemüse & Käse (Pazar)',
    filterDiscounter: 'Wasser & Basis bei BİM / A101',
    colMarketItem: 'Produkt / Gericht',
    colMarketUnit: 'Menge',
    colMarketTry: 'Preis in Lira (₺)',
    colMarketEur: 'Ca. in Euro (€)',
    colMarketNote: 'Praxistipp',
    sampleDayTitle: 'Rechenbeispiel: Ein voller Tag für 2 Personen über Markt & Lokanta',
    sampleDayBadge: 'Gesamt ca. 23–26 € für 2 Personen (~950–1.060 ₺)',
    sampleDaySubtotal: 'Nur ~12–13 € pro Person & Tag für 3 frische Mahlzeiten!',
    sampleDayComparison: 'Zum Vergleich: Ein Tag in Strandclubs und Hafenrestaurants liegt leicht bei 90–135 € zu zweit.',
    weeklyCalendarTitle: 'Wochenmarkt-Kurzplan nach Wochentagen (Mo–So)',
    openFullMarketsBtn: '3D-Karte aller 16 Märkte öffnen →',
    openFullGastroBtn: 'Lokanta- & Fischmarkt-Guide →',

    catalogEyebrow: 'PREISKATALOG 2026 · TRANSPARENT & AKTUELL',
    catalogTitle: 'Alle Kosten im Überblick: Hotels, Busse, Essen, Ruinen & SIM',
    catalogSubtitle:
      'Abgestimmt auf die aktuellen MUTTAŞ-, UKOME-, DLM-Taxi- und muze.gov.tr-Eintrittspreise sowie den 75-₺-Göcek-Tunnel.',
    tabLodging: 'Unterkunft',
    tabFood: 'Essen & Trinken',
    tabTransport: 'Transport & Auto',
    tabActivities: 'Strände & Museen',
    tabHidden: 'SIM, Geld & Gebühren',
    colItem: 'Posten / Leistung',
    colPrice: 'Richtwert 2026',
    colDetails: 'Details & Spartrick',

    resortsEyebrow: 'PREISNIVEAU NACH ORTEN',
    resortsTitle: 'Wo es günstig ist — und wo es teuer wird: 6 Orte im Vergleich',
    resortsSubtitle:
      'Zwischen Dalaman/Dalyan und den Yacht-Zentren Göcek/Kalkan liegen beim Tagesbudget oft Faktor 2 bis 3.',
    housingPrefix: 'Unterkunft:',
    foodPrefix: 'Essen:',
    bestForPrefix: 'Ideal für:',
    openResortBtn: 'Zum Orts-Guide →',

    playbookEyebrow: 'SMARTE STRATEGIEN',
    playbookTitle: '6 echte Wege zu 30–40 % Ersparnis & 2 klassische Kostenfallen',
    playbookSubtitle:
      'Genießen Sie Meer, Märkte und Ausflüge ohne unnötige Aufschläge am Flughafen-SIM-Stand oder Geldautomaten.',
    savingsColTitle: 'Clever sparen',
    trapsColTitle: 'Teure Kostenfallen',
    usefulToolsTitle: 'Nützliche Portal-Tools vor der Abreise',
    btnEsim: 'Airalo eSIM vor Abflug',
    btnCars: 'Localrent Mietwagen',
    btnTransfers: 'Portal Transfer-Rechner',
    btnCurrency: 'Geld & Automaten-Guide',

    faqEyebrow: 'HÄUFIGE FRAGEN',
    faqTitle: 'Antworten zu Markt-Essen, Bargeld, Alkoholsteuer & MuseumPass',
  },
  tr: {
    calcEyebrow: 'ETKİLEŞİMLİ BÜTÇE PLANLAYICI • 2026 SEZONU',
    calcTitle: 'Günlük ve Haftalık Dalaman Tatil Bütçenizi Hesaplayın',
    calcSubtitle:
      'Konaklama tipi, beslenme tarzı (semt pazarı + lokanta veya marina restoranları), ulaşım ve sezonu seçin; sistem tutarı EUR, TRY, USD ve RUB olarak hesaplasın.',
    daysLabel: 'Tatil süresi (gün):',
    travelersLabel: 'Kişi sayısı:',
    seasonLabel: '1. Sezon:',
    lodgingLabel: '2. Konaklama (2 kişilik odada 1 kişi payı):',
    foodLabel: '3. Yeme-İçme Tarzı:',
    transitLabel: '4. Bölge İçi Ulaşım:',
    activityLabel: '5. Plaj, Ören Yeri ve Aktivite:',
    dailyPerPersonTitle: 'Kişi Başı Günlük Maliyet (Uçak Hariç)',
    tripTotalTitle: 'Toplam Tatil Bütçesi (Tüm Grup)',
    exclFlightsNote: 'Uçak biletleri hariçtir',
    fxRatePrefix: 'Referans kur: 1 € ≈',
    fxLive: 'canlı kur',
    fxFallback: 'baz kur',
    breakdownTitle: 'Günlük Dağılım:',
    catHousing: 'Konaklama',
    catFood: 'Yeme-İçme',
    catTransit: 'Ulaşım',
    catActivity: 'Aktivite',
    marketSavingsTip: (savedEur) =>
      `Her öğün sahil kafeleri yerine semt pazarları, gözleme çadırları ve esnaf lokantalarını seçerek bu tatilde yaklaşık ~€${savedEur} tasarruf edebilirsiniz.`,

    marketEyebrow: 'EN AKILLI TASARRUF • PAZARLARDA TAZE VE UCUZ BESLENME',
    marketTitle: 'Semt Pazarlarında, Balık Pazarında ve Lokantalarda Yemek: 2026 Fiyatları',
    marketSubtitle:
      'Türkiye’de semt pazarı sadece sebze-meyve alışverişi değildir: pazarda sacda pişen sıcacık gözleme 70–150 ₺, bir bardak çay 10–25 ₺, tadımlık köy peyniri doğrudan üreticiden ve Fethiye Balık Pazarı’nda seç-pişirt balık çok daha hesaplıdır.',
    photoCreditLabel: 'Fotoğraf:',
    marketPricesTitle: '2026 Pazar ve İndirim Marketi (BİM/A101) Fiyat Listesi',
    filterAllMarket: 'Tümü (14)',
    filterEatMarket: 'Pazarda Hazır Yemek',
    filterBasket: 'Pazardan Sebze-Meyve & Peynir',
    filterDiscounter: 'BİM / A101 Temel Gıda',
    colMarketItem: 'Ürün veya Yemek',
    colMarketUnit: 'Ölçü / Porsiyon',
    colMarketTry: 'TL Fiyatı (₺)',
    colMarketEur: 'Euro (~€)',
    colMarketNote: 'Yerel İpucu',
    sampleDayTitle: 'Örnek Hesap: 2 Kişinin Pazar + Lokanta İle Dolu Dolu 1 Günü',
    sampleDayBadge: '2 Kişi Toplam ~23–26 € (~950–1.060 ₺)',
    sampleDaySubtotal: '3 doyurucu öğünle kişi başı günlük yalnızca ~12–13 €!',
    sampleDayComparison: 'Kıyaslama: Marina ve plaj kulüplerinde aynı gün 2 kişi için rahatlıkla 90–135 € tutar.',
    weeklyCalendarTitle: 'Hangi Gün Hangi İlçede Ucuz Pazar Var? (Pzt–Paz)',
    openFullMarketsBtn: '16 Pazarın 3D Haritasını Aç →',
    openFullGastroBtn: 'Lokanta & Balık Pazarı Rehberi →',

    catalogEyebrow: '2026 ÖZET FİYAT KATALOĞU',
    catalogTitle: 'Konaklama, Ulaşım, Yeme-İçme, Müze ve İletişim Giderleri',
    catalogSubtitle:
      'Tüm veriler 2026 MUTTAŞ, UKOME taksi, DLM kooperatif listesi, 75 ₺ Göcek Tüneli ve muze.gov.tr tarifeleriyle uyumludur.',
    tabLodging: 'Konaklama',
    tabFood: 'Yeme-İçme',
    tabTransport: 'Ulaşım & Araç',
    tabActivities: 'Plaj & Müze',
    tabHidden: 'SIM, ATM & Ek Masraf',
    colItem: 'Kalem / Hizmet',
    colPrice: '2026 Aralığı',
    colDetails: 'Detay ve Tasarruf Yöntemi',

    resortsEyebrow: 'BELDE BELDE BÜTÇE FARKLARI',
    resortsTitle: 'Nerede Tatil Daha Hesaplı, Nerede Lüks? 6 Merkez Kıyaslaması',
    resortsSubtitle:
      'Aynı kıyıda Dalaman/Dalyan ile Göcek/Kalkan arasında günlük harcama farkı 2–3 kata ulaşır.',
    housingPrefix: 'Konaklama:',
    foodPrefix: 'Yemek:',
    bestForPrefix: 'En uygun:',
    openResortBtn: 'Belde Rehberini Aç →',

    playbookEyebrow: 'AKILLI TASARRUF REHBERİ',
    playbookTitle: 'Konfordan Ödün Vermeden %30–40 Tasarruf ve Kaçınılacak 2 Tuzak',
    playbookSubtitle:
      'Tatilden kısmadan gereksiz aracı maliyetlerini, ATM kur farklarını ve havalimanı farklarını nasıl elersiniz?',
    savingsColTitle: 'Akıllı Yerel Alışkanlıklar',
    trapsColTitle: 'Gereksiz Maliyet Tuzakları',
    usefulToolsTitle: 'Yola Çıkmadan Tasarruf Sağlayan Portal Araçları',
    btnEsim: 'Airalo eSIM',
    btnCars: 'Localrent Araç Kiralama',
    btnTransfers: 'Transfer Hesaplayıcı',
    btnCurrency: 'Döviz & ATM Rehberi',

    faqEyebrow: 'SIK SORULAN SORULAR',
    faqTitle: 'Pazar Yemeği, Nakit TL, ÖTV ve MüzeKart Hakkında Yanıtlar',
  },
};

export default function BudgetClient({ locale: rawLocale }: { locale: string }) {
  const locale = resolveBudgetLocale(rawLocale);
  const t = UI_COPY[locale];

  // Interactive Calculator State
  const [days, setDays] = useState<number>(7);
  const [travelers, setTravelers] = useState<number>(2);
  const [season, setSeason] = useState<SeasonId>('shoulder');
  const [lodging, setLodging] = useState<LodgingTierId>('budget');
  const [food, setFood] = useState<FoodStyleId>('market_diy');
  const [transit, setTransit] = useState<TransitStyleId>('bus_dolmus');
  const [activity, setActivity] = useState<ActivityStyleId>('free_halk');

  // Exchange rates
  const [fx, setFx] = useState(FALLBACK_EUR_RATES);
  const [isLiveFx, setIsLiveFx] = useState(false);

  // Market Price Table Filter
  const [marketFilter, setMarketFilter] = useState<'all' | MarketPriceGroup>('all');

  // Catalog Tabs
  const [catalogTab, setCatalogTab] = useState<PriceCatalogCategory>('food');

  // FAQ Accordion
  const [openFaqId, setOpenFaqId] = useState<string>(
    BUDGET_FAQS[0]?.id || 'faq-market-food-cost'
  );

  useEffect(() => {
    let cancelled = false;
    fetch('https://open.er-api.com/v6/latest/EUR')
      .then((res) => res.json())
      .then((json) => {
        if (cancelled) return;
        const r = json?.rates;
        if (
          r &&
          typeof r.TRY === 'number' &&
          typeof r.USD === 'number' &&
          typeof r.RUB === 'number'
        ) {
          setFx({ TRY: r.TRY, USD: r.USD, RUB: r.RUB });
          setIsLiveFx(true);
        }
      })
      .catch(() => {
        // Keep safe baseline rates
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const calc = useMemo(() => {
    const seasonObj = SEASON_OPTIONS.find((s) => s.id === season) || SEASON_OPTIONS[0];
    const lodgObj = LODGING_OPTIONS.find((l) => l.id === lodging) || LODGING_OPTIONS[0];
    const foodObj = FOOD_OPTIONS.find((f) => f.id === food) || FOOD_OPTIONS[0];
    const transObj = TRANSIT_OPTIONS.find((tr) => tr.id === transit) || TRANSIT_OPTIONS[0];
    const actObj = ACTIVITY_OPTIONS.find((a) => a.id === activity) || ACTIVITY_OPTIONS[0];

    const housingDaily = Math.round(lodgObj.dailyEurPerPerson * seasonObj.lodgingCarFactor);
    const foodDaily = foodObj.dailyEurPerPerson;
    const transitDaily =
      transit === 'car_split'
        ? Math.round(transObj.dailyEurPerPerson * seasonObj.lodgingCarFactor)
        : transObj.dailyEurPerPerson;
    const activityDaily = actObj.dailyEurPerPerson;

    const dailyPerPersonEur = housingDaily + foodDaily + transitDaily + activityDaily;
    const tripTotalEur = dailyPerPersonEur * days * travelers;

    // Compare selected food vs cafe_fish (38 EUR/day) to highlight market/lokanta savings
    const cafeFoodEur = FOOD_OPTIONS.find((f) => f.id === 'cafe_fish')?.dailyEurPerPerson || 38;
    const savedVsCafeEur = Math.max(0, (cafeFoodEur - foodDaily) * days * travelers);

    return {
      housingDaily,
      foodDaily,
      transitDaily,
      activityDaily,
      dailyPerPersonEur,
      tripTotalEur,
      savedVsCafeEur,
      pctHousing: Math.round((housingDaily / dailyPerPersonEur) * 100),
      pctFood: Math.round((foodDaily / dailyPerPersonEur) * 100),
      pctTransit: Math.round((transitDaily / dailyPerPersonEur) * 100),
      pctActivity: Math.max(
        0,
        100 -
          Math.round((housingDaily / dailyPerPersonEur) * 100) -
          Math.round((foodDaily / dailyPerPersonEur) * 100) -
          Math.round((transitDaily / dailyPerPersonEur) * 100)
      ),
    };
  }, [season, lodging, food, transit, activity, days, travelers]);

  const filteredMarketRows = useMemo(() => {
    if (marketFilter === 'all') return MARKET_PRICE_ROWS;
    return MARKET_PRICE_ROWS.filter((row) => row.group === marketFilter);
  }, [marketFilter]);

  const filteredCatalogItems = useMemo(
    () => PRICE_CATALOG_ITEMS.filter((item) => item.category === catalogTab),
    [catalogTab]
  );

  const fmt = (val: number) =>
    Math.round(val).toLocaleString(locale === 'ru' ? 'ru-RU' : locale === 'de' ? 'de-DE' : 'en-US');

  return (
    <div className="space-y-12 md:space-y-16">
      {/* ===================================================================== */}
      {/* 1. INTERACTIVE BUDGET CALCULATOR                                      */}
      {/* ===================================================================== */}
      <section
        id="budget-calculator"
        className="scroll-mt-24 bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-6"
      >
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-700 block">
            {t.calcEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            <FaCalculator className="text-cyan-600 flex-shrink-0" size={24} />
            <span>{t.calcTitle}</span>
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.calcSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Controls */}
          <div className="xl:col-span-7 space-y-5">
            {/* Days & Travelers sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 rounded-2xl p-4 border border-slate-200">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                  <span>{t.daysLabel}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-cyan-100 text-cyan-900 font-extrabold">
                    {days}
                  </span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={21}
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value))}
                  aria-label={t.daysLabel}
                  className="w-full accent-cyan-600 cursor-pointer"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                  <span>{t.travelersLabel}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-extrabold">
                    {travelers}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={6}
                  value={travelers}
                  onChange={(e) => setTravelers(Number(e.target.value))}
                  aria-label={t.travelersLabel}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
              </div>
            </div>

            {/* Season */}
            <div className="space-y-2">
              <label className="text-xs font-extrabold uppercase tracking-wider text-slate-700 block">
                {t.seasonLabel}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {SEASON_OPTIONS.map((opt) => {
                  const active = season === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSeason(opt.id)}
                      className={`text-left p-3 rounded-xl border transition-colors ${
                        active
                          ? 'border-cyan-600 bg-cyan-50/70 ring-1 ring-cyan-500/30'
                          : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="text-xs font-extrabold text-slate-900">{opt.label[locale]}</div>
                      <div className="text-[11px] font-bold text-cyan-700 mt-0.5">
                        {opt.badge[locale]}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Lodging */}
            <div className="space-y-2">
              <label className="text-xs font-extrabold uppercase tracking-wider text-slate-700 block">
                {t.lodgingLabel}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {LODGING_OPTIONS.map((opt) => {
                  const active = lodging === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setLodging(opt.id)}
                      className={`text-left p-3 rounded-xl border transition-colors ${
                        active
                          ? 'border-cyan-600 bg-cyan-50/70 ring-1 ring-cyan-500/30'
                          : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="text-xs font-extrabold text-slate-900">{opt.label[locale]}</div>
                      <div className="text-[11px] text-slate-500 mt-1 leading-snug">
                        {opt.detail[locale]}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Food Style */}
            <div className="space-y-2">
              <label className="text-xs font-extrabold uppercase tracking-wider text-slate-700 block">
                {t.foodLabel}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {FOOD_OPTIONS.map((opt) => {
                  const active = food === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFood(opt.id)}
                      className={`text-left p-3 rounded-xl border transition-colors ${
                        active
                          ? 'border-emerald-600 bg-emerald-50/70 ring-1 ring-emerald-500/30'
                          : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-slate-900">
                          {opt.label[locale]}
                        </span>
                        <span className="text-[11px] font-extrabold text-emerald-700 whitespace-nowrap">
                          ~€{opt.dailyEurPerPerson}/d
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 mt-1 leading-snug">
                        {opt.detail[locale]}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Transit & Activities */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-extrabold uppercase tracking-wider text-slate-700 block">
                  {t.transitLabel}
                </label>
                <div className="space-y-2">
                  {TRANSIT_OPTIONS.map((opt) => {
                    const active = transit === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setTransit(opt.id)}
                        className={`w-full text-left p-3 rounded-xl border transition-colors ${
                          active
                            ? 'border-cyan-600 bg-cyan-50/70'
                            : 'border-slate-200 bg-white hover:bg-slate-50'
                        }`}
                      >
                        <div className="text-xs font-extrabold text-slate-900">
                          {opt.label[locale]}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                          {opt.detail[locale]}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-extrabold uppercase tracking-wider text-slate-700 block">
                  {t.activityLabel}
                </label>
                <div className="space-y-2">
                  {ACTIVITY_OPTIONS.map((opt) => {
                    const active = activity === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setActivity(opt.id)}
                        className={`w-full text-left p-3 rounded-xl border transition-colors ${
                          active
                            ? 'border-cyan-600 bg-cyan-50/70'
                            : 'border-slate-200 bg-white hover:bg-slate-50'
                        }`}
                      >
                        <div className="text-xs font-extrabold text-slate-900">
                          {opt.label[locale]}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                          {opt.detail[locale]}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Live Summary Card */}
          <div className="xl:col-span-5 rounded-3xl bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 border border-sky-200/80 text-slate-900 p-6 md:p-7 space-y-5 shadow-sm">
            <div className="space-y-1 border-b border-sky-200/80 pb-4">
              <div className="text-xs font-bold uppercase tracking-wider text-cyan-700">
                {t.dailyPerPersonTitle}
              </div>
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="text-4xl font-extrabold text-slate-900">
                  ~€{fmt(calc.dailyPerPersonEur)}
                </span>
                <span className="text-sm font-bold text-emerald-700">
                  ≈ {fmt(calc.dailyPerPersonEur * fx.TRY)} ₺
                </span>
              </div>
              <div className="text-xs text-slate-600">
                ≈ ${fmt(calc.dailyPerPersonEur * fx.USD)} USD ·{' '}
                {fmt(calc.dailyPerPersonEur * fx.RUB)} ₽
              </div>
            </div>

            <div className="space-y-1 border-b border-sky-200/80 pb-4">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-700">
                {t.tripTotalTitle} ({days}d × {travelers} pax)
              </div>
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="text-3xl font-extrabold text-amber-600">
                  ~€{fmt(calc.tripTotalEur)}
                </span>
                <span className="text-sm font-bold text-slate-700">
                  ≈ {fmt(calc.tripTotalEur * fx.TRY)} ₺
                </span>
              </div>
              <div className="text-[11px] text-slate-500">
                {t.exclFlightsNote} · {t.fxRatePrefix} {fx.TRY.toFixed(1)} ₺ (
                {isLiveFx ? t.fxLive : t.fxFallback})
              </div>
            </div>

            {/* Category Breakdown Bar */}
            <div className="space-y-3">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                {t.breakdownTitle}
              </div>
              <div className="h-3 w-full rounded-full overflow-hidden flex bg-slate-200">
                <div
                  style={{ width: `${calc.pctHousing}%` }}
                  className="bg-cyan-500"
                  title={t.catHousing}
                />
                <div
                  style={{ width: `${calc.pctFood}%` }}
                  className="bg-emerald-500"
                  title={t.catFood}
                />
                <div
                  style={{ width: `${calc.pctTransit}%` }}
                  className="bg-amber-500"
                  title={t.catTransit}
                />
                <div
                  style={{ width: `${calc.pctActivity}%` }}
                  className="bg-indigo-500"
                  title={t.catActivity}
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="flex items-center justify-between bg-white border border-slate-200 rounded-xl px-3 py-2">
                  <span className="flex items-center gap-1.5 text-slate-700">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-500" />
                    {t.catHousing}
                  </span>
                  <span className="font-extrabold text-slate-900">€{calc.housingDaily}/d</span>
                </div>
                <div className="flex items-center justify-between bg-white border border-slate-200 rounded-xl px-3 py-2">
                  <span className="flex items-center gap-1.5 text-slate-700">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    {t.catFood}
                  </span>
                  <span className="font-extrabold text-slate-900">€{calc.foodDaily}/d</span>
                </div>
                <div className="flex items-center justify-between bg-white border border-slate-200 rounded-xl px-3 py-2">
                  <span className="flex items-center gap-1.5 text-slate-700">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    {t.catTransit}
                  </span>
                  <span className="font-extrabold text-slate-900">€{calc.transitDaily}/d</span>
                </div>
                <div className="flex items-center justify-between bg-white border border-slate-200 rounded-xl px-3 py-2">
                  <span className="flex items-center gap-1.5 text-slate-700">
                    <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
                    {t.catActivity}
                  </span>
                  <span className="font-extrabold text-slate-900">€{calc.activityDaily}/d</span>
                </div>
              </div>
            </div>

            {calc.savedVsCafeEur > 0 && (
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5 text-xs text-emerald-900 leading-relaxed flex items-start gap-2.5">
                <FaCheckCircle className="text-emerald-600 mt-0.5 flex-shrink-0" size={14} />
                <span>{t.marketSavingsTip(calc.savedVsCafeEur)}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. SPOTLIGHT: EATING WELL & CHEAP AT MARKETS, FISH MARKET & LOKANTAS  */}
      {/* ===================================================================== */}
      <section id="eat-at-market" className="scroll-mt-24 space-y-6">
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700 block">
            {t.marketEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            <FaShoppingBasket className="text-emerald-600 flex-shrink-0" size={24} />
            <span>{t.marketTitle}</span>
          </h2>
          <p className="text-sm text-slate-600 max-w-4xl leading-relaxed">{t.marketSubtitle}</p>
        </div>

        {/* 4 Photo Cards: Weekly Pazar, Gözleme Tents, Fish Market, Lokantas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {MARKET_FOOD_CARDS.map((card) => (
            <article
              key={card.id}
              className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative h-52 w-full bg-slate-100 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.image}
                    alt={card.imageAlt[locale]}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-sm text-white text-[10px] font-extrabold uppercase tracking-wider border border-white/15">
                    {card.badge[locale]}
                  </span>
                </div>

                <div className="p-5 md:p-6 space-y-3">
                  <h3 className="text-base md:text-lg font-extrabold text-slate-900 leading-snug">
                    {card.title[locale]}
                  </h3>

                  <div className="inline-block px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-extrabold text-emerald-900">
                    {card.priceBenchmark[locale]}
                  </div>

                  <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
                    {card.points[locale].map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <FaCheckCircle
                          size={12}
                          className="text-emerald-600 mt-0.5 flex-shrink-0"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-5 md:px-6 pb-5 pt-3 border-t border-slate-100 space-y-2">
                <p className="text-xs font-medium text-cyan-900 bg-cyan-50/70 border border-cyan-100 rounded-xl px-3 py-2 leading-relaxed">
                  💡 {card.tip[locale]}
                </p>
                {card.photoCredit && card.photoSourceUrl && (
                  <div className="text-[11px] text-slate-400 truncate">
                    {t.photoCreditLabel}{' '}
                    <a
                      href={card.photoSourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-slate-600 underline decoration-slate-300"
                    >
                      {card.photoCredit}
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* 14 Verified Market & Discounter Price Cheat Sheet */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <h3 className="text-lg md:text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <FaMoneyBillWave className="text-emerald-600" size={18} />
              <span>{t.marketPricesTitle}</span>
            </h3>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'all', label: t.filterAllMarket },
                  { id: 'eat_at_market', label: t.filterEatMarket },
                  { id: 'market_basket', label: t.filterBasket },
                  { id: 'discounter_bim', label: t.filterDiscounter },
                ] as const
              ).map((tab) => {
                const active = marketFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMarketFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-colors ${
                      active
                        ? 'bg-emerald-700 text-white border-emerald-700'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-sky-50 text-slate-800 border-b border-slate-200">
                  <th className="py-3 px-4 font-bold">{t.colMarketItem}</th>
                  <th className="py-3 px-4 font-bold whitespace-nowrap">{t.colMarketUnit}</th>
                  <th className="py-3 px-4 font-bold whitespace-nowrap">{t.colMarketTry}</th>
                  <th className="py-3 px-4 font-bold whitespace-nowrap">{t.colMarketEur}</th>
                  <th className="py-3 px-4 font-bold">{t.colMarketNote}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredMarketRows.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-4 font-bold text-slate-900">{row.item[locale]}</td>
                    <td className="py-3 px-4 text-slate-600 whitespace-nowrap">
                      {row.unit[locale]}
                    </td>
                    <td className="py-3 px-4 font-extrabold text-emerald-700 whitespace-nowrap">
                      {row.priceTry}
                    </td>
                    <td className="py-3 px-4 font-bold text-slate-800 whitespace-nowrap">
                      {row.priceEurApprox}
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600 leading-relaxed">
                      {row.note[locale]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sample Full Day Receipt + Mon-Sun Quick Market Calendar */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Sample Day Receipt */}
          <div className="xl:col-span-7 rounded-3xl bg-gradient-to-br from-emerald-50/80 via-white to-cyan-50/70 text-slate-900 p-6 md:p-7 border border-emerald-200/80 space-y-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-extrabold text-slate-900">{t.sampleDayTitle}</h3>
              <span className="px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-extrabold">
                {t.sampleDayBadge}
              </span>
            </div>

            <div className="space-y-3">
              {SAMPLE_MARKET_DAY_MEALS.map((meal) => (
                <div
                  key={meal.id}
                  className="rounded-2xl bg-white border border-slate-200 p-4 space-y-1.5 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-emerald-700">
                      {meal.mealTitle[locale]}
                    </span>
                    <span className="text-sm font-extrabold text-slate-900">
                      {meal.costTwoPeopleEur}{' '}
                      <span className="text-xs font-bold text-slate-500">
                        ({meal.costTwoPeopleTry})
                      </span>
                    </span>
                  </div>
                  <div className="text-[11px] font-semibold text-cyan-700">{meal.where[locale]}</div>
                  <p className="text-xs text-slate-600 leading-relaxed">{meal.menu[locale]}</p>
                  <div className="text-[11px] text-amber-700 italic">
                    {meal.comparisonNote[locale]}
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5 space-y-1">
              <div className="text-sm font-extrabold text-emerald-900">{t.sampleDaySubtotal}</div>
              <div className="text-xs text-emerald-800">{t.sampleDayComparison}</div>
            </div>
          </div>

          {/* Mon-Sun Quick Bazar Days + Cross-links */}
          <div className="xl:col-span-5 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
            <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <FaCalendarAlt className="text-amber-600" size={16} />
              <span>{t.weeklyCalendarTitle}</span>
            </h3>

            <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
              {WEEKLY_PAZAR_QUICK_LIST.map((row) => (
                <div key={row.day.en} className="p-3 bg-white flex items-start gap-3 text-xs">
                  <span className="w-9 h-7 rounded-lg bg-cyan-600 text-white font-extrabold flex items-center justify-center flex-shrink-0">
                    {row.day[locale]}
                  </span>
                  <div className="space-y-0.5">
                    <div className="font-extrabold text-slate-900">{row.towns[locale]}</div>
                    <div className="text-slate-600">{row.highlight[locale]}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2 pt-1">
              <Link
                href={`/${locale}/markets-crafts`}
                className="w-full py-2.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <FaShoppingBasket size={13} />
                <span>{t.openFullMarketsBtn}</span>
              </Link>
              <Link
                href={`/${locale}/gastronomy`}
                className="w-full py-2.5 px-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <FaFish size={13} className="text-cyan-700" />
                <span>{t.openFullGastroBtn}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3. COMPLETE 2026 COAST PRICE CATALOG                                  */}
      {/* ===================================================================== */}
      <section
        id="price-catalog"
        className="scroll-mt-24 bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-6"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="text-xs font-extrabold uppercase tracking-widest text-amber-700 block">
              {t.catalogEyebrow}
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
              <FaTags className="text-amber-500 flex-shrink-0" size={22} />
              <span>{t.catalogTitle}</span>
            </h2>
            <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.catalogSubtitle}</p>
          </div>
        </div>

        {/* 5 Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'food', label: t.tabFood, icon: FaUtensils },
              { id: 'lodging', label: t.tabLodging, icon: FaBed },
              { id: 'transport', label: t.tabTransport, icon: FaBus },
              { id: 'activities', label: t.tabActivities, icon: FaUmbrellaBeach },
              { id: 'hidden', label: t.tabHidden, icon: FaCoins },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = catalogTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCatalogTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold border transition-colors ${
                  active
                    ? 'bg-cyan-600 text-white border-cyan-600 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Icon size={13} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-sky-50 text-slate-800 border-b border-slate-200">
                <th className="py-3 px-4 font-bold">{t.colItem}</th>
                <th className="py-3 px-4 font-bold whitespace-nowrap">{t.colPrice}</th>
                <th className="py-3 px-4 font-bold">{t.colDetails}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredCatalogItems.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80">
                  <td className="py-3.5 px-4 font-bold text-slate-900">{item.name[locale]}</td>
                  <td className="py-3.5 px-4 font-extrabold text-cyan-800 whitespace-nowrap">
                    {item.priceEurOrTry[locale]}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-600 leading-relaxed">
                    {item.whereOrHow[locale]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 4. 6 SUB-REGIONS BUDGET COMPARISON                                    */}
      {/* ===================================================================== */}
      <section id="resort-tiers" className="scroll-mt-24 space-y-6">
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-sky-700 block">
            {t.resortsEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            <FaMapMarkedAlt className="text-sky-600 flex-shrink-0" size={22} />
            <span>{t.resortsTitle}</span>
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.resortsSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {RESORT_BUDGET_TIERS.map((resort) => (
            <div
              key={resort.id}
              className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900">
                      {resort.name[locale]}
                    </h3>
                    <div className="text-xs font-extrabold text-emerald-700 mt-0.5">
                      {resort.dailyRangeEur}
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-cyan-600 text-white text-xs font-extrabold">
                    {resort.tierBadge}
                  </span>
                </div>

                <div className="space-y-1.5 text-xs text-slate-600 leading-relaxed">
                  <p>
                    <strong className="text-slate-900">{t.housingPrefix}</strong>{' '}
                    {resort.housingNote[locale]}
                  </p>
                  <p>
                    <strong className="text-slate-900">{t.foodPrefix}</strong>{' '}
                    {resort.foodNote[locale]}
                  </p>
                  <p>
                    <strong className="text-cyan-800">{t.bestForPrefix}</strong>{' '}
                    {resort.bestFor[locale]}
                  </p>
                </div>
              </div>

              <Link
                href={`/${locale}/${resort.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-cyan-700 hover:text-cyan-800 pt-2 border-t border-slate-100"
              >
                <span>{t.openResortBtn}</span>
                <FaArrowRight size={10} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 5. SAVING PLAYBOOK & TOURIST TRAPS                                    */}
      {/* ===================================================================== */}
      <section id="saving-playbook" className="scroll-mt-24 space-y-6">
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700 block">
            {t.playbookEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            <FaLightbulb className="text-amber-500 flex-shrink-0" size={22} />
            <span>{t.playbookTitle}</span>
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.playbookSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Savings */}
          <div className="lg:col-span-8 space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-emerald-800">
              {t.savingsColTitle}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SAVING_PLAYBOOK.filter((i) => i.kind === 'save').map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col justify-between gap-3 shadow-sm"
                >
                  <div className="space-y-2">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-extrabold uppercase">
                      {item.badge[locale]}
                    </span>
                    <h4 className="text-sm font-extrabold text-slate-900 leading-snug">
                      {item.title[locale]}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.description[locale]}
                    </p>
                  </div>
                  {item.linkHref && item.linkLabel && (
                    <Link
                      href={`/${locale}${item.linkHref}`}
                      className="text-xs font-extrabold text-cyan-700 hover:underline"
                    >
                      {item.linkLabel[locale]}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Traps + Quick Links */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-rose-800 flex items-center gap-1.5">
              <FaExclamationTriangle size={13} />
              <span>{t.trapsColTitle}</span>
            </h3>
            <div className="space-y-4">
              {SAVING_PLAYBOOK.filter((i) => i.kind === 'trap').map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-rose-200 bg-rose-50/70 p-5 space-y-2"
                >
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-900 text-[10px] font-extrabold uppercase">
                    {item.badge[locale]}
                  </span>
                  <h4 className="text-sm font-extrabold text-rose-950 leading-snug">
                    {item.title[locale]}
                  </h4>
                  <p className="text-xs text-rose-900/90 leading-relaxed">
                    {item.description[locale]}
                  </p>
                  {item.linkHref && item.linkLabel && (
                    <Link
                      href={`/${locale}${item.linkHref}`}
                      className="inline-block text-xs font-extrabold text-rose-950 underline pt-1"
                    >
                      {item.linkLabel[locale]}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Quick Saving Tools Box */}
            <div className="bg-gradient-to-br from-sky-50 via-white to-cyan-50 border border-sky-200/80 text-slate-900 rounded-2xl p-5 space-y-3 shadow-sm">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-cyan-700 flex items-center gap-1.5">
                <FaShieldAlt size={12} />
                <span>{t.usefulToolsTitle}</span>
              </h4>
              <div className="grid grid-cols-1 gap-2">
                <a
                  href={getAiraloTurkeyUrl({ subId: 'budget_hub_esim' })}
                  target="_blank"
                  rel={AFFILIATE_LINK_REL}
                  className="px-3.5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-extrabold flex items-center justify-between shadow-sm"
                >
                  <span>{t.btnEsim}</span>
                  <FaExternalLinkAlt size={10} />
                </a>
                <a
                  href={getLocalrentUrl({ location: 'dlm', locale, subId: 'budget_hub_car' })}
                  target="_blank"
                  rel={AFFILIATE_LINK_REL}
                  className="px-3.5 py-2.5 rounded-xl bg-white hover:bg-sky-50 border border-slate-200 text-slate-800 text-xs font-bold flex items-center justify-between transition-colors"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <FaCar size={11} className="text-cyan-600" />
                    {t.btnCars}
                  </span>
                  <FaExternalLinkAlt size={10} className="text-slate-400" />
                </a>
                <Link
                  href={`/${locale}/services/transfers`}
                  className="px-3.5 py-2.5 rounded-xl bg-white hover:bg-sky-50 border border-slate-200 text-slate-800 text-xs font-bold flex items-center justify-between transition-colors"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <FaCompass size={11} className="text-cyan-600" />
                    {t.btnTransfers}
                  </span>
                  <FaArrowRight size={10} className="text-slate-400" />
                </Link>
                <Link
                  href={`/${locale}/articles/currency-exchange-and-payments`}
                  className="px-3.5 py-2.5 rounded-xl bg-white hover:bg-sky-50 border border-slate-200 text-slate-800 text-xs font-bold flex items-center justify-between transition-colors"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <FaCoins size={11} className="text-amber-500" />
                    {t.btnCurrency}
                  </span>
                  <FaArrowRight size={10} className="text-slate-400" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 6. FAQ ACCORDION                                                      */}
      {/* ===================================================================== */}
      <section
        id="budget-faq"
        className="scroll-mt-24 bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-5"
      >
        <div className="space-y-1">
          <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-700 block">
            {t.faqEyebrow}
          </span>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900">{t.faqTitle}</h2>
        </div>

        <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden">
          {BUDGET_FAQS.map((faq) => {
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
    </div>
  );
}
