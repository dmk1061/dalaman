import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaBed,
  FaChevronRight,
  FaGlobe,
  FaHome,
  FaHotel,
  FaMapMarkerAlt,
  FaQuestionCircle,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import HotelsClient from './HotelsClient';
import { buildPageMetadata } from '@/lib/seo';
import {
  HOTELS_FAQS,
  resolveHotelsLocale,
  type LocaleCode,
} from '@/lib/hotels-hub';

type PageProps = {
  params: {
    locale: string;
  };
};

interface HotelsPageCopy {
  metaTitle: string;
  metaDescription: string;
  home: string;
  servicesCrumb: string;
  pageCrumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  heroAlt: string;
  kpiOtelz: string;
  kpiCards: string;
  kpiResorts: string;
  kpiVillas: string;
  btnGateways: string;
  btnAreas: string;
  btnFormats: string;
  btnFaq: string;
  btnRealEstate: string;
}

const HERO_IMAGE = '/images/islands-bays/sedir-cleopatra.jpg';

const PAGE_COPY: Record<LocaleCode, HotelsPageCopy> = {
  ru: {
    metaTitle:
      'Отели, апартаменты и виллы в Даламане, Фетхие и Мармарисе (2026): Otelz, Trip.com, Островок, Booking',
    metaDescription:
      'Где лучше остановиться и как законно забронировать отель от Сарыгерме до Каша: Geo-Smart выбор площадок без VPN в Турции (Otelz.com, Trip.com, Островок), Booking.com, 6 курортов и бюджет 2026.',
    home: 'Главная',
    servicesCrumb: 'Услуги',
    pageCrumb: 'Отели и жильё',
    eyebrow: 'ПРОЖИВАНИЕ НА ПОБЕРЕЖЬЕ 2026 • САРЫГЕРМЕ — ФЕТХИЕ — КАШ',
    h1: 'Отели, апартаменты и виллы для отпуска в регионе Даламан',
    lead: 'Где жить в 15 минутах от аэропорта в 5★ All-Inclusive, а где выбирать тихие бутик-отели и виллы. Умный подбор площадок с учётом турецкого закона №1618 (Otelz.com без VPN внутри Турции, Trip.com и Островок для карт РФ).',
    heroAlt: 'Бирюзовая бухта острова Клеопатры (Седир) в заливе Гёкова на побережье Муглы',
    kpiOtelz: 'В Турции без VPN: Otelz · Trip.com',
    kpiCards: 'Карты РФ / «Мир»: Островок · Trip.com',
    kpiResorts: '6 курортов от €50 до €340/ночь',
    kpiVillas: 'Короткий отпуск (2–30 ночей)',
    btnGateways: 'Калькулятор и шлюзы (Otelz / Booking)',
    btnAreas: '6 курортов: где жить',
    btnFormats: '4 формата жилья',
    btnFaq: 'FAQ',
    btnRealEstate: 'Долгая аренда и покупка →',
  },
  en: {
    metaTitle:
      'Hotels, Boutique Stays & Pool Villas Around Dalaman (2026): Otelz, Booking, Trip.com Guide',
    metaDescription:
      'Complete 2026 short-stay guide from Sarıgerme to Kaş: Geo-Smart gateway switcher for inside vs. outside Turkey (Otelz.com no VPN, Booking.com, Trip.com), 6 resort towns & nightly cost calculator.',
    home: 'Home',
    servicesCrumb: 'Services',
    pageCrumb: 'Hotels & Stays',
    eyebrow: 'COASTAL ACCOMMODATION 2026 • SARIGERME — FETHİYE — KAŞ',
    h1: 'Hotels, Boutique Inns & Holiday Villas Around Dalaman',
    lead: 'Compare 5★ beachfront resorts in Sarıgerme, yacht-harbor boutiques in Göcek, and bohemian stays in Kaş—paired with legal Geo-Smart booking gateways that work both abroad and inside Turkey without VPN.',
    heroAlt: 'Crystal waters and golden cove of Cleopatra Island (Sedir) in Muğla Province',
    kpiOtelz: 'Inside Turkey (No VPN): Otelz · Trip.com',
    kpiCards: 'Global Cards & Pay-at-Hotel Options',
    kpiResorts: '6 Hubs: €50 to €340/night',
    kpiVillas: 'Holiday Stays (2–30 Nights)',
    btnGateways: 'Estimator & Gateways',
    btnAreas: '6 Coastal Bases',
    btnFormats: '4 Stay Formats',
    btnFaq: 'FAQ',
    btnRealEstate: 'Long-Term Rent & Buy →',
  },
  de: {
    metaTitle:
      'Hotels, Apartments & Ferienvillen in Dalaman, Fethiye & Kaş (2026): Otelz, Booking & Trip.com',
    metaDescription:
      'Wo übernachten von Sarıgerme bis Kaş? Geo-Smart Portalwahl für Buchungen vor Ort ohne VPN (Otelz.com, Trip.com) oder ab Deutschland (Booking.com), 6 Urlaubsorte & Budgetrechner 2026.',
    home: 'Startseite',
    servicesCrumb: 'Services',
    pageCrumb: 'Hotels & Unterkünfte',
    eyebrow: 'URLAUBSUNTERKÜNFTE 2026 • SARIGERME — FETHİYE — KAŞ',
    h1: 'Hotels, Boutique-Hotels & Ferienvillen in der Region Dalaman',
    lead: 'Vergleichen Sie 5★-Strandresorts in Sarıgerme, Boutique-Hotels in Göcek/Kaş und Poolvillen in Ovacık — inklusive Portalwahl passend zum türkischen Gesetz Nr. 1618 (mit & ohne VPN).',
    heroAlt: 'Türkisfarbene Bucht der Kleopatra-Insel (Sedir) an der Ägäisküste',
    kpiOtelz: 'Vor Ort ohne VPN: Otelz · Trip.com',
    kpiCards: 'Option: Zahlung direkt im Hotel',
    kpiResorts: '6 Orte: 50 € bis 340 €/Nacht',
    kpiVillas: 'Kurzzeit-Urlaub (2–30 Nächte)',
    btnGateways: 'Budget & Portale',
    btnAreas: '6 Urlaubsorte',
    btnFormats: '4 Unterkunftsarten',
    btnFaq: 'FAQ',
    btnRealEstate: 'Langzeitmiete & Kauf →',
  },
  tr: {
    metaTitle:
      'Dalaman, Fethiye ve Kaş Otelleri, Apartlar ve Tatil Villaları (2026): Otelz ve Trip.com',
    metaDescription:
      'Sarıgerme’den Kaş’a nerede kalınır? Türkiye içinden VPN olmadan yasal otel rezervasyonu (Otelz.com, Trip.com), 6 tatil beldesi karşılaştırması ve 2026 gecelik bütçe hesaplayıcısı.',
    home: 'Ana Sayfa',
    servicesCrumb: 'Hizmetler',
    pageCrumb: 'Oteller ve Konaklama',
    eyebrow: 'KIYI KONAKLAMA REHBERİ 2026 • SARIGERME — FETHİYE — KAŞ',
    h1: 'Dalaman Bölgesinde Oteller, Butik Tesisler ve Tatil Villaları',
    lead: 'Sarıgerme’de 5★ Her Şey Dahil tatil köylerinden Göcek marinalarına ve Kaş’ın butik otellerine kadar 6 beldeyi kıyaslayın; Türkiye içi yasal Otelz.com veya uluslararası portallarla fiyatlara hemen bakın.',
    heroAlt: 'Muğla Gökova Körfezi Sedir Adası (Kleopatra Plajı) turkuaz suları',
    kpiOtelz: 'Türkiye İçi Yasal: Otelz · Trip.com',
    kpiCards: 'Otelde Ödeme ve Ön Ödemesiz Seçenekler',
    kpiResorts: '6 Belde: €50 – €340/gece',
    kpiVillas: 'Kısa Dönem Tatil (2–30 Gece)',
    btnGateways: 'Hesaplayıcı ve Portallar',
    btnAreas: '6 Tatil Beldesi',
    btnFormats: '4 Konaklama Türü',
    btnFaq: 'SSS',
    btnRealEstate: 'Uzun Dönem Kira & Satılık →',
  },
};

export function generateStaticParams() {
  return ['en', 'ru', 'de', 'tr'].map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const activeLocale = resolveHotelsLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];

  return buildPageMetadata({
    locale: activeLocale,
    pathname: '/services/hotels',
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: HERO_IMAGE,
  });
}

export default function HotelsServicePage({ params }: PageProps) {
  const activeLocale = resolveHotelsLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOTELS_FAQS.map((faq) => ({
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
                href={`/${activeLocale}/services`}
                className="hover:text-cyan-300 transition-colors"
              >
                {copy.servicesCrumb}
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

            {/* 4 KPI Badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1.5 rounded-lg bg-emerald-500/20 backdrop-blur-sm border border-emerald-400/30 text-xs font-bold text-emerald-200">
                {copy.kpiOtelz}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-cyan-100">
                {copy.kpiCards}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-amber-200">
                {copy.kpiResorts}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-sky-200">
                {copy.kpiVillas}
              </span>
            </div>

            {/* Anchors + Real Estate CTA */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#geo-gateways"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-cyan-600/25"
              >
                <FaGlobe size={12} />
                <span>{copy.btnGateways}</span>
              </a>
              <a
                href="#resort-areas"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-emerald-600/25"
              >
                <FaMapMarkerAlt size={12} />
                <span>{copy.btnAreas}</span>
              </a>
              <a
                href="#stay-formats"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaBed size={12} className="text-sky-300" />
                <span>{copy.btnFormats}</span>
              </a>
              <a
                href="#hotels-faq"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaQuestionCircle size={12} className="text-indigo-300" />
                <span>{copy.btnFaq}</span>
              </a>
              <Link
                href={`/${activeLocale}/services/real-estate`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold tracking-wide transition-colors shadow-lg"
              >
                <FaHotel size={12} />
                <span>{copy.btnRealEstate}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Main Interactive Hotels Hub */}
        <section className="py-10 md:py-14">
          <div className="portal-container">
            <HotelsClient locale={activeLocale} />
          </div>
        </section>
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
