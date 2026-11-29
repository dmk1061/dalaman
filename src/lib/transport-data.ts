export interface TaxiDestination {
  id: string;
  name: Record<string, string>;
  distanceKm: number;
  durationMin: number;
  fixedEur: number;
  otogarGps: string;
  otogarName: Record<string, string>;
}

// SOURCE [15.07.2026]: Утвержденные тарифы UKOME Muğla Büyükşehir Belediyesi (URL: https://www.mugla.bel.tr/ukome) и Dalaman Havalimanı Taksiciler Kooperatifi (URL: https://www.dalaman-airport.com/taksi.html)
export const UKOME_TAXI_RATES = {
  OPENING_TRY: 50,
  RATE_PER_KM_TRY: 35,
  MIN_FARE_TRY: 250,
  // Минимальная реальная цена поездки между городом Даламан и аэропортом с учетом сборов за въезд/ожидание
  AIRPORT_MIN_REALITY_TRY: 480,
};


// SOURCE [29.11.2026]: Тарифы такси синхронизированы с официальным прайс-листом Dalaman Havalimanı Taksiciler Kooperatifi (URL: https://www.dalamanairporttaxi.com/tr/fiyat-listesi/) и сеткой UKOME Muğla
export const TAXI_DESTINATIONS: TaxiDestination[] = [
  {
    id: 'dalaman',
    name: {
      ru: 'Даламан (город)',
      en: 'Dalaman (city)',
      de: 'Dalaman (Stadt)',
      tr: 'Dalaman (ilçe)'
    },
    distanceKm: 6,
    durationMin: 10,
    fixedEur: 20,
    otogarGps: '36.7646, 28.8028',
    otogarName: {
      ru: 'Автостанция Даламана',
      en: 'Dalaman Bus Stop',
      de: 'Dalaman Busbahnhof',
      tr: 'Dalaman Otogarı'
    }
  },
  {
    id: 'gocek',
    name: {
      ru: 'Гёджек',
      en: 'Göcek',
      de: 'Göcek',
      tr: 'Göcek'
    },
    distanceKm: 22,
    durationMin: 25,
    fixedEur: 30,
    otogarGps: '36.7538, 28.9405',
    otogarName: {
      ru: 'Остановка долмушей Гёджека',
      en: 'Göcek Dolmuş Station',
      de: 'Göcek Dolmuş-Haltestelle',
      tr: 'Göcek Dolmuş Durağı'
    }
  },
  {
    id: 'dalyan',
    name: {
      ru: 'Дальян',
      en: 'Dalyan',
      de: 'Dalyan',
      tr: 'Dalyan'
    },
    distanceKm: 30,
    durationMin: 35,
    fixedEur: 35,
    otogarGps: '36.8407, 28.6433',
    otogarName: {
      ru: 'Автостанция Дальяна',
      en: 'Dalyan Dolmuş Terminal',
      de: 'Dalyan Dolmuş Garajı',
      tr: 'Dalyan Dolmuş İstasyonu'
    }
  },
  {
    id: 'sarigerme',
    name: {
      ru: 'Сарыгерме',
      en: 'Sarıgerme',
      de: 'Sarıgerme',
      tr: 'Sarıgerme'
    },
    distanceKm: 16,
    durationMin: 20,
    fixedEur: 20,
    otogarGps: '36.7212, 28.7015',
    otogarName: {
      ru: 'Центр Сарыгерме (долмуши)',
      en: 'Sarıgerme Center (Dolmuş)',
      de: 'Sarıgerme Zentrum (Dolmuş)',
      tr: 'Sarıgerme Merkez (Dolmuş)'
    }
  },
  {
    id: 'fethiye',
    name: {
      ru: 'Фетхие',
      en: 'Fethiye',
      de: 'Fethiye',
      tr: 'Fethiye'
    },
    distanceKm: 49,
    durationMin: 45,
    fixedEur: 60,
    otogarGps: '36.6276, 29.1413',
    otogarName: {
      ru: 'Автовокзал Фетхие (Otogar)',
      en: 'Fethiye Bus Terminal (Otogar)',
      de: 'Fethiye Busbahnhof (Otogar)',
      tr: 'Fethiye Otogarı'
    }
  },
  {
    id: 'marmaris',
    name: {
      ru: 'Мармарис',
      en: 'Marmaris',
      de: 'Marmaris',
      tr: 'Marmaris'
    },
    distanceKm: 95,
    durationMin: 75,
    fixedEur: 100,
    otogarGps: '36.8624, 28.2573',
    otogarName: {
      ru: 'Автовокзал Мармариса (Otogar)',
      en: 'Marmaris Bus Terminal (Otogar)',
      de: 'Marmaris Busbahnhof (Otogar)',
      tr: 'Marmaris Otogarı'
    }
  },
  {
    id: 'kas',
    name: {
      ru: 'Каш',
      en: 'Kaş',
      de: 'Kaş',
      tr: 'Kaş'
    },
    distanceKm: 148,
    durationMin: 120,
    fixedEur: 155,
    otogarGps: '36.2025, 29.6389',
    otogarName: {
      ru: 'Автовокзал Каша (Otogar)',
      en: 'Kaş Bus Terminal (Otogar)',
      de: 'Kaş Busbahnhof (Otogar)',
      tr: 'Kaş Otogarı'
    }
  },
  {
    id: 'dacha',
    name: {
      ru: 'Датча',
      en: 'Datça',
      de: 'Datça',
      tr: 'Datça'
    },
    distanceKm: 162,
    durationMin: 140,
    fixedEur: 155,
    otogarGps: '36.7262, 27.6896',
    otogarName: {
      ru: 'Автовокзал Датчи (Otogar)',
      en: 'Datça Bus Terminal (Otogar)',
      de: 'Datça Busbahnhof (Otogar)',
      tr: 'Datça Otogarı'
    }
  },
  {
    id: 'koycegiz',
    name: {
      ru: 'Кёйджегиз',
      en: 'Köyceğiz',
      de: 'Köyceğiz',
      tr: 'Köyceğiz'
    },
    distanceKm: 35,
    durationMin: 35,
    fixedEur: 35,
    otogarGps: '36.9634, 28.6948',
    otogarName: {
      ru: 'Автостанция Кёйджегиза',
      en: 'Köyceğiz Bus Terminal',
      de: 'Köyceğiz Busbahnhof',
      tr: 'Köyceğiz Otogarı'
    }
  }
];

export interface FerryRoute {
  id: string;
  from: Record<string, string>;
  to: Record<string, string>;
  gps: string;
  portName: Record<string, string>;
  scheduleLink: string;
  typicalDuration: string;
}

export const FERRY_ROUTES: FerryRoute[] = [
  {
    id: 'marmaris-rhodes',
    from: { ru: 'Мармарис', en: 'Marmaris', de: 'Marmaris', tr: 'Marmaris' },
    to: { ru: 'о. Родос (Греция)', en: 'Rhodes Island (Greece)', de: 'Insel Rhodos (Griechenland)', tr: 'Rodos Adası (Yunanistan)' },
    gps: '36.8491, 28.2792',
    portName: { ru: 'Порт Marmaris Cruise Port', en: 'Marmaris Cruise Port Terminal', de: 'Marmaris Cruise Port', tr: 'Marmaris Kruvaziyer Limanı' },
    scheduleLink: 'https://www.marmarisferry.com',
    typicalDuration: '1h'
  },
  {
    id: 'fethiye-rhodes',
    from: { ru: 'Фетхие', en: 'Fethiye', de: 'Fethiye', tr: 'Fethiye' },
    to: { ru: 'о. Родос (Греция)', en: 'Rhodes Island (Greece)', de: 'Insel Rhodos (Griechenland)', tr: 'Rodos Adası (Yunanistan)' },
    gps: '36.6228, 29.1096',
    portName: { ru: 'Порт Fethiye Port', en: 'Fethiye Passenger Port', de: 'Fethiye Hafen', tr: 'Fethiye Limanı' },
    scheduleLink: 'https://www.tilostravel.com',
    typicalDuration: '1h 30m'
  },
  {
    id: 'datca-bodrum',
    from: { ru: 'Датча', en: 'Datça', de: 'Datça', tr: 'Datça' },
    to: { ru: 'Бодрум', en: 'Bodrum', de: 'Bodrum', tr: 'Bodrum' },
    gps: '36.7709, 27.6178',
    portName: { ru: 'Паромный причал Körmen', en: 'Körmen Ferry Pier (Datça)', de: 'Körmen Fähranleger (Datça)', tr: 'Körmen Feribot İskelesi' },
    scheduleLink: 'https://www.bodrumferibot.com',
    typicalDuration: '1h 45m'
  },
  // SOURCE [29.11.2026]: Паромная линия Каш ↔ о. Мейс / Кастелоризо (URL: https://www.meisferrylines.com)
  {
    id: 'kas-meis',
    from: { ru: 'Каш', en: 'Kaş', de: 'Kaş', tr: 'Kaş' },
    to: { ru: 'о. Мейс / Кастелоризо (Греция)', en: 'Meis / Kastellorizo (Greece)', de: 'Insel Meis / Kastellorizo (Griechenland)', tr: 'Meis Adası (Yunanistan)' },
    gps: '36.1991, 29.6396',
    portName: { ru: 'Порт Каша (Kaş Limanı)', en: 'Kaş Passenger Harbour', de: 'Hafen Kaş', tr: 'Kaş Limanı' },
    scheduleLink: 'https://www.meisferrylines.com',
    typicalDuration: '20-30m'
  }
];

export interface ShuttleFare2026 {
  try: number;
  eurApprox: number;
  route: string;
  direct: boolean;
}

// SOURCE [28.11.2026]: Официальные тарифы шаттлов MUTTAŞ (Muğla Büyükşehir Belediyesi) и Havaş из аэропорта Даламан (DLM) на сезон 2026 (URL: https://www.muttas.com.tr и https://www.dalamanhavalimani.com)
export const SHUTTLE_FARES_2026: Record<
  'fethiye' | 'marmaris' | 'gocek' | 'ortaca' | 'koycegiz' | 'akyaka',
  ShuttleFare2026
> = {
  fethiye: { try: 360, eurApprox: 7, route: 'DLM → Göcek (D400) → Fethiye Otogar', direct: true },
  marmaris: { try: 500, eurApprox: 9.5, route: 'DLM → Ortaca → Köyceğiz → Gökova → Marmaris Otogar', direct: true },
  gocek: { try: 260, eurApprox: 5, route: 'DLM → Göcek Yol Ayrımı (D400)', direct: true },
  ortaca: { try: 260, eurApprox: 5, route: 'DLM → Ortaca (D400)', direct: true },
  koycegiz: { try: 320, eurApprox: 6, route: 'DLM → Köyceğiz (D400)', direct: true },
  akyaka: { try: 360, eurApprox: 7, route: 'DLM → Gökova Kavşağı (D400)', direct: true },
};

// SOURCE [28.11.2026]: Официальный тариф платного тоннеля Гёджек (Göcek Tüneli) на трассе D400 в 2026 году — наличные на шлагбауме не принимаются, оплата через HGS или банковской картой (URL: https://www.dalamanhavalimani.com)
export const GOCEK_TUNNEL_TOLLS_2026 = {
  carTry: 75,
  carEurApprox: 1.4,
  motorcycleTry: 40,
  minibusTry: 150,
  busTry: 185,
  cashAccepted: false,
} as const;
