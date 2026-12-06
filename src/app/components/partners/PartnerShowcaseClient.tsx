'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaArrowRight,
  FaCheckCircle,
  FaClock,
  FaCompass,
  FaShip,
  FaStar,
  FaUsers,
} from 'react-icons/fa';
import PartnerKeyFactsGrid from './PartnerKeyFactsGrid';
import PartnerGallery from './PartnerGallery';
import PartnerContactDesk from './PartnerContactDesk';
import { buildPartnerKeyFacts } from '@/lib/partners';
import type { ExcursionOffer, LocaleCode, PartnerProfile } from '@/lib/partners/types';

interface PartnerShowcaseClientProps {
  locale: LocaleCode;
  partner: PartnerProfile;
  offers: ExcursionOffer[];
}

const SHOWCASE_UI: Record<
  LocaleCode,
  {
    offersEyebrow: string;
    offersTitle: string;
    offersSubtitle: string;
    fromWord: string;
    onRequest: string;
    openOfferBtn: string;
    highlightsTitle: string;
    relatedTitle: string;
  }
> = {
  ru: {
    offersEyebrow: 'ПРОГРАММЫ И ЭКСКУРСИИ',
    offersTitle: 'Доступные туры и форматы на этом судне',
    offersSubtitle:
      'Выберите нужную программу — подробные сезонные тарифы, калькулятор цены на одного гостя, маршруты и условия находятся внутри карточки каждого тура.',
    fromWord: 'от',
    onRequest: 'по запросу',
    openOfferBtn: 'Подробнее и цены →',
    highlightsTitle: 'Ключевые особенности судна и сервиса',
    relatedTitle: 'Полезные разделы портала по теме',
  },
  en: {
    offersEyebrow: 'TOURS & PROGRAMS',
    offersTitle: 'Available Cruises & Formats',
    offersSubtitle:
      'Select a program below to see full seasonal rates, the per-guest cost calculator, day-by-day routes, and inclusions.',
    fromWord: 'from',
    onRequest: 'on request',
    openOfferBtn: 'Details & Rates →',
    highlightsTitle: 'Vessel & Service Highlights',
    relatedTitle: 'Related Dalaman.info Guides',
  },
  de: {
    offersEyebrow: 'TOUREN & PROGRAMME',
    offersTitle: 'Verfügbare Törn-Formate & Ausflüge',
    offersSubtitle:
      'Wählen Sie ein Programm – ausführliche Saisonpreise, Pro-Kopf-Rechner, Routen und Leistungen finden Sie auf der jeweiligen Törn-Seite.',
    fromWord: 'ab',
    onRequest: 'auf Anfrage',
    openOfferBtn: 'Details & Preise →',
    highlightsTitle: 'Besonderheiten von Schiff & Service',
    relatedTitle: 'Weiterführende Guides auf Dalaman.info',
  },
  tr: {
    offersEyebrow: 'TURLAR VE PROGRAMLAR',
    offersTitle: 'Bu Teknede Sunulan Programlar',
    offersSubtitle:
      'Sezon fiyatları, kişi başı hesaplayıcı, rota durakları ve dahil olan hizmetler için ilgilendiğiniz programı açabilirsiniz.',
    fromWord: 'başlangıç',
    onRequest: 'fiyat sorunuz',
    openOfferBtn: 'Detaylar ve Fiyatlar →',
    highlightsTitle: 'Tekne ve Hizmet Avantajları',
    relatedTitle: 'İlgili Dalaman.info Rehberleri',
  },
};

export default function PartnerShowcaseClient({
  locale,
  partner,
  offers,
}: PartnerShowcaseClientProps) {
  const ui = SHOWCASE_UI[locale];

  return (
    <div className="space-y-10 md:space-y-12">
      {/* 1. Key Facts + Compact Vessel & Service Highlights */}
      <div className="space-y-3">
        <PartnerKeyFactsGrid locale={locale} facts={buildPartnerKeyFacts(partner.specs)} />

        {partner.highlights[locale].length > 0 && (
          <div className="rounded-2xl bg-white border border-slate-200 px-4 py-3.5 md:px-5 md:py-4 shadow-sm">
            <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-cyan-700 mb-2">
              <FaStar className="text-amber-500 shrink-0" size={11} />
              <span>{ui.highlightsTitle}</span>
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-1.5">
              {partner.highlights[locale].map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs text-slate-700 leading-snug font-medium"
                >
                  <FaCheckCircle className="text-emerald-600 shrink-0 mt-0.5" size={12} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* 2. Compact Multi-Column Grid of Programs / Excursions (fits ~20 tiles comfortably) */}
      {offers.length > 0 && (
        <section id="offers" className="scroll-mt-24 space-y-4">
          <div className="max-w-3xl space-y-1.5">
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-widest text-cyan-700">
              <FaShip size={12} />
              <span>{ui.offersEyebrow}</span>
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              {ui.offersTitle}
            </h2>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              {ui.offersSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
            {offers.map((offer) => (
              <article
                key={offer.slug}
                className="rounded-xl bg-white border border-slate-200 shadow-sm overflow-hidden flex flex-col justify-between hover:border-cyan-400 transition-colors"
              >
                <Link href={`/${locale}/excursions/${offer.slug}`} className="group block">
                  <div className="relative aspect-[16/10] w-full bg-sky-50 overflow-hidden">
                    <Image
                      src={offer.coverImage}
                      alt={offer.coverAlt[locale]}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, (max-width: 1280px) 20vw, 17vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-2.5 sm:p-3 space-y-1.5">
                    <div>
                      <span className="inline-block px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-[11px] font-black">
                        {offer.pricing.startingPriceEur != null
                          ? `${ui.fromWord} €${offer.pricing.startingPriceEur.toLocaleString('en-US')}`
                          : offer.pricing.priceOnRequestLabel?.[locale] || ui.onRequest}
                      </span>
                    </div>

                    <h3 className="text-xs sm:text-[13px] font-extrabold text-slate-900 group-hover:text-cyan-800 leading-snug line-clamp-3 transition-colors">
                      {offer.title[locale]}
                    </h3>

                    <div className="space-y-0.5 text-[11px] font-semibold text-slate-500">
                      <div className="flex items-center gap-1 min-w-0">
                        <FaClock size={10} className="text-cyan-700 shrink-0" />
                        <span className="truncate">{offer.durationLabel[locale]}</span>
                      </div>
                      <div className="flex items-center gap-1 min-w-0">
                        <FaUsers size={10} className="text-emerald-700 shrink-0" />
                        <span className="truncate">{offer.capacityLabel[locale]}</span>
                      </div>
                    </div>
                  </div>
                </Link>

                <div className="px-2.5 pb-2.5 sm:px-3 sm:pb-3 pt-1">
                  <Link
                    href={`/${locale}/excursions/${offer.slug}`}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-cyan-700 hover:bg-cyan-600 text-white text-[11px] font-extrabold transition-colors shadow-sm"
                  >
                    <span>{ui.openOfferBtn}</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 3. Compact Onboard Photo Gallery */}
      <PartnerGallery locale={locale} items={partner.gallery} />

      {/* 4. Direct Contact Desk */}
      <PartnerContactDesk
        locale={locale}
        partnerName={partner.name}
        leadCategory={partner.leadCategory}
        resortSlug={partner.resortSlug}
        contact={partner.contact}
      />

      {/* 6. Related Links */}
      {partner.relatedLinks.length > 0 && (
        <section className="rounded-3xl bg-white border border-slate-200 shadow-sm p-6 space-y-4">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-2">
            <FaCompass className="text-cyan-700" size={13} />
            <span>{ui.relatedTitle}</span>
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {partner.relatedLinks.map((lnk) => (
              <Link
                key={lnk.href}
                href={`/${locale}${lnk.href}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-50 hover:bg-cyan-50 border border-slate-200 hover:border-cyan-300 text-xs font-extrabold text-slate-800 hover:text-cyan-800 transition-colors"
              >
                <span>{lnk.label[locale]}</span>
                <FaArrowRight size={10} />
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
