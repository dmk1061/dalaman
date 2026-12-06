export type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

export type LocalizedString = Record<LocaleCode, string>;

export type BasePortId =
  | 'dacha'
  | 'marmaris'
  | 'bozburun'
  | 'dalyan'
  | 'dalaman'
  | 'gocek'
  | 'fethiye'
  | 'kalkan'
  | 'kas'
  | 'ucagiz';

export type PartnerType =
  | 'gulet_operator'
  | 'boat_tour_operator'
  | 'transfer_company'
  | 'diving_center'
  | 'guide_agency'
  | 'car_rental';

export type ExcursionCategory =
  | 'gulet_charter'
  | 'boat_tour'
  | 'diving'
  | 'paragliding'
  | 'land_excursion'
  | 'fishing';

export type ExcursionFormat = 'private' | 'group' | 'cabin';

export type PartnerGalleryCategory = 'exterior' | 'deck' | 'cabins' | 'dining' | 'interior';

export interface PartnerGalleryItem {
  src: string;
  category: PartnerGalleryCategory;
  alt: LocalizedString;
  caption: LocalizedString;
}

export type PartnerFactIcon =
  | 'length'
  | 'cabins'
  | 'guests'
  | 'crew'
  | 'port'
  | 'refit'
  | 'clock'
  | 'shield'
  | 'area'
  | 'vessel'
  | 'meals';

export interface PartnerKeyFact {
  icon: PartnerFactIcon;
  label: LocalizedString;
  value: LocalizedString;
}

/**
 * Единый обязательный стандарт характеристик для всех партнёров портала.
 * Заполняется для каждого оператора одинаковым набором полей — запрещено придумывать произвольные поля.
 */
export interface PartnerSpecs {
  basePort: LocalizedString;
  cruisingArea: LocalizedString;
  vesselSummary: LocalizedString;
  capacity: LocalizedString;
  meals: LocalizedString;
  formats: LocalizedString;
}

/**
 * Единый обязательный стандарт характеристик для всех экскурсий и туров портала.
 */
export interface ExcursionSpecs {
  departurePort: LocalizedString;
  routeSummary: LocalizedString;
  duration: LocalizedString;
  capacity: LocalizedString;
  meals: LocalizedString;
  format: LocalizedString;
}

export interface PartnerSeasonRate {
  id: string;
  season: LocalizedString;
  months: LocalizedString;
  nightlyEur: number;
  weeklyEur: number;
  peak?: boolean;
  note?: LocalizedString;
}

export interface PartnerRouteItem {
  id: string;
  title: LocalizedString;
  duration: LocalizedString;
  stops: LocalizedString;
  description: LocalizedString;
}

export interface PartnerContactConfig {
  /**
   * 'lead_form_only' — все заявки идут через форму портала на /api/lead (защита нетто-контактов).
   * 'direct_whatsapp_and_form' — дополнительно показываются кнопки прямого WhatsApp/телефона.
   */
  mode: 'lead_form_only' | 'direct_whatsapp_and_form';
  whatsappNumber?: string;
  phoneDisplay?: string;
  whatsappPrefill?: LocalizedString;
  websiteUrl?: string;
  websiteLabel?: string;
  /** Внешняя ссылка рендерится только при подтверждённом взаимном обмене 1:1. */
  reciprocalVerified?: boolean;
}

/**
 * Сущность 1: Партнёр / Оператор маркетплейса (/[locale]/partners/[slug]).
 * Один партнёр может иметь 1..N экскурсий/туров/чартеров (ExcursionOffer).
 */
export interface PartnerProfile {
  slug: string;
  name: string;
  partnerType: PartnerType;
  partnerTypeLabel: LocalizedString;
  verified: boolean;
  foundingPartner: boolean;
  leadCategory: 'yacht' | 'transfer' | 'fishing' | 'real_estate' | 'general';
  resortSlug: string;
  basePortIds: BasePortId[];
  excursionCategories: ExcursionCategory[];
  homePort: LocalizedString;
  serviceAreas: string[];
  eyebrow: LocalizedString;
  tagline: LocalizedString;
  summary: LocalizedString;
  heroImage: string;
  heroAlt: LocalizedString;
  kpiBadges: Record<LocaleCode, string[]>;
  specs: PartnerSpecs;
  gallery: PartnerGalleryItem[];
  highlights: Record<LocaleCode, string[]>;
  contact: PartnerContactConfig;
  relatedLinks: Array<{
    href: string;
    label: LocalizedString;
  }>;
  metaTitle: LocalizedString;
  metaDescription: LocalizedString;
}

/**
 * Сущность 2: Конкретная экскурсия, морской тур или чартер (/[locale]/excursions/[slug]).
 * Связана с оператором через внешний ключ partnerSlug -> PartnerProfile.slug.
 */
export interface ExcursionOffer {
  slug: string;
  partnerSlug: string;
  category: ExcursionCategory;
  categoryLabel: LocalizedString;
  format: ExcursionFormat;
  formatLabel: LocalizedString;
  resortSlug: string;
  relatedArticleSlugs?: string[];
  departurePortIds: BasePortId[];
  departurePort: LocalizedString;
  badge: LocalizedString;
  title: LocalizedString;
  subtitle: LocalizedString;
  summary: LocalizedString;
  coverImage: string;
  coverAlt: LocalizedString;
  gallery: PartnerGalleryItem[];
  durationLabel: LocalizedString;
  capacityLabel: LocalizedString;
  scheduleNote: LocalizedString;
  specs: ExcursionSpecs;
  pricing: {
    currency: 'EUR';
    unitLabel: LocalizedString;
    startingPriceEur?: number;
    priceOnRequestLabel?: LocalizedString;
    yearLabel: string;
    referenceDisclaimer: LocalizedString;
    maxGuestsForEstimator?: number;
    defaultGuests?: number;
    seasons?: PartnerSeasonRate[];
  };
  highlights: Record<LocaleCode, string[]>;
  included: Record<LocaleCode, string[]>;
  excluded: Record<LocaleCode, string[]>;
  routes: PartnerRouteItem[];
  faqs: Array<{
    id: string;
    question: LocalizedString;
    answer: LocalizedString;
  }>;
  metaTitle: LocalizedString;
  metaDescription: LocalizedString;
}
