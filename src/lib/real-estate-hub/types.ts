export type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

export type LocalizedText = Record<LocaleCode, string>;

export type RealEstateMode = 'buy' | 'rent';

export type DistrictGoalFilter =
  | 'all'
  | 'year_round'
  | 'investment'
  | 'villa_premium'
  | 'wintering';

export interface RealEstateDistrictItem {
  id: string;
  name: LocalizedText;
  subAreas: LocalizedText;
  goals: Exclude<DistrictGoalFilter, 'all'>[];
  buyPriceRangeEur: LocalizedText;
  rentMonthlyEur: LocalizedText;
  aidatRangeEur: LocalizedText;
  winterCharacter: LocalizedText;
  mahalleNote: LocalizedText;
  pros: LocalizedText;
  cons: LocalizedText;
}

export interface PropertyLaw2026Item {
  id: string;
  badge: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  criticalDetail: LocalizedText;
  tone: 'emerald' | 'amber' | 'rose' | 'cyan';
}

export interface DueDiligenceCheckItem {
  id: string;
  title: LocalizedText;
  detail: LocalizedText;
}

export interface SearchChannelItem {
  id: string;
  badge: LocalizedText;
  name: string;
  url?: string;
  description: LocalizedText;
  tip: LocalizedText;
}

export interface RealEstateFaq {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}
