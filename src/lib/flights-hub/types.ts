export type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

export type LocalizedText = Record<LocaleCode, string>;

export type FlightSeasonId = 'spring_autumn' | 'shoulder' | 'peak_summer' | 'winter';

export interface OriginCityItem {
  iata: string;
  name: LocalizedText;
  hasSeasonalDirect: boolean;
  directAirlines: string;
  baseRoundTripDirectEur: number;
  baseRoundTripIstEur: number;
  directTime: LocalizedText;
  istTime: LocalizedText;
}

export interface AirportChoiceItem {
  code: string;
  name: LocalizedText;
  badge: LocalizedText;
  bestResorts: LocalizedText;
  whenToPick: LocalizedText;
  transferNote: LocalizedText;
}

export interface FlightsFaq {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}
