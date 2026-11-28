export type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

export type LocalizedText = Record<LocaleCode, string>;
export type LocalizedList = Record<LocaleCode, string[]>;

export type YachtCategoryId = 'monohull' | 'catamaran' | 'gulet' | 'motor';

export type YachtBrandId =
  | 'Bavaria'
  | 'Beneteau'
  | 'Jeanneau'
  | 'Dufour'
  | 'Hanse'
  | 'Lagoon'
  | 'Bali'
  | 'Fountaine Pajot'
  | 'Turkish Gulet'
  | 'Motor Fleet';

export interface FleetYachtModel {
  id: string;
  name: string;
  brand: YachtBrandId;
  category: YachtCategoryId;
  image: string;
  loaMeters: number;
  beamMeters: number;
  draftMeters: number;
  cabins: number;
  cabinsLabel: string;
  heads: number;
  maxGuests: number;
  weeklyPriceMinEur: number;
  weeklyPriceMaxEur: number;
  isDailyRate?: boolean;
  crewedOnly?: boolean;
  sailingScore: 1 | 2 | 3 | 4 | 5;
  comfortScore: 1 | 2 | 3 | 4 | 5;
  mooringEaseScore: 1 | 2 | 3 | 4 | 5;
  turkeyPopularity: LocalizedText;
  tagline: LocalizedText;
  pros: LocalizedList;
  watchOuts: LocalizedList;
  bestFor: LocalizedText;
}

export interface ShipyardBrief {
  brand: YachtBrandId;
  country: string;
  dnaBadge: LocalizedText;
  summary: LocalizedText;
  signatureFeature: LocalizedText;
}
