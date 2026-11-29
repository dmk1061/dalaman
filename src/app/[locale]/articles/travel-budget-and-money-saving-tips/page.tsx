import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaBus,
  FaCalculator,
  FaChevronRight,
  FaHome,
  FaLightbulb,
  FaMapMarkedAlt,
  FaQuestionCircle,
  FaShoppingBasket,
  FaTags,
  FaUtensils,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import BudgetClient from './BudgetClient';
import { buildPageMetadata } from '@/lib/seo';
import {
  BUDGET_FAQS,
  resolveBudgetLocale,
  type LocaleCode,
} from '@/lib/budget-hub';

type PageProps = {
  params: {
    locale: string;
  };
};

interface BudgetPageCopy {
  metaTitle: string;
  metaDescription: string;
  home: string;
  planningCrumb: string;
  pageCrumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  heroAlt: string;
  kpiBudgetDay: string;
  kpiMarketMeal: string;
  kpiShuttle: string;
  kpiFreeBeach: string;
  btnCalc: string;
  btnMarketFood: string;
  btnCatalog: string;
  btnResorts: string;
  btnPlaybook: string;
  btnFaq: string;
  btnMarketsHub: string;
}

const HERO_IMAGE = '/images/markets-crafts/fethiye-market.jpg';

const PAGE_COPY: Record<LocaleCode, BudgetPageCopy> = {
  ru: {
    metaTitle:
      'Бюджет поездки в Даламан и цены 2026: калькулятор, еда на рынках, жильё, транспорт и экономия 30–40%',
    metaDescription:
      'Подробный разбор цен в регионе Даламан на 2026 год: интерактивный калькулятор сметы, сколько стоит питаться на фермерских рынках (Pazar) и в локантах, цены на отели, шаттлы MUTTAŞ и музеи.',
    home: 'Главная',
    planningCrumb: 'Планирование',
    pageCrumb: 'Бюджет поездки и цены',
    eyebrow: 'ФИНАНСЫ И ПЛАНИРОВАНИЕ • СЕЗОН 2026',
    h1: 'Бюджет поездки в Даламан и цены 2026: честная смета и еда на рынках',
    lead: 'Рассчитайте точный бюджет своего отпуска от Датчи до Каша, посмотрите реальные цены в лирах и евро на рынках (Pazar), в локантах и дискаунтерах — и узнайте, как питаться вкусно и совсем недорого без ущерба для отдыха.',
    heroAlt: 'Свежие фрукты, овощи и специи на турецком еженедельном рынке в Фетхие',
    kpiBudgetDay: 'От 45–60 €/день (самостоятельно)',
    kpiMarketMeal: 'Гёзлеме на рынке ~2–4 € (70–150 ₺)',
    kpiShuttle: 'Шаттл DLM от 260 ₺ (~5–9 €)',
    kpiFreeBeach: 'Halk Plajı и руины Пинары — 0 €',
    btnCalc: 'Калькулятор сметы',
    btnMarketFood: 'Еда на рынках и цены',
    btnCatalog: 'Прейскурант 2026',
    btnResorts: 'Сравнение 6 курортов',
    btnPlaybook: 'Как сэкономить 30–40%',
    btnFaq: 'FAQ',
    btnMarketsHub: 'Календарь рынков Пн–Вс →',
  },
  en: {
    metaTitle:
      'Dalaman Travel Budget & 2026 Prices: Cost Calculator, Eating at Weekly Markets & 30–40% Savings',
    metaDescription:
      'Complete 2026 cost breakdown for the Dalaman Turquoise Coast: interactive trip budget calculator, real prices for eating at weekly Pazar markets & lokantas, hotels, MUTTAŞ shuttles, and museums.',
    home: 'Home',
    planningCrumb: 'Planning',
    pageCrumb: 'Travel Budget & Prices',
    eyebrow: 'COSTS & TRIP PLANNING • 2026 BENCHMARKS',
    h1: 'Dalaman Travel Budget & 2026 Prices: Interactive Planner & Market Food Guide',
    lead: 'Build a realistic daily and weekly budget from Datça to Kaş, compare real Turkish Lira and Euro prices at weekly Pazars, fish markets, and lokantas, and see how dining where locals shop cuts food bills in half.',
    heroAlt: 'Fresh produce, fruit and spices at Fethiye weekly farmers market in Turkey',
    kpiBudgetDay: 'From €45–60/day (DIY)',
    kpiMarketMeal: 'Market gözleme ~€1.8–3.8 (70–150 ₺)',
    kpiShuttle: 'DLM shuttles from 260 ₺ (~€5–9)',
    kpiFreeBeach: 'Halk Plajı & Pinara ruins: €0',
    btnCalc: 'Budget Calculator',
    btnMarketFood: 'Eating at Markets',
    btnCatalog: '2026 Price Catalog',
    btnResorts: '6 Resorts Compared',
    btnPlaybook: 'Save 30–40%',
    btnFaq: 'FAQ',
    btnMarketsHub: 'Mon–Sun Market Calendar →',
  },
  de: {
    metaTitle:
      'Reisebudget Dalaman & Preise 2026: Budget-Rechner, günstig essen auf Wochenmärkten & Spartipps',
    metaDescription:
      'Alle Urlaubspreise für Dalaman, Fethiye, Dalyan & Kaş 2026: interaktiver Budgetrechner, echte Preise für Wochenmärkte (Pazar) & Lokantas, Unterkünfte, MUTTAŞ-Busse und Museen.',
    home: 'Startseite',
    planningCrumb: 'Reiseplanung',
    pageCrumb: 'Reisebudget & Preise',
    eyebrow: 'KOSTEN & URLAUBSPLANUNG • SAISON 2026',
    h1: 'Reisebudget Dalaman & Preise 2026: Kalkulator & günstig essen auf Märkten',
    lead: 'Kalkulieren Sie Ihre Urlaubskosten von Datça bis Kaş, entdecken Sie echte Lira- und Euro-Preise auf Wochenmärkten (Pazar), dem Fischmarkt und in Lokantas und sparen Sie beim Essen 30–50 % ohne Verzicht.',
    heroAlt: 'Frisches Obst, Gemüse und Gewürze auf dem türkischen Wochenmarkt in Fethiye',
    kpiBudgetDay: 'Ab 45–60 €/Tag (individuell)',
    kpiMarketMeal: 'Markt-Gözleme ~2–4 € (70–150 ₺)',
    kpiShuttle: 'DLM-Shuttle ab 260 ₺ (~5–9 €)',
    kpiFreeBeach: 'Halk Plajı & Pinara gratis (0 €)',
    btnCalc: 'Budgetrechner',
    btnMarketFood: 'Essen auf Märkten',
    btnCatalog: 'Preisliste 2026',
    btnResorts: '6 Orte im Vergleich',
    btnPlaybook: '30–40 % sparen',
    btnFaq: 'FAQ',
    btnMarketsHub: 'Marktkalender Mo–So →',
  },
  tr: {
    metaTitle:
      '2026 Dalaman Tatil Bütçesi ve Fiyatlar: Maliyet Hesaplayıcı, Pazar Yemekleri ve Tasarruf Rehberi',
    metaDescription:
      'Datça’dan Kaş’a 2026 güncel tatil maliyetleri: etkileşimli bütçe hesaplayıcı, semt pazarlarında ekonomik beslenme ve güncel sebze-gözleme fiyatları, MUTTAŞ tarifeleri ve MüzeKart avantajları.',
    home: 'Ana Sayfa',
    planningCrumb: 'Seyahat Planı',
    pageCrumb: 'Tatil Bütçesi ve Fiyatlar',
    eyebrow: 'MALİYET VE BÜTÇE PLANLAMA • 2026 VERİLERİ',
    h1: '2026 Dalaman Tatil Bütçesi ve Fiyatlar: Maliyet Hesaplayıcı & Pazar Ekonomisi',
    lead: 'Konaklama, yeme-içme, ulaşım ve müze giderlerinizi seçerek tatil bütçenizi hesaplayın; semt pazarlarında, balık pazarında ve esnaf lokantalarında yerel fiyatlarla nasıl çok daha hesaplı ve lezzetli beslenebileceğinizi keşfedin.',
    heroAlt: 'Fethiye semt pazarında taze sebze, meyve ve baharat tezgâhları',
    kpiBudgetDay: 'Günlük ~45–60 €’dan itibaren',
    kpiMarketMeal: 'Pazarda gözleme ~70–150 ₺',
    kpiShuttle: 'DLM servisi 260 ₺’den başlar',
    kpiFreeBeach: 'Halk plajları & Pinara ücretsiz',
    btnCalc: 'Bütçe Hesaplayıcı',
    btnMarketFood: 'Pazarda Ucuz Yemek',
    btnCatalog: '2026 Fiyat Kataloğu',
    btnResorts: '6 Belde Karşılaştırması',
    btnPlaybook: '%30–40 Tasarruf',
    btnFaq: 'SSS',
    btnMarketsHub: 'Pzt–Paz Pazar Takvimi →',
  },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const activeLocale = resolveBudgetLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];
  return buildPageMetadata({
    locale: activeLocale,
    pathname: '/articles/travel-budget-and-money-saving-tips',
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: HERO_IMAGE,
  });
}

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ru' }, { locale: 'de' }, { locale: 'tr' }];
}

export default function TravelBudgetPage({ params }: PageProps) {
  const activeLocale = resolveBudgetLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: BUDGET_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question[activeLocale] || item.question.en,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer[activeLocale] || item.answer.en,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      <Header locale={activeLocale} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <main className="flex-grow">
        {/* Full-Width Budget & Market Economy Hero */}
        <section className="relative min-h-[360px] sm:min-h-[410px] flex items-center overflow-hidden">
          <Image
            src={HERO_IMAGE}
            alt={copy.heroAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-900/75 to-slate-950/92" />

          <div className="relative z-10 portal-container py-10 md:py-14">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex flex-wrap items-center gap-2 text-xs font-semibold text-white/85 bg-slate-900/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 mb-5"
            >
              <Link
                href={`/${activeLocale}`}
                className="hover:text-cyan-300 inline-flex items-center gap-1.5 transition-colors"
              >
                <FaHome size={11} className="text-cyan-300" />
                <span>{copy.home}</span>
              </Link>
              <FaChevronRight size={9} className="text-white/40" />
              <Link
                href={`/${activeLocale}/articles`}
                className="hover:text-cyan-300 transition-colors"
              >
                {copy.planningCrumb}
              </Link>
              <FaChevronRight size={9} className="text-white/40" />
              <span className="text-white font-bold">{copy.pageCrumb}</span>
            </nav>

            <span className="block text-emerald-300 font-bold text-xs uppercase tracking-widest mb-2.5">
              {copy.eyebrow}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight max-w-4xl leading-tight mb-4 drop-shadow">
              {copy.h1}
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-slate-100/95 max-w-3xl font-medium leading-relaxed mb-5">
              {copy.lead}
            </p>

            {/* 4 Key Cost Benchmarks */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-cyan-100">
                {copy.kpiBudgetDay}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-emerald-200">
                {copy.kpiMarketMeal}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-cyan-100">
                {copy.kpiShuttle}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-amber-200">
                {copy.kpiFreeBeach}
              </span>
            </div>

            {/* Quick Section Anchors + Link to Weekly Markets Hub */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#budget-calculator"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-cyan-600/25"
              >
                <FaCalculator size={12} />
                <span>{copy.btnCalc}</span>
              </a>
              <a
                href="#eat-at-market"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-emerald-600/25"
              >
                <FaUtensils size={12} />
                <span>{copy.btnMarketFood}</span>
              </a>
              <a
                href="#price-catalog"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaTags size={12} className="text-amber-300" />
                <span>{copy.btnCatalog}</span>
              </a>
              <a
                href="#resort-tiers"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaMapMarkedAlt size={12} className="text-sky-300" />
                <span>{copy.btnResorts}</span>
              </a>
              <a
                href="#saving-playbook"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaLightbulb size={12} className="text-emerald-300" />
                <span>{copy.btnPlaybook}</span>
              </a>
              <a
                href="#budget-faq"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaQuestionCircle size={12} className="text-indigo-300" />
                <span>{copy.btnFaq}</span>
              </a>
              <Link
                href={`/${activeLocale}/markets-crafts`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold tracking-wide transition-colors shadow-lg"
              >
                <FaBus size={11} className="hidden" />
                <FaShoppingBasket size={12} />
                <span>{copy.btnMarketsHub}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Interactive Budget Hub */}
        <section className="py-10 md:py-14">
          <div className="portal-container">
            <BudgetClient locale={activeLocale} />
          </div>
        </section>
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
