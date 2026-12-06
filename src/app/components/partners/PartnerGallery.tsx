'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import {
  FaCamera,
  FaChevronDown,
  FaChevronLeft,
  FaChevronRight,
  FaChevronUp,
  FaExpand,
  FaTimes,
} from 'react-icons/fa';
import type {
  LocaleCode,
  PartnerGalleryCategory,
  PartnerGalleryItem,
} from '@/lib/partners/types';

interface PartnerGalleryProps {
  locale: LocaleCode;
  items: PartnerGalleryItem[];
  eyebrow?: string;
  title?: string;
  subtitle?: string;
}

const INITIAL_VISIBLE_COUNT = 6;

const GALLERY_UI: Record<
  LocaleCode,
  {
    defaultEyebrow: string;
    defaultTitle: string;
    defaultSubtitle: string;
    allTab: string;
    categories: Record<PartnerGalleryCategory, string>;
    openPhoto: string;
    showAll: string;
    collapse: string;
    close: string;
    prev: string;
    next: string;
  }
> = {
  ru: {
    defaultEyebrow: 'ФОТОГАЛЕРЕЯ С БОРТА',
    defaultTitle: 'Фотографии судна и отдыха на воде',
    defaultSubtitle:
      'Показаны основные кадры — при желании раскройте всю серию или нажмите на фото для просмотра в полном размере.',
    allTab: 'Все',
    categories: {
      exterior: 'Судно снаружи',
      deck: 'Палубы',
      cabins: 'Каюты',
      dining: 'Стол и обеды',
      interior: 'Салон и душ',
    },
    openPhoto: 'Увеличить фото',
    showAll: 'Показать все фото',
    collapse: 'Свернуть до 6 фото',
    close: 'Закрыть',
    prev: 'Предыдущее фото',
    next: 'Следующее фото',
  },
  en: {
    defaultEyebrow: 'ONBOARD GALLERY',
    defaultTitle: 'Vessel & Onboard Photos',
    defaultSubtitle:
      'Showing top highlights first—expand all photos below or click any image for full-screen view.',
    allTab: 'All',
    categories: {
      exterior: 'Exterior',
      deck: 'Decks',
      cabins: 'Cabins',
      dining: 'Dining',
      interior: 'Saloon & Bath',
    },
    openPhoto: 'Expand photo',
    showAll: 'Show all photos',
    collapse: 'Show 6 photos',
    close: 'Close',
    prev: 'Previous photo',
    next: 'Next photo',
  },
  de: {
    defaultEyebrow: 'BORDGALERIE',
    defaultTitle: 'Schiffs- & Bordfotos',
    defaultSubtitle:
      'Zuerst die wichtigsten Eindrücke – alle weiteren Fotos lassen sich per Klick ausklappen oder vergrößern.',
    allTab: 'Alle',
    categories: {
      exterior: 'Außenansicht',
      deck: 'Decks',
      cabins: 'Kabinen',
      dining: 'Essen & Tisch',
      interior: 'Salon & Bad',
    },
    openPhoto: 'Foto vergrößern',
    showAll: 'Alle Fotos anzeigen',
    collapse: 'Weniger anzeigen',
    close: 'Schließen',
    prev: 'Vorheriges Foto',
    next: 'Nächstes Foto',
  },
  tr: {
    defaultEyebrow: 'TEKNE GALERİSİ',
    defaultTitle: 'Tekne ve Seyir Fotoğrafları',
    defaultSubtitle:
      'Öne çıkan kareler listelenmiştir — tüm fotoğrafları açabilir veya büyütmek için üzerine tıklayabilirsiniz.',
    allTab: 'Tümü',
    categories: {
      exterior: 'Dış Görünüm',
      deck: 'Güverteler',
      cabins: 'Kabinler',
      dining: 'Yemek & Masa',
      interior: 'Salon & Banyo',
    },
    openPhoto: 'Fotoğrafı büyüt',
    showAll: 'Tüm fotoğrafları göster',
    collapse: '6 fotoğraf göster',
    close: 'Kapat',
    prev: 'Önceki fotoğraf',
    next: 'Sonraki fotoğraf',
  },
};

export default function PartnerGallery({
  locale,
  items,
  eyebrow,
  title,
  subtitle,
}: PartnerGalleryProps) {
  const ui = GALLERY_UI[locale];
  const [activeCategory, setActiveCategory] = useState<'all' | PartnerGalleryCategory>('all');
  const [expanded, setExpanded] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const availableCategories = useMemo(() => {
    const present = new Set(items.map((item) => item.category));
    return (['exterior', 'deck', 'cabins', 'dining', 'interior'] as PartnerGalleryCategory[]).filter(
      (cat) => present.has(cat)
    );
  }, [items]);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return items;
    return items.filter((item) => item.category === activeCategory);
  }, [items, activeCategory]);

  const visibleItems = useMemo(() => {
    if (expanded || activeCategory !== 'all') return filteredItems;
    return filteredItems.slice(0, INITIAL_VISIBLE_COUNT);
  }, [filteredItems, expanded, activeCategory]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIdx, filteredItems.length]);

  const activeLightboxItem =
    lightboxIdx !== null && filteredItems[lightboxIdx] ? filteredItems[lightboxIdx] : null;

  return (
    <section
      id="gallery"
      className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8 space-y-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="max-w-3xl space-y-1.5">
          <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-widest text-cyan-700">
            <FaCamera size={12} />
            <span>{eyebrow || ui.defaultEyebrow}</span>
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {title || ui.defaultTitle}
          </h2>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed">
            {subtitle || ui.defaultSubtitle}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setActiveCategory('all');
              setLightboxIdx(null);
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-colors ${
              activeCategory === 'all'
                ? 'bg-cyan-700 border-cyan-700 text-white shadow-sm'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-cyan-400'
            }`}
          >
            {ui.allTab} ({items.length})
          </button>
          {availableCategories.map((cat) => {
            const count = items.filter((i) => i.category === cat).length;
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIdx(null);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-colors ${
                  active
                    ? 'bg-cyan-700 border-cyan-700 text-white shadow-sm'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-cyan-400'
                }`}
              >
                {ui.categories[cat]} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Clean Bright Photo Grid (no dark overlays over photos) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {visibleItems.map((item, idx) => (
          <button
            key={item.src}
            type="button"
            onClick={() => setLightboxIdx(idx)}
            aria-label={`${ui.openPhoto}: ${item.caption[locale]}`}
            className="group rounded-2xl border border-slate-200 bg-white overflow-hidden text-left shadow-sm hover:border-cyan-400 transition-all focus:outline-none focus:ring-2 focus:ring-cyan-500 flex flex-col"
          >
            <div className="relative aspect-[3/2] w-full bg-sky-50 overflow-hidden">
              <Image
                src={item.src}
                alt={item.alt[locale]}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-cyan-800 border border-cyan-200 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                <FaExpand size={11} />
              </span>
            </div>
            <div className="p-3.5 bg-white space-y-1 flex-grow">
              <span className="inline-block px-2 py-0.5 rounded-md bg-cyan-50 border border-cyan-100 text-[10px] font-extrabold uppercase tracking-wider text-cyan-800">
                {ui.categories[item.category]}
              </span>
              <p className="text-xs sm:text-sm font-bold text-slate-800 leading-snug">
                {item.caption[locale]}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Show All / Collapse Toggle */}
      {activeCategory === 'all' && filteredItems.length > INITIAL_VISIBLE_COUNT && (
        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-50 hover:bg-cyan-50 border border-cyan-200 text-cyan-900 text-xs font-extrabold transition-colors"
          >
            {expanded ? <FaChevronUp size={11} /> : <FaChevronDown size={11} />}
            <span>
              {expanded ? ui.collapse : `${ui.showAll} (${filteredItems.length})`}
            </span>
          </button>
        </div>
      )}

      {/* Sea-Teal Translucent Lightbox (not darker than cyan-700) */}
      {activeLightboxItem && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-cyan-700/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="flex items-center justify-between text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-xs sm:text-sm font-extrabold text-cyan-50">
              {lightboxIdx + 1} / {filteredItems.length} •{' '}
              {ui.categories[activeLightboxItem.category]}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label={ui.close}
              className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
            >
              <FaTimes size={16} />
            </button>
          </div>

          <div
            className="relative flex-grow my-4 flex items-center justify-center max-w-6xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setLightboxIdx(
                  (lightboxIdx - 1 + filteredItems.length) % filteredItems.length
                )
              }
              aria-label={ui.prev}
              className="absolute left-2 sm:left-4 z-10 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-cyan-800 border border-cyan-200 shadow-md flex items-center justify-center transition-colors"
            >
              <FaChevronLeft size={15} />
            </button>

            <div className="relative w-full h-[65vh] sm:h-[75vh]">
              <Image
                src={activeLightboxItem.src}
                alt={activeLightboxItem.alt[locale]}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>

            <button
              type="button"
              onClick={() => setLightboxIdx((lightboxIdx + 1) % filteredItems.length)}
              aria-label={ui.next}
              className="absolute right-2 sm:right-4 z-10 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-cyan-800 border border-cyan-200 shadow-md flex items-center justify-center transition-colors"
            >
              <FaChevronRight size={15} />
            </button>
          </div>

          <div
            className="text-center max-w-3xl mx-auto text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-sm sm:text-base font-bold">
              {activeLightboxItem.caption[locale]}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
