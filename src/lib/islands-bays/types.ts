export type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

export type LocalizedText = Record<LocaleCode, string>;
export type LocalizedList = Record<LocaleCode, string[]>;

export type IslandZoneId =
  | 'gokova-sedir'
  | 'datca-bozburun'
  | 'dalyan-ekincik'
  | 'gocek-12islands'
  | 'oludeniz-kekova';

export type IslandPointKind =
  | 'island'
  | 'secluded-bay'
  | 'sunken-ruins'
  | 'sandbar-lagoon';

export type IslandProfileFilterId =
  | 'all'
  | 'gocek-12'
  | 'historic-sunken'
  | 'peninsula-bays';

export interface IslandZonePreset {
  id: IslandZoneId;
  code: string;
  coordinates: [number, number]; // [lon, lat]
  zoom: number;
  pitch: number;
  bearing: number;
  title: LocalizedText;
  subtitle: LocalizedText;
}

export interface IslandMapPoint {
  id: string;
  zoneId: IslandZoneId;
  kind: IslandPointKind;
  coordinates: [number, number]; // [lon, lat]
  accessBadge: LocalizedText;
  focusLabel: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  note: LocalizedText;
  mapsUrl: string;
}

export interface IslandBayProfile {
  id: string;
  filterGroup: Exclude<IslandProfileFilterId, 'all'>;
  mapPointId: string;
  zoneId: IslandZoneId;
  code: string;
  image: string;
  accessBadge: LocalizedText;
  anchorDepthBadge: LocalizedText;
  bestSeason: LocalizedText;
  vibeBadge: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedList;
  anchorWarning: LocalizedText;
  articleSlug: string;
  mapsUrl: string;
}

export interface BoatFormatTier {
  id: 'group-dayboat' | 'chill-gulet' | 'private-charter';
  badge: LocalizedText;
  title: LocalizedText;
  perPersonEur: number | null;
  flatBoatMinEur: number;
  flatBoatMaxEur: number;
  capacityNote: LocalizedText;
  stopsSample: LocalizedText;
  includes: LocalizedList;
  bestFor: LocalizedText;
}

export interface MarineRule2026 {
  id: string;
  tone: 'cyan' | 'amber' | 'rose' | 'emerald';
  eyebrow: LocalizedText;
  title: LocalizedText;
  points: LocalizedList;
  sourceLabel: string;
}
