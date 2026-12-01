'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  FaBus,
  FaCar,
  FaCarSide,
  FaCheckCircle,
  FaChevronDown,
  FaClock,
  FaCompass,
  FaExternalLinkAlt,
  FaInfoCircle,
  FaPlaneArrival,
  FaRoad,
  FaShieldAlt,
  FaShuttleVan,
  FaTaxi,
  FaUsers,
} from 'react-icons/fa';
import {
  AFFILIATE_LINK_REL,
  getGetTransferUrl,
  getKiwitaxiUrl,
} from '@/lib/affiliates';
import LeadRequestForm from '@/app/components/LeadRequestForm';
import {
  TRANSFER_DESTINATIONS,
  TRANSFER_FAQS,
  TRANSFER_LEGAL_RULES,
  VEHICLE_CLASSES,
  resolveTransfersLocale,
  type LocaleCode,
  type VehicleClassId,
} from '@/lib/transfers-hub';

interface TransfersClientProps {
  locale: string;
}

const UI_COPY: Record<
  LocaleCode,
  {
    plannerEyebrow: string;
    plannerTitle: string;
    plannerLead: string;
    stepDest: string;
    stepClass: string;
    stepDirection: string;
    oneWay: string;
    roundTrip: string;
    distanceLabel: string;
    timeLabel: string;
    kmUnit: string;
    minUnit: string;
    shuttleReality: string;
    routeTipLabel: string;
    cardKiwiBadge: string;
    cardKiwiTitle: string;
    cardKiwiPoints: string[];
    cardKiwiBtn: string;
    cardGtBadge: string;
    cardGtTitle: string;
    cardGtPoints: string[];
    cardGtBtn: string;
    cardTaxiBadge: string;
    cardTaxiTitle: string;
    cardTaxiPoints: string[];
    cardTaxiNote: string;
    estimatedRange: string;
    fixedRankEstimate: string;
    perTripNote: string;
    roundTripNote: string;
    carAltTitle: string;
    carAltDesc: string;
    carAltBtn: string;
    ratesEyebrow: string;
    ratesTitle: string;
    ratesLead: string;
    colResort: string;
    colDistance: string;
    colSedan: string;
    colVito: string;
    colSprinter: string;
    colTaxi: string;
    clickRowHint: string;
    rulesEyebrow: string;
    rulesTitle: string;
    rulesLead: string;
    splitEyebrow: string;
    splitTitle: string;
    splitLead: string;
    splitAirportTitle: string;
    splitAirportDesc: string;
    splitAirportBtn: string;
    splitFlightsTitle: string;
    splitFlightsDesc: string;
    splitFlightsBtn: string;
    splitCarsTitle: string;
    splitCarsDesc: string;
    splitCarsBtn: string;
    splitTransportTitle: string;
    splitTransportDesc: string;
    splitTransportBtn: string;
    faqEyebrow: string;
    faqTitle: string;
  }
> = {
  ru: {
    plannerEyebrow: 'Интерактивный подбор трансфера из DLM',
    plannerTitle: 'Рассчитайте маршрут и выберите способ поездки',
    plannerLead:
      'Выберите курорт, размер компании и направление — сравните ориентиры предзаказа с фиксированной ценой (Kiwitaxi, GetTransfer) против официального счётчика жёлтого такси в аэропорту Даламан.',
    stepDest: '1. Куда едем из аэропорта Даламан (DLM)',
    stepClass: '2. Класс автомобиля и багаж',
    stepDirection: '3. Поездка в одну сторону или туда-обратно',
    oneWay: 'В одну сторону',
    roundTrip: 'Туда и обратно (×2)',
    distanceLabel: 'Расстояние от DLM',
    timeLabel: 'Время в пути',
    kmUnit: 'км',
    minUnit: 'мин',
    shuttleReality: 'Общественный транспорт:',
    routeTipLabel: 'Совет по маршруту:',
    cardKiwiBadge: 'Фикс-цена сразу',
    cardKiwiTitle: 'Kiwitaxi',
    cardKiwiPoints: [
      'Фиксированная цена без торга и доплат на месте',
      'Встреча с именной табличкой у выхода из прилёта',
      'Бесплатное ожидание при задержке рейса (до 60 мин)',
      'Поддержка на русском и удобная оплата онлайн',
    ],
    cardKiwiBtn: 'Проверить цену в Kiwitaxi',
    cardGtBadge: 'Тендер водителей',
    cardGtTitle: 'GetTransfer',
    cardGtPoints: [
      'Свободные водители и парки предлагают свои ставки',
      'Часто дешевле на длинных маршрутах (Каш, Датча, Мармарис)',
      'Удобно при бронировании за 3–7 дней и для кайтов/колясок',
      'Выбор конкретного авто по фото и отзывам перед оплатой',
    ],
    cardGtBtn: 'Собрать предложения GetTransfer',
    cardTaxiBadge: 'На выходе из терминала',
    cardTaxiTitle: 'Такси аэропорта DLM',
    cardTaxiPoints: [
      'Официальная стоянка жёлтых авто кооператива DLM 24/7',
      'Единый суточный тариф Муглы без ночной наценки',
      'Удобно на короткие расстояния (Сарыгерме, Гёчек) для 1–2 чел.',
      'Обычно без детских кресел и крупного минивэна без очереди',
    ],
    cardTaxiNote: 'Оплата водителю по факту (наличные € / ₺ или карта в части машин)',
    estimatedRange: 'Ориентир цены 2026',
    fixedRankEstimate: 'Оценка кооператива DLM',
    perTripNote: 'За машину в одну сторону',
    roundTripNote: 'За трансфер туда и обратно (2 поездки)',
    carAltTitle: 'Едете на 7+ дней в Каш, Дальян или на виллу в горах?',
    carAltDesc:
      'Иногда трансфер туда-обратно сопоставим с неделей аренды машины с выдачей прямо в терминале DLM (без залога на карте через Localrent).',
    carAltBtn: 'Сравнить с арендой авто',
    ratesEyebrow: 'Прозрачная сетка маршрутов 2026',
    ratesTitle: 'Сравнение ориентиров по 8 основным направлениям из DLM',
    ratesLead:
      'Нажмите на любую строку таблицы, чтобы мгновенно подставить курорт в планировщик выше.',
    colResort: 'Курорт / зона',
    colDistance: 'Путь из DLM',
    colSedan: 'Седан (1–3)',
    colVito: 'Mercedes Vito (4–6)',
    colSprinter: 'Sprinter (7–13)',
    colTaxi: 'Офиц. такси DLM',
    clickRowHint: 'Выбрано в планировщике',
    rulesEyebrow: 'TÜRSAB D2 и безопасность',
    rulesTitle: '4 правила легального и спокойного трансфера в Турции',
    rulesLead:
      'Почему стоит проверять ваучер U-ETDS и не переводить предоплату на анонимные номера.',
    splitEyebrow: 'Честное разведение разделов',
    splitTitle: 'Что искать на этой странице, а что — в смежных гайдах',
    splitLead:
      'Мы убрали дублирование схем терминала и автобусных остановок: каждый инструмент живёт на своём месте.',
    splitAirportTitle: 'Гид по аэропорту DLM (терминалы и автобусы)',
    splitAirportDesc:
      'Схема залов прилёта, точные остановки шаттлов Havaş / MUTTAŞ, парковка, лаунжи и Duty Free.',
    splitAirportBtn: 'Открыть гид аэропорта DLM',
    splitFlightsTitle: 'Авиабилеты и чартеры в Даламан',
    splitFlightsDesc:
      'Когда летают прямые летние рейсы, как лететь зимой через Стамбул и поиск на Aviasales.',
    splitFlightsBtn: 'Подобрать перелёт в DLM',
    splitCarsTitle: 'Аренда авто без залога и скутеры',
    splitCarsDesc:
      'Калькулятор аренды авто в аэропорту DLM (Localrent), скутеры BikesBooking и правила дорог.',
    splitCarsBtn: 'Перейти к прокату авто',
    splitTransportTitle: 'Автобусы, долмуши и проезд по региону',
    splitTransportDesc:
      'Как передвигаться между Фетхие, Мармарисом, Датчей и Кашем после приезда на курорт.',
    splitTransportBtn: 'Смотреть транспорт региона',
    faqEyebrow: 'Частые вопросы',
    faqTitle: 'Вопросы и ответы о трансферах из аэропорта Даламан',
  },
  en: {
    plannerEyebrow: 'Interactive DLM Transfer Planner',
    plannerTitle: 'Calculate Your Route & Compare Options',
    plannerLead:
      'Pick your resort, group size and trip type to compare fixed-rate online pre-booking (Kiwitaxi, GetTransfer) against official yellow rank taxis at Dalaman Airport.',
    stepDest: '1. Resort destination from Dalaman Airport (DLM)',
    stepClass: '2. Vehicle class & luggage capacity',
    stepDirection: '3. One-way or round-trip estimate',
    oneWay: 'One-way',
    roundTrip: 'Round-trip (×2)',
    distanceLabel: 'Distance from DLM',
    timeLabel: 'Drive time',
    kmUnit: 'km',
    minUnit: 'min',
    shuttleReality: 'Public bus note:',
    routeTipLabel: 'Local routing tip:',
    cardKiwiBadge: 'Instant Fixed Price',
    cardKiwiTitle: 'Kiwitaxi',
    cardKiwiPoints: [
      'Locked upfront rate with no curbside bargaining',
      'Meet & greet with name sign outside arrivals exit',
      '60 min free arrival waiting synced to flight status',
      '24/7 support and guaranteed TÜRSAB commercial license',
    ],
    cardKiwiBtn: 'Check Kiwitaxi fixed rate',
    cardGtBadge: 'Driver Marketplace',
    cardGtTitle: 'GetTransfer',
    cardGtPoints: [
      'Verified regional fleets bid directly on your trip',
      'Often cheaper on longer runs (Kaş, Datça, Marmaris)',
      'Best 3–7 days ahead or when carrying kite/golf bags',
      'Preview exact vehicle photos & driver ratings before paying',
    ],
    cardGtBtn: 'Get quotes on GetTransfer',
    cardTaxiBadge: 'Curbside at Terminal',
    cardTaxiTitle: 'Official DLM Airport Taxi',
    cardTaxiPoints: [
      'Official yellow DLM Cooperative taxi rank open 24/7',
      'Single Muğla 24-hour tariff with zero night surcharge',
      'Practical for quick hops (Sarıgerme, Göcek) for 1–2 pax',
      'Child seats and VIP vans are rarely stocked on demand',
    ],
    cardTaxiNote: 'Pay driver upon arrival (cash € / ₺ or card where supported)',
    estimatedRange: '2026 Price Benchmark',
    fixedRankEstimate: 'DLM Cooperative Tariff',
    perTripNote: 'Per vehicle, one-way',
    roundTripNote: 'Round-trip estimate (2 transfers)',
    carAltTitle: 'Staying 7+ nights in Kaş, Dalyan or a hillside villa?',
    carAltDesc:
      'Round-trip long-distance transfers often match the price of a full week of economy car rental picked up right at DLM Terminal.',
    carAltBtn: 'Compare with Car Rental',
    ratesEyebrow: '2026 Route Benchmarks',
    ratesTitle: 'Estimated Prices & Transit Times from DLM to 8 Coastal Hubs',
    ratesLead: 'Click any row to load that destination into the planner above.',
    colResort: 'Destination',
    colDistance: 'From DLM',
    colSedan: 'Sedan (1–3)',
    colVito: 'Mercedes Vito (4–6)',
    colSprinter: 'Sprinter (7–13)',
    colTaxi: 'Official DLM Taxi',
    clickRowHint: 'Selected in planner',
    rulesEyebrow: 'TÜRSAB D2 Compliance',
    rulesTitle: '4 Rules for Safe & Legal Transfers in Turkey',
    rulesLead: 'Why U-ETDS manifests and protected online vouchers matter on the D400 highway.',
    splitEyebrow: 'Clear Structure Across Guides',
    splitTitle: 'What Lives Here vs. Companion Guides',
    splitLead: 'Zero overlap: terminal maps and shuttle timetables stay cleanly separated.',
    splitAirportTitle: 'DLM Airport Terminal & Shuttle Buses',
    splitAirportDesc: 'Terminal layout, Havaş/MUTTAŞ bus stops, parking, lounges and Duty Free.',
    splitAirportBtn: 'Open DLM Airport Guide',
    splitFlightsTitle: 'Flights & Charters to Dalaman',
    splitFlightsDesc: 'May–October direct charters vs. Istanbul connections and Aviasales search.',
    splitFlightsBtn: 'Find Flights to DLM',
    splitCarsTitle: 'No-Deposit Car & Scooter Rental',
    splitCarsDesc: 'Terminal car pickup via Localrent, BikesBooking scooters and road rules.',
    splitCarsBtn: 'Go to Car Rental',
    splitTransportTitle: 'Regional Buses & Dolmuş Network',
    splitTransportDesc: 'Getting around between Fethiye, Marmaris, Datça and Kaş once settled.',
    splitTransportBtn: 'Explore Regional Transit',
    faqEyebrow: 'FAQ',
    faqTitle: 'Frequently Asked Questions about Dalaman Transfers',
  },
  de: {
    plannerEyebrow: 'Interaktiver Transfer-Planer ab DLM',
    plannerTitle: 'Route berechnen & Transfer-Optionen vergleichen',
    plannerLead:
      'Wählen Sie Ihren Urlaubsort, Gruppengröße und Richtung — vergleichen Sie Vorab-Festpreise (Kiwitaxi, GetTransfer) mit den offiziellen Taxitarifen am Flughafen Dalaman.',
    stepDest: '1. Zielort ab Flughafen Dalaman (DLM)',
    stepClass: '2. Fahrzeugklasse & Gepäckraum',
    stepDirection: '3. Einfache Fahrt oder Hin- & Rücktransfer',
    oneWay: 'Einfache Fahrt',
    roundTrip: 'Hin & Zurück (×2)',
    distanceLabel: 'Entfernung ab DLM',
    timeLabel: 'Fahrzeit',
    kmUnit: 'km',
    minUnit: 'Min.',
    shuttleReality: 'Bus-Hinweis:',
    routeTipLabel: 'Praxis-Tipp:',
    cardKiwiBadge: 'Sofort-Festpreis',
    cardKiwiTitle: 'Kiwitaxi',
    cardKiwiPoints: [
      'Garantierter Festpreis ohne Nachverhandeln vor Ort',
      'Abholung mit Namensschild direkt vor dem Ausgang',
      '60 Min. kostenlose Wartezeit bei Flugverspätung',
      'Geprüfte TÜRSAB-Partner und verlässlicher Support',
    ],
    cardKiwiBtn: 'Preis auf Kiwitaxi prüfen',
    cardGtBadge: 'Direktangebote von Fahrern',
    cardGtTitle: 'GetTransfer',
    cardGtPoints: [
      'Lokale lizenzierte Fahrer senden konkurrierende Gebote',
      'Oft günstiger auf langen Strecken (Kaş, Datça, Marmaris)',
      'Optimal 3–7 Tage vorab und für Kite-/Sportgepäck',
      'Fahrzeugfotos & Bewertungen vor Buchung einsehbar',
    ],
    cardGtBtn: 'Angebote auf GetTransfer einholen',
    cardTaxiBadge: 'Direkt am Terminal',
    cardTaxiTitle: 'Offizielles DLM Flughafentaxi',
    cardTaxiPoints: [
      'Offizieller gelber Taxistand am Ausgang rund um die Uhr',
      'Einheitlicher Muğla-Tarif ohne Nachtzuschlag',
      'Praktisch für kurze Wege (Sarıgerme, Göcek) bis 2 Pers.',
      'Kindersitze und Minivans stehen selten spontan bereit',
    ],
    cardTaxiNote: 'Bezahlung direkt beim Fahrer (Bar € / ₺ oder teils Karte)',
    estimatedRange: 'Richtpreis 2026',
    fixedRankEstimate: 'Tarif Taxi-Kooperative DLM',
    perTripNote: 'Pro Fahrzeug, einfache Fahrt',
    roundTripNote: 'Hin- & Rücktransfer zusammen',
    carAltTitle: '7+ Tage in Kaş, Dalyan oder in einer Bergvilla?',
    carAltDesc:
      'Hin- und Rücktransfer auf langen Strecken kostet oft ähnlich viel wie eine Woche Mietwagen direkt am Terminal DLM.',
    carAltBtn: 'Mit Mietwagen vergleichen',
    ratesEyebrow: 'Preistabelle 2026',
    ratesTitle: 'Richtpreise & Fahrzeiten ab Flughafen Dalaman',
    ratesLead: 'Klicken Sie auf eine Zeile, um den Ort oben in den Planer zu laden.',
    colResort: 'Zielort',
    colDistance: 'Ab DLM',
    colSedan: 'Limousine (1–3)',
    colVito: 'Mercedes Vito (4–6)',
    colSprinter: 'Sprinter (7–13)',
    colTaxi: 'Offizielles Taxi',
    clickRowHint: 'Im Planer aktiv',
    rulesEyebrow: 'TÜRSAB D2 Sicherheit',
    rulesTitle: '4 Regeln für sichere & legale Transfers in der Türkei',
    rulesLead: 'Warum U-ETDS-Registrierung und offizielle Plattform-Voucher auf der D400 wichtig sind.',
    splitEyebrow: 'Klare Struktur',
    splitTitle: 'Was Sie hier finden – und wo die Detail-Guides liegen',
    splitLead: 'Keine Dopplung von Busplänen oder Terminal-Skizzen.',
    splitAirportTitle: 'Flughafen-Guide DLM (Terminal & Busse)',
    splitAirportDesc: 'Terminalplan, Havaş-/MUTTAŞ-Haltestellen, Parken und Lounges.',
    splitAirportBtn: 'Zum DLM Flughafen-Guide',
    splitFlightsTitle: 'Flüge & Charter nach Dalaman',
    splitFlightsDesc: 'Sommercharter vs. Istanbul-Verbindungen und Aviasales-Suche.',
    splitFlightsBtn: 'Flüge nach DLM finden',
    splitCarsTitle: 'Mietwagen ohne Kaution & Roller',
    splitCarsDesc: 'Terminal-Abholung via Localrent und BikesBooking-Roller.',
    splitCarsBtn: 'Zur Autovermietung',
    splitTransportTitle: 'Regionalbusse & Dolmuş-Netz',
    splitTransportDesc: 'Mobilität zwischen Fethiye, Marmaris, Datça und Kaş vor Ort.',
    splitTransportBtn: 'Zum Nahverkehr-Guide',
    faqEyebrow: 'FAQ',
    faqTitle: 'Häufige Fragen zu Transfers ab Flughafen Dalaman',
  },
  tr: {
    plannerEyebrow: 'İnteraktif DLM Transfer Planlayıcı',
    plannerTitle: 'Rotanızı Hesaplayın ve Seçenekleri Karşılaştırın',
    plannerLead:
      'Varış noktasını, yolcu grubunu ve yönü seçin; sabit fiyatlı online ön rezervasyonu (Kiwitaxi, GetTransfer) resmi Dalaman Havalimanı taksi tarifeleriyle karşılaştırın.',
    stepDest: '1. Dalaman Havalimanı (DLM) çıkışlı rota',
    stepClass: '2. Araç sınıfı ve bagaj kapasitesi',
    stepDirection: '3. Tek yön veya gidiş-dönüş',
    oneWay: 'Tek Yön',
    roundTrip: 'Gidiş-Dönüş (×2)',
    distanceLabel: 'DLM Mesafesi',
    timeLabel: 'Süre',
    kmUnit: 'km',
    minUnit: 'dk',
    shuttleReality: 'Toplu taşıma notu:',
    routeTipLabel: 'Rota tavsiyesi:',
    cardKiwiBadge: 'Anında Sabit Fiyat',
    cardKiwiTitle: 'Kiwitaxi',
    cardKiwiPoints: [
      'Sürpriz ek ücret olmadan sabit fiyat garantisi',
      'Çıkış kapısında isim tabelasıyla karşılama',
      'Uçuş gecikmelerinde 60 dk ücretsiz bekleme',
      'TÜRSAB belgeli yasal taşıma ve online ödeme',
    ],
    cardKiwiBtn: 'Kiwitaxi fiyatını gör',
    cardGtBadge: 'Sürücü Teklifleri',
    cardGtTitle: 'GetTransfer',
    cardGtPoints: [
      'Lisanslı yerel firmalar doğrudan fiyat teklifi sunar',
      'Uzun rotalarda (Kaş, Datça, Marmaris) sıkça daha ekonomik',
      '3–7 gün önceden rezervasyon ve kite/sörf çantası için ideal',
      'Ödeme öncesi araç fotoğrafı ve puanları görebilirsiniz',
    ],
    cardGtBtn: 'GetTransfer tekliflerini al',
    cardTaxiBadge: 'Terminal Çıkışı',
    cardTaxiTitle: 'Resmi DLM Havalimanı Taksisi',
    cardTaxiPoints: [
      '7/24 açık resmi sarı havalimanı taksi durağı',
      'Muğla genelinde gece tarifesi farkı olmayan tek tarife',
      'Kısa mesafelerde (Sarıgerme, Göcek) 1–2 kişi için pratik',
      'Çocuk koltuğu veya VIP minibüs anlık bulunmayabilir',
    ],
    cardTaxiNote: 'Varışta sürücüye ödeme (nakit € / ₺ veya bazı araçlarda kart)',
    estimatedRange: '2026 Fiyat Rehberi',
    fixedRankEstimate: 'DLM Kooperatif Tarifesi',
    perTripNote: 'Araç başına tek yön',
    roundTripNote: 'Gidiş-dönüş toplam tahmini',
    carAltTitle: 'Kaş, Dalyan veya yayla villasında 7+ gün mü kalıyorsunuz?',
    carAltDesc:
      'Uzun mesafe gidiş-dönüş transfer bütçesi, terminal teslim ekonomik araç kirasına yaklaşabilir.',
    carAltBtn: 'Araç Kiralama ile Karşılaştır',
    ratesEyebrow: '2026 Fiyat Tablosu',
    ratesTitle: 'DLM Çıkışlı 8 Ana Bölge İçin Mesafe ve Ücret Rehberi',
    ratesLead: 'Planlayıcıya yüklemek için tablodaki herhangi bir satıra tıklayın.',
    colResort: 'Bölge',
    colDistance: 'DLM’den',
    colSedan: 'Sedan (1–3)',
    colVito: 'Mercedes Vito (4–6)',
    colSprinter: 'Sprinter (7–13)',
    colTaxi: 'Resmi DLM Taksi',
    clickRowHint: 'Planlayıcıda seçili',
    rulesEyebrow: 'TÜRSAB D2 Güvencesi',
    rulesTitle: 'Türkiye’de Yasal ve Güvenli Transferin 4 Kuralı',
    rulesLead: 'D400 kontrollerinde sorun yaşamamak için U-ETDS kaydı ve resmi platform önemi.',
    splitEyebrow: 'Net İçerik Ayrımı',
    splitTitle: 'Bu Sayfada Ne Var, İlgili Rehberlerde Ne Var?',
    splitLead: 'Terminal krokileri ve otobüs saatleri ayrı rehberlerde tutulur.',
    splitAirportTitle: 'DLM Havalimanı Rehberi (Terminal ve Havaş)',
    splitAirportDesc: 'Terminal planı, Havaş/MUTTAŞ durakları, otopark ve dinlenme salonları.',
    splitAirportBtn: 'DLM Rehberini Aç',
    splitFlightsTitle: 'Dalaman Uçuşları ve Çarter Seferler',
    splitFlightsDesc: 'Yazlık dış hat uçuşları, İstanbul aktarmaları ve Aviasales araması.',
    splitFlightsBtn: 'Uçak Bileti Ara',
    splitCarsTitle: 'Depozitosuz Araç ve Scooter Kiralama',
    splitCarsDesc: 'Localrent ile terminal teslim araç ve BikesBooking scooter kiralama.',
    splitCarsBtn: 'Araç Kiralamaya Git',
    splitTransportTitle: 'Bölge İçi Otobüs ve Dolmuş Ağı',
    splitTransportDesc: 'Fethiye, Marmaris, Datça ve Kaş arası yerel ulaşım hatları.',
    splitTransportBtn: 'Bölge Ulaşımını Gör',
    faqEyebrow: 'SSS',
    faqTitle: 'Dalaman Transferleri Hakkında Sık Sorulan Sorular',
  },
};

export default function TransfersClient({ locale }: TransfersClientProps) {
  const activeLocale = resolveTransfersLocale(locale);
  const t = UI_COPY[activeLocale];

  const [selectedDestId, setSelectedDestId] = useState<string>('fethiye');
  const [vehicleClass, setVehicleClass] = useState<VehicleClassId>('vito');
  const [isRoundTrip, setIsRoundTrip] = useState<boolean>(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(TRANSFER_FAQS[0]?.id ?? null);

  const selectedDest = useMemo(
    () => TRANSFER_DESTINATIONS.find((d) => d.id === selectedDestId) ?? TRANSFER_DESTINATIONS[0],
    [selectedDestId],
  );

  const selectedVehicleSpec = useMemo(
    () => VEHICLE_CLASSES.find((v) => v.id === vehicleClass) ?? VEHICLE_CLASSES[1],
    [vehicleClass],
  );

  const multiplier = isRoundTrip ? 2 : 1;

  const activeRange = useMemo(() => {
    const base =
      vehicleClass === 'sedan'
        ? selectedDest.sedanEurRange
        : vehicleClass === 'vito'
          ? selectedDest.vitoEurRange
          : selectedDest.sprinterEurRange;
    return {
      min: base.min * multiplier,
      max: base.max * multiplier,
    };
  }, [selectedDest, vehicleClass, multiplier]);

  const taxiEstimate = {
    eur: selectedDest.taxiMeterEur * multiplier,
    tryAmount: selectedDest.taxiMeterTry * multiplier,
  };

  const kiwitaxiHref = getKiwitaxiUrl({
    subId: `${selectedDest.kiwitaxiSubId}_${vehicleClass}${isRoundTrip ? '_rt' : ''}`,
  });

  const getTransferHref = getGetTransferUrl({
    locale: activeLocale,
    subId: `${selectedDest.getTransferSubId}_${vehicleClass}${isRoundTrip ? '_rt' : ''}`,
  });

  return (
    <div className="space-y-12 md:space-y-14">
      {/* SECTION 1: INTERACTIVE TRANSFER PLANNER (LIGHT PALETTE) */}
      <section
        id="planner"
        className="scroll-mt-24 rounded-3xl bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 border border-sky-200/80 shadow-sm p-6 md:p-8 space-y-7"
      >
        <div className="space-y-2 max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-cyan-700">
            <FaShuttleVan />
            {t.plannerEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.plannerTitle}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">{t.plannerLead}</p>
        </div>

        {/* Step 1: Resort pills */}
        <div className="space-y-2.5">
          <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
            {t.stepDest}
          </p>
          <div className="flex flex-wrap gap-2">
            {TRANSFER_DESTINATIONS.map((dest) => {
              const active = dest.id === selectedDest.id;
              return (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => setSelectedDestId(dest.id)}
                  className={`px-3.5 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                    active
                      ? 'bg-cyan-600 text-white border-cyan-600 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-cyan-300 hover:bg-sky-50/60'
                  }`}
                >
                  {dest.name[activeLocale]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2 & Step 3 Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-8 space-y-2.5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
              {t.stepClass}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {VEHICLE_CLASSES.map((cls) => {
                const active = cls.id === vehicleClass;
                return (
                  <button
                    key={cls.id}
                    type="button"
                    onClick={() => setVehicleClass(cls.id)}
                    className={`text-left rounded-2xl p-4 border transition-all flex flex-col justify-between gap-2 ${
                      active
                        ? 'bg-cyan-50/90 border-cyan-500 ring-2 ring-cyan-500/20 shadow-sm'
                        : 'bg-white border-slate-200 hover:border-cyan-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${
                          active
                            ? 'bg-cyan-600 text-white'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {cls.capacity[activeLocale]}
                      </span>
                      <FaUsers
                        size={14}
                        className={active ? 'text-cyan-600' : 'text-slate-400'}
                      />
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-slate-900">
                        {cls.title[activeLocale]}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {cls.luggage[activeLocale]}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-2.5 flex flex-col justify-between">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
              {t.stepDirection}
            </p>
            <div className="bg-white rounded-2xl border border-slate-200 p-4 flex-1 flex flex-col justify-between gap-3">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setIsRoundTrip(false)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-extrabold border transition-colors ${
                    !isRoundTrip
                      ? 'bg-cyan-600 text-white border-cyan-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-sky-50'
                  }`}
                >
                  {t.oneWay}
                </button>
                <button
                  type="button"
                  onClick={() => setIsRoundTrip(true)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-extrabold border transition-colors ${
                    isRoundTrip
                      ? 'bg-cyan-600 text-white border-cyan-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-sky-50'
                  }`}
                >
                  {t.roundTrip}
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-xs">
                <div className="flex items-center gap-2 text-slate-700">
                  <FaRoad className="text-cyan-600 flex-shrink-0" />
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-slate-500 block font-bold">
                      {t.distanceLabel}
                    </span>
                    <strong className="text-slate-900">
                      ~{selectedDest.distanceKm} {t.kmUnit}
                    </strong>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <FaClock className="text-amber-500 flex-shrink-0" />
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-slate-500 block font-bold">
                      {t.timeLabel}
                    </span>
                    <strong className="text-slate-900">
                      ~{selectedDest.durationMin} {t.minUnit}
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Selected Vehicle + Route Notes Bar (Light) */}
        <div className="rounded-2xl bg-white border border-slate-200 p-4 md:p-5 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="flex items-start gap-2.5">
            <FaCarSide className="text-cyan-600 flex-shrink-0 mt-0.5" size={16} />
            <div className="text-slate-700">
              <strong className="text-slate-900">{selectedVehicleSpec.models[activeLocale]}.</strong>{' '}
              {selectedVehicleSpec.bestFor[activeLocale]}
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <FaInfoCircle className="text-amber-600 flex-shrink-0 mt-0.5" size={16} />
            <div className="text-slate-700">
              <strong className="text-slate-900">{t.routeTipLabel}</strong>{' '}
              {selectedDest.tip[activeLocale]}
            </div>
          </div>
        </div>

        {/* 3 Comparison Cards (Light Surface) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Card 1: Kiwitaxi */}
          <div className="rounded-2xl bg-white border-2 border-cyan-200 shadow-sm p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-cyan-50 text-cyan-700 border border-cyan-200">
                  {t.cardKiwiBadge}
                </span>
                <span className="text-xs font-bold text-slate-500">
                  {selectedDest.regionTag[activeLocale]}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-slate-900">{t.cardKiwiTitle}</h3>
                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mt-1">
                  {t.estimatedRange}
                </p>
                <div className="text-3xl font-extrabold text-cyan-700 mt-0.5">
                  €{activeRange.min} – €{activeRange.max}
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  {isRoundTrip ? t.roundTripNote : t.perTripNote}
                </p>
              </div>
              <ul className="space-y-2 border-t border-slate-100 pt-4">
                {t.cardKiwiPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                    <FaCheckCircle className="text-cyan-600 flex-shrink-0 mt-0.5" size={13} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={kiwitaxiHref}
              target="_blank"
              rel={AFFILIATE_LINK_REL}
              className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-extrabold transition-colors shadow-sm"
            >
              <span>{t.cardKiwiBtn}</span>
              <FaExternalLinkAlt size={11} />
            </a>
          </div>

          {/* Card 2: GetTransfer */}
          <div className="rounded-2xl bg-white border-2 border-amber-200 shadow-sm p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                  {t.cardGtBadge}
                </span>
                <span className="text-xs font-bold text-slate-500">
                  {selectedVehicleSpec.capacity[activeLocale]}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-slate-900">{t.cardGtTitle}</h3>
                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mt-1">
                  {t.estimatedRange}
                </p>
                <div className="text-3xl font-extrabold text-amber-600 mt-0.5">
                  €{Math.max(20, activeRange.min - 5)} – €{activeRange.max}
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  {isRoundTrip ? t.roundTripNote : t.perTripNote}
                </p>
              </div>
              <ul className="space-y-2 border-t border-slate-100 pt-4">
                {t.cardGtPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                    <FaCheckCircle className="text-amber-500 flex-shrink-0 mt-0.5" size={13} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={getTransferHref}
              target="_blank"
              rel={AFFILIATE_LINK_REL}
              className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold transition-colors shadow-sm"
            >
              <span>{t.cardGtBtn}</span>
              <FaExternalLinkAlt size={11} />
            </a>
          </div>

          {/* Card 3: Official DLM Taxi */}
          <div className="rounded-2xl bg-slate-50 border border-slate-200 shadow-sm p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white text-slate-700 border border-slate-200 inline-flex items-center gap-1.5">
                  <FaTaxi className="text-amber-500" />
                  {t.cardTaxiBadge}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-slate-900">{t.cardTaxiTitle}</h3>
                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mt-1">
                  {t.fixedRankEstimate}
                </p>
                <div className="text-3xl font-extrabold text-slate-900 mt-0.5">
                  ~€{taxiEstimate.eur}{' '}
                  <span className="text-sm font-bold text-slate-500">
                    (~{taxiEstimate.tryAmount.toLocaleString('en-US')} ₺)
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  {selectedDest.shuttleNote[activeLocale]}
                </p>
              </div>
              <ul className="space-y-2 border-t border-slate-200/80 pt-4">
                {t.cardTaxiPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                    <FaCheckCircle className="text-emerald-600 flex-shrink-0 mt-0.5" size={13} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 text-[11px] font-bold text-slate-600 text-center">
              {t.cardTaxiNote}
            </div>
          </div>
        </div>

        {/* Light Car Rental Alternative Strip */}
        <div className="rounded-2xl bg-white border border-cyan-200/80 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-700 border border-cyan-200 flex items-center justify-center flex-shrink-0">
              <FaCar size={18} />
            </div>
            <div>
              <h4 className="text-sm font-extrabold text-slate-900">{t.carAltTitle}</h4>
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{t.carAltDesc}</p>
            </div>
          </div>
          <Link
            href={`/${activeLocale}/services/car-rental`}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-50 hover:bg-cyan-100 text-cyan-800 border border-cyan-200 text-xs font-extrabold transition-colors flex-shrink-0"
          >
            <span>{t.carAltBtn}</span>
          </Link>
        </div>
      </section>

      {/* SECTION 2: 2026 RATES TABLE (LIGHT PALETTE) */}
      <section id="rates" className="scroll-mt-24 space-y-5">
        <div className="space-y-1.5 max-w-3xl">
          <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-700 block">
            {t.ratesEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.ratesTitle}
          </h2>
          <p className="text-sm text-slate-600">{t.ratesLead}</p>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="bg-sky-50/90 text-slate-700 border-b border-slate-200 text-[11px] font-extrabold uppercase tracking-wider">
                <th className="py-3.5 px-4">{t.colResort}</th>
                <th className="py-3.5 px-4">{t.colDistance}</th>
                <th className="py-3.5 px-4">{t.colSedan}</th>
                <th className="py-3.5 px-4">{t.colVito}</th>
                <th className="py-3.5 px-4">{t.colSprinter}</th>
                <th className="py-3.5 px-4">{t.colTaxi}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {TRANSFER_DESTINATIONS.map((dest) => {
                const isSelected = dest.id === selectedDest.id;
                return (
                  <tr
                    key={dest.id}
                    onClick={() => setSelectedDestId(dest.id)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-cyan-50/80' : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="py-3.5 px-4">
                      <div className="font-extrabold text-slate-900 flex items-center gap-2">
                        <span>{dest.name[activeLocale]}</span>
                        {isSelected && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-600 text-white">
                            {t.clickRowHint}
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-slate-500">
                        {dest.regionTag[activeLocale]}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 font-semibold">
                      {dest.distanceKm} {t.kmUnit} · ~{dest.durationMin} {t.minUnit}
                    </td>
                    <td className="py-3.5 px-4 font-extrabold text-slate-900">
                      €{dest.sedanEurRange.min}–{dest.sedanEurRange.max}
                    </td>
                    <td className="py-3.5 px-4 font-extrabold text-cyan-700">
                      €{dest.vitoEurRange.min}–{dest.vitoEurRange.max}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-slate-800">
                      €{dest.sprinterEurRange.min}–{dest.sprinterEurRange.max}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-slate-700">
                      ~€{dest.taxiMeterEur}{' '}
                      <span className="text-[11px] text-slate-500 font-normal">
                        ({dest.taxiMeterTry.toLocaleString('en-US')} ₺)
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 3: LEGALITY & SAFETY CHECKLIST */}
      <section id="rules" className="scroll-mt-24 space-y-5">
        <div className="space-y-1.5 max-w-3xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-700">
            <FaShieldAlt />
            {t.rulesEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.rulesTitle}
          </h2>
          <p className="text-sm text-slate-600">{t.rulesLead}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {TRANSFER_LEGAL_RULES.map((rule) => (
            <div
              key={rule.id}
              className="rounded-2xl bg-white border border-slate-200 p-5 md:p-6 shadow-sm space-y-2.5"
            >
              <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                {rule.badge[activeLocale]}
              </span>
              <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                {rule.title[activeLocale]}
              </h3>
              <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                {rule.description[activeLocale]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: HONEST SPLIT & INTERNAL LINKING (LIGHT PALETTE) */}
      <section
        id="airport-split"
        className="scroll-mt-24 rounded-3xl bg-gradient-to-br from-slate-50 via-white to-sky-50/70 border border-slate-200 p-6 md:p-8 space-y-6"
      >
        <div className="space-y-1.5 max-w-3xl">
          <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-700 block">
            {t.splitEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.splitTitle}
          </h2>
          <p className="text-sm text-slate-600">{t.splitLead}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href={`/${activeLocale}/articles/airport-dalaman`}
            className="rounded-2xl bg-white hover:bg-sky-50/70 border border-slate-200 hover:border-cyan-300 p-5 transition-all flex flex-col justify-between gap-4 shadow-sm"
          >
            <div className="space-y-2">
              <FaPlaneArrival className="text-cyan-600" size={20} />
              <h3 className="text-sm font-extrabold text-slate-900">{t.splitAirportTitle}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{t.splitAirportDesc}</p>
            </div>
            <span className="text-xs font-extrabold text-cyan-700">{t.splitAirportBtn} →</span>
          </Link>

          <Link
            href={`/${activeLocale}/services/flights`}
            className="rounded-2xl bg-white hover:bg-sky-50/70 border border-slate-200 hover:border-cyan-300 p-5 transition-all flex flex-col justify-between gap-4 shadow-sm"
          >
            <div className="space-y-2">
              <FaCompass className="text-sky-600" size={20} />
              <h3 className="text-sm font-extrabold text-slate-900">{t.splitFlightsTitle}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{t.splitFlightsDesc}</p>
            </div>
            <span className="text-xs font-extrabold text-cyan-700">{t.splitFlightsBtn} →</span>
          </Link>

          <Link
            href={`/${activeLocale}/services/car-rental`}
            className="rounded-2xl bg-white hover:bg-sky-50/70 border border-slate-200 hover:border-cyan-300 p-5 transition-all flex flex-col justify-between gap-4 shadow-sm"
          >
            <div className="space-y-2">
              <FaCar className="text-emerald-600" size={20} />
              <h3 className="text-sm font-extrabold text-slate-900">{t.splitCarsTitle}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{t.splitCarsDesc}</p>
            </div>
            <span className="text-xs font-extrabold text-cyan-700">{t.splitCarsBtn} →</span>
          </Link>

          <Link
            href={`/${activeLocale}/articles/transport`}
            className="rounded-2xl bg-white hover:bg-sky-50/70 border border-slate-200 hover:border-cyan-300 p-5 transition-all flex flex-col justify-between gap-4 shadow-sm"
          >
            <div className="space-y-2">
              <FaBus className="text-amber-600" size={20} />
              <h3 className="text-sm font-extrabold text-slate-900">{t.splitTransportTitle}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{t.splitTransportDesc}</p>
            </div>
            <span className="text-xs font-extrabold text-cyan-700">{t.splitTransportBtn} →</span>
          </Link>
        </div>
      </section>

      <LeadRequestForm locale={activeLocale} category="transfer" defaultResort="dalaman" />

      {/* SECTION 5: FAQ ACCORDION (LIGHT PALETTE) */}
      <section id="transfers-faq" className="scroll-mt-24 space-y-5">
        <div className="space-y-1.5 max-w-3xl">
          <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-700 block">
            {t.faqEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.faqTitle}
          </h2>
        </div>

        <div className="space-y-3">
          {TRANSFER_FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm"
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
                    className={`text-cyan-600 flex-shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs md:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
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
