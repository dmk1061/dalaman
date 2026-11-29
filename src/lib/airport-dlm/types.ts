export type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

export type LocalizedText = Record<LocaleCode, string>;

export type MapMode = 'campus' | 'corridors';

export type CampusPinCategory = 'terminal' | 'bus' | 'taxi' | 'car' | 'road';

export interface CampusPin {
  id: string;
  number: number;
  category: CampusPinCategory;
  coordinates: [number, number]; // [lng, lat]
  title: LocalizedText;
  shortLabel: LocalizedText;
  description: LocalizedText;
  walkingTip: LocalizedText;
}

export type CorridorSide = 'local' | 'west' | 'east';

export interface CorridorResort {
  id: string;
  number: number;
  corridorSide: CorridorSide;
  coordinates: [number, number]; // [lng, lat]
  name: LocalizedText;
  distanceKm: number;
  driveMin: number;
  peakBufferMin: number;
  usesGocekTunnel: boolean;
  shuttleDirect: boolean;
  shuttleFareTry: string;
  shuttleFareEur: string;
  taxiFixedEur: number;
  taxiFixedTry: string;
  vipMinivanEurRange: string;
  publicTransitFromDlm: LocalizedText;
  publicTransitToDlm: LocalizedText;
  resortSlug?: string;
}

export type ScenarioTabId = 'arrival_t2' | 'arrival_t1' | 'departure';

export interface ScenarioStep {
  id: string;
  stepNo: string;
  title: LocalizedText;
  detail: LocalizedText;
  badge?: LocalizedText;
  highlight?: 'tip' | 'warning' | 'action';
}

export interface TerminalServiceCard {
  id: string;
  iconKey: 'wifi' | 'lounge' | 'luggage' | 'parking' | 'family' | 'sleep';
  title: LocalizedText;
  summary: LocalizedText;
  priceOrStatus: LocalizedText;
}

export interface AirlineWave {
  id: string;
  badge: LocalizedText;
  title: LocalizedText;
  seasonWindow: LocalizedText;
  airlines: string;
  notes: LocalizedText;
}

export interface AirportFaq {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export interface AirportPhrase {
  id: string;
  turkish: string;
  pronunciation: string;
  meaning: LocalizedText;
}
