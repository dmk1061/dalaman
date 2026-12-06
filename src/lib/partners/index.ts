import { AFILLI_GULET_OFFERS, AFILLI_GULET_PARTNER } from './afilli-gulet';
import { BATIN_BOAT_OFFERS, BATIN_BOAT_PARTNER } from './batin-boat';
import type {
  BasePortId,
  ExcursionCategory,
  ExcursionOffer,
  ExcursionSpecs,
  LocaleCode,
  LocalizedString,
  PartnerKeyFact,
  PartnerProfile,
  PartnerSpecs,
} from './types';

export * from './types';
export { AFILLI_GULET_OFFERS, AFILLI_GULET_PARTNER, BATIN_BOAT_OFFERS, BATIN_BOAT_PARTNER };

export const BASE_PORTS: Record<BasePortId, LocalizedString> = {
  dacha: { ru: 'Датча', en: 'Datça', de: 'Datça', tr: 'Datça' },
  marmaris: { ru: 'Мармарис', en: 'Marmaris', de: 'Marmaris', tr: 'Marmaris' },
  bozburun: { ru: 'Бозбурун', en: 'Bozburun', de: 'Bozburun', tr: 'Bozburun' },
  dalyan: { ru: 'Дальян', en: 'Dalyan', de: 'Dalyan', tr: 'Dalyan' },
  dalaman: { ru: 'Даламан', en: 'Dalaman', de: 'Dalaman', tr: 'Dalaman' },
  gocek: { ru: 'Гёджек', en: 'Göcek', de: 'Göcek', tr: 'Göcek' },
  fethiye: { ru: 'Фетхие', en: 'Fethiye', de: 'Fethiye', tr: 'Fethiye' },
  kalkan: { ru: 'Калкан', en: 'Kalkan', de: 'Kalkan', tr: 'Kalkan' },
  kas: { ru: 'Каш', en: 'Kaş', de: 'Kaş', tr: 'Kaş' },
  ucagiz: {
    ru: 'Учагыз / Кекова',
    en: 'Üçağız / Kekova',
    de: 'Üçağız / Kekova',
    tr: 'Üçağız / Kekova',
  },
};

export const EXCURSION_CATEGORIES: Record<ExcursionCategory, LocalizedString> = {
  gulet_charter: {
    ru: 'Гулеты и чартеры',
    en: 'Gulets & Charters',
    de: 'Gulets & Charter',
    tr: 'Gulet & Tekne Kiralama',
  },
  boat_tour: {
    ru: 'Лодочные туры',
    en: 'Boat Tours',
    de: 'Bootstouren',
    tr: 'Günlük Tekne Turları',
  },
  diving: {
    ru: 'Дайвинг',
    en: 'Diving',
    de: 'Tauchen',
    tr: 'Dalış',
  },
  paragliding: {
    ru: 'Параглайдинг',
    en: 'Paragliding',
    de: 'Paragliding',
    tr: 'Yamaç Paraşütü',
  },
  land_excursion: {
    ru: 'Сухопутные экскурсии',
    en: 'Land Excursions',
    de: 'Landausflüge',
    tr: 'Kara Turları',
  },
  fishing: {
    ru: 'Морская рыбалка',
    en: 'Sea Fishing',
    de: 'Hochseeangeln',
    tr: 'Deniz Balıkçılığı',
  },
};

export const PARTNER_PROFILES: PartnerProfile[] = [
  AFILLI_GULET_PARTNER,
  BATIN_BOAT_PARTNER,
];

export const EXCURSION_OFFERS: ExcursionOffer[] = [
  ...AFILLI_GULET_OFFERS,
  ...BATIN_BOAT_OFFERS,
];

export function resolvePartnerLocale(raw?: string): LocaleCode {
  if (raw === 'ru' || raw === 'en' || raw === 'de' || raw === 'tr') {
    return raw;
  }
  return 'en';
}

export function getPartnerBySlug(slug: string): PartnerProfile | undefined {
  return PARTNER_PROFILES.find((p) => p.slug === slug);
}

export function getAllPartnerSlugs(): string[] {
  return PARTNER_PROFILES.map((p) => p.slug);
}

export function getOfferBySlug(slug: string): ExcursionOffer | undefined {
  return EXCURSION_OFFERS.find((o) => o.slug === slug);
}

export function getAllOfferSlugs(): string[] {
  return EXCURSION_OFFERS.map((o) => o.slug);
}

export function getOffersByPartnerSlug(partnerSlug: string): ExcursionOffer[] {
  return EXCURSION_OFFERS.filter((o) => o.partnerSlug === partnerSlug);
}

/**
 * Единые стандартные подписи и порядок 6 карточек для всех партнёров портала.
 */
export function buildPartnerKeyFacts(specs: PartnerSpecs): PartnerKeyFact[] {
  return [
    {
      icon: 'port',
      label: { ru: 'Порт выхода', en: 'Departure Port', de: 'Abfahrtshafen', tr: 'Kalkış Limanı' },
      value: specs.basePort,
    },
    {
      icon: 'area',
      label: { ru: 'Акватория / маршруты', en: 'Cruising Area', de: 'Revier', tr: 'Rota Bölgesi' },
      value: specs.cruisingArea,
    },
    {
      icon: 'vessel',
      label: { ru: 'Судно / флот', en: 'Vessel / Fleet', de: 'Schiff / Flotte', tr: 'Tekne / Filo' },
      value: specs.vesselSummary,
    },
    {
      icon: 'guests',
      label: { ru: 'Вместимость', en: 'Capacity', de: 'Kapazität', tr: 'Kapasite' },
      value: specs.capacity,
    },
    {
      icon: 'meals',
      label: { ru: 'Питание', en: 'Meals', de: 'Verpflegung', tr: 'Yemek' },
      value: specs.meals,
    },
    {
      icon: 'clock',
      label: { ru: 'Форматы', en: 'Formats', de: 'Formate', tr: 'Formatlar' },
      value: specs.formats,
    },
  ];
}

/**
 * Единые стандартные подписи и порядок 6 карточек для всех экскурсий и туров.
 */
export function buildExcursionKeyFacts(specs: ExcursionSpecs): PartnerKeyFact[] {
  return [
    {
      icon: 'port',
      label: { ru: 'Порт выхода', en: 'Departure Port', de: 'Abfahrtshafen', tr: 'Kalkış Limanı' },
      value: specs.departurePort,
    },
    {
      icon: 'area',
      label: { ru: 'Маршрут', en: 'Route', de: 'Route', tr: 'Rota' },
      value: specs.routeSummary,
    },
    {
      icon: 'clock',
      label: { ru: 'Длительность', en: 'Duration', de: 'Dauer', tr: 'Süre' },
      value: specs.duration,
    },
    {
      icon: 'guests',
      label: { ru: 'Вместимость', en: 'Capacity', de: 'Kapazität', tr: 'Kapasite' },
      value: specs.capacity,
    },
    {
      icon: 'meals',
      label: { ru: 'Питание', en: 'Meals', de: 'Verpflegung', tr: 'Yemek' },
      value: specs.meals,
    },
    {
      icon: 'shield',
      label: { ru: 'Формат', en: 'Format', de: 'Format', tr: 'Format' },
      value: specs.format,
    },
  ];
}

/**
 * Динамический подбор экскурсий и судов, привязанных к указанной статье через relatedArticleSlugs.
 */
export function getRecommendedOffersForArticle(articleSlug: string): ExcursionOffer[] {
  return EXCURSION_OFFERS.filter((offer) =>
    offer.relatedArticleSlugs?.includes(articleSlug)
  );
}
