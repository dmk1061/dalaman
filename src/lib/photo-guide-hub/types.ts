export type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

export type LocalizedText = Record<LocaleCode, string>;

export type PhotoRegionId = 'fethiye' | 'kas' | 'dalyan' | 'datca' | 'marmaris' | 'gocek';

export type PhotoCategory = 'panorama' | 'beach' | 'ancient' | 'sunset';

export type BestLightWindow = 'sunrise' | 'midday' | 'golden_hour';

export type DronePolicy = 'allowed_caution' | 'restricted_park' | 'no_fly_crowds';

export interface PhotoSpotItem {
  id: string;
  region: PhotoRegionId;
  category: PhotoCategory;
  bestLight: BestLightWindow;
  dronePolicy: DronePolicy;
  image: string;
  lat: number;
  lng: number;
  title: LocalizedText;
  locationLabel: LocalizedText;
  description: LocalizedText;
  cameraTip: LocalizedText;
  accessNote: LocalizedText;
  droneNote: LocalizedText;
}

export interface PhotoItineraryItem {
  id: string;
  badge: LocalizedText;
  title: LocalizedText;
  duration: LocalizedText;
  stops: LocalizedText;
  lightTiming: LocalizedText;
  transportHint: LocalizedText;
}

export interface DroneRuleItem {
  id: string;
  badge: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
}

export interface PhotoGuideFaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}
