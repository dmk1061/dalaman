'use client';

import React, { useState } from 'react';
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
} from 'react-icons/fa';
import { getVideosForLocale, type CuratedVideo, type LocaleCode } from '@/lib/video-hub';

interface VideoUiStrings {
  eyebrow: string;
  sectionTitle: string;
  sectionSubtitle: string;
  featuredBadge: string;
  playButtonAria: string;
  watchOnYoutube: string;
  streamNote: string;
  channelPrefix: string;
  spotsHeading: string;
  openMapLabel: string;
  readGuideLabel: string;
  moreVideosTitle: string;
  moreVideosSubtitle: string;
  suggestCtaTitle: string;
  suggestCtaDesc: string;
  suggestCtaBtn: string;
}

const UI_COPY: Record<LocaleCode, VideoUiStrings> = {
  ru: {
    eyebrow: 'Видео и YouTube',
    sectionTitle: 'Видеообзоры Даламана и побережья',
    sectionSubtitle:
      'Тщательно отобранные фильмы и обзоры на русском языке — запускаются прямо здесь без лишней нагрузки на страницу, а при желании открываются и на YouTube.',
    featuredBadge: 'Выбор редакции',
    playButtonAria: 'Запустить видеоплеер',
    watchOnYoutube: 'Открыть на YouTube',
    streamNote: 'Видео воспроизводится с YouTube. Если плеер грузится медленно, откройте ролик напрямую по кнопке справа.',
    channelPrefix: 'Автор / канал:',
    spotsHeading: 'Точки на карте из этого выпуска',
    openMapLabel: 'На карте',
    readGuideLabel: 'Гайд на портале',
    moreVideosTitle: 'Другие видеообзоры побережья',
    moreVideosSubtitle: 'Подборка полезных маршрутов и влогов.',
    suggestCtaTitle: 'Знаете классное видео про Даламан, Гёджек, Дальян или Каш?',
    suggestCtaDesc: 'Пришлите ссылку редакции — проверим и добавим в видеокаталог для вашей языковой версии.',
    suggestCtaBtn: 'Предложить видео',
  },
  en: {
    eyebrow: 'Video & YouTube',
    sectionTitle: 'Curated Coastal Video Guides',
    sectionSubtitle:
      'Handpicked English-language travel films covering Dalaman, Dalyan, Ölüdeniz, and Kaş — click to stream inline or open directly on YouTube.',
    featuredBadge: 'Editor’s Pick',
    playButtonAria: 'Play video',
    watchOnYoutube: 'Watch on YouTube',
    streamNote: 'Streams cleanly from YouTube on click (privacy-enhanced mode) without slowing down page load.',
    channelPrefix: 'Channel:',
    spotsHeading: 'Featured Places & Guides',
    openMapLabel: 'Map',
    readGuideLabel: 'Guide',
    moreVideosTitle: 'More Coastal Video Guides',
    moreVideosSubtitle: 'Deep dives across Dalyan, Fethiye, and the Turquoise Coast.',
    suggestCtaTitle: 'Know an authentic English video guide on Turkey’s Dalaman coast?',
    suggestCtaDesc: 'Send the link to our editorial team to feature in the international video showcase.',
    suggestCtaBtn: 'Suggest a Video',
  },
  de: {
    eyebrow: 'Video-Guides',
    sectionTitle: 'Ausgewählte Reisevideos & Vlogs',
    sectionSubtitle:
      'Kuratierte deutschsprachige Reiseberichte über Dalaman, Dalyan, Göcek und Fethiye — direkt hier abspielbar oder auf YouTube zu öffnen.',
    featuredBadge: 'Empfehlung',
    playButtonAria: 'Video abspielen',
    watchOnYoutube: 'Auf YouTube ansehen',
    streamNote: 'Das Video wird erst beim Klick datensparsam von YouTube geladen.',
    channelPrefix: 'Kanal:',
    spotsHeading: 'Passende Guides im Portal',
    openMapLabel: 'Karte',
    readGuideLabel: 'Guide',
    moreVideosTitle: 'Weitere Küsten-Vlogs',
    moreVideosSubtitle: 'Echte Eindrücke von Buchten, Basaren und Ausflügen.',
    suggestCtaTitle: 'Kennen Sie einen sehenswerten deutschen Vlog über diese Küste?',
    suggestCtaDesc: 'Schicken Sie uns den Link — wir prüfen ihn gerne für unsere Video-Auswahl.',
    suggestCtaBtn: 'Video vorschlagen',
  },
  tr: {
    eyebrow: 'Video İncelemeler',
    sectionTitle: 'Seçilmiş Bölge Gezi Videoları',
    sectionSubtitle:
      'Dalaman, Göcek, Dalyan ve Köyceğiz rotalarını anlatan özenli Türkçe rehberler — tıklayarak burada izleyin veya YouTube’da açın.',
    featuredBadge: 'Editör Seçimi',
    playButtonAria: 'Videoyu oynat',
    watchOnYoutube: 'YouTube’da Aç',
    streamNote: 'Video yalnızca tıkladığınızda YouTube üzerinden yüklenir, sayfa hızını yavaşlatmaz.',
    channelPrefix: 'Kanal:',
    spotsHeading: 'Videodaki Rotalar ve Rehberler',
    openMapLabel: 'Harita',
    readGuideLabel: 'Rehber',
    moreVideosTitle: 'Diğer Bölge Videoları',
    moreVideosSubtitle: 'Koylar, yürüyüş ve kıyı rotaları için yerel içerikler.',
    suggestCtaTitle: 'Dalaman – Kaş hattı için kaliteli bir gezi videosu mu önereceksiniz?',
    suggestCtaDesc: 'Bağlantıyı editör ekibimize gönderin, inceleyip video vitrinimize ekleyelim.',
    suggestCtaBtn: 'Video Öner',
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

export default function VideoShowcaseSection({ locale }: { locale: string }) {
  const activeLocale: LocaleCode =
    locale === 'ru' || locale === 'en' || locale === 'de' || locale === 'tr' ? locale : 'en';
  const ui = UI_COPY[activeLocale];
  const videos = getVideosForLocale(activeLocale);
  const featured = videos.find((v) => v.featured) || videos[0];
  const secondaryVideos = videos.filter((v) => v.id !== featured?.id);

  if (!featured) return null;

  const localizeHref = (path: string) => {
    const clean = path.startsWith('/') ? path : `/${path}`;
    return `/${activeLocale}${clean}`;
  };

  return (
    <section id="videos" className="scroll-mt-24 mb-16 space-y-8">
      {/* Section Header */}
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

      {/* Featured Video Showcase Card */}
      <div className="rounded-3xl border border-sky-200/80 bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 p-5 sm:p-7 shadow-sm space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-3">
            <YoutubeFacadePlayer
              video={featured}
              playLabel={ui.playButtonAria}
              featuredLabel={ui.featuredBadge}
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
                  href={featured.channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-white px-2.5 py-1 font-extrabold text-sky-800 hover:bg-sky-50 transition-colors"
                >
                  <FaYoutube size={12} className="text-rose-600" />
                  <span>{featured.channelName}</span>
                  <FaExternalLinkAlt size={9} className="text-slate-400" />
                </a>
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-bold text-slate-600">
                  {featured.uploadYear}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold leading-snug text-slate-900">
                {featured.title}
              </h3>

              <p className="text-xs sm:text-sm leading-relaxed text-slate-600 font-medium">
                {featured.summary}
              </p>

              <ul className="space-y-2 pt-1">
                {featured.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 font-medium">
                    <FaCheckCircle size={13} className="text-cyan-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 flex flex-wrap gap-2.5">
              <a
                href={`https://www.youtube.com/watch?v=${featured.youtubeId}`}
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

        {/* Spots / Routes from this Video */}
        {featured.spots && featured.spots.length > 0 && (
          <div className="border-t border-sky-200/80 pt-5 space-y-3">
            <h4 className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-sky-800">
              <FaMapMarkerAlt size={12} className="text-rose-500" />
              <span>{ui.spotsHeading}</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5">
              {featured.spots.map((spot, idx) => (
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

      {/* Additional Language-Matched Videos (EN / DE / TR) */}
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
                  <YoutubeFacadePlayer video={vid} playLabel={ui.playButtonAria} />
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
