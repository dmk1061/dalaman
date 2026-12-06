'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaArrowRight,
  FaCheckCircle,
  FaChevronDown,
  FaClock,
  FaCompass,
  FaMapMarkerAlt,
  FaMinusCircle,
  FaRoute,
  FaShip,
} from 'react-icons/fa';
import PartnerKeyFactsGrid from './PartnerKeyFactsGrid';
import PartnerGallery from './PartnerGallery';
import RatesEstimator from './RatesEstimator';
import PartnerContactDesk from './PartnerContactDesk';
import { buildExcursionKeyFacts } from '@/lib/partners';
import type { ExcursionOffer, LocaleCode, PartnerProfile } from '@/lib/partners/types';

interface ExcursionDetailClientProps {
  locale: LocaleCode;
  offer: ExcursionOffer;
  partner: PartnerProfile;
  siblingOffers: ExcursionOffer[];
}

const DETAIL_UI: Record<
  LocaleCode,
  {
    organizerLabel: string;
    openPartnerBtn: string;
    includedTitle: string;
    excludedTitle: string;
    routesEyebrow: string;
    routesTitle: string;
    stopsLabel: string;
    faqTitle: string;
    siblingTitle: string;
    fromWord: string;
    onRequest: string;
    ratesEyebrow: string;
    ratesAskBtn: string;
    openTourBtn: string;
  }
> = {
  ru: {
    organizerLabel: 'Судно / Организатор',
    openPartnerBtn: 'Страница судна →',
    includedTitle: 'Что уже включено в стоимость',
    excludedTitle: 'Что оплачивается отдельно / опционально',
    routesEyebrow: 'МАРШРУТЫ И ОСТАНОВКИ',
    routesTitle: 'Возможные маршруты этого тура',
    stopsLabel: 'Ключевые точки:',
    faqTitle: 'Частые вопросы по этому туру',
    siblingTitle: 'Другие программы на этом борту',
    fromWord: 'от',
    onRequest: 'по запросу',
    ratesEyebrow: 'СТОИМОСТЬ И БРОНИРОВАНИЕ',
    ratesAskBtn: 'Уточнить стоимость у капитана →',
    openTourBtn: 'Смотреть тур →',
  },
  en: {
    organizerLabel: 'Vessel / Operator',
    openPartnerBtn: 'View Vessel Profile →',
    includedTitle: 'Included in This Charter / Tour',
    excludedTitle: 'Optional Extras & Exclusions',
    routesEyebrow: 'ROUTES & ITINERARIES',
    routesTitle: 'Sample Routes for This Program',
    stopsLabel: 'Key stops:',
    faqTitle: 'Frequently Asked Questions',
    siblingTitle: 'Other Programs Aboard This Vessel',
    fromWord: 'from',
    onRequest: 'on request',
    ratesEyebrow: 'PRICING & BOOKING',
    ratesAskBtn: 'Check Rate Directly →',
    openTourBtn: 'View Tour →',
  },
  de: {
    organizerLabel: 'Schiff / Anbieter',
    openPartnerBtn: 'Schiffsprofil öffnen →',
    includedTitle: 'Im Preis inbegriffen',
    excludedTitle: 'Optionale Extras & Nebenkosten',
    routesEyebrow: 'ROUTEN & ETAPPEN',
    routesTitle: 'Mögliche Routen dieses Programms',
    stopsLabel: 'Stationen:',
    faqTitle: 'Häufige Fragen zu dieser Tour',
    siblingTitle: 'Weitere Programme auf diesem Schiff',
    fromWord: 'ab',
    onRequest: 'auf Anfrage',
    ratesEyebrow: 'PREISE & BUCHUNG',
    ratesAskBtn: 'Preis direkt anfragen →',
    openTourBtn: 'Zur Tour →',
  },
  tr: {
    organizerLabel: 'Tekne / İşletme',
    openPartnerBtn: 'Tekne Sayfasını Aç →',
    includedTitle: 'Fiyata Dahil Olan Hizmetler',
    excludedTitle: 'Ekstra / Fiyata Dahil Olmayanlar',
    routesEyebrow: 'ROTA VE DURAKLAR',
    routesTitle: 'Bu Program İçin Örnek Rotalar',
    stopsLabel: 'Ana duraklar:',
    faqTitle: 'Sık Sorulan Sorular',
    siblingTitle: 'Bu Teknede Sunulan Diğer Programlar',
    fromWord: 'başlangıç',
    onRequest: 'fiyat sorunuz',
    ratesEyebrow: 'FİYAT VE REZERVASYON',
    ratesAskBtn: 'Güncel Fiyat Sor →',
    openTourBtn: 'Turu İncele →',
  },
};

export default function ExcursionDetailClient({
  locale,
  offer,
  partner,
  siblingOffers,
}: ExcursionDetailClientProps) {
  const ui = DETAIL_UI[locale];
  const [openFaq, setOpenFaq] = useState<string>(offer.faqs[0]?.id || '');

  return (
    <div className="space-y-10 md:space-y-12">
      {/* 1. Organizer Attribution Bar */}
      <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="relative w-16 h-12 rounded-xl overflow-hidden border border-slate-200 shrink-0">
            <Image
              src={partner.heroImage}
              alt={partner.name}
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>
          <div>
            <span className="block text-[10px] font-extrabold uppercase tracking-wider text-cyan-700 mb-0.5">
              {ui.organizerLabel}
            </span>
            <p className="text-base sm:text-lg font-extrabold text-slate-900">{partner.name}</p>
            <p className="text-xs text-slate-500 inline-flex items-center gap-1.5">
              <FaMapMarkerAlt size={10} className="text-cyan-700" />
              <span>{partner.homePort[locale]}</span>
            </p>
          </div>
        </div>

        <Link
          href={`/${locale}/partners/${partner.slug}`}
          className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-700 hover:bg-cyan-600 text-white text-xs font-extrabold transition-colors shrink-0"
        >
          <FaShip size={12} />
          <span>{ui.openPartnerBtn}</span>
        </Link>
      </div>

      {/* 2. Key Facts */}
      <PartnerKeyFactsGrid locale={locale} facts={buildExcursionKeyFacts(offer.specs)} />

      {/* 3. Seasonal Pricing & Per-Guest Calculator OR On-Request Card */}
      {offer.pricing.seasons && offer.pricing.seasons.length > 0 ? (
        <RatesEstimator
          locale={locale}
          yearLabel={offer.pricing.yearLabel}
          unitLabel={offer.pricing.unitLabel[locale]}
          referenceDisclaimer={offer.pricing.referenceDisclaimer[locale]}
          seasons={offer.pricing.seasons}
          maxGuests={offer.pricing.maxGuestsForEstimator}
          defaultGuests={offer.pricing.defaultGuests}
        />
      ) : (
        <section
          id="rates"
          className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm"
        >
          <div className="space-y-2 max-w-2xl">
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest text-cyan-700">
              {ui.ratesEyebrow} • {offer.pricing.yearLabel}
            </span>
            <h2 className="text-xl md:text-2xl font-extrabold text-slate-900">
              {offer.pricing.unitLabel[locale]}{' '}
              <span className="text-emerald-700">
                — {offer.pricing.priceOnRequestLabel?.[locale] || ui.onRequest}
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {offer.pricing.referenceDisclaimer[locale]}
            </p>
          </div>
          <a
            href="#booking-desk"
            className="self-start md:self-auto shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-cyan-700 hover:bg-cyan-600 text-white text-xs sm:text-sm font-extrabold transition-colors shadow-sm"
          >
            <span>{ui.ratesAskBtn}</span>
          </a>
        </section>
      )}

      {/* 4. Gallery */}
      <PartnerGallery locale={locale} items={offer.gallery} />

      {/* 5. Included / Excluded Matrix */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-emerald-50/60 border border-emerald-200 p-6 md:p-7 space-y-4">
          <h2 className="text-xl font-extrabold text-emerald-950 flex items-center gap-2">
            <FaCheckCircle className="text-emerald-600" size={18} />
            <span>{ui.includedTitle}</span>
          </h2>
          <ul className="space-y-2.5">
            {offer.included[locale].map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-emerald-950/90 leading-relaxed"
              >
                <FaCheckCircle className="text-emerald-600 shrink-0 mt-1" size={13} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl bg-white border border-slate-200 p-6 md:p-7 space-y-4 shadow-sm">
          <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <FaMinusCircle className="text-amber-600" size={18} />
            <span>{ui.excludedTitle}</span>
          </h2>
          <ul className="space-y-2.5">
            {offer.excluded[locale].map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
              >
                <FaMinusCircle className="text-amber-500 shrink-0 mt-1" size={13} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. Routes */}
      {offer.routes.length > 0 && (
        <section
          id="routes"
          className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8 space-y-6"
        >
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-widest text-cyan-700">
              <FaRoute size={12} />
              <span>{ui.routesEyebrow}</span>
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              {ui.routesTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {offer.routes.map((route) => (
              <div
                key={route.id}
                className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-[11px] font-extrabold text-cyan-800">
                    <FaClock size={10} />
                    <span>{route.duration[locale]}</span>
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">{route.title[locale]}</h3>
                <p className="text-xs font-bold text-slate-700 bg-white border border-slate-200 rounded-xl p-3 leading-relaxed">
                  <span className="text-cyan-700">{ui.stopsLabel} </span>
                  {route.stops[locale]}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {route.description[locale]}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7. Contact Desk */}
      <PartnerContactDesk
        locale={locale}
        partnerName={partner.name}
        leadCategory={partner.leadCategory}
        resortSlug={offer.resortSlug}
        contact={partner.contact}
        contextTitle={offer.title[locale]}
      />

      {/* 8. FAQ */}
      {offer.faqs.length > 0 && (
        <section
          id="faq"
          className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8 space-y-5"
        >
          <h2 className="text-2xl font-extrabold text-slate-900">{ui.faqTitle}</h2>
          <div className="space-y-3">
            {offer.faqs.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl border border-slate-200 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? '' : faq.id)}
                    className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 bg-slate-50/70 hover:bg-slate-100/80 transition-colors"
                  >
                    <span className="text-sm md:text-base font-extrabold text-slate-900">
                      {faq.question[locale]}
                    </span>
                    <FaChevronDown
                      size={12}
                      className={`shrink-0 text-slate-500 transition-transform ${
                        isOpen ? 'rotate-180 text-cyan-700' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 py-4 bg-white text-sm text-slate-700 leading-relaxed border-t border-slate-100">
                      {faq.answer[locale]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 9. Sibling Offers */}
      {siblingOffers.length > 0 && (
        <section className="rounded-3xl bg-gradient-to-br from-sky-50 via-white to-cyan-50 border border-sky-200 p-6 md:p-8 space-y-5">
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 flex items-center gap-2">
            <FaCompass className="text-cyan-700" size={18} />
            <span>{ui.siblingTitle}</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {siblingOffers.map((sib) => (
              <Link
                key={sib.slug}
                href={`/${locale}/excursions/${sib.slug}`}
                className="group rounded-2xl bg-white hover:bg-sky-50/70 border border-slate-200 hover:border-cyan-300 p-5 flex items-center justify-between gap-4 transition-all shadow-sm"
              >
                <div className="space-y-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-cyan-700">
                    {sib.badge[locale]}
                  </span>
                  <h3 className="text-base font-extrabold text-slate-900 group-hover:text-cyan-800 transition-colors">
                    {sib.title[locale]}
                  </h3>
                  <p className="text-xs font-bold text-slate-500">
                    {sib.durationLabel[locale]} •{' '}
                    {sib.pricing.startingPriceEur != null
                      ? `${ui.fromWord} €${sib.pricing.startingPriceEur.toLocaleString('en-US')}`
                      : sib.pricing.priceOnRequestLabel?.[locale] || ui.onRequest}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-cyan-700 shrink-0">
                  <span>{ui.openTourBtn}</span>
                  <FaArrowRight size={10} />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
