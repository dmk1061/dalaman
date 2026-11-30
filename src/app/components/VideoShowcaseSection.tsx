'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  FaPlay,
  FaYoutube,
  FaMapMarkerAlt,
  FaExternalLinkAlt,
  FaCheckCircle,
  FaClock,
  FaGlobe,
  FaBookOpen,
  FaArrowRight,
} from 'react-icons/fa';
import {
  getVideoForCity,
  getVideosForLocale,
  type CuratedVideo,
  type LocaleCode,
} from '@/lib/video-hub';

interface VideoUiStrings {
  eyebrow: string;
  sectionTitle: string;
  sectionSubtitle: string;
  allCitiesLabel: string;
  featuredBadge: string;
  playButtonAria: string;
  watchOnYoutube: string;
  streamNote: string;
  channelPrefix: string;
  spotsHeading: string;
  openMapLabel: string;
  readGuideLabel: string;
  cityGuideLinkLabel: string;
  moreVideosTitle: string;
  moreVideosSubtitle: string;
  suggestCtaTitle: string;
  suggestCtaDesc: string;
  suggestCtaBtn: string;
  cityCardEyebrow: string;
  allVideosLinkLabel: string;
}

const UI_COPY: Record<LocaleCode, VideoUiStrings> = {
  ru: {
    eyebrow: 'Видео и YouTube',
    sectionTitle: 'Видеообзоры Даламана и курортов побережья',
    sectionSubtitle:
      'Полноформатные фильмы и обзоры по всем 8 главным направлениям меню — запускаются прямо здесь без нагрузки на страницу или открываются на YouTube.',
    allCitiesLabel: 'Все курорты',
    featuredBadge: 'Выбор редакции',
    playButtonAria: 'Запустить видеоплеер',
    watchOnYoutube: 'Открыть на YouTube',
    streamNote:
      'Видео воспроизводится с YouTube по клику. Если плеер грузится медленно, откройте ролик напрямую по кнопке справа.',
    channelPrefix: 'Автор / канал:',
    spotsHeading: 'Точки на карте и разделы портала',
    openMapLabel: 'На карте',
    readGuideLabel: 'Гайд на портале',
    cityGuideLinkLabel: 'Открыть страницу курорта',
    moreVideosTitle: 'Видеогиды по курортам побережья',
    moreVideosSubtitle: 'Выберите город сверху для развёрнутого плеера или смотрите прямо в карточке.',
    suggestCtaTitle: 'Знаете классное видео про Даламан, Гёджек, Дальян или Каш?',
    suggestCtaDesc:
      'Пришлите ссылку редакции — проверим и добавим в видеокаталог для вашей языковой версии.',
    suggestCtaBtn: 'Предложить видео',
    cityCardEyebrow: 'Видеообзор курорта',
    allVideosLinkLabel: 'Все видеообзоры побережья',
  },
  en: {
    eyebrow: 'Video & YouTube',
    sectionTitle: 'Curated Coastal Video Guides',
    sectionSubtitle:
      'Handpicked English-language travel films covering Dalaman, Dalyan, Ölüdeniz, and Kaş — click to stream inline or open directly on YouTube.',
    allCitiesLabel: 'All Resorts',
    featuredBadge: 'Editor’s Pick',
    playButtonAria: 'Play video',
    watchOnYoutube: 'Watch on YouTube',
    streamNote:
      'Streams cleanly from YouTube on click (privacy-enhanced mode) without slowing down page load.',
    channelPrefix: 'Channel:',
    spotsHeading: 'Featured Places & Guides',
    openMapLabel: 'Map',
    readGuideLabel: 'Guide',
    cityGuideLinkLabel: 'Open resort guide',
    moreVideosTitle: 'More Coastal Video Guides',
    moreVideosSubtitle: 'Deep dives across Dalyan, Fethiye, and the Turquoise Coast.',
    suggestCtaTitle: 'Know an authentic English video guide on Turkey’s Dalaman coast?',
    suggestCtaDesc: 'Send the link to our editorial team to feature in the international video showcase.',
    suggestCtaBtn: 'Suggest a Video',
    cityCardEyebrow: 'Resort Video Guide',
    allVideosLinkLabel: 'All coastal videos',
  },
  de: {
    eyebrow: 'Video-Guides',
    sectionTitle: 'Ausgewählte Reisevideos & Vlogs',
    sectionSubtitle:
      'Kuratierte deutschsprachige Reiseberichte über Dalaman, Dalyan, Göcek und Fethiye — direkt hier abspielbar oder auf YouTube zu öffnen.',
    allCitiesLabel: 'Alle Orte',
    featuredBadge: 'Empfehlung',
    playButtonAria: 'Video abspielen',
    watchOnYoutube: 'Auf YouTube ansehen',
    streamNote: 'Das Video wird erst beim Klick datensparsam von YouTube geladen.',
    channelPrefix: 'Kanal:',
    spotsHeading: 'Passende Guides im Portal',
    openMapLabel: 'Karte',
    readGuideLabel: 'Guide',
    cityGuideLinkLabel: 'Ortsguide öffnen',
    moreVideosTitle: 'Weitere Küsten-Vlogs',
    moreVideosSubtitle: 'Echte Eindrücke von Buchten, Basaren und Ausflügen.',
    suggestCtaTitle: 'Kennen Sie einen sehenswerten deutschen Vlog über diese Küste?',
    suggestCtaDesc: 'Schicken Sie uns den Link — wir prüfen ihn gerne für unsere Video-Auswahl.',
    suggestCtaBtn: 'Video vorschlagen',
    cityCardEyebrow: 'Video-Tipp zum Ort',
    allVideosLinkLabel: 'Alle Video-Guides',
  },
  tr: {
    eyebrow: 'Video İncelemeler',
    sectionTitle: 'Seçilmiş Bölge Gezi Videoları',
    sectionSubtitle:
      'Dalaman, Göcek, Dalyan ve Köyceğiz rotalarını anlatan özenli Türkçe rehberler — tıklayarak burada izleyin veya YouTube’da açın.',
    allCitiesLabel: 'Tüm Bölgeler',
    featuredBadge: 'Editör Seçimi',
    playButtonAria: 'Videoyu oynat',
    watchOnYoutube: 'YouTube’da Aç',
    streamNote: 'Video yalnızca tıkladığınızda YouTube üzerinden yüklenir, sayfa hızını yavaşlatmaz.',
    channelPrefix: 'Kanal:',
    spotsHeading: 'Videodaki Rotalar ve Rehberler',
    openMapLabel: 'Harita',
    readGuideLabel: 'Rehber',
    cityGuideLinkLabel: 'Bölge rehberini aç',
    moreVideosTitle: 'Diğer Bölge Videoları',
    moreVideosSubtitle: 'Koylar, yürüyüş ve kıyı rotaları için yerel içerikler.',
    suggestCtaTitle: 'Dalaman – Kaş hattı için kaliteli bir gezi videosu mu önereceksiniz?',
    suggestCtaDesc: 'Bağlantıyı editör ekibimize gönderin, inceleyip video vitrinimize ekleyelim.',
    suggestCtaBtn: 'Video Öner',
    cityCardEyebrow: 'Bölge Video Rehberi',
    allVideosLinkLabel: 'Tüm bölge videoları',
  },
};

function YoutubeFacadePlayer({
  video,
  playLabel,
  featuredLabel,
}: {
  video: CuratedVideo;
  playLabel: string;
  featuredLabel?: string;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [thumbSrc, setThumbSrc] = useState(
    `https://i.ytimg.com/vi/${video.youtubeId}/${video.thumbnailQuality || 'maxresdefault'}.jpg`
  );

  if (isPlaying) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-sky-200/80 bg-slate-100 shadow-sm">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
          title={video.title}
          className="h-full w-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setIsPlaying(true)}
      aria-label={`${playLabel}: ${video.title}`}
      className="group relative aspect-video w-full overflow-hidden rounded-2xl border border-sky-200/80 bg-slate-100 text-left shadow-sm transition-shadow hover:shadow-md focus:outline-none focus:ring-2 focus:ring-cyan-500"
    >
      <img
        src={thumbSrc}
        alt={video.title}
        loading="lazy"
        onError={() => {
          const fallback = `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`;
          if (thumbSrc !== fallback) setThumbSrc(fallback);
        }}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-900/15 to-slate-950/20" />

      {/* Top badges */}
      <div className="absolute left-3 right-3 top-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {featuredLabel && (
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-600 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow">
              {featuredLabel}
            </span>
          )}
          {video.cityLabel && (
            <span className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-sky-700/85 px-2.5 py-1 text-[10px] font-extrabold text-white backdrop-blur-sm">
              <FaMapMarkerAlt size={9} className="text-cyan-200" />
              {video.cityLabel}
            </span>
          )}
          <span className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-slate-950/75 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-sm">
            <FaGlobe size={9} className="text-cyan-300" />
            {video.languageBadge}
          </span>
        </div>

        <span className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-slate-950/75 px-2.5 py-1 text-[11px] font-extrabold text-white backdrop-blur-sm">
          <FaClock size={10} className="text-amber-300" />
          {video.durationLabel}
        </span>
      </div>

      {/* Centered YouTube-style Play Button */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-rose-600 text-white shadow-xl ring-4 ring-white/85 transition-transform duration-300 group-hover:scale-110 group-hover:bg-rose-700">
          <FaPlay size={22} className="translate-x-0.5" />
        </span>
      </div>
    </button>
  );
}

export function CityVideoCard({ locale, cityId }: { locale: string; cityId: string }) {
  const activeLocale: LocaleCode =
    locale === 'ru' || locale === 'en' || locale === 'de' || locale === 'tr' ? locale : 'en';
  const ui = UI_COPY[activeLocale];
  const video = getVideoForCity(activeLocale, cityId);

  if (!video) return null;

  return (
    <section
      id="city-video"
      className="scroll-mt-24 rounded-3xl border border-sky-200/80 bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 p-6 sm:p-8 shadow-sm space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-rose-700">
          <FaYoutube size={13} />
          <span>{ui.cityCardEyebrow}</span>
        </span>
        <Link
          href={`/${activeLocale}/blogs#videos`}
          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-sky-700 hover:text-sky-900 hover:underline"
        >
          <span>{ui.allVideosLinkLabel}</span>
          <FaArrowRight size={10} />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-2.5">
          <YoutubeFacadePlayer
            key={video.id}
            video={video}
            playLabel={ui.playButtonAria}
            featuredLabel={video.featured ? ui.featuredBadge : undefined}
          />
          <p className="text-xs text-slate-500 px-1">{ui.streamNote}</p>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-bold text-slate-500">{ui.channelPrefix}</span>
              <a
                href={video.channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-white px-2.5 py-1 font-extrabold text-sky-800 hover:bg-sky-50 transition-colors"
              >
                <FaYoutube size={12} className="text-rose-600" />
                <span>{video.channelName}</span>
                <FaExternalLinkAlt size={9} className="text-slate-400" />
              </a>
              <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-bold text-slate-600">
                {video.uploadYear}
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold leading-snug text-slate-900">
              {video.title}
            </h2>

            <p className="text-xs sm:text-sm leading-relaxed text-slate-600 font-medium">
              {video.summary}
            </p>

            <ul className="space-y-1.5 pt-1">
              {video.highlights.slice(0, 4).map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 font-medium"
                >
                  <FaCheckCircle size={13} className="text-cyan-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-1 flex flex-wrap gap-2.5">
            <a
              href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 hover:bg-rose-700 px-4 py-2.5 text-xs font-extrabold text-white shadow-xs transition-colors"
            >
              <FaYoutube size={14} />
              <span>{ui.watchOnYoutube}</span>
              <FaExternalLinkAlt size={10} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function VideoShowcaseSection({ locale }: { locale: string }) {
  const activeLocale: LocaleCode =
    locale === 'ru' || locale === 'en' || locale === 'de' || locale === 'tr' ? locale : 'en';
  const ui = UI_COPY[activeLocale];
  const videos = getVideosForLocale(activeLocale);
  const [selectedCity, setSelectedCity] = useState<string>('all');

  const cityTabs = useMemo(() => {
    const seen = new Set<string>();
    const list: { id: string; label: string }[] = [];
    for (const v of videos) {
      if (v.cityId && v.cityLabel && !seen.has(v.cityId)) {
        seen.add(v.cityId);
        list.push({ id: v.cityId, label: v.cityLabel });
      }
    }
    return list;
  }, [videos]);

  const defaultFeatured = videos.find((v) => v.featured) || videos[0];
  const activeFeatured =
    selectedCity === 'all'
      ? defaultFeatured
      : videos.find((v) => v.cityId === selectedCity) || defaultFeatured;

  const secondaryVideos = videos.filter((v) => v.id !== activeFeatured?.id);

  if (!activeFeatured) return null;

  const localizeHref = (path: string) => {
    const clean = path.startsWith('/') ? path : `/${path}`;
    return `/${activeLocale}${clean}`;
  };

  return (
    <section id="videos" className="scroll-mt-24 mb-16 space-y-8">
      {/* Section Header + City Filter Strip */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2 max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-widest text-rose-700">
            <FaYoutube size={13} />
            <span>{ui.eyebrow}</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            {ui.sectionTitle}
          </h2>
          <p className="text-sm sm:text-base font-medium leading-relaxed text-slate-600">
            {ui.sectionSubtitle}
          </p>
        </div>
      </div>

      {cityTabs.length > 1 && (
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCity('all')}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-colors ${
              selectedCity === 'all'
                ? 'bg-sky-600 border-sky-600 text-white shadow-xs'
                : 'bg-white border-slate-200 text-slate-700 hover:border-sky-400'
            }`}
          >
            {ui.allCitiesLabel} ({videos.length})
          </button>
          {cityTabs.map((tab) => {
            const active = selectedCity === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedCity(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-colors ${
                  active
                    ? 'bg-sky-600 border-sky-600 text-white shadow-xs'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-sky-400'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Featured Video Showcase Card */}
      <div className="rounded-3xl border border-sky-200/80 bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 p-5 sm:p-7 shadow-sm space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-3">
            <YoutubeFacadePlayer
              key={activeFeatured.id}
              video={activeFeatured}
              playLabel={ui.playButtonAria}
              featuredLabel={activeFeatured.featured ? ui.featuredBadge : undefined}
            />
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 px-1">
              <span>{ui.streamNote}</span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-bold text-slate-500">{ui.channelPrefix}</span>
                <a
                  href={activeFeatured.channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-white px-2.5 py-1 font-extrabold text-sky-800 hover:bg-sky-50 transition-colors"
                >
                  <FaYoutube size={12} className="text-rose-600" />
                  <span>{activeFeatured.channelName}</span>
                  <FaExternalLinkAlt size={9} className="text-slate-400" />
                </a>
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-bold text-slate-600">
                  {activeFeatured.uploadYear}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold leading-snug text-slate-900">
                {activeFeatured.title}
              </h3>

              <p className="text-xs sm:text-sm leading-relaxed text-slate-600 font-medium">
                {activeFeatured.summary}
              </p>

              <ul className="space-y-2 pt-1">
                {activeFeatured.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 font-medium"
                  >
                    <FaCheckCircle size={13} className="text-cyan-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 flex flex-wrap gap-2.5">
              <a
                href={`https://www.youtube.com/watch?v=${activeFeatured.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 hover:bg-rose-700 px-4 py-2.5 text-xs font-extrabold text-white shadow-xs transition-colors"
              >
                <FaYoutube size={14} />
                <span>{ui.watchOnYoutube}</span>
                <FaExternalLinkAlt size={10} />
              </a>

              {activeFeatured.cityId && (
                <Link
                  href={localizeHref(`/${activeFeatured.cityId}`)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-sky-200 bg-white hover:bg-sky-50 px-4 py-2.5 text-xs font-extrabold text-sky-800 transition-colors"
                >
                  <span>{ui.cityGuideLinkLabel}</span>
                  <FaArrowRight size={10} />
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Spots / Routes from this Video */}
        {activeFeatured.spots && activeFeatured.spots.length > 0 && (
          <div className="border-t border-sky-200/80 pt-5 space-y-3">
            <h4 className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-sky-800">
              <FaMapMarkerAlt size={12} className="text-rose-500" />
              <span>{ui.spotsHeading}</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5">
              {activeFeatured.spots.map((spot, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs shadow-2xs"
                >
                  <div className="min-w-0 flex items-center gap-2">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-sky-100 text-[10px] font-extrabold text-sky-800">
                      {idx + 1}
                    </span>
                    <span className="truncate font-bold text-slate-800">{spot.name}</span>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    {spot.internalHref && (
                      <Link
                        href={localizeHref(spot.internalHref)}
                        className="inline-flex items-center gap-1 rounded-lg bg-cyan-50 hover:bg-cyan-100 border border-cyan-200 px-2 py-1 text-[10px] font-extrabold text-cyan-800 transition-colors"
                        title={ui.readGuideLabel}
                      >
                        <FaBookOpen size={9} />
                        <span>{ui.readGuideLabel}</span>
                      </Link>
                    )}
                    {spot.mapsUrl && (
                      <a
                        href={spot.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-slate-50 hover:bg-sky-50 border border-slate-200 px-2 py-1 text-[10px] font-bold text-slate-700 transition-colors"
                        title={ui.openMapLabel}
                      >
                        <span>{ui.openMapLabel}</span>
                        <FaExternalLinkAlt size={8} />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Additional Language-Matched Videos */}
      {secondaryVideos.length > 0 && (
        <div className="space-y-4">
          <div>
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
              {ui.moreVideosTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">{ui.moreVideosSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {secondaryVideos.map((vid) => (
              <article
                key={vid.id}
                className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3.5">
                  <YoutubeFacadePlayer key={vid.id} video={vid} playLabel={ui.playButtonAria} />
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <a
                      href={vid.channelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-extrabold text-sky-700 hover:underline"
                    >
                      <FaYoutube size={12} className="text-rose-600" />
                      <span>{vid.channelName}</span>
                    </a>
                    <span className="font-bold text-slate-400">{vid.uploadYear}</span>
                  </div>
                  <h4 className="text-base sm:text-lg font-extrabold leading-snug text-slate-900">
                    {vid.title}
                  </h4>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-600 font-medium">
                    {vid.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {vid.spots?.slice(0, 3).map((sp, i) =>
                      sp.internalHref ? (
                        <Link
                          key={i}
                          href={localizeHref(sp.internalHref)}
                          className="rounded-lg border border-cyan-200 bg-cyan-50 hover:bg-cyan-100 px-2.5 py-1 text-[11px] font-bold text-cyan-800 transition-colors"
                        >
                          {sp.name}
                        </Link>
                      ) : null
                    )}
                  </div>
                  <a
                    href={`https://www.youtube.com/watch?v=${vid.youtubeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 px-3 py-2 text-xs font-extrabold text-white transition-colors"
                  >
                    <FaYoutube size={12} />
                    <span>{ui.watchOnYoutube}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Suggest a Video Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-0.5">
          <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
            {ui.suggestCtaTitle}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">{ui.suggestCtaDesc}</p>
        </div>
        <Link
          href={localizeHref('/contacts')}
          className="shrink-0 inline-flex items-center justify-center rounded-xl bg-cyan-600 hover:bg-cyan-700 px-4 py-2.5 text-xs font-extrabold text-white transition-colors"
        >
          {ui.suggestCtaBtn}
        </Link>
      </div>
    </section>
  );
}
