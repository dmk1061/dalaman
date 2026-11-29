import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaCheckSquare,
  FaChevronRight,
  FaExclamationTriangle,
  FaHome,
  FaPassport,
  FaQuestionCircle,
  FaSuitcase,
  FaSun,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import ResidencyClient from './ResidencyClient';
import { buildPageMetadata } from '@/lib/seo';
import {
  RESIDENCY_FAQS,
  resolveResidencyLocale,
  type LocaleCode,
} from '@/lib/residency-hub';

type PageProps = {
  params: {
    locale: string;
  };
};

interface ResidencyPageCopy {
  metaTitle: string;
  metaDescription: string;
  home: string;
  planningCrumb: string;
  pageCrumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  heroAlt: string;
  kpiTapu: string;
  kpiQuota: string;
  kpiPortal: string;
  kpiNomad: string;
  btnVisa: string;
  btnChecklist: string;
  btnMahalle: string;
  btnRelocation: string;
  btnFaq: string;
  btnClimate: string;
}

const HERO_IMAGE = '/images/nature-parks/azmak-river.jpg';

const PAGE_COPY: Record<LocaleCode, ResidencyPageCopy> = {
  ru: {
    metaTitle:
      'ВНЖ в Турции (Икамет) и переезд в Даламан, Фетхие, Каш: правила 2026 года, ТАПУ $200k, Digital Nomad',
    metaDescription:
      'Актуальный гид 2026 по легализации в провинции Мугла: безвизовые дни 60+30, почему не дают туристический икамет по аренде, ВНЖ по ТАПУ от $200 000, закрытые махалле, e-ikamet и быт переезда.',
    home: 'Главная',
    planningCrumb: 'Планирование',
    pageCrumb: 'ВНЖ и переезд',
    eyebrow: 'ЛЕГАЛИЗАЦИЯ И РЕЛОКАЦИЯ 2026 • МУГЛА — ДАЛАМАН — ФЕТХИЕ',
    h1: 'ВНЖ в Турции (Икамет) и переезд в регион Даламан: правила 2026 года',
    lead: 'Без мифов 2021 года: почему по обычному договору аренды больше не выдают первичный туристический икамет, какие основания реально работают в 2026-м, как проверить 20% квоту махалле и подготовить документы на e-ikamet без посредников.',
    heroAlt: 'Бирюзовая река Азмак в Акьяке — одно из популярных мест для зимовки и переезда в провинции Мугла',
    kpiTapu: 'ТАПУ от $200 000 USD',
    kpiQuota: 'Квота квартала 20%',
    kpiPortal: 'Только e-ikamet.goc.gov.tr',
    kpiNomad: 'Digital Nomad от $3k/мес',
    btnVisa: 'Безвиз и 6 типов ВНЖ',
    btnChecklist: 'Чеклист на подачу',
    btnMahalle: 'Закрытые районы (20%)',
    btnRelocation: 'Банки, IMEI и быт',
    btnFaq: 'FAQ',
    btnClimate: 'Сначала зима и климат →',
  },
  en: {
    metaTitle:
      'Turkish Residency Permit (İkamet) & Moving to Dalaman, Fethiye, Kaş: 2026 Rules, $200k TAPU & Digital Nomad',
    metaDescription:
      'Honest 2026 relocation guide for Muğla province: visa-free stay checker, why touristic rental İkamet applications are rejected, $200k property threshold, Digital Nomad Visa, closed mahalles & e-ikamet checklist.',
    home: 'Home',
    planningCrumb: 'Planning',
    pageCrumb: 'Residency & Relocation',
    eyebrow: 'RESIDENCY & RELOCATION 2026 • MUĞLA — DALAMAN — FETHİYE',
    h1: 'Turkish Residency Permit (İkamet) Around Dalaman: 2026 Rules & Reality Check',
    lead: 'No outdated 2021 advice: see which visa-free windows apply to your passport, why first-time touristic rental permits face blanket rejections, how the $200k TAPU and $3k/mo Digital Nomad routes work, and how to file safely on e-ikamet.',
    heroAlt: 'Clear emerald waters of the Azmak River in Akyaka, a favorite winter relocation spot in Muğla',
    kpiTapu: 'TAPU from $200,000 USD',
    kpiQuota: '20% District Foreign Cap',
    kpiPortal: 'Official e-ikamet.goc.gov.tr',
    kpiNomad: 'Digital Nomad $3k/mo',
    btnVisa: 'Visa-Free & 6 Permits',
    btnChecklist: 'Document Checklist',
    btnMahalle: 'Closed Mahalles (20%)',
    btnRelocation: 'Banking, IMEI & Living',
    btnFaq: 'FAQ',
    btnClimate: 'Check Seasons & Winter First →',
  },
  de: {
    metaTitle:
      'Aufenthaltserlaubnis Türkei (İkamet) & Auswandern nach Dalaman, Fethiye, Kaş: Regeln 2026',
    metaDescription:
      'Aktueller Leitfaden 2026 für die Provinz Muğla: 90/180-Tage-Regel, warum Miet-İkamet oft abgelehnt wird, Eigentums-İkamet ab 200.000 USD, Digital-Nomad-Visum, gesperrte Viertel & e-ikamet Checkliste.',
    home: 'Startseite',
    planningCrumb: 'Planung',
    pageCrumb: 'İkamet & Auswandern',
    eyebrow: 'AUFENTHALT & AUSWANDERN 2026 • MUĞLA — DALAMAN — FETHİYE',
    h1: 'Aufenthaltserlaubnis Türkei (İkamet) 2026: Regeln für Dalaman, Fethiye & Kaş',
    lead: 'Klartext statt veralteter Tipps: Wie die 90/180-Tage-Regel funktioniert, warum Erstanträge auf Mietbasis fast immer scheitern, wie Eigentum ab 200.000 USD oder das Digital-Nomad-Visum funktionieren und wie der e-ikamet-Prozess abläuft.',
    heroAlt: 'Klarer türkisfarbener Azmak-Fluss in Akyaka in der Provinz Muğla',
    kpiTapu: 'TAPU ab 200.000 USD',
    kpiQuota: '20-%-Viertel-Obergrenze',
    kpiPortal: 'Nur e-ikamet.goc.gov.tr',
    kpiNomad: 'Digital Nomad ab 3.000 $/Mon.',
    btnVisa: 'Visafrei & 6 İkamet-Wege',
    btnChecklist: 'Dokumenten-Checkliste',
    btnMahalle: 'Gesperrte Mahalles (20 %)',
    btnRelocation: 'Banken, IMEI & Alltag',
    btnFaq: 'FAQ',
    btnClimate: 'Zuerst Klima & Winter prüfen →',
  },
  tr: {
    metaTitle:
      'Türkiye İkamet İzni ve Muğla (Dalaman, Fethiye, Kaş) Yerleşme Rehberi: 2026 Güncel Kurallar',
    metaDescription:
      'Yabancılar ve çok uluslu aileler için 2026 İkamet İzni rehberi: $200.000 taşınmaz eşiği, kapalı mahallelerde %20 kotası, Digital Nomad vizesi, e-ikamet randevusu ve IMEI/banka kuralları.',
    home: 'Ana Sayfa',
    planningCrumb: 'Planlama',
    pageCrumb: 'İkamet ve Yerleşme',
    eyebrow: 'İKAMET İZNİ VE TAŞINMA 2026 • MUĞLA — DALAMAN — FETHİYE',
    h1: 'Türkiye’de İkamet İzni (İkamet) ve Yerleşme Rehberi: 2026 Güncel Kuralları',
    lead: 'Muğla (Fethiye, Marmaris, Dalaman, Kaş) bölgesine yerleşecek yabancılar ve yabancı eşler için 2026 kuralları: $200.000 TAPU şartı, kira ile ilk turistik ikametin kısıtlanması, %20 kapalı mahalle kontrolü ve resmi e-ikamet başvurusu.',
    heroAlt: 'Muğla Akyaka’daki berrak Azmak Nehri — kışlama ve uzun süreli yaşam için popüler bir durak',
    kpiTapu: 'TAPU Eşiği $200.000 USD',
    kpiQuota: 'Mahalle Kotası %20',
    kpiPortal: 'Tek Portal: e-ikamet.goc.gov.tr',
    kpiNomad: 'Digital Nomad $3.000/ay',
    btnVisa: 'Vizesiz Süre ve 6 İkamet Yolu',
    btnChecklist: 'Başvuru Kontrol Listesi',
    btnMahalle: 'Kapalı Mahalleler (%20)',
    btnRelocation: 'Banka, IMEI ve Yaşam',
    btnFaq: 'SSS',
    btnClimate: 'Önce İklim ve Kış Rehberi →',
  },
};

export function generateStaticParams() {
  return ['en', 'ru', 'de', 'tr'].map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const activeLocale = resolveResidencyLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];

  return buildPageMetadata({
    locale: activeLocale,
    pathname: '/articles/residency-permit',
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: HERO_IMAGE,
  });
}

export default function ResidencyPermitPage({ params }: PageProps) {
  const activeLocale = resolveResidencyLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: RESIDENCY_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question[activeLocale],
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer[activeLocale],
      },
    })),
  };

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
            src={HERO_IMAGE}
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
              <span className="px-3 py-1.5 rounded-lg bg-emerald-500/20 backdrop-blur-sm border border-emerald-400/30 text-xs font-bold text-emerald-200">
                {copy.kpiTapu}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-amber-500/20 backdrop-blur-sm border border-amber-400/30 text-xs font-bold text-amber-200">
                {copy.kpiQuota}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-cyan-100">
                {copy.kpiPortal}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-sky-200">
                {copy.kpiNomad}
              </span>
            </div>

            {/* Anchors + Climate CTA */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#visa-free-checker"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-cyan-600/25"
              >
                <FaPassport size={12} />
                <span>{copy.btnVisa}</span>
              </a>
              <a
                href="#ikamet-checklist"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-emerald-600/25"
              >
                <FaCheckSquare size={12} />
                <span>{copy.btnChecklist}</span>
              </a>
              <a
                href="#mahalle-warning"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaExclamationTriangle size={12} className="text-amber-300" />
                <span>{copy.btnMahalle}</span>
              </a>
              <a
                href="#relocation-life"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaSuitcase size={12} className="text-sky-300" />
                <span>{copy.btnRelocation}</span>
              </a>
              <a
                href="#residency-faq"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaQuestionCircle size={12} className="text-indigo-300" />
                <span>{copy.btnFaq}</span>
              </a>
              <Link
                href={`/${activeLocale}/articles/climate-and-seasons`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold tracking-wide transition-colors shadow-lg"
              >
                <FaSun size={12} />
                <span>{copy.btnClimate}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Main Interactive Residency Hub */}
        <section className="py-10 md:py-14">
          <div className="portal-container">
            <ResidencyClient locale={activeLocale} />
          </div>
        </section>
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
