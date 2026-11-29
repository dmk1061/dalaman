export type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

export type LocalizedText = Record<LocaleCode, string>;

export type CarTier = 'economy' | 'comfort' | 'suv' | 'cabrio' | 'minivan';

export type DepositType = 'none' | 'cash_100' | 'card_300';

export type PickupLocationId =
  | 'dlm'
  | 'fethiye'
  | 'gocek'
  | 'marmaris'
  | 'kas'
  | 'dalyan'
  | 'sarigerme'
  | 'akyaka';

export interface CarPlatformItem {
  id: 'localrent' | 'discovercars' | 'yolcu360';
  name: string;
  domain: string;
  badge: LocalizedText;
  description: LocalizedText;
  bestFor: LocalizedText;
  depositPolicy: LocalizedText;
  cardPolicy: LocalizedText;
}

export interface PickupLocationItem {
  id: PickupLocationId;
  localrentLocation: string;
  name: LocalizedText;
  surchargeEur: number;
  note: LocalizedText;
}

export interface CarOfferItem {
  id: string;
  tier: CarTier;
  modelName: string;
  year: number;
  transmission: 'Auto' | 'Manual';
  fuel: 'Petrol' | 'Diesel' | 'Hybrid';
  seats: number;
  bags: number;
  basePriceEur: number;
  depositType: DepositType;
  image: string;
  depositLabel: LocalizedText;
  specs: Record<LocaleCode, string[]>;
  recommendedFor: LocalizedText;
}

export interface DrivingRuleItem {
  id: string;
  badge: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
}

export interface CarRentalFaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}
