export type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

export type LocalizedText = Record<LocaleCode, string>;
export type LocalizedList = Record<LocaleCode, string[]>;

export type BeachCityId =
  | 'dacha'
  | 'marmaris'
  | 'koycegiz'
  | 'dalyan'
  | 'dalaman'
  | 'gocek'
  | 'fethiye'
  | 'kas';

export type BeachSurfaceType =
  | 'sand'
  | 'pebble'
  | 'sand-pebble'
  | 'platform'
  | 'lake';

export type BeachPricingTier =
  | 'free'
  | 'municipal-fee'
  | 'paid-park'
  | 'club-daypass'
  | 'boat-only';

export type BeachAccessType = 'car' | 'walk' | 'boat' | 'shuttle';

export interface BeachZonePreset {
  id: BeachCityId;
  code: string;
  coordinates: [number, number]; // [lon, lat]
  zoom: number;
  pitch: number;
  bearing: number;
  title: LocalizedText;
  subtitle: LocalizedText;
}

export interface BeachMetaEntry {
  key: string;
  coordinates: [number, number]; // [lon, lat]
  surface: BeachSurfaceType;
  pricingTier: BeachPricingTier;
  accessType: BeachAccessType;
  familyFriendly: boolean;
  entryPriceBadge: LocalizedText;
  sunbedPriceBadge: LocalizedText;
  quickNote: LocalizedText;
  imageOverride?: string;
  mapsUrl: string;
}

export interface EnrichedBeachItem extends BeachMetaEntry {
  id: string;
  title: string;
  description: string;
  image: string;
  location: BeachCityId;
  locationName: string;
  href: string;
}

export interface PaidBeachPriceRow {
  id: string;
  category: 'parks' | 'clubs' | 'municipal';
  beachKey?: string;
  name: LocalizedText;
  region: LocalizedText;
  entryWalk: LocalizedText;
  entryCar: LocalizedText;
  sunbedSet: LocalizedText;
  museumPass: LocalizedText;
  note: LocalizedText;
}

export interface BeachRule2026 {
  id: string;
  tone: 'cyan' | 'amber' | 'rose' | 'emerald';
  eyebrow: LocalizedText;
  title: LocalizedText;
  points: LocalizedList;
  sourceLabel: string;
}
