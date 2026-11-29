import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaChevronRight,
  FaClock,
  FaExclamationTriangle,
  FaHome,
  FaMobileAlt,
  FaPlaneArrival,
  FaQuestionCircle,
  FaSignal,
  FaSimCard,
  FaWifi,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import ConnectivityClient from './ConnectivityClient';
import { buildPageMetadata } from '@/lib/seo';
import {
  CONNECTIVITY_FAQS,
  resolveConnectivityLocale,
  type LocaleCode,
} from '@/lib/connectivity-hub';

type PageProps = {
  params: {
    locale: string;
  };
};

interface ConnectivityPageCopy {
  metaTitle: string;
  metaDescription: string;
  home: string;
  planningCrumb: string;
  pageCrumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  heroAlt: string;
  kpiBtk: string;
  kpiCityVsDlm: string;
  kpiDualSim: string;
  kpiImeiTax: string;
  btnWizard: string;
  btnBtk: string;
  btnCarriers: string;
  btnImeiCalc: string;
  btnWifi: string;
  btnFaq: string;
  btnAirportHub: string;
}

const HERO_IMAGE = '/images/airport-dlm/dlm-terminal-exterior.jpg';

const PAGE_COPY: Record<LocaleCode, ConnectivityPageCopy> = {
  ru: {
    metaTitle:
      'Связь, интернет, SIM и eSIM в Турции 2026: блокировка BTK, тарифы Turkcell/Vodafone и налог IMEI 54 258 ₺',
    metaDescription:
      'Актуальный гид по мобильной связи в Даламане на 2026 год: подборщик интернета под ваш срок, почему eSIM нужно ставить до вылета (BTK), сравнение Turkcell/Vodafone/Türk Telekom и калькулятор 120/240 дней IMEI.',
    home: 'Главная',
    planningCrumb: 'Планирование',
    pageCrumb: 'Связь, интернет и eSIM',
    eyebrow: 'СВЯЗЬ, МОБИЛЬНЫЙ ИНТЕРНЕТ И ЗАКОН BTK • 2026',
    h1: 'Связь и интернет в Турции 2026: правила eSIM (BTK), SIM-карты и лимит 120 дней',
    lead: 'Как не остаться без сети после посадки в Даламане: установите travel-eSIM до вылета (из-за блокировки BTK), не отдавайте 45–60 € на стойке прилёта, сравните покрытие Turkcell в горах и проверьте свой срок по калькулятору 120/240 дней IMEI.',
    heroAlt: 'Здание терминала аэропорта Даламан (DLM) — точка прилёта с бесплатным Wi-Fi на 240 минут',
    kpiBtk: 'eSIM ставить ДО вылета (блокировка BTK)',
    kpiCityVsDlm: 'Город 1 000–1 800 ₺ vs DLM 45–60 €',
    kpiDualSim: '120 + 120 дней (Dual-SIM)',
    kpiImeiTax: 'Налог IMEI 2026: 54 258 ₺',
    btnWizard: 'Подборщик интернета',
    btnBtk: 'Блокировка BTK и шаги',
    btnCarriers: 'Turkcell vs Vodafone vs TT',
    btnImeiCalc: 'Калькулятор 120 дней IMEI',
    btnWifi: 'Wi-Fi и удалёнка + фразы',
    btnFaq: 'FAQ',
    btnAirportHub: 'Wi-Fi и прилёт в DLM →',
  },
  en: {
    metaTitle:
      'Mobile Data, eSIMs & Turkey 120-Day IMEI Rule 2026: BTK Block, Turkcell vs Vodafone & Airport Markups',
    metaDescription:
      'Complete 2026 Dalaman coast mobile connectivity hub: interactive connection wizard, why foreign eSIMs must be installed BEFORE flying (BTK block), Turkcell/Vodafone city rates vs DLM kiosks & 120/240-day IMEI calculator.',
    home: 'Home',
    planningCrumb: 'Planning',
    pageCrumb: 'Mobile Data & eSIM',
    eyebrow: 'MOBILE DATA, eSIM & BTK RULES • 2026 GUIDE',
    h1: 'Mobile Data, eSIMs & Tourist SIM Cards Around Dalaman (2026 Rules)',
    lead: 'Pick the smartest setup for your stay: avoid Turkey’s domestic BTK travel-eSIM block by installing at home, skip €45–60 arrivals desk markups using DLM’s 240-min free Wi-Fi, and calculate the 120/240-day IMEI rule.',
    heroAlt: 'Dalaman International Airport terminal exterior — free 240-minute Wi-Fi zone for arriving passengers',
    kpiBtk: 'Install eSIM BEFORE flight (BTK block)',
    kpiCityVsDlm: 'Town ~1,000–1,800 ₺ vs DLM €45–60',
    kpiDualSim: '120 + 120 days (Dual-SIM)',
    kpiImeiTax: '2026 IMEI Tax: 54,258 ₺',
    btnWizard: 'Connection Wizard',
    btnBtk: 'BTK Block & Arrival Steps',
    btnCarriers: 'Turkcell vs Vodafone vs TT',
    btnImeiCalc: '120-Day IMEI Calculator',
    btnWifi: 'Coastal Wi-Fi & Phrases',
    btnFaq: 'FAQ',
    btnAirportHub: 'DLM Airport Free Wi-Fi Guide →',
  },
  de: {
    metaTitle:
      'Internet, eSIM & SIM-Karte Türkei 2026: BTK-Sperre, kein EU-Roaming, Turkcell-Preise & 120-Tage-Regel',
    metaDescription:
      'Praxis-Guide für Dalaman & Türkische Ägäis 2026: Tarif-Berater, warum Reise-eSIMs vor Abflug geladen werden müssen, kein EU-Roaming, Turkcell vs. Vodafone vs. DLM-Kiosk & 120/240-Tage-IMEI-Rechner.',
    home: 'Startseite',
    planningCrumb: 'Reiseplanung',
    pageCrumb: 'Mobilfunk & eSIM',
    eyebrow: 'MOBILFUNK, eSIM & BTK-REGELN • SAISON 2026',
    h1: 'Mobilfunk, eSIM & Touristen-SIM in Dalaman 2026: BTK-Sperre & 120-Tage-Frist',
    lead: 'So sparen Sie sich Roaming-Schocks und Terminal-Aufschläge: Daten-Roaming vor Landung abschalten (kein EU-Roaming!), eSIM wegen der BTK-Sperre zu Hause installieren und 120/240-Tage-IMEI-Frist prüfen.',
    heroAlt: 'Außenansicht Flughafen Dalaman (DLM) — 240 Minuten Gratis-WLAN für Ankommende',
    kpiBtk: 'eSIM VOR Abflug laden (BTK-Sperre)',
    kpiCityVsDlm: 'Stadt ~1.000–1.800 ₺ vs. DLM 45–60 €',
    kpiDualSim: '120 + 120 Tage (Dual-SIM)',
    kpiImeiTax: 'IMEI-Steuer 2026: 54.258 ₺',
    btnWizard: 'Tarif-Berater',
    btnBtk: 'EU-Roaming & BTK-Ablauf',
    btnCarriers: 'Turkcell vs. Vodafone vs. TT',
    btnImeiCalc: '120-Tage-IMEI-Rechner',
    btnWifi: 'WLAN, Homeoffice & Sätze',
    btnFaq: 'FAQ',
    btnAirportHub: 'DLM Flughafen-WLAN-Guide →',
  },
  tr: {
    metaTitle:
      '2026 Dalaman Mobil İnternet, Operatör Kapsama, BTK eSIM ve 120 Gün IMEI Rehberi',
    metaDescription:
      'Muğla–Kaş kıyısında Turkcell, Vodafone ve Türk Telekom çekim gerçeği; yurt dışından gelen misafirler için BTK eSIM kısıtı, havalimanı vs ilçe bayi fiyatları ve 120+120 gün IMEI hesaplayıcı.',
    home: 'Ana Sayfa',
    planningCrumb: 'Seyahat Planı',
    pageCrumb: 'İnternet, SIM ve eSIM',
    eyebrow: 'MOBİL BAĞLANTI, KAPSAMA VE BTK • 2026',
    h1: 'Dalaman ve Muğla’da Mobil İnternet 2026: Operatörler, BTK eSIM ve IMEI Kuralı',
    lead: 'Dağ geçitlerinde ve bakir koylarda hangi hat çeker? Yurt dışından gelen gurbetçi ve misafirler için uçuş öncesi travel-eSIM kuralları, ilçe bayii vs DLM fiyat farkı ve 120/240 gün IMEI hesaplayıcısı.',
    heroAlt: 'Dalaman Havalimanı (DLM) terminal binası — 240 dakika ücretsiz Wi-Fi noktası',
    kpiBtk: 'Yabancı eSIM uçuş ÖNCESİ yüklenmeli',
    kpiCityVsDlm: 'İlçe ~1.000–1.800 ₺ vs DLM 45–60 €',
    kpiDualSim: '120 + 120 gün (Çift IMEI)',
    kpiImeiTax: '2026 IMEI Harcı: 54.258 ₺',
    btnWizard: 'Bağlantı Seçici',
    btnBtk: 'BTK ve İniş Adımları',
    btnCarriers: 'Turkcell / Vodafone / TT',
    btnImeiCalc: '120 Gün IMEI Hesaplayıcı',
    btnWifi: 'Wi-Fi & Bayi Cümleleri',
    btnFaq: 'SSS',
    btnAirportHub: 'DLM Ücretsiz Wi-Fi Rehberi →',
  },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const activeLocale = resolveConnectivityLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];
  return buildPageMetadata({
    locale: activeLocale,
    pathname: '/articles/mobile-connection-and-internet-sim-cards',
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: HERO_IMAGE,
  });
}

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ru' }, { locale: 'de' }, { locale: 'tr' }];
}

export default function ConnectivityPage({ params }: PageProps) {
  const activeLocale = resolveConnectivityLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: CONNECTIVITY_FAQS.map((item) => ({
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
        {/* Full-Width Connectivity Hero */}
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

            {/* 4 Key Connectivity Pills */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1.5 rounded-lg bg-amber-500/20 backdrop-blur-sm border border-amber-400/30 text-xs font-bold text-amber-200">
                {copy.kpiBtk}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-emerald-500/20 backdrop-blur-sm border border-emerald-400/30 text-xs font-bold text-emerald-200">
                {copy.kpiCityVsDlm}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-cyan-100">
                {copy.kpiDualSim}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-rose-500/20 backdrop-blur-sm border border-rose-400/30 text-xs font-bold text-rose-200">
                {copy.kpiImeiTax}
              </span>
            </div>

            {/* Anchors + DLM Wi-Fi CTA */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#selector-wizard"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-cyan-600/25"
              >
                <FaMobileAlt size={12} />
                <span>{copy.btnWizard}</span>
              </a>
              <a
                href="#btk-esim-alert"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-emerald-600/25"
              >
                <FaExclamationTriangle size={12} />
                <span>{copy.btnBtk}</span>
              </a>
              <a
                href="#carriers-compare"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaSignal size={12} className="text-emerald-300" />
                <span>{copy.btnCarriers}</span>
              </a>
              <a
                href="#imei-120-calc"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaClock size={12} className="text-amber-300" />
                <span>{copy.btnImeiCalc}</span>
              </a>
              <a
                href="#wifi-remote"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaWifi size={12} className="text-sky-300" />
                <span>{copy.btnWifi}</span>
              </a>
              <a
                href="#connectivity-faq"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaQuestionCircle size={12} className="text-indigo-300" />
                <span>{copy.btnFaq}</span>
              </a>
              <Link
                href={`/${activeLocale}/articles/airport-dalaman#scenarios`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold tracking-wide transition-colors shadow-lg"
              >
                <FaSimCard size={11} className="hidden" />
                <FaPlaneArrival size={12} />
                <span>{copy.btnAirportHub}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Main Interactive Connectivity Hub */}
        <section className="py-10 md:py-14">
          <div className="portal-container">
            <ConnectivityClient locale={activeLocale} />
          </div>
        </section>
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
