"use client";

import React, { useState } from 'react';
import { FaPlay, FaYoutube, FaExternalLinkAlt, FaClock } from 'react-icons/fa';

interface InlineYoutubeFacadeProps {
  youtubeId: string;
  title: string;
  subtitle?: string;
  channelName?: string;
  channelUrl?: string;
  durationLabel?: string;
  badgeLabel?: string;
  watchOnYoutubeLabel: string;
  playLabel: string;
  streamNote?: string;
}

export default function InlineYoutubeFacade({
  youtubeId,
  title,
  subtitle,
  channelName,
  channelUrl,
  durationLabel,
  badgeLabel,
  watchOnYoutubeLabel,
  playLabel,
  streamNote,
}: InlineYoutubeFacadeProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [thumbSrc, setThumbSrc] = useState(
    `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`
  );

  return (
    <div className="rounded-2xl border border-sky-200/80 bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 p-4 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {badgeLabel && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-rose-700">
              <FaYoutube size={12} />
              <span>{badgeLabel}</span>
            </span>
          )}
          {channelName && channelUrl && (
            <a
              href={channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-white px-2.5 py-1 text-xs font-bold text-sky-800 hover:bg-sky-50 transition-colors"
            >
              <span>{channelName}</span>
              <FaExternalLinkAlt size={9} className="text-slate-400" />
            </a>
          )}
        </div>
        <a
          href={`https://www.youtube.com/watch?v=${youtubeId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 px-3.5 py-2 text-xs font-extrabold text-white shadow-xs transition-colors"
        >
          <FaYoutube size={13} />
          <span>{watchOnYoutubeLabel}</span>
          <FaExternalLinkAlt size={9} />
        </a>
      </div>

      {isPlaying ? (
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-sky-200/80 bg-slate-900 shadow-sm">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`}
            title={title}
            className="h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          aria-label={`${playLabel}: ${title}`}
          className="group relative aspect-video w-full overflow-hidden rounded-2xl border border-sky-200/80 bg-slate-100 text-left shadow-sm transition-shadow hover:shadow-md focus:outline-none focus:ring-2 focus:ring-cyan-500"
        >
          <img
            src={thumbSrc}
            alt={title}
            loading="lazy"
            onError={() => {
              const fallback = `https://i.ytimg.com/vi/${youtubeId}/mqdefault.jpg`;
              if (thumbSrc !== fallback) setThumbSrc(fallback);
            }}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-900/20 to-slate-950/25" />

          {durationLabel && (
            <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/25 bg-slate-950/75 px-2.5 py-1 text-[11px] font-extrabold text-white backdrop-blur-sm">
              <FaClock size={10} className="text-amber-300" />
              {durationLabel}
            </span>
          )}

          <div className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-rose-600 text-white shadow-xl ring-4 ring-white/85 transition-transform duration-300 group-hover:scale-110 group-hover:bg-rose-700">
              <FaPlay size={22} className="translate-x-0.5" />
            </span>
          </div>

          <div className="absolute bottom-3 left-4 right-4 text-white">
            <p className="text-sm sm:text-base font-extrabold leading-snug drop-shadow line-clamp-2">
              {title}
            </p>
          </div>
        </button>
      )}

      {(subtitle || streamNote) && (
        <div className="space-y-1 px-1">
          {subtitle && (
            <p className="text-xs sm:text-sm font-medium text-slate-700 leading-relaxed">
              {subtitle}
            </p>
          )}
          {streamNote && <p className="text-[11px] text-slate-500">{streamNote}</p>}
        </div>
      )}
    </div>
  );
}
