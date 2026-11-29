export type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

export type LocalizedText = Record<LocaleCode, string>;

export type ResortFilterId = 'all' | 'fethiye' | 'marmaris' | 'dalyan' | 'kas';

export type TourFormatFilter = 'all' | 'private_guide' | 'group_active';

export interface GuidePortalItem {
  id: 'tripster' | 'toursbylocals' | 'sputnik8' | 'getyourguide' | 'viator';
  kind: 'private_guide' | 'group_active';
  badge: LocalizedText;
  name: string;
  domain: string;
  languages: LocalizedText;
  description: LocalizedText;
  bestFor: LocalizedText;
  commissionTip: LocalizedText;
}

export interface ExcursionCardItem {
  id: string;
  image: string;
  resort: Exclude<ResortFilterId, 'all'>;
  format: Exclude<TourFormatFilter, 'all'>;
  badge: LocalizedText;
  title: LocalizedText;
  duration: LocalizedText;
  priceGroupEur: LocalizedText;
  pricePrivateEur: LocalizedText;
  description: LocalizedText;
  recommendedPortalId: GuidePortalItem['id'];
}

export interface Marine3DHubBridge {
  href: string;
  badge: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
}

export interface ExcursionsFaq {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}
