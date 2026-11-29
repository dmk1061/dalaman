export type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

export type LocalizedText = Record<LocaleCode, string>;

export type VehicleClassId = 'sedan' | 'vito' | 'sprinter';

export interface PriceRangeEur {
  min: number;
  max: number;
}

export interface TransferDestination {
  id: string;
  name: LocalizedText;
  regionTag: LocalizedText;
  distanceKm: number;
  durationMin: number;
  sedanEurRange: PriceRangeEur;
  vitoEurRange: PriceRangeEur;
  sprinterEurRange: PriceRangeEur;
  taxiMeterEur: number;
  taxiMeterTry: number;
  shuttleNote: LocalizedText;
  tip: LocalizedText;
  kiwitaxiSubId: string;
  getTransferSubId: string;
}

export interface VehicleClassSpec {
  id: VehicleClassId;
  capacity: LocalizedText;
  luggage: LocalizedText;
  title: LocalizedText;
  models: LocalizedText;
  bestFor: LocalizedText;
}

export interface TransferLegalRule {
  id: string;
  badge: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
}

export interface TransferFaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}
