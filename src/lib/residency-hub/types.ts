export type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

export type LocalizedText = Record<LocaleCode, string>;

export type PassportGroupId = 'eu_uk_us' | 'ru' | 'cis_other';

export type IkametReliability = 'reliable' | 'conditional' | 'high_risk';

export interface VisaFreeRuleItem {
  id: PassportGroupId;
  groupLabel: LocalizedText;
  daysRule: LocalizedText;
  entryDocNote: LocalizedText;
  longStayPath: LocalizedText;
}

export interface IkametPathway2026 {
  id: string;
  reliability: IkametReliability;
  statusBadge: LocalizedText;
  title: LocalizedText;
  thresholdOrRequirement: LocalizedText;
  description: LocalizedText;
  warningOrTip: LocalizedText;
}

export interface IkametChecklistItem {
  id: string;
  title: LocalizedText;
  detail: LocalizedText;
}

export interface RelocationEssentialCard {
  id: string;
  badge: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  linkHref: string;
  linkLabel: LocalizedText;
}

export interface ResidencyFaq {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}
