export type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

export type LocalizedText = Record<LocaleCode, string>;

export type SourceCurrencyCode = 'EUR' | 'USD' | 'GBP' | 'RUB' | 'CHF';

export type CardStatus = 'works' | 'limited' | 'blocked';

export type CardAudience = 'all' | 'ru' | 'eu_intl' | 'tr';

export interface PaymentCardItem {
  id: string;
  audience: Exclude<CardAudience, 'all'>;
  status: CardStatus;
  title: LocalizedText;
  statusLabel: LocalizedText;
  summary: LocalizedText;
  tip: LocalizedText;
}

export interface AtmNetworkItem {
  id: string;
  tier: 'recommended' | 'caution' | 'avoid';
  bankNames: string;
  foreignCardFee: LocalizedText;
  localCardFee: LocalizedText;
  verdict: LocalizedText;
}

export interface ExchangeVenueItem {
  id: string;
  rankBadge: LocalizedText;
  tone: 'best' | 'ok' | 'poor' | 'worst';
  title: LocalizedText;
  spreadNote: LocalizedText;
  description: LocalizedText;
}

export interface CashRequiredSpot {
  id: string;
  kind: 'cash_only' | 'card_only';
  title: LocalizedText;
  detail: LocalizedText;
}

export interface MoneyPhrase {
  id: string;
  turkish: string;
  pronunciation: string;
  meaning: LocalizedText;
}

export interface CurrencyFaq {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}
