import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export type TaxiPriceZone = 'near' | 'east' | 'west' | 'far';

export interface DlmTaxiPriceRow {
  id: string;
  km: number;
  routeRaw: string;
  destination: string;
  zone: TaxiPriceZone;
  tryPrice: number;
  eurPrice: number;
  gbpPrice: number;
  usdPrice: number;
}

export interface DlmTaxiPricesApiResponse {
  live: boolean;
  updatedAt: string;
  verifiedDate: string;
  sourceUrl: string;
  count: number;
  routes: DlmTaxiPriceRow[];
}

const CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours
const SOURCE_URL = 'https://www.dalamanairporttaxi.com/tr/fiyat-listesi/';
const VERIFIED_DATE = '29.11.2026';

const globalForTaxi = globalThis as unknown as {
  __dlmTaxiCache?: {
    timestamp: number;
    payload: DlmTaxiPricesApiResponse;
  };
};

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&uuml;/g, 'ü')
    .replace(/&Uuml;/g, 'Ü')
    .replace(/&ouml;/g, 'ö')
    .replace(/&Ouml;/g, 'Ö')
    .replace(/&ccedil;/g, 'ç')
    .replace(/&Ccedil;/g, 'Ç')
    .replace(/&scedil;/g, 'ş')
    .replace(/&Scedil;/g, 'Ş')
    .replace(/&#304;/g, 'İ')
    .replace(/&#305;/g, 'ı')
    .replace(/&#286;/g, 'Ğ')
    .replace(/&#287;/g, 'ğ')
    .replace(/&#350;/g, 'Ş')
    .replace(/&#351;/g, 'ş')
    .replace(/&euro;/gi, '€')
    .replace(/&pound;/gi, '£')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseNumber(raw: string): number {
  const digitsOnly = raw.replace(/[^\d]/g, '');
  if (!digitsOnly) return 0;
  return Number.parseInt(digitsOnly, 10) || 0;
}

function extractDestinationName(routeRaw: string): string {
  return routeRaw
    .replace(/^Muğla\s*\/\s*Dalaman\s+Havalimanı\s*[-–—]?\s*/i, '')
    .replace(/^Dalaman\s+Havalimanı\s*[-–—]?\s*/i, '')
    .replace(/^[-–—]\s*/, '')
    .trim();
}

function classifyZone(destination: string, km: number): TaxiPriceZone {
  const lower = destination.toLocaleLowerCase('tr-TR');
  if (
    lower.includes('antalya') ||
    lower.includes('kemer') ||
    lower.includes('side') ||
    lower.includes('alanya') ||
    lower.includes('bodrum') ||
    lower.includes('milas') ||
    lower.includes('yalıkavak') ||
    lower.includes('gümüşlük') ||
    lower.includes('turgutreis') ||
    lower.includes('akyarlar') ||
    lower.includes('didim') ||
    lower.includes('kuşadası') ||
    lower.includes('çeşme') ||
    lower.includes('izmir') ||
    lower.includes('denizli') ||
    lower.includes('pamukkale') ||
    lower.includes('aydın') ||
    lower.includes('muğla')
  ) {
    return 'far';
  }
  if (
    lower.includes('fethiye') ||
    lower.includes('letonya') ||
    lower.includes('letoonia') ||
    lower.includes('hillside') ||
    lower.includes('ölüdeniz') ||
    lower.includes('hisarönü') ||
    lower.includes('faralya') ||
    lower.includes('kabak') ||
    lower.includes('patara') ||
    lower.includes('kalkan') ||
    lower.includes('kaş') ||
    lower.includes('yanıklar') ||
    lower.includes('çiftlik') ||
    lower.includes('inlice')
  ) {
    return 'east';
  }
  if (
    lower.includes('gökova') ||
    lower.includes('akyaka') ||
    lower.includes('marmaris') ||
    lower.includes('içmeler') ||
    lower.includes('yalancıboğaz') ||
    lower.includes('d.maris') ||
    lower.includes('d-maris') ||
    lower.includes('turunç') ||
    lower.includes('orhaniye') ||
    lower.includes('selimiye') ||
    lower.includes('bozburun') ||
    lower.includes('aktur') ||
    lower.includes('datça') ||
    lower.includes('palamutbükü') ||
    lower.includes('karacasöğüt') ||
    lower.includes('ekincik')
  ) {
    return 'west';
  }
  if (km <= 35) return 'near';
  return 'far';
}

function slugifyRoute(dest: string, idx: number): string {
  const base = dest
    .toLocaleLowerCase('en-US')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base || `route-${idx}`;
}

// SOURCE [29.11.2026]: Официальный прайс-лист Dalaman Havalimanı Taksiciler Kooperatifi (URL: https://www.dalamanairporttaxi.com/tr/fiyat-listesi/)
const VERIFIED_TAXI_PRICES_2026: DlmTaxiPriceRow[] = [
  { id: 'ortaca', km: 20, routeRaw: 'Muğla/Dalaman Havalimanı - Ortaca', destination: 'Ortaca', zone: 'near', tryPrice: 1000, eurPrice: 20, gbpPrice: 20, usdPrice: 25 },
  { id: 'sarsala', km: 20, routeRaw: 'Muğla/Dalaman Havalimanı - Sarsala', destination: 'Sarsala', zone: 'near', tryPrice: 1000, eurPrice: 20, gbpPrice: 20, usdPrice: 25 },
  { id: 'sarigerme', km: 22, routeRaw: 'Muğla/Dalaman Havalimanı - Sarıgerme', destination: 'Sarıgerme', zone: 'near', tryPrice: 1100, eurPrice: 20, gbpPrice: 23, usdPrice: 25 },
  { id: 'dalaman-akkaya', km: 20, routeRaw: 'Muğla/Dalaman Havalimanı - Dalaman / Akkaya', destination: 'Dalaman / Akkaya', zone: 'near', tryPrice: 1200, eurPrice: 25, gbpPrice: 23, usdPrice: 30 },
  { id: 'gocek', km: 30, routeRaw: 'Muğla/Dalaman Havalimanı - Göcek', destination: 'Göcek', zone: 'near', tryPrice: 1400, eurPrice: 30, gbpPrice: 25, usdPrice: 35 },
  { id: 'dalyan', km: 33, routeRaw: 'Muğla/Dalaman Havalimanı - Dalyan', destination: 'Dalyan', zone: 'near', tryPrice: 1650, eurPrice: 35, gbpPrice: 30, usdPrice: 40 },
  { id: 'koycegiz', km: 33, routeRaw: 'Muğla/Dalaman Havalimanı - Köyceğiz', destination: 'Köyceğiz', zone: 'near', tryPrice: 1750, eurPrice: 35, gbpPrice: 30, usdPrice: 40 },
  { id: 'fethiye-yaniklar-ciftlik', km: 50, routeRaw: 'Muğla/Dalaman Havalimanı - Fethiye / Yanıklar / Çiftlik', destination: 'Fethiye / Yanıklar / Çiftlik', zone: 'east', tryPrice: 2500, eurPrice: 50, gbpPrice: 45, usdPrice: 60 },
  { id: 'fethiye', km: 60, routeRaw: 'Muğla/Dalaman Havalimanı - Fethiye', destination: 'Fethiye', zone: 'east', tryPrice: 3000, eurPrice: 60, gbpPrice: 50, usdPrice: 70 },
  { id: 'letoonia-hillside', km: 70, routeRaw: 'Muğla/Dalaman Havalimanı - Letoonia / Hillside', destination: 'Letoonia / Hillside', zone: 'east', tryPrice: 3250, eurPrice: 65, gbpPrice: 55, usdPrice: 75 },
  { id: 'oludeniz-hisaronu', km: 80, routeRaw: 'Muğla/Dalaman Havalimanı - Hisarönü / Ölüdeniz', destination: 'Hisarönü / Ölüdeniz', zone: 'east', tryPrice: 3500, eurPrice: 70, gbpPrice: 60, usdPrice: 80 },
  { id: 'gokova-akyaka', km: 70, routeRaw: 'Muğla/Dalaman Havalimanı - Gökova / Akyaka', destination: 'Gökova / Akyaka', zone: 'west', tryPrice: 3500, eurPrice: 70, gbpPrice: 60, usdPrice: 80 },
  { id: 'ekincik', km: 85, routeRaw: 'Muğla/Dalaman Havalimanı - Ekincik', destination: 'Ekincik', zone: 'west', tryPrice: 3500, eurPrice: 65, gbpPrice: 60, usdPrice: 70 },
  { id: 'faralya-kabak', km: 95, routeRaw: 'Muğla/Dalaman Havalimanı - Faralya / Kabak', destination: 'Faralya / Kabak', zone: 'east', tryPrice: 4250, eurPrice: 80, gbpPrice: 70, usdPrice: 95 },
  { id: 'marmaris', km: 105, routeRaw: 'Muğla/Dalaman Havalimanı - Marmaris', destination: 'Marmaris', zone: 'west', tryPrice: 5000, eurPrice: 100, gbpPrice: 85, usdPrice: 110 },
  { id: 'icmeler-yalancibogaz', km: 110, routeRaw: 'Muğla/Dalaman Havalimanı - İçmeler / Yalancıboğaz', destination: 'İçmeler / Yalancıboğaz', zone: 'west', tryPrice: 5200, eurPrice: 100, gbpPrice: 90, usdPrice: 120 },
  { id: 'turunc-orhaniye-dmaris', km: 130, routeRaw: 'Muğla/Dalaman Havalimanı - Turunç / Orhaniye / D-Maris', destination: 'Turunç / Orhaniye / D-Maris', zone: 'west', tryPrice: 6000, eurPrice: 115, gbpPrice: 100, usdPrice: 135 },
  { id: 'patara', km: 130, routeRaw: 'Muğla/Dalaman Havalimanı - Patara', destination: 'Patara', zone: 'east', tryPrice: 6500, eurPrice: 125, gbpPrice: 110, usdPrice: 145 },
  { id: 'kalkan', km: 140, routeRaw: 'Muğla/Dalaman Havalimanı - Kalkan', destination: 'Kalkan', zone: 'east', tryPrice: 6500, eurPrice: 125, gbpPrice: 110, usdPrice: 145 },
  { id: 'selimiye', km: 145, routeRaw: 'Muğla/Dalaman Havalimanı - Selimiye', destination: 'Selimiye', zone: 'west', tryPrice: 7000, eurPrice: 135, gbpPrice: 115, usdPrice: 155 },
  { id: 'bozburun', km: 155, routeRaw: 'Muğla/Dalaman Havalimanı - Bozburun', destination: 'Bozburun', zone: 'west', tryPrice: 7250, eurPrice: 140, gbpPrice: 120, usdPrice: 160 },
  { id: 'kas', km: 180, routeRaw: 'Muğla/Dalaman Havalimanı - Kaş', destination: 'Kaş', zone: 'east', tryPrice: 8000, eurPrice: 155, gbpPrice: 135, usdPrice: 180 },
  { id: 'datca', km: 185, routeRaw: 'Muğla/Dalaman Havalimanı - Datça', destination: 'Datça', zone: 'west', tryPrice: 8000, eurPrice: 155, gbpPrice: 135, usdPrice: 180 },
  { id: 'palamutbuku', km: 215, routeRaw: 'Muğla/Dalaman Havalimanı - Palamutbükü', destination: 'Palamutbükü', zone: 'west', tryPrice: 9000, eurPrice: 175, gbpPrice: 150, usdPrice: 200 },
  { id: 'bodrum', km: 210, routeRaw: 'Muğla/Dalaman Havalimanı - Bodrum', destination: 'Bodrum', zone: 'far', tryPrice: 10000, eurPrice: 195, gbpPrice: 165, usdPrice: 210 },
  { id: 'antalya', km: 265, routeRaw: 'Muğla/Dalaman Havalimanı - Antalya', destination: 'Antalya', zone: 'far', tryPrice: 12500, eurPrice: 240, gbpPrice: 210, usdPrice: 280 },
];

function parseCooperativeHtml(html: string): DlmTaxiPriceRow[] {
  const rows: DlmTaxiPriceRow[] = [];
  const trRegex = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
  const cellRegex = /<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/gi;
  let trMatch: RegExpExecArray | null;
  let idx = 0;

  while ((trMatch = trRegex.exec(html)) !== null) {
    const trInner = trMatch[1];
    const cells: string[] = [];
    let cellMatch: RegExpExecArray | null;
    cellRegex.lastIndex = 0;

    while ((cellMatch = cellRegex.exec(trInner)) !== null) {
      cells.push(decodeHtmlEntities(cellMatch[1]));
    }

    if (cells.length < 6) continue;
    const km = parseNumber(cells[0]);
    const routeRaw = cells[1];
    const tryPrice = parseNumber(cells[2]);
    const eurPrice = parseNumber(cells[3]);
    const gbpPrice = parseNumber(cells[4]);
    const usdPrice = parseNumber(cells[5]);

    if (!km || !routeRaw || !tryPrice || !eurPrice) continue;
    const destination = extractDestinationName(routeRaw);
    if (!destination) continue;

    rows.push({
      id: `${slugifyRoute(destination, idx)}-${idx}`,
      km,
      routeRaw,
      destination,
      zone: classifyZone(destination, km),
      tryPrice,
      eurPrice,
      gbpPrice,
      usdPrice,
    });
    idx += 1;
  }

  return rows;
}

export async function GET() {
  const now = Date.now();
  const cached = globalForTaxi.__dlmTaxiCache;

  if (cached && now - cached.timestamp < CACHE_TTL_MS && cached.payload.live) {
    return NextResponse.json(cached.payload, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=3600',
      },
    });
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);

    const res = await fetch(SOURCE_URL, {
      signal: controller.signal,
      headers: {
        Accept: 'text/html,application/xhtml+xml',
        'User-Agent': 'Mozilla/5.0 (compatible; DalamanInfoPortal/1.0; +https://dalaman.info)',
      },
      cache: 'no-store',
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      throw new Error(`Taxi cooperative HTTP ${res.status}`);
    }

    const html = await res.text();
    const parsed = parseCooperativeHtml(html);

    if (parsed.length < 10) {
      throw new Error('Parsed taxi table returned too few rows');
    }

    const payload: DlmTaxiPricesApiResponse = {
      live: true,
      updatedAt: new Date(now).toISOString(),
      verifiedDate: VERIFIED_DATE,
      sourceUrl: SOURCE_URL,
      count: parsed.length,
      routes: parsed,
    };

    globalForTaxi.__dlmTaxiCache = {
      timestamp: now,
      payload,
    };

    return NextResponse.json(payload, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=3600',
      },
    });
  } catch {
    const fallbackPayload: DlmTaxiPricesApiResponse = {
      live: false,
      updatedAt: new Date(now).toISOString(),
      verifiedDate: VERIFIED_DATE,
      sourceUrl: SOURCE_URL,
      count: VERIFIED_TAXI_PRICES_2026.length,
      routes: VERIFIED_TAXI_PRICES_2026,
    };

    return NextResponse.json(fallbackPayload, {
      status: 200,
      headers: {
        'Cache-Control': 'public, s-maxage=600',
      },
    });
  }
}
