export type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

export interface VideoSpotLink {
  name: string;
  mapsUrl?: string;
  internalHref?: string;
}

export interface CuratedVideo {
  id: string;
  youtubeId: string;
  locale: LocaleCode;
  featured: boolean;
  title: string;
  channelName: string;
  channelUrl: string;
  durationLabel: string;
  languageBadge: string;
  summary: string;
  highlights: string[];
  spots?: VideoSpotLink[];
  uploadYear: string;
  thumbnailQuality?: 'maxresdefault' | 'hqdefault';
}
