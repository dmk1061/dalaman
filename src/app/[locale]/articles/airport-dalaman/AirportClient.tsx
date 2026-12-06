"use client";

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaArrowRight,
  FaBus,
  FaCarSide,
  FaCheckCircle,
  FaChevronDown,
  FaChild,
  FaClock,
  FaCompass,
  FaExclamationTriangle,
  FaExternalLinkAlt,
  FaGlobe,
  FaInfoCircle,
  FaLuggageCart,
  FaMapMarkerAlt,
  FaMoon,
  FaPlane,
  FaPlaneArrival,
  FaPlaneDeparture,
  FaQuestionCircle,
  FaRedo,
  FaRegBuilding,
  FaSearch,
  FaShieldAlt,
  FaSuitcase,
  FaSun,
  FaTaxi,
  FaTicketAlt,
  FaUsers,
  FaWifi,
} from 'react-icons/fa';
import AirportDlmMap from '@/app/components/AirportDlmMap';
import AirportTerminalSchematic from '@/app/components/AirportTerminalSchematic';
import DlmTaxiPriceTable from '@/app/components/DlmTaxiPriceTable';
import type {
  DlmFlightsApiResponse,
  DlmFlightStatusCode,
  NormalizedDlmFlight,
} from '@/app/api/dlm-flights/route';
import {
  AIRLINE_WAVES,
  AIRPORT_FAQS,
  AIRPORT_PHRASES,
  DLM_CAMPUS_PINS,
  DLM_CORRIDOR_RESORTS,
  GOCEK_TUNNEL_MARKER,
  MONTHLY_TRAFFIC_LOAD,
  OFFICIAL_AIRPORT_LINKS,
  SCENARIO_STEPS,
  TERMINAL_SERVICES,
  type LocaleCode,
  type MapMode,
  type ScenarioTabId,
  type TerminalServiceCard,
} from '@/lib/airport-dlm';
import {
  AFFILIATE_LINK_REL,
  getAiraloTurkeyUrl,
  getCompensairUrl,
  getGetTransferUrl,
  getKiwitaxiUrl,
  getLocalrentUrl,
} from '@/lib/affiliates';

interface AirportClientProps {
  locale: LocaleCode;
}

interface ClientCopy {
  boardEyebrow: string;
  boardTitle: string;
  boardSubtitle: string;
  arrivalsTab: string;
  departuresTab: string;
  allTerminals: string;
  t2Label: string;
  t1Label: string;
  searchPlaceholder: string;
  refreshBtn: string;
  officialBoardBtn: string;
  fr24ArrivalsBtn: string;
  fr24DeparturesBtn: string;
  sourceBadge: string;
  updatedLabel: string;
  colDateTime: string;
  colFlight: string;
  colTerminal: string;
  colAirline: string;
  colRoute: string;
  colGateBelt: string;
  colStatus: string;
  gatePrefix: string;
  beltPrefix: string;
  checkinPrefix: string;
  noMatchingFlights: string;
  liveUnavailableTitle: string;
  liveUnavailableDesc: string;
  searchTicketsCta: string;
  statuses: Record<DlmFlightStatusCode, string>;

  transitEyebrow: string;
  transitTitle: string;
  transitSubtitle: string;
  publicBannerBadge: string;
  publicBannerTitle: string;
  publicBannerDesc: string;
  publicBannerBtn: string;
  publicBannerSubBtn: string;

  selectResortLabel: string;
  passengersLabel: string;
  timeOfDayLabel: string;
  daytimeLabel: string;
  nighttimeLabel: string;
  nightWarning: string;
  tunnelAlertTitle: string;
  tunnelAlertDesc: string;
  fromDlmLabel: string;
  toDlmLabel: string;

  cardPublicTitle: string;
  cardPublicDirect: string;
  cardPublicTransfer: string;
  cardTaxiTitle: string;
  cardTaxiDesc: string;
  cardVipTitle: string;
  cardVipDesc: string;
  cardCarTitle: string;
  cardCarDesc: string;
  perCarLabel: string;
  perPersonApprox: string;
  openTransportGuideBtn: string;
  bookTransferBtn: string;
  bookKiwitaxiBtn: string;
  bookGetTransferBtn: string;
  rentCarHubBtn: string;
  rentLocalrentBtn: string;

  mapEyebrow: string;
  mapTitle: string;
  mapSubtitle: string;
  campusDirectoryTitle: string;
  corridorDirectoryTitle: string;
  openGmapsBtn: string;

  scenariosEyebrow: string;
  scenariosTitle: string;
  scenariosSubtitle: string;
  tabT2: string;
  tabT1: string;
  tabDep: string;
  calcTitle: string;
  calcSubtitle: string;
  calcFlightType: string;
  calcIntl: string;
  calcDom: string;
  calcSeason: string;
  calcPeak: string;
  calcRegular: string;
  calcTotalLabel: string;
  calcDriveLabel: string;
  calcBufferLabel: string;
  calcAirportLabel: string;
  calcNote: string;

  terminalsEyebrow: string;
  terminalsTitle: string;
  terminalsSubtitle: string;
  t2CardTitle: string;
  t2CardDesc: string;
  t1CardTitle: string;
  t1CardDesc: string;
  exteriorPhotoCredit: string;
  servicesTitle: string;

  esimTitle: string;
  esimDesc: string;
  esimBtn: string;
  compTitle: string;
  compDesc: string;
  compBtn: string;
  flightsTitle: string;
  flightsDesc: string;
  flightsBtn: string;

  aviationEyebrow: string;
  aviationTitle: string;
  aviationSubtitle: string;
  seasonBarTitle: string;

  faqEyebrow: string;
  faqTitle: string;
  faqSubtitle: string;
  phrasesTitle: string;
  phrasesSubtitle: string;
  contactsTitle: string;
  crossLinksTitle: string;
}

const COPY: Record<LocaleCode, ClientCopy> = {
  ru: {
    boardEyebrow: 'ОФИЦИАЛЬНОЕ ОНЛАЙН-ТАБЛО YDA DALAMAN',
    boardTitle: 'Живые рейсы аэропорта Даламан (DLM)',
    boardSubtitle:
      'Данные подтягиваются напрямую с официального табло оператора YDA (dalamanairport.aero). Если сейчас нет прямых чартеров, здесь видны все актуальные рейсы в Стамбул, Анкару и Европу.',
    arrivalsTab: 'Прилёт',
    departuresTab: 'Вылет',
    allTerminals: 'Все терминалы',
    t2Label: 'T2 · Международный',
    t1Label: 'T1 · Внутренний',
    searchPlaceholder: 'Номер рейса, город или авиакомпания (TK, PC, SAW...)',
    refreshBtn: 'Обновить',
    officialBoardBtn: 'Сайт табло YDA',
    fr24ArrivalsBtn: 'Flightradar24 Прилёт',
    fr24DeparturesBtn: 'Flightradar24 Вылет',
    sourceBadge: 'Источник: YDA Dalaman Airport',
    updatedLabel: 'Обновлено:',
    colDateTime: 'Дата / Время',
    colFlight: 'Рейс',
    colTerminal: 'Терминал',
    colAirline: 'Авиакомпания',
    colRoute: 'Маршрут',
    colGateBelt: 'Стойка / Гейт / Лента',
    colStatus: 'Статус',
    gatePrefix: 'Гейт',
    beltPrefix: 'Лента',
    checkinPrefix: 'Стойки',
    noMatchingFlights: 'По текущему фильтру рейсов на ближайшем окне YDA нет. Попробуйте сбросить поиск или открыть архив на Flightradar24.',
    liveUnavailableTitle: 'Прямая лента табло YDA временно не отвечает',
    liveUnavailableDesc:
      'Мы принципиально не показываем вымышленные рейсы. Проверьте актуальные прилёты и вылеты DLM напрямую на официальном сайте аэропорта или на радаре Flightradar24:',
    searchTicketsCta: 'Подобрать авиабилеты в Даламан (Aviasales)',
    statuses: {
      arrived: 'Приземлился',
      departed: 'Вылетел',
      completed: 'Завершён',
      checkin: 'Регистрация',
      boarding: 'Посадка',
      gate_closed: 'Выход закрыт',
      delayed: 'Задерживается',
      cancelled: 'Отменён',
      last_call: 'Последний вызов',
      scheduled: 'По расписанию',
    },

    transitEyebrow: 'ОБЩЕСТВЕННЫЙ ТРАНСПОРТ И ВЫЕЗД НА КУРОРТЫ · ЕДИНЫЕ ТАРИФЫ 2026',
    transitTitle: 'Как уехать из аэропорта Даламан и вернуться обратно',
    transitSubtitle:
      'Сравните общественный транспорт (Muttaş / Havaş + долмуши), официальное такси, VIP-трансфер и аренду авто по одному из 10 направлений.',
    publicBannerBadge: 'ЧАСТЫЙ ВОПРОС ТУРИСТОВ · ОБЩЕСТВЕННЫЙ ТРАНСПОРТ',
    publicBannerTitle: 'Автобусы Muttaş / Havaş и долмуши в аэропорт и из аэропорта',
    publicBannerDesc:
      'Обычные маршрутки-долмуши на территорию терминалов не заезжают. Из DLM и обратно напрямую ходят большие автобусы Muttaş и Havaş (у выхода из T1): Фетхие — 360 ₺, Мармарис — 500 ₺, Гёджек / Ортаджа (D400) — 260 ₺. Для Олюдениза, Дальяна, Каша и Датчи пересадка на долмуш на Otogar. Полное расписание, MuğlaApp, карты и паромы — в нашем транспортном гиде.',
    publicBannerBtn: 'Открыть полный гид по транспорту (автобусы и долмуши) →',
    publicBannerSubBtn: 'Калькулятор VIP-трансфера',

    selectResortLabel: '1. Выберите курорт назначения (или отправления в DLM):',
    passengersLabel: '2. Сколько человек едет:',
    timeOfDayLabel: '3. Время прилёта / выезда:',
    daytimeLabel: '☀️ День (07:00–22:30)',
    nighttimeLabel: '🌙 Ночь / поздний прилёт',
    nightWarning:
      'Внимание: автобусы Muttaş/Havaş синхронизированы только с внутренними рейсами. Ночью после 23:00 при прилёте международного чартера шаттла и стыковочных долмушей может не быть — надёжнее такси или предзаказанный трансфер.',
    tunnelAlertTitle: 'На этом маршруте — платный тоннель Гёджек (75 ₺ в 2026 г.)',
    tunnelAlertDesc:
      'Наличные у шлагбаума не принимают: в прокатном авто оплата проходит через наклейку HGS или бесконтактной банковской картой через переносной терминал контролёра. В такси и VIP-трансфере тоннель обычно уже учтён или оговаривается заранее.',
    fromDlmLabel: 'Из аэропорта DLM:',
    toDlmLabel: 'Обратно в аэропорт DLM:',

    cardPublicTitle: 'Общественный транспорт (Muttaş / Havaş + долмуш)',
    cardPublicDirect: 'Прямой шаттл / трасса D400',
    cardPublicTransfer: 'С пересадкой на Otogar',
    cardTaxiTitle: 'Официальное такси кооператива DLM',
    cardTaxiDesc: 'Жёлтые машины 24/7 прямо у выхода T2/T1. Фиксированные зоны в € на стенде у дверей (или счётчик UKOME: 50 ₺ посадка + 35 ₺/км, минимум ~480 ₺ у аэропорта).',
    cardVipTitle: 'Индивидуальный VIP-трансфер (Mercedes Vito)',
    cardVipDesc: 'Встреча с табличкой у выхода, ожидание при задержке рейса, фиксированная цена за всю машину, детские кресла.',
    cardCarTitle: 'Аренда авто прямо в терминале DLM',
    cardCarDesc: 'Стойки Avis, Budget, Hertz, Sixt, Enterprise, Garenta в зале прилёта + выдача локальных прокатчиков на парковке у выхода.',
    perCarLabel: 'за машину',
    perPersonApprox: '≈ на 1 чел.',
    openTransportGuideBtn: 'Схемы автобусов и долмушей →',
    bookTransferBtn: 'Калькулятор портала',
    bookKiwitaxiBtn: 'Kiwitaxi (фикс)',
    bookGetTransferBtn: 'GetTransfer',
    rentCarHubBtn: 'Подбор авто без депозита',
    rentLocalrentBtn: 'Localrent в DLM',

    mapEyebrow: 'ИНТЕРАКТИВНАЯ КАРТА В 2 РЕЖИМАХ · КАМПУС И ПОБЕРЕЖЬЕ',
    mapTitle: 'Схема терминалов DLM и лучи выезда к 10 курортам',
    mapSubtitle:
      'Переключайте режим карты: крупный план территории (где T2, T1, остановка автобусов, такси, парковка и ближайшая АЗС перед сдачей машины) или карта выезда по трассе D400 с отметкой тоннеля Гёджек.',
    campusDirectoryTitle: '8 ключевых точек на территории DLM',
    corridorDirectoryTitle: '10 направлений выезда от DLM',
    openGmapsBtn: 'Google Maps',

    scenariosEyebrow: 'ПОШАГОВАЯ ПАМЯТКА ПАССАЖИРА',
    scenariosTitle: 'Что делать в DLM: прилёт T2, внутренний T1 и расчёт вылета',
    scenariosSubtitle:
      'Вся проверенная практика: как подключить Wi-Fi без SMS-роуминга, не переплатить в обменниках и кафе, успеть на штамп Tax Free и вовремя выехать из отеля.',
    tabT2: '✈️ Прилёт международный (T2)',
    tabT1: '🇹🇷 Прилёт внутренний (T1)',
    tabDep: '🛫 Вылет обратно и Tax Free',
    calcTitle: 'Калькулятор: во сколько выезжать из отеля в аэропорт DLM',
    calcSubtitle: 'Закладывайте запас на горные серпантины, тоннель и двойной досмотр на входе в терминал.',
    calcFlightType: 'Тип рейса:',
    calcIntl: 'Международный (T2 · +150 мин)',
    calcDom: 'Внутренний (T1 · +90 мин)',
    calcSeason: 'Сезон:',
    calcPeak: 'Пик (июль–август)',
    calcRegular: 'Весна / осень / зима',
    calcTotalLabel: 'Рекомендуем выезжать за:',
    calcDriveLabel: 'Чистая дорога',
    calcBufferLabel: 'Запас на трафик / тоннель',
    calcAirportLabel: 'Досмотр и регистрация в DLM',
    calcNote: 'Если едете с пересадкой на автобусе Muttaş (из Каша, Датчи или Олюдениза), добавьте ещё +30–45 минут на ожидание стыковки на Otogar.',

    terminalsEyebrow: 'ТЕРМИНАЛЫ, СЕРВИСЫ И МОБИЛЬНАЯ СВЯЗЬ',
    terminalsTitle: 'Терминалы T2 и T1, лаунжи, связь и права пассажира',
    terminalsSubtitle:
      'Два корпуса соединены ровной пешеходной дорожкой вдоль фасада (300 метров, 3–5 минут пешком даже с чемоданами).',
    t2CardTitle: 'Терминал 2 — Международный (2018)',
    t2CardDesc:
      'Четыре уровня, просторные залы вылета и Duty Free, CIP Lounge, Fast Track, 24/7 упаковка и хранение багажа, стойки проката авто и белые киоски Wi-Fi.',
    t1CardTitle: 'Терминал 1 — Внутренний',
    t1CardDesc:
      'Компактный терминал для рейсов из Стамбула (IST/SAW) и Анкары. Багаж выдают быстро, а автобусы Muttaş и Havaş стоят прямо у выходных дверей.',
    exteriorPhotoCredit: 'Фото комплекса терминалов: Elelicht / Wikimedia Commons (CC BY-SA 3.0)',
    servicesTitle: 'Ключевые сервисы аэропорта',

    esimTitle: 'eSIM для Турции до вылета (Airalo)',
    esimDesc: 'Не переплачивайте на стойках SIM в зале прилёта — активируйте интернет на телефоне за 2 минуты ещё дома и вызывайте навигатор сразу у трапа.',
    esimBtn: 'Оформить eSIM в Airalo',
    // SOURCE [28.11.2026]: Регламент EC 261/2004 и турецкий регламент SHY-Yolcu о компенсациях до 600 EUR за задержку/отмену рейса / Compensair (URL: https://www.compensair.com/en/)
    compTitle: 'Задержка или отмена рейса? До €600 (Compensair)',
    compDesc: 'Если рейс в Даламан или обратно задержали на 3+ часа либо отменили, проверьте право на компенсацию по нормам EC 261 и турецкого регламента SHY-Yolcu.',
    compBtn: 'Проверить рейс на Compensair',
    flightsTitle: 'Поиск авиабилетов в Даламан (DLM)',
    flightsDesc: 'Сравнение прямых летних рейсов и круглогодичных стыковок через Стамбул с ценами в RUB, EUR и TRY.',
    flightsBtn: 'Подобрать перелёт на сайте →',

    aviationEyebrow: 'ГЕОГРАФИЯ И СЕЗОННОСТЬ ПОЛЁТОВ',
    aviationTitle: 'Авиасообщение DLM по месяцам и волнам трафика',
    aviationSubtitle:
      'Международный терминал набирает полную мощность с апреля по октябрь (120+ направлений), а внутренний T1 связывает побережье со Стамбулом и Анкарой круглый год.',
    seasonBarTitle: 'Интенсивность рейсов в DLM по месяцам года:',

    faqEyebrow: 'ЧАСТЫЕ ВОПРОСЫ, ФРАЗЫ И КОНТАКТЫ',
    faqTitle: 'Ответы на главные вопросы, 6 фраз на турецком и официальные контакты',
    faqSubtitle: 'Проверенные ответы на вопросы туристов о ночных автобусах, долмушах, тоннеле Гёджек, Tax Free и Wi-Fi.',
    phrasesTitle: '6 коротких фраз в аэропорту и транспорте',
    phrasesSubtitle: 'Покажите на экране или прочтите — в терминале, на остановке Muttaş или на заправке перед сдачей машины:',
    contactsTitle: 'Официальные ресурсы и контакты DLM',
    crossLinksTitle: 'Куда перейти дальше по планированию',
  },
  en: {
    boardEyebrow: 'OFFICIAL YDA DALAMAN FLIGHT BOARD',
    boardTitle: 'Live Arrivals & Departures at Dalaman (DLM)',
    boardSubtitle:
      'Pulled directly from airport operator YDA (dalamanairport.aero). Even outside peak summer charter hours, you can monitor live Istanbul, Ankara, and European flights here.',
    arrivalsTab: 'Arrivals',
    departuresTab: 'Departures',
    allTerminals: 'All Terminals',
    t2Label: 'T2 · International',
    t1Label: 'T1 · Domestic',
    searchPlaceholder: 'Filter by flight number, city, or airline (TK, PC, SAW...)',
    refreshBtn: 'Refresh',
    officialBoardBtn: 'Official YDA Board',
    fr24ArrivalsBtn: 'Flightradar24 Arrivals',
    fr24DeparturesBtn: 'Flightradar24 Departures',
    sourceBadge: 'Source: YDA Dalaman Airport',
    updatedLabel: 'Updated:',
    colDateTime: 'Date / Time',
    colFlight: 'Flight',
    colTerminal: 'Terminal',
    colAirline: 'Airline',
    colRoute: 'Origin / Destination',
    colGateBelt: 'Check-in / Gate / Belt',
    colStatus: 'Status',
    gatePrefix: 'Gate',
    beltPrefix: 'Belt',
    checkinPrefix: 'Desk',
    noMatchingFlights: 'No flights match your filter in the current YDA window. Clear the filter or check Flightradar24.',
    liveUnavailableTitle: 'Live YDA feed is temporarily unreachable',
    liveUnavailableDesc:
      'We never display fabricated flight rows. Check real-time DLM arrivals and departures directly on the official YDA website or Flightradar24:',
    searchTicketsCta: 'Search Flights to Dalaman (DLM)',
    statuses: {
      arrived: 'Landed',
      departed: 'Departed',
      completed: 'Completed',
      checkin: 'Check-in Open',
      boarding: 'Boarding',
      gate_closed: 'Gate Closed',
      delayed: 'Delayed',
      cancelled: 'Cancelled',
      last_call: 'Final Call',
      scheduled: 'Scheduled',
    },

    transitEyebrow: 'PUBLIC TRANSIT & RESORT EXIT PLANNER · 2026 BENCHMARKS',
    transitTitle: 'Leaving Dalaman Airport & Getting Back for Your Flight',
    transitSubtitle:
      'Compare official Muttaş / Havaş buses & dolmuş links, cooperative taxis, private VIP transfers, and terminal car rentals across 10 destinations.',
    publicBannerBadge: 'TOP TRAVELER QUESTION · PUBLIC TRANSPORT',
    publicBannerTitle: 'Muttaş / Havaş Coaches & Dolmuş Connections to and from DLM',
    publicBannerDesc:
      'Regular town dolmuş minibuses do not drive inside the terminal grounds. Direct public transit uses Muttaş and Havaş coaches outside T1: 360 ₺ to Fethiye, 500 ₺ to Marmaris, and 260 ₺ to Göcek/Ortaca (D400). For Ölüdeniz, Dalyan, Kaş, or Datça, switch to a local dolmuş at the Otogar. See full bus, ferry, and MuğlaApp details in our Transport Guide.',
    publicBannerBtn: 'Open Full Public Transport & Dolmuş Guide →',
    publicBannerSubBtn: 'Open Portal Transfer Calculator',

    selectResortLabel: '1. Select Resort (From DLM / To DLM):',
    passengersLabel: '2. Travelers:',
    timeOfDayLabel: '3. Arrival Window:',
    daytimeLabel: '☀️ Daytime (07:00–22:30)',
    nighttimeLabel: '🌙 Late Night / Overnight',
    nightWarning:
      'Heads-up: Muttaş/Havaş coaches sync primarily with incoming domestic flights. After 23:00 on an international charter, shuttles and local dolmuş connections may not be running — book a transfer or take a curb taxi.',
    tunnelAlertTitle: 'Route passes through Göcek Toll Tunnel (75 ₺ in 2026)',
    tunnelAlertDesc:
      'Cash is NOT accepted at the gate: rental cars pay via windshield HGS tag (settled at drop-off) or by tapping a contactless bank card with the gate attendant. Taxis & private transfers handle tolls directly.',
    fromDlmLabel: 'From DLM Airport:',
    toDlmLabel: 'Return to DLM:',

    cardPublicTitle: 'Public Bus (Muttaş / Havaş + Dolmuş)',
    cardPublicDirect: 'Direct Coach / D400 Stop',
    cardPublicTransfer: 'Via Otogar Connection',
    cardTaxiTitle: 'Official DLM Cooperative Taxi',
    cardTaxiDesc: '24/7 yellow taxis right outside T2/T1 arrivals. Long resort runs follow fixed Euro zone rates on the signboard (short rides use UKOME meter: 50 ₺ + 35 ₺/km, ~480 ₺ airport min).',
    cardVipTitle: 'Pre-Booked VIP Minivan (Mercedes Vito)',
    cardVipDesc: 'Arrival hall meet & greet, flight delay tracking, locked price per vehicle, luggage room & child seats.',
    cardCarTitle: 'Car Rental at DLM Terminal',
    cardCarDesc: '24-hour Avis, Budget, Hertz, Sixt, Enterprise & Garenta desks inside arrivals, plus local agencies delivering to the forecourt.',
    perCarLabel: 'per car',
    perPersonApprox: '≈ per pax',
    openTransportGuideBtn: 'Bus & Dolmuş Guide →',
    bookTransferBtn: 'Portal Estimator',
    bookKiwitaxiBtn: 'Kiwitaxi (Fixed)',
    bookGetTransferBtn: 'GetTransfer',
    rentCarHubBtn: 'No-Deposit Car Guide',
    rentLocalrentBtn: 'Localrent at DLM',

    mapEyebrow: '2-MODE INTERACTIVE MAP · TERMINAL CAMPUS & 10 RESORTS',
    mapTitle: 'DLM Campus Layout & Coastal D400 Corridors',
    mapSubtitle:
      'Switch between a close-up of T1, T2, shuttle bays, taxi rank, parking & the nearest fuel station before car return, or the regional coast map showing all 10 resorts and the Göcek Tunnel.',
    campusDirectoryTitle: '8 Key Spots on DLM Campus',
    corridorDirectoryTitle: '10 Coastal Destinations From DLM',
    openGmapsBtn: 'Google Maps',

    scenariosEyebrow: 'STEP-BY-STEP PASSENGER PLAYBOOK',
    scenariosTitle: 'Inside DLM: International T2, Domestic T1 & Departure Timing',
    scenariosSubtitle:
      'Tested arrival and departure advice: passport-kiosk Wi-Fi without roaming SMS, currency/SIM markups, Tax Free customs stamps before bag drop, and departure buffer math.',
    tabT2: '✈️ International Arrival (T2)',
    tabT1: '🇹🇷 Domestic Arrival (T1)',
    tabDep: '🛫 Departure & Tax Free',
    calcTitle: 'Departure Timing Calculator: When to Leave Your Hotel',
    calcSubtitle: 'Factors in mountain/D400 drive times, summer bottlenecks, and Turkey’s two-stage terminal security.',
    calcFlightType: 'Flight Type:',
    calcIntl: 'International (T2 · +150 min)',
    calcDom: 'Domestic (T1 · +90 min)',
    calcSeason: 'Season:',
    calcPeak: 'Peak (Jul–Aug)',
    calcRegular: 'Spring / Autumn / Winter',
    calcTotalLabel: 'Leave your hotel at least:',
    calcDriveLabel: 'Base drive',
    calcBufferLabel: 'Traffic / tunnel buffer',
    calcAirportLabel: 'Terminal security & bag drop',
    calcNote: 'If traveling by Muttaş/dolmuş via an Otogar (from Kaş, Datça, or Ölüdeniz), add another +30–45 minutes for bus connection wait times.',

    terminalsEyebrow: 'TERMINALS, SERVICES & PASSENGER RIGHTS',
    terminalsTitle: 'Terminals T2 & T1, Lounges, eSIM & Delay Rights',
    terminalsSubtitle:
      'Both buildings sit side by side along a flat 300-meter curbside walkway (3–5 minutes on foot with luggage).',
    t2CardTitle: 'Terminal 2 — International (Opened 2018)',
    t2CardDesc:
      'Four spacious levels with large Duty Free halls, Premium CIP Lounge, Fast Track security, 24/7 luggage storage/wrapping, car rental desks, and Wi-Fi kiosks.',
    t1CardTitle: 'Terminal 1 — Domestic',
    t1CardDesc:
      'Compact terminal handling year-round Istanbul (IST/SAW) and Ankara flights. Quick baggage claim and Muttaş/Havaş coach bays directly outside the doors.',
    exteriorPhotoCredit: 'Terminal complex photo: Elelicht / Wikimedia Commons (CC BY-SA 3.0)',
    servicesTitle: 'Essential Airport Services',

    esimTitle: 'Turkey Travel eSIM Before Landing (Airalo)',
    esimDesc: 'Skip overpriced arrival-hall SIM counters — install a digital Turkey eSIM at home in 2 minutes and go online immediately on touchdown.',
    esimBtn: 'Get Turkey eSIM (Airalo)',
    compTitle: 'Flight Delayed 3+ Hours or Cancelled? Up to €600',
    compDesc: 'Check eligibility for up to €600 compensation under EU EC 261 or Turkish SHY-Yolcu passenger regulations via Compensair.',
    compBtn: 'Check Flight on Compensair',
    flightsTitle: 'Compare Flights to Dalaman (DLM)',
    flightsDesc: 'Direct summer charters and year-round Istanbul connections with live fare benchmarks.',
    flightsBtn: 'Open Flights Hub →',

    aviationEyebrow: 'SEASONALITY & ROUTE NETWORK',
    aviationTitle: 'DLM Flight Waves Across the Year',
    aviationSubtitle:
      'International T2 peaks from April to October with 120+ destinations, while Domestic T1 keeps the Turquoise Coast linked year-round via Istanbul and Ankara.',
    seasonBarTitle: 'Monthly DLM passenger & charter intensity:',

    faqEyebrow: 'FAQ, TURKISH PHRASES & OFFICIAL CONTACTS',
    faqTitle: 'Passenger FAQ, Handy Phrases & Official DLM Links',
    faqSubtitle: 'Clear answers on late-night buses, local dolmuş transfers, Göcek Tunnel card payments, Tax Free, and Wi-Fi.',
    phrasesTitle: '6 Useful Phrases at DLM & On the Road',
    phrasesSubtitle: 'Show or read aloud at bus bays, taxi stands, customs, or petrol stations:',
    contactsTitle: 'Official Airport & Transit Portals',
    crossLinksTitle: 'Continue Planning Your Trip',
  },
  de: {
    boardEyebrow: 'OFFIZIELLE YDA DALAMAN FLUGTAFEL',
    boardTitle: 'Live-Ankünfte & Abflüge am Flughafen Dalaman (DLM)',
    boardSubtitle:
      'Direkt von Betreiber YDA (dalamanairport.aero). Auch außerhalb der Sommersaison sehen Sie hier alle aktuellen Verbindungen nach Istanbul, Ankara und Europa.',
    arrivalsTab: 'Ankünfte',
    departuresTab: 'Abflüge',
    allTerminals: 'Alle Terminals',
    t2Label: 'T2 · International',
    t1Label: 'T1 · Inland',
    searchPlaceholder: 'Flugnummer, Stadt oder Airline (TK, PC, XQ...)',
    refreshBtn: 'Aktualisieren',
    officialBoardBtn: 'Offizielle YDA-Tafel',
    fr24ArrivalsBtn: 'Flightradar24 Ankünfte',
    fr24DeparturesBtn: 'Flightradar24 Abflüge',
    sourceBadge: 'Quelle: YDA Flughafen Dalaman',
    updatedLabel: 'Stand:',
    colDateTime: 'Datum / Zeit',
    colFlight: 'Flug',
    colTerminal: 'Terminal',
    colAirline: 'Airline',
    colRoute: 'Strecke',
    colGateBelt: 'Schalter / Gate / Band',
    colStatus: 'Status',
    gatePrefix: 'Gate',
    beltPrefix: 'Band',
    checkinPrefix: 'Schalter',
    noMatchingFlights: 'Keine passenden Flüge im aktuellen YDA-Zeitfenster. Filter zurücksetzen oder Flightradar24 prüfen.',
    liveUnavailableTitle: 'Live-Feed von YDA vorübergehend nicht erreichbar',
    liveUnavailableDesc:
      'Wir zeigen niemals erfundene Flugdaten. Prüfen Sie Ankünfte und Abflüge direkt bei YDA oder auf Flightradar24:',
    searchTicketsCta: 'Flüge nach Dalaman (DLM) suchen',
    statuses: {
      arrived: 'Gelandet',
      departed: 'Gestartet',
      completed: 'Abgeschlossen',
      checkin: 'Check-in offen',
      boarding: 'Boarding',
      gate_closed: 'Gate geschlossen',
      delayed: 'Verspätet',
      cancelled: 'Annulliert',
      last_call: 'Letzter Aufruf',
      scheduled: 'Planmäßig',
    },

    transitEyebrow: 'ÖPNV & WEITERFAHRT IN DIE URLAUBSREGION · PREISE 2026',
    transitTitle: 'Weiterfahrt ab Flughafen Dalaman & Rückfahrt zum Abflug',
    transitSubtitle:
      'Vergleichen Sie Muttaş/Havaş-Busse + Dolmuş, offizielle Taxis, VIP-Transfers und Mietwagen für 10 Küstenorte.',
    publicBannerBadge: 'HÄUFIGE FRAGE · ÖFFENTLICHER NAHVERKEHR',
    publicBannerTitle: 'Muttaş / Havaş Shuttlebusse & Dolmuş-Anschlüsse zum DLM',
    publicBannerDesc:
      'Normale Dolmuş-Kleinbusse fahren nicht direkt ans Terminal. Den ÖPNV übernehmen die Reisebusse von Muttaş & Havaş vor T1: Fethiye 360 ₺, Marmaris 500 ₺, Göcek/Ortaca (D400) 260 ₺. Nach Ölüdeniz, Dalyan, Kaş oder Datça steigt man am Otogar in den Dolmuş um.',
    publicBannerBtn: 'Zum kompletten ÖPNV- & Dolmuş-Guide →',
    publicBannerSubBtn: 'Transfer-Rechner öffnen',

    selectResortLabel: '1. Zielort wählen (ab DLM / zum DLM):',
    passengersLabel: '2. Personen:',
    timeOfDayLabel: '3. Tageszeit:',
    daytimeLabel: '☀️ Tagsüber (07:00–22:30)',
    nighttimeLabel: '🌙 Spät / Nachtankunft',
    nightWarning:
      'Hinweis: Muttaş/Havaş-Busse richten sich nach Inlandsflügen. Bei Nachtlandungen nach 23:00 Uhr fahren oft keine Busse oder Dolmuşe mehr — Taxi oder Transfer ist sicherer.',
    tunnelAlertTitle: 'Strecke führt durch den Mauttunnel Göcek (75 ₺ in 2026)',
    tunnelAlertDesc:
      'Kein Bargeld an der Schranke: Mietwagen nutzen den HGS-Windschutzscheiben-Sticker oder man zahlt per Kontaktlos-Karte beim Personal. Bei Taxis/Transfers meist im Preis enthalten.',
    fromDlmLabel: 'Ab Flughafen DLM:',
    toDlmLabel: 'Zurück zum DLM:',

    cardPublicTitle: 'ÖPNV (Muttaş / Havaş + Dolmuş)',
    cardPublicDirect: 'Direktbus / D400-Halt',
    cardPublicTransfer: 'Umstieg am Otogar',
    cardTaxiTitle: 'Offizielles Flughafen-Taxi DLM',
    cardTaxiDesc: '24/7 gelbe Taxis vor T2/T1. Überlandfahrten nach Euro-Festpreistafel am Stand (Kurzstrecken per UKOME-Taxameter: 50 ₺ + 35 ₺/km, ca. 480 ₺ Minimum).',
    cardVipTitle: 'VIP-Privattransfer (Mercedes Vito)',
    cardVipDesc: 'Empfang mit Namensschild, Flugverfolgung bei Verspätung, Festpreis pro Fahrzeug, viel Gepäckraum & Kindersitze.',
    cardCarTitle: 'Mietwagen direkt am Terminal',
    cardCarDesc: 'Schalter von Avis, Budget, Hertz, Sixt, Enterprise & Garenta in der Ankunftshalle plus lokale Anbieter am Vorplatz.',
    perCarLabel: 'pro Fahrzeug',
    perPersonApprox: '≈ pro Pers.',
    openTransportGuideBtn: 'Bus- & Dolmuş-Guide →',
    bookTransferBtn: 'Portal-Rechner',
    bookKiwitaxiBtn: 'Kiwitaxi (Festpreis)',
    bookGetTransferBtn: 'GetTransfer',
    rentCarHubBtn: 'Mietwagen ohne Kaution',
    rentLocalrentBtn: 'Localrent am DLM',

    mapEyebrow: '2-MODUS-KARTE · TERMINAL-GELÄNDE & 10 URLAUBSORTE',
    mapTitle: 'Orientierung am DLM & Küstenkorridore auf der D400',
    mapSubtitle:
      'Wechseln Sie zwischen dem Nahplan des Terminals (T1, T2, Shuttle-Spur, Taxi, Parkplatz & Tankstelle) und den 10 Küstenzielen inklusive Göcek-Tunnel.',
    campusDirectoryTitle: '8 wichtige Punkte auf dem DLM-Gelände',
    corridorDirectoryTitle: '10 Ziele ab Flughafen Dalaman',
    openGmapsBtn: 'Google Maps',

    scenariosEyebrow: 'SCHRITT-FÜR-SCHRITT-CHECKLISTE',
    scenariosTitle: 'Ablauf am DLM: Ankunft T2, Inland T1 & Rückflug-Planer',
    scenariosSubtitle:
      'Praxiswissen: Gratis-WLAN ohne Roaming-SMS, Wechselstuben-Falle, Tax-Free-Zollstempel vor der Kofferabgabe und Puffer für den Rückflug.',
    tabT2: '✈️ Auslandsankunft (T2)',
    tabT1: '🇹🇷 Inlandsankunft (T1)',
    tabDep: '🛫 Abflug & Tax Free',
    calcTitle: 'Abfahrtsrechner: Wann vom Hotel zum DLM aufbrechen?',
    calcSubtitle: 'Berücksichtigt Fahrzeit, Stau-/Tunnelpuffer und die doppelte Sicherheitskontrolle in der Türkei.',
    calcFlightType: 'Flugart:',
    calcIntl: 'International (T2 · +150 Min.)',
    calcDom: 'Inlandsflug (T1 · +90 Min.)',
    calcSeason: 'Saison:',
    calcPeak: 'Hochsaison (Jul–Aug)',
    calcRegular: 'Frühjahr / Herbst / Winter',
    calcTotalLabel: 'Empfohlene Abfahrt vor Abflug:',
    calcDriveLabel: 'Reine Fahrzeit',
    calcBufferLabel: 'Verkehrs- & Tunnelpuffer',
    calcAirportLabel: 'Kontrollen & Gepäck am DLM',
    calcNote: 'Bei Anreise mit Muttaş/Dolmuş (ab Kaş, Datça oder Ölüdeniz) bitte +30–45 Min. Umstiegsreserve am Otogar hinzurechnen.',

    terminalsEyebrow: 'TERMINALS, SERVICES & FLUGGASTRECHTE',
    terminalsTitle: 'Terminals T2 & T1, Lounges, eSIM & Entschädigung',
    terminalsSubtitle:
      'Beide Terminals sind über einen 300 Meter langen, ebenen Gehweg entlang der Vorfahrt verbunden (3–5 Min. zu Fuß).',
    t2CardTitle: 'Terminal 2 — International (2018)',
    t2CardDesc:
      'Vier Ebenen mit großem Duty-Free, CIP Lounge, Fast Track, 24/7 Gepäckaufbewahrung, Mietwagenschaltern und WLAN-Kiosken.',
    t1CardTitle: 'Terminal 1 — Inland',
    t1CardDesc:
      'Kompaktes Terminal für ganzjährige Flüge aus Istanbul (IST/SAW) und Ankara. Schnelle Gepäckausgabe; Muttaş & Havaş stehen direkt vor der Tür.',
    exteriorPhotoCredit: 'Foto Terminalgebäude: Elelicht / Wikimedia Commons (CC BY-SA 3.0)',
    servicesTitle: 'Wichtige Flughafen-Services',

    esimTitle: 'Türkei-eSIM vor dem Abflug (Airalo)',
    esimDesc: 'Sparen Sie sich überteuerte Flughafen-SIM-Karten — aktivieren Sie Ihre Türkei-eSIM in 2 Minuten vorab und sind direkt nach der Landung online.',
    esimBtn: 'Türkei-eSIM bei Airalo',
    compTitle: 'Verspätung 3+ Std. oder Ausfall? Bis zu €600',
    compDesc: 'Prüfen Sie Ihren Entschädigungsanspruch nach EU-Verordnung 261/2004 oder türkischem SHY-Yolcu-Recht über Compensair.',
    compBtn: 'Anspruch bei Compensair prüfen',
    flightsTitle: 'Flüge nach Dalaman (DLM) vergleichen',
    flightsDesc: 'Sommer-Direktflüge und ganzjährige Istanbul-Verbindungen im Preisvergleich.',
    flightsBtn: 'Zur Flugsuche →',

    aviationEyebrow: 'SAISONALITÄT & STRECKENNETZ',
    aviationTitle: 'Flugverkehr am DLM im Jahresverlauf',
    aviationSubtitle:
      'T2 läuft von April bis Oktober auf Hochtouren (120+ Ziele), während T1 die Region ganzjährig über Istanbul und Ankara anbindet.',
    seasonBarTitle: 'Monatliche Flugintensität am DLM:',

    faqEyebrow: 'HÄUFIGE FRAGEN, REDEWENDUNGEN & KONTAKTE',
    faqTitle: 'FAQ, Türkisch-Spickzettel & offizielle Kontakte',
    faqSubtitle: 'Antworten zu Nachtbussen, Dolmuş-Verbindungen, Göcek-Tunnel, Tax Free und kostenlosem WLAN.',
    phrasesTitle: '6 kurze Sätze für Flughafen & Fahrt',
    phrasesSubtitle: 'Praktisch am Bussteig, Taxistand, Zoll oder an der Tankstelle vor der Rückgabe:',
    contactsTitle: 'Offizielle Portale & Kontakte',
    crossLinksTitle: 'Weitere Planungsschritte',
  },
  tr: {
    boardEyebrow: 'RESMİ YDA DALAMAN CANLI UÇUŞ TABLOSU',
    boardTitle: 'Dalaman Havalimanı (DLM) Canlı İniş ve Kalkışlar',
    boardSubtitle:
      'Veriler doğrudan havalimanı işletmecisi YDA (dalamanairport.aero) kaynağından çekilir. Sezon dışında bile İstanbul, Ankara ve açık dış hat uçuşlarını anlık izleyebilirsiniz.',
    arrivalsTab: 'Gelen Yolcu',
    departuresTab: 'Giden Yolcu',
    allTerminals: 'Tüm Terminaller',
    t2Label: 'T2 · Dış Hatlar',
    t1Label: 'T1 · İç Hatlar',
    searchPlaceholder: 'Uçuş no, şehir veya havayolu ara (TK, PC, SAW...)',
    refreshBtn: 'Yenile',
    officialBoardBtn: 'Resmi YDA Tablosu',
    fr24ArrivalsBtn: 'Flightradar24 Geliş',
    fr24DeparturesBtn: 'Flightradar24 Gidiş',
    sourceBadge: 'Kaynak: YDA Dalaman Havalimanı',
    updatedLabel: 'Güncelleme:',
    colDateTime: 'Tarih / Saat',
    colFlight: 'Uçuş',
    colTerminal: 'Terminal',
    colAirline: 'Havayolu',
    colRoute: 'Güzergah',
    colGateBelt: 'Kontuar / Kapı / Bant',
    colStatus: 'Durum',
    gatePrefix: 'Kapı',
    beltPrefix: 'Bant',
    checkinPrefix: 'Kontuar',
    noMatchingFlights: 'Mevcut filtreye uygun uçuş bulunamadı. Aramayı temizleyin veya Flightradar24 bağlantısını açın.',
    liveUnavailableTitle: 'YDA canlı uçuş akışına şu an ulaşılamıyor',
    liveUnavailableDesc:
      'Gerçek dışı sahte uçuş verisi göstermiyoruz. Güncel DLM iniş ve kalkışlarını doğrudan resmi YDA sayfasından veya Flightradar24 üzerinden kontrol edin:',
    searchTicketsCta: 'Dalaman (DLM) Uçak Bileti Ara',
    statuses: {
      arrived: 'İndi',
      departed: 'Kalktı',
      completed: 'Tamamlandı',
      checkin: 'Check-in Açık',
      boarding: 'Biniş Başladı',
      gate_closed: 'Kapı Kapandı',
      delayed: 'Rötarlı',
      cancelled: 'İptal',
      last_call: 'Son Çağrı',
      scheduled: 'Zamanında',
    },

    transitEyebrow: 'TOPLU TAŞIMA VE BELDELERE ÇIKIŞ · 2026 TARİFELERİ',
    transitTitle: 'Dalaman Havalimanı’ndan Çıkış ve Dönüş Ulaşımı',
    transitSubtitle:
      '10 kıyı beldesi için Muttaş / Havaş + dolmuş aktarmalarını, resmi taksileri, VIP transferi ve araç kiralamayı tek ekranda kıyaslayın.',
    publicBannerBadge: 'EN SIK SORULAN SORU · TOPLU TAŞIMA',
    publicBannerTitle: 'Havalimanına ve Havalimanından Muttaş / Havaş & Dolmuş Ulaşımı',
    publicBannerDesc:
      'Şehir içi dolmuşlar doğrudan terminal kapısına girmez. DLM’ye toplu taşıma T1 önünden kalkan Muttaş ve Havaş otobüsleriyle yapılır: Fethiye 360 ₺, Marmaris 500 ₺, Göcek / Ortaca (D400) 260 ₺. Ölüdeniz, Dalyan, Kaş ve Datça için otogarlarda dolmuş aktarması yapılır. Tüm hatlar ve MuğlaApp rehberi Ulaşım Rehberi sayfamızda.',
    publicBannerBtn: 'Tam Toplu Taşıma ve Dolmuş Rehberini Aç →',
    publicBannerSubBtn: 'Transfer Hesaplayıcıya Git',

    selectResortLabel: '1. Belde seçin (DLM’den çıkış / DLM’ye dönüş):',
    passengersLabel: '2. Yolcu sayısı:',
    timeOfDayLabel: '3. Saat dilimi:',
    daytimeLabel: '☀️ Gündüz (07:00–22:30)',
    nighttimeLabel: '🌙 Gece / Geç İniş',
    nightWarning:
      'Dikkat: Muttaş ve Havaş seferleri iç hat uçuşlarına göre çalışır. Saat 23:00 sonrası dış hat inişlerinde servis veya ilçe dolmuşu bulamayabilirsiniz; taksi veya ön rezervasyonlu transfer daha güvenlidir.',
    tunnelAlertTitle: 'Bu rotada ücretli Göcek Tüneli bulunur (2026: 75 ₺)',
    tunnelAlertDesc:
      'Gişelerde nakit geçmez: kiralık araçta ön camdaki HGS etiketi kullanılır ya da görevlinin POS cihazından temassız kartla ödenir. Taksi ve VIP transferlerde genellikle tarifeye dahildir.',
    fromDlmLabel: 'DLM’den gidiş:',
    toDlmLabel: 'DLM’ye dönüş:',

    cardPublicTitle: 'Toplu Taşıma (Muttaş / Havaş + Dolmuş)',
    cardPublicDirect: 'Direkt Servis / D400 Durağı',
    cardPublicTransfer: 'Otogar Aktarmalı',
    cardTaxiTitle: 'Resmi DLM Taksi Kooperatifi',
    cardTaxiDesc: 'T2 ve T1 çıkışlarında 7/24 sarı taksiler. Uzun mesafelerde panodaki sabit Euro tarifesi geçerlidir (kısa mesafe UKOME açılış 50 ₺ + 35 ₺/km, havalimanı alt sınır ~480 ₺).',
    cardVipTitle: 'Özel VIP Transfer (Mercedes Vito)',
    cardVipDesc: 'Gelen yolcu kapısında isimle karşılama, rötar takibi, araç başı sabit fiyat ve çocuk koltuğu seçeneği.',
    cardCarTitle: 'Havalimanı Araç Kiralama',
    cardCarDesc: 'Gelen yolcu salonunda Avis, Budget, Hertz, Sixt, Enterprise, Garenta ofisleri ve ön alanda yerel kiralama teslimatı.',
    perCarLabel: 'araç başı',
    perPersonApprox: '≈ kişi başı',
    openTransportGuideBtn: 'Otobüs & Dolmuş Rehberi →',
    bookTransferBtn: 'Portal Hesaplayıcı',
    bookKiwitaxiBtn: 'Kiwitaxi (Sabit)',
    bookGetTransferBtn: 'GetTransfer',
    rentCarHubBtn: 'Depozitosuz Araç Rehberi',
    rentLocalrentBtn: 'Localrent DLM',

    mapEyebrow: '2 MODLU ETKİLEŞİMLİ HARİTA · TERMİNAL VE 10 BELDE',
    mapTitle: 'DLM Yerleşke Planı ve D400 Kıyı Güzergahları',
    mapSubtitle:
      'T1, T2, otobüs durağı, taksi, otopark ve araç teslimi öncesi yakıt istasyonunu görmek için yerleşke planına; Göcek Tüneli ve 10 beldeyi görmek için kıyı haritasına geçin.',
    campusDirectoryTitle: 'DLM Yerleşkesindeki 8 Kritik Nokta',
    corridorDirectoryTitle: 'DLM’den 10 Tatil Merkezi',
    openGmapsBtn: 'Google Haritalar',

    scenariosEyebrow: 'ADIM ADIM YOLCU REHBERİ',
    scenariosTitle: 'DLM İçinde: Dış Hatlar T2, İç Hatlar T1 ve Yola Çıkış Hesabı',
    scenariosSubtitle:
      'Pratik bilgiler: SMS olmadan kiosk ile 240 dk ücretsiz Wi-Fi, döviz/SIM farkı, bagaj öncesi Tax Free gümrük onayı ve uçuş öncesi süre hesabı.',
    tabT2: '✈️ Dış Hatlar Geliş (T2)',
    tabT1: '🇹🇷 İç Hatlar Geliş (T1)',
    tabDep: '🛫 Gidiş ve Tax Free',
    calcTitle: 'Hesaplayıcı: Otelden Havalimanına Saat Kaçta Çıkmalı?',
    calcSubtitle: 'Yol süresi, yaz trafiği/tünel payı ve çift güvenlik kontrolü süresini otomatik hesaplar.',
    calcFlightType: 'Uçuş Türü:',
    calcIntl: 'Dış Hatlar (T2 · +150 dk)',
    calcDom: 'İç Hatlar (T1 · +90 dk)',
    calcSeason: 'Sezon:',
    calcPeak: 'Yüksek Sezon (Tem–Ağu)',
    calcRegular: 'İlkbahar / Sonbahar / Kış',
    calcTotalLabel: 'Uçuştan en az şu kadar önce çıkın:',
    calcDriveLabel: 'Normal sürüş',
    calcBufferLabel: 'Trafik / tünel payı',
    calcAirportLabel: 'Terminal güvenlik & bagaj',
    calcNote: 'Kaş, Datça veya Ölüdeniz’den otobüs + dolmuş aktarmasıyla gelecekseniz otogar beklemesi için +30–45 dk daha ekleyin.',

    terminalsEyebrow: 'TERMİNALLER, HİZMETLER VE YOLCU HAKLARI',
    terminalsTitle: 'T2 & T1 Terminalleri, CIP Salonları, eSIM ve Tazminat',
    terminalsSubtitle:
      'İki terminal binası dış cephe boyunca uzanan düz bir kaldırımla birbirine bağlıdır (300 m, yürüyerek 3–5 dk).',
    t2CardTitle: 'Terminal 2 — Dış Hatlar (2018)',
    t2CardDesc:
      '4 katlı modern terminalde geniş Duty Free, CIP Lounge, Fast Track, 7/24 emanet bagaj ve valiz sarma, araç kiralama ofisleri ve Wi-Fi kioskları bulunur.',
    t1CardTitle: 'Terminal 1 — İç Hatlar',
    t1CardDesc:
      'İstanbul (IST/SAW) ve Ankara uçuşları için hızlı ve kompakt terminal. Muttaş ve Havaş servisleri doğrudan çıkış kapısının önünden kalkar.',
    exteriorPhotoCredit: 'Terminal fotoğrafı: Elelicht / Wikimedia Commons (CC BY-SA 3.0)',
    servicesTitle: 'Temel Havalimanı Hizmetleri',

    esimTitle: 'İniş Öncesi Türkiye eSIM (Airalo)',
    esimDesc: 'Gelen yolcu salonundaki yüksek tarifeli turist SIM stantları yerine uçuş öncesi 2 dakikada eSIM kurup iner inmez internete bağlanın.',
    esimBtn: 'Airalo ile Türkiye eSIM Al',
    compTitle: '3+ Saat Rötar veya İptal mi? €600’a Kadar Tazminat',
    compDesc: 'Dalaman uçuşunuz gecikti veya iptal edildiyse EC 261 ve SHY-Yolcu yönetmeliği kapsamındaki hakkınızı Compensair ile kontrol edin.',
    compBtn: 'Compensair ile Kontrol Et',
    flightsTitle: 'Dalaman (DLM) Uçak Bileti Karşılaştır',
    flightsDesc: 'Yaz dönemi direkt uçuşlar ve tüm yıl İstanbul aktarmalı seferler.',
    flightsBtn: 'Uçuş Sayfasını Aç →',

    aviationEyebrow: 'SEZONSALLIK VE UÇUŞ AĞI',
    aviationTitle: 'Aylara Göre DLM Uçuş Yoğunluğu',
    aviationSubtitle:
      'Dış Hatlar T2 Nisan–Ekim arasında 120+ noktaya bağlanırken, İç Hatlar T1 tüm yıl İstanbul ve Ankara üzerinden kesintisiz ulaşım sağlar.',
    seasonBarTitle: 'Aylara göre DLM yolcu ve sefer yoğunluğu:',

    faqEyebrow: 'SIK SORULAN SORULAR, İFADELER VE İLETİŞİM',
    faqTitle: 'SSS, Pratik İfadeler ve Resmi DLM Bağlantıları',
    faqSubtitle: 'Gece otobüsleri, dolmuş aktarmaları, Göcek Tüneli kartlı geçişi, Tax Free ve Wi-Fi hakkında net yanıtlar.',
    phrasesTitle: 'Havalimanı ve Yolda 6 Kısa İfade',
    phrasesSubtitle: 'Otobüs durağında, takside, gümrükte veya yakıt istasyonunda gösterebilirsiniz:',
    contactsTitle: 'Resmi Kurum ve Ulaşım Bağlantıları',
    crossLinksTitle: 'Planlamaya Devam Edin',
  },
};

function getStatusBadgeClasses(code: DlmFlightStatusCode): string {
  switch (code) {
    case 'arrived':
    case 'departed':
    case 'completed':
      return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    case 'boarding':
    case 'last_call':
      return 'bg-sky-100 text-sky-800 border-sky-200';
    case 'checkin':
      return 'bg-cyan-100 text-cyan-800 border-cyan-200';
    case 'delayed':
      return 'bg-amber-100 text-amber-800 border-amber-200';
    case 'cancelled':
      return 'bg-rose-100 text-rose-800 border-rose-200';
    default:
      return 'bg-slate-100 text-slate-700 border-slate-200';
  }
}

function getServiceIcon(key: TerminalServiceCard['iconKey']) {
  switch (key) {
    case 'wifi':
      return <FaWifi size={20} className="text-cyan-600" />;
    case 'lounge':
      return <FaLuggageCart size={20} className="text-amber-600" />;
    case 'luggage':
      return <FaSuitcase size={20} className="text-indigo-600" />;
    case 'parking':
      return <FaCarSide size={20} className="text-slate-700" />;
    case 'family':
      return <FaChild size={20} className="text-sky-600" />;
    case 'sleep':
      return <FaMoon size={20} className="text-violet-600" />;
  }
}

function formatDurationHm(totalMinutes: number, locale: LocaleCode): string {
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  if (locale === 'ru') return `${h} ч ${m} мин`;
  if (locale === 'de') return `${h} Std. ${m} Min.`;
  if (locale === 'tr') return `${h} sa ${m} dk`;
  return `${h}h ${m}m`;
}

type AirportHubTab = 'transit' | 'map' | 'scenarios' | 'terminals' | 'board' | 'faq';

interface AirportTabItem {
  id: AirportHubTab;
  hash: string;
  label: Record<LocaleCode, string>;
}

const AIRPORT_HUB_TABS: AirportTabItem[] = [
  {
    id: 'transit',
    hash: 'public-transport-and-exit',
    label: {
      ru: 'Автобусы, схема и такси',
      en: 'Buses, Layout & Taxis',
      de: 'Busse, Lageplan & Taxi',
      tr: 'Otobüs, Şema & Taksi',
    },
  },
  {
    id: 'map',
    hash: 'dlm-map',
    label: {
      ru: 'Карта DLM и 10 курортов',
      en: 'Campus & 10-Resort Map',
      de: 'Terminal- & Küstenkarte',
      tr: 'DLM ve Bölge Haritası',
    },
  },
  {
    id: 'scenarios',
    hash: 'scenarios',
    label: {
      ru: 'Прилёт / вылет и расчёт',
      en: 'Arrival / Departure Timing',
      de: 'Ankunft / Abflug & Rechner',
      tr: 'Geliş / Gidiş & Hesaplama',
    },
  },
  {
    id: 'terminals',
    hash: 'terminals-aviation',
    label: {
      ru: 'Терминалы T1/T2 и авиасеть',
      en: 'Terminals T1/T2 & Airlines',
      de: 'Terminals T1/T2 & Airlines',
      tr: 'Terminaller & Havayolları',
    },
  },
  {
    id: 'board',
    hash: 'live-board',
    label: {
      ru: 'Живое табло YDA',
      en: 'Live YDA Flight Board',
      de: 'Live-Flugtafel YDA',
      tr: 'Canlı YDA Uçuş Tablosu',
    },
  },
  {
    id: 'faq',
    hash: 'faq',
    label: {
      ru: 'FAQ и фразы',
      en: 'FAQ & Phrases',
      de: 'FAQ & Sätze',
      tr: 'SSS & İfadeler',
    },
  },
];

function resolveTabFromHash(rawHash: string): AirportHubTab | null {
  const h = rawHash.replace(/^#/, '').trim();
  if (!h) return null;
  if (h === 'live-board') return 'board';
  if (h === 'public-transport-and-exit' || h === 'terminal-schematic' || h === 'taxi-prices') {
    return 'transit';
  }
  if (h === 'dlm-map') return 'map';
  if (h === 'scenarios') return 'scenarios';
  if (h === 'terminals-aviation') return 'terminals';
  if (h === 'faq') return 'faq';
  return null;
}

function renderHubTabIcon(id: AirportHubTab) {
  switch (id) {
    case 'transit':
      return <FaBus size={13} />;
    case 'map':
      return <FaCompass size={13} />;
    case 'scenarios':
      return <FaClock size={13} />;
    case 'terminals':
      return <FaRegBuilding size={13} />;
    case 'board':
      return <FaPlaneArrival size={13} />;
    case 'faq':
      return <FaQuestionCircle size={13} />;
  }
}

export default function AirportClient({ locale }: AirportClientProps) {
  const t = COPY[locale] || COPY.en;
  const [activeTab, setActiveTab] = useState<AirportHubTab>('transit');

  // Live YDA flight board state
  const [boardData, setBoardData] = useState<DlmFlightsApiResponse | null>(null);
  const [boardLoading, setBoardLoading] = useState<boolean>(false);
  const [flightDir, setFlightDir] = useState<'arrival' | 'departure'>('arrival');
  const [terminalFilter, setTerminalFilter] = useState<'all' | 'T2' | 'T1'>('all');
  const [flightQuery, setFlightQuery] = useState<string>('');

  // Transit estimator & map sync state
  const [selectedResortId, setSelectedResortId] = useState<string>('fethiye');
  const [paxCount, setPaxCount] = useState<number>(2);
  const [timeWindow, setTimeWindow] = useState<'day' | 'night'>('day');

  // Interactive 2-mode map state
  const [mapMode, setMapMode] = useState<MapMode>('corridors');
  const [selectedCampusPinId, setSelectedCampusPinId] = useState<string>('terminal-t2');

  // Scenarios & Departure Timing Calculator state
  const [scenarioTab, setScenarioTab] = useState<ScenarioTabId>('arrival_t2');
  const [calcFlightType, setCalcFlightType] = useState<'intl' | 'dom'>('intl');
  const [calcSeason, setCalcSeason] = useState<'peak' | 'regular'>('peak');

  // FAQ accordion state
  const [openFaqId, setOpenFaqId] = useState<string>(AIRPORT_FAQS[0].id);

  const loadLiveFlights = useCallback(async () => {
    setBoardLoading(true);
    try {
      const res = await fetch('/api/dlm-flights', { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = (await res.json()) as DlmFlightsApiResponse;
      setBoardData(json);
    } catch {
      setBoardData({
        live: false,
        updatedAt: new Date().toISOString(),
        sourceUrl: OFFICIAL_AIRPORT_LINKS.ydaFlights,
        count: 0,
        flights: [],
      });
    } finally {
      setBoardLoading(false);
    }
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      if (typeof window === 'undefined') return;
      const hashId = window.location.hash.replace(/^#/, '');
      const matched = resolveTabFromHash(hashId);
      if (matched) {
        setActiveTab(matched);
        if (hashId === 'terminal-schematic' || hashId === 'taxi-prices') {
          window.setTimeout(() => {
            document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth' });
          }, 80);
        }
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    if (activeTab === 'board' && !boardData && !boardLoading) {
      loadLiveFlights();
    }
  }, [activeTab, boardData, boardLoading, loadLiveFlights]);

  const handleSelectTab = (tab: AirportTabItem) => {
    setActiveTab(tab.id);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${tab.hash}`);
    }
  };

  const filteredFlights = useMemo<NormalizedDlmFlight[]>(() => {
    const list = boardData?.flights || [];
    const q = flightQuery.trim().toLowerCase();
    return list.filter((f) => {
      if (f.direction !== flightDir) return false;
      if (terminalFilter !== 'all' && f.terminal !== terminalFilter) return false;
      if (!q) return true;
      return (
        f.flightNumber.toLowerCase().includes(q) ||
        f.destination.toLowerCase().includes(q) ||
        f.airlineName.toLowerCase().includes(q) ||
        f.airlineCode.toLowerCase().includes(q)
      );
    });
  }, [boardData, flightDir, terminalFilter, flightQuery]);

  const activeResort = useMemo(
    () => DLM_CORRIDOR_RESORTS.find((r) => r.id === selectedResortId) || DLM_CORRIDOR_RESORTS[5],
    [selectedResortId]
  );

  const taxiPerPersonEur = Math.max(1, Math.round(activeResort.taxiFixedEur / paxCount));

  // Departure calculator totals
  const airportCutoffMin = calcFlightType === 'intl' ? 150 : 90;
  const routeBufferMin =
    calcSeason === 'peak' ? activeResort.peakBufferMin : Math.round(activeResort.peakBufferMin * 0.5);
  const totalLeaveBeforeMin = activeResort.driveMin + routeBufferMin + airportCutoffMin;

  const updatedTimeText = useMemo(() => {
    if (!boardData?.updatedAt) return '';
    try {
      return new Date(boardData.updatedAt).toLocaleTimeString(
        locale === 'ru' ? 'ru-RU' : locale === 'de' ? 'de-DE' : locale === 'tr' ? 'tr-TR' : 'en-GB',
        { hour: '2-digit', minute: '2-digit' }
      );
    } catch {
      return '';
    }
  }, [boardData?.updatedAt, locale]);

  return (
    <div className="space-y-6 pb-12">
      {/* Top Hub Tab Bar (no infinite scroll wall; Live Board is off the default first tab) */}
      <div
        role="tablist"
        aria-label={locale === 'ru' ? 'Разделы гида по аэропорту Даламан' : 'Dalaman Airport hub sections'}
        className="rounded-2xl bg-white border border-slate-200 p-2 shadow-sm flex flex-wrap gap-1.5"
      >
        {AIRPORT_HUB_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectTab(tab)}
              className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-extrabold transition-colors ${
                isActive
                  ? 'bg-cyan-700 text-white shadow-sm'
                  : 'bg-slate-50 hover:bg-sky-50 text-slate-700 border border-slate-200 hover:border-cyan-300'
              }`}
            >
              {renderHubTabIcon(tab.id)}
              <span>{tab.label[locale]}</span>
            </button>
          );
        })}
      </div>

      {/* ===================================================================== */}
      {/* TAB 5: LIVE YDA FLIGHT BOARD                                          */}
      {/* ===================================================================== */}
      {activeTab === 'board' && (
      <section
        id="live-board"
        className="scroll-mt-24 bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-6"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="space-y-1.5">
            <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-700 block">
              {t.boardEyebrow}
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              {t.boardTitle}
            </h2>
            <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.boardSubtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {t.sourceBadge}
            </span>
            {updatedTimeText && (
              <span className="text-xs font-semibold text-slate-500">
                {t.updatedLabel} {updatedTimeText}
              </span>
            )}
            <button
              type="button"
              onClick={loadLiveFlights}
              disabled={boardLoading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors disabled:opacity-60"
            >
              <FaRedo size={11} className={boardLoading ? 'animate-spin' : ''} />
              <span>{t.refreshBtn}</span>
            </button>
          </div>
        </div>

        {/* Controls Bar */}
        <div className="flex flex-col xl:flex-row gap-3 xl:items-center justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {/* Arrivals / Departures */}
            <div className="inline-flex bg-slate-100 rounded-xl p-1 border border-slate-200/70">
              <button
                type="button"
                onClick={() => setFlightDir('arrival')}
                className={`px-4 py-2 rounded-lg text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-2 transition-all ${
                  flightDir === 'arrival'
                    ? 'bg-cyan-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <FaPlaneArrival size={12} />
                <span>{t.arrivalsTab}</span>
              </button>
              <button
                type="button"
                onClick={() => setFlightDir('departure')}
                className={`px-4 py-2 rounded-lg text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-2 transition-all ${
                  flightDir === 'departure'
                    ? 'bg-cyan-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <FaPlaneDeparture size={12} />
                <span>{t.departuresTab}</span>
              </button>
            </div>

            {/* Terminal Filter */}
            <div className="inline-flex bg-slate-100 rounded-xl p-1 border border-slate-200/70">
              {(['all', 'T2', 'T1'] as const).map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setTerminalFilter(term)}
                  className={`px-3 py-2 rounded-lg text-xs font-bold transition-colors ${
                    terminalFilter === term
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {term === 'all' ? t.allTerminals : term === 'T2' ? t.t2Label : t.t1Label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 flex-grow xl:justify-end">
            <div className="relative flex-grow max-w-sm">
              <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={12} />
              <input
                type="text"
                value={flightQuery}
                onChange={(e) => setFlightQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-cyan-500"
              />
            </div>

            <a
              href={OFFICIAL_AIRPORT_LINKS.ydaFlights}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors"
            >
              <span>{t.officialBoardBtn}</span>
              <FaExternalLinkAlt size={10} />
            </a>
            <a
              href={
                flightDir === 'arrival'
                  ? OFFICIAL_AIRPORT_LINKS.flightradarArrivals
                  : OFFICIAL_AIRPORT_LINKS.flightradarDepartures
              }
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-900 text-xs font-bold transition-colors"
            >
              <FaPlane size={10} />
              <span>{flightDir === 'arrival' ? t.fr24ArrivalsBtn : t.fr24DeparturesBtn}</span>
            </a>
          </div>
        </div>

        {/* Table / Loading / Honest Fallback */}
        {boardLoading && !boardData ? (
          <div className="space-y-2.5 py-4">
            {[1, 2, 3, 4].map((row) => (
              <div key={row} className="h-12 rounded-xl bg-slate-100 animate-pulse" />
            ))}
          </div>
        ) : boardData?.live ? (
          <div className="overflow-x-auto rounded-2xl border border-slate-200/80">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-[11px] font-extrabold uppercase tracking-wider border-b border-slate-200">
                  <th className="py-3.5 px-4">{t.colDateTime}</th>
                  <th className="py-3.5 px-4">{t.colFlight}</th>
                  <th className="py-3.5 px-4">{t.colTerminal}</th>
                  <th className="py-3.5 px-4">{t.colAirline}</th>
                  <th className="py-3.5 px-4">{t.colRoute}</th>
                  <th className="py-3.5 px-4">{t.colGateBelt}</th>
                  <th className="py-3.5 px-4 text-right">{t.colStatus}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm font-medium text-slate-700">
                {filteredFlights.length > 0 ? (
                  filteredFlights.map((flight) => {
                    const hasRevisedTime =
                      flight.estimated &&
                      flight.estimated !== '--:--' &&
                      flight.estimated !== flight.scheduled;
                    const details: string[] = [];
                    if (flight.checkin) details.push(`${t.checkinPrefix} ${flight.checkin}`);
                    if (flight.gate) details.push(`${t.gatePrefix} ${flight.gate}`);
                    if (flight.belt) details.push(`${t.beltPrefix} ${flight.belt}`);

                    return (
                      <tr key={flight.id} className="hover:bg-cyan-50/40 transition-colors">
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <div className="font-extrabold text-slate-900">
                            {flight.scheduled}
                            {hasRevisedTime && (
                              <span className="ml-2 text-xs font-bold text-amber-700">
                                → {flight.estimated}
                              </span>
                            )}
                          </div>
                          {flight.flightDate && (
                            <div className="text-[11px] text-slate-400">{flight.flightDate}</div>
                          )}
                        </td>
                        <td className="py-3.5 px-4 font-extrabold text-cyan-700 whitespace-nowrap">
                          {flight.flightNumber}
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span
                            className={`px-2 py-0.5 rounded-md text-[11px] font-extrabold ${
                              flight.terminal === 'T2'
                                ? 'bg-sky-100 text-sky-800'
                                : 'bg-slate-200 text-slate-800'
                            }`}
                          >
                            {flight.terminal}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-700">{flight.airlineName}</td>
                        <td className="py-3.5 px-4 font-bold text-slate-900">{flight.destination}</td>
                        <td className="py-3.5 px-4 text-xs text-slate-600">
                          {details.length > 0 ? details.join(' · ') : '—'}
                        </td>
                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          <span
                            className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-bold border ${getStatusBadgeClasses(
                              flight.statusCode
                            )}`}
                          >
                            {t.statuses[flight.statusCode]}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={7} className="py-10 px-4 text-center text-sm text-slate-500">
                      {t.noMatchingFlights}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-amber-900 font-extrabold text-sm">
                <FaExclamationTriangle className="text-amber-600" />
                <span>{t.liveUnavailableTitle}</span>
              </div>
              <p className="text-xs sm:text-sm text-amber-900/90 max-w-2xl leading-relaxed">
                {t.liveUnavailableDesc}
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 flex-shrink-0">
              <a
                href={OFFICIAL_AIRPORT_LINKS.ydaFlights}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold inline-flex items-center gap-2"
              >
                <span>{t.officialBoardBtn}</span>
                <FaExternalLinkAlt size={10} />
              </a>
              <a
                href={OFFICIAL_AIRPORT_LINKS.flightradarDlm}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-900 text-xs font-bold inline-flex items-center gap-2"
              >
                <FaPlane size={10} />
                <span>Flightradar24 DLM</span>
              </a>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <span className="text-xs text-slate-500 font-medium">
            IATA: <strong>DLM</strong> · ICAO: <strong>LTBS</strong>
          </span>
          <Link
            href={`/${locale}/services/flights`}
            className="inline-flex items-center gap-2 text-xs font-extrabold text-cyan-700 hover:text-cyan-800"
          >
            <FaTicketAlt size={12} />
            <span>{t.searchTicketsCta}</span>
            <FaArrowRight size={10} />
          </Link>
        </div>
      </section>
      )}

      {/* ===================================================================== */}
      {/* TAB 1 (DEFAULT): TERMINAL SCHEMATIC, TRANSIT, EXIT ESTIMATOR & TAXIS  */}
      {/* ===================================================================== */}
      {activeTab === 'transit' && (
      <div className="space-y-10">
      <AirportTerminalSchematic locale={locale} />

      {/* ===================================================================== */}
      {/* 2. PUBLIC TRANSPORT SPOTLIGHT & RESORT EXIT ESTIMATOR                 */}
      {/* ===================================================================== */}
      <section id="public-transport-and-exit" className="scroll-mt-24 space-y-6">
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-700 block">
            {t.transitEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.transitTitle}
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.transitSubtitle}</p>
        </div>

        {/* Prominent Public Transport Spotlight Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-emerald-950 via-cyan-950 to-slate-900 text-white p-6 md:p-8 shadow-lg border border-cyan-800/40 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[11px] font-extrabold uppercase tracking-wider">
              <FaBus size={11} />
              <span>{t.publicBannerBadge}</span>
            </span>
            <h3 className="text-xl md:text-2xl font-extrabold tracking-tight">
              {t.publicBannerTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {t.publicBannerDesc}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 flex-shrink-0">
            <Link
              href={`/${locale}/articles/transport`}
              className="px-5 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-lg transition-colors whitespace-nowrap"
            >
              <FaBus size={14} />
              <span>{t.publicBannerBtn}</span>
            </Link>
            <Link
              href={`/${locale}/services/transfers`}
              className="px-5 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <FaCarSide size={12} />
              <span>{t.publicBannerSubBtn}</span>
            </Link>
          </div>
        </div>

        {/* Interactive Resort Exit & Return Estimator */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Resort Selector */}
            <div className="lg:col-span-7 space-y-2.5">
              <label className="text-xs font-extrabold uppercase tracking-wider text-slate-700 block">
                {t.selectResortLabel}
              </label>
              <div className="flex flex-wrap gap-2">
                {DLM_CORRIDOR_RESORTS.map((resort) => {
                  const active = resort.id === activeResort.id;
                  return (
                    <button
                      key={resort.id}
                      type="button"
                      onClick={() => setSelectedResortId(resort.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all border ${
                        active
                          ? 'bg-cyan-600 text-white border-cyan-600 shadow-sm'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-cyan-400 hover:bg-cyan-50/50'
                      }`}
                    >
                      {resort.name[locale]} · {resort.driveMin} min
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pax & Time of Day */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <FaUsers size={12} className="text-cyan-600" />
                  <span>{t.passengersLabel}</span>
                </label>
                <div className="grid grid-cols-6 gap-1.5">
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setPaxCount(n)}
                      className={`py-2 rounded-lg text-xs font-extrabold border transition-colors ${
                        paxCount === n
                          ? 'bg-cyan-600 text-white border-cyan-600'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-extrabold uppercase tracking-wider text-slate-700 block">
                  {t.timeOfDayLabel}
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setTimeWindow('day')}
                    className={`py-2 px-2.5 rounded-lg text-xs font-bold border inline-flex items-center justify-center gap-1.5 transition-colors ${
                      timeWindow === 'day'
                        ? 'bg-amber-100 text-amber-900 border-amber-300'
                        : 'bg-slate-50 text-slate-600 border-slate-200'
                    }`}
                  >
                    <FaSun size={11} />
                    <span>{t.daytimeLabel.replace('☀️ ', '')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTimeWindow('night')}
                    className={`py-2 px-2.5 rounded-lg text-xs font-bold border inline-flex items-center justify-center gap-1.5 transition-colors ${
                      timeWindow === 'night'
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-slate-50 text-slate-600 border-slate-200'
                    }`}
                  >
                    <FaMoon size={11} />
                    <span>{t.nighttimeLabel.replace('🌙 ', '')}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Selected Resort Summary Strip + Contextual Alerts */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs sm:text-sm">
            <div className="flex flex-wrap items-center gap-3 font-bold text-slate-800">
              <span className="text-base font-extrabold text-slate-950">
                {activeResort.name[locale]}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-xs">
                {activeResort.distanceKm} km
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-xs">
                ~{activeResort.driveMin} min
              </span>
            </div>
            {activeResort.resortSlug && (
              <Link
                href={`/${locale}/${activeResort.resortSlug}`}
                className="text-xs font-extrabold text-cyan-700 hover:underline inline-flex items-center gap-1"
              >
                <span>{activeResort.name[locale]}</span>
                <FaArrowRight size={10} />
              </Link>
            )}
          </div>

          {timeWindow === 'night' && (
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/80 p-4 flex items-start gap-3 text-xs sm:text-sm text-indigo-950">
              <FaMoon className="text-indigo-600 mt-0.5 flex-shrink-0" size={16} />
              <p className="font-medium leading-relaxed">{t.nightWarning}</p>
            </div>
          )}

          {activeResort.usesGocekTunnel && (
            <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
              <FaExclamationTriangle className="text-amber-600 mt-0.5 flex-shrink-0" size={16} />
              <div className="space-y-1">
                <div className="font-extrabold">
                  {t.tunnelAlertTitle} ({GOCEK_TUNNEL_MARKER.carTollTry} ₺ / ~€{GOCEK_TUNNEL_MARKER.carTollEurApprox})
                </div>
                <p className="text-xs leading-relaxed text-amber-900">{t.tunnelAlertDesc}</p>
              </div>
            </div>
          )}

          {/* 4 Comparison Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {/* 1. Public Transit */}
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <FaBus size={20} className="text-emerald-700" />
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                      activeResort.shuttleDirect
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {activeResort.shuttleDirect ? t.cardPublicDirect : t.cardPublicTransfer}
                  </span>
                </div>
                <figure className="rounded-xl overflow-hidden border border-emerald-200/80 bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/transport/shuttle-bus-turkey.jpg"
                    alt={
                      locale === 'ru'
                        ? 'Туристический автобус класса шаттлов MUTTAŞ / HAVAŞ у терминала T1'
                        : locale === 'de'
                        ? 'Reisebus der Fahrzeugklasse der MUTTAŞ- / HAVAŞ-Flughafenshuttles'
                        : locale === 'tr'
                        ? 'T1 önündeki MUTTAŞ / HAVAŞ servis otobüsleri sınıfında büyük otobüs'
                        : 'Intercity coach class used for MUTTAŞ & HAVAŞ airport shuttles'
                    }
                    loading="lazy"
                    className="h-28 w-full object-cover"
                  />
                  <figcaption className="px-2.5 py-1 text-[10px] font-semibold text-emerald-900 bg-emerald-50/90 truncate">
                    {locale === 'ru'
                      ? 'Ищите табличку MUTTAŞ / HAVAŞ на лобовом стекле у T1'
                      : locale === 'de'
                      ? 'Auf MUTTAŞ- / HAVAŞ-Schild vorn vor T1 achten'
                      : locale === 'tr'
                      ? 'T1 çıkışında ön camda MUTTAŞ / HAVAŞ tabelasını arayın'
                      : 'Look for MUTTAŞ / HAVAŞ signs behind the windshield'}
                  </figcaption>
                </figure>
                <h3 className="font-extrabold text-sm text-slate-900">{t.cardPublicTitle}</h3>
                <div className="text-base font-extrabold text-emerald-800">
                  {activeResort.shuttleFareTry}{' '}
                  <span className="text-xs font-bold text-slate-500">({activeResort.shuttleFareEur})</span>
                </div>
                <div className="space-y-2 text-xs text-slate-700 leading-relaxed">
                  <p>
                    <strong className="text-slate-900">{t.fromDlmLabel}</strong>{' '}
                    {activeResort.publicTransitFromDlm[locale]}
                  </p>
                  <p>
                    <strong className="text-slate-900">{t.toDlmLabel}</strong>{' '}
                    {activeResort.publicTransitToDlm[locale]}
                  </p>
                </div>
              </div>
              <Link
                href={`/${locale}/articles/transport`}
                className="w-full py-2.5 px-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-extrabold text-center transition-colors"
              >
                {t.openTransportGuideBtn}
              </Link>
            </div>

            {/* 2. Official Taxi */}
            <div className="rounded-2xl border border-amber-200 bg-amber-50/35 p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <FaTaxi size={20} className="text-amber-600" />
                  <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-extrabold uppercase">
                    24/7
                  </span>
                </div>
                <figure className="rounded-xl overflow-hidden border border-amber-200/80 bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/transport/yellow-taxi-turkey.jpg"
                    alt={
                      locale === 'ru'
                        ? 'Официальное жёлтое турецкое такси со знаком TAKSİ на крыше'
                        : locale === 'de'
                        ? 'Offizielles gelbes türkisches Taxi mit TAKSİ-Dachleuchte'
                        : locale === 'tr'
                        ? 'Tepesinde TAKSİ tabelası bulunan resmi sarı taksi'
                        : 'Official yellow Turkish taxi with TAKSİ roof light'
                    }
                    loading="lazy"
                    className="h-28 w-full object-cover"
                  />
                  <figcaption className="px-2.5 py-1 text-[10px] font-semibold text-amber-950 bg-amber-50/90 truncate">
                    {locale === 'ru'
                      ? 'Жёлтые седаны с шашкой TAKSİ и фикс-стендом у дверей'
                      : locale === 'de'
                      ? 'Gelbe Taxis mit TAKSİ-Schild & Festpreistafel am Ausgang'
                      : locale === 'tr'
                      ? 'Kapı çıkışında sarı taksiler ve sabit fiyat panosu'
                      : 'Yellow TAKSİ sedans with fixed price board at exit'}
                  </figcaption>
                </figure>
                <h3 className="font-extrabold text-sm text-slate-900">{t.cardTaxiTitle}</h3>
                <div>
                  <div className="text-lg font-extrabold text-slate-900">
                    {activeResort.taxiFixedTry}{' '}
                    <span className="text-sm font-bold text-slate-600">(~€{activeResort.taxiFixedEur})</span>
                  </div>
                  <div className="text-xs font-bold text-amber-800">
                    {t.perCarLabel} · {t.perPersonApprox} €{taxiPerPersonEur} ({paxCount} pax)
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{t.cardTaxiDesc}</p>
              </div>
              <a
                href="#taxi-prices"
                className="w-full py-2.5 px-3.5 rounded-xl border border-amber-300 bg-white hover:bg-amber-50 text-amber-950 text-xs font-extrabold text-center transition-colors"
              >
                {locale === 'ru'
                  ? 'Полный прайс-лист такси ↓'
                  : locale === 'de'
                  ? 'Komplette Taxi-Preisliste ↓'
                  : locale === 'tr'
                  ? 'Tam Taksi Fiyat Listesi ↓'
                  : 'Full Taxi Price List ↓'}
              </a>
            </div>

            {/* 3. VIP Transfer */}
            <div className="rounded-2xl border border-cyan-200 bg-cyan-50/40 p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <FaCarSide size={20} className="text-cyan-700" />
                  <span className="px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-900 text-[10px] font-extrabold uppercase">
                    TÜRSAB D2
                  </span>
                </div>
                <h3 className="font-extrabold text-sm text-slate-900">{t.cardVipTitle}</h3>
                <div className="text-lg font-extrabold text-cyan-900">
                  {activeResort.vipMinivanEurRange}{' '}
                  <span className="text-xs font-bold text-slate-500">{t.perCarLabel}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{t.cardVipDesc}</p>
              </div>
              <div className="space-y-2">
                <Link
                  href={`/${locale}/services/transfers`}
                  className="block w-full py-2.5 px-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-extrabold text-center transition-colors"
                >
                  {t.bookTransferBtn} →
                </Link>
                <div className="grid grid-cols-2 gap-1.5">
                  <a
                    href={getKiwitaxiUrl({ subId: `airport_dlm_${activeResort.id}` })}
                    target="_blank"
                    rel={AFFILIATE_LINK_REL}
                    className="py-2 px-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-[11px] font-extrabold text-center transition-colors"
                  >
                    {t.bookKiwitaxiBtn}
                  </a>
                  <a
                    href={getGetTransferUrl({ locale, subId: `airport_dlm_${activeResort.id}` })}
                    target="_blank"
                    rel={AFFILIATE_LINK_REL}
                    className="py-2 px-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-[11px] font-bold text-center transition-colors"
                  >
                    {t.bookGetTransferBtn}
                  </a>
                </div>
              </div>
            </div>

            {/* 4. Car Rental */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <FaCompass size={20} className="text-slate-800" />
                  <span className="px-2 py-0.5 rounded-full bg-slate-200 text-slate-800 text-[10px] font-extrabold uppercase">
                    D400
                  </span>
                </div>
                <h3 className="font-extrabold text-sm text-slate-900">{t.cardCarTitle}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{t.cardCarDesc}</p>
              </div>
              <div className="space-y-2">
                <Link
                  href={`/${locale}/services/car-rental`}
                  className="block w-full py-2.5 px-3 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-extrabold text-center transition-colors"
                >
                  {t.rentCarHubBtn} →
                </Link>
                <a
                  href={getLocalrentUrl({ location: 'dlm', locale, subId: 'airport_dlm_car' })}
                  target="_blank"
                  rel={AFFILIATE_LINK_REL}
                  className="block w-full py-2 px-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-[11px] font-bold text-center transition-colors"
                >
                  {t.rentLocalrentBtn} ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2.5 OFFICIAL DLM COOPERATIVE TAXI PRICE LIST                          */}
      {/* ===================================================================== */}
      <DlmTaxiPriceTable locale={locale} />
      </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 2: INTERACTIVE 2-MODE MAP & DIRECTORY                             */}
      {/* ===================================================================== */}
      {activeTab === 'map' && (
      <section id="dlm-map" className="scroll-mt-24 space-y-6">
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-700 block">
            {t.mapEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.mapTitle}
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.mapSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div className="xl:col-span-8">
            <AirportDlmMap
              locale={locale}
              mode={mapMode}
              onModeChange={setMapMode}
              selectedCampusPinId={selectedCampusPinId}
              onSelectCampusPin={setSelectedCampusPinId}
              selectedResortId={selectedResortId}
              onSelectResort={setSelectedResortId}
            />
          </div>

          <div className="xl:col-span-4 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 space-y-3">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                {mapMode === 'campus' ? t.campusDirectoryTitle : t.corridorDirectoryTitle}
              </h3>
              <span className="text-[11px] font-bold text-cyan-700">
                {mapMode === 'campus' ? DLM_CAMPUS_PINS.length : DLM_CORRIDOR_RESORTS.length}
              </span>
            </div>

            <div className="space-y-2 max-h-[410px] overflow-y-auto pr-1">
              {mapMode === 'campus'
                ? DLM_CAMPUS_PINS.map((pin) => {
                    const isSelected = pin.id === selectedCampusPinId;
                    return (
                      <button
                        key={pin.id}
                        type="button"
                        onClick={() => setSelectedCampusPinId(pin.id)}
                        className={`w-full text-left p-3 rounded-xl border transition-all ${
                          isSelected
                            ? 'bg-cyan-50 border-cyan-400 shadow-xs'
                            : 'bg-slate-50/70 border-slate-200/70 hover:bg-slate-100/70'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-xs font-extrabold text-slate-900">
                            {pin.number}. {pin.shortLabel[locale]}
                          </span>
                          <a
                            href={`https://maps.google.com/?q=${pin.coordinates[1]},${pin.coordinates[0]}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="text-[10px] font-bold text-cyan-700 hover:underline"
                          >
                            {t.openGmapsBtn} ↗
                          </a>
                        </div>
                        <p className="text-[11px] text-slate-600 leading-snug">
                          {pin.walkingTip[locale]}
                        </p>
                      </button>
                    );
                  })
                : DLM_CORRIDOR_RESORTS.map((resort) => {
                    const isSelected = resort.id === selectedResortId;
                    return (
                      <button
                        key={resort.id}
                        type="button"
                        onClick={() => setSelectedResortId(resort.id)}
                        className={`w-full text-left p-3 rounded-xl border transition-all ${
                          isSelected
                            ? 'bg-cyan-50 border-cyan-400 shadow-xs'
                            : 'bg-slate-50/70 border-slate-200/70 hover:bg-slate-100/70'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-xs font-extrabold text-slate-900">
                            {resort.number}. {resort.name[locale]}
                          </span>
                          <span className="text-[11px] font-bold text-slate-500">
                            {resort.distanceKm} km · {resort.driveMin} min
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-600">
                          <span className="font-bold text-emerald-700">
                            Bus: {resort.shuttleFareEur}
                          </span>
                          <span>·</span>
                          <span>Taxi: {resort.taxiFixedTry} (€{resort.taxiFixedEur})</span>
                          {resort.usesGocekTunnel && (
                            <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-bold text-[10px]">
                              75 ₺ Tunnel
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
            </div>
          </div>
        </div>
      </section>
      )}

      {/* ===================================================================== */}
      {/* TAB 3: PASSENGER PLAYBOOK SCENARIOS & DEPARTURE TIMING CALCULATOR     */}
      {/* ===================================================================== */}
      {activeTab === 'scenarios' && (
      <section id="scenarios" className="scroll-mt-24 space-y-6">
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-700 block">
            {t.scenariosEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.scenariosTitle}
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.scenariosSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Scenarios Tabs & Steps */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-5">
            <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-4">
              {(
                [
                  { id: 'arrival_t2', label: t.tabT2 },
                  { id: 'arrival_t1', label: t.tabT1 },
                  { id: 'departure', label: t.tabDep },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setScenarioTab(tab.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-extrabold transition-all border ${
                    scenarioTab === tab.id
                      ? 'bg-cyan-600 text-white border-cyan-600 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="space-y-3.5">
              {SCENARIO_STEPS[scenarioTab].map((step) => {
                const borderStyle =
                  step.highlight === 'warning'
                    ? 'border-amber-200 bg-amber-50/50'
                    : step.highlight === 'tip'
                    ? 'border-cyan-200 bg-cyan-50/40'
                    : 'border-slate-200/80 bg-slate-50/50';
                return (
                  <div key={step.id} className={`rounded-2xl border p-4 space-y-1.5 ${borderStyle}`}>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="w-6 h-6 rounded-lg bg-cyan-600 text-white text-[11px] font-extrabold flex items-center justify-center flex-shrink-0">
                          {step.stepNo}
                        </span>
                        <h3 className="text-sm font-extrabold text-slate-900">
                          {step.title[locale]}
                        </h3>
                      </div>
                      {step.badge && (
                        <span className="px-2 py-0.5 rounded-full bg-white border border-slate-200 text-[11px] font-bold text-slate-700 flex-shrink-0">
                          {step.badge[locale]}
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-8">
                      {step.detail[locale]}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Departure Timing Calculator */}
          <div className="lg:col-span-5 bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 text-slate-900 rounded-3xl p-6 border border-sky-200/80 shadow-sm space-y-5">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-cyan-700 text-xs font-extrabold uppercase tracking-wider">
                <FaClock size={12} />
                <span>DLM Calculator</span>
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">{t.calcTitle}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{t.calcSubtitle}</p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-600 block mb-1.5">
                  {t.selectResortLabel}
                </label>
                <select
                  value={selectedResortId}
                  onChange={(e) => setSelectedResortId(e.target.value)}
                  className="w-full rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 text-xs sm:text-sm font-bold text-slate-900 focus:outline-none focus:border-cyan-500 shadow-xs"
                >
                  {DLM_CORRIDOR_RESORTS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name[locale]} ({r.distanceKm} km · {r.driveMin} min)
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 block mb-1.5">
                    {t.calcFlightType}
                  </span>
                  <div className="space-y-1.5">
                    <button
                      type="button"
                      onClick={() => setCalcFlightType('intl')}
                      className={`w-full py-2 px-2.5 rounded-lg text-[11px] font-bold border text-left transition-colors ${
                        calcFlightType === 'intl'
                          ? 'bg-cyan-600 border-cyan-600 text-white'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-sky-50'
                      }`}
                    >
                      {t.calcIntl}
                    </button>
                    <button
                      type="button"
                      onClick={() => setCalcFlightType('dom')}
                      className={`w-full py-2 px-2.5 rounded-lg text-[11px] font-bold border text-left transition-colors ${
                        calcFlightType === 'dom'
                          ? 'bg-cyan-600 border-cyan-600 text-white'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-sky-50'
                      }`}
                    >
                      {t.calcDom}
                    </button>
                  </div>
                </div>

                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 block mb-1.5">
                    {t.calcSeason}
                  </span>
                  <div className="space-y-1.5">
                    <button
                      type="button"
                      onClick={() => setCalcSeason('peak')}
                      className={`w-full py-2 px-2.5 rounded-lg text-[11px] font-bold border text-left transition-colors ${
                        calcSeason === 'peak'
                          ? 'bg-amber-500 border-amber-500 text-white'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-amber-50'
                      }`}
                    >
                      {t.calcPeak}
                    </button>
                    <button
                      type="button"
                      onClick={() => setCalcSeason('regular')}
                      className={`w-full py-2 px-2.5 rounded-lg text-[11px] font-bold border text-left transition-colors ${
                        calcSeason === 'regular'
                          ? 'bg-amber-500 border-amber-500 text-white'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-amber-50'
                      }`}
                    >
                      {t.calcRegular}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-sky-200 p-4 space-y-3 shadow-xs">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-bold text-cyan-800">{t.calcTotalLabel}</span>
                <span className="text-2xl font-extrabold text-amber-600">
                  {formatDurationHm(totalLeaveBeforeMin, locale)}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-[11px]">
                <div>
                  <div className="text-slate-500">{t.calcDriveLabel}</div>
                  <div className="font-extrabold text-slate-900">{activeResort.driveMin} min</div>
                </div>
                <div>
                  <div className="text-slate-500">{t.calcBufferLabel}</div>
                  <div className="font-extrabold text-slate-900">+{routeBufferMin} min</div>
                </div>
                <div>
                  <div className="text-slate-500">{t.calcAirportLabel}</div>
                  <div className="font-extrabold text-slate-900">+{airportCutoffMin} min</div>
                </div>
              </div>
            </div>

            <p className="text-[11px] text-slate-600 leading-relaxed flex items-start gap-2">
              <FaInfoCircle className="text-cyan-600 mt-0.5 flex-shrink-0" size={13} />
              <span>{t.calcNote}</span>
            </p>
          </div>
        </div>
      </section>
      )}

      {/* ===================================================================== */}
      {/* TAB 4: TERMINALS, SERVICES, MONETIZATION & SEASONALITY                */}
      {/* ===================================================================== */}
      {activeTab === 'terminals' && (
      <section id="terminals-aviation" className="scroll-mt-24 space-y-8">
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-700 block">
            {t.terminalsEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.terminalsTitle}
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.terminalsSubtitle}</p>
        </div>

        {/* T2 & T1 Comparison + Real Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 relative min-h-[240px] rounded-3xl overflow-hidden border border-slate-200 shadow-sm">
            <Image
              src="/images/airport-dlm/dlm-terminal-exterior.jpg"
              alt={t.t2CardTitle}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />
            <a
              href={OFFICIAL_AIRPORT_LINKS.wikimediaExteriorSource}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-3 left-4 right-4 text-[11px] font-medium text-white/90 hover:text-white underline decoration-white/30"
            >
              {t.exteriorPhotoCredit}
            </a>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-3xl p-6 border border-cyan-200/80 shadow-sm space-y-3">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-cyan-50 text-cyan-800 text-[11px] font-extrabold">
                <FaRegBuilding size={11} />
                <span>T2 · International</span>
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">{t.t2CardTitle}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{t.t2CardDesc}</p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-3">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-100 text-slate-800 text-[11px] font-extrabold">
                <FaRegBuilding size={11} />
                <span>T1 · Domestic</span>
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">{t.t1CardTitle}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{t.t1CardDesc}</p>
            </div>
          </div>
        </div>

        {/* 6 Terminal Services Grid */}
        <div className="space-y-4">
          <h3 className="text-lg font-extrabold text-slate-900">{t.servicesTitle}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {TERMINAL_SERVICES.map((srv) => (
              <div
                key={srv.id}
                className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  {getServiceIcon(srv.iconKey)}
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold">
                    {srv.priceOrStatus[locale]}
                  </span>
                </div>
                <h4 className="font-extrabold text-sm text-slate-900">{srv.title[locale]}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{srv.summary[locale]}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Native Passenger Services (Airalo eSIM, Compensair, Flights Hub) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <FaWifi size={22} className="text-cyan-600" />
              <h3 className="text-base font-extrabold text-slate-900">{t.esimTitle}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{t.esimDesc}</p>
            </div>
            <a
              href={getAiraloTurkeyUrl({ subId: 'airport_dlm_esim' })}
              target="_blank"
              rel={AFFILIATE_LINK_REL}
              className="w-full py-3 px-4 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>{t.esimBtn}</span>
              <FaExternalLinkAlt size={10} />
            </a>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <FaShieldAlt size={22} className="text-amber-600" />
              <h3 className="text-base font-extrabold text-slate-900">{t.compTitle}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{t.compDesc}</p>
            </div>
            <a
              href={getCompensairUrl({ locale, subId: 'airport_dlm_compensair' })}
              target="_blank"
              rel={AFFILIATE_LINK_REL}
              className="w-full py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>{t.compBtn}</span>
              <FaExternalLinkAlt size={10} />
            </a>
          </div>

          <div className="bg-gradient-to-br from-sky-50 to-white text-slate-900 rounded-3xl p-6 border border-sky-200/80 shadow-sm flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <FaTicketAlt size={22} className="text-cyan-600" />
              <h3 className="text-base font-extrabold text-slate-900">{t.flightsTitle}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{t.flightsDesc}</p>
            </div>
            <Link
              href={`/${locale}/services/flights`}
              className="w-full py-3 px-4 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <span>{t.flightsBtn}</span>
            </Link>
          </div>
        </div>

        {/* Aviation Seasonality & Waves */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div className="space-y-1.5">
            <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-700 block">
              {t.aviationEyebrow}
            </span>
            <h3 className="text-xl md:text-2xl font-extrabold text-slate-900">{t.aviationTitle}</h3>
            <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.aviationSubtitle}</p>
          </div>

          <div className="space-y-2.5">
            <div className="text-xs font-bold text-slate-700">{t.seasonBarTitle}</div>
            <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-12 gap-2">
              {MONTHLY_TRAFFIC_LOAD.map((m) => {
                const barColor =
                  m.level >= 5
                    ? 'bg-amber-500 text-slate-950'
                    : m.level >= 3
                    ? 'bg-cyan-600 text-white'
                    : 'bg-slate-200 text-slate-800';
                return (
                  <div
                    key={m.month.en}
                    title={m.label[locale]}
                    className="rounded-xl border border-slate-200/70 bg-slate-50 p-2.5 text-center space-y-1.5"
                  >
                    <div className="text-xs font-extrabold text-slate-900">{m.month[locale]}</div>
                    <div className={`py-1 rounded-lg text-[10px] font-extrabold ${barColor}`}>
                      {'●'.repeat(m.level)}
                    </div>
                    <div className="text-[10px] text-slate-500 leading-tight">{m.label[locale]}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {AIRLINE_WAVES.map((wave) => (
              <div
                key={wave.id}
                className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 space-y-2.5"
              >
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-cyan-100 text-cyan-900 text-[11px] font-extrabold">
                  {wave.badge[locale]}
                </span>
                <h4 className="font-extrabold text-sm text-slate-900">{wave.title[locale]}</h4>
                <div className="text-[11px] font-bold text-slate-500">{wave.seasonWindow[locale]}</div>
                <p className="text-xs font-bold text-cyan-800 leading-relaxed">{wave.airlines}</p>
                <p className="text-xs text-slate-600 leading-relaxed">{wave.notes[locale]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* ===================================================================== */}
      {/* TAB 6: FAQ, PHRASES, OFFICIAL CONTACTS & INTERLINKING                 */}
      {/* ===================================================================== */}
      {activeTab === 'faq' && (
      <section id="faq" className="scroll-mt-24 space-y-8">
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-700 block">
            {t.faqEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.faqTitle}
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.faqSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* FAQ Accordion */}
          <div className="lg:col-span-7 space-y-2.5">
            {AIRPORT_FAQS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
                  >
                    <span className="text-xs sm:text-sm font-extrabold text-slate-900">
                      {item.question[locale]}
                    </span>
                    <FaChevronDown
                      size={12}
                      className={`text-slate-400 flex-shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-cyan-600' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {item.answer[locale]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Phrases & Official Contacts */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-cyan-700">
                <FaGlobe size={16} />
                <h3 className="text-base font-extrabold text-slate-900">{t.phrasesTitle}</h3>
              </div>
              <p className="text-xs text-slate-500">{t.phrasesSubtitle}</p>
              <div className="space-y-2.5">
                {AIRPORT_PHRASES.map((ph) => (
                  <div key={ph.id} className="rounded-xl bg-slate-50 border border-slate-200/70 p-3">
                    <div className="text-xs font-extrabold text-slate-900">{ph.turkish}</div>
                    <div className="text-[11px] font-semibold text-cyan-700 mt-0.5">
                      {ph.pronunciation}
                    </div>
                    <div className="text-[11px] text-slate-600 mt-0.5">{ph.meaning[locale]}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-sky-50 to-white text-slate-900 rounded-3xl p-6 border border-sky-200/80 shadow-sm space-y-3">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-cyan-700">
                {t.contactsTitle}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <a
                  href={OFFICIAL_AIRPORT_LINKS.ydaHome}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2.5 rounded-xl bg-white hover:bg-sky-50 border border-slate-200 text-slate-800 font-bold flex items-center justify-between transition-colors"
                >
                  <span>YDA Dalaman</span>
                  <FaExternalLinkAlt size={10} className="text-slate-400" />
                </a>
                <a
                  href={OFFICIAL_AIRPORT_LINKS.muttasSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2.5 rounded-xl bg-white hover:bg-sky-50 border border-slate-200 text-slate-800 font-bold flex items-center justify-between transition-colors"
                >
                  <span>MUTTAŞ Muğla</span>
                  <FaExternalLinkAlt size={10} className="text-slate-400" />
                </a>
                <a
                  href={OFFICIAL_AIRPORT_LINKS.havasDalaman}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2.5 rounded-xl bg-white hover:bg-sky-50 border border-slate-200 text-slate-800 font-bold flex items-center justify-between transition-colors"
                >
                  <span>Havaş Dalaman</span>
                  <FaExternalLinkAlt size={10} className="text-slate-400" />
                </a>
                <a
                  href={OFFICIAL_AIRPORT_LINKS.ydaContact}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2.5 rounded-xl bg-white hover:bg-sky-50 border border-slate-200 text-slate-800 font-bold flex items-center justify-between transition-colors"
                >
                  <span>Lost & Found / YDA</span>
                  <FaExternalLinkAlt size={10} className="text-slate-400" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Cross-Links Bar */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-3">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-700">
            {t.crossLinksTitle}
          </h3>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href={`/${locale}/articles/transport`}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold inline-flex items-center gap-2 transition-colors"
            >
              <FaBus size={12} />
              <span>{t.publicBannerBtn}</span>
            </Link>
            <Link
              href={`/${locale}/services/transfers`}
              className="px-4 py-2.5 rounded-xl bg-cyan-50 hover:bg-cyan-100 text-cyan-900 border border-cyan-200 text-xs font-bold inline-flex items-center gap-2"
            >
              <FaCheckCircle size={11} />
              <span>{t.bookTransferBtn}</span>
            </Link>
            <Link
              href={`/${locale}/services/car-rental`}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold inline-flex items-center gap-2"
            >
              <FaCarSide size={12} />
              <span>{t.rentCarHubBtn}</span>
            </Link>
            <Link
              href={`/${locale}/articles/currency-exchange-and-payments`}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold"
            >
              {locale === 'ru'
                ? 'Валюта, обмен и карты'
                : locale === 'de'
                ? 'Währung & Karten'
                : locale === 'tr'
                ? 'Döviz ve Kartlar'
                : 'Currency & Cards'}
            </Link>
            <Link
              href={`/${locale}/articles/mobile-connection-and-internet-sim-cards`}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold"
            >
              {locale === 'ru'
                ? 'Связь, SIM и eSIM'
                : locale === 'de'
                ? 'SIM-Karten & eSIM'
                : locale === 'tr'
                ? 'SIM Kart ve eSIM'
                : 'SIM Cards & eSIM'}
            </Link>
          </div>
        </div>
      </section>
      )}
    </div>
  );
}
