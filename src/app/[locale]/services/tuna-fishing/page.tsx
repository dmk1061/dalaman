import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaAnchor,
  FaArrowRight,
  FaCheckCircle,
  FaChevronRight,
  FaCompass,
  FaEnvelope,
  FaExternalLinkAlt,
  FaFish,
  FaHandshake,
  FaHome,
  FaMapMarkerAlt,
  FaShieldAlt,
  FaWater,
} from 'react-icons/fa';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import LeadRequestForm from '@/app/components/LeadRequestForm';
import {
  AFFILIATE_LINK_REL,
  getGetYourGuideUrl,
  getSputnik8Url,
} from '@/lib/affiliates';
import { buildPageMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/site-config';

type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

function resolveLocale(raw?: string): LocaleCode {
  if (raw === 'ru' || raw === 'en' || raw === 'de' || raw === 'tr') return raw;
  return 'en';
}

const HERO_IMAGE = '/images/islands-bays/gemiler-island.jpg';

interface SpeciesCard {
  id: string;
  image: string;
  latin: string;
  name: Record<LocaleCode, string>;
  seasonBadge: Record<LocaleCode, string>;
  description: Record<LocaleCode, string>;
}

const SPECIES_LIST: SpeciesCard[] = [
  {
    id: 'bluefin-tuna',
    image: '/images/fish/thunnus-thynnus.jpg',
    latin: 'Thunnus thynnus',
    name: {
      ru: 'Синепёрый тунец (Orkinos)',
      en: 'Atlantic Bluefin Tuna',
      de: 'Blauflossen-Thunfisch (Bluefin)',
      tr: 'Mavi Yüzgeçli Orkinos',
    },
    seasonBadge: {
      ru: 'ICCAT: 15 июн – 15 окт · мин. 115 см',
      en: 'ICCAT Window: Jun 15 – Oct 15 · min 115 cm',
      de: 'ICCAT-Fenster: 15. Jun – 15. Okt · min. 115 cm',
      tr: 'ICCAT: 15 Haz – 15 Eki · min. 115 cm',
    },
    description: {
      ru: 'Главная цель глубоководных выходов в районе Измира: дикие особи подходят к морским садкам акваферм вслед за кормовой рыбой.',
      en: 'The flagship offshore predator off İzmir: wild giants congregate near marine aquaculture cages following baitfish schools.',
      de: 'Der König der Ägäis vor Izmir: Wilde Exemplare sammeln sich außerhalb der Schutzzonen rund um Thunfisch-Farmen.',
      tr: 'İzmir açıklarında orkinos çiftlikleri çevresine yem balıklarının peşinden yaklaşan dev göçmen avcı.',
    },
  },
  {
    id: 'amberjack',
    image: '/images/fish/seriola-dumerili.jpg',
    latin: 'Seriola dumerili',
    name: {
      ru: 'Амберджек / Желтохвост (Akya)',
      en: 'Greater Amberjack (Akya)',
      de: 'Große Bernsteinmakrele (Akya)',
      tr: 'Akya / Sarıkuyruk',
    },
    seasonBadge: {
      ru: 'Май – Ноябрь · джиг и троллинг',
      en: 'May – Nov · jigging & live bait',
      de: 'Mai – Nov · Jigging & Trolling',
      tr: 'Mayıs – Kasım · jig ve canlı yem',
    },
    description: {
      ru: 'Мощный пелагический боец весом 10–35 кг на глубоких подводных банках у Измира, Гёджека, Фетхие и Каша.',
      en: 'Hard-fighting 10–35 kg reef and drop-off predator targeted off İzmir as well as Göcek, Fethiye, and Kaş.',
      de: 'Kampfstarker 10–35 kg Raubfisch an tiefen Steilwänden vor Izmir sowie rund um Göcek, Fethiye und Kaş.',
      tr: 'Hem İzmir açıklarında hem de Fethiye–Kaş derin sularında yakalanan güçlü sportif av balığı.',
    },
  },
  {
    id: 'mahi-mahi',
    image: '/images/fish/coryphaena-hippurus.jpg',
    latin: 'Coryphaena hippurus',
    name: {
      ru: 'Махи-махи / Корифена (Lambuka)',
      en: 'Mahi-Mahi / Dorado (Lambuka)',
      de: 'Goldmakrele / Mahi-Mahi',
      tr: 'Lambuka',
    },
    seasonBadge: {
      ru: 'Конец лета – Ноябрь · открытое море',
      en: 'Late Summer – Nov · pelagic waters',
      de: 'Spätsommer – Nov · Freiwasser',
      tr: 'Yaz Sonu – Kasım · açık deniz',
    },
    description: {
      ru: 'Стремительный хищник открытых вод с яркой сине-золотой окраской — частая цель скоростного троллинга.',
      en: 'Fast-striking, acrobatic blue-and-gold open-water predator caught regularly on coastal trolling lines.',
      de: 'Pfeilschneller, farbenprächtiger Freiwasserjäger beim schnellen Schleppfischen vor der Küste.',
      tr: 'Açık deniz sırtı avlarının en renkli ve akrobatik göçmen türlerinden biri.',
    },
  },
  {
    id: 'bonito',
    image: '/images/fish/sarda-sarda.jpg',
    latin: 'Sarda sarda',
    name: {
      ru: 'Пеламида / Бонито (Palamut)',
      en: 'Atlantic Bonito (Palamut)',
      de: 'Atlantischer Bonito (Palamut)',
      tr: 'Palamut',
    },
    seasonBadge: {
      ru: 'Август – Ноябрь · прибрежный троллинг',
      en: 'Aug – Nov · coastal trolling',
      de: 'Aug – Nov · Küstentrolling',
      tr: 'Ağustos – Kasım · kıyı sırtısı',
    },
    description: {
      ru: 'Динамичная стайная рыба семейства скумбриевых, доступная на коротких морских выходах прямо от побережья Муглы.',
      en: 'Fast schooling mini-tuna accessible on half-day coastal trolling charters right out of Dalaman, Göcek, and Fethiye.',
      de: 'Schneller Schwarmfisch aus der Thunfischfamilie — ideal für Halbtages-Ausfahrten direkt ab Fethiye oder Göcek.',
      tr: 'Dalaman, Göcek ve Fethiye açıklarından yarım günlük turlarda sıkça hedeflenen göç balığı.',
    },
  },
];

interface PageCopy {
  metaTitle: string;
  metaDescription: string;
  home: string;
  servicesCrumb: string;
  pageCrumb: string;
  eyebrow: string;
  h1: string;
  lead: string;
  heroAlt: string;
  kpiLoc: string;
  kpiFarms: string;
  kpiDiving: string;
  kpiPartner: string;
  btnFarms: string;
  btnDiving: string;
  btnSpecies: string;
  btnRules: string;
  btnPartner: string;
  btnHub: string;

  farmsEyebrow: string;
  farmsTitle: string;
  farmsCard1Title: string;
  farmsCard1Body: string;
  farmsCard2Title: string;
  farmsCard2Body: string;

  divingEyebrow: string;
  divingTitle: string;
  divingSubtitle: string;
  divingCards: {
    badge: string;
    title: string;
    spots: string;
    priceNote: string;
    resort: 'kas' | 'fethiye';
  }[];
  btnBookGyg: string;
  btnBookSputnik: string;
  divingEncyclopediaCta: string;

  speciesEyebrow: string;
  speciesTitle: string;
  speciesSubtitle: string;

  rulesEyebrow: string;
  rulesTitle: string;
  rules: { title: string; body: string }[];

  partnerBadge: string;
  partnerTitle: string;
  partnerBody: string;
  partnerBullets: string[];
  partnerEmailBtn: string;
  partnerEmailSubject: string;

  linksTitle: string;
  linksList: { href: string; label: string }[];
}

const COPY: Record<LocaleCode, PageCopy> = {
  ru: {
    metaTitle:
      'Морская рыбалка на тунца (Измир) и услуги дайвинга в Каше и Фетхие — партнёрский раздел',
    metaDescription:
      'Услуги морской рыбалки на синепёрого тунца в Измире у тунцовых ферм, погружения с аквалангом в Каше (Dakota C-47) и Фетхие (Афкуле), правила ICCAT 2026 и открытый слот для партнёров.',
    home: 'Главная',
    servicesCrumb: 'Услуги',
    pageCrumb: 'Рыбалка на тунца и дайвинг',
    eyebrow: 'УСЛУГИ НА МОРЕ И ПАРТНЁРСКАЯ ВИТРИНА • ИЗМИР — ФЕТХИЕ — КАШ',
    h1: 'Морская рыбалка на тунца (Измир) и услуги дайвинга',
    lead: 'Прикладной сервис-раздел под передачу профильным партнёрам. Здесь объединены два запроса туристов: выходы к тунцовым аквафермам под Измиром за диким синепёрым тунцом и погружения с дайв-центрами TSSF / PADI в Каше и Фетхие.',
    heroAlt: 'Спокойные воды Эгейского и Средиземного морей у острова Гемиле',
    kpiLoc: 'Тунец: Измир (Чешме / Алачаты)',
    kpiFarms: 'Дикий тунец у морских садков',
    kpiDiving: 'Дайвинг: Каш и Фетхие (TSSF)',
    kpiPartner: 'Раздел открыт для партнёров',
    btnFarms: 'Тунец в Измире',
    btnDiving: 'Услуги дайвинга (Каш / Фетхие)',
    btnSpecies: 'Трофеи',
    btnRules: 'Законы 2026',
    btnPartner: 'Стать партнёром',
    btnHub: 'Энциклопедия 16 спотов и 23 рыб →',

    farmsEyebrow: 'ОСОБЕННОСТЬ ЭГЕЙСКОГО РЕГИОНА',
    farmsTitle: 'Как устроена рыбалка и наблюдение за тунцом рядом с фермами в Измире',
    farmsCard1Title: 'Притяжение дикого тунца к садкам (Измир / Чешме / Карабурун)',
    farmsCard1Body:
      'На западном побережье Турции в районе Измира (Чешме, Алачаты, Карабурун, Сеферихисар) сосредоточены лицензированные морские аквафермы по доращиванию атлантического синепёрого тунца. Кормовые шлейфы и плотные косяки мелкой рыбы привлекают к наружному периметру садков крупного дикого тунца, амберджека и пеламиду. Лицензированные капитаны подходят к разрешённой зоне в открытом море, где за гигантами можно наблюдать под водой и выходить на спортивный лов или охоту строго по квотам.',
    farmsCard2Title: 'Дорога из Даламана и дневная рыбалка поближе',
    farmsCard2Body:
      'От аэропорта Даламан (DLM), Фетхие или Мармариса до портов Измира и полуострова Чешме — около 3,5–4,5 часов на автомобиле по современной скоростной трассе. Если нужен выход в море без дальней дороги прямо из Гёджека, Фетхие или Каша, в регионе популярна дневная рыбалка на амберджека, дорадо (махи-махи), барракуду и бонито.',

    divingEyebrow: 'УСЛУГИ ДАЙВИНГА • КАШ И ФЕТХИЕ',
    divingTitle: 'Погружения с дайв-центрами TSSF / PADI (новички и сертифицированные)',
    divingSubtitle:
      'Справочная карта спотов и 23 видов рыб находится в нашей энциклопедии, а здесь — форматы реальных погружений и площадки бронирования на сезон 2026.',
    divingCards: [
      {
        badge: 'СТОЛИЦА ДАЙВИНГА №1',
        title: 'Каш: рэк Dakota C-47, Каньон и черепахи',
        spots:
          'Прозрачность до 25–30 м, затонувший транспортник Dakota C-47 на 22–28 м, подводный танк и рифы с черепахами. Подходит и для пробного Intro Dive (6–10 м), и для опытных Open Water / Advanced.',
        priceNote: 'Ориентир 2026: Intro Dive с лодки ~€50–€65 · Курс PADI Open Water ~€330–€390',
        resort: 'kas',
      },
      {
        badge: 'МЯГКИЙ СТАРТ И ПЕЩЕРЫ',
        title: 'Фетхие и Мармарис: стена Афкуле и бухта Турецкая баня',
        spots:
          'Защищённая от волны бухта у острова Кызылада идеальна для первого погружения всей семьёй, а скальная арка и полуподводная пещера Афкуле — главный хит для сертифицированных дайверов.',
        priceNote: 'Ориентир 2026: 1–2 погружения с обедом с лодки ~€45–€65',
        resort: 'fethiye',
      },
    ],
    btnBookGyg: 'Смотреть дайв-туры (GetYourGuide)',
    btnBookSputnik: 'На русском (Sputnik8)',
    divingEncyclopediaCta: 'Открыть полную 3D-карту 16 дайв-спотов в энциклопедии →',

    speciesEyebrow: 'КЛЮЧЕВЫЕ ВИДЫ',
    speciesTitle: 'Кого наблюдают и ловят на морских выходах',
    speciesSubtitle:
      'Наглядные ориентиры по видам и сезонам Эгейского побережья (подробная энциклопедия на 23 вида — в нашем интерактивном разделе ниже).',

    rulesEyebrow: 'ЗАКОНОДАТЕЛЬСТВО ТУРЦИИ 2026',
    rulesTitle: 'Три обязательных правила перед выходом в море',
    rules: [
      {
        title: 'Окно квоты ICCAT: 15 июня — 15 октября',
        body: 'Вылов синепёрого тунца (Bluefin Tuna) жёстко квотируется: минимальная длина 115 см, требуется спецразрешение судна и электронный код e-BCD. Вне этого окна разрешены только наблюдение / фотосъёмка либо троллинг нелимитированных видов.',
      },
      {
        title: 'Подводная охота — только на задержке дыхания',
        body: 'По циркуляру Tebliğ № 6/2 подводная охота в Турции законна исключительно в светлое время суток и без аквалангов SCUBA (только фридайвинг), при наличии любительского удостоверения Amatör Balıkçı Belgesi.',
      },
      {
        title: 'Дистанция от садков и стандарт TSSF для дайвинга',
        body: 'Заходить внутрь охраняемого периметра тунцовых садков запрещено. Дайвинг с баллонами в Турции законно проводят только лицензированные центры с регистрацией TSSF и страховкой.',
      },
    ],

    partnerBadge: 'ПАРТНЁРСКАЯ ВИТРИНА · ГОТОВО К ПЕРЕДАЧЕ',
    partnerTitle: 'Ищем партнёров: капитанов на тунца (Измир) и дайв-центры (Каш / Фетхие)',
    partnerBody:
      'Сейчас эта страница работает как открытая информационная витрина. Если вы капитан катера, организатор выходов к аквафермам Измира на тунца или владелец лицензированного дайв-центра TSSF / PADI в Каше, Фетхие или Мармарисе — мы готовы передать вам профильные блоки под ключ.',
    partnerBullets: [
      'Размещение вашего флота, фотографий катеров, снаряжения и реальных трофеев',
      'Актуальное расписание выходов, сезонные цены и формат (рыбалка / дайвинг / наблюдение)',
      'Прямые контакты, WhatsApp и кнопки бронирования без лишних посредников',
      'Полная локализация на 4 языках (RU / EN / DE / TR) для аудитории всего портала dalaman.info',
    ],
    partnerEmailBtn: 'Написать по партнёрству на email редакции',
    partnerEmailSubject: 'Партнёрство: тунец / дайвинг (dalaman.info)',

    linksTitle: 'Уже доступно на сайте по морской теме:',
    linksList: [
      { href: '/diving-fishing', label: 'Энциклопедия: 16 дайв-спотов и 23 вида рыб' },
      { href: '/articles/diving-and-tuna-fishing', label: 'Подробный гид: квоты тунца и правила охоты' },
      { href: '/services/yacht-rental', label: 'Аренда яхт и гулет в Даламане' },
    ],
  },
  en: {
    metaTitle:
      'Deep-Sea Tuna Fishing (İzmir) & Diving Services (Kaş & Fethiye) — Partner Showcase',
    metaDescription:
      'Wild bluefin tuna charters near İzmir offshore cages plus TSSF/PADI scuba diving trips in Kaş (Dakota C-47) and Fethiye, ICCAT 2026 rules & open partner showcase.',
    home: 'Home',
    servicesCrumb: 'Services',
    pageCrumb: 'Tuna Fishing & Diving',
    eyebrow: 'MARINE CHARTERS & DIVING SERVICES · İZMİR — FETHİYE — KAŞ',
    h1: 'Deep-Sea Tuna Fishing (İzmir) & Scuba Diving Services',
    lead: 'Practical service showcase ready for specialized partners. Covers wild bluefin tuna encounters near licensed İzmir marine farms plus TSSF/PADI scuba charters in Turkey’s top diving centers (Kaş & Fethiye).',
    heroAlt: 'Open Aegean and Mediterranean coastline around Gemiler Island',
    kpiLoc: 'Tuna: İzmir (Çeşme / Alaçatı)',
    kpiFarms: 'Wild tuna near marine cages',
    kpiDiving: 'Scuba: Kaş & Fethiye (TSSF)',
    kpiPartner: 'Open for specialist partners',
    btnFarms: 'İzmir Tuna Farms',
    btnDiving: 'Diving Services (Kaş / Fethiye)',
    btnSpecies: 'Target Species',
    btnRules: '2026 Legal Rules',
    btnPartner: 'Claim Partner Slot',
    btnHub: '16 Spots & 23 Fish Encyclopedia →',

    farmsEyebrow: 'AEGEAN REGION INSIGHT',
    farmsTitle: 'Why Offshore Tuna Charters Focus Around İzmir’s Marine Farms',
    farmsCard1Title: 'Wild Bluefin Gathering Outside Sea Cages (Çeşme / Karaburun / Seferihisar)',
    farmsCard1Body:
      'Along Turkey’s western Aegean coast near İzmir, licensed aquaculture operators fatten Atlantic bluefin tuna in deep offshore cages. Natural baitfish shoals gather outside the farm perimeters, drawing large wild bluefin tuna, greater amberjack, and bonito. Certified skippers position safely outside restricted boundaries for legal wildlife viewing, sport fishing, or regulated hunting.',
    farmsCard2Title: 'Access From Dalaman & Local Day Charters',
    farmsCard2Body:
      'Driving from Dalaman Airport (DLM), Fethiye, or Marmaris to İzmir / Çeşme takes roughly 3.5–4.5 hours via modern highway. For travelers staying strictly along the Muğla coast (Göcek, Fethiye, Kaş), shorter half-day sport charters focus primarily on amberjack, mahi-mahi, and bonito.',

    divingEyebrow: 'SCUBA DIVING SERVICES • KAŞ & FETHİYE',
    divingTitle: 'Licensed TSSF / PADI Dive Trips (Intro Dives & Certified Wreck Dives)',
    divingSubtitle:
      'Browse all 16 dive site depths inside our Encyclopedia, or book guided scuba trips below.',
    divingCards: [
      {
        badge: '#1 TURKISH DIVING CAPITAL',
        title: 'Kaş: Dakota C-47 Wreck, Canyon & Turtle Reefs',
        spots:
          'Up to 30m visibility featuring the scuttled C-47 transport plane (22–28m), underwater tank, and loggerhead reef walls. Suitable for both first-time Intro Dives (6–10m) and certified divers.',
        priceNote: '2026 Benchmark: Boat Intro Dive ~€50–€65 · PADI Open Water ~€330–€390',
        resort: 'kas',
      },
      {
        badge: 'CALM BAYS & CAVERNS',
        title: 'Fethiye & Marmaris: Afkule Wall & Aquarium Bays',
        spots:
          'Sheltered crystal water off Kızılada Island ideal for family discovery dives, plus the semi-submerged cavern and dramatic drop-offs of Afkule for licensed divers.',
        priceNote: '2026 Benchmark: Half/Full-day boat dive with lunch ~€45–€65',
        resort: 'fethiye',
      },
    ],
    btnBookGyg: 'Browse Dives (GetYourGuide)',
    btnBookSputnik: 'Russian Groups (Sputnik8)',
    divingEncyclopediaCta: 'Explore all 16 Dive Spots in our Encyclopedia →',

    speciesEyebrow: 'KEY PELAGIC TARGETS',
    speciesTitle: 'Main Offshore Species in Aegean & Lycian Waters',
    speciesSubtitle:
      'Verified seasonal profiles — explore our interactive 23-species encyclopedia linked below for edibility and legal limits.',

    rulesEyebrow: 'TURKISH REGULATIONS 2026',
    rulesTitle: 'Three Mandatory Rules Before Leaving Port',
    rules: [
      {
        title: 'Strict ICCAT Quota Window: June 15 – October 15',
        body: 'Harvesting Atlantic Bluefin Tuna requires special vessel quota permits, e-BCD documentation, and a 115 cm minimum size. Outside June–October, trips focus on non-extractive observation or legal pelagic species.',
      },
      {
        title: 'Spearfishing Is Strictly Breath-Hold Only',
        body: 'Under Circular Tebliğ No. 6/2, underwater hunting is legal solely in daylight hours on freedive breath-hold (zero SCUBA tanks) with a valid Amatör Balıkçı Belgesi.',
      },
      {
        title: 'Farm Exclusion Buffer & TSSF Diving Permits',
        body: 'Vessels must never enter private aquaculture farm rings; recreational SCUBA operations require official Turkish Underwater Federation (TSSF) dive center licensing.',
      },
    ],

    partnerBadge: 'OPEN PARTNER SLOT · READY TO HAND OVER',
    partnerTitle: 'Seeking Tuna Captains (İzmir) & Licensed Dive Centers (Kaş / Fethiye)',
    partnerBody:
      'This page currently serves as a clean informational placeholder built for handover to specialized maritime captains off İzmir or licensed TSSF/PADI dive centers around Kaş, Fethiye, and Marmaris.',
    partnerBullets: [
      'Showcase your boats, real catch/dive photos, and equipment',
      'Publish live seasonal schedules, group/private pricing, and rules',
      'Direct WhatsApp, phone, and booking links with zero middleman clutter',
      'Published in 4 languages (EN, RU, DE, TR) across dalaman.info',
    ],
    partnerEmailBtn: 'Contact Editorial Team for Partnership',
    partnerEmailSubject: 'Tuna Fishing & Diving Partner Inquiry (dalaman.info)',

    linksTitle: 'Live Coastal Fishing & Marine Hubs:',
    linksList: [
      { href: '/diving-fishing', label: 'Encyclopedia: 16 Dive Spots & 23 Fish Species' },
      { href: '/articles/diving-and-tuna-fishing', label: 'Deep-Sea Quota & Spearfishing Guide' },
      { href: '/services/yacht-rental', label: 'Yacht & Gulet Charter Hub' },
    ],
  },
  de: {
    metaTitle:
      'Hochseeangeln auf Thunfisch (Izmir) & Tauchbasen (Kaş / Fethiye) — Partner-Showcase',
    metaDescription:
      'Offshore-Angeln rund um Thunfisch-Farmen vor Izmir sowie PADI/TSSF-Tauchgänge in Kaş (Dakota C-47) & Fethiye, ICCAT-Regeln 2026 und offener Partnerbereich.',
    home: 'Startseite',
    servicesCrumb: 'Services',
    pageCrumb: 'Thunfischangeln & Tauchen',
    eyebrow: 'MARINE SERVICES & PARTNER-BEREICH • IZMIR — FETHİYE — KAŞ',
    h1: 'Hochseeangeln auf Thunfisch (Izmir) & Tauchprogramme',
    lead: 'Praxis-Service-Seite zur Übergabe an spezialisierte Partner: wilde Blauflossen-Thunfische nahe den Farmen vor Izmir sowie TSSF-/PADI-Tauchgänge in Kaş und Fethiye.',
    heroAlt: 'Offenes Meer vor der Insel Gemiler an der türkischen Küste',
    kpiLoc: 'Thunfisch: Izmir (Çeşme / Alaçatı)',
    kpiFarms: 'Wilder Thunfisch nahe Käfigen',
    kpiDiving: 'Tauchen: Kaş & Fethiye (TSSF)',
    kpiPartner: 'Offen für lizenzierte Partner',
    btnFarms: 'Izmir & Farmen',
    btnDiving: 'Tauchangebote (Kaş / Fethiye)',
    btnSpecies: 'Zielfische',
    btnRules: 'Regeln 2026',
    btnPartner: 'Partner werden',
    btnHub: '16 Spots & 23 Fischarten →',

    farmsEyebrow: 'BESONDERHEIT DER ÄGÄIS',
    farmsTitle: 'Wie Thunfisch-Touren nahe den Farmen bei Izmir ablaufen',
    farmsCard1Title: 'Wilde Thunfische rund um Offshore-Käfige (Çeşme / Karaburun)',
    farmsCard1Body:
      'Vor der Küste von Izmir (Çeşme, Alaçatı, Karaburun) befinden sich lizenzierte Aquakultur-Anlagen für Blauflossen-Thunfisch. Futterfisch-Schwärme locken außerhalb der Schutzzonen regelmäßig große wilde Blauflossen-Thunfische und Amberjacks an — dort starten erfahrene Skipper Beobachtungs-, Angel- oder regulierte Touren.',
    farmsCard2Title: 'Anreise ab Dalaman & regionale Alternativen',
    farmsCard2Body:
      'Von Dalaman, Fethiye oder Marmaris erreicht man die Häfen von Izmir und Çeşme per Autobahn in rund 3,5–4,5 Stunden. Für kürzere Ausfahrten direkt ab Göcek, Fethiye oder Kaş stehen Amberjack, Goldmakrele (Mahi-Mahi) und Bonito im Fokus.',

    divingEyebrow: 'TAUCHBASEN • KAŞ & FETHİYE',
    divingTitle: 'Lizenzierte TSSF / PADI Tauchausfahrten (Schnuppertauchen & Wracks)',
    divingSubtitle:
      'Alle 16 Tauchplätze im Detail finden Sie im Lexikon — hier geht es direkt zu den Tauchprogrammen.',
    divingCards: [
      {
        badge: 'TAUCHHAUPTSTADT NR. 1',
        title: 'Kaş: Dakota C-47 Wrack, Canyon & Schildkröten',
        spots:
          'Bis zu 30 m Sichtweite zum versenkten Transportflugzeug Dakota C-47 (22–28 m), Canyon-Steilwände und Rifftouren für Anfänger (Intro Dive) sowie Open-Water-Taucher.',
        priceNote: 'Richtpreis 2026: Schnuppertauchgang Boot ~50–65 € · PADI Kurs ~330–390 €',
        resort: 'kas',
      },
      {
        badge: 'RUHIGE BUCHTEN & HÖHLEN',
        title: 'Fethiye & Marmaris: Afkule-Steilwand & Kızılada',
        spots:
          'Windgeschützte Bucht vor Kızılada ideal für Einsteiger & Familien sowie die beeindruckende Unterwasserhöhle Afkule für zertifizierte Taucher.',
        priceNote: 'Richtpreis 2026: Tauchtag vom Boot inkl. Mittagessen ~45–65 €',
        resort: 'fethiye',
      },
    ],
    btnBookGyg: 'Tauchtouren ansehen (GetYourGuide)',
    btnBookSputnik: 'Russische Gruppen (Sputnik8)',
    divingEncyclopediaCta: 'Alle 16 Tauchspots im Lexikon ansehen →',

    speciesEyebrow: 'ZIELARTEN',
    speciesTitle: 'Wichtige Raubfische der Ägäis und Lykiens',
    speciesSubtitle:
      'Alle 23 regionalen Fischarten inkl. Schutzstatus finden Sie in unserem großen Tauch- und Fischerei-Hub.',

    rulesEyebrow: 'TÜRKISCHES RECHT 2026',
    rulesTitle: 'Drei feste Regeln vor jeder Ausfahrt',
    rules: [
      {
        title: 'ICCAT-Saisonfenster: 15. Juni – 15. Oktober',
        body: 'Der Fang von Blauflossen-Thunfisch unterliegt strengen Quoten (e-BCD-Code, Mindestmaß 115 cm) und Spezialgenehmigungen.',
      },
      {
        title: 'Unterwasserjagd nur per Apnoe (ohne Pressluft)',
        body: 'Gemäß Runderlass Tebliğ Nr. 6/2 ausschließlich tagsüber beim Freitauchen mit gültigem Amateurschein (Amatör Balıkçı Belgesi).',
      },
      {
        title: 'Sicherheitsabstand & TSSF-Tauchzulassung',
        body: 'Sperrzonen um Farmen sind tabu; Gerätetauchen erfordert zwingend eine lizenzierte TSSF-Basis.',
      },
    ],

    partnerBadge: 'PARTNER-SLOT · BEREIT ZUR ÜBERNAHME',
    partnerTitle: 'Kapitäne (Izmir) & TSSF-Tauchbasen (Kaş / Fethiye) gesucht',
    partnerBody:
      'Diese Seite ist als Übergabe-Vorlage für spezialisierte Thunfisch-Skipper vor Izmir sowie lizenzierte Tauchbasen in Kaş, Fethiye und Marmaris konzipiert.',
    partnerBullets: [
      'Präsentation Ihrer Boote, Ausrüstung und echten Tourenfotos',
      'Eigene Saisonpreise, Kalender und direkte WhatsApp-/Telefon-Kontakte',
      'Sofortige Ausspielung in 4 Sprachen (DE, EN, RU, TR) auf dalaman.info',
    ],
    partnerEmailBtn: 'Redaktion für Partnerschaft schreiben',
    partnerEmailSubject: 'Partnerschaft Thunfischangeln & Tauchen (dalaman.info)',

    linksTitle: 'Bereits live auf dem Portal:',
    linksList: [
      { href: '/diving-fishing', label: 'Lexikon: 16 Spots & 23 Fischarten' },
      { href: '/articles/diving-and-tuna-fishing', label: 'Ratgeber: Quoten & Unterwasserjagd 2026' },
      { href: '/services/yacht-rental', label: 'Yacht- & Bootscharter ab Göcek/Fethiye' },
    ],
  },
  tr: {
    metaTitle:
      'İzmir Orkinos Avı ve Kaş / Fethiye Dalış Merkezleri — İş Ortağı Sayfası',
    metaDescription:
      'İzmir orkinos çiftlikleri çevresinde yabani orkinos gözlemi/avı, Kaş (Dakota C-47) ve Fethiye TSSF/PADI dalış hizmetleri, 2026 kuralları ve iş ortağı alanı.',
    home: 'Ana Sayfa',
    servicesCrumb: 'Hizmetler',
    pageCrumb: 'Orkinos Avı ve Dalış',
    eyebrow: 'DENİZ HİZMETLERİ VE İŞ ORTAĞI VİTRİNİ • İZMİR — FETHİYE — KAŞ',
    h1: 'İzmir’de Orkinos Avı ve Kaş / Fethiye Dalış Hizmetleri',
    lead: 'Alanın uzman kaptanlarına ve TSSF/PADI dalış merkezlerine devredilmek üzere hazırlanmış hizmet sayfası: İzmir açıklarındaki çiftlikler çevresinde yabani orkinos turları ile Kaş ve Fethiye dalış programları tek yerde.',
    heroAlt: 'Gemiler Adası açıklarında berrak Ege ve Akdeniz suları',
    kpiLoc: 'Orkinos: İzmir (Çeşme / Alaçatı)',
    kpiFarms: 'Çiftlik çevresinde yabani orkinos',
    kpiDiving: 'Dalış: Kaş ve Fethiye (TSSF)',
    kpiPartner: 'İş ortaklarına açık sayfa',
    btnFarms: 'İzmir Çiftlikleri',
    btnDiving: 'Dalış Hizmetleri (Kaş / Fethiye)',
    btnSpecies: 'Hedef Türler',
    btnRules: '2026 Kuralları',
    btnPartner: 'İş Ortağı Başvurusu',
    btnHub: '16 Nokta & 23 Balık Ansiklopedisi →',

    farmsEyebrow: 'EGE DENİZİ GERÇEĞİ',
    farmsTitle: 'İzmir’deki Orkinos Çiftlikleri Çevresinde Turlar Nasıl Yapılır?',
    farmsCard1Title: 'Kafesler Çevresine Yaklaşan Yabani Orkinoslar (Çeşme / Karaburun)',
    farmsCard1Body:
      'İzmir kıyılarındaki (Çeşme, Alaçatı, Karaburun, Seferihisar) lisanslı orkinos yetiştiriciliği kafesleri, yem balıklarının yoğunluğu nedeniyle açık denizden gelen dev yabani mavi yüzgeçli orkinosları ve akyaları bölgeye çeker. Yetkili tekneler, çiftlik koruma sınırının dışındaki izinli sularda gözlem, sportif olta avı veya mevzuata uygun turlar düzenler.',
    farmsCard2Title: 'Dalaman Bölgesinden Ulaşım ve Yakın Rotalar',
    farmsCard2Body:
      'Dalaman, Fethiye veya Marmaris’ten İzmir ve Çeşme limanlarına otoyol üzerinden yaklaşık 3,5–4,5 saatte ulaşılır. Muğla’dan ayrılmadan yarım günlük sportif çıkış yapmak isteyenler için Göcek, Fethiye ve Kaş açıklarında akya, lambuka ve palamut sırtı avları tercih edilir.',

    divingEyebrow: 'TSSF / PADI DALIŞ HİZMETLERİ • KAŞ VE FETHİYE',
    divingTitle: 'Lisanslı Dalış Merkezleri ile Keşif ve Sertifikalı Dalış Turları',
    divingSubtitle:
      '16 dalış noktasının derinlik haritası ansiklopedimizde, tur ve kurs seçenekleri ise aşağıdadır.',
    divingCards: [
      {
        badge: 'TÜRKİYE’NİN 1 NUMARALI DALIŞ NOKTASI',
        title: 'Kaş: Dakota C-47 Batığı, Kanyon ve Kaplumbağa Resifleri',
        spots:
          '30 m görüş mesafesi, 22–28 m derinlikte Dakota C-47 uçak batığı, sualtı tankı ve Caretta Caretta resifleri. Hem deneme dalışı (Intro Dive) hem sertifikalı dalgıçlar için ideal.',
        priceNote: '2026 Referans: Tekneden Deneme Dalışı ~€50–€65 · PADI Kursu ~€330–€390',
        resort: 'kas',
      },
      {
        badge: 'SAKİN KOYLAR VE MAĞARALAR',
        title: 'Fethiye ve Marmaris: Afkule Duvarı ve Kızılada',
        spots:
          'Kızılada açıklarındaki dalgasız sular aile ve ilk kez dalanlar için mükemmeldir; Afkule yarı batık mağarası ise sertifikalı dalgıçların favorisidir.',
        priceNote: '2026 Referans: Öğle yemeği dahil günlük dalış turu ~€45–€65',
        resort: 'fethiye',
      },
    ],
    btnBookGyg: 'Dalış Turlarını Gör (GetYourGuide)',
    btnBookSputnik: 'Rusça Gruplar (Sputnik8)',
    divingEncyclopediaCta: '16 Dalış Noktasını Ansiklopedide İncele →',

    speciesEyebrow: 'HEDEF TÜRLER',
    speciesTitle: 'Ege ve Akdeniz Açıklarının Başlıca Av Balıkları',
    speciesSubtitle:
      'Bölgedeki 23 deniz canlısının yasal avlanma boyları ve görselleri için aşağıdaki interaktif rehberimize göz atabilirsiniz.',

    rulesEyebrow: '2026 TÜRKİYE MEVZUATI',
    rulesTitle: 'Denize Açılmadan Önce 3 Zorunlu Yasal Kural',
    rules: [
      {
        title: 'ICCAT Mavi Yüzgeçli Orkinos Takvimi: 15 Haziran – 15 Ekim',
        body: 'Orkinos avı Bakanlık kotası, özel tekne izni, e-BCD belgesi ve minimum 115 cm boy kuralına tabidir. Sezon dışında yalnızca gözlem veya kotasız diğer türlerin avı yapılabilir.',
      },
      {
        title: 'Zıpkınla Avcılık Yalnızca Nefes Tutarak (Serbest Dalış)',
        body: '6/2 Numaralı Tebliğ gereği sualtı avcılığı sadece gün doğumundan gün batımına kadar, tüpsüz olarak ve Amatör Balıkçı Belgesi ile yasaldır.',
      },
      {
        title: 'Çiftlik Güvenlik Çemberi ve TSSF Dalış Belgesi',
        body: 'Kafes güvenlik sahasına girmek yasaktır; tüplü dalış turları yalnızca TSSF yetkili merkezlerce düzenlenebilir.',
      },
    ],

    partnerBadge: 'İŞ ORTAĞI VİTRİNİ · DEVRE HAZIR',
    partnerTitle: 'İzmir Orkinos Kaptanları ve Kaş / Fethiye Dalış Merkezleri Arıyoruz',
    partnerBody:
      'Bu sayfa, İzmir hattında orkinos turları düzenleyen kaptanlar ve Kaş, Fethiye veya Marmaris’teki TSSF/PADI dalış okullarına devredilmek üzere oluşturulmuştur.',
    partnerBullets: [
      'Tekne filonuzun, dalış/av fotoğraflarınızın ve ekipman detaylarının yayınlanması',
      'Güncel sezon takvimi, tur paketleri ve doğrudan iletişim/WhatsApp yönlendirmesi',
      'TR, EN, RU ve DE olmak üzere 4 dilde tüm portal ziyaretçilerine görünürlük',
    ],
    partnerEmailBtn: 'İş Birliği İçin Editör Ekibine Yazın',
    partnerEmailSubject: 'Orkinos ve Dalış Sayfası İş Birliği (dalaman.info)',

    linksTitle: 'Sitedeki Hazır Denizcilik Rehberleri:',
    linksList: [
      { href: '/diving-fishing', label: 'Ansiklopedi: 16 Dalış Noktası ve 23 Balık Türü' },
      { href: '/articles/diving-and-tuna-fishing', label: 'Detaylı Rehber: Orkinos Kotaları ve Kurallar' },
      { href: '/services/yacht-rental', label: 'Göcek ve Fethiye Yat Kiralama' },
    ],
  },
};

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const activeLocale = resolveLocale(params.locale);
  const t = COPY[activeLocale];

  return buildPageMetadata({
    locale: activeLocale,
    pathname: '/services/tuna-fishing',
    title: t.metaTitle,
    description: t.metaDescription,
    image: HERO_IMAGE,
  });
}

export function generateStaticParams() {
  return ['en', 'ru', 'de', 'tr'].map((locale) => ({ locale }));
}

export default function TunaFishingPage({
  params,
}: {
  params: { locale: string };
}) {
  const activeLocale = resolveLocale(params.locale);
  const t = COPY[activeLocale];
  const partnerMailHref = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    t.partnerEmailSubject
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900">
      <Header locale={activeLocale} />

      <main className="flex-grow">
        {/* Full-bleed Hero */}
        <section className="relative bg-slate-950 overflow-hidden pt-28 pb-16 md:pt-32 md:pb-20">
          <Image
            src={HERO_IMAGE}
            alt={t.heroAlt}
            fill
            priority
            className="object-cover opacity-50"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/35" />

          <div className="portal-container relative z-10">
            {/* Breadcrumbs */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs text-slate-300/90 mb-5"
            >
              <Link
                href={`/${activeLocale}`}
                className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
              >
                <FaHome size={11} className="text-cyan-300" />
                <span>{t.home}</span>
              </Link>
              <FaChevronRight size={9} className="text-white/40" />
              <Link
                href={`/${activeLocale}/services`}
                className="hover:text-cyan-300 transition-colors"
              >
                {t.servicesCrumb}
              </Link>
              <FaChevronRight size={9} className="text-white/40" />
              <span className="text-white font-bold">{t.pageCrumb}</span>
            </nav>

            <span className="block text-amber-300 font-bold text-xs uppercase tracking-widest mb-2.5">
              {t.eyebrow}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight max-w-4xl leading-tight mb-4 drop-shadow">
              {t.h1}
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-slate-100/95 max-w-3xl font-medium leading-relaxed mb-5">
              {t.lead}
            </p>

            {/* 4 Key KPI Badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1.5 rounded-lg bg-cyan-500/20 backdrop-blur-sm border border-cyan-400/30 text-xs font-bold text-cyan-100">
                {t.kpiLoc}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-xs font-bold text-sky-200">
                {t.kpiFarms}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-emerald-500/20 backdrop-blur-sm border border-emerald-400/30 text-xs font-bold text-emerald-200">
                {t.kpiDiving}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-amber-500/20 backdrop-blur-sm border border-amber-400/35 text-xs font-bold text-amber-200">
                {t.kpiPartner}
              </span>
            </div>

            {/* Anchors + Diving/Fish Hub CTA */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#izmir-farms"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg shadow-cyan-600/25"
              >
                <FaMapMarkerAlt size={12} />
                <span>{t.btnFarms}</span>
              </a>
              <a
                href="#diving-services"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg"
              >
                <FaWater size={12} />
                <span>{t.btnDiving}</span>
              </a>
              <a
                href="#target-species"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaFish size={12} className="text-sky-300" />
                <span>{t.btnSpecies}</span>
              </a>
              <a
                href="#rules-2026"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 border border-white/20 text-white text-xs font-bold tracking-wide transition-colors backdrop-blur-sm"
              >
                <FaShieldAlt size={12} className="text-emerald-300" />
                <span>{t.btnRules}</span>
              </a>
              <a
                href="#partner-slot"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold tracking-wide transition-colors shadow-lg"
              >
                <FaHandshake size={13} />
                <span>{t.btnPartner}</span>
              </a>
              <Link
                href={`/${activeLocale}/diving-fishing`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold tracking-wide transition-colors shadow-lg"
              >
                <span>{t.btnHub}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-10 md:py-14">
          <div className="portal-container space-y-12 md:space-y-14">
            {/* Section 1: Izmir & Offshore Tuna Farms */}
            <section
              id="izmir-farms"
              className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8"
            >
              <div className="max-w-3xl mb-6">
                <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest text-cyan-700 mb-1.5">
                  {t.farmsEyebrow}
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {t.farmsTitle}
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="rounded-2xl bg-cyan-50/50 border border-cyan-200 p-6">
                  <div className="flex items-center gap-2.5 mb-3">
                    <FaAnchor className="text-cyan-700" size={16} />
                    <h3 className="text-lg font-extrabold text-slate-900">
                      {t.farmsCard1Title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">{t.farmsCard1Body}</p>
                </div>

                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6">
                  <div className="flex items-center gap-2.5 mb-3">
                    <FaCompass className="text-emerald-700" size={16} />
                    <h3 className="text-lg font-extrabold text-slate-900">
                      {t.farmsCard2Title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">{t.farmsCard2Body}</p>
                </div>
              </div>
            </section>

            {/* Section 2: Diving Services (Kaş & Fethiye) */}
            <section
              id="diving-services"
              className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8 space-y-6"
            >
              <div className="max-w-3xl">
                <div className="flex items-center gap-2 text-sky-700 text-xs font-extrabold uppercase tracking-widest mb-1.5">
                  <FaWater size={12} />
                  <span>{t.divingEyebrow}</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
                  {t.divingTitle}
                </h2>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                  {t.divingSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {t.divingCards.map((card) => (
                  <div
                    key={card.resort}
                    className="rounded-2xl bg-slate-50 border border-slate-200 p-6 flex flex-col justify-between space-y-4"
                  >
                    <div>
                      <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-sky-100 text-sky-900 border border-sky-200 mb-3">
                        {card.badge}
                      </span>
                      <h3 className="text-lg font-extrabold text-slate-900 mb-2">
                        {card.title}
                      </h3>
                      <p className="text-sm text-slate-700 leading-relaxed mb-3">
                        {card.spots}
                      </p>
                      <p className="text-xs font-extrabold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
                        {card.priceNote}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2.5 pt-1">
                      <a
                        href={getGetYourGuideUrl(card.resort, 'tuna_diving_hub')}
                        target="_blank"
                        rel={AFFILIATE_LINK_REL}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-extrabold transition-colors"
                      >
                        <span>{t.btnBookGyg}</span>
                        <FaExternalLinkAlt size={10} />
                      </a>
                      <a
                        href={getSputnik8Url(card.resort, 'tuna_diving_hub')}
                        target="_blank"
                        rel={AFFILIATE_LINK_REL}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-extrabold transition-colors"
                      >
                        <span>{t.btnBookSputnik}</span>
                        <FaExternalLinkAlt size={10} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <Link
                  href={`/${activeLocale}/diving-fishing`}
                  className="inline-flex items-center gap-2 text-xs font-extrabold text-cyan-700 hover:text-cyan-900"
                >
                  <span>{t.divingEncyclopediaCta}</span>
                </Link>
              </div>
            </section>

            {/* Section 3: Target Species */}
            <section id="target-species" className="scroll-mt-24 space-y-6">
              <div className="max-w-3xl">
                <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest text-cyan-700 mb-1.5">
                  {t.speciesEyebrow}
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
                  {t.speciesTitle}
                </h2>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                  {t.speciesSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {SPECIES_LIST.map((sp) => (
                  <div
                    key={sp.id}
                    className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-44 bg-slate-900">
                        <Image
                          src={sp.image}
                          alt={sp.name[activeLocale]}
                          fill
                          className="object-cover"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        />
                      </div>
                      <div className="p-5">
                        <span className="block text-[11px] font-bold italic text-slate-400 mb-1">
                          {sp.latin}
                        </span>
                        <h3 className="text-base font-extrabold text-slate-900 mb-2 leading-snug">
                          {sp.name[activeLocale]}
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {sp.description[activeLocale]}
                        </p>
                      </div>
                    </div>
                    <div className="px-5 pb-4">
                      <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-cyan-50 text-cyan-800 border border-cyan-200">
                        {sp.seasonBadge[activeLocale]}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 4: 2026 Turkish Rules */}
            <section
              id="rules-2026"
              className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8"
            >
              <div className="max-w-3xl mb-6">
                <div className="flex items-center gap-2 text-emerald-700 text-xs font-extrabold uppercase tracking-widest mb-1.5">
                  <FaShieldAlt size={12} />
                  <span>{t.rulesEyebrow}</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {t.rulesTitle}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {t.rules.map((rule, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-slate-50 border border-slate-200 p-5"
                  >
                    <h3 className="text-base font-extrabold text-slate-900 mb-2 leading-snug">
                      {rule.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {rule.body}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 5: Partner Handover Slot + Existing Marine Links */}
            <section
              id="partner-slot"
              className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
            >
              <div className="lg:col-span-7 rounded-3xl bg-gradient-to-br from-amber-50/90 via-white to-sky-50/80 border border-amber-200/80 text-slate-900 shadow-sm p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 mb-4">
                    <FaHandshake size={11} />
                    <span>{t.partnerBadge}</span>
                  </span>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
                    {t.partnerTitle}
                  </h2>
                  <p className="text-sm text-slate-700 leading-relaxed mb-5">
                    {t.partnerBody}
                  </p>
                  <ul className="space-y-2.5 mb-6">
                    {t.partnerBullets.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
                      >
                        <FaCheckCircle
                          className="text-emerald-600 shrink-0 mt-1"
                          size={12}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={partnerMailHref}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold transition-colors shadow-sm"
                  >
                    <FaEnvelope size={12} />
                    <span>{t.partnerEmailBtn}</span>
                  </a>
                  <span className="text-xs text-slate-600 font-medium">
                    {SITE_CONFIG.contactEmail}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-200 p-6 md:p-8 flex flex-col justify-between shadow-sm">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 mb-4">
                    {t.linksTitle}
                  </h3>
                  <div className="space-y-3">
                    {t.linksList.map((link) => (
                      <Link
                        key={link.href}
                        href={`/${activeLocale}${link.href}`}
                        className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50 hover:bg-cyan-50 border border-slate-200 hover:border-cyan-300 p-4 text-xs sm:text-sm font-extrabold text-slate-800 hover:text-cyan-900 transition-colors"
                      >
                        <span>{link.label}</span>
                        <FaArrowRight size={11} className="shrink-0 text-cyan-700" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </section>
            <LeadRequestForm locale={activeLocale} category="fishing" defaultResort="fethiye" />
          </div>
        </section>
      </main>

      <Footer locale={activeLocale} />
    </div>
  );
}
