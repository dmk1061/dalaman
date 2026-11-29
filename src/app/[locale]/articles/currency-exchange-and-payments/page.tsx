import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaCalculator,
  FaChevronRight,
  FaCoins,
  FaCreditCard,
  FaExchangeAlt,
  FaHome,
  FaMoneyBillWave,
  FaQuestionCircle,
  FaShieldAlt,
  FaUniversity,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import CurrencyClient from './CurrencyClient';
import { buildPageMetadata } from '@/lib/seo';
import {
  CURRENCY_FAQS,
  resolveCurrencyLocale,
  type LocaleCode,
} from '@/lib/currency-hub';

type PageProps = {
  params: {
    locale: string;
  };
};

interface CurrencyPageCopy {
  metaTitle: string;
  metaDescription: string;
  home: string;
  planningCrumb: string;
  pageCrumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  heroAlt: string;
  kpiMaxNote: string;
  kpiDccTrap: string;
  kpiAtmBest: string;
  kpiDoviz: string;
  btnConverter: string;
  btnCards: string;
  btnAtm: string;
  btnCashDoviz: string;
  btnWhereCash: string;
  btnFaq: string;
  btnBudgetHub: string;
}

const HERO_IMAGE = '/images/nightlife/fethiye-marina.jpg';

const PAGE_COPY: Record<LocaleCode, CurrencyPageCopy> = {
  ru: {
    metaTitle:
      'Валюта, обмен денег и карты в Турции 2026: лиры, симулятор DCC, какие карты работают (РФ/ЕС), ATM без комиссии и Döviz',
    metaDescription:
      'Финансовый гид по Даламану, Фетхие и Кашу на 2026 год: живой конвертер валют + калькулятор пачки 200 ₺, статус карт Мир/Letim/UnionPay/Visa, банкоматы PTT/Halkbank/TAM ATM и ловушка DCC 8–14%.',
    home: 'Главная',
    planningCrumb: 'Планирование',
    pageCrumb: 'Валюта, обмен и карты',
    eyebrow: 'ФИНАНСЫ, КУРСЫ И КАРТЫ • СЕЗОН 2026',
    h1: 'Валюта, обмен денег и карты в Турции 2026: как платить без скрытых комиссий 8–14%',
    lead: 'Живой калькулятор курса лиры и симулятор переплат DCC, честный статус всех карт (иностранные Visa/MC, Мир, закрытие Letim 30.11.2026, UnionPay), рейтинг банкоматов PTT/Halkbank/TAM и правила обмена наличных.',
    heroAlt: 'Вечерняя набережная и марина Фетхие — центр курортной жизни, кафе и обменных пунктов',
    kpiMaxNote: 'Макс. купюра — 200 ₺',
    kpiDccTrap: 'Ловушка DCC: -8–14%',
    kpiAtmBest: 'PTT / Halkbank: 0% ATM',
    kpiDoviz: 'Döviz: 0% комиссия за обмен',
    btnConverter: 'Конвертер + DCC-симулятор',
    btnCards: 'Какие карты работают',
    btnAtm: 'Банкоматы (ATM) и DCC',
    btnCashDoviz: 'Купюры $100/€ и Döviz',
    btnWhereCash: 'Где нужна наличка + фразы',
    btnFaq: 'FAQ',
    btnBudgetHub: 'Бюджет поездки и цены →',
  },
  en: {
    metaTitle:
      'Money, Currency Exchange & Cards in Turkey 2026: Lira Converter, DCC Simulator, Best ATMs (PTT/Halkbank) & Döviz',
    metaDescription:
      'Complete 2026 financial playbook for Dalaman, Fethiye & Kaş: live TRY converter & 200 ₺ stack counter, Wise/Revolut/credit cards, Letim/Mir 2026 status, PTT/Halkbank 0% ATMs, and dodging the 14% DCC scam.',
    home: 'Home',
    planningCrumb: 'Planning',
    pageCrumb: 'Currency & Cards',
    eyebrow: 'MONEY, FX & PAYMENTS • 2026 GUIDE',
    h1: 'Money, Currency Exchange & Cards Around Dalaman (2026): Dodge the 8–14% Traps',
    lead: 'Live Turkish Lira converter with a 200 ₺ bill-stack estimator and DCC loss simulator, full card acceptance matrix, ATM operator fee ratings (PTTMatik, Halkbank, TAM, Euronet), and licensed Döviz cash swap rules.',
    heroAlt: 'Fethiye marina waterfront lined with cafes, yachts and downtown financial streets',
    kpiMaxNote: 'Top note: 200 ₺',
    kpiDccTrap: 'DCC Trap: -8–14% loss',
    kpiAtmBest: 'PTT / Halkbank: 0% ATM fee',
    kpiDoviz: 'Döviz: 0% commission swaps',
    btnConverter: 'Converter + DCC Check',
    btnCards: 'Cards Matrix 2026',
    btnAtm: 'ATM Fees & DCC Screen',
    btnCashDoviz: 'Notes & Döviz Booths',
    btnWhereCash: 'Cash Spots & Phrases',
    btnFaq: 'FAQ',
    btnBudgetHub: '2026 Travel Budget & Prices →',
  },
  de: {
    metaTitle:
      'Währung, Geldwechsel & Karten Türkei 2026: Lira-Rechner, DCC-Falle, beste Geldautomaten & Döviz',
    metaDescription:
      'Praxis-Guide für Dalaman, Fethiye & Kaş 2026: Live-Währungsrechner mit 200-₺-Bündel-Check & DCC-Simulator, Visa/Mastercard/Girocard, gebührenfreie ATMs (PTT, Halkbank) und Geldwechsel bei Döviz.',
    home: 'Startseite',
    planningCrumb: 'Reiseplanung',
    pageCrumb: 'Währung, Geldwechsel & Karten',
    eyebrow: 'FINANZEN, KURSE & KARTEN • SAISON 2026',
    h1: 'Währung, Geldwechsel & Kartenzahlung um Dalaman 2026: Keine 8–14 % verlieren',
    lead: 'Live-Lira-Rechner mit DCC-Verlustsimulator und 200-₺-Scheinrechner, Übersicht zu Kreditkarten & Girocard, echte Automatengebühren (PTTMatik, Halkbank, TAM, Euronet) und faire Wechselstuben.',
    heroAlt: 'Abendliche Uferpromenade und Marina in Fethiye im Zentrum der Urlaubsregion',
    kpiMaxNote: 'Größter Schein: 200 ₺',
    kpiDccTrap: 'DCC-Falle: -8–14 % Verlust',
    kpiAtmBest: 'PTT / Halkbank: oft 0 % Gebühr',
    kpiDoviz: 'Döviz: 0 % Wechselgebühr',
    btnConverter: 'Rechner + DCC-Test',
    btnCards: 'Welche Karten gelten',
    btnAtm: 'Geldautomaten & DCC',
    btnCashDoviz: 'Scheine & Döviz',
    btnWhereCash: 'Wo Bar-Lira nötig ist',
    btnFaq: 'FAQ',
    btnBudgetHub: 'Reisebudget & Preise 2026 →',
  },
  tr: {
    metaTitle:
      '2026 Dalaman Ödemeler, TAM ATM Ağı, Döviz ve Kur İpuçları: DCC Tuzağı & Kart Rehberi',
    metaDescription:
      'Datça’dan Kaş’a 2026 finans ve ödeme rehberi: canlı kur ve 200 ₺ deste hesaplayıcı, yerli/yabancı kart durumları, TAM ATM ücretsiz ağı, gurbetçiler için %8–14 DCC uyarısı ve döviz büroları.',
    home: 'Ana Sayfa',
    planningCrumb: 'Seyahat Planı',
    pageCrumb: 'Döviz, Ödeme ve Kartlar',
    eyebrow: 'DÖVİZ, ATM VE KART REHBERİ • 2026',
    h1: 'Kıyıda Ödemeler, TAM ATM, Döviz ve Kart Kullanımı (2026): Kur Kaybını Önleyin',
    lead: 'Canlı TL çevirici, 200 ₺ banknot sayısı ve DCC fark simülatörü, yurt içi Troy/TAM ATM ağı ile yabancı/gurbetçi kartları için PTTMatik ve döviz bürosu stratejileri.',
    heroAlt: 'Fethiye marina ve sahil bandı — çarşı, restoran ve döviz bürolarının merkezi',
    kpiMaxNote: 'En büyük kupür: 200 ₺',
    kpiDccTrap: 'DCC Tuzağı: -%8–14 fark',
    kpiAtmBest: 'TAM ATM & PTT: %0 komisyon',
    kpiDoviz: 'Döviz Büroları: %0 komisyon',
    btnConverter: 'Çevirici + DCC Testi',
    btnCards: 'Kartlar Matrisi',
    btnAtm: 'ATM & TAM Ağı',
    btnCashDoviz: 'Banknotlar & Döviz',
    btnWhereCash: 'Nakit Gereken Yerler',
    btnFaq: 'SSS',
    btnBudgetHub: '2026 Tatil Bütçesi & Fiyatlar →',
  },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const activeLocale = resolveCurrencyLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];
  return buildPageMetadata({
    locale: activeLocale,
    pathname: '/articles/currency-exchange-and-payments',
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: HERO_IMAGE,
  });
}

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ru' }, { locale: 'de' }, { locale: 'tr' }];
}

export default function CurrencyExchangePage({ params }: PageProps) {
  const activeLocale = resolveCurrencyLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: CURRENCY_FAQS.map((item) => ({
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
        {/* Full-Width Financial Hub Hero */}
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

            <span className="block text-cyan-300 font-bold text-xs uppercase tracking-widest mb-2.5">
              {copy.eyebrow}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight max-w-4xl leading-tight mb-4 drop-shadow">
              {copy.h1}
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-slate-100/95 max-w-3xl font-medium leading-relaxed mb-5">
              {copy.lead}
            </p>

            {/* 4 Key KPI Badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-cyan-100">
                {copy.kpiMaxNote}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-rose-500/20 backdrop-blur-sm border border-rose-400/30 text-xs font-bold text-rose-200">
                {copy.kpiDccTrap}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-emerald-500/20 backdrop-blur-sm border border-emerald-400/30 text-xs font-bold text-emerald-200">
                {copy.kpiAtmBest}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-amber-200">
                {copy.kpiDoviz}
              </span>
            </div>

            {/* 6 Anchors + Link to Travel Budget Hub */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#converter-dcc"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-cyan-600/25"
              >
                <FaCalculator size={12} />
                <span>{copy.btnConverter}</span>
              </a>
              <a
                href="#cards-matrix"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-emerald-600/25"
              >
                <FaCreditCard size={12} />
                <span>{copy.btnCards}</span>
              </a>
              <a
                href="#atm-guide"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaUniversity size={12} className="text-amber-300" />
                <span>{copy.btnAtm}</span>
              </a>
              <a
                href="#cash-doviz"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaExchangeAlt size={12} className="text-sky-300" />
                <span>{copy.btnCashDoviz}</span>
              </a>
              <a
                href="#where-cash"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaMoneyBillWave size={12} className="text-emerald-300" />
                <span>{copy.btnWhereCash}</span>
              </a>
              <a
                href="#currency-faq"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaQuestionCircle size={12} className="text-indigo-300" />
                <span>{copy.btnFaq}</span>
              </a>
              <Link
                href={`/${activeLocale}/articles/travel-budget-and-money-saving-tips`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold tracking-wide transition-colors shadow-lg"
              >
                <FaShieldAlt size={11} className="hidden" />
                <FaCoins size={12} />
                <span>{copy.btnBudgetHub}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Main Interactive Financial Hub */}
        <section className="py-10 md:py-14">
          <div className="portal-container">
            <CurrencyClient locale={activeLocale} />
          </div>
        </section>
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
