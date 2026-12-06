import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRight, FaClock, FaCompass, FaMapMarkerAlt, FaShip } from 'react-icons/fa';
import type { ExcursionOffer, LocaleCode, PartnerProfile } from '@/lib/partners/types';

interface ArticleExcursionsWidgetProps {
  locale: LocaleCode;
  offers: ExcursionOffer[];
  partnersBySlug: Record<string, PartnerProfile>;
  variant: 'sidebar' | 'inline';
}

const WIDGET_UI: Record<
  LocaleCode,
  {
    sidebarEyebrow: string;
    sidebarTitle: string;
    inlineEyebrow: string;
    inlineTitle: string;
    inlineSubtitle: string;
    fromWord: string;
    onRequest: string;
    openOfferBtn: string;
    operatorLabel: string;
    allToursBtn: string;
  }
> = {
  ru: {
    sidebarEyebrow: 'ПО ЭТОМУ МАРШРУТУ',
    sidebarTitle: 'Морские прогулки и суда',
    inlineEyebrow: 'ПРАКТИЧЕСКАЯ ОПЦИЯ НА МАРШРУТЕ',
    inlineTitle: 'Подходящие морские прогулки и суда',
    inlineSubtitle:
      'Если планируете выйти в море по этому направлению, ниже собраны доступные программы с выходом из ближайших портов, живыми фото и прямыми условиями.',
    fromWord: 'от',
    onRequest: 'по запросу',
    openOfferBtn: 'Подробнее о туре →',
    operatorLabel: 'Оператор:',
    allToursBtn: 'Все экскурсии',
  },
  en: {
    sidebarEyebrow: 'ON THIS ROUTE',
    sidebarTitle: 'Recommended Boat Tours',
    inlineEyebrow: 'PRACTICAL SEA OPTION',
    inlineTitle: 'Recommended Cruises & Boats on This Route',
    inlineSubtitle:
      'Planning to get out on the water here? Compare available departures from nearby harbors with real boat photos, schedules, and direct booking details.',
    fromWord: 'from',
    onRequest: 'on request',
    openOfferBtn: 'Tour Details →',
    operatorLabel: 'Operator:',
    allToursBtn: 'All Tours',
  },
  de: {
    sidebarEyebrow: 'AUF DIESER ROUTE',
    sidebarTitle: 'Passende Bootstouren & Schiffe',
    inlineEyebrow: 'PASSENDE AUSFLUGSOPTION',
    inlineTitle: 'Empfohlene Bootstouren & Schiffe vor Ort',
    inlineSubtitle:
      'Wenn Sie diese Küste vom Wasser aus erleben möchten, finden Sie hier passende Programme ab den nahegelegenen Häfen mit echten Fotos und direkten Konditionen.',
    fromWord: 'ab',
    onRequest: 'auf Anfrage',
    openOfferBtn: 'Tour ansehen →',
    operatorLabel: 'Anbieter:',
    allToursBtn: 'Alle Touren',
  },
  tr: {
    sidebarEyebrow: 'BU ROTA İÇİN SEÇENEKLER',
    sidebarTitle: 'Önerilen Tekne Turları',
    inlineEyebrow: 'ROTAYA UYGUN DENİZ SEÇENEKLERİ',
    inlineTitle: 'Bu Bölge İçin Önerilen Tekne Turları',
    inlineSubtitle:
      'Bu rotada denize açılmayı planlıyorsanız, yakındaki limanlardan kalkan tekne programlarını gerçek fotoğraflar ve doğrudan iletişim bilgileriyle inceleyebilirsiniz.',
    fromWord: 'başlangıç',
    onRequest: 'fiyat sorunuz',
    openOfferBtn: 'Turu İncele →',
    operatorLabel: 'Tekne:',
    allToursBtn: 'Tüm Turlar',
  },
};

export default function ArticleExcursionsWidget({
  locale,
  offers,
  partnersBySlug,
  variant,
}: ArticleExcursionsWidgetProps) {
  if (!offers || offers.length === 0) return null;
  const ui = WIDGET_UI[locale];

  const primaryPartners = Array.from(
    new Map(
      offers
        .map((offer) => partnersBySlug[offer.partnerSlug])
        .filter((p): p is PartnerProfile => Boolean(p))
        .map((p) => [p.slug, p])
    ).values()
  );

  if (variant === 'sidebar') {
    return (
      <div className="bg-gradient-to-br from-sky-50 via-white to-cyan-50 rounded-2xl shadow-sm overflow-hidden border border-cyan-200 p-5 space-y-3.5">
        <div className="border-b border-cyan-100 pb-3 space-y-1">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-cyan-700">
            <FaShip size={11} />
            <span>{ui.sidebarEyebrow}</span>
          </span>
          <h3 className="font-extrabold text-sm text-slate-900 leading-snug">
            {ui.sidebarTitle}
          </h3>
        </div>

        <div className="space-y-3">
          {offers.map((offer) => (
            <Link
              key={offer.slug}
              href={`/${locale}/excursions/${offer.slug}`}
              className="group flex items-start gap-3 rounded-xl bg-white hover:bg-sky-50/70 border border-slate-200 hover:border-cyan-300 p-2.5 transition-all"
            >
              <div className="relative w-16 h-12 rounded-lg overflow-hidden shrink-0 bg-sky-50 border border-slate-200">
                <Image
                  src={offer.coverImage}
                  alt={offer.coverAlt[locale]}
                  fill
                  sizes="64px"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <p className="text-xs font-extrabold text-slate-900 group-hover:text-cyan-800 leading-snug line-clamp-2 transition-colors">
                  {offer.title[locale]}
                </p>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-semibold text-slate-500">
                  <span className="truncate">{offer.durationLabel[locale]}</span>
                  <span>•</span>
                  <span className="font-extrabold text-emerald-800">
                    {offer.pricing.startingPriceEur != null
                      ? `${ui.fromWord} €${offer.pricing.startingPriceEur.toLocaleString('en-US')}`
                      : offer.pricing.priceOnRequestLabel?.[locale] || ui.onRequest}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="pt-1 flex flex-wrap items-center justify-between gap-2 border-t border-cyan-100 text-[11px] font-extrabold">
          <div className="flex flex-wrap items-center gap-2">
            {primaryPartners.map((partner) => (
              <Link
                key={partner.slug}
                href={`/${locale}/partners/${partner.slug}`}
                className="inline-flex items-center gap-1 text-cyan-800 hover:text-cyan-600 transition-colors"
              >
                <span>{partner.name}</span>
                <FaArrowRight size={9} />
              </Link>
            ))}
          </div>
          <Link
            href={`/${locale}/excursions`}
            className="text-slate-500 hover:text-cyan-700 transition-colors"
          >
            {ui.allToursBtn} →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section
      id="article-excursions"
      className="scroll-mt-24 mt-10 pt-8 border-t border-slate-200 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1.5 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-cyan-700">
            <FaCompass size={12} />
            <span>{ui.inlineEyebrow}</span>
          </span>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">
            {ui.inlineTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {ui.inlineSubtitle}
          </p>
        </div>

        <Link
          href={`/${locale}/excursions`}
          className="self-start sm:self-auto shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-50 hover:bg-cyan-50 border border-cyan-200 text-cyan-900 text-xs font-extrabold transition-colors"
        >
          <span>{ui.allToursBtn}</span>
          <FaArrowRight size={10} />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {offers.map((offer) => {
          const partner = partnersBySlug[offer.partnerSlug];
          return (
            <article
              key={offer.slug}
              className="rounded-2xl bg-gradient-to-br from-sky-50/60 via-white to-white border border-slate-200 hover:border-cyan-400 shadow-sm overflow-hidden flex flex-col justify-between transition-colors"
            >
              <div>
                <Link href={`/${locale}/excursions/${offer.slug}`} className="group block">
                  <div className="relative aspect-[16/10] w-full bg-sky-50 overflow-hidden">
                    <Image
                      src={offer.coverImage}
                      alt={offer.coverAlt[locale]}
                      fill
                      sizes="(max-width: 640px) 100vw, 420px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </Link>

                <div className="p-4 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-[10px] font-extrabold uppercase tracking-wider">
                      <FaMapMarkerAlt size={9} />
                      <span>{offer.departurePort[locale]}</span>
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-black">
                      {offer.pricing.startingPriceEur != null
                        ? `${ui.fromWord} €${offer.pricing.startingPriceEur.toLocaleString('en-US')}`
                        : offer.pricing.priceOnRequestLabel?.[locale] || ui.onRequest}
                    </span>
                  </div>

                  <Link href={`/${locale}/excursions/${offer.slug}`} className="block group">
                    <h3 className="text-sm sm:text-base font-extrabold text-slate-900 group-hover:text-cyan-800 leading-snug transition-colors">
                      {offer.title[locale]}
                    </h3>
                  </Link>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {offer.subtitle[locale]}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold text-slate-500 pt-0.5">
                    <span className="inline-flex items-center gap-1">
                      <FaClock size={10} className="text-cyan-700" />
                      <span>{offer.durationLabel[locale]}</span>
                    </span>
                    <span>•</span>
                    <span>{offer.capacityLabel[locale]}</span>
                  </div>
                </div>
              </div>

              <div className="px-4 pb-4 pt-1 flex flex-wrap items-center gap-2">
                <Link
                  href={`/${locale}/excursions/${offer.slug}`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-700 hover:bg-cyan-600 text-white text-xs font-extrabold transition-colors shadow-sm"
                >
                  <span>{ui.openOfferBtn}</span>
                </Link>
                {partner && (
                  <Link
                    href={`/${locale}/partners/${partner.slug}`}
                    className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-white hover:bg-cyan-50 border border-cyan-200 text-cyan-900 text-xs font-extrabold transition-colors"
                  >
                    <FaShip size={10} className="text-cyan-700" />
                    <span>{partner.name}</span>
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
