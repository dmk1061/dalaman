import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  FaCalendarCheck,
  FaCamera,
  FaChevronRight,
  FaClock,
  FaHome,
  FaMapMarkerAlt,
  FaRoute,
  FaTag,
  FaUsers,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import ExcursionDetailClient from '@/app/components/partners/ExcursionDetailClient';
import { buildPageMetadata, getSiteUrl, SUPPORTED_LOCALES } from '@/lib/seo';
import {
  getAllOfferSlugs,
  getOfferBySlug,
  getOffersByPartnerSlug,
  getPartnerBySlug,
  resolvePartnerLocale,
  type LocaleCode,
} from '@/lib/partners';

type PageProps = {
  params: {
    locale: string;
    slug: string;
  };
};

const OFFER_PAGE_UI: Record<
  LocaleCode,
  {
    home: string;
    excursionsCrumb: string;
    fromWord: string;
    onRequest: string;
    btnGallery: string;
    btnRates: string;
    btnRoutes: string;
    btnBook: string;
  }
> = {
  ru: {
    home: 'Главная',
    excursionsCrumb: 'Экскурсии и туры',
    fromWord: 'от',
    onRequest: 'по запросу',
    btnGallery: 'Фотографии',
    btnRates: 'Тарифы и расчёт',
    btnRoutes: 'Маршруты',
    btnBook: 'Уточнить даты',
  },
  en: {
    home: 'Home',
    excursionsCrumb: 'Excursions & Tours',
    fromWord: 'from',
    onRequest: 'on request',
    btnGallery: 'Photos',
    btnRates: 'Rates & Split',
    btnRoutes: 'Routes',
    btnBook: 'Check Dates',
  },
  de: {
    home: 'Startseite',
    excursionsCrumb: 'Ausflüge & Touren',
    fromWord: 'ab',
    onRequest: 'auf Anfrage',
    btnGallery: 'Fotos',
    btnRates: 'Preise & Rechner',
    btnRoutes: 'Routen',
    btnBook: 'Termine klären',
  },
  tr: {
    home: 'Ana Sayfa',
    excursionsCrumb: 'Turlar ve Rotalar',
    fromWord: 'başlangıç',
    onRequest: 'fiyat sorunuz',
    btnGallery: 'Fotoğraflar',
    btnRates: 'Fiyatlar & Hesap',
    btnRoutes: 'Rotalar',
    btnBook: 'Tarih Sor',
  },
};

export function generateStaticParams() {
  const slugs = getAllOfferSlugs();
  return SUPPORTED_LOCALES.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const activeLocale = resolvePartnerLocale(params.locale);
  const offer = getOfferBySlug(params.slug);
  if (!offer) {
    return buildPageMetadata({
      locale: activeLocale,
      pathname: `/excursions/${params.slug}`,
      title: 'Excursion Not Found',
      noIndex: true,
    });
  }

  return buildPageMetadata({
    locale: activeLocale,
    pathname: `/excursions/${offer.slug}`,
    title: offer.metaTitle[activeLocale],
    description: offer.metaDescription[activeLocale],
    image: offer.coverImage,
  });
}

export default function ExcursionDetailPage({ params }: PageProps) {
  const activeLocale = resolvePartnerLocale(params.locale);
  const offer = getOfferBySlug(params.slug);
  if (!offer) {
    notFound();
  }

  const partner = getPartnerBySlug(offer.partnerSlug);
  if (!partner) {
    notFound();
  }

  const siblingOffers = getOffersByPartnerSlug(partner.slug).filter(
    (o) => o.slug !== offer.slug
  );
  const ui = OFFER_PAGE_UI[activeLocale];
  const siteUrl = getSiteUrl();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristTrip',
        name: offer.title[activeLocale],
        description: offer.summary[activeLocale],
        image: `${siteUrl}${offer.coverImage}`,
        url: `${siteUrl}/${activeLocale}/excursions/${offer.slug}`,
        provider: {
          '@type': 'Organization',
          name: partner.name,
          url: `${siteUrl}/${activeLocale}/partners/${partner.slug}`,
        },
        ...(offer.pricing.startingPriceEur != null
          ? {
              offers: {
                '@type': 'Offer',
                priceCurrency: offer.pricing.currency,
                price: String(offer.pricing.startingPriceEur),
                availability: 'https://schema.org/InStock',
              },
            }
          : {}),
      },
      {
        '@type': 'FAQPage',
        mainEntity: offer.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question[activeLocale],
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer[activeLocale],
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: ui.home,
            item: `${siteUrl}/${activeLocale}`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: ui.excursionsCrumb,
            item: `${siteUrl}/${activeLocale}/excursions`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: offer.title[activeLocale],
            item: `${siteUrl}/${activeLocale}/excursions/${offer.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900">
      <Header locale={activeLocale} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="flex-grow">
        {/* Bright Two-Column Hero */}
        <section className="bg-gradient-to-br from-sky-50 via-white to-cyan-50 border-b border-cyan-100 pt-24 pb-10 md:pt-28 md:pb-14">
          <div className="portal-container">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-6"
            >
              <Link
                href={`/${activeLocale}`}
                className="inline-flex items-center gap-1.5 hover:text-cyan-700 transition-colors font-medium"
              >
                <FaHome size={11} className="text-cyan-700" />
                <span>{ui.home}</span>
              </Link>
              <FaChevronRight size={9} className="text-slate-400" />
              <Link
                href={`/${activeLocale}/excursions`}
                className="hover:text-cyan-700 transition-colors font-medium"
              >
                {ui.excursionsCrumb}
              </Link>
              <FaChevronRight size={9} className="text-slate-400" />
              <span className="text-slate-900 font-bold line-clamp-1">
                {offer.title[activeLocale]}
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-[10px] font-extrabold uppercase tracking-wider text-cyan-800">
                    {offer.badge[activeLocale]}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-black">
                    {offer.pricing.startingPriceEur != null
                      ? `${ui.fromWord} €${offer.pricing.startingPriceEur.toLocaleString('en-US')}`
                      : offer.pricing.priceOnRequestLabel?.[activeLocale] || ui.onRequest}
                  </span>
                </div>

                <span className="block text-cyan-700 font-extrabold text-xs uppercase tracking-widest">
                  {offer.categoryLabel[activeLocale]}
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  {offer.title[activeLocale]}
                </h1>
                <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
                  {offer.subtitle[activeLocale]}
                </p>

                {/* Quick Meta Pills */}
                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-cyan-200 text-xs font-bold text-slate-800 shadow-sm">
                    <FaClock size={11} className="text-cyan-700" />
                    <span>{offer.durationLabel[activeLocale]}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-emerald-200 text-xs font-bold text-slate-800 shadow-sm">
                    <FaUsers size={11} className="text-emerald-600" />
                    <span>{offer.capacityLabel[activeLocale]}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-amber-200 text-xs font-bold text-slate-800 shadow-sm">
                    <FaMapMarkerAlt size={11} className="text-amber-600" />
                    <span>{offer.departurePort[activeLocale]}</span>
                  </span>
                </div>

                {/* Anchor Buttons */}
                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <a
                    href="#booking-desk"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold tracking-wide transition-colors shadow-sm"
                  >
                    <FaCalendarCheck size={12} />
                    <span>{ui.btnBook}</span>
                  </a>
                  <a
                    href="#rates"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-700 hover:bg-cyan-600 text-white text-xs font-extrabold tracking-wide transition-colors shadow-sm"
                  >
                    <FaTag size={12} />
                    <span>{ui.btnRates}</span>
                  </a>
                  <a
                    href="#gallery"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-cyan-50 border border-cyan-200 text-cyan-900 text-xs font-extrabold tracking-wide transition-colors"
                  >
                    <FaCamera size={12} className="text-cyan-700" />
                    <span>
                      {ui.btnGallery} ({offer.gallery.length})
                    </span>
                  </a>
                  {offer.routes.length > 0 && (
                    <a
                      href="#routes"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-cyan-50 border border-cyan-200 text-cyan-900 text-xs font-extrabold tracking-wide transition-colors"
                    >
                      <FaRoute size={12} className="text-amber-600" />
                      <span>{ui.btnRoutes}</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Clean Daytime Yacht Photo */}
              <div className="lg:col-span-6">
                <div className="relative aspect-[3/2] w-full rounded-3xl overflow-hidden shadow-lg border border-cyan-100 bg-sky-100">
                  <Image
                    src={offer.coverImage}
                    alt={offer.coverAlt[activeLocale]}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-10 md:py-14">
          <div className="portal-container">
            <ExcursionDetailClient
              locale={activeLocale}
              offer={offer}
              partner={partner}
              siblingOffers={siblingOffers}
            />
          </div>
        </section>
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
