import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

export const dynamic = 'force-dynamic';

type LeadCategory = 'transfer' | 'yacht' | 'fishing' | 'real_estate' | 'general';

const ALLOWED_CATEGORIES = new Set<LeadCategory>([
  'transfer',
  'yacht',
  'fishing',
  'real_estate',
  'general',
]);

const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;

const globalForLeads = globalThis as unknown as {
  __dalamanLeadRateMap?: Map<string, number[]>;
};

function getRateMap(): Map<string, number[]> {
  if (!globalForLeads.__dalamanLeadRateMap) {
    globalForLeads.__dalamanLeadRateMap = new Map();
  }
  return globalForLeads.__dalamanLeadRateMap;
}

function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get('x-forwarded-for');
  if (fwd) {
    return fwd.split(',')[0].trim() || 'unknown';
  }
  return req.headers.get('x-real-ip') || 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const map = getRateMap();
  const prev = (map.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (prev.length >= MAX_REQUESTS_PER_WINDOW) {
    map.set(ip, prev);
    return true;
  }
  prev.push(now);
  map.set(ip, prev);
  return false;
}

function cleanStr(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON payload' }, { status: 400 });
  }

  // Honeypot-защита от автоматического спама
  const honeypot = cleanStr(body.website, 100);
  if (honeypot) {
    return NextResponse.json({ ok: true, id: 'ok', deliveredToTelegram: false });
  }

  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: 'Too many requests. Please try again later.' },
      { status: 429 }
    );
  }

  const rawCategory = cleanStr(body.category, 32) as LeadCategory;
  if (!ALLOWED_CATEGORIES.has(rawCategory)) {
    return NextResponse.json({ ok: false, error: 'Invalid lead category' }, { status: 400 });
  }

  const name = cleanStr(body.name, 100);
  const contact = cleanStr(body.contact, 120);
  const message = typeof body.message === 'string' ? body.message.trim().slice(0, 2000) : '';
  const resort = cleanStr(body.resort, 60);
  const dates = cleanStr(body.dates, 80);
  const guests = cleanStr(body.guests, 40);
  const locale = cleanStr(body.locale, 8) || 'en';
  const pagePath = cleanStr(body.pagePath, 200);

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json({ ok: false, error: 'Name must be 2–100 characters' }, { status: 400 });
  }
  if (contact.length < 4 || contact.length > 120) {
    return NextResponse.json({ ok: false, error: 'Contact must be 4–120 characters' }, { status: 400 });
  }
  if (message.length < 5 || message.length > 2000) {
    return NextResponse.json({ ok: false, error: 'Message must be 5–2000 characters' }, { status: 400 });
  }

  const id = `DL-${Date.now().toString(36).toUpperCase()}-${crypto
    .randomBytes(2)
    .toString('hex')
    .toUpperCase()}`;

  const record = {
    id,
    createdAt: new Date().toISOString(),
    category: rawCategory,
    name,
    contact,
    resort: resort || undefined,
    dates: dates || undefined,
    guests: guests || undefined,
    message,
    locale,
    pagePath: pagePath || undefined,
  };

  try {
    const dataDir = path.join(process.cwd(), 'data');
    fs.mkdirSync(dataDir, { recursive: true });
    fs.appendFileSync(path.join(dataDir, 'leads.jsonl'), `${JSON.stringify(record)}\n`, 'utf8');
  } catch (err) {
    console.error('Failed to persist lead to leads.jsonl:', err);
  }

  let deliveredToTelegram = false;
  const tgToken = (process.env.TELEGRAM_LEADS_BOT_TOKEN || '').trim();
  const tgChatId = (process.env.TELEGRAM_LEADS_CHAT_ID || '').trim();

  if (tgToken && tgChatId) {
    const lines = [
      `📩 Новая заявка ${id} (${rawCategory})`,
      `👤 Имя: ${name}`,
      `📞 Контакт: ${contact}`,
      resort ? `📍 Курорт: ${resort}` : null,
      dates ? `📅 Даты: ${dates}` : null,
      guests ? `👥 Гостей: ${guests}` : null,
      `🌐 Язык / Страница: ${locale} | ${pagePath || '-'}`,
      `📝 Сообщение:\n${message}`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const tgRes = await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: tgChatId,
          text: lines,
          disable_web_page_preview: true,
        }),
        signal: AbortSignal.timeout(5000),
      });
      deliveredToTelegram = tgRes.ok;
    } catch (err) {
      console.error('Telegram lead delivery error:', err);
    }
  }

  return NextResponse.json({
    ok: true,
    id,
    deliveredToTelegram,
  });
}
