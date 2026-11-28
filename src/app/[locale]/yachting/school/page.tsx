import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaBroadcastTower,
  FaChevronRight,
  FaCompass,
  FaGraduationCap,
  FaHome,
  FaLightbulb,
  FaWind,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import YachtingSchoolHub from '@/app/components/YachtingSchoolHub';
import { buildPageMetadata } from '@/lib/seo';
import type { LocaleCode } from '@/lib/yachting-school';

interface SchoolPageCopy {
  metaTitle: string;
  metaDescription: string;
  home: string;
  yachtingCrumb: string;
  pageCrumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  heroAlt: string;
  btnColreg: string;
  btnLights: string;
  btnVhf: string;
  btnBeaufort: string;
  btnQuiz: string;
  btnBackYachting: string;
}

const HERO_IMAGE = '/images/yachting-fleet/jeanneau-sun-odyssey.jpg';

const PAGE_COPY: Record<LocaleCode, SchoolPageCopy> = {
  ru: {
    metaTitle:
      'Шпаргалка курсанта IYT / RYA: COLREGs-72, огни и знаки, IALA-A, VHF радиосвязь, шкала Бофорта и узлы',
    metaDescription:
      'Интерактивный справочник-тренажёр для курсантов яхтенных школ (Bareboat / Day Skipper): правила расхождения МППСС-72, ночные огни и дневные фигуры, буи Турции (IALA Region A), радио-скрипты MAYDAY/PAN-PAN/Марина, шкала Бофорта 0–12, 7 узлов и мини-экзамен на 12 вопросов.',
    home: 'Главная',
    yachtingCrumb: 'Яхтинг и морские прогулки',
    pageCrumb: 'Шпаргалка курсанта IYT / RYA',
    eyebrow: 'УРОВЕНЬ 2 • ПОДГОТОВКА ШКИПЕРА (IYT / RYA)',
    h1: 'Шпаргалка курсанта: COLREGs-72, огни, буи IALA-A, VHF-скрипты, Бофорт и узлы',
    lead: 'Всё необходимое для подготовки к экзаменам Bareboat / Day Skipper и быстрого повторения на берегу: правила расхождения судов, ночные огни, английский радиообмен и тест на 12 вопросов.',
    heroAlt: 'Парусная яхта Jeanneau Sun Odyssey идёт под полными парусами в море',
    btnColreg: 'Правила COLREGs',
    btnLights: 'Огни и IALA-A',
    btnVhf: 'VHF и алфавит НАТО',
    btnBeaufort: 'Бофорт и 7 узлов',
    btnQuiz: 'Тест (12 вопросов)',
    btnBackYachting: 'К 3D-карте марин',
  },
  en: {
    metaTitle:
      'Skipper Cheat Sheet (IYT / RYA): COLREGs-72, Lights, IALA-A, VHF Scripts, Beaufort & Knots',
    metaDescription:
      'Interactive IYT Bareboat / RYA Day Skipper study guide: COLREGs-72 steering rules, night lights & day shapes, IALA Region A marks, verbatim MAYDAY/PAN-PAN/marina VHF scripts, Beaufort 0–12, 7 knots & 12-question mini-exam.',
    home: 'Home',
    yachtingCrumb: 'Yachting & Boating',
    pageCrumb: 'IYT / RYA Study Sheet',
    eyebrow: 'LEVEL 2 • SKIPPER EXAM PREP (IYT / RYA)',
    h1: 'Skipper Study Sheet: COLREGs-72, Night Lights, IALA-A, VHF Radio & Knots',
    lead: 'High-yield international conventions for Bareboat & Day Skipper prep: stand-on/give-way rules, visual light arrays, verbatim English VHF scripts, Beaufort reefing guide and a 12-question exam quiz.',
    heroAlt: 'Jeanneau Sun Odyssey cruising yacht sailing under crisp winds',
    btnColreg: 'COLREGs Rules',
    btnLights: 'Lights & IALA-A',
    btnVhf: 'VHF & NATO',
    btnBeaufort: 'Beaufort & Knots',
    btnQuiz: '12-Question Quiz',
    btnBackYachting: 'Back to 3D Map',
  },
  de: {
    metaTitle:
      'Segelschul-Spickzettel (IYT / RYA / SKS): KVR, Lichter, IALA-A, UKW-Funk, Beaufort & Knoten',
    metaDescription:
      'Interaktiver Lern-Leitfaden für Skipper-Prüfungen: KVR-Ausweichregeln, Nachtlichter & Signalkörper, IALA Region A Tonnen, englische UKW-Funksprüche (MAYDAY/PAN-PAN/Marina), Beaufort-Skala, 7 Knoten & 12 Prüfungsfragen.',
    home: 'Startseite',
    yachtingCrumb: 'Yachting & Bootsfahrten',
    pageCrumb: 'Segelschul-Spickzettel',
    eyebrow: 'EBENE 2 • PRÜFUNGSWISSEN (IYT / RYA / SKS)',
    h1: 'Skipper-Spickzettel: KVR, Lichterbilder, IALA-A, UKW-Funk, Beaufort & Knoten',
    lead: 'Kompaktes Nachschlagewerk für die Skipper-Theorie: Ausweichregeln, visuelle Lichter-Karten, Funktexte für türkische Marinas, Seemannsknoten und 12 Testfragen.',
    heroAlt: 'Jeanneau Sun Odyssey Segelyacht unter vollen Segeln',
    btnColreg: 'KVR-Regeln',
    btnLights: 'Lichter & IALA-A',
    btnVhf: 'UKW-Funk & NATO',
    btnBeaufort: 'Beaufort & Knoten',
    btnQuiz: 'Prüfungstest (12)',
    btnBackYachting: 'Zurück zur 3D-Karte',
  },
  tr: {
    metaTitle:
      'Yelken Okulu Özet Notları (IYT / RYA / ADB): COLREG-72, Fenerler, IALA-A, VHF Telsiz & Bağlar',
    metaDescription:
      'Bareboat / Day Skipper ve ADB adayları için etkileşimli çalışma rehberi: COLREG yol hakkı kuralları, gece fenerleri, Türkiye IALA Bölge A şamandıraları, İngilizce VHF çağrıları, Beaufort 0–12, 7 denizci bağı ve 12 soruluk sınav.',
    home: 'Ana Sayfa',
    yachtingCrumb: 'Yatçılık ve Mavi Yolculuk',
    pageCrumb: 'Yelken Okulu Özet Notları',
    eyebrow: 'SEVİYE 2 • KAPTANLIK SINAV HAZIRLIĞI (IYT / RYA)',
    h1: 'Kaptan Adayı Özet Rehberi: COLREG-72, Fenerler, IALA-A, VHF Telsiz ve Bağlar',
    lead: 'Sınavlara hazırlık ve pratik tekrar için temel denizcilik kuralları: yol hakkı, gece fener dizilimleri, marinalar için İngilizce VHF konuşma metinleri, Beaufort ve 12 soruluk test.',
    heroAlt: 'Denizde tam yelken seyreden Jeanneau Sun Odyssey yat',
    btnColreg: 'COLREG Kuralları',
    btnLights: 'Fenerler & IALA-A',
    btnVhf: 'VHF & NATO',
    btnBeaufort: 'Beaufort & Bağlar',
    btnQuiz: '12 Soruluk Test',
    btnBackYachting: '3D Haritaya Dön',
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
    pathname: '/yachting/school',
    title: copy.metaTitle,
    description: copy.metaDescription,
    image: HERO_IMAGE,
  });
}

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ru' }, { locale: 'de' }, { locale: 'tr' }];
}

export default function YachtingSchoolPage({ params }: { params: { locale: string } }) {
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

            <span className="block text-indigo-300 font-bold text-xs uppercase tracking-widest mb-2.5">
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
                href="#colregs"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-extrabold tracking-wide transition-colors shadow-lg shadow-sky-600/30"
              >
                <FaCompass size={12} />
                <span>{copy.btnColreg}</span>
              </a>
              <a
                href="#lights-iala"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/65 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaLightbulb size={12} className="text-amber-300" />
                <span>{copy.btnLights}</span>
              </a>
              <a
                href="#vhf-radio"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/65 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaBroadcastTower size={12} className="text-rose-300" />
                <span>{copy.btnVhf}</span>
              </a>
              <a
                href="#beaufort-knots"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/65 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaWind size={12} className="text-cyan-300" />
                <span>{copy.btnBeaufort}</span>
              </a>
              <a
                href="#exam-quiz"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-extrabold tracking-wide transition-colors"
              >
                <FaGraduationCap size={12} />
                <span>{copy.btnQuiz}</span>
              </a>
              <Link
                href={`/${activeLocale}/yachting`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/65 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <span>{copy.btnBackYachting}</span>
              </Link>
            </div>
          </div>
        </section>

        <YachtingSchoolHub locale={activeLocale} />
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
