import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  FaCalendarCheck,
  FaCamera,
  FaChevronRight,
  FaHome,
  FaMapMarkerAlt,
  FaShip,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import PartnerShowcaseClient from '@/app/components/partners/PartnerShowcaseClient';
import { buildPageMetadata, getSiteUrl, SUPPORTED_LOCALES } from '@/lib/seo';
import {
  getAllPartnerSlugs,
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

const PARTNER_PAGE_UI: Record<
  LocaleCode,
  {
    home: string;
    servicesCrumb: string;
    partnersCrumb: string;
    btnOffers: string;
    btnGallery: string;
    btnBook: string;
  }
> = {
  ru: {
    home: 'Главная',
    servicesCrumb: 'Услуги',
    partnersCrumb: 'Локальные операторы',
    btnOffers: 'Программы круизов',
    btnGallery: 'Фотогалерея',
    btnBook: 'Уточнить даты',
  },
  en: {
    home: 'Home',
    servicesCrumb: 'Services',
    partnersCrumb: 'Local Operators',
    btnOffers: 'Cruise Programs',
    btnGallery: 'Photo Gallery',
    btnBook: 'Check Dates',
  },
  de: {
    home: 'Startseite',
    servicesCrumb: 'Services',
    partnersCrumb: 'Lokale Anbieter',
    btnOffers: 'Törn-Programme',
    btnGallery: 'Fotogalerie',
    btnBook: 'Termine klären',
  },
  tr: {
    home: 'Ana Sayfa',
    servicesCrumb: 'Hizmetler',
    partnersCrumb: 'Yerel İşletmeler',
    btnOffers: 'Tur Programları',
    btnGallery: 'Fotoğraf Galerisi',
    btnBook: 'Tarih Sor',
  },
};

export function generateStaticParams() {
  const slugs = getAllPartnerSlugs();
  return SUPPORTED_LOCALES.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const activeLocale = resolvePartnerLocale(params.locale);
  const partner = getPartnerBySlug(params.slug);
  if (!partner) {
    return buildPageMetadata({
      locale: activeLocale,
      pathname: `/partners/${params.slug}`,
      title: 'Operator Not Found',
      noIndex: true,
    });
  }

  return buildPageMetadata({
    locale: activeLocale,
    pathname: `/partners/${partner.slug}`,
    title: partner.metaTitle[activeLocale],
    description: partner.metaDescription[activeLocale],
    image: partner.heroImage,
  });
}

export default function PartnerShowcasePage({ params }: PageProps) {
  const activeLocale = resolvePartnerLocale(params.locale);
  const partner = getPartnerBySlug(params.slug);
  if (!partner) {
    notFound();
  }

  const offers = getOffersByPartnerSlug(partner.slug);
  const ui = PARTNER_PAGE_UI[activeLocale];
  const siteUrl = getSiteUrl();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        name: partner.name,
        description: partner.summary[activeLocale],
        image: `${siteUrl}${partner.heroImage}`,
        url: `${siteUrl}/${activeLocale}/partners/${partner.slug}`,
        areaServed: partner.homePort[activeLocale],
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
            name: ui.partnersCrumb,
            item: `${siteUrl}/${activeLocale}/partners`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: partner.name,
            item: `${siteUrl}/${activeLocale}/partners/${partner.slug}`,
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
        {/* Bright Two-Column Mediterranean Hero (never darker than cyan-700) */}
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
                href={`/${activeLocale}/services`}
                className="hover:text-cyan-700 transition-colors font-medium"
              >
                {ui.servicesCrumb}
              </Link>
              <FaChevronRight size={9} className="text-slate-400" />
              <Link
                href={`/${activeLocale}/partners`}
                className="hover:text-cyan-700 transition-colors font-medium"
              >
                {ui.partnersCrumb}
              </Link>
              <FaChevronRight size={9} className="text-slate-400" />
              <span className="text-slate-900 font-bold">{partner.name}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-[11px] font-extrabold text-cyan-800">
                    <FaMapMarkerAlt size={10} className="text-cyan-700" />
                    <span>{partner.homePort[activeLocale]}</span>
                  </span>
                </div>

                <span className="block text-cyan-700 font-extrabold text-xs uppercase tracking-widest">
                  {partner.eyebrow[activeLocale]}
                </span>

                <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  {partner.name}: {partner.tagline[activeLocale]}
                </h1>

                <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
                  {partner.summary[activeLocale]}
                </p>

                {/* Light KPI Chips */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {partner.kpiBadges[activeLocale].map((kpi, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-lg bg-white border border-cyan-200 text-xs font-bold text-cyan-900 shadow-sm"
                    >
                      {kpi}
                    </span>
                  ))}
                </div>

                {/* Anchor CTA Buttons */}
                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  {offers.length > 0 && (
                    <a
                      href="#offers"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-700 hover:bg-cyan-600 text-white text-xs font-extrabold tracking-wide transition-colors shadow-sm"
                    >
                      <FaShip size={12} />
                      <span>
                        {ui.btnOffers} ({offers.length})
                      </span>
                    </a>
                  )}
                  <a
                    href="#gallery"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-cyan-50 border border-cyan-200 text-cyan-900 text-xs font-extrabold tracking-wide transition-colors"
                  >
                    <FaCamera size={12} className="text-cyan-700" />
                    <span>
                      {ui.btnGallery} ({partner.gallery.length})
                    </span>
                  </a>
                  <a
                    href="#booking-desk"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold tracking-wide transition-colors shadow-sm"
                  >
                    <FaCalendarCheck size={12} />
                    <span>{ui.btnBook}</span>
                  </a>
                </div>
              </div>

              {/* Clean Daytime Yacht Photo Without Any Dark Overlay */}
              <div className="lg:col-span-6">
                <div className="relative aspect-[3/2] w-full rounded-3xl overflow-hidden shadow-lg border border-cyan-100 bg-sky-100">
                  <Image
                    src={partner.heroImage}
                    alt={partner.heroAlt[activeLocale]}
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

        {/* Main Showcase Content */}
        <section className="py-10 md:py-14">
          <div className="portal-container">
            <PartnerShowcaseClient
              locale={activeLocale}
              partner={partner}
              offers={offers}
            />
          </div>
        </section>
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
