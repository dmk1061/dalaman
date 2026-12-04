import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaBookOpen,
  FaChevronRight,
  FaClipboardCheck,
  FaCompass,
  FaHome,
  FaPassport,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import YachtingPilotHub from '@/app/components/YachtingPilotHub';
import { buildPageMetadata } from '@/lib/seo';
import type { LocaleCode } from '@/lib/yachting-pilot';

interface PilotPageCopy {
  metaTitle: string;
  metaDescription: string;
  home: string;
  yachtingCrumb: string;
  pageCrumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  heroAlt: string;
  btnSources: string;
  btnFormalities: string;
  btnCheckIn: string;
  btnBackYachting: string;
}

const HERO_IMAGE = '/images/yachting-fleet/beneteau-oceanis.jpg';

const PAGE_COPY: Record<LocaleCode, PilotPageCopy> = {
  ru: {
    metaTitle:
      'Официальные лоции, карты, формальности Турции (Transitlog, Mavi Kart) и Check-in шкипера | Датча — Каш',
    metaDescription:
      'Справочник первоисточников для яхтсменов в Турции (SHOD, Garmin/Navionics, Imray Heikell Pilot, Navily, MGM, Sahil Güvenlik), правила Mavi Kart и Transitlog, выход в Грецию и интерактивный чек-лист Check-in из 24 пунктов. Не для навигации.',
    home: 'Главная',
    yachtingCrumb: 'Яхтинг и морские прогулки',
    pageCrumb: 'Лоции, формальности и Check-in',
    eyebrow: 'УРОВЕНЬ 2 • ПЕРВОИСТОЧНИКИ ШКИПЕРА (НЕ ДЛЯ НАВИГАЦИИ)',
    h1: 'Официальные лоции, карты, законы Турции и интерактивный Check-in шкипера',
    lead: 'Без выдуманных ИИ глубин и опасных курсов: прямые ссылки на государственную гидрографию SHOD, Imray Heikell Pilot, Navily и погоду, плюс правила Mavi Kart / Transitlog и чек-лист приёмки лодки.',
    heroAlt: 'Парусная яхта Beneteau Oceanis на фоне прибрежных холмов при планировании перехода',
    btnSources: '12 официальных источников',
    btnFormalities: 'Transitlog, Mavi Kart и Греция',
    btnCheckIn: 'Чек-лист Check-in (24 пункта)',
    btnBackYachting: 'К 3D-карте марин',
  },
  en: {
    metaTitle:
      'Official Turkish Pilot Sources, Formalities (Transitlog, Mavi Kart) & Skipper Check-In | Dalaman',
    metaDescription:
      'Curated primary sources for Turkish cruising (SHOD Navy charts, Imray Heikell Pilot & updates, Navily, MGM Marine, POSEIDON, Sahil Güvenlik), Mavi Kart / Greece rules & 24-point charter check-in checklist. Not for navigation.',
    home: 'Home',
    yachtingCrumb: 'Yachting & Boating',
    pageCrumb: 'Pilot Sources, Rules & Check-In',
    eyebrow: 'LEVEL 2 • SKIPPER PRIMARY SOURCES (NOT FOR NAVIGATION)',
    h1: 'Official Pilot Resources, Turkish Formalities & 24-Point Yacht Check-In',
    lead: 'No AI-invented depths or waypoint tracks: direct links to SHOD hydrography, Imray Heikell supplements, Navily & marine weather models, plus Mavi Kart / Transitlog rules and a dockside inspection checklist.',
    heroAlt: 'Beneteau Oceanis cruising yacht sailing near scenic coastal hills',
    btnSources: '12 Primary Sources',
    btnFormalities: 'Transitlog, Mavi Kart & Greece',
    btnCheckIn: '24-Point Check-In Tool',
    btnBackYachting: 'Back to 3D Marina Map',
  },
  de: {
    metaTitle:
      'Offizielle Revier-Quellen Türkei, Transitlog, Mavi Kart & Check-in-Liste | Dalaman Guide',
    metaDescription:
      'Geprüfte Primärquellen für Segler in der Türkei (SHOD Seekarten, Imray Heikell Pilot & Updates, Navily, MGM, POSEIDON, Küstenwache), Mavi Kart / Griechenland-Regeln & 24-Punkte-Checkliste. Nicht für Navigation.',
    home: 'Startseite',
    yachtingCrumb: 'Yachting & Bootsfahrten',
    pageCrumb: 'Revier-Quellen, Regeln & Check-in',
    eyebrow: 'EBENE 2 • PRIMÄRQUELLEN & RECHT (NICHT FÜR NAVIGATION)',
    h1: 'Amtliche Revier-Quellen, Mavi Kart & Charter-Checkliste für Skipper',
    lead: 'Keine erfundenen KI-Tiefen oder Kurse: direkte Links zu SHOD, Imray Heikell Pilot, Navily & Seewetter sowie alle Regeln zu Transitlog, DAU/Mavi Kart und 24-Punkte-Steg-Check.',
    heroAlt: 'Beneteau Oceanis Segelyacht unter Segeln vor der türkischen Küste',
    btnSources: '12 Primärquellen',
    btnFormalities: 'Transitlog, Mavi Kart & Zoll',
    btnCheckIn: 'Check-in-Liste (24 Punkte)',
    btnBackYachting: 'Zurück zur 3D-Marina-Karte',
  },
  tr: {
    metaTitle:
      'Resmî Harita & Kılavuz Kaynakları, Mavi Kart, Transitlog ve Tekne Check-in Rehberi | Dalaman',
    metaDescription:
      'Türk suları için doğrulanmış denizcilik kaynakları (SHOD, Garmin/Navionics, Imray Heikell Pilot ekleri, Navily, MGM, POSEIDON, Sahil Güvenlik), Mavi Kart / DAU kuralları ve 24 maddelik Check-in listesi. Seyir amaçlı değildir.',
    home: 'Ana Sayfa',
    yachtingCrumb: 'Yatçılık ve Mavi Yolculuk',
    pageCrumb: 'Kılavuzlar, Kurallar & Check-in',
    eyebrow: 'SEVİYE 2 • RESMÎ KAYNAKLAR (SEYİR AMAÇLI DEĞİLDİR)',
    h1: 'Resmî Kılavuz Kaynakları, Denizcilik Prosedürleri ve 24 Maddelik Check-in',
    lead: 'Yapay zekâ üretimi uydurma derinlik veya rota yok: doğrudan SHOD hidrografi, Imray Heikell güncellemeleri, Navily ve meteoroloji portallarına bağlantılar ile Mavi Kart ve tekne teslim alma listesi.',
    heroAlt: 'Kıyı tepeleri önünde yelken açmış Beneteau Oceanis yat',
    btnSources: '12 Resmî Kaynak',
    btnFormalities: 'Transitlog, Mavi Kart & Yunanistan',
    btnCheckIn: '24 Maddelik Check-in',
    btnBackYachting: '3D Marina Haritasına Dön',
  },
};

function resolveLocale(rawLocale?: string): LocaleCode {
  return ['ru', 'en', 'de', 'tr'].includes(rawLocale || '') ? (rawLocale as LocaleCode) : 'en';
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const activeLocale = resolveLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];
  return buildPageMetadata({
    locale: activeLocale,
    pathname: '/yachting/pilot',
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: HERO_IMAGE,
  });
}

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ru' }, { locale: 'de' }, { locale: 'tr' }];
}

export default function YachtingPilotPage({ params }: { params: { locale: string } }) {
  const activeLocale = resolveLocale(params.locale);
  const copy = PAGE_COPY[activeLocale];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      <Header locale={activeLocale} />

      <main className="flex-grow">
        <section className="relative min-h-[330px] sm:min-h-[370px] flex items-center overflow-hidden">
          <Image
            src={HERO_IMAGE}
            alt={copy.heroAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-900/70 to-slate-950/90" />

          <div className="relative z-10 portal-container py-12 md:py-16">
            <nav
              aria-label="Breadcrumb"
              className="inline-flex flex-wrap items-center gap-2 text-xs font-semibold text-white/85 bg-slate-900/55 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 mb-5"
            >
              <Link
                href={`/${activeLocale}`}
                className="hover:text-sky-300 inline-flex items-center gap-1.5 transition-colors"
              >
                <FaHome size={11} className="text-sky-300" />
                <span>{copy.home}</span>
              </Link>
              <FaChevronRight size={9} className="text-white/40" />
              <Link
                href={`/${activeLocale}/yachting`}
                className="hover:text-sky-300 transition-colors"
              >
                {copy.yachtingCrumb}
              </Link>
              <FaChevronRight size={9} className="text-white/40" />
              <span className="text-white font-bold">{copy.pageCrumb}</span>
            </nav>

            <span className="block text-amber-300 font-bold text-xs uppercase tracking-widest mb-2.5">
              {copy.eyebrow}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight max-w-4xl leading-tight mb-4 drop-shadow">
              {copy.h1}
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-slate-100/95 max-w-3xl font-medium leading-relaxed mb-7">
              {copy.lead}
            </p>

            <div className="flex flex-wrap gap-2.5">
              <a
                href="#official-sources"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-extrabold tracking-wide transition-colors shadow-lg shadow-sky-600/30"
              >
                <FaBookOpen size={12} />
                <span>{copy.btnSources}</span>
              </a>
              <a
                href="#formalities"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/65 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaPassport size={12} className="text-indigo-300" />
                <span>{copy.btnFormalities}</span>
              </a>
              <a
                href="#checkin-checklist"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/65 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaClipboardCheck size={12} className="text-emerald-300" />
                <span>{copy.btnCheckIn}</span>
              </a>
              <Link
                href={`/${activeLocale}/yachting`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/65 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaCompass size={12} className="text-cyan-300" />
                <span>{copy.btnBackYachting}</span>
              </Link>
            </div>
          </div>
        </section>

        <YachtingPilotHub locale={activeLocale} />
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
