import React from 'react';
import Link from 'next/link';
import {
  FaAnchor,
  FaArrowRight,
  FaCarSide,
  FaCompass,
  FaExternalLinkAlt,
  FaHotel,
  FaPlaneArrival,
  FaShieldAlt,
  FaShip,
  FaTaxi,
  FaWifi,
} from 'react-icons/fa';
import {
  AFFILIATE_LINK_REL,
  getAiraloTurkeyUrl,
  getFerryhopperUrl,
  getTravelInsuranceUrl,
} from '@/lib/affiliates';

export type MonetizationPreset =
  | 'resort'
  | 'beaches'
  | 'islands'
  | 'canyons'
  | 'ancient'
  | 'nature'
  | 'trekking'
  | 'weekends'
  | 'climate'
  | 'residency'
  | 'contacts'
  | 'lifestyle'
  | 'yachting_deep';

interface ContextualMonetizationBarProps {
  locale: string;
  preset: MonetizationPreset;
  resortSlug?: string;
  className?: string;
}

type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

type CardKind =
  | 'hotels'
  | 'transfers'
  | 'car'
  | 'yacht'
  | 'excursions'
  | 'flights'
  | 'real_estate'
  | 'insurance'
  | 'esim'
  | 'ferries';

interface PresetActionCard {
  kind: CardKind;
  external?: boolean;
  href: (locale: LocaleCode, subId: string, resortSlug?: string) => string;
  title: Record<LocaleCode, string>;
  desc: Record<LocaleCode, string>;
  cta: Record<LocaleCode, string>;
}

function resolveLocale(raw?: string): LocaleCode {
  if (raw === 'ru' || raw === 'en' || raw === 'de' || raw === 'tr') return raw;
  return 'en';
}

const RESORT_NAMES: Record<string, Record<LocaleCode, string>> = {
  dacha: { ru: 'Датче', en: 'Datça', de: 'Datça', tr: 'Datça’da' },
  marmaris: { ru: 'Мармарисе', en: 'Marmaris', de: 'Marmaris', tr: 'Marmaris’te' },
  koycegiz: { ru: 'Кёйджегизе', en: 'Köyceğiz', de: 'Köyceğiz', tr: 'Köyceğiz’de' },
  dalyan: { ru: 'Дальяне', en: 'Dalyan', de: 'Dalyan', tr: 'Dalyan’da' },
  dalaman: { ru: 'Даламане', en: 'Dalaman', de: 'Dalaman', tr: 'Dalaman’da' },
  gocek: { ru: 'Гёджеке', en: 'Göcek', de: 'Göcek', tr: 'Göcek’te' },
  fethiye: { ru: 'Фетхие', en: 'Fethiye', de: 'Fethiye', tr: 'Fethiye’de' },
  kas: { ru: 'Каше', en: 'Kaş', de: 'Kaş', tr: 'Kaş’ta' },
};

const CARDS_LIBRARY: Record<CardKind, PresetActionCard> = {
  hotels: {
    kind: 'hotels',
    href: (l) => `/${l}/services/hotels`,
    title: {
      ru: 'Отели и виллы',
      en: 'Hotels & Villas',
      de: 'Hotels & Villen',
      tr: 'Otel ve Villalar',
    },
    desc: {
      ru: 'Проверенные районы без привязки к 1 агрегатору (Booking, Otelz, Trip.com).',
      en: 'Compare stays across Booking, Otelz & Trip.com without markups.',
      de: 'Unterkünfte über Booking, Otelz & Trip.com transparent vergleichen.',
      tr: 'Booking, Otelz ve Trip.com üzerinde komisyonsuz konaklama karşılaştırın.',
    },
    cta: { ru: 'Подобрать жильё', en: 'Browse Stays', de: 'Unterkünfte', tr: 'Otelleri Gör' },
  },
  transfers: {
    kind: 'transfers',
    href: (l) => `/${l}/services/transfers`,
    title: {
      ru: 'Трансфер из аэропорта DLM',
      en: 'DLM Airport Transfers',
      de: 'DLM Flughafentransfer',
      tr: 'DLM Havalimanı Transfer',
    },
    desc: {
      ru: 'Фиксированные цены такси из Даламана + онлайн-заказ Kiwitaxi и GetTransfer.',
      en: 'Fixed Dalaman taxi tariffs & online Kiwitaxi / GetTransfer booking.',
      de: 'Feste Dalaman-Taxipreise sowie Online-Buchung per Kiwitaxi & GetTransfer.',
      tr: 'Sabit Dalaman taksi tarifeleri ve Kiwitaxi / GetTransfer rezervasyonu.',
    },
    cta: { ru: 'Узнать цену', en: 'Check Rates', de: 'Preise prüfen', tr: 'Fiyatları Gör' },
  },
  car: {
    kind: 'car',
    href: (l) => `/${l}/services/car-rental`,
    title: {
      ru: 'Аренда авто без депозита',
      en: 'Car Rental (No Deposit)',
      de: 'Mietwagen ohne Kaution',
      tr: 'Depozitosuz Araç Kiralama',
    },
    desc: {
      ru: 'Подача к терминалу DLM и на курорты через Localrent, DiscoverCars и Yolcu360.',
      en: 'Pickup at DLM Airport or your resort via Localrent, DiscoverCars & Yolcu360.',
      de: 'Abholung am Flughafen DLM oder im Hotel über Localrent & DiscoverCars.',
      tr: 'DLM terminalinden veya otelden Localrent ve Yolcu360 ile teslimat.',
    },
    cta: { ru: 'Выбрать авто', en: 'Compare Cars', de: 'Mietwagen', tr: 'Araç Seç' },
  },
  yacht: {
    kind: 'yacht',
    href: (l) => `/${l}/services/yacht-rental`,
    title: {
      ru: 'Аренда яхт и гулет',
      en: 'Yacht & Gulet Charter',
      de: 'Yacht- & Gulet-Charter',
      tr: 'Yat ve Gulet Kiralama',
    },
    desc: {
      ru: 'Калькулятор сметы с Transitlog, дневные лодки и недельные чартеры из Гёчека.',
      en: 'Full charter cost calculator incl. Transitlog, day boats & Göcek gulets.',
      de: 'Charter-Rechner inkl. Transitlog für Tagesboote & Wochen-Yachten.',
      tr: 'Transitlog dahil tekne bütçe hesaplayıcı ve Göcek/Fethiye guletleri.',
    },
    cta: { ru: 'Подобрать яхту', en: 'Charter Guide', de: 'Zur Yachtmiete', tr: 'Tekne Bul' },
  },
  excursions: {
    kind: 'excursions',
    href: (l) => `/${l}/services/excursions-tours`,
    title: {
      ru: 'Экскурсии и туры',
      en: 'Tours & Activities',
      de: 'Ausflüge & Touren',
      tr: 'Günübirlik Turlar',
    },
    desc: {
      ru: 'Проверенные маршруты побережья на GetYourGuide, Sputnik8, Tripster и Viator.',
      en: 'Guided coastal trips, canyons & boat days on GetYourGuide, Viator & Tripster.',
      de: 'Geführte Touren & Bootstage über GetYourGuide, Viator & lokale Guides.',
      tr: 'GetYourGuide, Viator ve yerel rehberlerle bölge turları.',
    },
    cta: { ru: 'Смотреть туры', en: 'Explore Tours', de: 'Touren ansehen', tr: 'Turları Gör' },
  },
  flights: {
    kind: 'flights',
    href: (l) => `/${l}/services/flights`,
    title: {
      ru: 'Авиабилеты в Даламан (DLM)',
      en: 'Flights to Dalaman (DLM)',
      de: 'Flüge nach Dalaman (DLM)',
      tr: 'Dalaman (DLM) Uçak Bileti',
    },
    desc: {
      ru: 'Прямые рейсы, чартеры, стыковки через Стамбул и компенсация задержек Compensair.',
      en: 'Direct flights, Istanbul connections & Compensair delay compensation.',
      de: 'Direktflüge, Istanbul-Verbindungen & Compensair bei Verspätung.',
      tr: 'Direkt uçuşlar, İstanbul aktarmaları ve gecikme tazminatı rehberi.',
    },
    cta: { ru: 'Найти билеты', en: 'Search Flights', de: 'Flüge suchen', tr: 'Bilet Ara' },
  },
  real_estate: {
    kind: 'real_estate',
    href: (l) => `/${l}/services/real-estate`,
    title: {
      ru: 'Недвижимость и проверка TAPU',
      en: 'Real Estate & TAPU Guide',
      de: 'Immobilien & TAPU-Check',
      tr: 'Emlak ve TAPU Rehberi',
    },
    desc: {
      ru: 'Покупка, долгосрочная аренда и правила лимита \$200k под ВНЖ в провинции Мугла.',
      en: 'Buying, long-term rentals & \$200k residency valuation rules in Muğla.',
      de: 'Kauf, Langzeitmiete & 200.000-\$-Ikamet-Regeln in Muğla.',
      tr: 'Muğla’da konut alımı, kiralama ve 200 bin \$ ikamet kuralları.',
    },
    cta: { ru: 'Открыть раздел', en: 'Open Hub', de: 'Mehr erfahren', tr: 'İncele' },
  },
  insurance: {
    kind: 'insurance',
    external: true,
    href: (l, subId) => getTravelInsuranceUrl({ locale: l, subId }),
    title: {
      ru: 'Страховка для поездки в Турцию',
      en: 'Travel & Active Sport Insurance',
      de: 'Auslandskranken- & Aktivschutz',
      tr: 'Seyahat ve Sağlık Sigortası',
    },
    desc: {
      ru: 'Полис с покрытием треккинга, моря и клиник Муглы (Cherehapa).',
      en: 'Medical & outdoor activity coverage across Turkey (EKTA).',
      de: 'Reisekranken- & Aktivschutz für Wanderungen und Meer (EKTA).',
      tr: 'Doğa yürüyüşü ve deniz aktiviteleri için seyahat sigortası (EKTA).',
    },
    cta: { ru: 'Оформить полис', en: 'Get Coverage', de: 'Tarife prüfen', tr: 'Teklif Al' },
  },
  esim: {
    kind: 'esim',
    external: true,
    href: (_l, subId) => getAiraloTurkeyUrl({ subId }),
    title: {
      ru: 'Туристическая eSIM для Турции',
      en: 'Turkey eSIM (No Roaming)',
      de: 'Türkei-eSIM ohne Roaming',
      tr: 'Türkiye eSIM İnternet',
    },
    desc: {
      ru: 'Интернет сразу по прилёте в DLM без покупки дорогой карты в аэропорту (Airalo).',
      en: 'Instant mobile data upon landing at DLM via Airalo without airport markups.',
      de: 'Sofortiges Datenvolumen ab Landung in DLM über Airalo.',
      tr: 'Havalimanı ücretleri olmadan anında mobil internet (Airalo).',
    },
    cta: { ru: 'Выбрать eSIM', en: 'Get eSIM', de: 'eSIM wählen', tr: 'eSIM İncele' },
  },
  ferries: {
    kind: 'ferries',
    external: true,
    href: (l, subId, resortSlug) => {
      const route =
        resortSlug === 'marmaris'
          ? 'marmaris-rhodes'
          : resortSlug === 'fethiye'
            ? 'fethiye-rhodes'
            : resortSlug === 'kas'
              ? 'kas-kastellorizo'
              : 'turkey-greece';
      return getFerryhopperUrl({ route, locale: l, subId });
    },
    title: {
      ru: 'Паромы в Грецию (Родос / Меис)',
      en: 'Ferries to Greece (Rhodes / Meis)',
      de: 'Fähren nach Griechenland (Rhodos)',
      tr: 'Yunan Adaları Feribotları (Rodos)',
    },
    desc: {
      ru: 'Расписание и онлайн-билеты Мармарис/Фетхие–Родос и Каш–Кастелоризо (Ferryhopper).',
      en: 'Schedules & tickets for Marmaris/Fethiye–Rhodes and Kaş–Kastellorizo.',
      de: 'Fahrpläne & Tickets ab Marmaris, Fethiye und Kaş nach Rhodos/Kastellorizo.',
      tr: 'Marmaris/Fethiye–Rodos ve Kaş–Meis feribot biletleri (Ferryhopper).',
    },
    cta: { ru: 'Смотреть рейсы', en: 'Check Ferries', de: 'Fähren prüfen', tr: 'Seferleri Gör' },
  },
};

const PRESET_HEADERS: Record<
  MonetizationPreset,
  {
    eyebrow: Record<LocaleCode, string>;
    title: Record<LocaleCode, string>;
    subtitle: Record<LocaleCode, string>;
    cards: CardKind[];
  }
> = {
  resort: {
    eyebrow: {
      ru: 'ПЛАНИРОВАНИЕ ПОЕЗДКИ',
      en: 'PLAN YOUR STAY',
      de: 'URLAUB PLANEN',
      tr: 'SEYAHAT PLANLAYICI',
    },
    title: {
      ru: 'Забронируйте логистику и жильё на курорте без лишних переплат',
      en: 'Book verified stays, transfers & mobility for this coast',
      de: 'Unterkunft, Transfer & Mobilität für Ihren Küstenurlaub',
      tr: 'Bölge konaklama, transfer ve araç seçeneklerini karşılaştırın',
    },
    subtitle: {
      ru: 'Удобные сервисы под ваш маршрут от аэропорта Даламан (DLM) с честным сравнением цен.',
      en: 'Essential travel tools connected to Dalaman Airport (DLM) with transparent pricing.',
      de: 'Praktische Buchungstools ab Flughafen Dalaman (DLM) ohne versteckte Aufschläge.',
      tr: 'Dalaman Havalimanı (DLM) çıkışlı şeffaf fiyatlı seyahat araçları.',
    },
    cards: ['hotels', 'transfers', 'car', 'excursions'],
  },
  beaches: {
    eyebrow: {
      ru: 'ПЛЯЖНАЯ ЛОГИСТИКА',
      en: 'BEACH LOGISTICS',
      de: 'STRAND-LOGISTIK',
      tr: 'PLAJ LOJİSTİĞİ',
    },
    title: {
      ru: 'Как удобно добираться до диких и песчаных бухт побережья',
      en: 'Reach remote coves & sandy beaches effortlessly',
      de: 'Bequem zu abgelegenen Buchten & Sandstränden',
      tr: 'Bakir koylara ve kumlu plajlara kolay ulaşım',
    },
    subtitle: {
      ru: 'До многих лучших пляжей региона долмуши ходят редко — сравните авто, трансфер и жильё у моря.',
      en: 'Public buses skip many hidden coves — compare rental cars, transfers & beachfront stays.',
      de: 'Viele Traumbuchten liegen abseits der Buslinien – vergleichen Sie Mietwagen & Transfers.',
      tr: 'Birçok gizli koya toplu taşıma gitmez; araç, transfer ve sahil otellerini inceleyin.',
    },
    cards: ['car', 'transfers', 'hotels', 'insurance'],
  },
  islands: {
    eyebrow: {
      ru: 'МОРСКИЕ ПРОГУЛКИ И ПАРОМЫ',
      en: 'SEA CHARTERS & FERRIES',
      de: 'BOOTSTOUREN & FÄHREN',
      tr: 'TEKNE TURLARI VE FERİBOT',
    },
    title: {
      ru: 'Выходите в море на яхте, экскурсии или пароме на греческие острова',
      en: 'Explore islands & bays by yacht, day tour, or Greek ferry',
      de: 'Inseln & Buchten per Yacht, Ausflugsboot oder Fähre entdecken',
      tr: 'Adaları yat kiralama, tekne turu veya Yunan adaları feribotuyla keşfedin',
    },
    subtitle: {
      ru: 'Сравните дневные прогулки, аренду лодки со шкипером и переходы на Родос / Меис.',
      en: 'Compare private day boats, skippered charters, coastal cruises & Rhodes/Meis ferries.',
      de: 'Tagesboote, Skipper-Charter, Ausflüge und Fährverbindungen nach Rhodos/Meis.',
      tr: 'Özel tekne kiralama, günlük turlar ve Rodos/Meis feribot biletleri.',
    },
    cards: ['yacht', 'excursions', 'ferries', 'transfers'],
  },
  canyons: {
    eyebrow: {
      ru: 'ПОЕЗДКИ В КАНЬОНЫ И К РЕКАМ',
      en: 'CANYON & RIVER TRIPS',
      de: 'SCHLUCHTEN & NATURTOUREN',
      tr: 'KANYON VE DOĞA GEZİLERİ',
    },
    title: {
      ru: 'Спланируйте выезд в Саклыкент, Юварлакчай и горные ущелья',
      en: 'Plan your canyon & river day trip from the coast',
      de: 'Tagesausflug zu Schluchten und Bergflüssen organisieren',
      tr: 'Saklıkent, Yuvarlakçay ve kanyon gezinizi planlayın',
    },
    subtitle: {
      ru: 'Сравните аренду авто на день, групповые джип-сафари/туры и страховку для каньонинга.',
      en: 'Compare rental cars, guided canyon tours, DLM transfers & active-sport insurance.',
      de: 'Mietwagen, geführte Schluchtentouren, Transfers und Aktiv-Reiseversicherung.',
      tr: 'Günlük araç kiralama, rehberli kanyon turları ve aktif spor sigortası.',
    },
    cards: ['car', 'excursions', 'transfers', 'insurance'],
  },
  ancient: {
    eyebrow: {
      ru: 'МАРШРУТЫ ПО АНТИЧНЫМ ГОРОДАМ',
      en: 'ANCIENT HERITAGE LOGISTICS',
      de: 'ANTIKE STÄTTEN ERREICHEN',
      tr: 'ANTİK KENT ULAŞIMI',
    },
    title: {
      ru: 'Объедините Патару, Ксантос, Тлос, Каунос и Книдос в удобный маршрут',
      en: 'Connect Patara, Xanthos, Tlos, Kaunos & Knidos in one trip',
      de: 'Patara, Xanthos, Tlos, Kaunos & Knidos bequem kombinieren',
      tr: 'Patara, Xanthos, Tlos, Kaunos ve Knidos rotanızı kolayca planlayın',
    },
    subtitle: {
      ru: 'Арендуйте авто для свободного маршрута или выберите экскурсию с лицензированным историком.',
      en: 'Rent a car for independent exploration or book a licensed historian guide.',
      de: 'Mit dem Mietwagen flexibel unterwegs oder mit lizenziertem Guide buchen.',
      tr: 'Kendi rotanız için araç kiralayın veya lisanslı rehberli turlara katılın.',
    },
    cards: ['car', 'excursions', 'hotels', 'esim'],
  },
  nature: {
    eyebrow: {
      ru: 'НАЦИОНАЛЬНЫЕ ПАРКИ И ЗАПОВЕДНИКИ',
      en: 'NATURE RESERVE TRIPS',
      de: 'NATIONALPARKS ENTDECKEN',
      tr: 'MİLLİ PARK VE DOĞA PLANI',
    },
    title: {
      ru: 'Удобная база и транспорт для выездов на природу Муглы',
      en: 'Transport, guided eco-tours & stays near protected parks',
      de: 'Mobilität, geführte Naturtouren & Unterkünfte im Grünen',
      tr: 'Milli parklara yakın konaklama, araç ve doğa turları',
    },
    subtitle: {
      ru: 'От заповедной косы Изтузу до сосновых лесов Мармариса и озера Кёйджегиз.',
      en: 'From İztuzu Turtle Beach to Marmaris pine forests and Lake Köyceğiz.',
      de: 'Vom Schildkrötenstrand İztuzu bis zum Köyceğiz-See und den Pinienwäldern.',
      tr: 'İztuzu koruma alanından Köyceğiz Gölü ve Marmaris ormanlarına kolay erişim.',
    },
    cards: ['car', 'excursions', 'hotels', 'insurance'],
  },
  trekking: {
    eyebrow: {
      ru: 'ПОДГОТОВКА К ТРЕККИНГУ',
      en: 'TREKKING & TRAIL SUPPORT',
      de: 'WANDERAUSRÜSTUNG & TRANSFER',
      tr: 'TREKKİNG HAZIRLIĞI',
    },
    title: {
      ru: 'Всё необходимое для безопасного прохождения Ликийской и Карийской троп',
      en: 'Essential support for hiking the Lycian & Carian Ways',
      de: 'Sicherheit, Transfers & mobiles Netz für den Lykischen Weg',
      tr: 'Likya ve Karya Yolu yürüyüşü için temel destekler',
    },
    subtitle: {
      ru: 'Оформите страховку с покрытием горного треккинга, закажите заброску к старту этапа и eSIM.',
      en: 'Get mountain-hiking insurance, trailhead transfers, rental cars & reliable eSIM.',
      de: 'Bergwander-Schutz, Trailhead-Transfers, Mietwagen und eSIM für die Etappen.',
      tr: 'Doğa yürüyüşü sigortası, başlangıç noktasına transfer ve kesintisiz eSIM.',
    },
    cards: ['insurance', 'transfers', 'car', 'esim'],
  },
  weekends: {
    eyebrow: {
      ru: 'СОБРАТЬ ПОЕЗДКУ ПОД КЛЮЧ',
      en: 'BOOK THIS ITINERARY',
      de: 'ROUTE DIREKT BUCHEN',
      tr: 'ROTAYI HEMEN PLANLA',
    },
    title: {
      ru: 'Перейдите от идеи маршрута к реальному бронированию за 2 минуты',
      en: 'Turn this coastal route into a ready-to-go trip',
      de: 'Machen Sie aus dieser Route Ihren fertigen Reiseplan',
      tr: 'Bu sahil rotasını dakikalar içinde gerçek plana dönüştürün',
    },
    subtitle: {
      ru: 'Авиабилеты в Даламан, отели по точкам маршрута, авто без залога и трансферы.',
      en: 'Flights into DLM, route-matched stays, no-deposit cars & airport shuttles.',
      de: 'Flüge nach DLM, passende Hotels, Mietwagen ohne Kaution & Transfers.',
      tr: 'DLM uçuşları, rota üzeri oteller, depozitosuz araçlar ve transferler.',
    },
    cards: ['flights', 'hotels', 'car', 'transfers'],
  },
  climate: {
    eyebrow: {
      ru: 'БРОНИРОВАНИЕ ПО СЕЗОНУ',
      en: 'SEASONAL TRIP PLANNER',
      de: 'SAISON-REISEPLANER',
      tr: 'SEZONA GÖRE REZERVASYON',
    },
    title: {
      ru: 'Выбрали месяц поездки? Проверьте цены на перелёт и отели',
      en: 'Picked your travel month? Check live flight & hotel rates',
      de: 'Reisezeit gewählt? Jetzt Flug- und Hotelpreise prüfen',
      tr: 'Seyahat ayınızı seçtiniz mi? Uçuş ve otel fiyatlarına göz atın',
    },
    subtitle: {
      ru: 'Сравните тарифы в высокий сезон и выгодный бархатный сезон мая, сентября и октября.',
      en: 'Compare peak summer fares against May, September & October shoulder-season deals.',
      de: 'Vergleichen Sie Hochsaison-Preise mit der günstigen Nebensaison im Mai/Oktober.',
      tr: 'Yaz zirvesi ile Mayıs, Eylül ve Ekim fiyat avantajlarını karşılaştırın.',
    },
    cards: ['flights', 'hotels', 'car', 'insurance'],
  },
  residency: {
    eyebrow: {
      ru: 'ПЕРЕЕЗД И ВНЖ В МУГЛЕ',
      en: 'RELOCATION & RESIDENCY TOOLS',
      de: 'UMZUG & IKAMET IN MUĞLA',
      tr: 'TAŞINMA VE İKAMET ARAÇLARI',
    },
    title: {
      ru: 'Практические сервисы для долгого пребывания и оформления ВНЖ',
      en: 'Practical services for long-stay residents & property buyers',
      de: 'Praktische Services für Langzeitaufenthalt & Immobilienkauf',
      tr: 'Uzun dönem konaklama ve ikamet süreci için faydalı hizmetler',
    },
    subtitle: {
      ru: 'Недвижимость, туристическая/медицинская страховка, перелёты и транспорт на первые недели.',
      en: 'Property due diligence, medical insurance, DLM flights & car rentals for your arrival.',
      de: 'Immobilien-Guide, Krankenversicherung, Flüge und Mietwagen für den Start.',
      tr: 'Emlak incelemesi, sağlık sigortası, DLM uçuşları ve ilk gün ulaşımı.',
    },
    cards: ['real_estate', 'insurance', 'flights', 'car'],
  },
  contacts: {
    eyebrow: {
      ru: 'ГОТОВНОСТЬ К ПОЕЗДКЕ 24/7',
      en: 'STAY PROTECTED & CONNECTED',
      de: 'SICHER & VERNETZT REISEN',
      tr: 'GÜVENLİ VE BAĞLANTIDA KALIN',
    },
    title: {
      ru: 'Полис, связь и надёжный транспорт всегда под рукой',
      en: 'Keep medical insurance, eSIM & verified transport at hand',
      de: 'Reiseschutz, eSIM & geprüfter Transfer jederzeit griffbereit',
      tr: 'Seyahat sigortası, eSIM ve güvenilir ulaşım elinizin altında',
    },
    subtitle: {
      ru: 'Подготовьте страховку и eSIM заранее, чтобы не переплачивать в роуминге и клиниках.',
      en: 'Set up travel coverage and mobile data before departure to avoid surprise fees.',
      de: 'Schließen Sie Schutz und eSIM vorab ab und vermeiden Sie hohe Roaming-Kosten.',
      tr: 'Yüksek dolaşım ve klinik ücretlerinden kaçınmak için önceden hazırlık yapın.',
    },
    cards: ['insurance', 'esim', 'transfers', 'ferries'],
  },
  lifestyle: {
    eyebrow: {
      ru: 'ПРОДОЛЖИТЕ МАРШРУТ С КОМФОРТОМ',
      en: 'COMPLETE YOUR COASTAL EXPERIENCE',
      de: 'KÜSTENERLEBNIS ABUNDEN',
      tr: 'TATİL DENEYİMİNİZİ TAMAMLAYIN',
    },
    title: {
      ru: 'Жильё рядом с лучшими кварталами, вечерний трансфер и гастротуры',
      en: 'Stay near lively quarters, book local tours & evening transfers',
      de: 'Zentrale Unterkünfte, Abendtransfers & Genusstouren buchen',
      tr: 'Merkezi oteller, akşam transferleri ve yerel turlar',
    },
    subtitle: {
      ru: 'Удобные сервисы для знакомства с рынками, ресторанами и ночной жизнью от Мармариса до Каша.',
      en: 'Explore bazaars, waterfront dining & evening venues across Marmaris, Fethiye & Kaş.',
      de: 'Für entspannte Abende auf Basaren, an Promenaden und in Altstädten.',
      tr: 'Pazarlar, restoranlar ve akşam mekanları için pratik seyahat araçları.',
    },
    cards: ['hotels', 'transfers', 'excursions', 'car'],
  },
  yachting_deep: {
    eyebrow: {
      ru: 'ВЫХОД В МОРЕ И БРОНИРОВАНИЕ',
      en: 'CHARTER & SEA PASSAGES',
      de: 'CHARTER & FÄHRVERBINDUNGEN',
      tr: 'YAT KİRALAMA VE DENİZ GEÇİŞLERİ',
    },
    title: {
      ru: 'Переходите от теории шкипера к подбору яхты и переходам в Грецию',
      en: 'Book your charter boat, marina transfer or Rhodes/Meis ferry',
      de: 'Yachtcharter, Marina-Transfer oder Griechenland-Fähre planen',
      tr: 'Tekne kiralama, marina transferi veya Yunan adaları geçişinizi planlayın',
    },
    subtitle: {
      ru: 'Калькулятор чартера 2026, паромы Ferryhopper, трансфер до марин и морская страховка.',
      en: '2026 charter calculator, Ferryhopper routes, marina transfers & travel insurance.',
      de: 'Charter-Budgetrechner 2026, Ferryhopper-Fähren, Transfers & Schutz.',
      tr: '2026 tekne bütçe hesaplayıcı, Ferryhopper biletleri ve marina transferi.',
    },
    cards: ['yacht', 'ferries', 'transfers', 'insurance'],
  },
};

const DISCLOSURE_NOTE: Record<LocaleCode, { text: string; link: string }> = {
  ru: {
    text: 'Цены указаны для ориентира; бронирование через партнёрские сервисы проходит без наценки для вас.',
    link: 'Подробнее о партнёрствах',
  },
  en: {
    text: 'Bookings via partner platforms carry zero extra markup for travelers.',
    link: 'Affiliate Disclosure',
  },
  de: {
    text: 'Buchungen über Partnerlinks erfolgen ohne Aufpreis für Reisende.',
    link: 'Affiliate-Hinweis',
  },
  tr: {
    text: 'İş ortağı bağlantıları üzerinden yapılan rezervasyonlarda size ek ücret yansıtılmaz.',
    link: 'Şeffaflık Bildirimi',
  },
};

function renderCardIcon(kind: CardKind) {
  switch (kind) {
    case 'hotels':
      return <FaHotel size={15} className="text-cyan-600" />;
    case 'transfers':
      return <FaTaxi size={15} className="text-amber-600" />;
    case 'car':
      return <FaCarSide size={15} className="text-emerald-600" />;
    case 'yacht':
      return <FaAnchor size={15} className="text-sky-600" />;
    case 'excursions':
      return <FaCompass size={15} className="text-indigo-600" />;
    case 'flights':
      return <FaPlaneArrival size={15} className="text-cyan-700" />;
    case 'real_estate':
      return <FaHotel size={15} className="text-emerald-700" />;
    case 'insurance':
      return <FaShieldAlt size={15} className="text-rose-600" />;
    case 'esim':
      return <FaWifi size={15} className="text-sky-600" />;
    case 'ferries':
      return <FaShip size={15} className="text-blue-600" />;
  }
}

export default function ContextualMonetizationBar({
  locale,
  preset,
  resortSlug,
  className = '',
}: ContextualMonetizationBarProps) {
  const activeLocale = resolveLocale(locale);
  const config = PRESET_HEADERS[preset];
  const disclosure = DISCLOSURE_NOTE[activeLocale];

  let cardKinds = config.cards;
  if (
    preset === 'resort' &&
    (resortSlug === 'gocek' || resortSlug === 'marmaris' || resortSlug === 'dacha')
  ) {
    cardKinds = ['hotels', 'transfers', 'car', 'yacht'];
  }

  const resortLabel =
    preset === 'resort' && resortSlug && RESORT_NAMES[resortSlug]
      ? RESORT_NAMES[resortSlug][activeLocale]
      : null;

  const heading = resortLabel
    ? activeLocale === 'ru'
      ? `Сервисы для отдыха в ${resortLabel}: отели, трансфер DLM и аренда`
      : activeLocale === 'de'
        ? `Services für Ihren Aufenthalt in ${resortLabel}`
        : activeLocale === 'tr'
          ? `${resortLabel} tatiliniz için konaklama, transfer ve araç`
          : `Plan your stay in ${resortLabel}: hotels, DLM transfers & more`
    : config.title[activeLocale];

  return (
    <section
      className={`rounded-3xl bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/80 border border-sky-200/80 shadow-sm p-6 md:p-8 space-y-5 ${className}`}
    >
      <div className="space-y-1.5 max-w-3xl">
        <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest text-cyan-700">
          {config.eyebrow[activeLocale]}
        </span>
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-snug">
          {heading}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {config.subtitle[activeLocale]}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
        {cardKinds.map((kind) => {
          const card = CARDS_LIBRARY[kind];
          const subId = `bar_${preset}_${activeLocale}${resortSlug ? `_${resortSlug}` : ''}`;
          const targetHref = card.href(activeLocale, subId, resortSlug);

          if (card.external) {
            return (
              <a
                key={kind}
                href={targetHref}
                target="_blank"
                rel={AFFILIATE_LINK_REL}
                className="group rounded-2xl bg-white hover:bg-cyan-50/40 border border-slate-200 hover:border-cyan-300 p-4 flex flex-col justify-between gap-3 transition-all shadow-xs"
              >
                <div className="space-y-1.5">
                  <div className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center">
                    {renderCardIcon(kind)}
                  </div>
                  <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-cyan-700 transition-colors leading-snug">
                    {card.title[activeLocale]}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {card.desc[activeLocale]}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-cyan-700">
                  <span>{card.cta[activeLocale]}</span>
                  <FaExternalLinkAlt size={10} />
                </span>
              </a>
            );
          }

          return (
            <Link
              key={kind}
              href={targetHref}
              className="group rounded-2xl bg-white hover:bg-cyan-50/40 border border-slate-200 hover:border-cyan-300 p-4 flex flex-col justify-between gap-3 transition-all shadow-xs"
            >
              <div className="space-y-1.5">
                <div className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center">
                  {renderCardIcon(kind)}
                </div>
                <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-cyan-700 transition-colors leading-snug">
                  {card.title[activeLocale]}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {card.desc[activeLocale]}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-cyan-700">
                <span>{card.cta[activeLocale]}</span>
                <FaArrowRight size={10} className="group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          );
        })}
      </div>

      <p className="text-[11px] text-slate-500">
        {disclosure.text}{' '}
        <Link
          href={`/${activeLocale}/privacy`}
          className="font-semibold text-cyan-700 hover:underline underline-offset-2"
        >
          {disclosure.link}
        </Link>
      </p>
    </section>
  );
}
