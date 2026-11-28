export type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

export type LocalizedText = Record<LocaleCode, string>;
export type LocalizedList = Record<LocaleCode, string[]>;

export type CanyonZoneId =
  | 'saklikent-gorge'
  | 'dalaman-koycegiz'
  | 'dalyan-delta'
  | 'gokova-marmaris';

export type CanyonPointKind =
  | 'canyon'
  | 'river-spring'
  | 'waterfall'
  | 'rafting'
  | 'lake-thermal';

export type CanyonProfileFilterId =
  | 'all'
  | 'canyons-waterfalls'
  | 'rivers-rafting'
  | 'lakes-oases';

export interface CanyonZonePreset {
  id: CanyonZoneId;
  code: string;
  coordinates: [number, number]; // [lon, lat]
  zoom: number;
  pitch: number;
  bearing: number;
  title: LocalizedText;
  subtitle: LocalizedText;
}

export interface CanyonMapPoint {
  id: string;
  zoneId: CanyonZoneId;
  kind: CanyonPointKind;
  coordinates: [number, number]; // [lon, lat]
  statusBadge: LocalizedText;
  focusLabel: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  note: LocalizedText;
  mapsUrl: string;
}

export interface CanyonWaterProfile {
  id: string;
  filterGroup: Exclude<CanyonProfileFilterId, 'all'>;
  mapPointId: string;
  zoneId: CanyonZoneId;
  code: string;
  image: string;
  feeBadge: LocalizedText;
  waterTempBadge: LocalizedText;
  bestSeason: LocalizedText;
  difficultyBadge: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedList;
  safetyWarning: LocalizedText;
  articleSlug: string;
  mapsUrl: string;
}

export interface WaterGearProfile {
  id: 'canyon-wade' | 'rafting-grade34' | 'river-kayak' | 'thermal-mud';
  tabLabel: LocalizedText;
  tempRange: string;
  headline: LocalizedText;
  summary: LocalizedText;
  bringList: LocalizedList;
  avoidList: LocalizedList;
  localTip: LocalizedText;
}

export interface WaterDayLoop {
  id: string;
  code: string;
  durationBadge: LocalizedText;
  tempContrast: string;
  title: LocalizedText;
  stops: LocalizedList;
  logisticsNote: LocalizedText;
}

export interface CanyonRule2026 {
  id: string;
  tone: 'cyan' | 'amber' | 'rose' | 'emerald';
  eyebrow: LocalizedText;
  title: LocalizedText;
  points: LocalizedList;
  sourceLabel: string;
}
