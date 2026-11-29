export type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

export type LocalizedText = Record<LocaleCode, string>;

export type GeoBookingMode = 'tr_inside' | 'intl_outside';

export type StayFormatId = 'apartment' | 'boutique' | 'resort_ai' | 'villa';

export type StaySeasonId = 'low' | 'mid' | 'peak';

export interface ResortStayArea {
  id: string;
  queryName: string;
  name: LocalizedText;
  transferFromDlm: LocalizedText;
  vibe: LocalizedText;
  bestFormats: LocalizedText;
  pricePerNightEur: LocalizedText;
}

export interface StayFormatCard {
  id: StayFormatId;
  badge: LocalizedText;
  title: LocalizedText;
  avgNightEur: number;
  description: LocalizedText;
  watchOut: LocalizedText;
}

export interface HotelGatewayCard {
  id: 'otelz' | 'booking' | 'ostrovok' | 'tripcom';
  worksInTurkeyNoVpn: boolean;
  acceptsRuCards: boolean;
  badge: LocalizedText;
  name: string;
  domain: string;
  description: LocalizedText;
  tip: LocalizedText;
}

export interface HotelsFaq {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}
