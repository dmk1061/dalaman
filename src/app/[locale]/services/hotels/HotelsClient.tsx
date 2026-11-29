"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import {
  FaArrowRight,
  FaBed,
  FaCalculator,
  FaCheckCircle,
  FaChevronDown,
  FaExclamationTriangle,
  FaExternalLinkAlt,
  FaGlobe,
  FaHome,
  FaHotel,
  FaInfoCircle,
  FaMapMarkerAlt,
  FaShieldAlt,
} from 'react-icons/fa';
import {
  AFFILIATE_LINK_REL,
  getBookingSearchUrl,
  getOstrovokSearchUrl,
  getOtelzSearchUrl,
  getTripComSearchUrl,
} from '@/lib/affiliates';
import {
  HOTEL_GATEWAYS,
  HOTELS_FAQS,
  RESORT_STAY_AREAS,
  STAY_FORMATS,
  resolveHotelsLocale,
  type GeoBookingMode,
  type HotelGatewayCard,
  type LocaleCode,
  type StayFormatId,
  type StaySeasonId,
} from '@/lib/hotels-hub';

interface HotelsUiCopy {
  geoEyebrow: string;
  geoTitle: string;
  geoSubtitle: string;
  geoQuestion: string;
  geoTrBtn: string;
  geoIntlBtn: string;
  resortSelectLbl: string;
  seasonSelectLbl: string;
  seasons: { id: StaySeasonId; label: string }[];
  nightsLbl: string;
  formatSelectLbl: string;
  calcTotalLabel: string;
  calcPerNightLabel: string;
  calcDisclaimer: string;
  searchNowPrefix: string;
  recommendedTag: string;
  blockedInTurkeyTag: string;

  areasEyebrow: string;
  areasTitle: string;
  areasSubtitle: string;
  transferLbl: string;
  bestLbl: string;
  rateLbl: string;

  formatsEyebrow: string;
  formatsTitle: string;
  formatsSubtitle: string;
  watchOutLbl: string;

  longStayBannerTitle: string;
  longStayBannerBody: string;
  longStayBannerCta: string;
  tripChainTitle: string;
  tripChainLinks: { href: string; label: string }[];

  faqTitle: string;
}

const UI_COPY: Record<LocaleCode, HotelsUiCopy> = {
  ru: {
    geoEyebrow: 'GEO-SMART ПОДБОР ЖИЛЬЯ И ШЛЮЗОВ БРОНИРОВАНИЯ • 2026',
    geoTitle: 'Где вы сейчас находитесь и как рассчитать бюджет отеля',
    geoSubtitle:
      'По закону Турции №1618 Booking.com блокируется с турецких IP, но отлично работает за пределами страны. Выберите ваше местоположение и курорт — система сразу подсветит рабочие площадки и бюджет поездки.',
    geoQuestion: 'Где вы находитесь прямо сейчас?',
    geoTrBtn: 'В Турции (без VPN: Otelz, Trip.com, Островок)',
    geoIntlBtn: 'За пределами Турции (Booking, Trip.com, Островок)',
    resortSelectLbl: 'Курорт:',
    seasonSelectLbl: 'Сезон:',
    seasons: [
      { id: 'low', label: 'Весна / Осень (апр–май, окт)' },
      { id: 'mid', label: 'Июнь и сентябрь' },
      { id: 'peak', label: 'Пик (июль — август)' },
    ],
    nightsLbl: 'Ночей:',
    formatSelectLbl: 'Формат жилья:',
    calcTotalLabel: 'Ориентир за весь период:',
    calcPerNightLabel: 'за ночь',
    calcDisclaimer:
      'Реальные цены зависят от конкретных дат и линии от моря. Кнопки ниже открывают живые предложения по выбранному курорту.',
    searchNowPrefix: 'Искать в',
    recommendedTag: 'Работает в вашем режиме',
    blockedInTurkeyTag: 'Нужен выезд из РФ/вне ТР (закрыт с IP Турции)',

    areasEyebrow: '6 КУРОРТОВ ПОБЕРЕЖЬЯ — В КАКОМ ЛУЧШЕ ОСТАНОВИТЬСЯ',
    areasTitle: 'Где жить: All-Inclusive в Сарыгерме, марины Гёджека или скалы Каша',
    areasSubtitle:
      'Время от аэропорта Даламан (DLM), атмосфера городка и реальные цены за ночь в сезоне 2026.',
    transferLbl: 'От DLM:',
    bestLbl: 'Формат:',
    rateLbl: 'Цены 2026:',

    formatsEyebrow: 'СРАВНЕНИЕ ФОРМАТОВ ОТПУСКНОГО ЖИЛЬЯ',
    formatsTitle: '4 типа размещения (2–30 ночей) и главные нюансы каждого',
    formatsSubtitle:
      'Перед бронью проверьте разницу между апартаментами, бутик-отелем, резортом 5★ и частной виллой.',
    watchOutLbl: 'На что обратить внимание:',

    longStayBannerTitle: 'Ищете квартиру или виллу на зимовку (1–12 мес.) или для покупки?',
    longStayBannerBody:
      'Короткий отпуск и долгосрочная аренда в Турции живут по разным законам (порог $200k для ВНЖ, нотариус, Закон №7464, айдат). Всё про длительное проживание и сделки мы вынесли в отдельный аналитический хаб.',
    longStayBannerCta: 'Перейти в хаб «Недвижимость и долгая аренда»',
    tripChainTitle: 'Планируете поездку с нуля? Связанные шаги маршрута:',
    tripChainLinks: [
      { href: '/services/flights', label: '1. Авиабилеты в Даламан (DLM)' },
      { href: '/services/transfers', label: '2. Трансфер до отеля' },
      { href: '/services/car-rental', label: '3. Аренда авто без залога' },
      { href: '/services/excursions-tours', label: '4. Экскурсии и частные гиды' },
      { href: '/services/yacht-rental', label: '5. Яхты и гулеты на день/неделю' },
    ],

    faqTitle: 'Частые вопросы об отелях, Booking.com и виллах (FAQ)',
  },
  en: {
    geoEyebrow: 'GEO-SMART ACCOMMODATION & LEGAL GATEWAYS • 2026',
    geoTitle: 'Estimate Stay Costs & Pick Platforms Working Without VPN',
    geoSubtitle:
      'Under Turkish Law No. 1618, Booking.com hides Turkish hotels when browsing from Turkish IP addresses. Pick your location below to highlight legal pay-at-hotel and instant booking portals.',
    geoQuestion: 'Where are you browsing from right now?',
    geoTrBtn: 'Inside Turkey (No VPN: Otelz, Trip.com, Zenhotels)',
    geoIntlBtn: 'Outside Turkey (Booking.com, Trip.com, Otelz)',
    resortSelectLbl: 'Resort area:',
    seasonSelectLbl: 'Season:',
    seasons: [
      { id: 'low', label: 'Spring / Late Autumn (Apr–May, Oct)' },
      { id: 'mid', label: 'June & September' },
      { id: 'peak', label: 'Peak Summer (July – August)' },
    ],
    nightsLbl: 'Nights:',
    formatSelectLbl: 'Stay type:',
    calcTotalLabel: 'Estimated stay budget:',
    calcPerNightLabel: 'per night',
    calcDisclaimer:
      'Live rates vary by exact dates and beachfront tier. Buttons below open real availability for your selected resort.',
    searchNowPrefix: 'Search on',
    recommendedTag: 'Works smoothly in your mode',
    blockedInTurkeyTag: 'Blocked from Turkish IP (use before flying)',

    areasEyebrow: '6 COASTAL BASES COMPARED',
    areasTitle: 'Where to Stay: Sarıgerme Resorts, Göcek Marinas or Bohemian Kaş',
    areasSubtitle:
      'Compare transfer times from Dalaman Airport (DLM), town character, and realistic 2026 nightly ranges.',
    transferLbl: 'From DLM:',
    bestLbl: 'Best stay:',
    rateLbl: '2026 rates:',

    formatsEyebrow: 'HOLIDAY STAY FORMATS (2–30 NIGHTS)',
    formatsTitle: '4 Short-Term Options & What to Check Before Paying',
    formatsSubtitle:
      'Clear trade-offs between self-catering flats, B&B boutique inns, 5★ resorts, and private villas.',
    watchOutLbl: 'Watch out for:',

    longStayBannerTitle: 'Looking for a 1–12 Month Winter Lease or Buying Property?',
    longStayBannerBody:
      'Short holidays and long-term living follow completely different Turkish rules (notarized contracts, Law 7464 limits, Aidat HOA fees, $200k TAPU residency). Explore our dedicated analytical hub.',
    longStayBannerCta: 'Open Real Estate & Long-Term Rentals Hub',
    tripChainTitle: 'Complete Your Trip Around Your Stay:',
    tripChainLinks: [
      { href: '/services/flights', label: '1. Flights to Dalaman (DLM)' },
      { href: '/services/transfers', label: '2. Airport-to-Hotel Transfers' },
      { href: '/services/car-rental', label: '3. No-Deposit Car Rental' },
      { href: '/services/excursions-tours', label: '4. Excursions & Private Guides' },
      { href: '/services/yacht-rental', label: '5. Yacht & Gulet Charters' },
    ],

    faqTitle: 'Hotels, Booking.com & Holiday Villas FAQ (2026)',
  },
  de: {
    geoEyebrow: 'GEO-SMART HOTELSUCHE & BUCHUNGSPORTALE • 2026',
    geoTitle: 'Aufenthaltsbudget schätzen & Portale ohne VPN wählen',
    geoSubtitle:
      'Gemäß Gesetz Nr. 1618 sperrt Booking.com türkische Inlandsbuchungen bei Nutzung aus der Türkei. Wählen Sie Ihren aktuellen Standort für passende Buchungsportale.',
    geoQuestion: 'Wo befinden Sie sich aktuell?',
    geoTrBtn: 'In der Türkei (Ohne VPN: Otelz, Trip.com, Zenhotels)',
    geoIntlBtn: 'Außerhalb der Türkei (Booking.com, Trip.com, Otelz)',
    resortSelectLbl: 'Urlaubsort:',
    seasonSelectLbl: 'Reisezeit:',
    seasons: [
      { id: 'low', label: 'Frühjahr / Herbst (Apr–Mai, Okt)' },
      { id: 'mid', label: 'Juni & September' },
      { id: 'peak', label: 'Hochsaison (Juli – August)' },
    ],
    nightsLbl: 'Nächte:',
    formatSelectLbl: 'Unterkunftsart:',
    calcTotalLabel: 'Geschätztes Gesamtbudget:',
    calcPerNightLabel: 'pro Nacht',
    calcDisclaimer:
      'Tagespreise variieren je nach Datum und Strandlage. Die Buttons führen direkt zur Live-Suche des gewählten Ortes.',
    searchNowPrefix: 'Suchen bei',
    recommendedTag: 'Funktioniert in Ihrem Modus',
    blockedInTurkeyTag: 'Von türkischen IPs aus gesperrt',

    areasEyebrow: '6 URLAUBSORTE IM VERGLEICH',
    areasTitle: 'Wo übernachten: Resorts in Sarıgerme, Marinas in Göcek oder Kaş?',
    areasSubtitle:
      'Transferzeit ab Flughafen Dalaman (DLM), Charakter der Orte und realistische Nachtpreise 2026.',
    transferLbl: 'Ab DLM:',
    bestLbl: 'Typisch:',
    rateLbl: 'Preise 2026:',

    formatsEyebrow: 'UNTERKUNFTSARTEN (2–30 NÄCHTE)',
    formatsTitle: '4 Urlaubsformate & worauf Sie achten sollten',
    formatsSubtitle:
      'Unterschiede zwischen Apartment, Boutique-Hotel, 5★-Resort und Ferienvilla.',
    watchOutLbl: 'Wichtiger Hinweis:',

    longStayBannerTitle: 'Suchen Sie Langzeitmiete (Überwintern) oder einen Immobilienkauf?',
    longStayBannerBody:
      'Für 3–12 Monate Miete, Notarverträge, Gesetz Nr. 7464 oder Eigentum ab 200.000 USD nutzen Sie bitte unseren speziellen Immobilien-Hub.',
    longStayBannerCta: 'Zum Hub „Immobilien & Langzeitmiete“',
    tripChainTitle: 'Weitere Bausteine für Ihren Urlaub:',
    tripChainLinks: [
      { href: '/services/flights', label: '1. Flüge nach DLM' },
      { href: '/services/transfers', label: '2. Transfer ab Flughafen' },
      { href: '/services/car-rental', label: '3. Mietwagen ohne Kaution' },
      { href: '/services/excursions-tours', label: '4. Ausflüge & Privatguides' },
      { href: '/services/yacht-rental', label: '5. Yacht- & Guletcharter' },
    ],

    faqTitle: 'Häufige Fragen zu Hotels, Booking.com & Villen (FAQ)',
  },
  tr: {
    geoEyebrow: 'GEO-SMART KONAKLAMA VE YASAL PORTALLAR • 2026',
    geoTitle: 'Konaklama Bütçesini Hesaplayın ve Bölgenize Uygun Platformu Seçin',
    geoSubtitle:
      '1618 sayılı yasa gereği Booking.com Türkiye IP’lerinden yurt içi aramalara kapalıdır; Otelz.com ve Trip.com ise Türkiye içinden VPN olmadan otelde ödeme imkanıyla çalışır.',
    geoQuestion: 'Şu an nereden arama yapıyorsunuz?',
    geoTrBtn: 'Türkiye İçindeyim (Otelz, Trip.com, Zenhotels)',
    geoIntlBtn: 'Yurt Dışındayım (Booking.com, Trip.com, Otelz)',
    resortSelectLbl: 'Tatil beldesi:',
    seasonSelectLbl: 'Dönem:',
    seasons: [
      { id: 'low', label: 'İlkbahar / Sonbahar (Nis–May, Eki)' },
      { id: 'mid', label: 'Haziran ve Eylül' },
      { id: 'peak', label: 'Yüksek Sezon (Temmuz – Ağustos)' },
    ],
    nightsLbl: 'Gece:',
    formatSelectLbl: 'Tesis türü:',
    calcTotalLabel: 'Tahmini toplam konaklama bütçesi:',
    calcPerNightLabel: 'gecelik',
    calcDisclaimer:
      'Gerçek oda fiyatları seçilen tarih ve denize sıfır konuma göre değişir; aşağıdaki butonlar canlı müsaitliği açar.',
    searchNowPrefix: 'Ara:',
    recommendedTag: 'Konumunuzda sorunsuz çalışır',
    blockedInTurkeyTag: 'Türkiye IP’sinden yurt içi aramaya kapalı',

    areasEyebrow: '6 TATİL BELDESİ KARŞILAŞTIRMASI',
    areasTitle: 'Nerede Kalınır: Sarıgerme Tesisleri, Göcek Butikleri veya Kaş?',
    areasSubtitle:
      'Dalaman Havalimanı’na (DLM) transfer süresi, atmosfer ve 2026 gecelik fiyat aralıkları.',
    transferLbl: 'DLM Mesafe:',
    bestLbl: 'Öne çıkan:',
    rateLbl: '2026 fiyat:',

    formatsEyebrow: 'KISA DÖNEM KONAKLAMA SEÇENEKLERİ',
    formatsTitle: '4 Tatil Formatı ve Dikkat Edilmesi Gerekenler',
    formatsSubtitle:
      'Apart daire, kahvaltılı butik otel, 5★ Her Şey Dahil ve özel havuzlu villa farkları.',
    watchOutLbl: 'Dikkat:',

    longStayBannerTitle: '1–12 Aylık Uzun Dönem Kiralama veya Ev Alımı mı Arıyorsunuz?',
    longStayBannerBody:
      'Uzun süreli sözleşmeler, aidat giderleri, 7464 sayılı kanun ve $200k yabancı ikameti detayları için Emlak merkezimize geçebilirsiniz.',
    longStayBannerCta: 'Emlak ve Uzun Dönem Kiralama Rehberine Git',
    tripChainTitle: 'Seyahatinizin Diğer Adımları:',
    tripChainLinks: [
      { href: '/services/flights', label: '1. DLM Uçak Bileti' },
      { href: '/services/transfers', label: '2. Havalimanı Transferi' },
      { href: '/services/car-rental', label: '3. Depozitosuz Araç' },
      { href: '/services/excursions-tours', label: '4. Turlar ve Özel Rehberler' },
      { href: '/services/yacht-rental', label: '5. Yat ve Gulet Kiralama' },
    ],

    faqTitle: 'Oteller, Otelz/Booking ve Tatil Villaları Hakkında SSS',
  },
};

export default function HotelsClient({ locale }: { locale?: string }) {
  const activeLocale = resolveHotelsLocale(locale);
  const t = UI_COPY[activeLocale];

  const [geoMode, setGeoMode] = useState<GeoBookingMode>('tr_inside');
  const [selectedResortId, setSelectedResortId] = useState<string>('fethiye');
  const [season, setSeason] = useState<StaySeasonId>('mid');
  const [nights, setNights] = useState<number>(7);
  const [stayFormatId, setStayFormatId] = useState<StayFormatId>('boutique');
  const [openFaq, setOpenFaq] = useState<string>(HOTELS_FAQS[0].id);

  const activeResort =
    RESORT_STAY_AREAS.find((r) => r.id === selectedResortId) || RESORT_STAY_AREAS[0];
  const activeFormat =
    STAY_FORMATS.find((f) => f.id === stayFormatId) || STAY_FORMATS[1];

  const seasonMult = season === 'low' ? 0.72 : season === 'peak' ? 1.38 : 1.0;
  const resortMult =
    selectedResortId === 'gocek' || selectedResortId === 'sarigerme'
      ? 1.2
      : selectedResortId === 'kas'
        ? 1.15
        : 1.0;
  const estPerNightEur = Math.round(activeFormat.avgNightEur * seasonMult * resortMult);
  const estTotalEur = estPerNightEur * nights;

  const resolveGatewayUrl = (id: HotelGatewayCard['id']) => {
    const dest = activeResort.queryName;
    switch (id) {
      case 'otelz':
        return getOtelzSearchUrl(dest);
      case 'ostrovok':
        return getOstrovokSearchUrl(dest, activeLocale, 'hotels_hub');
      case 'tripcom':
        return getTripComSearchUrl(dest, activeLocale, 'hotels_hub');
      case 'booking':
      default:
        return getBookingSearchUrl(dest, 'hotels_hub');
    }
  };

  const fmtEur = (n: number) => `€${n.toLocaleString('en-US')}`;

  return (
    <div className="space-y-12 md:space-y-16">
      {/* SECTION 1: Geo-Smart Switcher + Budget Estimator + Gateways */}
      <section
        id="geo-gateways"
        className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8 space-y-7"
      >
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-cyan-700 text-xs font-extrabold uppercase tracking-widest mb-1.5">
            <FaHotel size={12} />
            <span>{t.geoEyebrow}</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            {t.geoTitle}
          </h2>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed">
            {t.geoSubtitle}
          </p>
        </div>

        {/* Geo Mode Switcher */}
        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 md:p-5 space-y-3">
          <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-700">
            {t.geoQuestion}
          </span>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setGeoMode('tr_inside')}
              className={`px-4 py-2.5 rounded-xl text-xs font-extrabold border transition-all ${
                geoMode === 'tr_inside'
                  ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-400'
              }`}
            >
              {t.geoTrBtn}
            </button>
            <button
              type="button"
              onClick={() => setGeoMode('intl_outside')}
              className={`px-4 py-2.5 rounded-xl text-xs font-extrabold border transition-all ${
                geoMode === 'intl_outside'
                  ? 'bg-cyan-600 text-white border-cyan-600 shadow-sm'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-cyan-300'
              }`}
            >
              {t.geoIntlBtn}
            </button>
          </div>
        </div>

        {/* Stay Estimator Controls + Live Budget Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-5">
            <div>
              <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-2">
                {t.resortSelectLbl}
              </span>
              <div className="flex flex-wrap gap-2">
                {RESORT_STAY_AREAS.map((area) => {
                  const active = area.id === selectedResortId;
                  return (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => setSelectedResortId(area.id)}
                      className={`px-3 py-2 rounded-xl text-xs font-extrabold border transition-colors ${
                        active
                          ? 'bg-cyan-700 text-white border-cyan-700'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-cyan-400'
                      }`}
                    >
                      {area.name[activeLocale]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-2">
                {t.formatSelectLbl}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {STAY_FORMATS.map((fmt) => {
                  const active = fmt.id === stayFormatId;
                  return (
                    <button
                      key={fmt.id}
                      type="button"
                      onClick={() => setStayFormatId(fmt.id)}
                      className={`px-3 py-2.5 rounded-xl text-xs font-extrabold border text-left transition-colors ${
                        active
                          ? 'bg-cyan-600 text-white border-cyan-600 shadow-sm'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-cyan-300'
                      }`}
                    >
                      {fmt.title[activeLocale]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
              <div>
                <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-2">
                  {t.seasonSelectLbl}
                </span>
                <div className="flex flex-col gap-1.5">
                  {t.seasons.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSeason(s.id)}
                      className={`px-3 py-2 rounded-xl text-xs font-extrabold border text-left ${
                        season === s.id
                          ? 'bg-cyan-700 text-white border-cyan-700'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                    {t.nightsLbl}
                  </span>
                  <span className="text-sm font-black text-cyan-800 bg-cyan-50 border border-cyan-200 px-2.5 py-0.5 rounded-lg">
                    {nights}
                  </span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={21}
                  step={1}
                  value={nights}
                  onChange={(e) => setNights(Number(e.target.value))}
                  className="w-full accent-cyan-700 cursor-pointer"
                />
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {[3, 7, 10, 14].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setNights(preset)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-extrabold border ${
                        nights === preset
                          ? 'bg-cyan-600 text-white border-cyan-600'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-sky-50 via-white to-cyan-50 border border-sky-200/80 text-slate-900 p-6 flex flex-col justify-between space-y-5 shadow-sm">
            <div>
              <div className="flex items-center gap-2 text-cyan-700 text-xs font-extrabold uppercase tracking-wider mb-3">
                <FaCalculator size={12} />
                <span>{t.calcTotalLabel}</span>
              </div>
              <div className="rounded-2xl bg-white border border-cyan-200 p-5 text-center mb-4 shadow-sm">
                <span className="block text-4xl font-black text-cyan-700 tracking-tight">
                  {fmtEur(estTotalEur)}
                </span>
                <span className="block text-xs text-slate-600 mt-1">
                  ~{fmtEur(estPerNightEur)} {t.calcPerNightLabel} × {nights}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{t.calcDisclaimer}</p>
            </div>

            <div className="rounded-xl bg-white border border-slate-200 p-3.5 text-xs text-slate-700">
              <strong className="text-slate-900">{activeResort.name[activeLocale]}: </strong>
              {activeResort.transferFromDlm[activeLocale]}
            </div>
          </div>
        </div>

        {/* 4 Booking Gateways */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {HOTEL_GATEWAYS.map((gw) => {
            const isBlockedWarning = geoMode === 'tr_inside' && !gw.worksInTurkeyNoVpn;
            return (
              <div
                key={gw.id}
                className={`rounded-2xl border p-5 flex flex-col justify-between transition-all ${
                  isBlockedWarning
                    ? 'border-amber-200 bg-amber-50/35 opacity-90'
                    : 'border-slate-200 bg-white hover:border-cyan-400 shadow-sm'
                }`}
              >
                <div>
                  <span
                    className={`inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full border mb-3 ${
                      isBlockedWarning
                        ? 'bg-amber-100 text-amber-900 border-amber-300'
                        : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    }`}
                  >
                    {gw.badge[activeLocale]}
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900 mb-1">{gw.name}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-3">
                    {gw.description[activeLocale]}
                  </p>
                </div>

                <div className="space-y-3">
                  <p className="text-[11px] font-bold flex items-start gap-1.5 text-slate-700 leading-snug">
                    {isBlockedWarning ? (
                      <FaExclamationTriangle className="text-amber-600 shrink-0 mt-0.5" size={11} />
                    ) : (
                      <FaCheckCircle className="text-emerald-600 shrink-0 mt-0.5" size={11} />
                    )}
                    <span>
                      {isBlockedWarning ? t.blockedInTurkeyTag : t.recommendedTag} —{' '}
                      {gw.tip[activeLocale]}
                    </span>
                  </p>

                  <a
                    href={resolveGatewayUrl(gw.id)}
                    target="_blank"
                    rel={AFFILIATE_LINK_REL}
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-extrabold transition-colors"
                  >
                    <span>
                      {t.searchNowPrefix} {gw.name} ({activeResort.queryName})
                    </span>
                    <FaExternalLinkAlt size={10} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 2: 6 Coastal Areas */}
      <section id="resort-areas" className="scroll-mt-24 space-y-6">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-cyan-700 text-xs font-extrabold uppercase tracking-widest mb-1.5">
            <FaMapMarkerAlt size={12} />
            <span>{t.areasEyebrow}</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            {t.areasTitle}
          </h2>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed">
            {t.areasSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {RESORT_STAY_AREAS.map((area) => (
            <div
              key={area.id}
              className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h3 className="text-lg font-extrabold text-slate-900">
                    {area.name[activeLocale]}
                  </h3>
                  <span className="text-[11px] font-extrabold text-cyan-800 bg-cyan-50 border border-cyan-200 px-2.5 py-0.5 rounded-full">
                    {area.transferFromDlm[activeLocale]}
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {area.vibe[activeLocale]}
                </p>
              </div>

              <div className="space-y-2 pt-3 border-t border-slate-100 text-xs">
                <p>
                  <strong className="text-slate-900">{t.bestLbl} </strong>
                  <span className="text-slate-700">{area.bestFormats[activeLocale]}</span>
                </p>
                <p>
                  <strong className="text-emerald-800">{t.rateLbl} </strong>
                  <span className="font-extrabold text-slate-900">
                    {area.pricePerNightEur[activeLocale]}
                  </span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: 4 Stay Formats */}
      <section id="stay-formats" className="scroll-mt-24 space-y-6">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-emerald-700 text-xs font-extrabold uppercase tracking-widest mb-1.5">
            <FaBed size={12} />
            <span>{t.formatsEyebrow}</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            {t.formatsTitle}
          </h2>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed">
            {t.formatsSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {STAY_FORMATS.map((fmt) => (
            <div
              key={fmt.id}
              className="rounded-3xl bg-white border border-slate-200 p-5 md:p-6 shadow-sm flex flex-col justify-between"
            >
              <div>
                <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-800 border border-slate-200 mb-3">
                  {fmt.badge[activeLocale]}
                </span>
                <h3 className="text-base font-extrabold text-slate-900 mb-2 leading-snug">
                  {fmt.title[activeLocale]}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  {fmt.description[activeLocale]}
                </p>
              </div>

              <div className="rounded-xl bg-amber-50/70 border border-amber-200/80 p-3 text-xs text-amber-950 leading-relaxed">
                <strong className="block mb-0.5">{t.watchOutLbl}</strong>
                {fmt.watchOut[activeLocale]}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: Real Estate Cross-Link + Trip Chain */}
      <section className="rounded-3xl bg-gradient-to-br from-emerald-50/70 via-white to-sky-50/70 border border-emerald-200/80 text-slate-900 shadow-sm p-6 md:p-8 space-y-7">
        <div className="rounded-2xl bg-white border border-emerald-200 p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-sm">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-emerald-700 text-xs font-extrabold uppercase tracking-wider mb-1.5">
              <FaHome size={12} />
              <span>1–12+ MONTHS / TAPU</span>
            </div>
            <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 mb-2">{t.longStayBannerTitle}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{t.longStayBannerBody}</p>
          </div>
          <Link
            href={`/${activeLocale}/services/real-estate`}
            className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition-colors shadow-sm"
          >
            <span>{t.longStayBannerCta}</span>
            <FaArrowRight size={11} />
          </Link>
        </div>

        <div className="pt-2">
          <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">
            {t.tripChainTitle}
          </span>
          <div className="flex flex-wrap gap-2">
            {t.tripChainLinks.map((lnk) => (
              <Link
                key={lnk.href}
                href={`/${activeLocale}${lnk.href}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-cyan-600 text-xs font-bold text-slate-700 hover:text-white border border-slate-200 hover:border-cyan-600 transition-colors"
              >
                <span>{lnk.label}</span>
                <FaArrowRight size={10} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: FAQ Accordion */}
      <section
        id="hotels-faq"
        className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8"
      >
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-6">
          {t.faqTitle}
        </h2>

        <div className="space-y-3">
          {HOTELS_FAQS.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-2xl border border-slate-200 overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? '' : faq.id)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 bg-slate-50/70 hover:bg-slate-100/80 transition-colors"
                >
                  <span className="text-sm md:text-base font-extrabold text-slate-900">
                    {faq.question[activeLocale]}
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
                    {faq.answer[activeLocale]}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
