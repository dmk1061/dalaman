export type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

export type LocalizedText = Record<LocaleCode, string>;

export type ActivityGoalId =
  | 'beach'
  | 'trekking'
  | 'yachting'
  | 'kitesurf'
  | 'festivals'
  | 'wintering';

export interface MonthlyClimateEntry {
  monthIndex: number; // 1..12
  shortLabel: LocalizedText;
  fullName: LocalizedText;
  dayTempC: number;
  nightTempC: number;
  seaTempC: number;
  rainDays: number;
  priceTier: LocalizedText;
  vibe: LocalizedText;
  packingTip: LocalizedText;
  bestTags: ActivityGoalId[];
}

export interface ActivitySeasonGuide {
  id: ActivityGoalId;
  badge: LocalizedText;
  title: LocalizedText;
  bestMonthsLabel: LocalizedText;
  avoidLabel: LocalizedText;
  description: LocalizedText;
  linkHref: string;
  linkLabel: LocalizedText;
}

export interface MicroclimateZone {
  id: string;
  code: string;
  name: LocalizedText;
  climateCharacter: LocalizedText;
  bestMonths: LocalizedText;
  note: LocalizedText;
}

export interface FourSeasonCard {
  id: 'spring' | 'summer' | 'autumn' | 'winter';
  monthsBadge: LocalizedText;
  title: LocalizedText;
  tempsSummary: LocalizedText;
  highlights: LocalizedText;
  insiderTip: LocalizedText;
}

export interface ClimateFaq {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}
