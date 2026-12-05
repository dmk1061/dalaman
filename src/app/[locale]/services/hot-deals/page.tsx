import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  FaChevronRight,
  FaExternalLinkAlt,
  FaFire,
  FaHome,
  FaHotel,
  FaInfoCircle,
  FaPlane,
  FaSuitcaseRolling,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import { buildPageMetadata, SUPPORTED_LOCALES } from '@/lib/seo';
import { AFFILIATE_LINK_REL, getAviasalesSearchUrl } from '@/lib/affiliates';

type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

type PageProps = {
  params: {
    locale: string;
  };
};

interface DepartureCity {
  iata: string;
  city: string;
  note: string;
}

interface ResortDealCard {
  slug: string;
  name: string;
  bestWindow: string;
  tip: string;
}

interface HotDealsCopy {
  metaTitle: string;
  metaDescription: string;
  home: string;
  services: string;
  crumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  flightsTitle: string;
  flightsSubtitle: string;
  flightsBtn: string;
  flightsPlannerLink: string;
  hotelsTitle: string;
  hotelsSubtitle: string;
  hotelsBtn: string;
  guideBtn: string;
  tipsTitle: string;
  tips: string[];
  disclaimer: string;
  departures: DepartureCity[];
  resorts: ResortDealCard[];
}

const COPY: Record<LocaleCode, HotDealsCopy> = {
  ru: {
    metaTitle: 'Горящее: дешёвые авиабилеты и туры в Даламан (DLM) | Датча — Каш',
    metaDescription:
      'Быстрый поиск недорогих авиабилетов, чартеров и горящих вариантов проживания в Даламане, Сарыгерме, Мармарисе, Фетхие, Гёджеке, Датче и Каше.',
    home: 'Главная',
    services: 'Услуги',
    crumb: 'Горящее',
    eyebrow: 'ГОРЯЩИЕ ПРЕДЛОЖЕНИЯ • РЕГИОН DLM',
    h1: 'Горящие предложения: авиабилеты и туры в Даламан (DLM)',
    lead: 'Точки быстрого поиска самых низких тарифов на перелёты и проживание по побережью от Датчи до Каша — без переплат и наценок.',
    flightsTitle: 'Дешёвые авиабилеты в Даламан (DLM)',
    flightsSubtitle: 'Выберите город вылета, чтобы сразу проверить минимальные цены на ближайшие даты и чартеры на Aviasales:',
    flightsBtn: 'Найти билеты в DLM',
    flightsPlannerLink: 'Открыть полный гид по перелётам и чартерам →',
    hotelsTitle: 'Горящие отели и туры по побережью',
    hotelsSubtitle: 'Где искать выгодные заезды на ближайшие недели и как выбрать базу под ваш формат отдыха:',
    hotelsBtn: 'Подобрать жильё',
    guideBtn: 'Гид по курорту',
    tipsTitle: 'Когда чаще всего появляются низкие цены',
    tips: [
      'Лучшие окна для чартеров и отелей — май, начало июня и бархатный сезон с конца сентября по конец октября.',
      'Вылеты во вторник и среду обычно ощутимо дешевле субботних и воскресных рейсов.',
      'В разгар июля–августа выгоднее брать отдельно недорогой перелёт до DLM и апартаменты/бутик-отель напрямую, а не пакет.',
    ],
    disclaimer:
      'Наличие мест, расписание чартеров и итоговые тарифы меняются в реальном времени на стороне авиакомпаний и систем бронирования.',
    departures: [
      { iata: 'MOW', city: 'Москва → Даламан', note: 'Прямые рейсы и чартеры в сезон' },
      { iata: 'LED', city: 'Санкт-Петербург → Даламан', note: 'Прямые чартеры май–октябрь' },
      { iata: 'KZN', city: 'Казань → Даламан', note: 'Региональные чартеры и стыковки' },
      { iata: 'SVX', city: 'Екатеринбург → Даламан', note: 'Сезонные рейсы на побережье' },
      { iata: 'AER', city: 'Сочи → Даламан', note: 'Быстрый перелёт и стыковки' },
      { iata: 'IST', city: 'Стамбул → Даламан', note: '1 час 15 мин, рейсы круглый год' },
    ],
    resorts: [
      {
        slug: '/dalaman',
        name: 'Даламан и Сарыгерме',
        bestWindow: '15–25 мин от аэропорта DLM',
        tip: 'Крупные пляжные курорты Сарыгерме (all-inclusive) и уютные апартаменты без долгого трансфера.',
      },
      {
        slug: '/marmaris',
        name: 'Мармарис и Ичмелер',
        bestWindow: 'Огромный выбор отелей 3★–5★',
        tip: 'Чаще всего здесь появляются горящие номера и пакеты за 3–7 дней до вылета в мае и октябре.',
      },
      {
        slug: '/fethiye',
        name: 'Фетхие и Олюдениз',
        bestWindow: 'Бутик-отели, виллы и лагуна',
        tip: 'Хорошие скидки в Хисароню и Чалыше на старте и в конце сезона при раннем или горящем заезде.',
      },
      {
        slug: '/kas',
        name: 'Каш и Калкан',
        bestWindow: 'Видовые виллы и апарт-отели',
        tip: 'Камерные отели быстро разбирают летом — самые выгодные цены в мае и октябре.',
      },
      {
        slug: '/dacha',
        name: 'Датча и Паламутбюкю',
        bestWindow: 'Тихие пансионы у двух морей',
        tip: 'Отлично ловится по выгодным ценам при самостоятельной покупке билета до DLM + авто.',
      },
      {
        slug: '/gocek',
        name: 'Гёджек',
        bestWindow: 'Марины и загородные отели',
        tip: 'Горящие окна на яхтенные недели и короткие заезды между регатами.',
      },
    ],
  },
  en: {
    metaTitle: 'Hot Deals: Cheap Flights & Last-Minute Stays in Dalaman (DLM) | Dalaman.info',
    metaDescription:
      'Quick finder for cheap flights, seasonal charters, and last-minute stays across Dalaman, Sarıgerme, Marmaris, Fethiye, Göcek, Datça, and Kaş.',
    home: 'Home',
    services: 'Services',
    crumb: 'Hot Deals',
    eyebrow: 'LAST-MINUTE & DEALS • DLM REGION',
    h1: 'Hot Deals: Cheap Flights & Stays Around Dalaman (DLM)',
    lead: 'Quick launchpad to compare the lowest live airfares into Dalaman Airport and seasonal stays from Datça to Kaş.',
    flightsTitle: 'Cheap Flights to Dalaman (DLM)',
    flightsSubtitle: 'Pick your departure city to check the lowest live fares and seasonal charters:',
    flightsBtn: 'Check Fares to DLM',
    flightsPlannerLink: 'Open full DLM flights & charters guide →',
    hotelsTitle: 'Last-Minute Stays & Resort Picks',
    hotelsSubtitle: 'Where the best off-peak and last-minute accommodation deals appear along the coast:',
    hotelsBtn: 'Browse Stays',
    guideBtn: 'Resort Guide',
    tipsTitle: 'When the Best Deals Usually Drop',
    tips: [
      'Best value months are May, early June, and late September through October with warm water and lower rates.',
      'Midweek flights (Tuesday–Wednesday) are typically noticeably cheaper than weekend departures.',
      'Booking flights into DLM separately from boutique hotels or villas often beats package prices in peak summer.',
    ],
    disclaimer:
      'Seat availability, charter schedules, and final prices change in real time on airline and booking platforms.',
    departures: [
      { iata: 'LON', city: 'London → Dalaman', note: 'High-frequency UK summer charters' },
      { iata: 'MAN', city: 'Manchester → Dalaman', note: 'Direct seasonal holiday routes' },
      { iata: 'BRS', city: 'Bristol → Dalaman', note: 'Seasonal coastal charters' },
      { iata: 'EDI', city: 'Edinburgh → Dalaman', note: 'Direct summer & shoulder flights' },
      { iata: 'BHX', city: 'Birmingham → Dalaman', note: 'Regular leisure connections' },
      { iata: 'IST', city: 'Istanbul → Dalaman', note: '75-min domestic hops year-round' },
    ],
    resorts: [
      {
        slug: '/dalaman',
        name: 'Dalaman & Sarıgerme',
        bestWindow: '15–25 min from DLM Airport',
        tip: 'Beachfront Sarıgerme resorts and quiet stays with minimal airport transfer time.',
      },
      {
        slug: '/marmaris',
        name: 'Marmaris & İçmeler',
        bestWindow: 'Largest hotel inventory',
        tip: 'Most frequent last-minute room drops in May, June, and October.',
      },
      {
        slug: '/fethiye',
        name: 'Fethiye & Ölüdeniz',
        bestWindow: 'Lagoons, Çalış & Hisarönü',
        tip: 'Strong shoulder-season offers on boutique hotels and family apartments.',
      },
      {
        slug: '/kas',
        name: 'Kaş & Kalkan',
        bestWindow: 'Sea-view villas & small hotels',
        tip: 'Book early for July–August, or catch great value in May and October.',
      },
      {
        slug: '/dacha',
        name: 'Datça Peninsula',
        bestWindow: 'Quiet coves & stone guesthouses',
        tip: 'Ideal for DIY flight + car rental trips away from mass tourism.',
      },
      {
        slug: '/gocek',
        name: 'Göcek',
        bestWindow: 'Marinas & boutique retreats',
        tip: 'Look for last-minute cabin or villa gaps between sailing weeks.',
      },
    ],
  },
  de: {
    metaTitle: 'Last-Minute & Deals: Günstige Flüge und Hotels nach Dalaman (DLM) | Dalaman.info',
    metaDescription:
      'Schnellsuche für günstige Flüge, Charter und Last-Minute-Unterkünfte in Dalaman, Sarıgerme, Marmaris, Fethiye, Göcek, Datça und Kaş.',
    home: 'Startseite',
    services: 'Services',
    crumb: 'Last-Minute & Deals',
    eyebrow: 'LAST-MINUTE & ANGEBOTE • REGION DLM',
    h1: 'Last-Minute & Deals: Günstige Flüge und Hotels nach Dalaman (DLM)',
    lead: 'Direkter Einstieg in die günstigsten aktuellen Flugpreise zum Flughafen Dalaman und attraktive Unterkünfte von Datça bis Kaş.',
    flightsTitle: 'Günstige Flüge nach Dalaman (DLM)',
    flightsSubtitle: 'Wählen Sie Ihren Abflughafen, um aktuelle Tiefpreise und Charterflüge zu prüfen:',
    flightsBtn: 'Flugpreise prüfen',
    flightsPlannerLink: 'Zum kompletten Flug- & Charterguide (DLM) →',
    hotelsTitle: 'Last-Minute Hotels & Regionen im Überblick',
    hotelsSubtitle: 'Wo entlang der Küste die besten Saison- und Last-Minute-Angebote zu finden sind:',
    hotelsBtn: 'Unterkünfte finden',
    guideBtn: 'Ortsguide',
    tipsTitle: 'Wann die Preise am niedrigsten sind',
    tips: [
      'Das beste Preis-Leistungs-Verhältnis bieten Mai, Anfang Juni sowie Ende September bis Oktober.',
      'Abflüge am Dienstag oder Mittwoch sind meist deutlich günstiger als am Wochenende.',
      'Ein separater Flug nach DLM kombiniert mit einem Boutique-Hotel schlägt im Sommer oft Pauschalangebote.',
    ],
    disclaimer:
      'Verfügbarkeiten, Charterpläne und Endpreise ändern sich in Echtzeit bei Airlines und Buchungsportalen.',
    departures: [
      { iata: 'BER', city: 'Berlin → Dalaman', note: 'Direktcharter & Umstiege via IST' },
      { iata: 'FRA', city: 'Frankfurt → Dalaman', note: 'Regelmäßige Saisonverbindungen' },
      { iata: 'MUC', city: 'München → Dalaman', note: 'Direktflüge von Mai bis Oktober' },
      { iata: 'DUS', city: 'Düsseldorf → Dalaman', note: 'Starke Ferienflug-Frequenz' },
      { iata: 'HAM', city: 'Hamburg → Dalaman', note: 'Saisonale Direktverbindungen' },
      { iata: 'VIE', city: 'Wien → Dalaman', note: 'Direkt & über Istanbul ganzjährig' },
    ],
    resorts: [
      {
        slug: '/dalaman',
        name: 'Dalaman & Sarıgerme',
        bestWindow: '15–25 Min. ab Flughafen DLM',
        tip: 'Strandresorts in Sarıgerme und ruhige Apartments ohne langen Transfer.',
      },
      {
        slug: '/marmaris',
        name: 'Marmaris & İçmeler',
        bestWindow: 'Größte Hotelauswahl',
        tip: 'Häufige Last-Minute-Angebote im Mai, Juni und Oktober.',
      },
      {
        slug: '/fethiye',
        name: 'Fethiye & Ölüdeniz',
        bestWindow: 'Lagune, Çalış & Hisarönü',
        tip: 'Attraktive Nebensaison-Preise für Boutique-Hotels und Apartments.',
      },
      {
        slug: '/kas',
        name: 'Kaş & Kalkan',
        bestWindow: 'Villen & kleine Hotels',
        tip: 'Im Mai und Oktober besonders faire Preise für Meerblick-Unterkünfte.',
      },
      {
        slug: '/dacha',
        name: 'Halbinsel Datça',
        bestWindow: 'Ruhige Buchten & Pensionen',
        tip: 'Ideal als Kombination aus günstigem Flug nach DLM und Mietwagen.',
      },
      {
        slug: '/gocek',
        name: 'Göcek',
        bestWindow: 'Marinas & Boutique-Hotels',
        tip: 'Gute Lückenangebote zwischen den wöchentlichen Segelchartern.',
      },
    ],
  },
  tr: {
    metaTitle: 'Fırsatlar: Dalaman (DLM) Ucuz Uçak Bileti ve Konaklama | Dalaman.info',
    metaDescription:
      'Dalaman, Sarıgerme, Marmaris, Fethiye, Göcek, Datça ve Kaş için uygun fiyatlı uçak biletleri ve son dakika konaklama rehberi.',
    home: 'Ana Sayfa',
    services: 'Hizmetler',
    crumb: 'Fırsatlar',
    eyebrow: 'FIRSATLAR VE İNDİRİMLER • DLM BÖLGESİ',
    h1: 'Fırsatlar: Dalaman (DLM) Ucuz Uçak Bileti ve Tatil Seçenekleri',
    lead: 'Datça’dan Kaş’a kıyı şeridindeki en uygun uçuş ve konaklama seçeneklerini anlık olarak karşılaştırın.',
    flightsTitle: 'Dalaman (DLM) Uygun Uçak Biletleri',
    flightsSubtitle: 'En düşük güncel bilet fiyatlarını görmek için kalkış noktasını seçin:',
    flightsBtn: 'Biletleri Gör',
    flightsPlannerLink: 'Tüm Dalaman uçuş ve ulaşım rehberine git →',
    hotelsTitle: 'Bölgelere Göre Tatil ve Otel Fırsatları',
    hotelsSubtitle: 'Sezon içi ve sezon dışı en avantajlı konaklama noktaları:',
    hotelsBtn: 'Otelleri İncele',
    guideBtn: 'Bölge Rehberi',
    tipsTitle: 'En Uygun Fiyatlar Ne Zaman Bulunur?',
    tips: [
      'Mayıs, Haziran başı ve Eylül sonu–Ekim dönemi hem deniz suyu hem fiyat açısından en verimli aylardır.',
      'Salı ve Çarşamba uçuşları hafta sonu seferlerine göre genellikle daha ekonomiktir.',
      'Uçak biletini ve butik oteli ayrı planlamak yoğun yaz aylarında paket turlara göre esneklik sağlar.',
    ],
    disclaimer:
      'Koltuk durumu, uçuş saatleri ve nihai fiyatlar havayolu ve rezervasyon platformlarında anlık olarak değişir.',
    departures: [
      { iata: 'IST', city: 'İstanbul → Dalaman', note: 'Yıl boyu günde birden fazla sefer' },
      { iata: 'ANK', city: 'Ankara → Dalaman', note: 'Direkt ve aktarmalı iç hat uçuşları' },
      { iata: 'ADB', city: 'İzmir → Dalaman', note: 'Hızlı bölgesel bağlantılar' },
      { iata: 'AYT', city: 'Antalya → Dalaman', note: 'Aktarmalı veya D400 kara yolu alternatifi' },
    ],
    resorts: [
      {
        slug: '/dalaman',
        name: 'Dalaman ve Sarıgerme',
        bestWindow: 'DLM Havalimanına 15–25 dk',
        tip: 'Uzun transfer olmadan Sarıgerme sahil otelleri ve sakin konaklama seçenekleri.',
      },
      {
        slug: '/marmaris',
        name: 'Marmaris ve İçmeler',
        bestWindow: 'En geniş otel kapasitesi',
        tip: 'Mayıs ve Ekim aylarında son dakika oda fırsatlarının en sık görüldüğü bölge.',
      },
      {
        slug: '/fethiye',
        name: 'Fethiye ve Ölüdeniz',
        bestWindow: 'Çalış, Hisarönü ve Lagün',
        tip: 'Sezon başında ve sonunda butik otellerde avantajlı fiyatlar.',
      },
      {
        slug: '/kas',
        name: 'Kaş ve Kalkan',
        bestWindow: 'Butik oteller ve villalar',
        tip: 'Mayıs ve Ekim aylarında sakinlik ve uygun fiyat dengesi.',
      },
      {
        slug: '/dacha',
        name: 'Datça Yarımadası',
        bestWindow: 'Sakin koylar ve taş pansiyonlar',
        tip: 'DLM uçuşu + araç kiralama kombinasyonuyla özgür keşif rotası.',
      },
      {
        slug: '/gocek',
        name: 'Göcek',
        bestWindow: 'Marinalar ve doğa otelleri',
        tip: 'Tekne turları arasındaki haftalarda avantajlı konaklama seçenekleri.',
      },
    ],
  },
};

function resolveLocale(raw: string): LocaleCode {
  return raw === 'ru' || raw === 'en' || raw === 'de' || raw === 'tr' ? raw : 'en';
}

export async function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = resolveLocale(params.locale);
  const copy = COPY[locale];
  return buildPageMetadata({
    locale,
    pathname: '/services/hot-deals',
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: '/images/airport-dlm/hero-dlm-terminal.jpg',
  });
}

export default function HotDealsPage({ params }: PageProps) {
  const locale = resolveLocale(params.locale);
  const copy = COPY[locale];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header locale={locale} />

      <main className="flex-grow">
        {/* Light Clean Hero Header */}
        <section className="bg-gradient-to-b from-cyan-50/90 via-white to-slate-50 border-b border-slate-200/80 py-10 md:py-14">
          <div className="portal-container">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-5"
            >
              <Link
                href={`/${locale}`}
                className="inline-flex items-center gap-1.5 hover:text-cyan-700 transition-colors"
              >
                <FaHome size={11} className="text-cyan-600" />
                <span>{copy.home}</span>
              </Link>
              <FaChevronRight size={9} className="text-slate-300" />
              <Link href={`/${locale}/services`} className="hover:text-cyan-700 transition-colors">
                {copy.services}
              </Link>
              <FaChevronRight size={9} className="text-slate-300" />
              <span className="text-slate-800 font-bold">{copy.crumb}</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-[11px] font-bold uppercase tracking-widest mb-3">
              <FaFire size={11} className="text-orange-500" />
              <span>{copy.eyebrow}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight max-w-4xl leading-tight mb-3">
              {copy.h1}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
              {copy.lead}
            </p>
          </div>
        </section>

        <div className="portal-container py-10 space-y-12">
          {/* 1. Cheap Flights to DLM */}
          <section>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
                  <FaPlane className="text-cyan-600" size={20} />
                  <span>{copy.flightsTitle}</span>
                </h2>
                <p className="text-sm text-slate-500 mt-1">{copy.flightsSubtitle}</p>
              </div>
              <Link
                href={`/${locale}/services/flights`}
                className="text-xs font-bold text-cyan-600 hover:text-cyan-700 uppercase tracking-wider flex-shrink-0"
              >
                {copy.flightsPlannerLink}
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {copy.departures.map((dep) => (
                <a
                  key={dep.iata}
                  href={getAviasalesSearchUrl({
                    originIata: dep.iata,
                    destinationIata: 'DLM',
                    locale,
                    subId: `hot_deals_${locale}`,
                  })}
                  target="_blank"
                  rel={AFFILIATE_LINK_REL}
                  className="group bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-cyan-400 transition-all flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-cyan-50 text-cyan-700 text-[11px] font-bold">
                        {dep.iata} → DLM
                      </span>
                      <FaExternalLinkAlt size={11} className="text-slate-300 group-hover:text-cyan-600 transition-colors" />
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900 group-hover:text-cyan-700 transition-colors">
                      {dep.city}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">{dep.note}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-600 group-hover:text-cyan-700">
                    <span>{copy.flightsBtn}</span>
                    <FaChevronRight size={9} />
                  </span>
                </a>
              ))}
            </div>
          </section>

          {/* 2. Resort Stays & Hot Windows */}
          <section>
            <div className="mb-5">
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
                <FaSuitcaseRolling className="text-orange-500" size={20} />
                <span>{copy.hotelsTitle}</span>
              </h2>
              <p className="text-sm text-slate-500 mt-1">{copy.hotelsSubtitle}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {copy.resorts.map((resort) => (
                <div
                  key={resort.slug}
                  className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex flex-col justify-between gap-4"
                >
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-semibold mb-2">
                      {resort.bestWindow}
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900 mb-1.5">{resort.name}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{resort.tip}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                    <Link
                      href={`/${locale}/services/hotels`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold transition-colors"
                    >
                      <FaHotel size={11} />
                      <span>{copy.hotelsBtn}</span>
                    </Link>
                    <Link
                      href={`/${locale}${resort.slug}`}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
                    >
                      <span>{copy.guideBtn}</span>
                      <FaChevronRight size={9} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Practical Tips + Honest Disclaimer */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm">
              <h2 className="text-lg font-extrabold text-slate-900 mb-3">{copy.tipsTitle}</h2>
              <ul className="space-y-2.5">
                {copy.tips.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-600 mt-2 flex-shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-cyan-50/70 rounded-2xl p-6 border border-cyan-200/70 flex items-start gap-3">
              <FaInfoCircle className="text-cyan-600 flex-shrink-0 mt-0.5" size={16} />
              <p className="text-xs text-slate-600 leading-relaxed">{copy.disclaimer}</p>
            </div>
          </section>
        </div>
      </main>

      <Footer locale={locale} />
    </div>
  );
}
