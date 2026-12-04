import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { FaChevronRight, FaHome } from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import ContactsPortalClient from './ContactsPortalClient';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';

type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

function resolveLocale(locale?: string): LocaleCode {
  if (locale === 'ru' || locale === 'en' || locale === 'de' || locale === 'tr') {
    return locale;
  }
  return 'en';
}

const META_BY_LOCALE: Record<
  LocaleCode,
  {
    metaTitle: string;
    metaDescription: string;
    home: string;
    crumb: string;
    eyebrow: string;
    h1: string;
    lead: string;
  }
> = {
  ru: {
    metaTitle: 'Контакты редакции Dalaman Guide (Датча — Каш) | Обратная связь и партнёрство',
    metaDescription:
      'Официальная связь с редакцией туристического портала Dalaman Guide (dalaman.info): правки в гидах, партнёрство для шкиперов и яхт, дайв-центров, гидов и отелей по email.',
    home: 'Главная',
    crumb: 'Контакты портала',
    eyebrow: 'ОБРАТНАЯ СВЯЗЬ С ПОРТАЛОМ DALAMAN GUIDE',
    h1: 'Контакты редакции и партнёрские обращения',
    lead: 'Для сообщений об изменениях на побережье, коммерческих и редакционных вопросов используйте наш официальный email. Экстренные номера 112 и дежурные аптеки вынесены в отдельный справочник.',
  },
  en: {
    metaTitle: 'Contact Dalaman Guide Editorial Desk | Feedback & Partnerships',
    metaDescription:
      'Official editorial contact for Dalaman Guide (dalaman.info): report local updates across Dalaman, Fethiye, Göcek, Marmaris & Kaş or inquire about skippers, dive centers, and tour listings.',
    home: 'Home',
    crumb: 'Contacts',
    eyebrow: 'DALAMAN GUIDE EDITORIAL DESK',
    h1: 'Editorial Contacts & Partnership Inquiries',
    lead: 'Reach our editorial desk by email for factual updates, local service listings, or legal inquiries. Tourist emergency 112 numbers and 24/7 duty pharmacies live in Useful Contacts.',
  },
  de: {
    metaTitle: 'Kontakt zur Redaktion | Dalaman Guide (Datça – Kaş)',
    metaDescription:
      'Offizieller E-Mail-Kontakt von Dalaman Guide (dalaman.info) für Korrekturen, Kooperationen mit Skippern, Tauchbasen & Guides sowie rechtliche Anfragen.',
    home: 'Startseite',
    crumb: 'Kontakt',
    eyebrow: 'DALAMAN GUIDE REDAKTION',
    h1: 'Kontakt zur Redaktion & Kooperationen',
    lead: 'Nutzen Sie unsere offizielle E-Mail für inhaltliche Hinweise, lokale Partnerschaften oder rechtliche Fragen. Notrufnummern 112 und Notapotheken finden Sie in den nützlichen Kontakten.',
  },
  tr: {
    metaTitle: 'Dalaman Guide İletişim | Editörlük ve İş Birliği',
    metaDescription:
      'Dalaman Guide (dalaman.info) resmi e-posta iletişim sayfası: içerik güncellemeleri, tekne/dalış/rehber iş birlikleri ve yasal bildirimler.',
    home: 'Ana Sayfa',
    crumb: 'İletişim',
    eyebrow: 'DALAMAN GUIDE YAYIN MASASI',
    h1: 'Editörlük İletişimi ve İş Birliği Başvuruları',
    lead: 'İçerik düzeltmeleri, yerel işletme ortaklıkları veya yasal bildirimler için resmi e-posta kanalımızı kullanabilirsiniz. 112 acil numaraları ve nöbetçi eczaneler ayrı rehberde yer alır.',
  },
};

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ru' }, { locale: 'de' }, { locale: 'tr' }];
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const activeLocale = resolveLocale(params.locale);
  const t = META_BY_LOCALE[activeLocale];

  return buildPageMetadata({
    locale: activeLocale,
    pathname: '/contacts',
    title: t.metaTitle,
    description: t.metaDescription,
    image: '/hero-bg.jpg',
  });
}

export default function ContactsPage({ params }: { params: { locale: string } }) {
  const activeLocale = resolveLocale(params.locale);
  const t = META_BY_LOCALE[activeLocale];
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/${activeLocale}/contacts`;

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: t.home,
          item: `${siteUrl}/${activeLocale}`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: t.crumb,
          item: pageUrl,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: t.h1,
      description: t.metaDescription,
      url: pageUrl,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900">
      <Header locale={activeLocale} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <main className="flex-grow">
        {/* Light Coastal Header Banner */}
        <section className="bg-gradient-to-br from-sky-100/80 via-white to-cyan-50 border-b border-sky-200/80 pt-28 pb-12 md:pt-32 md:pb-14">
          <div className="portal-container">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-5"
            >
              <Link
                href={`/${activeLocale}`}
                className="inline-flex items-center gap-1.5 hover:text-cyan-700 transition-colors"
              >
                <FaHome size={11} className="text-cyan-600" />
                <span>{t.home}</span>
              </Link>
              <FaChevronRight size={9} className="text-slate-400" />
              <span className="text-slate-900 font-bold">{t.crumb}</span>
            </nav>

            <span className="block text-cyan-700 font-extrabold text-xs uppercase tracking-widest mb-2">
              {t.eyebrow}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight max-w-4xl leading-tight mb-4">
              {t.h1}
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-slate-600 max-w-3xl font-medium leading-relaxed">
              {t.lead}
            </p>
          </div>
        </section>

        <section className="py-10 md:py-14">
          <div className="portal-container">
            <ContactsPortalClient locale={activeLocale} />
          </div>
        </section>
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
