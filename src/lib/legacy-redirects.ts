/**
 * Единый реестр устаревших слагов, 301-редиректов и нормализации внутренних ссылок.
 * Используется в Markdown-рендерерах, sitemap.ts, каталоге /articles и генерации параметров.
 */

export const SUPPORTED_LOCALES_LIST = ['ru', 'en', 'de', 'tr'] as const;

/**
 * Статические маршруты-хабы, которые живут под /articles/<slug> как отдельные Next.js страницы.
 * Примечание: 'real-estate' перенесён в LEGACY_ARTICLE_REDIRECTS -> '/services/real-estate'.
 */
export const STATIC_ARTICLE_ROUTES = new Set<string>([
  'airport-dalaman',
  'transport',
  'travel-budget-and-money-saving-tips',
  'currency-exchange-and-payments',
  'mobile-connection-and-internet-sim-cards',
  'climate-and-seasons',
  'residency-permit',
  'useful-contacts',
  'photo-guide-best-instagram-spots',
]);

/**
 * Карта 26 устаревших слагов статей (content/articles/*.md), которые были заменены
 * полноценными интерактивными хабами на верхнем уровне или в /services/*.
 */
export const LEGACY_ARTICLE_REDIRECTS: Record<string, string> = {
  beaches: '/beaches',
  'islands-bays': '/islands-bays',
  'natural-attractions-canyons-rivers-lakes': '/canyons-rivers',
  'national-parks-and-nature-reserves': '/nature-parks',
  'ancient-cities': '/ancient-cities',
  paragliding: '/paragliding',
  trekking: '/routes/trekking',
  'trekking-routes-lycian-coast': '/routes/trekking',
  diving: '/diving-fishing',
  'diving-and-tuna-fishing': '/diving-fishing',
  yachting: '/yachting',
  gastronomy: '/gastronomy',
  'markets-shopping': '/markets-crafts',
  'suveniry-i-remesla': '/markets-crafts',
  'events-festivals': '/nightlife',
  'events-and-festivals-calendar': '/nightlife',
  'nightlife-clubs-and-bars': '/nightlife',
  'family-vacation-kids-entertainment': '/family',
  accommodation: '/services/hotels',
  'vehicle-rental-cars-scooters-bikes': '/services/car-rental',
  'turkish-bath-hammam-and-spa': '/thermal-spa',
  kitesurfing: '/kitesurfing',
  'main-resorts': '/city-guide',
  'small-towns-and-villages-overview': '/city-guide',
  'day-trips-and-itineraries': '/routes',
  'real-estate': '/services/real-estate',
};

/**
 * Карта прочих устаревших путей, которые перенаправляются на канонические страницы.
 */
export const LEGACY_PATH_REDIRECTS: Record<string, string> = {
  '/dalaman-guide': '/dalaman',
  '/pharmacies': '/articles/useful-contacts#duty-pharmacies',
  '/services/diving': '/services/tuna-fishing#diving-services',
};

/**
 * Приводит внутренний относительный путь к каноническому виду (без префикса локали),
 * заменяя устаревшие пути и слаги статей на соответствующие канонические хабы.
 */
export function resolveCanonicalInternalPath(rawPath: string): string {
  if (!rawPath || !rawPath.startsWith('/')) {
    return rawPath;
  }

  let working = rawPath;
  let hash = '';
  const hashIdx = working.indexOf('#');
  if (hashIdx !== -1) {
    hash = working.slice(hashIdx);
    working = working.slice(0, hashIdx);
  }

  let query = '';
  const queryIdx = working.indexOf('?');
  if (queryIdx !== -1) {
    query = working.slice(queryIdx);
    working = working.slice(0, queryIdx);
  }

  // Удаляем ведущий префикс локали, если он есть
  let pathname = working.replace(/^\/(ru|en|de|tr)(?=\/|$)/, '') || '/';

  // Удаляем лишний завершающий слэш (кроме корня '/')
  if (pathname.length > 1 && pathname.endsWith('/')) {
    pathname = pathname.replace(/\/+$/, '') || '/';
  }

  // Проверяем редиректы конкретных устаревших путей
  if (pathname in LEGACY_PATH_REDIRECTS) {
    const target = LEGACY_PATH_REDIRECTS[pathname];
    const targetHashIdx = target.indexOf('#');
    if (targetHashIdx !== -1) {
      pathname = target.slice(0, targetHashIdx);
      hash = target.slice(targetHashIdx);
    } else {
      pathname = target;
    }
  } else if (pathname.startsWith('/articles/')) {
    const slug = pathname.slice('/articles/'.length);
    if (slug in LEGACY_ARTICLE_REDIRECTS) {
      pathname = LEGACY_ARTICLE_REDIRECTS[slug];
    }
  }

  return `${pathname}${query}${hash}`;
}

const SKIP_PREFIXES = [
  '//',
  '/api/',
  '/images/',
  '/_next/',
  '/favicon',
  '/dalaman1',
  '/dalaman2',
  '/hero-bg',
];

const STATIC_FILE_EXT_RE = /\.(jpg|jpeg|png|webp|svg|pdf|xml|json|gpx)(?:[?#]|$)/i;

/**
 * Автоматически добавляет префикс текущей локали (/${activeLocale}) ко всем внутренним ссылкам
 * в HTML, сгенерированном из Markdown, и заменяет устаревшие ссылки на канонические хабы.
 */
export function localizeMarkdownLinks(rawHtml: string, locale: string): string {
  if (!rawHtml) return rawHtml;

  const activeLocale = (SUPPORTED_LOCALES_LIST as readonly string[]).includes(locale)
    ? locale
    : 'ru';

  return rawHtml.replace(/href=(["'])(\/[^"']*)\1/gi, (fullMatch, quote: string, url: string) => {
    if (SKIP_PREFIXES.some((prefix) => url.startsWith(prefix)) || STATIC_FILE_EXT_RE.test(url)) {
      return fullMatch;
    }

    const canonical = resolveCanonicalInternalPath(url);
    const localizedPath = `/${activeLocale}${canonical === '/' ? '' : canonical}`;

    return `href=${quote}${localizedPath}${quote}`;
  });
}
