'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaBus,
  FaCalendarAlt,
  FaCar,
  FaCheckCircle,
  FaChevronDown,
  FaCog,
  FaCreditCard,
  FaExternalLinkAlt,
  FaGasPump,
  FaInfoCircle,
  FaMapMarkerAlt,
  FaMotorcycle,
  FaPlaneArrival,
  FaPlaneDeparture,
  FaShieldAlt,
  FaShuttleVan,
  FaSuitcase,
  FaUsers,
} from 'react-icons/fa';
import {
  AFFILIATE_LINK_REL,
  getBikesBookingUrl,
  getDiscoverCarsUrl,
  getLocalrentUrl,
  getYolcu360Url,
} from '@/lib/affiliates';
import { SITE_CONFIG } from '@/lib/site-config';
import {
  CAR_FLEET_OFFERS,
  CAR_RENTAL_FAQS,
  CAR_RENTAL_PLATFORMS,
  DRIVING_RULES_2026,
  FALLBACK_EUR_TO_TRY,
  PICKUP_LOCATIONS,
  resolveCarRentalLocale,
  type CarTier,
  type LocaleCode,
  type PickupLocationId,
} from '@/lib/car-rental-hub';

interface CarRentalClientProps {
  locale: string;
}

type DepositFilter = 'all' | 'none' | 'no_credit_card';
type TransmissionFilter = 'all' | 'Auto' | 'Manual';

const UI_COPY: Record<
  LocaleCode,
  {
    plannerEyebrow: string;
    plannerTitle: string;
    plannerLead: string;
    pickupLbl: string;
    dateLbl: string;
    daysLbl: string;
    daysSuffix: string;
    discountWeek: string;
    discountTwoWeeks: string;
    seasonBadgeLow: string;
    seasonBadgeShoulder: string;
    seasonBadgeSummer: string;
    seasonBadgePeak: string;
    fxLiveLabel: string;
    fxFallbackLabel: string;
    depositLbl: string;
    cardsLbl: string;
    bestForLbl: string;
    openLocalrentBtn: string;
    openDiscoverBtn: string;
    openYolcuBtn: string;
    fleetEyebrow: string;
    fleetTitle: string;
    fleetLead: string;
    tiers: Array<{ id: 'all' | CarTier; label: string }>;
    transAll: string;
    transAuto: string;
    transManual: string;
    depAll: string;
    depNone: string;
    depNoCredit: string;
    foundCarsLbl: string;
    perDayLbl: string;
    totalForLbl: (days: number) => string;
    seatsUnit: string;
    bagsUnit: string;
    autoLbl: string;
    manualLbl: string;
    petrolLbl: string;
    dieselLbl: string;
    hybridLbl: string;
    cardLocalrentBtn: string;
    cardDiscoverBtn: string;
    emptyFleet: string;
    benchmarkNote: string;
    scooterEyebrow: string;
    scooterTitle: string;
    scooterLead: string;
    scooterLicenseNote: string;
    scooterBtn: string;
    scooterAlt: string;
    rulesEyebrow: string;
    rulesTitle: string;
    rulesLead: string;
    bridgesEyebrow: string;
    bridgesTitle: string;
    bridgesLead: string;
    bridgeCards: Array<{ title: string; desc: string; href: string; cta: string }>;
    faqEyebrow: string;
    faqTitle: string;
  }
> = {
  ru: {
    plannerEyebrow: 'Реальные шлюзы бронирования и параметры поездки',
    plannerTitle: 'Выберите точку получения и сравните 3 агрегатора в DLM',
    plannerLead:
      'Без фейковых форм бронирования: выберите даты и локацию для пересчёта сезонных ориентиров и переходите напрямую в проверенные системы — Localrent (без залога / дебетовые карты), DiscoverCars (стойки внутри терминала DLM) или Yolcu360.',
    pickupLbl: 'Точка получения авто',
    dateLbl: 'Дата начала аренды',
    daysLbl: 'Срок аренды',
    daysSuffix: 'дн.',
    discountWeek: '−12% от 7 дн.',
    discountTwoWeeks: '−20% от 14 дн.',
    seasonBadgeLow: 'Низкий сезон (×0.85)',
    seasonBadgeShoulder: 'Весна / осень (×1.15)',
    seasonBadgeSummer: 'Начало лета / сентябрь (×1.30)',
    seasonBadgePeak: 'Пик лета июль–август (×1.55)',
    fxLiveLabel: 'Живой курс ЦБ',
    fxFallbackLabel: 'Ориентир курса',
    depositLbl: 'Залог:',
    cardsLbl: 'Карты:',
    bestForLbl: 'Кому подходит:',
    openLocalrentBtn: 'Смотреть авто в Localrent',
    openDiscoverBtn: 'Сравнить стойки на DiscoverCars',
    openYolcuBtn: 'Открыть цены TRY в Yolcu360',
    fleetEyebrow: 'Каталог классов и фото автомобилей',
    fleetTitle: 'Ориентиры цен 2026 года и подбор автомобиля по побережью',
    fleetLead:
      'Отфильтруйте модели по классу, коробке передач и условиям депозита. Кнопка в карточке ведёт сразу к актуальной выдаче на Localrent или DiscoverCars.',
    tiers: [
      { id: 'all', label: 'Все классы' },
      { id: 'economy', label: 'Эконом' },
      { id: 'comfort', label: 'Комфорт / Седан' },
      { id: 'suv', label: 'Кроссовер / SUV' },
      { id: 'cabrio', label: 'Кабриолет' },
      { id: 'minivan', label: 'Минивэн 8+1' },
    ],
    transAll: 'Любая КПП',
    transAuto: 'Автомат',
    transManual: 'Механика',
    depAll: 'Любой залог',
    depNone: 'Без залога €0',
    depNoCredit: 'Без кредитной карты',
    foundCarsLbl: 'Моделей в подборке:',
    perDayLbl: 'в сутки',
    totalForLbl: (d) => `За ${d} дн.`,
    seatsUnit: 'мест',
    bagsUnit: 'чемод.',
    autoLbl: 'Автомат',
    manualLbl: 'Механика',
    petrolLbl: 'Бензин',
    dieselLbl: 'Дизель',
    hybridLbl: 'Гибрид',
    cardLocalrentBtn: 'Найти в Localrent',
    cardDiscoverBtn: 'DiscoverCars',
    emptyFleet: 'По выбранным фильтрам моделей не найдено — попробуйте сбросить фильтр КПП или залога.',
    benchmarkNote:
      'В карточках показан сезонный ориентир 2026 года с пересчётом по курсу EUR→TRY. Точное наличие конкретного авто, фото реального кузова и итоговую сумму без скрытых наценок смотрите при переходе на Localrent, DiscoverCars или Yolcu360.',
    scooterEyebrow: 'Двухколёсный транспорт побережья',
    scooterTitle: 'Аренда скутеров, мотоциклов и велосипедов через BikesBooking',
    scooterLead:
      'Для коротких выездов на пляжи в Каше, Фетхие и Мармарисе без пробок на парковках. Агрегатор сравнивает локальные пункты проката с онлайн-бронированием.',
    scooterLicenseNote:
      'Важно по закону Турции: на мопед до 50 cc достаточно автомобильных прав B, но для 125 cc и мощнее (чтобы спокойно тянуть подъёмы Каша и Олюдениза) строго нужна категория A1 или A и шлем.',
    scooterBtn: 'Выбрать скутер или байк на BikesBooking',
    scooterAlt: 'Скутер на солнечной набережной побережья Даламана и Каша',
    rulesEyebrow: 'Практика водителя в Турции 2026',
    rulesTitle: '4 вещи, которые важно знать до получения ключей в DLM',
    rulesLead: 'Депозиты, платный тоннель Гёчек с системой HGS, права и заправки.',
    bridgesEyebrow: 'Смежные разделы для дороги',
    bridgesTitle: 'Если машина нужна не на весь отпуск или нужен маршрут',
    bridgesLead: 'Сравните автопрокат с индивидуальным трансфером и автобусами по побережью.',
    bridgeCards: [
      {
        title: 'Трансферы из DLM (Kiwitaxi / GetTransfer)',
        desc: 'Когда проще приехать прямо на курорт или в марину на минивэне без залога и парковки.',
        href: '/services/transfers',
        cta: 'Рассчитать трансфер',
      },
      {
        title: 'Гид по аэропорту Даламан (DLM)',
        desc: 'Схема терминалов T1/T2, парковка, выходы прилёта, расписание Havaş и MUTTAŞ.',
        href: '/articles/airport-dalaman',
        cta: 'Схема терминалов DLM',
      },
      {
        title: 'Автобусы, долмуши и тарифы MuğlaKart',
        desc: 'Как перемещаться между Фетхие, Олюденизом, Мармарисом и Кашем без машины.',
        href: '/articles/transport',
        cta: 'Транспорт региона',
      },
      {
        title: 'Авиабилеты и чартеры в Даламан',
        desc: 'Календарь прямых рейсов и стыковок через Стамбул под ваши даты прилёта.',
        href: '/services/flights',
        cta: 'Подобрать перелёт',
      },
    ],
    faqEyebrow: 'Частые вопросы',
    faqTitle: 'Вопросы и ответы об аренде авто в аэропорту Даламан',
  },
  en: {
    plannerEyebrow: 'Real Booking Gateways & Trip Parameters',
    plannerTitle: 'Pick Your Pickup Spot & Compare 3 Platforms at DLM',
    plannerLead:
      'No fake inquiry forms: set your pickup location and dates to calculate realistic 2026 seasonal benchmarks, then jump straight into verified platforms — Localrent (low/no deposit & debit cards), DiscoverCars (terminal counters) or Yolcu360.',
    pickupLbl: 'Pickup location',
    dateLbl: 'Pickup date',
    daysLbl: 'Duration',
    daysSuffix: 'days',
    discountWeek: '−12% weekly (7+ d)',
    discountTwoWeeks: '−20% long stay (14+ d)',
    seasonBadgeLow: 'Low Season (×0.85)',
    seasonBadgeShoulder: 'Spring / Autumn (×1.15)',
    seasonBadgeSummer: 'Early Summer / Sept (×1.30)',
    seasonBadgePeak: 'Peak July–August (×1.55)',
    fxLiveLabel: 'Live FX',
    fxFallbackLabel: 'FX benchmark',
    depositLbl: 'Deposit:',
    cardsLbl: 'Cards:',
    bestForLbl: 'Best for:',
    openLocalrentBtn: 'Browse cars on Localrent',
    openDiscoverBtn: 'Compare terminal desks (DiscoverCars)',
    openYolcuBtn: 'Check TRY rates on Yolcu360',
    fleetEyebrow: 'Vehicle Classes & Visual Fleet',
    fleetTitle: '2026 Coastal Price Benchmarks & Car Selection',
    fleetLead:
      'Filter by vehicle class, gearbox, and deposit terms. Card actions link straight to live availability on Localrent or DiscoverCars.',
    tiers: [
      { id: 'all', label: 'All Classes' },
      { id: 'economy', label: 'Economy' },
      { id: 'comfort', label: 'Comfort / Sedan' },
      { id: 'suv', label: 'SUV / Crossover' },
      { id: 'cabrio', label: 'Convertible' },
      { id: 'minivan', label: 'Minivan 8+1' },
    ],
    transAll: 'Any Gearbox',
    transAuto: 'Automatic',
    transManual: 'Manual',
    depAll: 'All Deposits',
    depNone: '€0 No Deposit',
    depNoCredit: 'No Credit Card',
    foundCarsLbl: 'Models shown:',
    perDayLbl: 'per day',
    totalForLbl: (d) => `Total ${d}d`,
    seatsUnit: 'seats',
    bagsUnit: 'bags',
    autoLbl: 'Auto',
    manualLbl: 'Manual',
    petrolLbl: 'Petrol',
    dieselLbl: 'Diesel',
    hybridLbl: 'Hybrid',
    cardLocalrentBtn: 'Book via Localrent',
    cardDiscoverBtn: 'DiscoverCars',
    emptyFleet: 'No models match these filters — try clearing gearbox or deposit restrictions.',
    benchmarkNote:
      'Rates above reflect 2026 seasonal benchmarks with live EUR→TRY conversion. Live fleet availability, exact vehicle photos, and final checkout pricing come directly from Localrent, DiscoverCars, or Yolcu360.',
    scooterEyebrow: 'Two-Wheeled Coastal Mobility',
    scooterTitle: 'Scooters, Motorbikes & Bicycles via BikesBooking',
    scooterLead:
      'Skip summer beach parking queues in Kaş, Fethiye, and Marmaris. Compare verified local scooter shops online in one place.',
    scooterLicenseNote:
      'Turkish traffic rule: 50 cc mopeds can be ridden on a car license (B), whereas 125 cc+ scooters (strongly recommended for Kaş/Ölüdeniz hills) legally require category A1/A plus helmets.',
    scooterBtn: 'Compare Scooters on BikesBooking',
    scooterAlt: 'Cream scooter parked on sunlit Mediterranean seaside promenade in Turkey',
    rulesEyebrow: '2026 Driver Playbook',
    rulesTitle: '4 Essentials Before Picking Up Keys at DLM',
    rulesLead: 'Security deposits, HGS Göcek Tunnel tolls, driver licenses, and fuel stations.',
    bridgesEyebrow: 'Related Travel Tools',
    bridgesTitle: 'Combine Your Drive With Airport & Resort Logistics',
    bridgesLead: 'Compare self-drive car rental with direct transfers or intercity dolmuş routes.',
    bridgeCards: [
      {
        title: 'Private DLM Transfers (Kiwitaxi / GetTransfer)',
        desc: 'Door-to-door minivans with zero deposit if you only need an airport ride.',
        href: '/services/transfers',
        cta: 'Calculate transfer',
      },
      {
        title: 'Dalaman Airport (DLM) Guide',
        desc: 'T1/T2 arrivals layout, parking lots, and Havaş/MUTTAŞ bus stops.',
        href: '/articles/airport-dalaman',
        cta: 'Open airport guide',
      },
      {
        title: 'Regional Buses & MuğlaKart',
        desc: 'How public transit connects Fethiye, Ölüdeniz, Marmaris, and Kaş.',
        href: '/articles/transport',
        cta: 'Explore transit guide',
      },
      {
        title: 'Flights & Charters to DLM',
        desc: 'Summer charters vs. Istanbul hops and fare search via Aviasales.',
        href: '/services/flights',
        cta: 'Find flights',
      },
    ],
    faqEyebrow: 'FAQ',
    faqTitle: 'Frequently Asked Questions About Dalaman Car Rental',
  },
  de: {
    plannerEyebrow: 'Echte Buchungsportale & Reisedaten',
    plannerTitle: 'Abholort wählen & 3 Anbieter in Dalaman vergleichen',
    plannerLead:
      'Keine Fake-Anfrageformulare: Wählen Sie Ort und Mietdauer für realistische 2026er Richtpreise und wechseln Sie direkt zu Localrent (ohne Kaution / Debitkarte), DiscoverCars (Terminal-Schalter) oder Yolcu360.',
    pickupLbl: 'Abholort',
    dateLbl: 'Abholdatum',
    daysLbl: 'Mietdauer',
    daysSuffix: 'Tage',
    discountWeek: '−12 % ab 7 T.',
    discountTwoWeeks: '−20 % ab 14 T.',
    seasonBadgeLow: 'Nebensaison (×0.85)',
    seasonBadgeShoulder: 'Frühjahr / Herbst (×1.15)',
    seasonBadgeSummer: 'Vorsommer / Sept. (×1.30)',
    seasonBadgePeak: 'Hauptsaison Juli–Aug. (×1.55)',
    fxLiveLabel: 'Live-Kurs',
    fxFallbackLabel: 'Kurs-Richtwert',
    depositLbl: 'Kaution:',
    cardsLbl: 'Karten:',
    bestForLbl: 'Ideal für:',
    openLocalrentBtn: 'Autos auf Localrent prüfen',
    openDiscoverBtn: 'Schalter auf DiscoverCars vergleichen',
    openYolcuBtn: 'TRY-Preise auf Yolcu360',
    fleetEyebrow: 'Fahrzeugklassen & Bilder',
    fleetTitle: 'Preisrichtwerte 2026 & passende Fahrzeuge für die Küste',
    fleetLead:
      'Filtern Sie nach Fahrzeugklasse, Getriebe und Kautionsregeln. Alle Buttons führen direkt zur Live-Suche bei Localrent oder DiscoverCars.',
    tiers: [
      { id: 'all', label: 'Alle Klassen' },
      { id: 'economy', label: 'Economy' },
      { id: 'comfort', label: 'Komfort / Limousine' },
      { id: 'suv', label: 'SUV / Crossover' },
      { id: 'cabrio', label: 'Cabriolet' },
      { id: 'minivan', label: 'Minivan 8+1' },
    ],
    transAll: 'Jedes Getriebe',
    transAuto: 'Automatik',
    transManual: 'Schaltgetriebe',
    depAll: 'Alle Kautionen',
    depNone: '€0 Ohne Kaution',
    depNoCredit: 'Ohne Kreditkarte',
    foundCarsLbl: 'Angezeigte Modelle:',
    perDayLbl: 'pro Tag',
    totalForLbl: (d) => `Gesamt ${d} T.`,
    seatsUnit: 'Sitze',
    bagsUnit: 'Koffer',
    autoLbl: 'Automatik',
    manualLbl: 'Manuell',
    petrolLbl: 'Benzin',
    dieselLbl: 'Diesel',
    hybridLbl: 'Hybrid',
    cardLocalrentBtn: 'Auf Localrent suchen',
    cardDiscoverBtn: 'DiscoverCars',
    emptyFleet: 'Keine Treffer für diese Filter — lockern Sie Getriebe- oder Kautionsfilter.',
    benchmarkNote:
      'Angezeigt werden saisonale 2026-Richtpreise inkl. aktuellem EUR→TRY-Kurs. Echte Verfügbarkeit und Endpreise erhalten Sie direkt bei Localrent, DiscoverCars oder Yolcu360.',
    scooterEyebrow: 'Auf zwei Rädern entlang der Küste',
    scooterTitle: 'Roller, Motorräder & Fahrräder über BikesBooking',
    scooterLead:
      'Ohne Parkplatzsuche an die Strände von Kaş, Fethiye und Marmaris. Geprüfte Verleiher mit Online-Buchung vergleichen.',
    scooterLicenseNote:
      'Wichtig in der Türkei: 50-ccm-Mopeds fahren mit Pkw-Klasse B; für 125 ccm+ (empfohlen an steilen Küstenstraßen) ist zwingend Klasse A1/A sowie Helmpflicht vorgeschrieben.',
    scooterBtn: 'Roller & Bikes auf BikesBooking vergleichen',
    scooterAlt: 'Roller an einer sonnigen Mittelmeer-Promenade in der Türkei',
    rulesEyebrow: 'Praxiswissen Türkei 2026',
    rulesTitle: '4 Regeln vor der Schlüsselübergabe am DLM',
    rulesLead: 'Kautionen, Göcek-Tunnel mit HGS, Führerschein und Tankstellen.',
    bridgesEyebrow: 'Weitere Mobilitäts-Guides',
    bridgesTitle: 'Mietwagen, Flughafentransfer oder Linienbus sinnvoll kombinieren',
    bridgesLead: 'Alle Alternativen rund um Dalaman, Fethiye, Marmaris und Kaş.',
    bridgeCards: [
      {
        title: 'Flughafentransfers ab DLM',
        desc: 'Private Tür-zu-Tür-Minivans über Kiwitaxi & GetTransfer ohne Kaution.',
        href: '/services/transfers',
        cta: 'Transfer berechnen',
      },
      {
        title: 'Flughafen-Guide Dalaman (DLM)',
        desc: 'Terminals T1/T2, Parkplätze und Haltestellen von Havaş & MUTTAŞ.',
        href: '/articles/airport-dalaman',
        cta: 'Zum DLM-Guide',
      },
      {
        title: 'Regionalbusse & MuğlaKart',
        desc: 'Verbindungen zwischen Fethiye, Marmaris, Datça und Kaş.',
        href: '/articles/transport',
        cta: 'Zum Nahverkehr-Guide',
      },
      {
        title: 'Flüge & Charter nach DLM',
        desc: 'Direktflüge im Sommer vs. Istanbul-Verbindungen auf Aviasales.',
        href: '/services/flights',
        cta: 'Flüge suchen',
      },
    ],
    faqEyebrow: 'FAQ',
    faqTitle: 'Häufige Fragen zur Autovermietung in Dalaman',
  },
  tr: {
    plannerEyebrow: 'Gerçek Rezervasyon Platformları ve Tarihler',
    plannerTitle: 'Teslim Noktasını Seçin ve DLM’de 3 Platformu Karşılaştırın',
    plannerLead:
      'Sahte WhatsApp formları yok: konum ve tarihlerinizi seçip 2026 sezon fiyat rehberini görün, ardından doğrudan güvenilir platformlara geçin — Localrent (düşük/sıfır depozito), DiscoverCars (terminal içi markalar) veya Yolcu360.',
    pickupLbl: 'Araç teslim noktası',
    dateLbl: 'Alış tarihi',
    daysLbl: 'Kiralama süresi',
    daysSuffix: 'gün',
    discountWeek: '7+ gün −%12',
    discountTwoWeeks: '14+ gün −%20',
    seasonBadgeLow: 'Düşük Sezon (×0.85)',
    seasonBadgeShoulder: 'Bahar / Güz (×1.15)',
    seasonBadgeSummer: 'Haziran / Eylül (×1.30)',
    seasonBadgePeak: 'Zirve Temmuz–Ağustos (×1.55)',
    fxLiveLabel: 'Canlı Kur',
    fxFallbackLabel: 'Kur Rehberi',
    depositLbl: 'Depozito:',
    cardsLbl: 'Kartlar:',
    bestForLbl: 'Kime uygun:',
    openLocalrentBtn: 'Localrent’te Araçları Gör',
    openDiscoverBtn: 'DiscoverCars ile Kıyasla',
    openYolcuBtn: 'Yolcu360’ta TRY Fiyatları',
    fleetEyebrow: 'Araç Sınıfları ve Görseller',
    fleetTitle: '2026 Sezon Fiyat Rehberi ve Sahil Filosu',
    fleetLead:
      'Segment, vites tipi ve depozito koşullarına göre filtreleyin; kartlardaki butonlar doğrudan Localrent veya DiscoverCars aramasına açılır.',
    tiers: [
      { id: 'all', label: 'Tüm Sınıflar' },
      { id: 'economy', label: 'Ekonomi' },
      { id: 'comfort', label: 'Konfor / Sedan' },
      { id: 'suv', label: 'SUV / Crossover' },
      { id: 'cabrio', label: 'Cabrio' },
      { id: 'minivan', label: 'Minivan 8+1' },
    ],
    transAll: 'Tüm Vitesler',
    transAuto: 'Otomatik',
    transManual: 'Manuel',
    depAll: 'Tüm Depozito Tipleri',
    depNone: '€0 Depozitosuz',
    depNoCredit: 'Kredi Kartsız',
    foundCarsLbl: 'Listelenen model:',
    perDayLbl: 'günlük',
    totalForLbl: (d) => `${d} gün toplam`,
    seatsUnit: 'koltuk',
    bagsUnit: 'valiz',
    autoLbl: 'Otomatik',
    manualLbl: 'Manuel',
    petrolLbl: 'Benzin',
    dieselLbl: 'Dizel',
    hybridLbl: 'Hibrit',
    cardLocalrentBtn: 'Localrent’te Bul',
    cardDiscoverBtn: 'DiscoverCars',
    emptyFleet: 'Seçtiğiniz filtrelere uygun model bulunamadı — vites veya depozito filtresini esnetin.',
    benchmarkNote:
      'Yukarıdaki tutarlar canlı EUR→TRY kuruyla hesaplanan 2026 sezon rehberidir. Gerçek araç müsaitliği ve kesin fiyat Localrent, DiscoverCars veya Yolcu360 üzerinden sunulur.',
    scooterEyebrow: 'İki Tekerlekli Sahil Ulaşımı',
    scooterTitle: 'BikesBooking ile Scooter, Motosiklet ve Bisiklet Kiralama',
    scooterLead:
      'Kaş, Fethiye ve Marmaris koylarında park sorunu yaşamadan pratik ulaşım. Yerel kiralama noktalarını tek ekranda karşılaştırın.',
    scooterLicenseNote:
      'Önemli kural: 50 cc mopedler B sınıfı ehliyetle kullanılabilir; ancak Kaş ve Ölüdeniz yokuşları için önerilen 125 cc ve üzeri motorlarda A1/A ehliyet ve kask zorunludur.',
    scooterBtn: 'BikesBooking’de Scooter & Motor Seç',
    scooterAlt: 'Akdeniz sahil şeridinde güneşli bir günde scooter',
    rulesEyebrow: '2026 Sürüş Rehberi',
    rulesTitle: 'DLM’de Anahtarı Teslim Almadan Önce 4 Önemli Kural',
    rulesLead: 'Depozito farkları, Göcek Tüneli HGS geçişi, ehliyet ve akaryakıt.',
    bridgesEyebrow: 'İlgili Ulaşım Rehberleri',
    bridgesTitle: 'Araç Kiralamayı Transfer ve Toplu Taşıma ile Karşılaştırın',
    bridgesLead: 'Dalaman varış sonrası tüm ulaşım seçenekleri.',
    bridgeCards: [
      {
        title: 'DLM Özel Transfer (Kiwitaxi / GetTransfer)',
        desc: 'Depozito ve park derdi olmadan doğrudan otel veya marinaya VIP ulaşım.',
        href: '/services/transfers',
        cta: 'Transfer Hesapla',
      },
      {
        title: 'Dalaman Havalimanı (DLM) Rehberi',
        desc: 'T1/T2 terminal planı, otopark ve Havaş / MUTTAŞ otobüs durakları.',
        href: '/articles/airport-dalaman',
        cta: 'Havalimanı Rehberi',
      },
      {
        title: 'Bölge İçi Otobüsler ve MuğlaKart',
        desc: 'Fethiye, Marmaris, Datça ve Kaş arası yerel dolmuş ve otobüs hatları.',
        href: '/articles/transport',
        cta: 'Ulaşım Rehberi',
      },
      {
        title: 'Dalaman Uçuşları ve Çarter Seferler',
        desc: 'Sezonluk dış hat uçuşları ve İstanbul aktarmaları.',
        href: '/services/flights',
        cta: 'Uçak Bileti Ara',
      },
    ],
    faqEyebrow: 'SSS',
    faqTitle: 'Dalaman Havalimanı Araç Kiralama Hakkında Sık Sorulan Sorular',
  },
};

function getSeasonMultiplier(dateStr: string): { mult: number; key: 'low' | 'shoulder' | 'summer' | 'peak' } {
  const parsed = new Date(dateStr);
  const month = Number.isNaN(parsed.getTime()) ? 6 : parsed.getMonth() + 1;
  if (month === 7 || month === 8) return { mult: 1.55, key: 'peak' };
  if (month === 6 || month === 9) return { mult: 1.3, key: 'summer' };
  if (month === 5 || month === 10) return { mult: 1.15, key: 'shoulder' };
  return { mult: 0.85, key: 'low' };
}

export default function CarRentalClient({ locale }: CarRentalClientProps) {
  const activeLocale = resolveCarRentalLocale(locale);
  const t = UI_COPY[activeLocale];

  const defaultDate = useMemo(() => {
    const dt = new Date(Date.now() + 86400000);
    return dt.toISOString().split('T')[0];
  }, []);

  const [pickupId, setPickupId] = useState<PickupLocationId>('dlm');
  const [dateFrom, setDateFrom] = useState<string>(defaultDate);
  const [daysCount, setDaysCount] = useState<number>(7);
  const [selectedTier, setSelectedTier] = useState<'all' | CarTier>('all');
  const [transmissionFilter, setTransmissionFilter] = useState<TransmissionFilter>('all');
  const [depositFilter, setDepositFilter] = useState<DepositFilter>('all');
  const [eurToTry, setEurToTry] = useState<number>(FALLBACK_EUR_TO_TRY);
  const [isLiveFx, setIsLiveFx] = useState<boolean>(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(CAR_RENTAL_FAQS[0]?.id ?? null);

  const widgetContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch('https://open.er-api.com/v6/latest/EUR')
      .then((res) => res.json())
      .then((json) => {
        if (cancelled) return;
        const rate = json?.rates?.TRY;
        if (typeof rate === 'number' && Number.isFinite(rate) && rate > 1) {
          setEurToTry(rate);
          setIsLiveFx(true);
        }
      })
      .catch(() => {
        // Keep 2026 baseline EUR->TRY
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const widgetSrc = SITE_CONFIG.affiliates.localrentWidgetScript;
    const container = widgetContainerRef.current;
    if (!widgetSrc || !container) return;

    container.innerHTML = '';
    const script = document.createElement('script');
    script.src = widgetSrc;
    script.async = true;
    script.charset = 'utf-8';
    container.appendChild(script);

    return () => {
      container.innerHTML = '';
    };
  }, []);

  const activePickup = useMemo(
    () => PICKUP_LOCATIONS.find((p) => p.id === pickupId) ?? PICKUP_LOCATIONS[0],
    [pickupId],
  );

  const seasonInfo = useMemo(() => getSeasonMultiplier(dateFrom), [dateFrom]);

  const durationMultiplier = useMemo(() => {
    if (daysCount >= 14) return 0.8;
    if (daysCount >= 7) return 0.88;
    if (daysCount <= 2) return 1.15;
    return 1.0;
  }, [daysCount]);

  const seasonLabel =
    seasonInfo.key === 'peak'
      ? t.seasonBadgePeak
      : seasonInfo.key === 'summer'
        ? t.seasonBadgeSummer
        : seasonInfo.key === 'shoulder'
          ? t.seasonBadgeShoulder
          : t.seasonBadgeLow;

  const filteredCars = useMemo(() => {
    return CAR_FLEET_OFFERS.filter((car) => {
      if (selectedTier !== 'all' && car.tier !== selectedTier) return false;
      if (transmissionFilter !== 'all' && car.transmission !== transmissionFilter) return false;
      if (depositFilter === 'none' && car.depositType !== 'none') return false;
      if (depositFilter === 'no_credit_card' && car.depositType === 'card_300') return false;
      return true;
    });
  }, [selectedTier, transmissionFilter, depositFilter]);

  const localrentHeaderHref = getLocalrentUrl({
    location: activePickup.localrentLocation,
    locale: activeLocale,
    subId: `car_hub_top_${activePickup.id}`,
  });
  const discoverHeaderHref = getDiscoverCarsUrl({
    locale: activeLocale,
    subId: `car_hub_dc_${activePickup.id}`,
  });
  const yolcuHeaderHref = getYolcu360Url({ locale: activeLocale });
  const bikesBookingHref = getBikesBookingUrl({
    locale: activeLocale,
    subId: 'car_hub_bikes',
  });

  const hasWidgetEmbed = Boolean(SITE_CONFIG.affiliates.localrentWidgetScript);

  return (
    <div className="space-y-12 md:space-y-14">
      {/* SECTION 1: REAL TRIP PARAMETERS & 3 VERIFIED GATEWAYS (LIGHT PALETTE) */}
      <section
        id="platforms"
        className="scroll-mt-24 rounded-3xl bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 border border-sky-200/80 shadow-sm p-6 md:p-8 space-y-7"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-cyan-700">
              <FaCar />
              {t.plannerEyebrow}
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              {t.plannerTitle}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">{t.plannerLead}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="px-3 py-1.5 rounded-xl bg-white border border-cyan-200 text-xs font-extrabold text-cyan-800">
              {seasonLabel}
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700">
              {isLiveFx ? t.fxLiveLabel : t.fxFallbackLabel}: €1 ≈ {eurToTry.toFixed(1)} ₺
            </span>
          </div>
        </div>

        {/* Pickup Location + Date + Days */}
        <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="car-pickup-select"
                className="text-xs font-extrabold text-slate-700 flex items-center gap-1.5"
              >
                <FaMapMarkerAlt className="text-cyan-600" />
                <span>{t.pickupLbl}</span>
              </label>
              <select
                id="car-pickup-select"
                value={pickupId}
                onChange={(e) => setPickupId(e.target.value as PickupLocationId)}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs sm:text-sm font-bold text-slate-900 focus:outline-none focus:border-cyan-500"
              >
                {PICKUP_LOCATIONS.map((loc) => (
                  <option key={loc.id} value={loc.id}>
                    {loc.name[activeLocale]}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="car-date-input"
                className="text-xs font-extrabold text-slate-700 flex items-center gap-1.5"
              >
                <FaCalendarAlt className="text-amber-500" />
                <span>{t.dateLbl}</span>
              </label>
              <input
                id="car-date-input"
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs sm:text-sm font-bold text-slate-900 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-extrabold text-slate-700">
                <span className="flex items-center gap-1.5">
                  <FaCog className="text-cyan-600" />
                  <span>{t.daysLbl}</span>
                </span>
                {daysCount >= 14 ? (
                  <span className="px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-extrabold">
                    {t.discountTwoWeeks}
                  </span>
                ) : daysCount >= 7 ? (
                  <span className="px-2 py-0.5 rounded-md bg-cyan-50 border border-cyan-200 text-cyan-800 text-[10px] font-extrabold">
                    {t.discountWeek}
                  </span>
                ) : null}
              </div>
              <select
                value={daysCount}
                onChange={(e) => setDaysCount(Number(e.target.value))}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs sm:text-sm font-bold text-slate-900 focus:outline-none focus:border-cyan-500"
              >
                {[2, 3, 5, 7, 10, 14, 21, 30].map((d) => (
                  <option key={d} value={d}>
                    {d} {t.daysSuffix}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="text-xs text-slate-600 bg-sky-50/70 border border-sky-100 rounded-xl px-3.5 py-2.5 flex items-start gap-2">
            <FaInfoCircle className="text-cyan-600 mt-0.5 shrink-0" size={14} />
            <span>
              <strong className="text-slate-900">{activePickup.name[activeLocale]}:</strong>{' '}
              {activePickup.note[activeLocale]}
            </span>
          </p>
        </div>

        {/* Optional Localrent Embed Widget Container when configured via ENV */}
        {hasWidgetEmbed && (
          <div className="rounded-2xl bg-white border border-cyan-200 p-4 overflow-x-auto">
            <div ref={widgetContainerRef} className="min-w-[300px]" />
          </div>
        )}

        {/* 3 Real Platform Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {CAR_RENTAL_PLATFORMS.map((plat) => {
            const isLocalrent = plat.id === 'localrent';
            const isDiscover = plat.id === 'discovercars';
            const href = isLocalrent
              ? localrentHeaderHref
              : isDiscover
                ? discoverHeaderHref
                : yolcuHeaderHref;
            const rel = isLocalrent || isDiscover ? AFFILIATE_LINK_REL : 'noopener noreferrer';
            const btnLabel = isLocalrent
              ? t.openLocalrentBtn
              : isDiscover
                ? t.openDiscoverBtn
                : t.openYolcuBtn;

            return (
              <div
                key={plat.id}
                className={`rounded-2xl bg-white p-6 flex flex-col justify-between gap-5 shadow-sm border ${
                  isLocalrent
                    ? 'border-2 border-cyan-300 ring-1 ring-cyan-100'
                    : 'border-slate-200'
                }`}
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                        isLocalrent
                          ? 'bg-cyan-50 text-cyan-800 border-cyan-200'
                          : isDiscover
                            ? 'bg-sky-50 text-sky-800 border-sky-200'
                            : 'bg-amber-50 text-amber-800 border-amber-200'
                      }`}
                    >
                      {plat.badge[activeLocale]}
                    </span>
                    <code className="text-[11px] font-bold text-slate-400">{plat.domain}</code>
                  </div>

                  <h3 className="text-xl font-extrabold text-slate-900">{plat.name}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {plat.description[activeLocale]}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-slate-100 text-xs">
                    <p className="text-slate-700 leading-relaxed">
                      <strong className="text-slate-900">{t.depositLbl} </strong>
                      {plat.depositPolicy[activeLocale]}
                    </p>
                    <p className="text-slate-700 leading-relaxed">
                      <strong className="text-slate-900">{t.cardsLbl} </strong>
                      {plat.cardPolicy[activeLocale]}
                    </p>
                    <p className="text-slate-600 bg-slate-50 border border-slate-200/80 rounded-xl p-2.5 leading-relaxed">
                      <strong className="text-slate-900">{t.bestForLbl} </strong>
                      {plat.bestFor[activeLocale]}
                    </p>
                  </div>
                </div>

                <a
                  href={href}
                  target="_blank"
                  rel={rel}
                  className={`inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl text-xs font-extrabold transition-colors shadow-xs ${
                    isLocalrent
                      ? 'bg-cyan-600 hover:bg-cyan-700 text-white'
                      : isDiscover
                        ? 'bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200'
                        : 'bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-200'
                  }`}
                >
                  <span>{btnLabel}</span>
                  <FaExternalLinkAlt size={10} />
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 2: FLEET SHOWCASE WITH REAL PHOTOS (LIGHT PALETTE) */}
      <section id="fleet-showcase" className="scroll-mt-24 space-y-6">
        <div className="space-y-2 max-w-3xl">
          <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-700 block">
            {t.fleetEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.fleetTitle}
          </h2>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed">{t.fleetLead}</p>
        </div>

        {/* Filters */}
        <div className="rounded-2xl bg-white border border-slate-200 p-4 md:p-5 space-y-3 shadow-xs">
          <div className="flex flex-wrap gap-2">
            {t.tiers.map((tier) => {
              const active = selectedTier === tier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setSelectedTier(tier.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-colors ${
                    active
                      ? 'bg-cyan-600 text-white border-cyan-600 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-sky-50'
                  }`}
                >
                  {tier.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'all', label: t.transAll },
                  { id: 'Auto', label: t.transAuto },
                  { id: 'Manual', label: t.transManual },
                ] as const
              ).map((gear) => {
                const active = transmissionFilter === gear.id;
                return (
                  <button
                    key={gear.id}
                    type="button"
                    onClick={() => setTransmissionFilter(gear.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                      active
                        ? 'bg-sky-100 text-cyan-900 border-cyan-300'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {gear.label}
                  </button>
                );
              })}

              {(
                [
                  { id: 'all', label: t.depAll },
                  { id: 'none', label: t.depNone },
                  { id: 'no_credit_card', label: t.depNoCredit },
                ] as const
              ).map((dep) => {
                const active = depositFilter === dep.id;
                return (
                  <button
                    key={dep.id}
                    type="button"
                    onClick={() => setDepositFilter(dep.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                      active
                        ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {dep.label}
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-bold text-slate-500">
              {t.foundCarsLbl}{' '}
              <strong className="text-cyan-700 font-extrabold">{filteredCars.length}</strong>
            </span>
          </div>
        </div>

        {/* Fleet Grid */}
        {filteredCars.length === 0 ? (
          <div className="rounded-3xl bg-white border border-slate-200 p-10 text-center text-sm font-bold text-slate-600">
            {t.emptyFleet}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredCars.map((car) => {
              const rawDailyEur =
                (car.basePriceEur + activePickup.surchargeEur) *
                seasonInfo.mult *
                durationMultiplier;
              const pricePerDayEur = Math.round(rawDailyEur * 2) / 2;
              const pricePerDayTry = Math.round(pricePerDayEur * eurToTry);
              const totalEur = Math.round(pricePerDayEur * daysCount);

              const fuelLabel =
                car.fuel === 'Diesel'
                  ? t.dieselLbl
                  : car.fuel === 'Hybrid'
                    ? t.hybridLbl
                    : t.petrolLbl;

              return (
                <article
                  key={car.id}
                  className="group rounded-3xl bg-white border border-slate-200 hover:border-cyan-300 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Real Car Photo */}
                    <div className="relative aspect-[16/10] bg-sky-50 overflow-hidden">
                      <Image
                        src={car.image}
                        alt={car.modelName}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      />
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                        <span className="px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-cyan-800 text-[10px] font-extrabold uppercase tracking-wider border border-cyan-200 shadow-xs">
                          {car.tier}
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm text-slate-800 text-[10px] font-extrabold border border-slate-200 shadow-xs">
                          {car.year}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 md:p-6 space-y-4">
                      {/* Model & Price Row */}
                      <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
                        <div className="space-y-1">
                          <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
                            {car.modelName}
                          </h3>
                          <span
                            className={`inline-flex items-center gap-1 text-[11px] font-extrabold px-2 py-0.5 rounded-md border ${
                              car.depositType === 'none'
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                : car.depositType === 'cash_100'
                                  ? 'bg-sky-50 text-sky-900 border-sky-200'
                                  : 'bg-amber-50 text-amber-900 border-amber-200'
                            }`}
                          >
                            <FaCheckCircle size={10} />
                            <span>{car.depositLabel[activeLocale]}</span>
                          </span>
                        </div>

                        <div className="text-right shrink-0">
                          <div className="text-2xl font-black text-cyan-700 leading-none">
                            ~€{pricePerDayEur}
                          </div>
                          <span className="text-[10px] font-bold text-slate-500 block mt-1">
                            {t.perDayLbl} (~{pricePerDayTry.toLocaleString('en-US')} ₺)
                          </span>
                          <span className="text-xs font-extrabold text-amber-700 block mt-1">
                            {t.totalForLbl(daysCount)}: €{totalEur}
                          </span>
                        </div>
                      </div>

                      {/* 4 Quick Specs */}
                      <div className="grid grid-cols-4 gap-2 text-center text-[11px]">
                        <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2">
                          <FaCog className="mx-auto text-cyan-600 mb-1" size={12} />
                          <span className="font-extrabold text-slate-900 block">
                            {car.transmission === 'Auto' ? t.autoLbl : t.manualLbl}
                          </span>
                        </div>
                        <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2">
                          <FaGasPump className="mx-auto text-amber-500 mb-1" size={12} />
                          <span className="font-extrabold text-slate-900 block">{fuelLabel}</span>
                        </div>
                        <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2">
                          <FaUsers className="mx-auto text-emerald-600 mb-1" size={12} />
                          <span className="font-extrabold text-slate-900 block">
                            {car.seats} {t.seatsUnit}
                          </span>
                        </div>
                        <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2">
                          <FaSuitcase className="mx-auto text-indigo-500 mb-1" size={12} />
                          <span className="font-extrabold text-slate-900 block">
                            {car.bags} {t.bagsUnit}
                          </span>
                        </div>
                      </div>

                      {/* Specs Pills */}
                      <div className="flex flex-wrap gap-1.5">
                        {car.specs[activeLocale].map((sp, i) => (
                          <span
                            key={i}
                            className="text-[11px] font-semibold text-slate-700 bg-slate-50 border border-slate-200 px-2.5 py-0.5 rounded-full"
                          >
                            {sp}
                          </span>
                        ))}
                      </div>

                      <p className="text-xs text-slate-600 bg-sky-50/70 border border-sky-100 rounded-xl p-3 leading-relaxed">
                        {car.recommendedFor[activeLocale]}
                      </p>
                    </div>
                  </div>

                  {/* Direct Partner Actions */}
                  <div className="px-5 md:px-6 pb-5 md:pb-6 grid grid-cols-5 gap-2">
                    <a
                      href={getLocalrentUrl({
                        location: activePickup.localrentLocation,
                        locale: activeLocale,
                        subId: `car_card_${car.id}`,
                      })}
                      target="_blank"
                      rel={AFFILIATE_LINK_REL}
                      className="col-span-3 inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-extrabold transition-colors"
                    >
                      <span>{t.cardLocalrentBtn}</span>
                      <FaExternalLinkAlt size={10} />
                    </a>
                    <a
                      href={getDiscoverCarsUrl({
                        locale: activeLocale,
                        subId: `car_card_dc_${car.id}`,
                      })}
                      target="_blank"
                      rel={AFFILIATE_LINK_REL}
                      className="col-span-2 inline-flex items-center justify-center gap-1.5 py-3 px-2.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 text-xs font-extrabold transition-colors"
                    >
                      <span>{t.cardDiscoverBtn}</span>
                      <FaExternalLinkAlt size={10} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <p className="text-xs text-slate-600 bg-white border border-slate-200 rounded-2xl p-4 leading-relaxed flex items-start gap-2.5">
          <FaInfoCircle className="text-cyan-600 shrink-0 mt-0.5" size={15} />
          <span>{t.benchmarkNote}</span>
        </p>
      </section>

      {/* SECTION 3: SCOOTERS & BIKES (BIKESBOOKING, LIGHT PALETTE WITH PHOTO) */}
      <section
        id="scooters"
        className="scroll-mt-24 rounded-3xl bg-gradient-to-br from-amber-50/70 via-white to-sky-50/70 border border-amber-200/80 shadow-sm overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 relative min-h-[240px] bg-sky-50">
            <Image
              src="/images/cars/scooter-coastal.jpg"
              alt={t.scooterAlt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>

          <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-700">
                <FaMotorcycle size={14} />
                <span>{t.scooterEyebrow}</span>
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                {t.scooterTitle}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">{t.scooterLead}</p>
              <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-950 leading-relaxed flex items-start gap-2.5">
                <FaShieldAlt className="text-amber-600 shrink-0 mt-0.5" size={14} />
                <span>{t.scooterLicenseNote}</span>
              </div>
            </div>

            <div>
              <a
                href={bikesBookingHref}
                target="_blank"
                rel={AFFILIATE_LINK_REL}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-extrabold transition-colors shadow-sm"
              >
                <FaMotorcycle size={15} />
                <span>{t.scooterBtn}</span>
                <FaExternalLinkAlt size={11} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: 4 DRIVING RULES (HGS, DEPOSITS, LICENSES, ROADS) */}
      <section id="driving-rules" className="scroll-mt-24 space-y-5">
        <div className="space-y-1.5 max-w-3xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-700">
            <FaCreditCard />
            <span>{t.rulesEyebrow}</span>
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.rulesTitle}
          </h2>
          <p className="text-sm text-slate-600">{t.rulesLead}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DRIVING_RULES_2026.map((rule) => (
            <div
              key={rule.id}
              className="rounded-2xl bg-white border border-slate-200 p-5 md:p-6 shadow-xs space-y-2.5"
            >
              <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                {rule.badge[activeLocale]}
              </span>
              <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                {rule.title[activeLocale]}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {rule.description[activeLocale]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: INTERNAL LOGISTICS LINKS (LIGHT PALETTE) */}
      <section
        id="related-links"
        className="scroll-mt-24 rounded-3xl bg-gradient-to-br from-slate-50 via-white to-sky-50/70 border border-slate-200 p-6 md:p-8 space-y-6"
      >
        <div className="space-y-1.5 max-w-3xl">
          <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-700 block">
            {t.bridgesEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.bridgesTitle}
          </h2>
          <p className="text-sm text-slate-600">{t.bridgesLead}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.bridgeCards.map((card, idx) => (
            <Link
              key={card.href}
              href={`/${activeLocale}${card.href}`}
              className="rounded-2xl bg-white hover:bg-sky-50/70 border border-slate-200 hover:border-cyan-300 p-5 transition-all flex flex-col justify-between gap-4 shadow-xs"
            >
              <div className="space-y-2">
                {idx === 0 ? (
                  <FaShuttleVan className="text-cyan-600" size={20} />
                ) : idx === 1 ? (
                  <FaPlaneArrival className="text-sky-600" size={20} />
                ) : idx === 2 ? (
                  <FaBus className="text-emerald-600" size={20} />
                ) : (
                  <FaPlaneDeparture className="text-amber-600" size={20} />
                )}
                <h3 className="text-sm font-extrabold text-slate-900">{card.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{card.desc}</p>
              </div>
              <span className="text-xs font-extrabold text-cyan-700">{card.cta} →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 6: FAQ ACCORDION (LIGHT PALETTE) */}
      <section id="car-rental-faq" className="scroll-mt-24 space-y-5">
        <div className="space-y-1.5 max-w-3xl">
          <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-700 block">
            {t.faqEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.faqTitle}
          </h2>
        </div>

        <div className="space-y-3">
          {CAR_RENTAL_FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                >
                  <span className="text-sm md:text-base font-extrabold text-slate-900">
                    {faq.question[activeLocale]}
                  </span>
                  <FaChevronDown
                    size={13}
                    className={`text-cyan-600 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 pt-3 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                    {faq.answer[activeLocale]}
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
