export type SearchCategory = 'city' | 'beach' | 'sight' | 'hub' | 'service' | 'article';

export interface SearchItem {
  title: string;
  subtitle?: string;
  region?: string;
  category: SearchCategory;
  href: string; // относительный путь без префикса локали, например '/dalaman/beach/Sarigerme'
  keywords: string;
}

const CHAR_REPLACEMENTS: Record<string, string> = {
  'ё': 'е',
  'й': 'и',
  'ы': 'и',
  'ç': 'c',
  'ğ': 'g',
  'ı': 'i',
  'ö': 'o',
  'ş': 's',
  'ü': 'u',
  'ä': 'a',
  'ß': 'ss',
  'â': 'a',
  'î': 'i',
  'û': 'u',
};

/**
 * Нормализует строку для толерантного поиска по русскому, турецкому, английскому и немецкому текстам:
 * - приводит к нижнему регистру (с учётом турецкой 'İ' -> 'i')
 * - унифицирует частые вариации транслитерации ('ы' <-> 'и', 'ё' <-> 'е', 'й' <-> 'и')
 * - снимает турецкие и немецкие диакритические знаки
 * - оставляет только буквы и цифры, разделённые одиночными пробелами
 */
export function normalizeSearchText(input: string): string {
  if (!input) return '';
  const lower = input.replace(/İ/g, 'i').replace(/I/g, 'i').toLowerCase();
  let mapped = '';
  for (let i = 0; i < lower.length; i++) {
    const ch = lower[i];
    mapped += CHAR_REPLACEMENTS[ch] ?? ch;
  }
  return mapped
    .replace(/[^a-zа-я0-9]+/gi, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

/**
 * Быстрое вычисление расстояния Левенштейна с пороговым отсечением maxDist.
 * Возвращает maxDist + 1, если расстояние гарантированно больше порога.
 */
export function levenshteinDistance(a: string, b: string, maxDist: number): number {
  const lenA = a.length;
  const lenB = b.length;
  if (Math.abs(lenA - lenB) > maxDist) return maxDist + 1;
  if (a === b) return 0;
  if (lenA === 0) return lenB <= maxDist ? lenB : maxDist + 1;
  if (lenB === 0) return lenA <= maxDist ? lenA : maxDist + 1;

  let prev = new Array<number>(lenB + 1);
  let curr = new Array<number>(lenB + 1);
  for (let j = 0; j <= lenB; j++) prev[j] = j;

  for (let i = 1; i <= lenA; i++) {
    curr[0] = i;
    let rowMin = curr[0];
    const chA = a.charCodeAt(i - 1);

    for (let j = 1; j <= lenB; j++) {
      const cost = chA === b.charCodeAt(j - 1) ? 0 : 1;
      const val = Math.min(
        prev[j] + 1,
        curr[j - 1] + 1,
        prev[j - 1] + cost
      );
      curr[j] = val;
      if (val < rowMin) rowMin = val;
    }

    if (rowMin > maxDist) return maxDist + 1;
    const tmp = prev;
    prev = curr;
    curr = tmp;
  }

  return prev[lenB];
}

const CATEGORY_BONUS: Record<SearchCategory, number> = {
  city: 8,
  beach: 5,
  sight: 5,
  hub: 4,
  service: 4,
  article: 2,
};

function matchesWordPrefixOrFuzzy(token: string, words: string[]): 'prefix' | 'substring' | 'fuzzy' | null {
  for (const w of words) {
    if (w.startsWith(token)) return 'prefix';
  }
  for (const w of words) {
    if (w.includes(token)) return 'substring';
  }
  if (token.length >= 4) {
    const maxDist = token.length >= 7 ? 2 : 1;
    for (const w of words) {
      if (w.length < 3) continue;
      // Для длинных слов также проверяем префикс подходящей длины, чтобы ловить опечатки в окончаниях/основах
      if (levenshteinDistance(token, w, maxDist) <= maxDist) {
        return 'fuzzy';
      }
      if (w.length > token.length + 1) {
        const prefix = w.slice(0, token.length);
        if (levenshteinDistance(token, prefix, 1) <= 1) {
          return 'fuzzy';
        }
      }
    }
  }
  return null;
}

/**
 * Ранжированный поиск по списку элементов с поддержкой многословных запросов,
 * нормализации 'и'/'ы', диакритик и нечёткого сравнения при опечатках.
 */
export function searchItems(items: SearchItem[], rawQuery: string, limit = 10): SearchItem[] {
  const normQuery = normalizeSearchText(rawQuery);
  if (!normQuery) {
    return items.slice(0, limit);
  }

  const tokens = normQuery.split(' ').filter(Boolean);
  if (tokens.length === 0) {
    return items.slice(0, limit);
  }

  const scored: { item: SearchItem; score: number }[] = [];

  for (const item of items) {
    const normTitle = normalizeSearchText(item.title);
    const normSubtitle = normalizeSearchText(item.subtitle || '');
    const normRegion = normalizeSearchText(item.region || '');
    const normKeywords = normalizeSearchText(item.keywords);
    const normMeta = `${normRegion} ${normSubtitle} ${normKeywords}`.trim();

    const titleWords = normTitle ? normTitle.split(' ') : [];
    const metaWords = normMeta ? normMeta.split(' ') : [];

    let score = 0;

    // Бонус за точное вхождение всей фразы целиком
    if (normTitle.startsWith(normQuery)) {
      score += 120;
    } else if (normTitle.includes(normQuery)) {
      score += 85;
    } else if (normMeta.includes(normQuery)) {
      score += 55;
    }

    let allTokensMatched = true;
    for (const token of tokens) {
      const titleMatch = matchesWordPrefixOrFuzzy(token, titleWords);
      const metaMatch = matchesWordPrefixOrFuzzy(token, metaWords);

      if (!titleMatch && !metaMatch) {
        allTokensMatched = false;
        break;
      }

      if (titleMatch === 'prefix') score += 35;
      else if (titleMatch === 'substring') score += 25;
      else if (titleMatch === 'fuzzy') score += 14;

      if (metaMatch === 'prefix') score += 18;
      else if (metaMatch === 'substring') score += 12;
      else if (metaMatch === 'fuzzy') score += 8;
    }

    if (!allTokensMatched) continue;

    score += CATEGORY_BONUS[item.category] ?? 0;
    scored.push({ item, score });
  }

  scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
  return scored.slice(0, limit).map((entry) => entry.item);
}
