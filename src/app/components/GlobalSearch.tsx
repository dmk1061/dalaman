"use client";

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { MdSearch, MdClose } from 'react-icons/md';
import {
  FaMapMarkerAlt,
  FaUmbrellaBeach,
  FaBookOpen,
  FaConciergeBell,
  FaChevronRight,
  FaLandmark,
  FaCompass,
} from 'react-icons/fa';
import { searchItems, type SearchCategory, type SearchItem } from '@/lib/search-utils';

const clientIndexCache = new Map<string, SearchItem[]>();
const clientFetchInFlight = new Map<string, Promise<SearchItem[]>>();

const FALLBACK_POPULAR: Record<string, SearchItem[]> = {
  ru: [
    { title: 'Даламан (Dalaman)', subtitle: 'Ворота региона (DLM), Сарыгерме, Сарсала', category: 'city', href: '/dalaman', keywords: 'даламан dalaman dlm сарыгерме саригерме' },
    { title: 'Пляж Сарыгерме (Sarıgerme)', region: 'Даламан', category: 'beach', href: '/dalaman/beach/Sarigerme', keywords: 'сарыгерме саригерме sarigerme пляж даламан' },
    { title: 'Фетхие (Fethiye)', subtitle: 'Олюдениз, Бабадаг, Каякёй', category: 'city', href: '/fethiye', keywords: 'фетхие олюдениз олудениз fethiye oludeniz' },
    { title: 'Мармарис (Marmaris)', subtitle: 'Ичмелер, Турунч, Акьяка', category: 'city', href: '/marmaris', keywords: 'мармарис marmaris ичмелер акьяка' },
    { title: 'Датча (Datça)', subtitle: 'Книдос, Паламутбюкю, Старая Датча', category: 'city', href: '/dacha', keywords: 'датча дача datca книдос' },
    { title: 'Каш (Kaş)', subtitle: 'Калкан, Капуташ, Кекова, Патара', category: 'city', href: '/kas', keywords: 'каш kas капуташ кекова патара' },
    { title: 'Дальян (Dalyan)', subtitle: 'Пляж Изтузу, Каунос, гробницы', category: 'city', href: '/dalyan', keywords: 'дальян dalyan изтузу истузу черепахи' },
    { title: 'Гёджек (Göcek)', subtitle: 'Яхтенные марины и 12 островов', category: 'city', href: '/gocek', keywords: 'гёджек гечек gocek 12 островов яхты' },
    { title: 'Аэропорт Даламан (DLM)', subtitle: 'Табло, терминалы, автобусы', category: 'article', href: '/articles/airport-dalaman', keywords: 'аэропорт даламан dlm хаваш мутташ' },
    { title: 'Трансферы из аэропорта DLM', subtitle: 'Такси и индивидуальные трансферы', category: 'service', href: '/services/transfers', keywords: 'трансфер такси аэропорт даламан' },
  ],
  en: [
    { title: 'Dalaman', subtitle: 'Main Gateway (DLM), Sarıgerme, Sarsala', category: 'city', href: '/dalaman', keywords: 'dalaman dlm airport sarigerme sarsala' },
    { title: 'Sarıgerme Beach', region: 'Dalaman', category: 'beach', href: '/dalaman/beach/Sarigerme', keywords: 'sarigerme beach dalaman' },
    { title: 'Fethiye', subtitle: 'Ölüdeniz, Babadağ, Kayaköy', category: 'city', href: '/fethiye', keywords: 'fethiye oludeniz' },
    { title: 'Marmaris', subtitle: 'İçmeler, Turunç, Akyaka', category: 'city', href: '/marmaris', keywords: 'marmaris icmeler turunc' },
    { title: 'Datça', subtitle: 'Knidos, Palamutbükü, Old Datça', category: 'city', href: '/dacha', keywords: 'datca dacha knidos' },
    { title: 'Kaş', subtitle: 'Kalkan, Kaputaş, Kekova, Patara', category: 'city', href: '/kas', keywords: 'kas kaputas kekova patara' },
    { title: 'Dalyan', subtitle: 'İztuzu Turtle Beach, Kaunos', category: 'city', href: '/dalyan', keywords: 'dalyan iztuzu kaunos' },
    { title: 'Göcek', subtitle: 'Yacht Marinas & 12 Islands', category: 'city', href: '/gocek', keywords: 'gocek marinas 12 islands' },
  ],
  de: [
    { title: 'Dalaman', subtitle: 'Haupttor (DLM), Sarıgerme, Sarsala', category: 'city', href: '/dalaman', keywords: 'dalaman dlm sarigerme sarsala' },
    { title: 'Sarıgerme-Strand', region: 'Dalaman', category: 'beach', href: '/dalaman/beach/Sarigerme', keywords: 'sarigerme strand dalaman' },
    { title: 'Fethiye', subtitle: 'Ölüdeniz, Babadağ, Kayaköy', category: 'city', href: '/fethiye', keywords: 'fethiye oludeniz' },
    { title: 'Marmaris', subtitle: 'İçmeler, Turunç, Akyaka', category: 'city', href: '/marmaris', keywords: 'marmaris icmeler turunc' },
    { title: 'Datça', subtitle: 'Knidos, Palamutbükü, Alt-Datça', category: 'city', href: '/dacha', keywords: 'datca knidos' },
    { title: 'Kaş', subtitle: 'Kalkan, Kaputaş, Kekova, Patara', category: 'city', href: '/kas', keywords: 'kas kaputas kekova' },
  ],
  tr: [
    { title: 'Dalaman', subtitle: 'Bölgenin Ana Kapısı (DLM), Sarıgerme', category: 'city', href: '/dalaman', keywords: 'dalaman sarigerme sarsala' },
    { title: 'Sarıgerme Plajı', region: 'Dalaman', category: 'beach', href: '/dalaman/beach/Sarigerme', keywords: 'sarigerme plaj dalaman' },
    { title: 'Fethiye', subtitle: 'Ölüdeniz, Babadağ, Kayaköy', category: 'city', href: '/fethiye', keywords: 'fethiye oludeniz' },
    { title: 'Marmaris', subtitle: 'İçmeler, Turunç, Akyaka', category: 'city', href: '/marmaris', keywords: 'marmaris icmeler turunc' },
    { title: 'Datça', subtitle: 'Knidos, Palamutbükü, Eski Datça', category: 'city', href: '/dacha', keywords: 'datca knidos' },
    { title: 'Kaş', subtitle: 'Kalkan, Kaputaş, Kekova, Patara', category: 'city', href: '/kas', keywords: 'kas kaputas kekova' },
  ],
};

const categoryLabels: Record<string, Record<SearchCategory | 'empty' | 'all_articles' | 'loading' | 'popular', string>> = {
  ru: {
    city: 'Курорты',
    beach: 'Пляжи и бухты',
    sight: 'Места и руины',
    hub: 'Разделы гида',
    service: 'Сервисы',
    article: 'Статьи',
    empty: 'Ничего не найдено — попробуйте другое слово или раздел ниже',
    all_articles: 'Все статьи путеводителя',
    loading: 'Загружаем полный каталог...',
    popular: 'Популярные разделы',
  },
  en: {
    city: 'Resorts',
    beach: 'Beaches & Bays',
    sight: 'Sights & Ruins',
    hub: 'Guide Sections',
    service: 'Services',
    article: 'Articles',
    empty: 'No matches found — try another keyword or browse all guides',
    all_articles: 'All guide articles',
    loading: 'Loading full catalog...',
    popular: 'Popular destinations',
  },
  de: {
    city: 'Orte',
    beach: 'Strände & Buchten',
    sight: 'Sehenswürdigkeiten',
    hub: 'Bereiche',
    service: 'Services',
    article: 'Artikel',
    empty: 'Keine Ergebnisse — versuchen Sie ein anderes Stichwort',
    all_articles: 'Alle Artikel ansehen',
    loading: 'Katalog wird geladen...',
    popular: 'Beliebte Ziele',
  },
  tr: {
    city: 'Bölgeler',
    beach: 'Plajlar ve Koylar',
    sight: 'Gezilecek Yerler',
    hub: 'Rehber Bölümleri',
    service: 'Hizmetler',
    article: 'Yazılar',
    empty: 'Sonuç bulunamadı — başka bir kelime deneyin',
    all_articles: 'Tüm rehber yazıları',
    loading: 'Katalog yükleniyor...',
    popular: 'Popüler noktalar',
  },
};

function loadLocaleIndex(locale: string): Promise<SearchItem[]> {
  const cached = clientIndexCache.get(locale);
  if (cached) return Promise.resolve(cached);

  const inFlight = clientFetchInFlight.get(locale);
  if (inFlight) return inFlight;

  const promise = fetch(`/api/search?locale=${encodeURIComponent(locale)}`)
    .then((res) => {
      if (!res.ok) throw new Error('Search index fetch failed');
      return res.json();
    })
    .then((data: { items?: SearchItem[] }) => {
      const items = Array.isArray(data?.items) ? data.items : [];
      if (items.length > 0) {
        clientIndexCache.set(locale, items);
      }
      clientFetchInFlight.delete(locale);
      return items;
    })
    .catch(() => {
      clientFetchInFlight.delete(locale);
      return FALLBACK_POPULAR[locale] || FALLBACK_POPULAR['en'];
    });

  clientFetchInFlight.set(locale, promise);
  return promise;
}

export default function GlobalSearch({ locale = 'ru', placeholder = 'Поиск...' }: { locale?: string; placeholder?: string }) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [items, setItems] = useState<SearchItem[]>(
    () => clientIndexCache.get(locale) || FALLBACK_POPULAR[locale] || FALLBACK_POPULAR['en']
  );
  const [isLoading, setIsLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const labels = categoryLabels[locale] || categoryLabels['en'];

  const localize = (path: string) => {
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    return `/${locale}${cleanPath}`;
  };

  useEffect(() => {
    const cached = clientIndexCache.get(locale);
    if (cached) {
      setItems(cached);
    } else {
      setItems(FALLBACK_POPULAR[locale] || FALLBACK_POPULAR['en']);
    }
  }, [locale]);

  const ensureIndexLoaded = () => {
    if (clientIndexCache.has(locale)) {
      const cached = clientIndexCache.get(locale)!;
      if (items !== cached) setItems(cached);
      return;
    }
    setIsLoading(true);
    loadLocaleIndex(locale).then((loaded) => {
      if (loaded.length > 0) {
        setItems(loaded);
      }
      setIsLoading(false);
    });
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleGlobalEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleGlobalEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleGlobalEsc);
    };
  }, []);

  const hasQuery = query.trim().length > 0;

  const filteredResults = useMemo(() => {
    if (!hasQuery) {
      return items.slice(0, 8);
    }
    return searchItems(items, query, 10);
  }, [items, query, hasQuery]);

  useEffect(() => {
    setActiveIndex(-1);
  }, [query, isOpen]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      setIsOpen(true);
      ensureIndexLoaded();
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filteredResults.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filteredResults.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filteredResults.length > 0) {
        setActiveIndex((prev) => (prev <= 0 ? filteredResults.length - 1 : prev - 1));
      }
    } else if (e.key === 'Enter') {
      if (filteredResults.length > 0) {
        e.preventDefault();
        const target = activeIndex >= 0 ? filteredResults[activeIndex] : filteredResults[0];
        if (target) {
          setIsOpen(false);
          router.push(localize(target.href));
        }
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  const getIcon = (cat: SearchCategory) => {
    switch (cat) {
      case 'city':
        return <FaMapMarkerAlt className="text-cyan-600" size={13} />;
      case 'beach':
        return <FaUmbrellaBeach className="text-amber-500" size={13} />;
      case 'sight':
        return <FaLandmark className="text-rose-500" size={13} />;
      case 'hub':
        return <FaCompass className="text-sky-600" size={13} />;
      case 'service':
        return <FaConciergeBell className="text-emerald-600" size={13} />;
      case 'article':
        return <FaBookOpen className="text-indigo-500" size={13} />;
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <div className="relative flex items-center">
        <MdSearch className="absolute left-3.5 text-slate-400 pointer-events-none" size={18} />
        <input
          type="text"
          value={query}
          onFocus={() => {
            setIsOpen(true);
            ensureIndexLoaded();
          }}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
            ensureIndexLoaded();
          }}
          onKeyDown={handleInputKeyDown}
          placeholder={placeholder}
          aria-label={placeholder}
          className="bg-slate-100 hover:bg-slate-200/70 focus:bg-white text-slate-800 placeholder-slate-400 rounded-full py-2 pl-9 pr-8 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-cyan-500/30 border border-slate-200/80 transition-all w-40 sm:w-52 lg:w-64"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveIndex(-1);
            }}
            className="absolute right-2.5 text-slate-400 hover:text-slate-600 transition-colors"
            aria-label="Clear search"
          >
            <MdClose size={14} />
          </button>
        )}
      </div>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 sm:w-[420px] bg-white rounded-2xl shadow-2xl border border-slate-200/80 overflow-hidden z-50">
          {!hasQuery && (
            <div className="px-4 py-2 bg-slate-50/80 border-b border-slate-100 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {labels.popular}
              </span>
              {isLoading && (
                <span className="text-[10px] text-cyan-600 font-medium">{labels.loading}</span>
              )}
            </div>
          )}

          <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
            {filteredResults.length > 0 ? (
              filteredResults.map((item, idx) => {
                const isActive = idx === activeIndex;
                const metaParts = [labels[item.category], item.region].filter(Boolean);
                return (
                  <Link
                    key={`${item.href}-${idx}`}
                    href={localize(item.href)}
                    onClick={() => setIsOpen(false)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`flex items-center justify-between px-4 py-2.5 transition-colors group ${
                      isActive ? 'bg-cyan-50/80' : 'hover:bg-cyan-50/50'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-7 h-7 rounded-lg bg-slate-100 group-hover:bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                        {getIcon(item.category)}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-800 group-hover:text-cyan-700 truncate">
                          {item.title}
                        </div>
                        <div className="text-[10px] font-semibold text-slate-400 truncate">
                          <span className="uppercase tracking-wider">{metaParts.join(' • ')}</span>
                          {item.subtitle && (
                            <span className="font-normal text-slate-500"> — {item.subtitle}</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <FaChevronRight
                      size={10}
                      className={`flex-shrink-0 ml-2 transition-colors ${
                        isActive ? 'text-cyan-600' : 'text-slate-300 group-hover:text-cyan-600'
                      }`}
                    />
                  </Link>
                );
              })
            ) : (
              <div className="px-4 py-6 text-center text-xs text-slate-400 font-medium">
                {isLoading ? labels.loading : labels.empty}
              </div>
            )}
          </div>

          <div className="bg-slate-50 px-4 py-2.5 border-t border-slate-100 flex justify-between items-center gap-2">
            <Link
              href={localize('/articles')}
              onClick={() => setIsOpen(false)}
              className="text-[11px] font-bold text-cyan-600 hover:text-cyan-700 flex items-center gap-1"
            >
              <span>{labels.all_articles}</span>
              <FaChevronRight size={9} />
            </Link>
            <span className="text-[10px] text-slate-400 font-mono">
              {hasQuery ? '↑↓ Enter ESC' : 'ESC'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
