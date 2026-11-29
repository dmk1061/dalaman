import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaBalanceScale,
  FaCalculator,
  FaCheckSquare,
  FaChevronRight,
  FaHome,
  FaMapMarkerAlt,
  FaPassport,
  FaQuestionCircle,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import RealEstateClient from './RealEstateClient';
import { buildPageMetadata } from '@/lib/seo';
import {
  REAL_ESTATE_FAQS,
  resolveRealEstateLocale,
  type LocaleCode,
} from '@/lib/real-estate-hub';

export const REAL_ESTATE_HERO_IMAGE = '/images/islands-bays/selimiye-bay.jpg';

interface RealEstatePageCopy {
  metaTitle: string;
  metaDescription: string;
  home: string;
  servicesCrumb: string;
  planningCrumb: string;
  pageCrumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  heroAlt: string;
  kpiTapu: string;
  kpiLaw7464: string;
  kpiTax: string;
  kpiHubs: string;
  btnCalc: string;
  btnDistricts: string;
  btnLaws: string;
  btnChecks: string;
  btnFaq: string;
  btnResidency: string;
}

const PAGE_COPY: Record<LocaleCode, RealEstatePageCopy> = {
  ru: {
    metaTitle:
      'Недвижимость в Даламане, Фетхие, Гёджеке и Каше (2026): покупка, долгосрочная аренда и законы',
    metaDescription:
      'Информационно-аналитический хаб по недвижимости региона Даламан 2026: калькулятор налогов сделки (Tapu Harcı 4%) и первого месяца аренды, порог $200k для ВНЖ, Закон №7464 о посуточной аренде и 6 районов.',
    home: 'Главная',
    servicesCrumb: 'Услуги',
    planningCrumb: 'Планирование',
    pageCrumb: 'Недвижимость',
    eyebrow: 'АНАЛИТИКА РЫНКА И ЗАКОНОВ 2026 • ДАЛАМАН — ФЕТХИЕ — КАШ',
    h1: 'Недвижимость в регионе Даламан 2026: покупка, долгая аренда и законы',
    lead: 'Без навязанных агентств и старых мифов: калькулятор реального бюджета сделки (Tapu Harcı 4%, Ekspertiz) и заселения в аренду, разбор 6 районов побережья, Закон №7464 против нелегального Airbnb и порог $200 000 USD для ВНЖ.',
    heroAlt: 'Спокойная бухта Селимие с зелёными берегами и яхтами на Бирюзовом побережье Турции',
    kpiTapu: 'ВНЖ по ТАПУ от $200k USD',
    kpiLaw7464: 'Закон №7464: лимит 100 дней',
    kpiTax: 'Налог сделки Tapu Harcı 4%',
    kpiHubs: '6 районов: от €95k до €1.5M+',
    btnCalc: 'Калькулятор покупки и аренды',
    btnDistricts: 'Сравнить 6 районов',
    btnLaws: '4 закона 2026 года',
    btnChecks: 'Чеклист перед задатком',
    btnFaq: 'FAQ',
    btnResidency: 'Правила ВНЖ (İkamet) →',
  },
  en: {
    metaTitle:
      'Dalaman, Fethiye, Göcek & Kaş Real Estate (2026): Buying, Long-Term Rent & Property Laws',
    metaDescription:
      'Analytical 2026 guide to property around Dalaman: purchase closing tax (4% Tapu Harcı) & rental move-in calculator, $200k residency rule, Law 7464 Airbnb limits, and 6 coastal districts.',
    home: 'Home',
    servicesCrumb: 'Services',
    planningCrumb: 'Planning',
    pageCrumb: 'Real Estate',
    eyebrow: '2026 PROPERTY MARKET & LAW GUIDE • DALAMAN — FETHİYE — KAŞ',
    h1: 'Real Estate Around Dalaman in 2026: Buying, Long-Term Rentals & Laws',
    lead: 'Pure analytical guidance without pushy lead forms: calculate real 4% title deed closing fees or move-in rental budgets, compare 6 coastal districts, understand Law 7464 short-let rules, and verify the $200k residency valuation floor.',
    heroAlt: 'Calm turquoise bay of Selimiye framed by green coastal hills near Marmaris and Dalaman',
    kpiTapu: 'Property İkamet from $200k',
    kpiLaw7464: 'Law 7464: 100-Day Short-Let Cap',
    kpiTax: '4% Title Transfer Tax',
    kpiHubs: '6 Hubs: €95k Apts to €1.5M+ Villas',
    btnCalc: 'Buy / Rent Calculator',
    btnDistricts: '6 Coastal Districts',
    btnLaws: '4 Laws of 2026',
    btnChecks: 'Due Diligence Checklist',
    btnFaq: 'FAQ',
    btnResidency: '2026 Residency Rules →',
  },
  de: {
    metaTitle:
      'Immobilien Dalaman, Fethiye, Göcek & Kaş (2026): Kauf, Langzeitmiete & Gesetze',
    metaDescription:
      'Analytischer Immobilien-Hub 2026 für die Region Dalaman: Kaufnebenkosten-Rechner (4 % Tapu Harcı) & Miet-Startbudget, 200.000-USD-İkamet-Grenze, Airbnb-Gesetz Nr. 7464 & 6 Lagen.',
    home: 'Startseite',
    servicesCrumb: 'Services',
    planningCrumb: 'Planung',
    pageCrumb: 'Immobilien',
    eyebrow: 'IMMOBILIENMARKT & RECHTSLAGE 2026 • DALAMAN — FETHİYE — KAŞ',
    h1: 'Immobilien in der Region Dalaman 2026: Kauf, Langzeitmiete & Gesetze',
    lead: 'Klare Fakten ohne Makler-Spam: Berechnen Sie reale 4-%-Kaufnebenkosten oder den Kapitalbedarf beim Einzug in eine Jahresmiete, vergleichen Sie 6 Küstenorte und prüfen Sie Gesetz Nr. 7464 sowie die 200.000-USD-Grenze.',
    heroAlt: 'Ruhige türkisfarbene Bucht von Selimiye an der türkischen Ägäis nahe Dalaman',
    kpiTapu: 'Eigentums-İkamet ab 200.000 $',
    kpiLaw7464: 'Gesetz Nr. 7464: ≤100 Tage',
    kpiTax: '4 % Grunderwerbsteuer',
    kpiHubs: '6 Regionen: 95k € bis 1,5M+ €',
    btnCalc: 'Kauf- & Mietrechner',
    btnDistricts: '6 Lagen im Vergleich',
    btnLaws: '4 Gesetze 2026',
    btnChecks: 'Prüfliste vor Anzahlung',
    btnFaq: 'FAQ',
    btnResidency: 'İkamet-Regeln 2026 →',
  },
  tr: {
    metaTitle:
      'Dalaman, Fethiye, Göcek ve Kaş Emlak Rehberi (2026): Satın Alma, Uzun Dönem Kira ve Yasalar',
    metaDescription:
      '2026 Dalaman bölgesi gayrimenkul analiz merkezi: %4 Tapu Harcı ve kira başlangıç bütçesi hesaplayıcı, 7464 sayılı günlük kiralama yasası, $200k yabancı ikamet sınırı ve 6 bölge.',
    home: 'Ana Sayfa',
    servicesCrumb: 'Hizmetler',
    planningCrumb: 'Planlama',
    pageCrumb: 'Emlak ve Konut',
    eyebrow: 'GAYRİMENKUL ANALİZİ VE MEVZUAT 2026 • DALAMAN — FETHİYE — KAŞ',
    h1: 'Dalaman Bölgesinde Emlak 2026: Satın Alma, Uzun Dönem Kiralama ve Kurallar',
    lead: 'Form veya aracılık olmadan tamamen şeffaf analiz: %4 Tapu Harcı ve noter/depozito başlangıç bütçesi hesaplayıcısı, 6 kıyı bölgesinin fiyat ve aidat karşılaştırması, 7464 sayılı kanun ve İskan kontrolleri.',
    heroAlt: 'Muğla kıyılarında yemyeşil tepelerle çevrili sakin Selimiye koyu',
    kpiTapu: 'Yabancı İkameti $200k Eşiği',
    kpiLaw7464: '7464 Sayılı Kanun (100 Gün)',
    kpiTax: '%4 Tapu Devir Harcı',
    kpiHubs: '6 Bölge: €95k Daire – €1.5M+ Villa',
    btnCalc: 'Alım / Kira Hesaplayıcı',
    btnDistricts: '6 Bölgeyi Karşılaştır',
    btnLaws: '2026’nın 4 Yasası',
    btnChecks: 'Tapu ve İskan Kontrolü',
    btnFaq: 'SSS',
    btnResidency: '2026 İkamet Rehberi →',
  },
};

export function buildRealEstateMetadata(locale: string): Metadata {
  const activeLocale = resolveRealEstateLocale(locale);
  const copy = PAGE_COPY[activeLocale];

  return buildPageMetadata({
    locale: activeLocale,
    pathname: '/services/real-estate',
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: REAL_ESTATE_HERO_IMAGE,
  });
}

export default function RealEstateHubPage({
  locale,
  section = 'services',
}: {
  locale: string;
  section?: 'services' | 'articles';
}) {
  const activeLocale = resolveRealEstateLocale(locale);
  const copy = PAGE_COPY[activeLocale];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: REAL_ESTATE_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question[activeLocale],
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer[activeLocale],
      },
    })),
  };

  const parentHref =
    section === 'articles' ? `/${activeLocale}/articles` : `/${activeLocale}/services`;
  const parentLabel =
    section === 'articles' ? copy.planningCrumb : copy.servicesCrumb;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900">
      <Header locale={activeLocale} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main className="flex-grow">
        {/* Full-bleed Hero */}
        <section className="relative bg-slate-950 overflow-hidden pt-28 pb-16 md:pt-32 md:pb-20">
          <Image
            src={REAL_ESTATE_HERO_IMAGE}
            alt={copy.heroAlt}
            fill
            priority
            className="object-cover opacity-50"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/35" />

          <div className="portal-container relative z-10">
            {/* Breadcrumbs */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs text-slate-300/90 mb-5"
            >
              <Link
                href={`/${activeLocale}`}
                className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
              >
                <FaHome size={11} className="text-cyan-300" />
                <span>{copy.home}</span>
              </Link>
              <FaChevronRight size={9} className="text-white/40" />
              <Link href={parentHref} className="hover:text-cyan-300 transition-colors">
                {parentLabel}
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
              <span className="px-3 py-1.5 rounded-lg bg-emerald-500/20 backdrop-blur-sm border border-emerald-400/30 text-xs font-bold text-emerald-200">
                {copy.kpiTapu}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-rose-500/20 backdrop-blur-sm border border-rose-400/35 text-xs font-bold text-rose-200">
                {copy.kpiLaw7464}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-amber-200">
                {copy.kpiTax}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-cyan-100">
                {copy.kpiHubs}
              </span>
            </div>

            {/* Anchors + Residency CTA */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#scenario-and-calculator"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-cyan-600/25"
              >
                <FaCalculator size={12} />
                <span>{copy.btnCalc}</span>
              </a>
              <a
                href="#districts-matrix"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-emerald-600/25"
              >
                <FaMapMarkerAlt size={12} />
                <span>{copy.btnDistricts}</span>
              </a>
              <a
                href="#laws-2026"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaBalanceScale size={12} className="text-rose-300" />
                <span>{copy.btnLaws}</span>
              </a>
              <a
                href="#due-diligence"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaCheckSquare size={12} className="text-sky-300" />
                <span>{copy.btnChecks}</span>
              </a>
              <a
                href="#real-estate-faq"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaQuestionCircle size={12} className="text-indigo-300" />
                <span>{copy.btnFaq}</span>
              </a>
              <Link
                href={`/${activeLocale}/articles/residency-permit`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold tracking-wide transition-colors shadow-lg"
              >
                <FaPassport size={12} />
                <span>{copy.btnResidency}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Main Interactive Real Estate Hub */}
        <section className="py-10 md:py-14">
          <div className="portal-container">
            <RealEstateClient locale={activeLocale} />
          </div>
        </section>
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
