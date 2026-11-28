import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export type DlmFlightDirection = 'arrival' | 'departure';
export type DlmFlightTerminal = 'T1' | 'T2';
export type DlmFlightScope = 'domestic' | 'international';
export type DlmFlightStatusCode =
  | 'arrived'
  | 'departed'
  | 'completed'
  | 'checkin'
  | 'boarding'
  | 'gate_closed'
  | 'delayed'
  | 'cancelled'
  | 'last_call'
  | 'scheduled';

export interface NormalizedDlmFlight {
  id: string;
  flightDate: string;
  flightNumber: string;
  airlineCode: string;
  airlineName: string;
  direction: DlmFlightDirection;
  terminal: DlmFlightTerminal;
  scope: DlmFlightScope;
  destination: string;
  scheduled: string;
  estimated: string;
  checkin: string;
  gate: string;
  belt: string;
  statusCode: DlmFlightStatusCode;
  rawRemark: string;
}

export interface DlmFlightsApiResponse {
  live: boolean;
  updatedAt: string;
  sourceUrl: string;
  count: number;
  flights: NormalizedDlmFlight[];
}

interface RawYdaFlight {
  flightDate?: string;
  flightNumber?: string;
  airline?: string;
  type?: string;
  destination?: string;
  scheduled?: string;
  estimated?: string;
  checkin?: string;
  gate?: string;
  belt?: string;
  remark?: string;
}

const CACHE_TTL_MS = 90_000;
const OFFICIAL_API_URL = 'https://www.dalamanairport.aero/api/flights';
const OFFICIAL_BOARD_URL = 'https://www.dalamanairport.aero/en/flights';

const globalForDlm = globalThis as unknown as {
  __dlmFlightsCache?: {
    timestamp: number;
    payload: DlmFlightsApiResponse;
  };
};

// SOURCE [28.11.2026]: Справочник IATA-кодов авиакомпаний, выполняющих регулярные и чартерные рейсы в DLM (URL: https://www.dalamanairport.aero/en/flights)
const AIRLINE_NAMES: Record<string, string> = {
  TK: 'Turkish Airlines',
  PC: 'Pegasus Airlines',
  VF: 'AJet',
  XQ: 'SunExpress',
  U2: 'easyJet',
  EZY: 'easyJet',
  LS: 'Jet2.com',
  BY: 'TUI Airways',
  FR: 'Ryanair',
  W6: 'Wizz Air',
  W4: 'Wizz Air Malta',
  W9: 'Wizz Air UK',
  SU: 'Aeroflot',
  S7: 'S7 Airlines',
  DP: 'Pobeda',
  UT: 'UTair',
  N4: 'Nordwind Airlines',
  '2S': 'Southwind Airlines',
  XC: 'Corendon Airlines',
  CAI: 'Corendon Airlines',
  FH: 'Freebird Airlines',
  LH: 'Lufthansa',
  BA: 'British Airways',
  DE: 'Condor',
  EW: 'Eurowings',
  QS: 'Smartwings',
  HV: 'Transavia',
  OR: 'TUI fly Netherlands',
  TB: 'TUI fly Belgium',
  X3: 'TUI fly Deutschland',
  A3: 'Aegean Airlines',
  J2: 'AZAL Azerbaijan Airlines',
  KC: 'Air Astana',
};

const CITY_DISPLAY_OVERRIDES: Record<string, string> = {
  'SABIHA GOKCEN': 'Istanbul Sabiha Gökçen (SAW)',
  'SABİHA GOKCEN': 'Istanbul Sabiha Gökçen (SAW)',
  'SABİHA GÖKÇEN': 'Istanbul Sabiha Gökçen (SAW)',
  'ISTANBUL': 'Istanbul (IST)',
  'İSTANBUL': 'Istanbul (IST)',
  'CUKUROVA': 'Çukurova (COV)',
  'ÇUKUROVA': 'Çukurova (COV)',
  'ANKARA': 'Ankara Esenboğa (ESB)',
  'ESENBOGA': 'Ankara Esenboğa (ESB)',
  'IZMIR': 'İzmir (ADB)',
  'İZMİR': 'İzmir (ADB)',
  'ANTALYA': 'Antalya (AYT)',
  'GATWICK': 'London Gatwick (LGW)',
  'LONDON GATWICK': 'London Gatwick (LGW)',
  'STANSTED': 'London Stansted (STN)',
  'LUTON': 'London Luton (LTN)',
  'HEATHROW': 'London Heathrow (LHR)',
  'MANCHESTER': 'Manchester (MAN)',
  'BIRMINGHAM': 'Birmingham (BHX)',
  'BRISTOL': 'Bristol (BRS)',
  'MUNICH': 'Munich (MUC)',
  'FRANKFURT': 'Frankfurt (FRA)',
  'BERLIN': 'Berlin (BER)',
  'DUSSELDORF': 'Düsseldorf (DUS)',
  'MOSCOW': 'Moscow (VKO/SVO)',
};

function formatDestination(raw?: string): string {
  const clean = (raw || '').trim();
  if (!clean) return '—';
  const upperKey = clean.toUpperCase().replace(/\s+/g, ' ');
  if (CITY_DISPLAY_OVERRIDES[upperKey]) {
    return CITY_DISPLAY_OVERRIDES[upperKey];
  }
  const normalized = clean
    .toLocaleLowerCase('tr-TR')
    .split(/\s+/)
    .map((word) => (word ? word.charAt(0).toLocaleUpperCase('tr-TR') + word.slice(1) : ''))
    .join(' ');
  return normalized || clean;
}

function mapStatusCode(remarkRaw?: string): DlmFlightStatusCode {
  const code = (remarkRaw || '').trim().toUpperCase();
  switch (code) {
    case 'ARR':
    case 'LND':
      return 'arrived';
    case 'TKO':
    case 'DEP':
      return 'departed';
    case 'TMO':
    case 'CMP':
      return 'completed';
    case 'CHK':
    case 'CKI':
      return 'checkin';
    case 'BRD':
    case 'GTO':
      return 'boarding';
    case 'GCL':
      return 'gate_closed';
    case 'DLY':
      return 'delayed';
    case 'CNL':
      return 'cancelled';
    case 'FNL':
    case 'LCK':
      return 'last_call';
    default:
      return 'scheduled';
  }
}

function normalizeFlight(raw: RawYdaFlight, index: number): NormalizedDlmFlight | null {
  const flightNumber = (raw.flightNumber || '').trim();
  const type = (raw.type || '').trim().toUpperCase();
  if (!flightNumber || !type) return null;

  const isArrival = type.startsWith('A');
  const isInternational = type.endsWith('I');
  const airlineCode = (raw.airline || flightNumber.slice(0, 2)).trim().toUpperCase();
  const rawRemark = (raw.remark || '').trim().toUpperCase();

  return {
    id: `${raw.flightDate || 'dlm'}-${flightNumber}-${type}-${raw.scheduled || index}-${index}`,
    flightDate: (raw.flightDate || '').trim(),
    flightNumber,
    airlineCode,
    airlineName: AIRLINE_NAMES[airlineCode] || airlineCode,
    direction: isArrival ? 'arrival' : 'departure',
    terminal: isInternational ? 'T2' : 'T1',
    scope: isInternational ? 'international' : 'domestic',
    destination: formatDestination(raw.destination),
    scheduled: (raw.scheduled || '').trim() || '--:--',
    estimated: (raw.estimated || '').trim() || (raw.scheduled || '').trim() || '--:--',
    checkin: (raw.checkin || '').trim(),
    gate: (raw.gate || '').trim(),
    belt: (raw.belt || '').trim(),
    statusCode: mapStatusCode(rawRemark),
    rawRemark,
  };
}

export async function GET() {
  const now = Date.now();
  const cached = globalForDlm.__dlmFlightsCache;

  if (cached && now - cached.timestamp < CACHE_TTL_MS && cached.payload.live) {
    return NextResponse.json(cached.payload, {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=60',
      },
    });
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);

    const res = await fetch(OFFICIAL_API_URL, {
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        'User-Agent': 'Mozilla/5.0 (compatible; DalamanInfoPortal/1.0; +https://dalaman.info)',
      },
      cache: 'no-store',
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      throw new Error(`YDA API status ${res.status}`);
    }

    const json = (await res.json()) as { flights?: RawYdaFlight[] };
    const rawList = Array.isArray(json?.flights) ? json.flights : [];
    const normalized = rawList
      .map((item, idx) => normalizeFlight(item, idx))
      .filter((item): item is NormalizedDlmFlight => item !== null);

    const payload: DlmFlightsApiResponse = {
      live: normalized.length > 0,
      updatedAt: new Date(now).toISOString(),
      sourceUrl: OFFICIAL_BOARD_URL,
      count: normalized.length,
      flights: normalized,
    };

    if (payload.live) {
      globalForDlm.__dlmFlightsCache = {
        timestamp: now,
        payload,
      };
    }

    return NextResponse.json(payload, {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=60',
      },
    });
  } catch {
    const fallbackPayload: DlmFlightsApiResponse = {
      live: false,
      updatedAt: new Date(now).toISOString(),
      sourceUrl: OFFICIAL_BOARD_URL,
      count: 0,
      flights: [],
    };
    return NextResponse.json(fallbackPayload, {
      status: 200,
      headers: {
        'Cache-Control': 'no-store',
      },
    });
  }
}
