"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import {
  FaArrowDown,
  FaBus,
  FaCarSide,
  FaCompass,
  FaExternalLinkAlt,
  FaInfoCircle,
  FaParking,
  FaPlane,
  FaRegBuilding,
  FaRoute,
  FaTaxi,
} from 'react-icons/fa';
import { OFFICIAL_AIRPORT_LINKS, type LocaleCode } from '@/lib/airport-dlm';

export type SchematicZoneId =
  | 'bus_bay'
  | 't2'
  | 'walkway'
  | 't1'
  | 'taxi_rank'
  | 'rentals_parking';

interface SchematicZoneInfo {
  id: SchematicZoneId;
  badge: Record<LocaleCode, string>;
  title: Record<LocaleCode, string>;
  summary: Record<LocaleCode, string>;
  bullets: Record<LocaleCode, string[]>;
  accentClass: string;
}

const SCHEMATIC_ZONES: SchematicZoneInfo[] = [
  {
    id: 'bus_bay',
    badge: {
      ru: 'Главный ответ туристам · Перрон №1',
      en: 'Top Passenger Question · Bus Bays',
      de: 'Wichtigste Frage · Busbahnsteig',
      tr: 'En Çok Sorulan Nokta · Otobüs Peronu',
    },
    title: {
      ru: 'Откуда уходят автобусы MUTTAŞ и HAVAŞ (перед выходом T1)',
      en: 'Where MUTTAŞ & HAVAŞ Airport Coaches Depart (Outside T1)',
      de: 'Abfahrt der MUTTAŞ- & HAVAŞ-Busse (direkt vor T1)',
      tr: 'MUTTAŞ ve HAVAŞ Otobüslerinin Kalkış Noktası (T1 Önü)',
    },
    summary: {
      ru: 'Большие муниципальные и шаттл-автобусы стоят прямо напротив выхода из Внутреннего терминала T1. Если вы прилетели международным рейсом в T2 — выйдите из дверей зала прилёта, поверните НАПРАВО и пройдите 3–5 минут (300 м) по ровному крытому тротуару вдоль фасада.',
      en: 'Full-size MUTTAŞ & HAVAŞ coaches park right outside Domestic Terminal T1. Landing internationally at T2? Step out of Arrivals, turn RIGHT, and walk 3–5 minutes (300 m) along the flat covered sidewalk.',
      de: 'Die Reisebusse von MUTTAŞ & HAVAŞ halten direkt vor dem Inlandsterminal T1. Bei Ankunft im T2 treten Sie aus dem Ausgang, biegen RECHTS ab und gehen 3–5 Min. (300 m) auf dem ebenen Gehweg entlang.',
      tr: 'Büyük MUTTAŞ ve HAVAŞ otobüsleri İç Hatlar Terminali (T1) çıkış kapısının hemen önünde bekler. Dış Hatlar T2’den çıktıysanız SAĞA dönüp düz kaldırımdan 3–5 dakika (300 m) yürümeniz yeterlidir.',
    },
    bullets: {
      ru: [
        'Восток → Фетхие (Otogar): 360 ₺ · Гёджек (трасса D400): 260 ₺ (~45–55 мин)',
        'Запад → Мармарис (Otogar): 500 ₺ · Кёйджегиз: 320 ₺ · Ортаджа: 260 ₺ (~75–90 мин)',
        'Обычные городские долмуши на территорию терминала НЕ заезжают — пересадка на них на автовокзалах (Otogar)',
        'Отправление через 20–25 мин после посадки внутренних рейсов; оплата при посадке картой или лирами',
      ],
      en: [
        'Eastbound → Fethiye (Otogar): 360 ₺ · Göcek (D400 stop): 260 ₺ (~45–55 min)',
        'Westbound → Marmaris (Otogar): 500 ₺ · Köyceğiz: 320 ₺ · Ortaca: 260 ₺ (~75–90 min)',
        'Regular city dolmuş vans do NOT enter the terminal — connect to them at Fethiye, Marmaris, or Ortaca Otogar',
        'Coaches leave ~20–25 min after domestic flight arrivals; pay onboard by card or TRY cash',
      ],
      de: [
        'Ostroute → Fethiye (Otogar): 360 ₺ · Göcek (D400): 260 ₺ (~45–55 Min.)',
        'Westroute → Marmaris (Otogar): 500 ₺ · Köyceğiz: 320 ₺ · Ortaca: 260 ₺ (~75–90 Min.)',
        'Normale Dolmuş-Kleinbusse fahren NICHT ans Terminal — Umstieg am jeweiligen Otogar',
        'Abfahrt ca. 20–25 Min. nach Inlandslandungen; Zahlung beim Einstieg per Karte oder Bar (TL)',
      ],
      tr: [
        'Doğu Hattı → Fethiye Otogar: 360 ₺ · Göcek (D400 kavşağı): 260 ₺ (~45–55 dk)',
        'Batı Hattı → Marmaris Otogar: 500 ₺ · Köyceğiz: 320 ₺ · Ortaca: 260 ₺ (~75–90 dk)',
        'Şehir içi dolmuşlar havalimanı içine GİRMEZ — Fethiye, Marmaris veya Ortaca otogarında aktarma yapılır',
        'İç hat uçaklarının inişinden ~20–25 dk sonra kalkar; binişte kart veya nakit TL geçerlidir',
      ],
    },
    accentClass: 'border-emerald-300 bg-emerald-50/70 text-emerald-950',
  },
  {
    id: 't2',
    badge: {
      ru: 'Международный терминал · 2018',
      en: 'International Terminal · 2018',
      de: 'Internationales Terminal · 2018',
      tr: 'Dış Hatlar Terminali · 2018',
    },
    title: {
      ru: 'Терминал 2 (T2): выход с международных рейсов',
      en: 'Terminal 2 (T2): International Arrivals Exit',
      de: 'Terminal 2 (T2): Ausgang Auslandsflüge',
      tr: 'Terminal 2 (T2): Dış Hatlar Geliş Çıkışı',
    },
    summary: {
      ru: 'Сюда прилетают все международные и чартерные рейсы. На 1-м уровне — паспортный контроль, выдача багажа, белые киоски Wi-Fi (240 мин бесплатно без SMS), стойки автопроката и обменники.',
      en: 'Handles all international & charter flights. Ground level houses passport control, baggage belts, white passport-scan Wi-Fi kiosks (240 min free), car rental desks, and currency booths.',
      de: 'Hier landen alle internationalen und Charterflüge. Im Erdgeschoss: Passkontrolle, Gepäckbänder, weiße WLAN-Kioske (240 Min. gratis), Mietwagen und Wechselstuben.',
      tr: 'Tüm dış hat ve charter uçuşları buraya iner. Giriş katında pasaport, bagaj bantları, pasaportla şifre veren ücretsiz Wi-Fi kioskları (240 dk), araç kiralama ve döviz ofisleri yer alır.',
    },
    bullets: {
      ru: [
        'Прямо у дверей выхода из T2 — стоянка жёлтых такси и встречающие трансферов с табличками',
        'К автобусам MUTTAŞ и HAVAŞ — поверните НАПРАВО и идите по тротуару вдоль фасада к T1 (3–5 мин)',
        'Верхние этажи T2 — зона вылета, стойки регистрации, Tax Free таможня и Duty Free',
      ],
      en: [
        'Right outside T2 doors: yellow cooperative taxis and pre-booked transfer meet & greet',
        'For MUTTAŞ & HAVAŞ buses: turn RIGHT outside T2 and walk 3–5 min along the walkway to T1',
        'Upper levels of T2 house departures check-in, Customs Tax Free validation, and Duty Free',
      ],
      de: [
        'Direkt vor der Tür von T2: gelbe Taxis und Abholer mit Namensschildern',
        'Zu den Bussen von MUTTAŞ & HAVAŞ: vor T2 RECHTS abbiegen und 3–5 Min. zu T1 gehen',
        'Obere Ebenen von T2: Check-in, Tax-Free-Zollstempel und Duty-Free',
      ],
      tr: [
        'T2 çıkış kapısının hemen önünde sarı taksiler ve transfer karşılamacıları bekler',
        'MUTTAŞ ve HAVAŞ otobüsleri için çıkıştan SAĞA dönüp T1 yönüne 3–5 dk yürüyün',
        'T2 üst katlarında giden yolcu check-in, Tax Free gümrük onay ofisi ve Duty Free bulunur',
      ],
    },
    accentClass: 'border-sky-300 bg-sky-50/70 text-sky-950',
  },
  {
    id: 'walkway',
    badge: {
      ru: '300 метров · 3–5 мин пешком',
      en: '300 meters · 3–5 min walk',
      de: '300 Meter · 3–5 Min. zu Fuß',
      tr: '300 metre · 3–5 dk yürüme',
    },
    title: {
      ru: 'Крытый переход между T2 и T1 (ровный тротуар)',
      en: 'Covered Walkway Connecting T2 ↔ T1 (Step-Free)',
      de: 'Überdachter Gehweg zwischen T2 ↔ T1 (stufenlos)',
      tr: 'T2 ↔ T1 Arası Düz ve Üstü Kapalı Yaya Yolu',
    },
    summary: {
      ru: 'Два терминала стоят рядом на одном уровне; между ними — малый корпус CIP/General Aviation и широкая пешеходная дорожка без лестниц. Удобно катить чемоданы и коляски.',
      en: 'Both terminals stand side by side on flat ground with the small CIP/VIP pavilion in between. Smooth pavement with zero stairs makes rolling suitcases or strollers effortless.',
      de: 'Beide Terminals liegen auf einer Ebene nebeneinander (dazwischen das kleine CIP-Gebäude). Stufenloser Gehweg — bequem mit Koffern und Buggy.',
      tr: 'İki terminal yan yana düz bir hat üzerindedir; aralarında küçük CIP/VIP binası bulunur. Basamaksız kaldırım sayesinde valiz ve pusetle geçiş çok kolaydır.',
    },
    bullets: {
      ru: [
        'Ориентир при выходе из T2: повернуть направо, идти вдоль зелёных указателей «Domestic Terminal / Havaş / Muttaş»',
        'При пересадке с международного рейса на внутренний (раздельные билеты) закладывайте минимум 2 часа',
      ],
      en: [
        'Leaving T2 Arrivals: turn right and follow signs reading "Domestic Terminal / Havaş / Muttaş"',
        'Allow at least 2 hours when self-connecting on separate international + domestic tickets',
      ],
      de: [
        'Am Ausgang T2 rechts halten und der Beschilderung „Domestic Terminal / Havaş / Muttaş“ folgen',
        'Bei getrennten Tickets für den Umstieg mindestens 2 Stunden Puffer einplanen',
      ],
      tr: [
        'T2 çıkışında sağa dönün ve “İç Hatlar / Havaş / Muttaş” tabelalarını takip edin',
        'Ayrı biletlerle dış hat–iç hat aktarmasında en az 2 saat süre bırakın',
      ],
    },
    accentClass: 'border-cyan-300 bg-cyan-50/70 text-cyan-950',
  },
  {
    id: 't1',
    badge: {
      ru: 'Внутренний терминал · Круглый год',
      en: 'Domestic Terminal · Year-Round',
      de: 'Inlandsterminal · Ganzjährig',
      tr: 'İç Hatlar Terminali · Tüm Yıl',
    },
    title: {
      ru: 'Терминал 1 (T1): рейсы по Турции (Стамбул / Анкара)',
      en: 'Terminal 1 (T1): Domestic Flights (Istanbul / Ankara)',
      de: 'Terminal 1 (T1): Inlandsflüge (Istanbul / Ankara)',
      tr: 'Terminal 1 (T1): Türkiye İçi Uçuşlar (İstanbul / Ankara)',
    },
    summary: {
      ru: 'Через T1 весь год летают Turkish Airlines (IST), Pegasus и AJet (SAW, ESB). Выход из самолёта к багажу и автобусам занимает всего 10–15 минут.',
      en: 'Operates 12 months a year for Turkish Airlines (IST), Pegasus, and AJet (SAW, ESB). Baggage claim to the bus bay outside takes just 10–15 minutes.',
      de: 'Ganzjährig für Turkish Airlines (IST), Pegasus und AJet (SAW, ESB). Vom Flugzeug bis zur Bushaltestelle dauert es meist nur 10–15 Minuten.',
      tr: 'Türk Hava Yolları (IST), Pegasus ve AJet (SAW, ESB) yıl boyu buradan uçar. İnişten otobüs durağına çıkış sadece 10–15 dakika sürer.',
    },
    bullets: {
      ru: [
        'Именно под расписание прилётов в T1 синхронизированы все рейсы автобусов Muttaş и Havaş',
        'Если вы возвращаетесь в аэропорт на шаттле из Фетхие или Мармариса — автобус высадит вас здесь же, а к T2 нужно пройти 3–5 мин налево',
      ],
      en: [
        'All Muttaş & Havaş airport coaches synchronize their departures specifically to T1 domestic arrivals',
        'Returning to DLM by bus from Fethiye/Marmaris drops you at T1 — walk 3–5 min left along the curb for international T2',
      ],
      de: [
        'Alle Muttaş- & Havaş-Busse richten sich nach den Inlandsankünften in T1',
        'Bei der Rückfahrt mit dem Bus zum DLM steigen Sie an T1 aus — für Abflüge ab T2 einfach 3–5 Min. nach links gehen',
      ],
      tr: [
        'Tüm Muttaş ve Havaş seferleri T1 iç hat uçuş saatlerine göre koordine edilir',
        'Fethiye/Marmaris’ten servisle havalimanına dönerken T1 önünde inersiniz; Dış Hatlar T2 için sola doğru 3–5 dk yürünür',
      ],
    },
    accentClass: 'border-slate-300 bg-slate-100/80 text-slate-900',
  },
  {
    id: 'taxi_rank',
    badge: {
      ru: 'Стоянка 24/7 у обоих выходов',
      en: '24/7 Rank Outside Both Exits',
      de: '24/7 Stand vor beiden Ausgängen',
      tr: 'Her İki Çıkışta 7/24 Durak',
    },
    title: {
      ru: 'Жёлтые такси кооператива DLM и стенд тарифов',
      en: 'Official DLM Taxi Cooperative Rank & Tariff Signboard',
      de: 'Offizieller Taxistand & Festpreis-Tafel',
      tr: 'Resmi DLM Taksi Kooperatifi ve Fiyat Panosu',
    },
    summary: {
      ru: 'Жёлтые машины дежурят круглосуточно сразу на первой линии у выходов T2 и T1. Рядом стоит большой стенд с фиксированными ценами кооператива за машину в лирах, евро, фунтах и долларах.',
      en: 'Yellow cooperative cabs wait 24/7 right on the curb outside both T2 and T1 exits, beside a large official signboard listing fixed vehicle rates in TRY, EUR, GBP & USD.',
      de: 'Gelbe Taxis stehen rund um die Uhr direkt vor T2 und T1 neben einer großen Preistafel mit Festpreisen pro Fahrzeug (TL, EUR, GBP, USD).',
      tr: 'Sarı taksiler T2 ve T1 çıkış kapılarının hemen önündeki ilk şeritte 7/24 hazır bekler; yanında TL, EUR, GBP ve USD cinsinden resmi sabit fiyat panosu bulunur.',
    },
    bullets: {
      ru: [
        'Тарифы на стенде указаны ЗА ВСЮ МАШИНУ, ночной наценки нет',
        'Для коротких поездок по городу/округе действует счётчик UKOME',
        'Ознакомьтесь с полным прайс-листом ниже, чтобы заранее знать реальную цену',
      ],
      en: [
        'Board rates are PER VEHICLE with no hidden night surcharge',
        'Short local hops around Dalaman run on the regional UKOME meter',
        'Check the complete cooperative rate table right below before stepping out',
      ],
      de: [
        'Tafelpreise gelten PRO FAHRZEUG ohne Nachtzuschlag',
        'Kurzstrecken innerhalb Dalamans laufen nach UKOME-Taxameter',
        'Alle aktuellen Festpreise finden Sie direkt in der Tabelle weiter unten',
      ],
      tr: [
        'Pano ücretleri ARAÇ BAŞIDIR; gece ek tarifesi uygulanmaz',
        'Kısa mesafe ilçe içi yolculuklarda UKOME taksimetresi açılır',
        'Güncel kooperatif fiyat listesini hemen aşağıdaki tablodan inceleyebilirsiniz',
      ],
    },
    accentClass: 'border-amber-300 bg-amber-50/75 text-amber-950',
  },
  {
    id: 'rentals_parking',
    badge: {
      ru: 'Парковка YDA · Выезд на D400',
      en: 'YDA Parking · D400 Approach',
      de: 'Parkplatz YDA · Ausfahrt D400',
      tr: 'YDA Otopark · D400 Çıkışı',
    },
    title: {
      ru: 'Выдача прокатных авто, парковка и выезд на трассу D400',
      en: 'Car Rental Handover, YDA Parking & D400 Highway Exit',
      de: 'Mietwagen, Parkplatz YDA & Ausfahrt auf die D400',
      tr: 'Araç Kiralama Teslimatı, Otopark ve D400 Bağlantısı',
    },
    summary: {
      ru: 'Напротив терминалов — парковка YDA (24/7) и стоянка выдачи/возврата арендных автомобилей. До прибрежной магистрали D400 — 6 км по прямой дороге с АЗС перед аэропортом.',
      en: 'Directly opposite the terminal front sit the 24/7 YDA parking lot and rental handover bays. A straight 6 km boulevard leads to the D400 highway (with fuel stations right before drop-off).',
      de: 'Gegenüber den Terminals liegen der 24/7-Parkplatz und die Mietwagen-Übergabe. Nach 6 km erreichen Sie die Küstenstraße D400 (Tankstellen kurz vor Rückgabe).',
      tr: 'Terminal önünün hemen karşısında 7/24 açık YDA otoparkı ve kiralık araç teslim alanları bulunur. 6 km’lik bulvar sonunda D400 ana yoluna bağlanılır.',
    },
    bullets: {
      ru: [
        'На развязке D400: НАЛЕВО → Дальян, Мармарис, Датча · НАПРАВО → тоннель Гёджек (75 ₺), Фетхие, Каш',
        'Перед сдачей машины удобнее всего заправиться на АЗС за 5 минут до въезда на парковку',
      ],
      en: [
        'At D400 junction: LEFT → Dalyan, Marmaris, Datça · RIGHT → Göcek Tunnel (75 ₺), Fethiye, Kaş',
        'Top up your rental tank at the fuel stations along Kenan Evren Blvd 5 min before drop-off',
      ],
      de: [
        'An der D400: LINKS → Dalyan, Marmaris, Datça · RECHTS → Göcek-Tunnel (75 ₺), Fethiye, Kaş',
        'Vor der Rückgabe an den Tankstellen entlang der Zufahrt volltanken',
      ],
      tr: [
        'D400 kavşağında: SOLA → Dalyan, Marmaris, Datça · SAĞA → Göcek Tüneli (75 ₺), Fethiye, Kaş',
        'Aracı teslim etmeden 5 dk önce bulvar üzerindeki akaryakıt istasyonlarında yakıt alabilirsiniz',
      ],
    },
    accentClass: 'border-violet-300 bg-violet-50/70 text-violet-950',
  },
];

const UI_TEXT: Record<
  LocaleCode,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    svgWestD400: string;
    svgEastD400: string;
    svgParking: string;
    svgBusBayTitle: string;
    svgBusBaySub: string;
    svgTaxiT2: string;
    svgTaxiT1: string;
    svgWalkway: string;
    svgT2Title: string;
    svgT2Sub: string;
    svgT1Title: string;
    svgT1Sub: string;
    svgCip: string;
    svgApron: string;
    svgStartHere: string;
    btnToTaxiPrices: string;
    btnToPublicGuide: string;
    btnOfficial3dMap: string;
  }
> = {
  ru: {
    eyebrow: 'ВИЗУАЛЬНАЯ СХЕМА АЭРОПОРТА ДАЛАМАН (DLM)',
    title: 'Схема терминалов: откуда уходят автобусы, где такси и прокат',
    subtitle:
      'Главное правило после прилёта в международный терминал T2: выйдите на улицу и поверните НАПРАВО — через 3–5 минут ходьбы вдоль фасада у входа T1 стоит перрон автобусов MUTTAŞ и HAVAŞ. Нажмите на любую зону схемы для деталей.',
    svgWestD400: '← На трассу D400: Дальян · Мармарис · Датча (6 км)',
    svgEastD400: 'На трассу D400: Тоннель Гёджек (75 ₺) · Фетхие · Каш →',
    svgParking: 'ПАРКОВКА YDA (P) И ВЫДАЧА АВТО · 24/7',
    svgBusBayTitle: '🚌 ПЕРРОН АВТОБУСОВ MUTTAŞ и HAVAŞ',
    svgBusBaySub: 'Фетхие 360 ₺ · Гёджек 260 ₺ · Мармарис 500 ₺ · Ортаджа 260 ₺',
    svgTaxiT2: '🚕 Такси T2 + Стенд цен',
    svgTaxiT1: '🚕 Такси T1',
    svgWalkway: 'Крытый тротуар 300 м · 3–5 мин направо →',
    svgT2Title: 'ТЕРМИНАЛ 2 (T2)',
    svgT2Sub: 'Международный · Прилёт и Вылет',
    svgT1Title: 'ТЕРМИНАЛ 1 (T1)',
    svgT1Sub: 'Внутренний · IST / SAW / ESB',
    svgCip: 'CIP / VIP',
    svgApron: 'ПЕРРОН САМОЛЁТОВ И ГЕЙТЫ (ВПП DLM / LTBS)',
    svgStartHere: 'ВЫХОД T2',
    btnToTaxiPrices: 'Прайс-лист такси ↓',
    btnToPublicGuide: 'Расписание и долмуши →',
    btnOfficial3dMap: '3D-план внутри терминалов YDA ↗',
  },
  en: {
    eyebrow: 'DALAMAN AIRPORT (DLM) TERMINAL & TRANSIT SCHEMATIC',
    title: 'Where Buses Depart, Where Taxis Wait & T2 → T1 Walk',
    subtitle:
      'Key rule after international landing at T2: exit curbside and turn RIGHT — walk 3–5 minutes (300 m) along the covered front sidewalk to reach the MUTTAŞ & HAVAŞ coach bays right outside Domestic T1. Click any zone below.',
    svgWestD400: '← D400 Highway: Dalyan · Marmaris · Datça (6 km)',
    svgEastD400: 'D400 Highway: Göcek Tunnel (75 ₺) · Fethiye · Kaş →',
    svgParking: 'YDA AIRPORT PARKING (P) & CAR RENTAL HANDOVER · 24/7',
    svgBusBayTitle: '🚌 MUTTAŞ & HAVAŞ BUS BAYS',
    svgBusBaySub: 'Fethiye 360 ₺ · Göcek 260 ₺ · Marmaris 500 ₺ · Ortaca 260 ₺',
    svgTaxiT2: '🚕 T2 Taxi + Rate Board',
    svgTaxiT1: '🚕 T1 Taxi',
    svgWalkway: 'Covered Walkway 300 m · 3–5 min RIGHT →',
    svgT2Title: 'TERMINAL 2 (T2)',
    svgT2Sub: 'International · Arrivals & Departures',
    svgT1Title: 'TERMINAL 1 (T1)',
    svgT1Sub: 'Domestic · IST / SAW / ESB',
    svgCip: 'CIP / VIP',
    svgApron: 'AIRCRAFT APRON & GATES (DLM / LTBS)',
    svgStartHere: 'T2 EXIT',
    btnToTaxiPrices: 'Official Taxi Price List ↓',
    btnToPublicGuide: 'Buses & Dolmuş Guide →',
    btnOfficial3dMap: 'YDA Indoor 3D Terminal Map ↗',
  },
  de: {
    eyebrow: 'LAGEPLAN FLUGHAFEN DALAMAN (DLM)',
    title: 'Wo die Busse abfahren, wo Taxis warten & Fußweg T2 → T1',
    subtitle:
      'Wichtigste Regel nach der Landung in T2: vor dem Ausgang RECHTS abbiegen — in 3–5 Min. (300 m) erreichen Sie auf dem ebenen Gehweg die Busbuchten von MUTTAŞ & HAVAŞ direkt vor dem Inlandsterminal T1.',
    svgWestD400: '← Richtung D400: Dalyan · Marmaris · Datça (6 km)',
    svgEastD400: 'Richtung D400: Göcek-Tunnel (75 ₺) · Fethiye · Kaş →',
    svgParking: 'YDA PARKPLATZ (P) & MIETWAGEN-ÜBERGABE · 24/7',
    svgBusBayTitle: '🚌 MUTTAŞ & HAVAŞ BUSBAY',
    svgBusBaySub: 'Fethiye 360 ₺ · Göcek 260 ₺ · Marmaris 500 ₺ · Ortaca 260 ₺',
    svgTaxiT2: '🚕 T2 Taxi + Preistafel',
    svgTaxiT1: '🚕 T1 Taxi',
    svgWalkway: 'Überdachter Gehweg 300 m · 3–5 Min. RECHTS →',
    svgT2Title: 'TERMINAL 2 (T2)',
    svgT2Sub: 'International · Ankunft & Abflug',
    svgT1Title: 'TERMINAL 1 (T1)',
    svgT1Sub: 'Inland · IST / SAW / ESB',
    svgCip: 'CIP / VIP',
    svgApron: 'VORFELD & FLUGZEUGPOSITIONEN (DLM)',
    svgStartHere: 'AUSGANG T2',
    btnToTaxiPrices: 'Taxi-Preisliste ↓',
    btnToPublicGuide: 'Bus- & Dolmuş-Guide →',
    btnOfficial3dMap: 'Offizielle 3D-Innenkarte YDA ↗',
  },
  tr: {
    eyebrow: 'DALAMAN HAVALİMANI (DLM) YERLEŞİM ŞEMASI',
    title: 'Otobüsler Nereden Kalkar, Taksiler ve T2 → T1 Geçişi',
    subtitle:
      'Dış Hatlar (T2) geliş kapısından çıktıktan sonra SAĞA dönün — bina önündeki düz ve üstü kapalı kaldırımdan 3–5 dakika (300 m) yürüdüğünüzde İç Hatlar (T1) önündeki MUTTAŞ ve HAVAŞ peronlarına ulaşırsınız.',
    svgWestD400: '← D400 Ana Yolu: Dalyan · Marmaris · Datça (6 km)',
    svgEastD400: 'D400 Ana Yolu: Göcek Tüneli (75 ₺) · Fethiye · Kaş →',
    svgParking: 'YDA OTOPARK (P) VE ARAÇ KİRALAMA TESLİM ALANI · 7/24',
    svgBusBayTitle: '🚌 MUTTAŞ & HAVAŞ OTOBÜS PERONU',
    svgBusBaySub: 'Fethiye 360 ₺ · Göcek 260 ₺ · Marmaris 500 ₺ · Ortaca 260 ₺',
    svgTaxiT2: '🚕 T2 Taksi + Pano',
    svgTaxiT1: '🚕 T1 Taksi',
    svgWalkway: 'Üstü Kapalı Yürüyüş Yolu 300 m · 3–5 dk SAĞA →',
    svgT2Title: 'TERMİNAL 2 (T2)',
    svgT2Sub: 'Dış Hatlar · Geliş & Gidiş',
    svgT1Title: 'TERMİNAL 1 (T1)',
    svgT1Sub: 'İç Hatlar · IST / SAW / ESB',
    svgCip: 'CIP / VIP',
    svgApron: 'APRON VE UÇAK PARK ALANLARI (DLM)',
    svgStartHere: 'T2 ÇIKIŞ',
    btnToTaxiPrices: 'Güncel Taksi Tarifesi ↓',
    btnToPublicGuide: 'Otobüs & Dolmuş Rehberi →',
    btnOfficial3dMap: 'Resmi YDA 3D Terminal Planı ↗',
  },
};

export default function AirportTerminalSchematic({ locale }: { locale: LocaleCode }) {
  const [activeZone, setActiveZone] = useState<SchematicZoneId>('bus_bay');
  const t = UI_TEXT[locale] || UI_TEXT.en;
  const selected = SCHEMATIC_ZONES.find((z) => z.id === activeZone) || SCHEMATIC_ZONES[0];

  const getZoneIcon = (id: SchematicZoneId) => {
    switch (id) {
      case 'bus_bay':
        return <FaBus size={13} />;
      case 't2':
      case 't1':
        return <FaRegBuilding size={13} />;
      case 'walkway':
        return <FaRoute size={13} />;
      case 'taxi_rank':
        return <FaTaxi size={13} />;
      case 'rentals_parking':
        return <FaParking size={13} />;
    }
  };

  return (
    <section
      id="terminal-schematic"
      className="scroll-mt-24 bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-700 block">
            {t.eyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.title}
          </h2>
          <p className="text-sm text-slate-600 max-w-4xl leading-relaxed">{t.subtitle}</p>
        </div>

        <a
          href={OFFICIAL_AIRPORT_LINKS.ydaTerminalMap}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 text-xs font-extrabold flex-shrink-0 transition-colors"
        >
          <FaCompass size={12} className="text-cyan-600" />
          <span>{t.btnOfficial3dMap}</span>
        </a>
      </div>

      {/* Zone Quick Selector Pills */}
      <div className="flex flex-wrap gap-2">
        {SCHEMATIC_ZONES.map((z) => {
          const isActive = z.id === activeZone;
          return (
            <button
              key={z.id}
              type="button"
              onClick={() => setActiveZone(z.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all ${
                isActive
                  ? z.id === 'bus_bay'
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                    : 'bg-slate-900 text-white border-slate-900 shadow-sm'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {getZoneIcon(z.id)}
              <span>{z.badge[locale]}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        {/* Interactive Top-Down SVG Schematic */}
        <div className="xl:col-span-7 bg-slate-950 rounded-2xl p-3 sm:p-4 border border-slate-800 shadow-inner flex flex-col justify-between">
          <svg
            viewBox="0 0 920 470"
            className="w-full h-auto select-none"
            role="img"
            aria-label={t.title}
          >
            <defs>
              <pattern id="dlmGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path
                  d="M 24 0 L 0 0 0 24"
                  fill="none"
                  stroke="rgba(148,163,184,0.08)"
                  strokeWidth="1"
                />
              </pattern>
              <marker
                id="walkArrow"
                markerWidth="8"
                markerHeight="8"
                refX="6"
                refY="4"
                orient="auto"
              >
                <path d="M0,0 L8,4 L0,8 Z" fill="#34d399" />
              </marker>
            </defs>

            <rect width="920" height="470" rx="16" fill="#0f172a" />
            <rect width="920" height="470" rx="16" fill="url(#dlmGrid)" />

            {/* Top Highway D400 Bar */}
            <rect x="20" y="16" width="880" height="34" rx="10" fill="#1e293b" stroke="#334155" />
            <text x="36" y="37" fill="#38bdf8" fontSize="11.5" fontWeight="800">
              {t.svgWestD400}
            </text>
            <text x="884" y="37" fill="#fbbf24" fontSize="11.5" fontWeight="800" textAnchor="end">
              {t.svgEastD400}
            </text>

            {/* Parking & Rentals Zone */}
            <g
              onClick={() => setActiveZone('rentals_parking')}
              className="cursor-pointer"
            >
              <rect
                x="20"
                y="64"
                width="880"
                height="58"
                rx="12"
                fill={activeZone === 'rentals_parking' ? '#4c1d95' : '#1e1b4b'}
                stroke={activeZone === 'rentals_parking' ? '#c4b5fd' : '#4338ca'}
                strokeWidth={activeZone === 'rentals_parking' ? '2.5' : '1.5'}
              />
              <text
                x="460"
                y="98"
                fill="#ede9fe"
                fontSize="13"
                fontWeight="800"
                textAnchor="middle"
              >
                {t.svgParking}
              </text>
            </g>

            {/* Airport Forecourt Road */}
            <rect x="20" y="132" width="880" height="106" rx="12" fill="#1e293b" opacity="0.65" />

            {/* T2 Taxi Rank */}
            <g onClick={() => setActiveZone('taxi_rank')} className="cursor-pointer">
              <rect
                x="42"
                y="148"
                width="260"
                height="44"
                rx="10"
                fill={activeZone === 'taxi_rank' ? '#d97706' : '#78350f'}
                stroke={activeZone === 'taxi_rank' ? '#fde68a' : '#f59e0b'}
                strokeWidth={activeZone === 'taxi_rank' ? '2.5' : '1.5'}
              />
              <text
                x="172"
                y="175"
                fill="#fef3c7"
                fontSize="12.5"
                fontWeight="800"
                textAnchor="middle"
              >
                {t.svgTaxiT2}
              </text>
            </g>

            {/* T1 Taxi Rank */}
            <g onClick={() => setActiveZone('taxi_rank')} className="cursor-pointer">
              <rect
                x="768"
                y="148"
                width="118"
                height="44"
                rx="10"
                fill={activeZone === 'taxi_rank' ? '#d97706' : '#78350f'}
                stroke={activeZone === 'taxi_rank' ? '#fde68a' : '#f59e0b'}
                strokeWidth={activeZone === 'taxi_rank' ? '2.5' : '1.5'}
              />
              <text
                x="827"
                y="175"
                fill="#fef3c7"
                fontSize="12"
                fontWeight="800"
                textAnchor="middle"
              >
                {t.svgTaxiT1}
              </text>
            </g>

            {/* HIGHLIGHTED MUTTAS / HAVAS BUS BAY OUTSIDE T1 */}
            <g onClick={() => setActiveZone('bus_bay')} className="cursor-pointer">
              <rect
                x="530"
                y="144"
                width="226"
                height="86"
                rx="14"
                fill={activeZone === 'bus_bay' ? '#047857' : '#065f46'}
                stroke={activeZone === 'bus_bay' ? '#6ee7b7' : '#10b981'}
                strokeWidth={activeZone === 'bus_bay' ? '3' : '2'}
              />
              <text
                x="643"
                y="174"
                fill="#ffffff"
                fontSize="12"
                fontWeight="900"
                textAnchor="middle"
              >
                {t.svgBusBayTitle}
              </text>
              <text
                x="643"
                y="194"
                fill="#d1fae5"
                fontSize="9.8"
                fontWeight="700"
                textAnchor="middle"
              >
                Fethiye 360₺ · Göcek 260₺
              </text>
              <text
                x="643"
                y="211"
                fill="#d1fae5"
                fontSize="9.8"
                fontWeight="700"
                textAnchor="middle"
              >
                Marmaris 500₺ · Ortaca 260₺
              </text>
            </g>

            {/* Walkway T2 -> T1 Bus Bay */}
            <g onClick={() => setActiveZone('walkway')} className="cursor-pointer">
              <rect
                x="320"
                y="214"
                width="202"
                height="46"
                rx="10"
                fill={activeZone === 'walkway' ? '#0e7490' : '#0f172a'}
                stroke={activeZone === 'walkway' ? '#67e8f9' : '#22d3ee'}
                strokeWidth={activeZone === 'walkway' ? '2.5' : '1.5'}
                strokeDasharray="5 3"
              />
              <path
                d="M 276 264 L 276 238 L 520 238"
                fill="none"
                stroke="#34d399"
                strokeWidth="3.5"
                strokeDasharray="7 5"
                markerEnd="url(#walkArrow)"
              />
              <text
                x="421"
                y="233"
                fill="#cffafe"
                fontSize="10.2"
                fontWeight="800"
                textAnchor="middle"
              >
                {t.svgWalkway}
              </text>
            </g>

            {/* Terminal 2 Building (International) */}
            <g onClick={() => setActiveZone('t2')} className="cursor-pointer">
              <rect
                x="36"
                y="264"
                width="314"
                height="122"
                rx="16"
                fill={activeZone === 't2' ? '#0369a1' : '#0c4a6e'}
                stroke={activeZone === 't2' ? '#7dd3fc' : '#0284c7'}
                strokeWidth={activeZone === 't2' ? '3' : '2'}
              />
              <text
                x="193"
                y="314"
                fill="#ffffff"
                fontSize="19"
                fontWeight="900"
                textAnchor="middle"
              >
                {t.svgT2Title}
              </text>
              <text
                x="193"
                y="338"
                fill="#bae6fd"
                fontSize="12"
                fontWeight="700"
                textAnchor="middle"
              >
                {t.svgT2Sub}
              </text>
              <text
                x="193"
                y="362"
                fill="#e0f2fe"
                fontSize="10.5"
                fontWeight="600"
                textAnchor="middle"
              >
                Passport · Baggage · Wi-Fi Kiosk · Rentals
              </text>
              {/* T2 Exit Door Marker */}
              <rect x="220" y="254" width="96" height="22" rx="6" fill="#22d3ee" />
              <text
                x="268"
                y="269"
                fill="#082f49"
                fontSize="10.5"
                fontWeight="900"
                textAnchor="middle"
              >
                {t.svgStartHere}
              </text>
            </g>

            {/* Small CIP Pavilion between T2 & T1 */}
            <rect
              x="374"
              y="292"
              width="148"
              height="82"
              rx="12"
              fill="#1e293b"
              stroke="#475569"
              strokeWidth="1.5"
            />
            <text
              x="448"
              y="337"
              fill="#94a3b8"
              fontSize="12"
              fontWeight="800"
              textAnchor="middle"
            >
              {t.svgCip}
            </text>

            {/* Terminal 1 Building (Domestic) */}
            <g onClick={() => setActiveZone('t1')} className="cursor-pointer">
              <rect
                x="546"
                y="264"
                width="338"
                height="122"
                rx="16"
                fill={activeZone === 't1' ? '#334155' : '#1e293b'}
                stroke={activeZone === 't1' ? '#e2e8f0' : '#64748b'}
                strokeWidth={activeZone === 't1' ? '3' : '2'}
              />
              <text
                x="715"
                y="314"
                fill="#ffffff"
                fontSize="19"
                fontWeight="900"
                textAnchor="middle"
              >
                {t.svgT1Title}
              </text>
              <text
                x="715"
                y="338"
                fill="#cbd5e1"
                fontSize="12"
                fontWeight="700"
                textAnchor="middle"
              >
                {t.svgT1Sub}
              </text>
              <text
                x="715"
                y="362"
                fill="#94a3b8"
                fontSize="10.5"
                fontWeight="600"
                textAnchor="middle"
              >
                Turkish Airlines · Pegasus · AJet
              </text>
              {/* T1 Exit Door Marker */}
              <rect x="596" y="254" width="96" height="22" rx="6" fill="#34d399" />
              <text
                x="644"
                y="269"
                fill="#022c22"
                fontSize="10.5"
                fontWeight="900"
                textAnchor="middle"
              >
                T1 EXIT → 🚌
              </text>
            </g>

            {/* Aircraft Apron Footer */}
            <rect
              x="20"
              y="404"
              width="880"
              height="48"
              rx="12"
              fill="#020617"
              stroke="#1e293b"
            />
            <text
              x="460"
              y="433"
              fill="#64748b"
              fontSize="12"
              fontWeight="800"
              letterSpacing="1.5"
              textAnchor="middle"
            >
              ✈️ {t.svgApron} ✈️
            </text>
          </svg>
        </div>

        {/* Active Zone Details Card */}
        <div
          className={`xl:col-span-5 rounded-2xl border p-6 flex flex-col justify-between gap-5 ${selected.accentClass}`}
        >
          <div className="space-y-3.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-black/10 text-[11px] font-extrabold uppercase tracking-wider">
              {getZoneIcon(selected.id)}
              <span>{selected.badge[locale]}</span>
            </div>

            <h3 className="text-lg md:text-xl font-extrabold text-slate-900 leading-snug">
              {selected.title[locale]}
            </h3>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {selected.summary[locale]}
            </p>

            <ul className="space-y-2 pt-1">
              {selected.bullets[locale].map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs text-slate-800 leading-relaxed font-medium"
                >
                  <FaInfoCircle className="text-cyan-700 mt-0.5 flex-shrink-0" size={12} />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-2 pt-2 border-t border-black/10">
            <a
              href="#taxi-prices"
              className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors"
            >
              <FaTaxi size={11} />
              <span>{t.btnToTaxiPrices}</span>
            </a>
            <Link
              href={`/${locale}/articles/transport`}
              className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors"
            >
              <FaBus size={11} />
              <span>{t.btnToPublicGuide}</span>
            </Link>
            <a
              href={OFFICIAL_AIRPORT_LINKS.ydaTerminalMap}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <FaPlane size={10} />
              <span>{t.btnOfficial3dMap}</span>
              <FaExternalLinkAlt size={9} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
