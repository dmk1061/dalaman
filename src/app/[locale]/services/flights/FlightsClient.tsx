"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import {
  FaArrowRight,
  FaChevronDown,
  FaExternalLinkAlt,
  FaPlane,
  FaPlaneArrival,
  FaPlaneDeparture,
  FaShieldAlt,
  FaSuitcaseRolling,
  FaTicketAlt,
  FaUsers,
} from 'react-icons/fa';
import {
  AFFILIATE_LINK_REL,
  getAviasalesSearchUrl,
  getCompensairUrl,
} from '@/lib/affiliates';
import {
  AIRPORT_COMPARISON,
  FLIGHTS_FAQS,
  ORIGIN_CITIES,
  resolveFlightsLocale,
  type FlightSeasonId,
  type LocaleCode,
} from '@/lib/flights-hub';

interface FlightsUiCopy {
  searchEyebrow: string;
  searchTitle: string;
  searchSubtitle: string;
  originLbl: string;
  seasonLbl: string;
  seasons: { id: FlightSeasonId; label: string }[];
  paxLbl: string;
  directCardBadge: string;
  directCardTitle: string;
  istCardBadge: string;
  istCardTitle: string;
  roundTripLbl: string;
  carriersLbl: string;
  baggageDirect: string;
  baggageIst: string;
  winterDirectNote: string;
  btnAviasales: string;
  btnSkyscanner: string;
  btnGoogleFlights: string;
  btnCompensair: string;
  compensairDesc: string;

  airportsEyebrow: string;
  airportsTitle: string;
  airportsSubtitle: string;
  resortsLbl: string;
  whenLbl: string;

  afterEyebrow: string;
  afterTitle: string;
  afterSubtitle: string;
  afterCards: { href: string; badge: string; title: string; desc: string }[];

  faqTitle: string;
}

const UI_COPY: Record<LocaleCode, FlightsUiCopy> = {
  ru: {
    searchEyebrow: 'ПОИСК АВИАБИЛЕТОВ И ЧАРТЕРОВ В ДАЛАМАН (DLM) • 2026',
    searchTitle: 'Прямой чартер летом или стыковка через Стамбул: расчёт и мгновенный поиск',
    searchSubtitle:
      'Выберите город вылета, сезон и число пассажиров. Кнопка «Найти на Aviasales» передаёт выбранный маршрут прямо в поиск (включая блоки мест на чартерах Azur Air, Southwind и регулярку Turkish Airlines / Pegasus).',
    originLbl: '1. Откуда летим в Даламан (DLM):',
    seasonLbl: '2. Когда планируете перелёт:',
    seasons: [
      { id: 'spring_autumn', label: 'Весна / Осень (апр–май, окт)' },
      { id: 'shoulder', label: 'Июнь и сентябрь' },
      { id: 'peak_summer', label: 'Пик (июль — август)' },
      { id: 'winter', label: 'Зима (ноябрь — март)' },
    ],
    paxLbl: '3. Пассажиров:',
    directCardBadge: 'СЕЗОН МАЙ – ОКТЯБРЬ',
    directCardTitle: 'Прямой рейс или туристический чартер',
    istCardBadge: 'КРУГЛЫЙ ГОД (15+ РЕЙСОВ/ДЕНЬ)',
    istCardTitle: 'Стыковка через Стамбул (IST / SAW)',
    roundTripLbl: 'Ориентир туда-обратно за всех:',
    carriersLbl: 'Авиакомпании:',
    baggageDirect: 'Чартеры и Turkish Airlines обычно с багажом 20 кг; у лоукостеров багаж проверяйте отдельно.',
    baggageIst: 'Pegasus / AJet (через SAW) дешевле на 20–35%; базовый тариф только с ручной кладью.',
    winterDirectNote:
      'С ноября по март прямые вылеты из большинства городов в DLM приостановлены — смотрите пересадку в Стамбуле (либо прилёт в Анталью AYT).',
    btnAviasales: 'Найти билеты и чартеры на Aviasales',
    btnSkyscanner: 'Сравнить на Skyscanner',
    btnGoogleFlights: 'Календарь цен Google Flights',
    btnCompensair: 'Проверить компенсацию до €600 (Compensair)',
    compensairDesc:
      'Рейс или чартер в Даламан задержали больше чем на 3 часа либо отменили? По правилам EU 261/2004 и турецкому регламенту SHY-Yolcu можно вернуть от €250 до €600 на пассажира.',

    airportsEyebrow: 'СРАВНЕНИЕ АЭРОПОРТОВ ПРИЛЁТА',
    airportsTitle: 'Куда брать билет: Даламан (DLM), Анталья (AYT) или Бодрум (BJV)?',
    airportsSubtitle:
      'В 85% случаев нужен именно DLM, но зимой или при поездке в Каш / Датчу соседи могут сэкономить бюджет.',
    resortsLbl: 'До курортов:',
    whenLbl: 'Когда выбирать:',

    afterEyebrow: 'ПОЛНЫЙ МАРШРУТ ПОСЛЕ ПОКУПКИ БИЛЕТА',
    afterTitle: 'Что бронировать и посмотреть сразу после перелёта в DLM',
    afterSubtitle:
      'Завязали весь маршрут в одну цепочку — от выхода из терминала аэропорта до отелей и экскурсий.',
    afterCards: [
      {
        href: '/articles/airport-dalaman',
        badge: 'СХЕМА ТЕРМИНАЛА',
        title: 'Аэропорт Даламан (DLM)',
        desc: 'План терминала прилёта, где стоят шаттлы MUTTAŞ и HAVAŞ, и свежий прайс-лист такси.',
      },
      {
        href: '/services/transfers',
        badge: 'ДО ОТЕЛЯ БЕЗ СПОРОВ',
        title: 'Индивидуальные трансферы',
        desc: 'Встреча с табличкой 24/7 и сравнение с шаттлами до Фетхие, Мармариса и Каша.',
      },
      {
        href: '/services/hotels',
        badge: 'OTELZ / TRIP.COM / BOOKING',
        title: 'Отели, апартаменты и виллы',
        desc: 'Geo-Smart подбор жилья по закону №1618 без VPN и калькулятор на 6 курортов.',
      },
      {
        href: '/services/car-rental',
        badge: 'ВЫДАЧА В ТЕРМИНАЛЕ DLM',
        title: 'Аренда авто без депозита',
        desc: 'Локальные автопарки без блокировки €1 000 на кредитке и правила дорог Турции.',
      },
      {
        href: '/services/excursions-tours',
        badge: 'ПОСЛЕ ЗАСЕЛЕНИЯ',
        title: 'Экскурсии и частные гиды',
        desc: 'Tripster, ToursByLocals, Sputnik8 и GetYourGuide — парапланы, Дальян и Кекова.',
      },
    ],

    faqTitle: 'Частые вопросы об авиабилетах и чартерах в Даламан (FAQ)',
  },
  en: {
    searchEyebrow: 'FLIGHTS & SEASONAL CHARTERS TO DALAMAN (DLM) • 2026',
    searchTitle: 'Summer Non-Stop Charters vs. Year-Round Istanbul Hops',
    searchSubtitle:
      'Select your departure city, travel season, and group size below. Jump straight into Aviasales, Skyscanner, or Google Flights pre-filled to Dalaman Airport (DLM).',
    originLbl: '1. Departure city to Dalaman (DLM):',
    seasonLbl: '2. Travel season:',
    seasons: [
      { id: 'spring_autumn', label: 'Spring / Autumn (Apr–May, Oct)' },
      { id: 'shoulder', label: 'June & September' },
      { id: 'peak_summer', label: 'Peak Summer (July – August)' },
      { id: 'winter', label: 'Winter (Nov – Mar)' },
    ],
    paxLbl: '3. Passengers:',
    directCardBadge: 'SEASONAL MAY – OCTOBER',
    directCardTitle: 'Non-Stop Scheduled or Charter Flight',
    istCardBadge: 'YEAR-ROUND (15+ FLIGHTS/DAY)',
    istCardTitle: '1-Stop Via Istanbul (IST / SAW)',
    roundTripLbl: 'Estimated round-trip for group:',
    carriersLbl: 'Main airlines:',
    baggageDirect: 'Check checked-baggage rules carefully — low-cost airlines (easyJet, SunExpress Light) charge extra.',
    baggageIst: 'Pegasus / AJet via SAW often price 20–35% lower; Turkish Airlines via IST includes full service.',
    winterDirectNote:
      'Most seasonal international direct routes pause Nov–Mar — look at 1-stop Istanbul hops (or fly into Antalya AYT for winter Kaş).',
    btnAviasales: 'Search Flights & Charters on Aviasales',
    btnSkyscanner: 'Compare on Skyscanner',
    btnGoogleFlights: 'Open Google Flights Calendar',
    btnCompensair: 'Check Delayed Flight Compensation (Up to €600)',
    compensairDesc:
      'Delayed 3+ hours or cancelled to/from Dalaman? Under EU 261/2004 & Turkey’s SHY-Yolcu law you may claim €250–€600 per passenger via Compensair.',

    airportsEyebrow: 'WHICH TURKISH AIRPORT TO FLY INTO?',
    airportsTitle: 'Dalaman (DLM) vs. Antalya (AYT) vs. Bodrum (BJV)',
    airportsSubtitle:
      'DLM wins for 85% of coastal stays, while AYT and BJV make smart backups in winter or for Datça/Kaş.',
    resortsLbl: 'Resort distance:',
    whenLbl: 'When to pick:',

    afterEyebrow: 'NEXT STEPS RIGHT AFTER BOOKING',
    afterTitle: 'Everything You Need Once You Touch Down at DLM',
    afterSubtitle:
      'Linked directly across our portal — from arrival terminal bus maps to car pick-up and hotels.',
    afterCards: [
      {
        href: '/articles/airport-dalaman',
        badge: 'TERMINAL MAP & TAXIS',
        title: 'Dalaman Airport Guide (DLM)',
        desc: 'Interactive arrival terminal map showing MUTTAŞ/HAVAŞ bus stops and official 2026 taxi rates.',
      },
      {
        href: '/services/transfers',
        badge: '24/7 MEET & GREET',
        title: 'Private DLM Transfers',
        desc: 'Fixed-price airport transfers vs. shuttle comparison to Fethiye, Marmaris & Kaş.',
      },
      {
        href: '/services/hotels',
        badge: 'OTELZ / BOOKING / TRIP.COM',
        title: 'Hotels & Holiday Villas',
        desc: 'Geo-Smart accommodation booking across 6 coastal bases with nightly budget estimator.',
      },
      {
        href: '/services/car-rental',
        badge: 'DLM TERMINAL PICKUP',
        title: 'No-Deposit Car Rental',
        desc: 'Trusted local fleets without €1,000 credit-card blocks plus Turkish driving tips.',
      },
      {
        href: '/services/excursions-tours',
        badge: 'PRIVATE GUIDES & TOURS',
        title: 'Excursions & Activities',
        desc: 'ToursByLocals, GetYourGuide, Viator & Tripster — paragliding, Dalyan & Kekova.',
      },
    ],

    faqTitle: 'Dalaman Flights, Charters & Baggage FAQ (2026)',
  },
  de: {
    searchEyebrow: 'FLÜGE & SAISONCHARTER NACH DALAMAN (DLM) • 2026',
    searchTitle: 'Direktflüge im Sommer vs. ganzjährige Istanbul-Verbindungen',
    searchSubtitle:
      'Wählen Sie Abflugort, Saison und Personenanzahl. Starten Sie die Live-Suche bei Aviasales, Skyscanner oder Google Flights direkt zum Flughafen DLM.',
    originLbl: '1. Abflughafen nach Dalaman (DLM):',
    seasonLbl: '2. Reisezeit:',
    seasons: [
      { id: 'spring_autumn', label: 'Frühjahr / Herbst (Apr–Mai, Okt)' },
      { id: 'shoulder', label: 'Juni & September' },
      { id: 'peak_summer', label: 'Hochsommer (Juli – August)' },
      { id: 'winter', label: 'Winter (November – März)' },
    ],
    paxLbl: '3. Passagiere:',
    directCardBadge: 'SAISON MAI – OKTOBER',
    directCardTitle: 'Direktflug / Saisoncharter',
    istCardBadge: 'GANZJÄHRIG (15+ FLÜGE/TAG)',
    istCardTitle: 'Umstieg via Istanbul (IST / SAW)',
    roundTripLbl: 'Richtpreis Hin & Rück gesamt:',
    carriersLbl: 'Airlines:',
    baggageDirect: 'Bei SunExpress/Corendon/Eurowings unbedingt 20 kg Aufgabegepäck im Tarif prüfen.',
    baggageIst: 'Pegasus/AJet via SAW oft 20–35 % günstiger; THY via IST inkl. Full-Service.',
    winterDirectNote:
      'Von November bis März pausieren fast alle Direktflüge ab DACH nach DLM — ideal sind Verbindungen via Istanbul (oder Antalya AYT).',
    btnAviasales: 'Flüge & Charter auf Aviasales prüfen',
    btnSkyscanner: 'Vergleich auf Skyscanner',
    btnGoogleFlights: 'Google Flights Preiskalender',
    btnCompensair: 'Entschädigung bis 600 € prüfen (Compensair)',
    compensairDesc:
      'Über 3 Stunden Verspätung nach Dalaman? Nach EU 261/2004 und türkischer SHY-Yolcu stehen Ihnen oft 250–600 € pro Person zu.',

    airportsEyebrow: 'FLUGHAFEN-VERGLEICH',
    airportsTitle: 'Wohin fliegen: Dalaman (DLM), Antalya (AYT) oder Bodrum (BJV)?',
    airportsSubtitle:
      'DLM liegt für 85 % der Küste perfekt; im Winter oder für Kaş/Datça sind AYT und BJV clevere Alternativen.',
    resortsLbl: 'Transferzeit:',
    whenLbl: 'Wann sinnvoll:',

    afterEyebrow: 'NÄCHSTE SCHRITTE NACH DEM FLUGKAUF',
    afterTitle: 'Alles für Ihre Ankunft am Flughafen Dalaman (DLM)',
    afterSubtitle:
      'Direkt verknüpft: Terminalplan, Transfer, Mietwagen, Hotels und Ausflüge.',
    afterCards: [
      {
        href: '/articles/airport-dalaman',
        badge: 'TERMINAL-KARTE',
        title: 'Flughafen Dalaman (DLM)',
        desc: 'Lageplan der MUTTAŞ-/HAVAŞ-Shuttles und offizielle Taxi-Preisliste.',
      },
      {
        href: '/services/transfers',
        badge: 'FESTPREIS-TRANSFER',
        title: 'Privattransfers ab DLM',
        desc: 'Abholung 24/7 nach Fethiye, Marmaris, Göcek & Kaş.',
      },
      {
        href: '/services/hotels',
        badge: 'OTELZ / BOOKING / TRIP.COM',
        title: 'Hotels & Ferienvillen',
        desc: 'Geo-Smart Portale mit/ohne VPN plus Budgetrechner für 6 Urlaubsorte.',
      },
      {
        href: '/services/car-rental',
        badge: 'ABHOLUNG AM TERMINAL',
        title: 'Mietwagen ohne Kaution',
        desc: 'Zuverlässige lokale Anbieter ohne 1.000-€-Kreditkartenblock.',
      },
      {
        href: '/services/excursions-tours',
        badge: 'GUIDES & TOUREN',
        title: 'Ausflüge & Privatguides',
        desc: 'ToursByLocals, GetYourGuide, Viator & Tripster — Paragliding & Kekova.',
      },
    ],

    faqTitle: 'Häufige Fragen zu Flügen & Chartern nach Dalaman (FAQ)',
  },
  tr: {
    searchEyebrow: 'DALAMAN (DLM) UÇAK BİLETİ VE ÇARTER REHBERİ • 2026',
    searchTitle: 'Yazın Doğrudan Seferler mi, Yıl Boyu İstanbul Aktarması mı?',
    searchSubtitle:
      'Kalkış şehrini, dönemi ve yolcu sayısını seçin; Aviasales, Skyscanner veya Google Flights üzerinden canlı Dalaman (DLM) bilet fiyatlarını karşılaştırın.',
    originLbl: '1. Dalaman’a (DLM) kalkış noktası:',
    seasonLbl: '2. Uçuş dönemi:',
    seasons: [
      { id: 'spring_autumn', label: 'İlkbahar / Sonbahar (Nis–May, Eki)' },
      { id: 'shoulder', label: 'Haziran ve Eylül' },
      { id: 'peak_summer', label: 'Yüksek Sezon (Temmuz – Ağustos)' },
      { id: 'winter', label: 'Kış (Kasım – Mart)' },
    ],
    paxLbl: '3. Yolcu sayısı:',
    directCardBadge: 'SEZONLUK MAYIS – EKİM',
    directCardTitle: 'Doğrudan Dış Hat / Çarter Uçuş',
    istCardBadge: 'YIL BOYU (GÜNDE 15+ SEFER)',
    istCardTitle: 'İstanbul Aktarmalı / İç Hat (IST / SAW)',
    roundTripLbl: 'Grup için tahmini gidiş-dönüş:',
    carriersLbl: 'Başlıca havayolları:',
    baggageDirect: 'Ekonomik tarifelerde 20 kg bagaj hakkının dahil olup olmadığını kontrol edin.',
    baggageIst: 'Pegasus ve AJet (SAW) genelde daha ekonomiktir; THY (IST) tam servis sunar.',
    winterDirectNote:
      'Kasım–Mart arası dış hat direkt seferler azaldığından İstanbul (IST/SAW) üzerinden Dalaman iç hat bağlantısı en pratik yoldur.',
    btnAviasales: 'Aviasales ile Uçuşları Ara',
    btnSkyscanner: 'Skyscanner’da Kıyasla',
    btnGoogleFlights: 'Google Flights Takvimini Aç',
    btnCompensair: 'Geciken Uçuş Tazminatı Sorgula (€600’a kadar)',
    compensairDesc:
      'Uçuşunuz 3 saatten fazla geciktiyse veya iptal edildiyse SHY-Yolcu ve EU 261 kapsamında tazminat hakkınızı Compensair ile kontrol edebilirsiniz.',

    airportsEyebrow: 'HAVALİMANI SEÇİMİ',
    airportsTitle: 'Hangisi Daha Mantıklı: Dalaman (DLM), Antalya (AYT) veya Bodrum (BJV)?',
    airportsSubtitle:
      'Bölgenin %85’i için DLM en yakındır; kış aylarında Kaş için AYT, Datça için BJV alternatif olabilir.',
    resortsLbl: 'Belde mesafeleri:',
    whenLbl: 'Ne zaman seçilmeli:',

    afterEyebrow: 'BİLET SONRASI ADIMLAR',
    afterTitle: 'Dalaman Havalimanı’na (DLM) İndikten Sonra İhtiyacınız Olan Her Şey',
    afterSubtitle:
      'Terminal haritasından transferlere, otel ve turlara tek tıkla geçin.',
    afterCards: [
      {
        href: '/articles/airport-dalaman',
        badge: 'TERMİNAL PLANI VE TAKSİ',
        title: 'Dalaman Havalimanı (DLM)',
        desc: 'MUTTAŞ ve HAVAŞ servis durakları ile güncel 2026 taksi tarifeleri.',
      },
      {
        href: '/services/transfers',
        badge: '7/24 ÖZEL KARŞILAMA',
        title: 'Özel Havalimanı Transferi',
        desc: 'Fethiye, Marmaris, Göcek ve Kaş yönüne sabit fiyatlı karşılama.',
      },
      {
        href: '/services/hotels',
        badge: 'OTELZ / TRIP.COM / BOOKING',
        title: 'Oteller ve Tatil Villaları',
        desc: '6 belde için bütçe hesaplayıcı ve otelde ödeme seçenekleri.',
      },
      {
        href: '/services/car-rental',
        badge: 'TERMİNAL TESLİM',
        title: 'Depozitosuz Araç Kiralama',
        desc: 'Yüksek kart blokajı olmayan yerel araç kiralama seçenekleri.',
      },
      {
        href: '/services/excursions-tours',
        badge: 'ÖZEL REHBERLER VE TURLAR',
        title: 'Günübirlik Turlar ve Geziler',
        desc: 'ToursByLocals, GetYourGuide, Viator ve Tripster bağlantıları.',
      },
    ],

    faqTitle: 'Dalaman Uçak Bileti ve Çarter Hakkında SSS (2026)',
  },
};

export default function FlightsClient({ locale }: { locale?: string }) {
  const activeLocale = resolveFlightsLocale(locale);
  const t = UI_COPY[activeLocale];

  const [originIata, setOriginIata] = useState<string>('MOW');
  const [season, setSeason] = useState<FlightSeasonId>('shoulder');
  const [passengers, setPassengers] = useState<number>(2);
  const [openFaq, setOpenFaq] = useState<string>(FLIGHTS_FAQS[0].id);

  const activeOrigin =
    ORIGIN_CITIES.find((c) => c.iata === originIata) || ORIGIN_CITIES[0];

  const seasonMult =
    season === 'winter'
      ? 0.78
      : season === 'spring_autumn'
        ? 0.88
        : season === 'peak_summer'
          ? 1.32
          : 1.0;

  const estDirectEur = Math.round(
    activeOrigin.baseRoundTripDirectEur * seasonMult * passengers
  );
  const estIstEur = Math.round(
    activeOrigin.baseRoundTripIstEur * seasonMult * passengers
  );

  const aviasalesUrl = getAviasalesSearchUrl({
    originIata: activeOrigin.iata,
    destinationIata: 'DLM',
    passengers,
    locale: activeLocale,
    subId: 'flights_hub',
  });
  const skyscannerUrl = `https://www.skyscanner.net/transport/flights/${activeOrigin.iata.toLowerCase()}/dlm/`;
  const googleFlightsUrl = `https://www.google.com/travel/flights?q=Flights+from+${activeOrigin.iata}+to+DLM`;
  const compensairUrl = getCompensairUrl({ locale: activeLocale, subId: 'flights_hub' });

  const fmtEur = (n: number) => `€${n.toLocaleString('en-US')}`;

  return (
    <div className="space-y-12 md:space-y-16">
      {/* SECTION 1: Interactive Flight & Charter Finder */}
      <section
        id="flight-finder"
        className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8 space-y-7"
      >
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-cyan-700 text-xs font-extrabold uppercase tracking-widest mb-1.5">
            <FaPlane size={12} />
            <span>{t.searchEyebrow}</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            {t.searchTitle}
          </h2>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed">
            {t.searchSubtitle}
          </p>
        </div>

        {/* Pickers */}
        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-5">
          <div>
            <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-2">
              {t.originLbl}
            </span>
            <div className="flex flex-wrap gap-2">
              {ORIGIN_CITIES.map((city) => {
                const active = city.iata === originIata;
                return (
                  <button
                    key={city.iata}
                    type="button"
                    onClick={() => setOriginIata(city.iata)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-colors ${
                      active
                        ? 'bg-cyan-600 text-white border-cyan-600 shadow-sm'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-cyan-400'
                    }`}
                  >
                    {city.name[activeLocale]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-3 border-t border-slate-200">
            <div className="lg:col-span-8">
              <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-2">
                {t.seasonLbl}
              </span>
              <div className="flex flex-wrap gap-2">
                {t.seasons.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSeason(s.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border ${
                      season === s.id
                        ? 'bg-cyan-700 text-white border-cyan-700'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-cyan-400'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                  <FaUsers size={11} />
                  <span>{t.paxLbl}</span>
                </span>
                <span className="text-sm font-black text-cyan-800 bg-cyan-50 border border-cyan-200 px-2.5 py-0.5 rounded-lg">
                  {passengers}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[1, 2, 3, 4, 5, 6].map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setPassengers(cnt)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold border ${
                      passengers === cnt
                        ? 'bg-cyan-600 text-white border-cyan-600'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    {cnt}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Comparison Cards: Direct Charter vs Istanbul Hop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-cyan-200 bg-cyan-50/35 p-6 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-cyan-100 text-cyan-900 border border-cyan-200 mb-3">
                <FaPlaneDeparture size={10} />
                <span>{t.directCardBadge}</span>
              </span>
              <h3 className="text-lg font-extrabold text-slate-900 mb-1">
                {t.directCardTitle}
              </h3>
              <p className="text-xs font-bold text-cyan-800 mb-3">
                {activeOrigin.directTime[activeLocale]} · {t.carriersLbl}{' '}
                {activeOrigin.directAirlines}
              </p>
              <p className="text-xs text-slate-700 leading-relaxed mb-4">
                {season === 'winter' && activeOrigin.iata !== 'IST'
                  ? t.winterDirectNote
                  : t.baggageDirect}
              </p>
            </div>

            <div className="rounded-xl bg-white border border-cyan-200 p-4 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-600">{t.roundTripLbl}</span>
              <span className="text-2xl font-black text-slate-900">~{fmtEur(estDirectEur)}</span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-200 text-slate-900 border border-slate-300 mb-3">
                <FaTicketAlt size={10} />
                <span>{t.istCardBadge}</span>
              </span>
              <h3 className="text-lg font-extrabold text-slate-900 mb-1">
                {t.istCardTitle}
              </h3>
              <p className="text-xs font-bold text-emerald-800 mb-3">
                {activeOrigin.istTime[activeLocale]} · Turkish Airlines / Pegasus / AJet
              </p>
              <p className="text-xs text-slate-700 leading-relaxed mb-4">{t.baggageIst}</p>
            </div>

            <div className="rounded-xl bg-white border border-slate-200 p-4 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-600">{t.roundTripLbl}</span>
              <span className="text-2xl font-black text-emerald-700">~{fmtEur(estIstEur)}</span>
            </div>
          </div>
        </div>

        {/* Live Search Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={aviasalesUrl}
            target="_blank"
            rel={AFFILIATE_LINK_REL}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs sm:text-sm font-extrabold transition-colors shadow-lg shadow-cyan-600/20"
          >
            <FaPlane size={12} />
            <span>
              {t.btnAviasales} ({activeOrigin.iata} → DLM)
            </span>
            <FaExternalLinkAlt size={10} />
          </a>

          <a
            href={skyscannerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-900 text-xs font-extrabold transition-colors"
          >
            <span>{t.btnSkyscanner}</span>
            <FaExternalLinkAlt size={10} />
          </a>

          <a
            href={googleFlightsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs font-extrabold transition-colors"
          >
            <span>{t.btnGoogleFlights}</span>
            <FaExternalLinkAlt size={10} />
          </a>
        </div>

        {/* Compensair Delay Protection Strip */}
        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3 max-w-2xl">
            <FaShieldAlt className="text-amber-600 shrink-0 mt-1" size={16} />
            <p className="text-xs sm:text-sm text-amber-950 leading-relaxed">{t.compensairDesc}</p>
          </div>
          <a
            href={compensairUrl}
            target="_blank"
            rel={AFFILIATE_LINK_REL}
            className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold transition-colors"
          >
            <span>{t.btnCompensair}</span>
            <FaExternalLinkAlt size={10} />
          </a>
        </div>
      </section>

      {/* SECTION 2: DLM vs AYT vs BJV */}
      <section id="airports-compare" className="scroll-mt-24 space-y-6">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-cyan-700 text-xs font-extrabold uppercase tracking-widest mb-1.5">
            <FaPlaneArrival size={12} />
            <span>{t.airportsEyebrow}</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            {t.airportsTitle}
          </h2>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed">
            {t.airportsSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {AIRPORT_COMPARISON.map((ap) => (
            <div
              key={ap.code}
              className={`rounded-3xl bg-white border p-6 shadow-sm flex flex-col justify-between ${
                ap.code === 'DLM' ? 'border-cyan-300 ring-1 ring-cyan-100' : 'border-slate-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xl font-black text-cyan-800">{ap.code}</span>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-800 border border-slate-200">
                    {ap.badge[activeLocale]}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 mb-3">
                  {ap.name[activeLocale]}
                </h3>
                <div className="space-y-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
                  <p>
                    <strong className="text-slate-900">{t.resortsLbl} </strong>
                    {ap.bestResorts[activeLocale]}
                  </p>
                  <p>
                    <strong className="text-slate-900">{t.whenLbl} </strong>
                    {ap.whenToPick[activeLocale]}
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-700 leading-relaxed">
                {ap.transferNote[activeLocale]}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: Full Trip Cross-Links After Booking Flight */}
      <section className="rounded-3xl bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 border border-sky-200/80 text-slate-900 shadow-sm p-6 md:p-8 space-y-6">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-cyan-700 text-xs font-extrabold uppercase tracking-widest mb-1.5">
            <FaSuitcaseRolling size={12} />
            <span>{t.afterEyebrow}</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            {t.afterTitle}
          </h2>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed">
            {t.afterSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {t.afterCards.map((card) => (
            <Link
              key={card.href}
              href={`/${activeLocale}${card.href}`}
              className="group rounded-2xl bg-white hover:bg-sky-50/70 border border-slate-200 hover:border-cyan-300 p-4 flex flex-col justify-between transition-all shadow-sm"
            >
              <div>
                <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-amber-700 mb-2">
                  {card.badge}
                </span>
                <h3 className="text-sm font-extrabold text-slate-900 mb-1.5 group-hover:text-cyan-700 transition-colors">
                  {card.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">{card.desc}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-cyan-700">
                <FaArrowRight size={10} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 4: FAQ Accordion */}
      <section
        id="flights-faq"
        className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8"
      >
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-6">
          {t.faqTitle}
        </h2>

        <div className="space-y-3">
          {FLIGHTS_FAQS.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-2xl border border-slate-200 overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? '' : faq.id)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 bg-slate-50/70 hover:bg-slate-100/80 transition-colors"
                >
                  <span className="text-sm md:text-base font-extrabold text-slate-900">
                    {faq.question[activeLocale]}
                  </span>
                  <FaChevronDown
                    size={12}
                    className={`shrink-0 text-slate-500 transition-transform ${
                      isOpen ? 'rotate-180 text-cyan-700' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 py-4 bg-white text-sm text-slate-700 leading-relaxed border-t border-slate-100">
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
