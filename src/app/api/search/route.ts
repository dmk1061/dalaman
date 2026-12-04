import { NextRequest, NextResponse } from 'next/server';
import { getSearchIndex } from '@/lib/search-index';
import { searchItems } from '@/lib/search-utils';
import { SUPPORTED_LOCALES_LIST } from '@/lib/legacy-redirects';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const rawLocale = searchParams.get('locale') || 'ru';
  const locale = (SUPPORTED_LOCALES_LIST as readonly string[]).includes(rawLocale)
    ? rawLocale
    : 'ru';

  const index = getSearchIndex(locale);
  const query = searchParams.get('q');

  if (query && query.trim().length > 0) {
    const items = searchItems(index, query, 12);
    return NextResponse.json(
      { locale, count: items.length, items },
      {
        headers: {
          'Cache-Control': 'public, max-age=300, stale-while-revalidate=3600',
        },
      }
    );
  }

  return NextResponse.json(
    { locale, count: index.length, items: index },
    {
      headers: {
        'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
      },
    }
  );
}
