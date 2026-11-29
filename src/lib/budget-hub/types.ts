export type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

export type LocalizedText = Record<LocaleCode, string>;

export type LodgingTierId = 'budget' | 'comfort' | 'boutique';
export type FoodStyleId = 'market_diy' | 'lokanta_mix' | 'cafe_fish' | 'marina';
export type TransitStyleId = 'bus_dolmus' | 'car_split' | 'taxi_vip';
export type ActivityStyleId = 'free_halk' | 'balanced' | 'active_boats';
export type SeasonId = 'shoulder' | 'peak' | 'winter';

export interface CalcOption<T extends string> {
  id: T;
  dailyEurPerPerson: number;
  label: LocalizedText;
  detail: LocalizedText;
}

export interface SeasonOption {
  id: SeasonId;
  lodgingCarFactor: number;
  label: LocalizedText;
  badge: LocalizedText;
}

export interface MarketPhotoCard {
  id: string;
  image: string;
  imageAlt: LocalizedText;
  photoCredit?: string;
  photoSourceUrl?: string;
  badge: LocalizedText;
  title: LocalizedText;
  priceBenchmark: LocalizedText;
  points: Record<LocaleCode, string[]>;
  tip: LocalizedText;
}

export type MarketPriceGroup = 'eat_at_market' | 'market_basket' | 'discounter_bim';

export interface MarketPriceRow {
  id: string;
  group: MarketPriceGroup;
  item: LocalizedText;
  unit: LocalizedText;
  priceTry: string;
  priceEurApprox: string;
  note: LocalizedText;
}

export interface SampleMarketDayMeal {
  id: 'breakfast' | 'lunch' | 'dinner';
  mealTitle: LocalizedText;
  where: LocalizedText;
  menu: LocalizedText;
  costTwoPeopleEur: string;
  costTwoPeopleTry: string;
  comparisonNote: LocalizedText;
}

export interface WeeklyPazarQuickRow {
  day: LocalizedText;
  towns: LocalizedText;
  highlight: LocalizedText;
}

export type PriceCatalogCategory =
  | 'lodging'
  | 'food'
  | 'transport'
  | 'activities'
  | 'hidden';

export interface PriceCatalogItem {
  id: string;
  category: PriceCatalogCategory;
  name: LocalizedText;
  priceEurOrTry: LocalizedText;
  whereOrHow: LocalizedText;
}

export interface ResortBudgetCard {
  id: string;
  slug: string;
  tierBadge: string;
  name: LocalizedText;
  dailyRangeEur: string;
  housingNote: LocalizedText;
  foodNote: LocalizedText;
  bestFor: LocalizedText;
}

export interface SavingPlaybookItem {
  id: string;
  kind: 'save' | 'trap';
  badge: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  linkHref?: string;
  linkLabel?: LocalizedText;
}

export interface BudgetFaq {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}
