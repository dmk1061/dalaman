export type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

export type LocalizedText = Record<LocaleCode, string>;
export type LocalizedList = Record<LocaleCode, string[]>;

export type YachtingZoneId =
  | 'gocek-hub'
  | 'fethiye-hub'
  | 'marmaris-bozburun'
  | 'datca-greece'
  | 'kas-kekova';

export type MarinaPointKind =
  | 'marina'
  | 'boatyard'
  | 'port-of-entry'
  | 'anchorage-hub';

export interface YachtingZonePreset {
  id: YachtingZoneId;
  code: string;
  coordinates: [number, number]; // [lon, lat]
  zoom: number;
  pitch: number;
  bearing: number;
  title: LocalizedText;
  subtitle: LocalizedText;
}

export interface MarinaMapPoint {
  id: string;
  zoneId: YachtingZoneId;
  kind: MarinaPointKind;
  coordinates: [number, number]; // [lon, lat]
  vhfChannel: string;
  travelLift: LocalizedText;
  portOfEntry: boolean;
  maviKartPumpOut: boolean;
  distanceDlm: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  note: LocalizedText;
  mapsUrl: string;
}

export interface BlueCruiseRoute {
  id: string;
  code: string;
  durationBadge: LocalizedText;
  milesBadge: string;
  difficultyBadge: LocalizedText;
  windProfile: LocalizedText;
  bestFor: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  image: string;
  days: LocalizedList;
  skipperNote: LocalizedText;
}

export interface CharterVesselPreset {
  id: 'cabin-gulet' | 'monohull-42' | 'catamaran-42' | 'private-gulet';
  badge: LocalizedText;
  title: LocalizedText;
  weeklyBaseMinEur: number;
  weeklyBaseMaxEur: number;
  transitLogEur: number;
  cleaningEur: number;
  skipperPerDayEur: number;
  refundableDepositEur: number;
  maxGuests: number;
  perPersonCabin?: boolean;
  highlights: LocalizedList;
  bestFor: LocalizedText;
}

export interface MarineSupplierEntry {
  id: string;
  category: 'chandlery' | 'boatyard' | 'fishing-spear';
  region: LocalizedText;
  name: string;
  badge: LocalizedText;
  description: LocalizedText;
  specialties: LocalizedList;
  websiteUrl: string;
  websiteLabel: string;
  deliveryNote: LocalizedText;
}

export interface SkipperTopicCard {
  id: string;
  tone: 'cyan' | 'amber' | 'emerald' | 'indigo';
  eyebrow: LocalizedText;
  title: LocalizedText;
  points: LocalizedList;
  ctaLabel?: LocalizedText;
  ctaHref?: string;
  external?: boolean;
  sourceLabel: string;
}
