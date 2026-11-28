export type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

export type LocalizedText = Record<LocaleCode, string>;

export type PilotResourceCategory = 'charts' | 'pilots' | 'weather' | 'safety';

export type ResourceAccessType = 'free' | 'freemium' | 'paid' | 'official';

export interface PilotResourceEntry {
  id: string;
  category: PilotResourceCategory;
  name: string;
  publisher: string;
  url: string;
  badge: LocalizedText;
  accessType: ResourceAccessType;
  description: LocalizedText;
  whySkippersUse: LocalizedText;
  regionHint: LocalizedText;
}

export interface FormalityGuideCard {
  id: string;
  code: string;
  title: LocalizedText;
  summary: LocalizedText;
  keyRules: Record<LocaleCode, string[]>;
  warningNote: LocalizedText;
  officialSourceName: string;
  officialSourceUrl: string;
}

export interface WindPatternCard {
  id: string;
  season: LocalizedText;
  name: LocalizedText;
  typicalForce: string;
  summary: LocalizedText;
  planningAdvice: LocalizedText;
}

export type CheckInGroupId = 'hull' | 'rig' | 'anchor' | 'engine' | 'safety';

export interface CheckInItem {
  id: string;
  group: CheckInGroupId;
  critical?: boolean;
  title: LocalizedText;
  detail: LocalizedText;
}
