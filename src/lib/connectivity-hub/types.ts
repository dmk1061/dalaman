export type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

export type LocalizedText = Record<LocaleCode, string>;

export type StayDurationId = 'short' | 'month' | 'quarter' | 'long';
export type NeedTypeId = 'data_only' | 'local_calls' | 'mountains_zoom';
export type DeviceSetupId = 'esim_ready' | 'cash_physical';

export interface PreFlightStep {
  id: string;
  stepNumber: number;
  whereBadge: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
}

export interface CarrierCompareRow {
  id: string;
  tier: 'best' | 'balanced' | 'budget' | 'markup';
  name: string;
  cityPriceTry: string;
  cityPriceEur: string;
  mountainSignal: LocalizedText;
  cityCoverage: LocalizedText;
  verdict: LocalizedText;
}

export interface WifiSpotItem {
  id: string;
  badge: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
}

export interface TelecomPhrase {
  id: string;
  turkish: string;
  pronunciation: string;
  meaning: LocalizedText;
}

export interface ConnectivityFaq {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}
