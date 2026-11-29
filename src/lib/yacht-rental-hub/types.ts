export type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

export type LocalizedText = Record<LocaleCode, string>;

export type CharterFormatId = 'daily' | 'gulet_week' | 'bareboat_week';

export type SeasonTierId = 'low' | 'mid' | 'peak';

export interface CharterFormatCard {
  id: CharterFormatId;
  image: string;
  badge: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  durationLabel: LocalizedText;
  guestsRange: LocalizedText;
  priceRangeEur: LocalizedText;
  crewModel: LocalizedText;
  included: LocalizedText;
  extraCosts: LocalizedText;
  bestFor: LocalizedText;
}

export interface HiddenCostItem {
  id: string;
  badge: LocalizedText;
  title: LocalizedText;
  costRange: LocalizedText;
  detail: LocalizedText;
}

export interface PortEmbarkationItem {
  id: string;
  name: LocalizedText;
  distanceFromDlm: LocalizedText;
  vibe: LocalizedText;
  bestFormat: LocalizedText;
}

export interface BookingPlatformItem {
  id: string;
  badge: LocalizedText;
  name: string;
  domain: string;
  urlByLocale: Record<LocaleCode, string>;
  bestFor: LocalizedText;
  pros: LocalizedText;
  tip: LocalizedText;
}

export interface YachtRentalFaq {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}
