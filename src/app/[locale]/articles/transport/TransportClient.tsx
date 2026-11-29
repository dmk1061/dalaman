"use client";

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  FaAnchor,
  FaArrowRight,
  FaBus,
  FaCalculator,
  FaCar,
  FaCarSide,
  FaCheckCircle,
  FaChevronDown,
  FaCommentDots,
  FaCompass,
  FaCreditCard,
  FaExclamationTriangle,
  FaExternalLinkAlt,
  FaGlobeEurope,
  FaInfoCircle,
  FaMapMarkedAlt,
  FaMapMarkerAlt,
  FaMobileAlt,
  FaMotorcycle,
  FaPlane,
  FaRoute,
  FaShip,
  FaTaxi,
} from 'react-icons/fa';
import TransportNetworkMap from '@/app/components/TransportNetworkMap';
import DlmTaxiPriceTable from '@/app/components/DlmTaxiPriceTable';
import {
  DOLMUS_CLUSTER_ROUTES,
  FERRY_LINES_2026,
  INTERNATIONAL_OVERLAND_ROUTES,
  MUGLA_FARES_2026,
  OVERLAND_TRUNK_HUBS,
  TRANSIT_MAP_NODES,
  TRANSPORT_FAQS,
  TRANSPORT_PHRASES,
  VISUAL_TRANSPORT_CARDS,
  WATER_TAXI_LINES,
  resolveTransportLocale,
  type DolmusClusterId,
  type LocaleCode,
  type OverlandRegionId,
  type OverlandRouteStatus,
  type TransitNodeCategory,
} from '@/lib/transport-hub';
import {
  AFFILIATE_LINK_REL,
  getBikesBookingUrl,
  getGetTransferUrl,
  getKiwitaxiUrl,
  getLocalrentUrl,
} from '@/lib/affiliates';

// SOURCE [29.11.2026]: Официальные тарифы такси UKOME Muğla (50 TRY посадка + 35 TRY/км, минимум 250 TRY) / Muğla Büyükşehir Belediyesi UKOME (URL: https://www.mugla.bel.tr/ukome)
const UKOME_FLAG_DROP_TRY = 50;
const UKOME_PER_KM_TRY = 35;
const UKOME_MIN_FARE_TRY = 250;

// SOURCE [28.11.2026]: Стоимость проезда через платный тоннель Гёджек для легкового авто (75 TRY) / T.C. Ulaştırma ve Altyapı Bakanlığı (URL: https://www.kgm.gov.tr)
const GOCEK_TUNNEL_TOLL_TRY = 75;

const FALLBACK_TRY_RATES = {
  EUR: 0.025,
  USD: 0.027,
  RUB: 2.55,
};

interface TransportClientCopy {
  visualEyebrow: string;
  visualTitle: string;
  visualSubtitle: string;
  photoCreditPrefix: string;

  mapEyebrow: string;
  mapTitle: string;
  mapSubtitle: string;
  filterAll: string;
  filterOtogar: string;
  filterFerry: string;
  filterAirport: string;
  directoryTitle: string;
  landmarkLabel: string;
  linesLabel: string;
  paymentLabel: string;
  focusOnMapBtn: string;
  googleMapsBtn: string;
  resortGuideBtn: string;

  busesEyebrow: string;
  busesTitle: string;
  busesSubtitle: string;
  kasAlertTitle: string;
  kasAlertDesc: string;
  dlmCtaTitle: string;
  dlmCtaDesc: string;
  dlmCtaBtn: string;
  fareTableTitle: string;
  colRoute: string;
  colMuglaKart: string;
  col2Ride: string;
  colNotes: string;
  dolmusExplorerTitle: string;
  clusterFethiye: string;
  clusterMarmaris: string;
  clusterDalaman: string;
  appsTitle: string;
  appsList: Array<{ name: string; role: string }>;

  taxiEyebrow: string;
  taxiTitle: string;
  taxiSubtitle: string;
  ukomeRules: Array<{ label: string; value: string; note: string }>;
  calcTitle: string;
  calcDistanceLabel: string;
  calcEstimateLabel: string;
  calcMinNotice: string;
  calcExchangeNote: string;
  calcLiveSuffix: string;
  calcFallbackSuffix: string;
  compareTransfersTitle: string;
  compareTransfersDesc: string;
  btnPortalTransfer: string;
  btnKiwitaxi: string;
  btnGetTransfer: string;

  ferriesEyebrow: string;
  ferriesTitle: string;
  ferriesSubtitle: string;
  gocekNoteTitle: string;
  gocekNoteDesc: string;
  portOnMapBtn: string;
  scheduleBtn: string;
  waterTaxiTitle: string;

  overlandEyebrow: string;
  overlandTitle: string;
  overlandSubtitle: string;
  step1Title: string;
  step1Badge: string;
  step1RecommendedHub: string;
  step1CarriersLabel: string;
  step1TicketsBtn: string;
  step2Title: string;
  regionAll: string;
  regionCaucasus: string;
  regionEurope: string;
  regionCyprus: string;
  regionMiddleEast: string;
  statusOpen: string;
  statusViaGeorgia: string;
  statusRestricted: string;
  borderGateLabel: string;
  totalEstimateLabel: string;
  operatorsLabel: string;

  rentalsEyebrow: string;
  rentalsTitle: string;
  rentalsSubtitle: string;
  carRentalTitle: string;
  carRentalDesc: string;
  carRentalBtn: string;
  carPortalBtn: string;
  bikeRentalTitle: string;
  bikeRentalDesc: string;
  bikeRentalBtn: string;
  tunnelNoteTitle: string;
  tunnelNoteDesc: string;
  phrasesTitle: string;
  phrasesSubtitle: string;
  faqTitle: string;
}

const COPY: Record<LocaleCode, TransportClientCopy> = {
  ru: {
    visualEyebrow: 'ВИЗУАЛЬНЫЙ ГИД • ЧТО ИСКАТЬ НА УЛИЦЕ И У ТЕРМИНАЛА',
    visualTitle: 'Как выглядят автобусы, долмуши, жёлтые такси и паромы в Турции',
    visualSubtitle:
      'Реальные фотографии и проверенные ориентиры — чтобы после выхода из аэропорта или на остановке сразу отличать шаттл MUTTAŞ/HAVAŞ, местный долмуш и официальное такси.',
    photoCreditPrefix: 'Фото:',

    mapEyebrow: 'ИНТЕРАКТИВНАЯ КАРТА АВТОВОКЗАЛОВ (OTOGAR) И ПОРТОВ',
    mapTitle: 'Все автовокзалы региона, аэропорт DLM и 4 паромных порта на одной карте',
    mapSubtitle:
      'В отличие от обычных остановок на трассе, в Турции все междугородние пересадки идут через городской Otogar. Выберите тип узла или нажмите на нужный автовокзал в списке ниже — карта сразу покажет точку и координаты для Google Maps.',
    filterAll: 'Все узлы (15)',
    filterOtogar: 'Автовокзалы Otogar (10)',
    filterFerry: 'Паромные порты (4)',
    filterAirport: 'Аэропорт DLM (1)',
    directoryTitle: 'Справочник автовокзалов и портов побережья',
    landmarkLabel: 'Ориентир:',
    linesLabel: 'Направления:',
    paymentLabel: 'Оплата:',
    focusOnMapBtn: 'Показать на карте ↑',
    googleMapsBtn: 'Google Maps',
    resortGuideBtn: 'Гид по курорту →',

    busesEyebrow: 'ОБЩЕСТВЕННЫЙ ТРАНСПОРТ · ТАРИФЫ 2026',
    busesTitle: 'Автобусы MUTTAŞ / HAVAŞ, карта MuğlaKart и сеть долмушей',
    busesSubtitle:
      'Единая таблица тарифов провинции Мугла и кластеры долмушей по Фетхие, Мармарису/Датче и долине Даламан.',
    kasAlertTitle: 'Важно: граница провинций Мугла и Анталья проходит перед Калканом!',
    kasAlertDesc:
      'В Калкане и Каше карта MuğlaKart и автобусы MUTTAŞ НЕ действуют — эти курорты уже относятся к провинции Анталья. От автовокзала Фетхие туда ходят междугородние маршрутки Batı Antalya с оплатой наличными ₺ или банковской картой у водителя.',
    dlmCtaTitle: 'Ищете, откуда именно уходят автобусы прямо в аэропорту Даламан?',
    dlmCtaDesc:
      'Городские долмуши на территорию терминалов не заезжают. Посмотрите нашу наглядную схему терминалов T1/T2 с точным местом перрона MUTTAŞ и HAVAŞ у выхода внутреннего терминала.',
    dlmCtaBtn: 'Открыть схему автобусов в DLM →',
    fareTableTitle: 'Проверенные тарифы MUTTAŞ и MuğlaKart (2026)',
    colRoute: 'Маршрут',
    colMuglaKart: 'MuğlaKart / NFC',
    col2Ride: 'Разовая (2 поездки)',
    colNotes: 'Особенности',
    dolmusExplorerTitle: 'Кластеры долмушей: как добраться до бухт и пляжей',
    clusterFethiye: 'Фетхие, Олюдениз и Каш',
    clusterMarmaris: 'Мармарис, Ичмелер и Датча',
    clusterDalaman: 'Даламан, Дальян и Гёджек',
    appsTitle: 'Приложения и сервисы, которые реально работают в Мугле',
    appsList: [
      {
        name: 'MuğlaApp',
        role: 'Официальное приложение муниципалитета Муглы: маршруты MUTTAŞ, поиск ближайшей остановки и время прибытия по GPS.',
      },
      {
        name: 'MUTTAŞ (muttas.com.tr)',
        role: 'Актуальные таблицы рейсов DLM ↔ Фетхие/Мармарис, привязанные к внутренним прилётам.',
      },
      {
        name: 'Obilet',
        role: 'Главный агрегатор междугородних автобусов (Pamukkale, Kamil Koç, Metro) до Антальи, Измира, Анкары и Стамбула.',
      },
      {
        name: 'Moovit',
        role: 'Удобное построение маршрутов по городу в Фетхие и Мармарисе с пересадками.',
      },
    ],

    taxiEyebrow: 'СЧЁТЧИК UKOME 2026 И ОФИЦИАЛЬНЫЕ СТОЯНКИ',
    taxiTitle: 'Такси региона: единые правила счётчика и прайс-лист аэропорта',
    taxiSubtitle:
      'Все жёлтые такси провинции Мугла работают по счётчику UKOME (за исключением фиксированной доски выезда из аэропорта DLM).',
    ukomeRules: [
      { label: 'Посадка (Açılış)', value: '50 ₺', note: 'Стартовая сумма на таксометре' },
      { label: 'За километр', value: '35 ₺/км', note: 'Единый дневной/ночной тариф' },
      { label: 'Минималка (İndi-Bindi)', value: '250 ₺', note: 'По городу (~480 ₺ короткий выезд от DLM)' },
      { label: 'Ночная наценка', value: '0% (НЕТ)', note: 'Круглосуточно один тариф + жёлтые кнопки вызова' },
    ],
    calcTitle: 'Калькулятор поездки по счётчику UKOME в 4 валютах',
    calcDistanceLabel: 'Расстояние поездки (км):',
    calcEstimateLabel: 'Оценка по счётчику UKOME:',
    calcMinNotice: 'Сработала минимальная городская ставка 250 ₺ (İndi-Bindi).',
    calcExchangeNote: 'Ориентировочный пересчёт по курсу:',
    calcLiveSuffix: 'живой курс',
    calcFallbackSuffix: 'базовый курс',
    compareTransfersTitle: 'Дальняя поездка или прилёт ночью? Сравните с фикс-трансфером',
    compareTransfersDesc:
      'Для поездок от 30–50 км и ночных прилётов предзаказанный трансфер (встреча с табличкой у выхода T2/T1) часто обходится дешевле или сопоставимо с уличным такси.',
    btnPortalTransfer: 'Калькулятор трансфера портала',
    btnKiwitaxi: 'Kiwitaxi (фикс)',
    btnGetTransfer: 'GetTransfer',

    ferriesEyebrow: 'МОРСКОЕ СООБЩЕНИЕ · ГРЕЦИЯ, БОДРУМ И КАТЕРА',
    ferriesTitle: 'Паромные линии 2026 и кооперативные водные такси',
    ferriesSubtitle:
      '4 действующих паромных направления (3 международных в Грецию и 1 внутренний в Бодрум через залив) плюс сезонные водные шаттлы.',
    gocekNoteTitle: 'Важное уточнение про Гёджек и Даламан',
    gocekNoteDesc:
      'Из марин Гёджека и Даламана регулярные рейсовые паромы на греческие острова НЕ ходят (только частные яхты и гулеты). За паромом на Родос езжайте в Мармарис или Фетхие, на Мейс — в Каш.',
    portOnMapBtn: 'Порт на карте ↑',
    scheduleBtn: 'Оператор и расписание',
    waterTaxiTitle: 'Локальные водные такси и речные маршрутки',

    overlandEyebrow: 'ТУРЦИЯ КАК ПЕРЕКРЁСТОК · АВТОБУСЫ И ПАРОМЫ ЗА ГРАНИЦУ',
    overlandTitle: 'Дальние выезды из Даламана: через Анкару и Стамбул в Грузию, Европу и на Кипр',
    overlandSubtitle:
      'Прямых международных автобусов прямо от перрона DLM нет, но вся Турция связана плотной сетью магистральных лайнеров. Опорная схема — 1 пересадка в Анкаре (автовокзал AŞTİ для Грузии/Кавказа), в Стамбуле (Esenler для Европы) или в порту Ташуджу (для Северного Кипра).',
    step1Title: 'Шаг 1. Доехать от Даламана / Фетхие / Мармариса до опорного хаба Турции',
    step1Badge: '1 пересадка из региона',
    step1RecommendedHub: 'Рекомендуемый центральный хаб для Востока и Грузии',
    step1CarriersLabel: 'Перевозчики:',
    step1TicketsBtn: 'Смотреть билеты на Obilet',
    step2Title: 'Шаг 2. Международные направления от хабов, цены 2026 и реальный статус границ',
    regionAll: 'Все направления',
    regionCaucasus: 'Грузия и Армения',
    regionEurope: 'Европа и Балканы',
    regionCyprus: 'Северный Кипр',
    regionMiddleEast: 'Сирия и Ливан',
    statusOpen: 'Работает через 1 хаб',
    statusViaGeorgia: 'Прямая граница закрыта · объезд через Грузию',
    statusRestricted: 'Нет туристических автобусов · лучше перелёт',
    borderGateLabel: 'Граница / порт:',
    totalEstimateLabel: 'Весь путь от региона:',
    operatorsLabel: 'Компании:',

    rentalsEyebrow: 'АВТО, СКУТЕРЫ, РАЗГОВОРНИК И FAQ',
    rentalsTitle: 'Аренда транспорта, тоннель Гёджек, 6 фраз и частые вопросы',
    rentalsSubtitle:
      'Практические детали перед дорогой и ответы на вопросы, с которыми чаще всего сталкиваются туристы в Мугле.',
    carRentalTitle: 'Аренда авто без залога и кредитной карты',
    carRentalDesc:
      'Для Капакуша/Каша, Долины Бабочек, полуострова Датча и диких бухт оптимальна машина. Подачу можно заказать прямо к выходу DLM или к отелю.',
    carRentalBtn: 'Localrent (подбор в регионе)',
    carPortalBtn: 'Гид по аренде авто на портале →',
    bikeRentalTitle: 'Скутеры и мотобайки в Фетхие, Каше и Мармарисе',
    bikeRentalDesc:
      'Удобны летом для объезда пробок у пляжей Олюдениза и парковки в старом центре Каша.',
    bikeRentalBtn: 'BikesBooking (сравнить скутеры)',
    tunnelNoteTitle: 'Тоннель Гёджек (трасса D400): 75 ₺ за проезд',
    tunnelNoteDesc:
      'Единственный платный участок по пути между Даламаном и Фетхие/Олюденизом. Наличные у шлагбаума не принимают: в прокатном авто списывается с наклейки HGS (либо оплата бесконтактной банковской картой через переносной терминал контролёра).',
    phrasesTitle: '6 фраз на турецком для автобуса и такси',
    phrasesSubtitle: 'Нажмите или покажите водителю — работают от Даламана до Каша:',
    faqTitle: 'Частые вопросы о транспорте в регионе Даламан',
  },
  en: {
    visualEyebrow: 'VISUAL FIELD GUIDE · WHAT TO LOOK FOR',
    visualTitle: 'What Airport Coaches, Dolmuş Vans, Yellow Taxis & Ferries Look Like',
    visualSubtitle:
      'Real photographs and visual checklists so you can spot MUTTAŞ/HAVAŞ shuttles, shared dolmuş minibuses, licensed taxis, and ferries immediately upon arrival.',
    photoCreditPrefix: 'Photo:',

    mapEyebrow: 'INTERACTIVE OTOGAR & FERRY PORT MAP',
    mapTitle: 'All 10 Bus Terminals (Otogar), DLM Airport & 4 Ferry Ports on One Map',
    mapSubtitle:
      'Long-distance and inter-town routes connect through local Otogar bus stations rather than highway curbs. Filter by type or select any station below to highlight it on the map and launch Google Maps navigation.',
    filterAll: 'All Nodes (15)',
    filterOtogar: 'Bus Terminals / Otogar (10)',
    filterFerry: 'Ferry Ports (4)',
    filterAirport: 'DLM Airport (1)',
    directoryTitle: 'Directory of Bus Hubs & Coastal Ferry Piers',
    landmarkLabel: 'Landmark:',
    linesLabel: 'Key lines:',
    paymentLabel: 'Payment:',
    focusOnMapBtn: 'Locate on Map ↑',
    googleMapsBtn: 'Google Maps',
    resortGuideBtn: 'Resort Guide →',

    busesEyebrow: 'PUBLIC TRANSIT · 2026 TARIFFS',
    busesTitle: 'MUTTAŞ / HAVAŞ Coaches, MuğlaKart & Regional Dolmuş Network',
    busesSubtitle:
      'Unified Muğla municipal fare sheet plus local dolmuş clusters across Fethiye, Marmaris/Datça, and the Dalaman valley.',
    kasAlertTitle: 'Provincial Border Alert: MuğlaKart Stops Before Kalkan & Kaş!',
    kasAlertDesc:
      'Kalkan and Kaş belong to Antalya Province, not Muğla. MuğlaKart and MUTTAŞ buses do NOT operate there — ride Batı Antalya intercity minibuses from Fethiye Otogar using TRY cash or contactless card onboard.',
    dlmCtaTitle: 'Want to see the exact shuttle bay outside Dalaman Airport terminals?',
    dlmCtaDesc:
      'Local dolmuş vans do not enter the airport loop. View our DLM terminal schematic showing where MUTTAŞ and HAVAŞ coaches park right outside Domestic Terminal T1.',
    dlmCtaBtn: 'Open DLM Bus Bay Schematic →',
    fareTableTitle: 'Verified MUTTAŞ & MuğlaKart Fares (2026)',
    colRoute: 'Route',
    colMuglaKart: 'MuğlaKart / NFC',
    col2Ride: '2-Ride Ticket',
    colNotes: 'Details',
    dolmusExplorerTitle: 'Dolmuş Route Clusters by Resort Base',
    clusterFethiye: 'Fethiye, Ölüdeniz & Kaş',
    clusterMarmaris: 'Marmaris, İçmeler & Datça',
    clusterDalaman: 'Dalaman, Dalyan & Göcek',
    appsTitle: 'Apps & Sites That Actually Work Around Muğla',
    appsList: [
      {
        name: 'MuğlaApp',
        role: 'Official Muğla municipality app with live MUTTAŞ bus lines, nearby stops, and GPS arrival tracking.',
      },
      {
        name: 'MUTTAŞ (muttas.com.tr)',
        role: 'Updated airport coach departure tables synced with Turkish domestic flights at DLM.',
      },
      {
        name: 'Obilet',
        role: 'Leading intercity coach booking app (Pamukkale, Kamil Koç, Metro) for Antalya, İzmir, Ankara & Istanbul.',
      },
      {
        name: 'Moovit',
        role: 'Handy urban route planner inside Fethiye and Marmaris with stop-by-stop directions.',
      },
    ],

    taxiEyebrow: 'UKOME 2026 TAXI METER & DLM FIXED COOPERATIVE BOARD',
    taxiTitle: 'Regional Taxis: Regulated Meter Rules & Live Airport Cooperative Tariffs',
    taxiSubtitle:
      'Street taxis across Muğla run strictly by UKOME digital meter (while DLM airport departures post fixed vehicle rates per resort zone).',
    ukomeRules: [
      { label: 'Flag Drop (Açılış)', value: '50 ₺', note: 'Starting meter charge' },
      { label: 'Per Kilometer', value: '35 ₺/km', note: 'Flat rate day and night' },
      { label: 'Minimum Fare', value: '250 ₺', note: 'City minimum (~480 ₺ airport short hop)' },
      { label: 'Night Surcharge', value: '0% (NONE)', note: 'No double night rate; use yellow call buttons' },
    ],
    calcTitle: 'UKOME Meter Fare Estimator (4 Currencies)',
    calcDistanceLabel: 'Trip distance (km):',
    calcEstimateLabel: 'Estimated UKOME meter fare:',
    calcMinNotice: 'Minimum urban fare (250 ₺ İndi-Bindi) applies.',
    calcExchangeNote: 'Indicative FX conversion:',
    calcLiveSuffix: 'live rate',
    calcFallbackSuffix: 'baseline rate',
    compareTransfersTitle: 'Longer Coast Drive or Midnight Arrival? Compare Fixed Transfers',
    compareTransfersDesc:
      'For drives over 30–50 km or late-night charters, pre-booked private transfers with arrivals hall meet-and-greet often match or beat street meter costs.',
    btnPortalTransfer: 'Portal Transfer Calculator',
    btnKiwitaxi: 'Kiwitaxi (Fixed)',
    btnGetTransfer: 'GetTransfer',

    ferriesEyebrow: 'SEA LINKS · GREEK ISLANDS, BODRUM & WATER TAXIS',
    ferriesTitle: '2026 Ferry Lines & Local Water Shuttles',
    ferriesSubtitle:
      '4 active passenger ferry lines (3 international crossings to Greece + 1 domestic car ferry to Bodrum) alongside summer riverboats and bay shuttles.',
    gocekNoteTitle: 'Important Note About Göcek & Dalaman Harbors',
    gocekNoteDesc:
      'There are NO scheduled public ferries from Göcek or Dalaman to Greek islands (Göcek serves private yachts only). Head to Marmaris or Fethiye ports for Rhodes, or Kaş Harbour for Meis.',
    portOnMapBtn: 'Show Port on Map ↑',
    scheduleBtn: 'Operator Schedule',
    waterTaxiTitle: 'Local Water Taxis & River Boats',

    overlandEyebrow: 'TURKEY AS A CROSSROADS · OVERLAND BUSES & FERRIES ABROAD',
    overlandTitle: 'Long-Distance Overland & Sea Travel From Dalaman via Ankara & Istanbul',
    overlandSubtitle:
      'No international coach starts directly inside DLM, yet Turkey’s vast intercity bus grid makes overland trips straightforward: ride an overnight coach to Ankara (AŞTİ — best central hub for Georgia), Istanbul (Esenler — gateway to Europe), or Taşucu (ferry port for Northern Cyprus).',
    step1Title: 'Step 1. Ride From Dalaman / Fethiye / Marmaris to Turkey’s Trunk Hubs',
    step1Badge: '1 transfer from coast',
    step1RecommendedHub: 'Top central interchange for Georgia & Eastern Anatolia',
    step1CarriersLabel: 'Operators:',
    step1TicketsBtn: 'Check schedules on Obilet',
    step2Title: 'Step 2. Onward International Routes, 2026 Benchmarks & Honest Border Status',
    regionAll: 'All Regions',
    regionCaucasus: 'Georgia & Armenia',
    regionEurope: 'Europe & Balkans',
    regionCyprus: 'Northern Cyprus',
    regionMiddleEast: 'Syria & Lebanon',
    statusOpen: 'Open (1 hub transfer)',
    statusViaGeorgia: 'Direct border closed · transit via Georgia',
    statusRestricted: 'No tourist buses · fly instead',
    borderGateLabel: 'Crossing / Port:',
    totalEstimateLabel: 'Total from Dalaman:',
    operatorsLabel: 'Carriers:',

    rentalsEyebrow: 'CAR & SCOOTER HIRE, PHRASEBOOK & FAQ',
    rentalsTitle: 'Vehicle Rentals, Göcek Tunnel, 6 Turkish Phrases & Top Questions',
    rentalsSubtitle:
      'Essential road tolls, rental options without credit cards, quick driver phrases, and clear answers to frequent regional questions.',
    carRentalTitle: 'Rent a Car With Low/Zero Deposit',
    carRentalDesc:
      'Ideal for exploring Kaputaş, Kayaköy, Datça Peninsula, and mountain villages on your own schedule.',
    carRentalBtn: 'Browse Localrent in Region',
    carPortalBtn: 'Portal Car Hire Guide →',
    bikeRentalTitle: 'Scooters & Motorbikes in Fethiye, Kaş & Marmaris',
    bikeRentalDesc:
      'Skip coastal summer parking jams at Ölüdeniz lagoon and Kaş peninsula.',
    bikeRentalBtn: 'Compare BikesBooking',
    tunnelNoteTitle: 'Göcek Toll Tunnel (Highway D400): 75 ₺ Per Crossing',
    tunnelNoteDesc:
      'Cash is NOT accepted at the toll barrier. Rental cars use windshield HGS tags (settled later) or tap contactless bank cards on the attendant’s handheld terminal.',
    phrasesTitle: '6 Handy Turkish Phrases for Buses & Taxis',
    phrasesSubtitle: 'Say aloud or show your screen to any driver between Dalaman and Kaş:',
    faqTitle: 'Frequently Asked Transport Questions',
  },
  de: {
    visualEyebrow: 'VISUELLER GUIDE • FAHRZEUGE AUF EINEN BLICK',
    visualTitle: 'So sehen Flughafenshuttles, Dolmuş-Kleinbusse, Taxis & Fähren vor Ort aus',
    visualSubtitle:
      'Echte Fotos und Erkennungsmerkmale, damit Sie nach der Ankunft sofort den richtigen Bus, Dolmuş oder das offizielle Taxi finden.',
    photoCreditPrefix: 'Foto:',

    mapEyebrow: 'INTERAKTIVE OTOGAR- & FÄHRHAFEN-KARTE',
    mapTitle: 'Alle 10 Busbahnhöfe (Otogar), Flughafen DLM & 4 Fährhäfen auf einer Karte',
    mapSubtitle:
      'Fern- und Regionalbusse fahren über die zentralen Otogars. Filtern Sie nach Kategorie oder klicken Sie unten auf einen Knoten für Standort, Linien und Google Maps.',
    filterAll: 'Alle Punkte (15)',
    filterOtogar: 'Busbahnhöfe Otogar (10)',
    filterFerry: 'Fährhäfen (4)',
    filterAirport: 'Flughafen DLM (1)',
    directoryTitle: 'Verzeichnis aller Busbahnhöfe & Küstenhäfen',
    landmarkLabel: 'Orientierung:',
    linesLabel: 'Linien:',
    paymentLabel: 'Zahlung:',
    focusOnMapBtn: 'Auf Karte zeigen ↑',
    googleMapsBtn: 'Google Maps',
    resortGuideBtn: 'Orts-Guide →',

    busesEyebrow: 'ÖFFENTLICHER NAHVERKEHR · TARIFE 2026',
    busesTitle: 'MUTTAŞ / HAVAŞ Busse, MuğlaKart & Dolmuş-Liniennetz',
    busesSubtitle:
      'Offizielle Tariftabelle der Provinz Muğla sowie lokale Dolmuş-Gruppen rund um Fethiye, Marmaris/Datça und Dalaman.',
    kasAlertTitle: 'Wichtig: Provinzgrenze Muğla / Antalya kurz vor Kalkan!',
    kasAlertDesc:
      'Kalkan und Kaş gehören bereits zur Provinz Antalya — dort gelten weder MuğlaKart noch MUTTAŞ-Busse. Ab Fethiye Otogar fahren Kleinbusse von Batı Antalya (Barzahlung in TL oder Karte beim Fahrer).',
    dlmCtaTitle: 'Wo genau halten die Busse am Flughafen Dalaman?',
    dlmCtaDesc:
      'Normale Orts-Dolmuşse fahren nicht vor das Terminal. Auf unserem Lageplan sehen Sie genau den MUTTAŞ-/HAVAŞ-Bussteig vor Terminal T1.',
    dlmCtaBtn: 'Zum DLM-Lageplan & Bussteig →',
    fareTableTitle: 'Geprüfte MUTTAŞ- & MuğlaKart-Tarife (2026)',
    colRoute: 'Strecke',
    colMuglaKart: 'MuğlaKart / NFC',
    col2Ride: '2er-Ticket',
    colNotes: 'Hinweise',
    dolmusExplorerTitle: 'Dolmuş-Verbindungen nach Ferienregion',
    clusterFethiye: 'Fethiye, Ölüdeniz & Kaş',
    clusterMarmaris: 'Marmaris, İçmeler & Datça',
    clusterDalaman: 'Dalaman, Dalyan & Göcek',
    appsTitle: 'Nützliche Apps & Buchungsportale für Muğla',
    appsList: [
      {
        name: 'MuğlaApp',
        role: 'Offizielle App der Provinz Muğla mit MUTTAŞ-Linien, Haltestellen & Live-Ankunftszeiten.',
      },
      {
        name: 'MUTTAŞ (muttas.com.tr)',
        role: 'Aktuelle Abfahrtszeiten der Flughafenshuttles abgestimmt auf Inlandsflüge am DLM.',
      },
      {
        name: 'Obilet',
        role: 'Größtes Portal für Überlandbusse (Pamukkale, Kamil Koç, Metro) nach Antalya, Izmir, Ankara & Istanbul.',
      },
      {
        name: 'Moovit',
        role: 'Praktischer Routenplaner innerhalb von Fethiye und Marmaris.',
      },
    ],

    taxiEyebrow: 'UKOME-TAXAMETER 2026 & DLM-KOOPERATIVE',
    taxiTitle: 'Taxis in Muğla: UKOME-Tarifregeln & aktuelle Flughafen-Preisliste',
    taxiSubtitle:
      'In Städten läuft das offizielle UKOME-Taxameter, während ab Flughafen DLM feste Zonenpreise pro Fahrzeug auf der Tafel gelten.',
    ukomeRules: [
      { label: 'Grundpreis (Açılış)', value: '50 ₺', note: 'Startbetrag auf dem Taxameter' },
      { label: 'Kilometerpreis', value: '35 ₺/km', note: 'Tag & Nacht identischer Tarif' },
      { label: 'Mindestfahrt', value: '250 ₺', note: 'Stadtminimum (~480 ₺ ab Flughafen)' },
      { label: 'Nachtzuschlag', value: '0% (KEINER)', note: 'Rund um die Uhr gleicher Satz; gelbe Ruftasten' },
    ],
    calcTitle: 'UKOME-Taxameter-Rechner (4 Währungen)',
    calcDistanceLabel: 'Strecke (km):',
    calcEstimateLabel: 'Geschätzter UKOME-Preis:',
    calcMinNotice: 'Stadt-Mindesttarif (250 ₺ İndi-Bindi) greift.',
    calcExchangeNote: 'Richtwert-Umrechnung:',
    calcLiveSuffix: 'Live-Kurs',
    calcFallbackSuffix: 'Basiskurs',
    compareTransfersTitle: 'Lange Strecke oder Nachtankunft? Mit Festpreis-Transfer vergleichen',
    compareTransfersDesc:
      'Ab 30–50 km oder bei Nachtankünften ist ein vorab gebuchter Privattransfer inklusive Abholung oft günstiger oder preisgleich.',
    btnPortalTransfer: 'Portal-Transferrechner',
    btnKiwitaxi: 'Kiwitaxi (Festpreis)',
    btnGetTransfer: 'GetTransfer',

    ferriesEyebrow: 'SCHIFFSVERBINDUNGEN · GRIECHENLAND, BODRUM & WASSERTAXIS',
    ferriesTitle: 'Fährverbindungen 2026 & lokale Bootsshuttles',
    ferriesSubtitle:
      '4 reguläre Fährlinien (3 nach Griechenland + 1 Autofähre nach Bodrum) plus sommerliche Wassertaxis und Flussboote.',
    gocekNoteTitle: 'Wichtiger Hinweis zu Göcek und Dalaman',
    gocekNoteDesc:
      'Ab Göcek oder Dalaman verkehren KEINE Linienfähren zu griechischen Inseln (nur private Charteryachten). Für Rhodos nutzen Sie Marmaris oder Fethiye, für Meis Kaş.',
    portOnMapBtn: 'Hafen auf Karte ↑',
    scheduleBtn: 'Fahrplan & Reederei',
    waterTaxiTitle: 'Lokale Wassertaxis & Flussboote',

    overlandEyebrow: 'TÜRKEI ALS DREHSCHEIBE · FERNBUSSE & FÄHREN INS AUSLAND',
    overlandTitle: 'Überlandreisen ab Dalaman über Ankara & Istanbul nach Georgien, Europa & Nordzypern',
    overlandSubtitle:
      'Direkte Auslandsbusse starten nicht am DLM, doch das türkische Fernbusnetz verbindet alles effizient mit 1 Umstieg: Über Nacht nach Ankara AŞTİ (ideal für Georgien/Kaukasus), Istanbul Esenler (Tor nach Europa) oder Hafen Taşucu (Nordzypern).',
    step1Title: 'Schritt 1. Von Dalaman / Fethiye / Marmaris zum Haupt-Drehkreuz',
    step1Badge: '1 Umstieg ab Küste',
    step1RecommendedHub: 'Zentraler Knotenpunkt für Georgien & den Osten',
    step1CarriersLabel: 'Anbieter:',
    step1TicketsBtn: 'Tickets auf Obilet prüfen',
    step2Title: 'Schritt 2. Weiterverbindungen ins Ausland, Preise 2026 & realer Grenzstatus',
    regionAll: 'Alle Regionen',
    regionCaucasus: 'Georgien & Armenien',
    regionEurope: 'Europa & Balkan',
    regionCyprus: 'Nordzypern',
    regionMiddleEast: 'Syrien & Libanon',
    statusOpen: 'Offen (1 Umstieg)',
    statusViaGeorgia: 'Direktgrenze zu · über Georgien',
    statusRestricted: 'Keine Touristenbusse · besser Flug',
    borderGateLabel: 'Grenze / Hafen:',
    totalEstimateLabel: 'Gesamtkosten ab Region:',
    operatorsLabel: 'Reedereien / Bus:',

    rentalsEyebrow: 'MIETWAGEN, ROLLER, SPRACHFÜHRER & FAQ',
    rentalsTitle: 'Fahrzeugmiete, Göcek-Tunnel, 6 türkische Sätze & FAQ',
    rentalsSubtitle:
      'Praxiswissen zu Mautgebühren, Mietoptionen ohne Kreditkarte, hilfreichen Sätzen und den wichtigsten Fragen.',
    carRentalTitle: 'Mietwagen ohne hohe Kaution',
    carRentalDesc:
      'Ideal für Kaputaş, Kayaköy, die Datça-Halbinsel und abgelegene Buchten — Übergabe am DLM oder direkt am Hotel.',
    carRentalBtn: 'Localrent in Muğla prüfen',
    carPortalBtn: 'Portal Mietwagen-Guide →',
    bikeRentalTitle: 'Roller & Motorräder in Fethiye, Kaş & Marmaris',
    bikeRentalDesc:
      'Perfekt im Hochsommer, um Staus vor Ölüdeniz und Parkplatzsuche in Kaş zu umgehen.',
    bikeRentalBtn: 'BikesBooking vergleichen',
    tunnelNoteTitle: 'Mautpflichtiger Göcek-Tunnel (D400): 75 ₺ pro Durchfahrt',
    tunnelNoteDesc:
      'An der Schranke wird KEIN Bargeld angenommen: Mietwagen nutzen HGS oder kontaktlose Kreditkarte am mobilen Terminal.',
    phrasesTitle: '6 praktische Sätze für Bus & Taxi',
    phrasesSubtitle: 'Einfach vorlesen oder dem Fahrer auf dem Handy zeigen:',
    faqTitle: 'Häufige Fragen zum Nahverkehr in Dalaman',
  },
  tr: {
    visualEyebrow: 'GÖRSEL REHBER • SOKAKTA VE TERMİNALDE NE ARAMALI?',
    visualTitle: 'Bölgedeki Havalimanı Servisleri, Dolmuşlar, Sarı Taksiler ve Feribotlar',
    visualSubtitle:
      'Havalimanından çıktığınızda veya durakta beklerken MUTTAŞ/HAVAŞ otobüslerini, ilçe dolmuşlarını ve resmi taksileri ilk bakışta tanımanız için gerçek fotoğraflar.',
    photoCreditPrefix: 'Fotoğraf:',

    mapEyebrow: 'ETKİLEŞİMLİ OTOGAR VE FERİBOT LİMANI HARİTASI',
    mapTitle: '10 Otogar, Dalaman Havalimanı (DLM) ve 4 Feribot Limanı Tek Haritada',
    mapSubtitle:
      'Şehirlerarası ve ilçe arası aktarmalar ilçe otogarlarından yapılır. Kategori seçin veya aşağıdaki listeden bir durak tıklayarak haritada konumunu ve Google Maps rotasını açın.',
    filterAll: 'Tümü (15)',
    filterOtogar: 'Otogarlar (10)',
    filterFerry: 'Feribot Limanları (4)',
    filterAirport: 'DLM Havalimanı (1)',
    directoryTitle: 'Bölge Otogarları ve İskeleleri Rehberi',
    landmarkLabel: 'Konum:',
    linesLabel: 'Önemli hatlar:',
    paymentLabel: 'Ödeme:',
    focusOnMapBtn: 'Haritada Göster ↑',
    googleMapsBtn: 'Google Maps',
    resortGuideBtn: 'Bölge Rehberi →',

    busesEyebrow: 'TOPLU TAŞIMA · 2026 TARİFELERİ',
    busesTitle: 'MUTTAŞ / HAVAŞ Servisleri, MuğlaKart ve Dolmuş Hatları',
    busesSubtitle:
      '2026 Muğla Büyükşehir resmi ücret tablosu ve Fethiye, Marmaris/Datça ile Dalaman çevresi dolmuş kümeleri.',
    kasAlertTitle: 'Önemli İl Sınırı Uyarısı: Kalkan ve Kaş’ta MuğlaKart Geçmez!',
    kasAlertDesc:
      'Kalkan ve Kaş idari olarak Antalya iline bağlıdır; bu nedenle MUTTAŞ ve MuğlaKart burada sona erer. Fethiye Otogarı’ndan kalkan Batı Antalya araçlarında nakit TL veya temassız banka kartı kullanılır.',
    dlmCtaTitle: 'Dalaman Havalimanı içinde otobüslerin tam yerini görmek ister misiniz?',
    dlmCtaDesc:
      'İlçe dolmuşları havalimanı içine girmez. DLM İç Hatlar T1 çıkışındaki MUTTAŞ ve HAVAŞ peronlarını havalimanı şemamızda inceleyin.',
    dlmCtaBtn: 'DLM Otobüs Şemasını Aç →',
    fareTableTitle: 'Onaylı MUTTAŞ ve MuğlaKart Ücretleri (2026)',
    colRoute: 'Güzergâh',
    colMuglaKart: 'MuğlaKart / NFC',
    col2Ride: '2 Binişlik (Kullan-At)',
    colNotes: 'Notlar',
    dolmusExplorerTitle: 'Bölgelere Göre Dolmuş Hatları',
    clusterFethiye: 'Fethiye, Ölüdeniz & Kaş',
    clusterMarmaris: 'Marmaris, İçmeler & Datça',
    clusterDalaman: 'Dalaman, Dalyan & Göcek',
    appsTitle: 'Muğla’da Gerçekten İşe Yarayan Ulaşım Uygulamaları',
    appsList: [
      {
        name: 'MuğlaApp',
        role: 'Muğla Büyükşehir resmi uygulaması: MUTTAŞ hatları, en yakın durak ve canlı araç takip sistemi.',
      },
      {
        name: 'MUTTAŞ (muttas.com.tr)',
        role: 'DLM iç hat uçuş saatlerine göre güncellenen havalimanı servis çizelgeleri.',
      },
      {
        name: 'Obilet',
        role: 'Antalya, İzmir, Ankara ve İstanbul yönüne Pamukkale, Kamil Koç, Metro biletleri.',
      },
      {
        name: 'Moovit',
        role: 'Fethiye ve Marmaris içi aktarmalı durak rehberi.',
      },
    ],

    taxiEyebrow: 'UKOME 2026 TAKSİMETRE & DLM KOOPERATİF LİSTESİ',
    taxiTitle: 'Bölge Taksileri: UKOME Taksimetre Kuralları ve DLM Fiyat Panosu',
    taxiSubtitle:
      'Muğla genelinde resmi taksimetre tarifesi uygulanır; Dalaman Havalimanı çıkışında ise kooperatifin sabit bölge fiyatları geçerlidir.',
    ukomeRules: [
      { label: 'Açılış Ücreti', value: '50 ₺', note: 'Taksimetre başlangıç tutarı' },
      { label: 'Kilometre Başı', value: '35 ₺/km', note: 'Gece-gündüz tek tarife' },
      { label: 'İndi-Bindi (Min.)', value: '250 ₺', note: 'Şehir içi minimum (DLM kısa mesafe ~480 ₺)' },
      { label: 'Gece Farkı', value: '%0 (YOK)', note: 'Türkiye’de gece zammı yoktur; sarı direk butonları' },
    ],
    calcTitle: 'UKOME Taksimetre Ücret Hesaplayıcı',
    calcDistanceLabel: 'Tahmini mesafe (km):',
    calcEstimateLabel: 'Tahmini UKOME taksimetre tutarı:',
    calcMinNotice: 'Şehir içi indi-bindi alt sınırı (250 ₺) uygulanır.',
    calcExchangeNote: 'Yaklaşık kur karşılığı:',
    calcLiveSuffix: 'güncel kur',
    calcFallbackSuffix: 'referans kur',
    compareTransfersTitle: 'Uzun Mesafe veya Gece İnişi mi? Sabit Transferle Kıyaslayın',
    compareTransfersDesc:
      '30–50 km üzerindeki güzergâhlarda ve gece gelişlerinde karşılama dahil ön rezervasyonlu VIP transfer sıklıkla benzer veya daha ekonomiktir.',
    btnPortalTransfer: 'Portal Transfer Hesaplayıcı',
    btnKiwitaxi: 'Kiwitaxi (Sabit)',
    btnGetTransfer: 'GetTransfer',

    ferriesEyebrow: 'DENİZ ULAŞIMI · YUNAN ADALARI, BODRUM & TEKNELER',
    ferriesTitle: '2026 Feribot Hatları ve Yerel Deniz Dolmuşları',
    ferriesSubtitle:
      '3 uluslararası Yunanistan hattı ve 1 iç hat arabalı Bodrum feribotunun yanı sıra yazlık nehir/koy dolmuş tekneleri.',
    gocekNoteTitle: 'Göcek ve Dalaman Hakkında Önemli Bilgi',
    gocekNoteDesc:
      'Göcek veya Dalaman’dan Yunan adalarına tarifeli yolcu feribotu YOKTUR (Göcek’ten yalnızca özel yat turları kalkar). Rodos için Marmaris/Fethiye, Meis için Kaş limanını kullanın.',
    portOnMapBtn: 'Limanı Haritada Gör ↑',
    scheduleBtn: 'Sefer ve İşletmeci',
    waterTaxiTitle: 'Yerel Deniz Taksileri ve Nehir Tekneleri',

    overlandEyebrow: 'KAVŞAK NOKTASI TÜRKİYE · OTOBÜS VE FERİBOTLA YURT DIŞINA ÇIKIŞ',
    overlandTitle: 'Dalaman’dan Ankara ve İstanbul Üzerinden Gürcistan, Avrupa ve KKTC’ye Kara/Deniz Rotaları',
    overlandSubtitle:
      'Dalaman’dan doğrudan uluslararası otobüs kalkmaz; ancak gece otobüsleriyle Ankara AŞTİ (Gürcistan ve doğu için ideal tek aktarma), İstanbul Esenler (Avrupa kapısı) veya Taşucu’na (KKTC feribotu) kolayca ulaşılır.',
    step1Title: '1. Adım: Dalaman / Fethiye / Marmaris’ten Ana Aktarma Merkezine Ulaşım',
    step1Badge: 'Tek aktarmalı bağlantı',
    step1RecommendedHub: 'Gürcistan ve Doğu Anadolu için en pratik merkez',
    step1CarriersLabel: 'Firmalar:',
    step1TicketsBtn: 'Obilet’te Seferleri Gör',
    step2Title: '2. Adım: Yurt Dışı Hatlar, 2026 Maliyetleri ve Güncel Sınır Durumu',
    regionAll: 'Tüm Bölgeler',
    regionCaucasus: 'Gürcistan & Ermenistan',
    regionEurope: 'Avrupa & Balkanlar',
    regionCyprus: 'Kuzey Kıbrıs (KKTC)',
    regionMiddleEast: 'Suriye & Lübnan',
    statusOpen: 'Aktarma ile açık',
    statusViaGeorgia: 'Doğrudan sınır kapalı · Gürcistan üzeri',
    statusRestricted: 'Turistik otobüs yok · uçak önerilir',
    borderGateLabel: 'Sınır / Liman:',
    totalEstimateLabel: 'Bölgeden toplam süre/tutar:',
    operatorsLabel: 'İşletmeciler:',

    rentalsEyebrow: 'ARAÇ & SCOOTER KİRALAMA, KALIP İFADELER & SSS',
    rentalsTitle: 'Kiralık Araç, Göcek Tüneli, 6 Pratik İfade ve Sık Sorulan Sorular',
    rentalsSubtitle:
      'Yola çıkmadan bilmeniz gereken geçiş ücretleri, yerel ifadeler ve pratik yanıtlar.',
    carRentalTitle: 'Düşük / Depozitosuz Araç Kiralama',
    carRentalDesc:
      'Kaputaş, Kayaköy, Datça koyları ve yaylalar için en özgür seçenek. Havalimanına veya otele teslim imkânı.',
    carRentalBtn: 'Localrent ile Araç Bul',
    carPortalBtn: 'Portal Araç Kiralama Rehberi →',
    bikeRentalTitle: 'Fethiye, Kaş ve Marmaris’te Scooter Kiralama',
    bikeRentalDesc:
      'Yazın Ölüdeniz ve Kaş merkezindeki park yeri sorunundan kurtulmak için ideal.',
    bikeRentalBtn: 'BikesBooking Kıyasla',
    tunnelNoteTitle: 'Göcek Tüneli (D400): Geçiş Başına 75 ₺',
    tunnelNoteDesc:
      'Gişede nakit geçmez: kiralık araçlarda HGS etiketiyle otomatik düşer veya görevlinin mobil POS cihazında temassız kartla ödenir.',
    phrasesTitle: 'Otobüs ve Taksilerde Hayat Kurtaran 6 İfade',
    phrasesSubtitle: 'Türkçe okunuşuyla seslenin veya şoföre gösterin:',
    faqTitle: 'Bölge Ulaşımı Hakkında Sık Sorulan Sorular',
  },
};

export default function TransportClient({ locale: rawLocale }: { locale: string }) {
  const locale = resolveTransportLocale(rawLocale);
  const t = COPY[locale];

  // Interactive Map State
  const [mapCategory, setMapCategory] = useState<'all' | TransitNodeCategory>('all');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('dlm-airport');

  // Dolmuş Cluster Filter
  const [activeCluster, setActiveCluster] = useState<DolmusClusterId>('fethiye');

  // UKOME Calculator State
  const [taxiKm, setTaxiKm] = useState<number>(18);
  const [rates, setRates] = useState(FALLBACK_TRY_RATES);
  const [isLiveRates, setIsLiveRates] = useState(false);

  // Overland Region Filter
  const [overlandRegion, setOverlandRegion] = useState<OverlandRegionId>('all');

  // FAQ Accordion State
  const [openFaqId, setOpenFaqId] = useState<string>(TRANSPORT_FAQS[0]?.id || 'faq-muglakart');

  useEffect(() => {
    let cancelled = false;
    fetch('https://open.er-api.com/v6/latest/TRY')
      .then((r) => r.json())
      .then((json) => {
        if (cancelled) return;
        const r = json?.rates;
        if (r && typeof r.EUR === 'number' && typeof r.USD === 'number' && typeof r.RUB === 'number') {
          setRates({
            EUR: r.EUR,
            USD: r.USD,
            RUB: r.RUB,
          });
          setIsLiveRates(true);
        }
      })
      .catch(() => {
        // Keep safe baseline FX fallback rates
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const visibleNodes = useMemo(() => {
    if (mapCategory === 'all') return TRANSIT_MAP_NODES;
    return TRANSIT_MAP_NODES.filter((node) => node.category === mapCategory);
  }, [mapCategory]);

  const activeClusterRoutes = useMemo(
    () => DOLMUS_CLUSTER_ROUTES.filter((r) => r.cluster === activeCluster),
    [activeCluster]
  );

  const visibleOverlandRoutes = useMemo(() => {
    if (overlandRegion === 'all') return INTERNATIONAL_OVERLAND_ROUTES;
    return INTERNATIONAL_OVERLAND_ROUTES.filter((r) => r.region === overlandRegion);
  }, [overlandRegion]);

  const estimatedTry = Math.max(
    UKOME_MIN_FARE_TRY,
    Math.round(UKOME_FLAG_DROP_TRY + taxiKm * UKOME_PER_KM_TRY)
  );
  const isMinApplied = UKOME_FLAG_DROP_TRY + taxiKm * UKOME_PER_KM_TRY < UKOME_MIN_FARE_TRY;
  const estimatedEur = Math.round(estimatedTry * rates.EUR);
  const estimatedUsd = Math.round(estimatedTry * rates.USD);
  const estimatedRub = Math.round(estimatedTry * rates.RUB);

  const formatNum = (val: number) =>
    val.toLocaleString(locale === 'ru' ? 'ru-RU' : locale === 'de' ? 'de-DE' : 'en-US');

  const focusNodeOnMap = (nodeId: string, resetToAll = false) => {
    if (resetToAll) {
      setMapCategory('all');
    }
    setSelectedNodeId(nodeId);
    if (typeof window !== 'undefined') {
      document.getElementById('otogar-map')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const getStatusBadgeStyle = (status: OverlandRouteStatus) => {
    if (status === 'open') {
      return {
        label: t.statusOpen,
        classes: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      };
    }
    if (status === 'via_georgia') {
      return {
        label: t.statusViaGeorgia,
        classes: 'bg-amber-50 text-amber-900 border-amber-300',
      };
    }
    return {
      label: t.statusRestricted,
      classes: 'bg-rose-50 text-rose-900 border-rose-200',
    };
  };

  return (
    <div className="space-y-12 md:space-y-16">
      {/* ===================================================================== */}
      {/* 1. VISUAL FIELD GUIDE (REAL TRANSPORT PHOTOS)                         */}
      {/* ===================================================================== */}
      <section id="visual-guide" className="scroll-mt-24 space-y-6">
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-700 block">
            {t.visualEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.visualTitle}
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.visualSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {VISUAL_TRANSPORT_CARDS.map((card) => (
            <article
              key={card.id}
              className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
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

                <div className="p-5 space-y-3">
                  <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                    {card.title[locale]}
                  </h3>

                  <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
                    {card.visualSigns.map((sign, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <FaCheckCircle
                          size={12}
                          className="text-emerald-600 mt-0.5 flex-shrink-0"
                        />
                        <span>{sign[locale]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-slate-100 space-y-2">
                <div className="text-xs font-extrabold text-cyan-800 bg-cyan-50/70 border border-cyan-100 rounded-xl px-3 py-2">
                  {card.paymentSummary[locale]}
                </div>
                <div className="text-[11px] text-slate-400 truncate">
                  {t.photoCreditPrefix}{' '}
                  <a
                    href={card.photoSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-slate-600 underline decoration-slate-300"
                  >
                    {card.photoCredit}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. INTERACTIVE OTOGAR, AIRPORT & FERRY PORT MAP                       */}
      {/* ===================================================================== */}
      <section
        id="otogar-map"
        className="scroll-mt-24 bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-6"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700 block">
              {t.mapEyebrow}
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              {t.mapTitle}
            </h2>
            <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.mapSubtitle}</p>
          </div>

          <div className="flex flex-wrap gap-2 flex-shrink-0">
            {(
              [
                { id: 'all', label: t.filterAll },
                { id: 'otogar', label: t.filterOtogar },
                { id: 'ferry', label: t.filterFerry },
                { id: 'airport', label: t.filterAirport },
              ] as const
            ).map((btn) => {
              const active = mapCategory === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setMapCategory(btn.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-colors ${
                    active
                      ? 'bg-cyan-600 text-white border-cyan-600 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        <TransportNetworkMap
          locale={locale}
          categoryFilter={mapCategory}
          onCategoryChange={setMapCategory}
          selectedNodeId={selectedNodeId}
          onSelectNode={setSelectedNodeId}
        />

        {/* Synchronized Station & Port Cards Directory */}
        <div className="space-y-4 pt-2">
          <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
            <FaMapMarkedAlt className="text-cyan-700" size={16} />
            <span>
              {t.directoryTitle} ({visibleNodes.length})
            </span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {visibleNodes.map((node) => {
              const isSelected = node.id === selectedNodeId;
              const [lng, lat] = node.coordinates;
              const gmapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
              const badgeBg =
                node.category === 'otogar'
                  ? 'bg-sky-600'
                  : node.category === 'ferry'
                  ? 'bg-teal-600'
                  : 'bg-cyan-600';

              return (
                <div
                  key={node.id}
                  className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 transition-all ${
                    isSelected
                      ? 'border-cyan-500 bg-cyan-50/45 shadow-md ring-1 ring-cyan-500/30'
                      : 'border-slate-200 bg-slate-50/60 hover:bg-white'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`w-7 h-7 rounded-full ${badgeBg} text-white text-xs font-extrabold inline-flex items-center justify-center flex-shrink-0`}
                        >
                          {node.number}
                        </span>
                        <div>
                          <h4 className="text-sm font-extrabold text-slate-900 leading-snug">
                            {node.name[locale]}
                          </h4>
                          <p className="text-[11px] font-semibold text-cyan-800">
                            {node.subtitle[locale]}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1 text-xs text-slate-600 leading-relaxed pt-1">
                      <p>
                        <strong className="text-slate-800">{t.landmarkLabel}</strong>{' '}
                        {node.landmark[locale]}
                      </p>
                      <p>
                        <strong className="text-slate-800">{t.linesLabel}</strong>{' '}
                        {node.keyLines[locale]}
                      </p>
                      <p>
                        <strong className="text-slate-800">{t.paymentLabel}</strong>{' '}
                        {node.paymentNote[locale]}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/70">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => focusNodeOnMap(node.id)}
                        className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white text-[11px] font-bold transition-colors"
                      >
                        {t.focusOnMapBtn}
                      </button>
                      <a
                        href={gmapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-[11px] font-bold inline-flex items-center gap-1"
                      >
                        <FaMapMarkerAlt size={10} className="text-rose-500" />
                        <span>{t.googleMapsBtn}</span>
                      </a>
                    </div>
                    {node.resortSlug && (
                      <Link
                        href={`/${locale}/resorts/${node.resortSlug}`}
                        className="text-[11px] font-extrabold text-cyan-700 hover:underline"
                      >
                        {t.resortGuideBtn}
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3. PUBLIC TRANSIT: MUTTAS, MUGLAKART & DOLMUS CLUSTERS                */}
      {/* ===================================================================== */}
      <section id="buses-dolmus" className="scroll-mt-24 space-y-6">
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700 block">
            {t.busesEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.busesTitle}
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.busesSubtitle}</p>
        </div>

        {/* Province Border Alert (Muğla vs Antalya) */}
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 flex items-start gap-3.5">
          <FaExclamationTriangle className="text-amber-600 mt-0.5 flex-shrink-0" size={18} />
          <div className="space-y-1">
            <h3 className="text-sm font-extrabold text-amber-950">{t.kasAlertTitle}</h3>
            <p className="text-xs sm:text-sm text-amber-900 leading-relaxed">{t.kasAlertDesc}</p>
          </div>
        </div>

        {/* Cross-link Banner to DLM Terminal Schematic */}
        <div className="rounded-3xl bg-gradient-to-r from-sky-50 via-white to-emerald-50 text-slate-900 p-6 md:p-7 border border-sky-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-5 shadow-sm">
          <div className="space-y-1.5 max-w-2xl">
            <h3 className="text-lg md:text-xl font-extrabold text-slate-900">{t.dlmCtaTitle}</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{t.dlmCtaDesc}</p>
          </div>
          <Link
            href={`/${locale}/articles/airport-dalaman#terminal-schematic`}
            className="px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 whitespace-nowrap shadow-sm transition-colors flex-shrink-0"
          >
            <FaBus size={14} />
            <span>{t.dlmCtaBtn}</span>
          </Link>
        </div>

        {/* 2026 Fare Table */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-4">
          <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
            <FaCreditCard className="text-emerald-600" size={16} />
            <span>{t.fareTableTitle}</span>
          </h3>

          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-sky-50 text-slate-800 border-b border-slate-200">
                  <th className="py-3 px-4 font-bold">{t.colRoute}</th>
                  <th className="py-3 px-4 font-bold whitespace-nowrap">{t.colMuglaKart}</th>
                  <th className="py-3 px-4 font-bold whitespace-nowrap">{t.col2Ride}</th>
                  <th className="py-3 px-4 font-bold">{t.colNotes}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MUGLA_FARES_2026.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-4 font-bold text-slate-900">{row.route[locale]}</td>
                    <td className="py-3 px-4 font-extrabold text-emerald-700 whitespace-nowrap">
                      {row.muglaKartTry}
                    </td>
                    <td className="py-3 px-4 font-semibold text-slate-600 whitespace-nowrap">
                      {row.disposable2RideTry || '—'}
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600 leading-relaxed">
                      {row.notes[locale]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Dolmuş Route Cluster Explorer + Official Apps */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div className="xl:col-span-8 bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="text-lg font-extrabold text-slate-900">{t.dolmusExplorerTitle}</h3>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: 'fethiye', label: t.clusterFethiye },
                    { id: 'marmaris', label: t.clusterMarmaris },
                    { id: 'dalaman', label: t.clusterDalaman },
                  ] as const
                ).map((tab) => {
                  const active = activeCluster === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveCluster(tab.id)}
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeClusterRoutes.map((route) => (
                <div
                  key={route.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5"
                >
                  <h4 className="text-sm font-extrabold text-slate-900">
                    {route.routeTitle[locale]}
                  </h4>
                  <div className="flex flex-wrap gap-2 text-[11px] font-bold">
                    <span className="px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-slate-700">
                      {route.duration[locale]}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800">
                      {route.frequency[locale]}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800">
                      {route.fareNote[locale]}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{route.tip[locale]}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Useful Transit Apps */}
          <div className="xl:col-span-4 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
            <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <FaMobileAlt className="text-cyan-700" size={16} />
              <span>{t.appsTitle}</span>
            </h3>
            <div className="space-y-3">
              {t.appsList.map((app) => (
                <div
                  key={app.name}
                  className="rounded-2xl border border-slate-100 bg-slate-50/80 p-3.5 space-y-1"
                >
                  <div className="text-xs font-extrabold text-slate-900">{app.name}</div>
                  <p className="text-xs text-slate-600 leading-relaxed">{app.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 4. TAXI UKOME RULES, CALCULATOR & LIVE DLM TAXI PRICE BOARD           */}
      {/* ===================================================================== */}
      <section id="taxi-ukome" className="scroll-mt-24 space-y-6">
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-700 block">
            {t.taxiEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.taxiTitle}
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.taxiSubtitle}</p>
        </div>

        {/* 4 UKOME Rule KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.ukomeRules.map((rule) => (
            <div
              key={rule.label}
              className="bg-white rounded-2xl border border-amber-200/80 p-5 shadow-sm space-y-1"
            >
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {rule.label}
              </div>
              <div className="text-2xl font-extrabold text-amber-700">{rule.value}</div>
              <div className="text-xs text-slate-600">{rule.note}</div>
            </div>
          ))}
        </div>

        {/* UKOME Calculator + Transfer Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-5">
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <FaCalculator className="text-amber-600" size={16} />
              <span>{t.calcTitle}</span>
            </h3>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-slate-700">
                <span>{t.calcDistanceLabel}</span>
                <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-extrabold">
                  {taxiKm} km
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={120}
                value={taxiKm}
                onChange={(e) => setTaxiKm(Number(e.target.value))}
                aria-label={t.calcDistanceLabel}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-semibold text-slate-400">
                <span>1 km</span>
                <span>25 km</span>
                <span>50 km</span>
                <span>90 km</span>
                <span>120 km</span>
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-sky-50 to-white border border-sky-200/80 text-slate-900 p-5 space-y-3 shadow-sm">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-700">
                {t.calcEstimateLabel}
              </div>
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="text-3xl font-extrabold text-cyan-700">
                  {formatNum(estimatedTry)} ₺
                </span>
                <span className="text-sm font-bold text-slate-600">
                  ≈ €{formatNum(estimatedEur)} · ${formatNum(estimatedUsd)} ·{' '}
                  {formatNum(estimatedRub)} ₽
                </span>
              </div>
              {isMinApplied && (
                <div className="text-xs font-semibold text-amber-700">{t.calcMinNotice}</div>
              )}
              <div className="text-[11px] text-slate-500">
                {t.calcExchangeNote} 100 ₺ ≈ €{(100 * rates.EUR).toFixed(2)} (
                {isLiveRates ? t.calcLiveSuffix : t.calcFallbackSuffix})
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/80 text-slate-900 p-6 md:p-8 border border-sky-200/80 flex flex-col justify-between gap-5 shadow-sm">
            <div className="space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-cyan-50 border border-cyan-200 flex items-center justify-center text-cyan-700">
                <FaCarSide size={18} />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 leading-snug">{t.compareTransfersTitle}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t.compareTransfersDesc}
              </p>
            </div>

            <div className="space-y-2.5">
              <Link
                href={`/${locale}/services/transfers`}
                className="w-full py-3 px-4 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <span>{t.btnPortalTransfer}</span>
                <FaArrowRight size={11} />
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={getKiwitaxiUrl({ subId: 'transport_hub_taxi' })}
                  target="_blank"
                  rel={AFFILIATE_LINK_REL}
                  className="py-2.5 px-3 rounded-xl bg-white hover:bg-sky-50 border border-slate-200 text-slate-800 text-xs font-bold text-center transition-colors"
                >
                  {t.btnKiwitaxi}
                </a>
                <a
                  href={getGetTransferUrl({ locale, subId: 'transport_hub_taxi' })}
                  target="_blank"
                  rel={AFFILIATE_LINK_REL}
                  className="py-2.5 px-3 rounded-xl bg-white hover:bg-sky-50 border border-slate-200 text-slate-800 text-xs font-bold text-center transition-colors"
                >
                  {t.btnGetTransfer}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Live-synced DLM Taxi Cooperative Tariff Table */}
        <DlmTaxiPriceTable locale={locale} />
      </section>

      {/* ===================================================================== */}
      {/* 5. FERRIES & LOCAL WATER TAXIS                                        */}
      {/* ===================================================================== */}
      <section id="ferries-boats" className="scroll-mt-24 space-y-6">
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-teal-700 block">
            {t.ferriesEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.ferriesTitle}
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.ferriesSubtitle}</p>
        </div>

        {/* Göcek No-Ferry Clarification */}
        <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-4 flex items-start gap-3">
          <FaInfoCircle className="text-teal-700 mt-0.5 flex-shrink-0" size={17} />
          <div className="space-y-0.5">
            <h3 className="text-xs sm:text-sm font-extrabold text-teal-950">{t.gocekNoteTitle}</h3>
            <p className="text-xs text-teal-900 leading-relaxed">{t.gocekNoteDesc}</p>
          </div>
        </div>

        {/* 4 Official Ferry Lines */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {FERRY_LINES_2026.map((ferry) => (
            <div
              key={ferry.id}
              className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 flex-shrink-0">
                      <FaShip size={18} />
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold text-slate-900">
                        {ferry.from[locale]} ↔ {ferry.to[locale]}
                      </h3>
                      <p className="text-xs font-semibold text-teal-800">{ferry.portName[locale]}</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-extrabold whitespace-nowrap">
                    {ferry.duration[locale]}
                  </span>
                </div>

                <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 px-3.5 py-2 text-xs font-extrabold text-emerald-900">
                  {ferry.priceBenchmark[locale]}
                </div>

                <div className="space-y-1 text-xs text-slate-600 leading-relaxed">
                  <p>
                    <strong className="text-slate-800">{ferry.seasonality[locale]}</strong>
                  </p>
                  <p>{ferry.passportNote[locale]}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => focusNodeOnMap(ferry.mapNodeId, true)}
                  className="px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold transition-colors"
                >
                  {t.portOnMapBtn}
                </button>
                <a
                  href={ferry.scheduleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <span>{t.scheduleBtn}</span>
                  <FaExternalLinkAlt size={10} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* 3 Local Water Taxi Shuttles */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
            <FaAnchor className="text-cyan-700" size={15} />
            <span>{t.waterTaxiTitle}</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {WATER_TAXI_LINES.map((wt) => (
              <div
                key={wt.id}
                className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-slate-900">{wt.route[locale]}</span>
                  <span className="px-2 py-0.5 rounded-full bg-cyan-50 text-cyan-800 text-[11px] font-bold whitespace-nowrap">
                    {wt.duration[locale]}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{wt.notes[locale]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 6. OVERLAND & SEA INTERNATIONAL ROUTES VIA ANKARA / ISTANBUL / TASUCU */}
      {/* ===================================================================== */}
      <section
        id="overland-international"
        className="scroll-mt-24 bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-8"
      >
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-700 block">
            {t.overlandEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            <FaGlobeEurope className="text-indigo-600 flex-shrink-0" size={24} />
            <span>{t.overlandTitle}</span>
          </h2>
          <p className="text-sm text-slate-600 max-w-4xl leading-relaxed">{t.overlandSubtitle}</p>
        </div>

        {/* Step 1: Trunk Hubs (Ankara AŞTİ Highlighted, Istanbul Esenler, Taşucu Port) */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base md:text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <FaRoute className="text-indigo-600" size={15} />
              <span>{t.step1Title}</span>
            </h3>
            <span className="px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-extrabold">
              {t.step1Badge}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {OVERLAND_TRUNK_HUBS.map((hub) => {
              const isAnkara = hub.id === 'ankara';
              return (
                <div
                  key={hub.id}
                  className={`rounded-2xl border p-5 flex flex-col justify-between gap-3 ${
                    isAnkara
                      ? 'border-indigo-400 bg-indigo-50/45 ring-1 ring-indigo-300/60 shadow-sm'
                      : 'border-slate-200 bg-slate-50/70'
                  }`}
                >
                  <div className="space-y-2.5">
                    {isAnkara && (
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-indigo-700 text-white text-[10px] font-extrabold uppercase tracking-wider">
                        {t.step1RecommendedHub}
                      </span>
                    )}
                    <div>
                      <h4 className="text-base font-extrabold text-slate-900">
                        {hub.hubName[locale]}
                      </h4>
                      <p className="text-xs font-semibold text-slate-500">
                        {hub.fromRegion[locale]}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="text-lg font-extrabold text-indigo-800">{hub.priceTry}</span>
                      <span className="text-xs font-bold text-slate-500">
                        ({hub.priceEurApprox})
                      </span>
                    </div>

                    <div className="text-xs font-bold text-slate-700">{hub.duration[locale]}</div>
                    <p className="text-xs text-slate-600 leading-relaxed">{hub.onwardRole[locale]}</p>
                    <p className="text-[11px] text-slate-500">
                      <strong className="text-slate-700">{t.step1CarriersLabel}</strong>{' '}
                      {hub.carriers}
                    </p>
                  </div>

                  <a
                    href={hub.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-2 px-3.5 rounded-xl border border-indigo-200 bg-white hover:bg-indigo-50 text-indigo-900 text-xs font-extrabold transition-colors"
                  >
                    <span>{t.step1TicketsBtn}</span>
                    <FaExternalLinkAlt size={10} />
                  </a>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 2: Filterable International Overland Routes */}
        <div className="space-y-4 pt-2 border-t border-slate-100">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <h3 className="text-base md:text-lg font-extrabold text-slate-900">{t.step2Title}</h3>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'all', label: t.regionAll },
                  { id: 'caucasus', label: t.regionCaucasus },
                  { id: 'europe', label: t.regionEurope },
                  { id: 'cyprus', label: t.regionCyprus },
                  { id: 'middle_east', label: t.regionMiddleEast },
                ] as const
              ).map((filter) => {
                const active = overlandRegion === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setOverlandRegion(filter.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-colors ${
                      active
                        ? 'bg-cyan-600 text-white border-cyan-600'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {visibleOverlandRoutes.map((route) => {
              const badge = getStatusBadgeStyle(route.status);
              const isInternalLink = route.bookingUrl.startsWith('/');
              const href = isInternalLink ? `/${locale}${route.bookingUrl}` : route.bookingUrl;

              return (
                <article
                  key={route.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50/50 p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5">
                        <span className="text-2xl leading-none mt-0.5" aria-hidden="true">
                          {route.countryFlag}
                        </span>
                        <div>
                          <h4 className="text-base font-extrabold text-slate-900 leading-snug">
                            {route.title[locale]}
                          </h4>
                          <span className="text-xs font-bold text-indigo-700">
                            {route.hubUsed[locale]}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold border ${badge.classes}`}
                      >
                        {badge.label}
                      </span>
                    </div>

                    <div className="text-xs text-slate-600">
                      <strong className="text-slate-800">{t.borderGateLabel}</strong>{' '}
                      {route.borderOrPort[locale]}
                    </div>

                    <div className="rounded-xl bg-white border border-slate-200/90 p-3.5 space-y-1.5 text-xs">
                      <div className="font-semibold text-slate-800">{route.leg1Summary[locale]}</div>
                      <div className="font-semibold text-indigo-900">{route.leg2Summary[locale]}</div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="px-2.5 py-1 rounded-lg bg-cyan-600 text-white font-extrabold">
                        {t.totalEstimateLabel} {route.totalPriceEstimate[locale]}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-slate-200/80 text-slate-800 font-bold">
                        {route.totalDuration[locale]}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {route.practicalNote[locale]}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      <strong className="text-slate-700">{t.operatorsLabel}</strong>{' '}
                      {route.operators}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-200/70">
                    {isInternalLink ? (
                      <Link
                        href={href}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-extrabold transition-colors"
                      >
                        <FaPlane size={11} />
                        <span>{route.bookingLabel[locale]}</span>
                      </Link>
                    ) : (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-extrabold transition-colors"
                      >
                        <span>{route.bookingLabel[locale]}</span>
                        <FaExternalLinkAlt size={10} />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 7. RENTALS, GÖCEK TUNNEL, 6 PHRASES & FAQ ACCORDION                   */}
      {/* ===================================================================== */}
      <section id="rentals-faq" className="scroll-mt-24 space-y-8">
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-700 block">
            {t.rentalsEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.rentalsTitle}
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.rentalsSubtitle}</p>
        </div>

        {/* Car & Bike Rental + Tunnel Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-700 flex items-center justify-center">
                <FaCar size={18} />
              </div>
              <h3 className="text-base font-extrabold text-slate-900">{t.carRentalTitle}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{t.carRentalDesc}</p>
            </div>
            <div className="space-y-2">
              <a
                href={getLocalrentUrl({ location: 'dlm', locale, subId: 'transport_hub_cars' })}
                target="_blank"
                rel={AFFILIATE_LINK_REL}
                className="w-full py-2.5 px-4 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>{t.carRentalBtn}</span>
                <FaExternalLinkAlt size={10} />
              </a>
              <Link
                href={`/${locale}/services/car-rental`}
                className="w-full py-2 px-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-bold text-center block transition-colors"
              >
                {t.carPortalBtn}
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <FaMotorcycle size={18} />
              </div>
              <h3 className="text-base font-extrabold text-slate-900">{t.bikeRentalTitle}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{t.bikeRentalDesc}</p>
            </div>
            <a
              href={getBikesBookingUrl({ locale, subId: 'transport_hub_bikes' })}
              target="_blank"
              rel={AFFILIATE_LINK_REL}
              className="w-full py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>{t.bikeRentalBtn}</span>
              <FaExternalLinkAlt size={10} />
            </a>
          </div>

          <div className="rounded-3xl p-6 border border-amber-200 bg-amber-50/70 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-extrabold text-sm">
                {GOCEK_TUNNEL_TOLL_TRY} ₺
              </div>
              <h3 className="text-base font-extrabold text-amber-950">{t.tunnelNoteTitle}</h3>
              <p className="text-xs text-amber-900 leading-relaxed">{t.tunnelNoteDesc}</p>
            </div>
            <Link
              href={`/${locale}/articles/airport-dalaman#dlm-map`}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-900 hover:underline"
            >
              <FaCompass size={12} />
              <span>DLM → Göcek / Fethiye Map</span>
            </Link>
          </div>
        </div>

        {/* 6 Useful Turkish Phrases */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-4">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <FaCommentDots className="text-cyan-700" size={16} />
              <span>{t.phrasesTitle}</span>
            </h3>
            <p className="text-xs text-slate-600 mt-1">{t.phrasesSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {TRANSPORT_PHRASES.map((phrase) => (
              <div
                key={phrase.id}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5"
              >
                <div className="text-sm font-extrabold text-cyan-800">{phrase.turkish}</div>
                <div className="text-[11px] font-bold text-slate-500">[{phrase.pronunciation}]</div>
                <p className="text-xs text-slate-700 leading-relaxed">{phrase.meaning[locale]}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 6-Item FAQ Accordion */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-4">
          <h3 className="text-lg md:text-xl font-extrabold text-slate-900">{t.faqTitle}</h3>
          <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden">
            {TRANSPORT_FAQS.map((faq) => {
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
        </div>
      </section>
    </div>
  );
}
