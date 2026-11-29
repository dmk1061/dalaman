export type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

export type LocalizedText = Record<LocaleCode, string>;

export type ConsulateRegionId = 'ru' | 'dach' | 'en_intl' | 'tr_local';

export type PortalCategoryId = 'all' | 'transport' | 'gov' | 'culture_checks';

export interface EmergencyLineItem {
  id: string;
  shortNumber: string;
  intlDial: string;
  telHref: string;
  badge: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  languages: LocalizedText;
  highlight?: 'rose' | 'cyan' | 'amber' | 'slate';
}

export interface PharmacyDistrictItem {
  id: string;
  cityName: LocalizedText;
  province: 'mugla' | 'antalya';
  provinceLabel: LocalizedText;
  primaryUrl: string;
  primaryLabel: LocalizedText;
  eDevletUrl: string;
  localNote: LocalizedText;
}

export interface ConsulatePhoneItem {
  label: LocalizedText;
  display: string;
  telHref: string;
}

export interface ConsulateEntry {
  id: string;
  region: ConsulateRegionId;
  name: LocalizedText;
  jurisdiction: LocalizedText;
  phones: ConsulatePhoneItem[];
  addressOrEmail?: LocalizedText;
  websiteUrl?: string;
  websiteLabel?: string;
  whenToUse: LocalizedText;
}

export interface OfficialPortalItem {
  id: string;
  category: Exclude<PortalCategoryId, 'all'>;
  name: LocalizedText;
  domainBadge: string;
  url: string;
  description: LocalizedText;
  internalGuideHref?: string;
  internalGuideLabel?: LocalizedText;
}

export interface EssentialAppItem {
  id: string;
  badge: LocalizedText;
  name: string;
  description: LocalizedText;
  tip: LocalizedText;
}

export interface ContactsFaq {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}
