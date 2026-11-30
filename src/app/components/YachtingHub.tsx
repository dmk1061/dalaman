'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaAnchor,
  FaArrowRight,
  FaCalculator,
  FaCheckCircle,
  FaCompass,
  FaExclamationTriangle,
  FaExternalLinkAlt,
  FaFish,
  FaGraduationCap,
  FaMapMarkedAlt,
  FaRoute,
  FaShip,
  FaTools,
  FaUsers,
  FaWind,
  FaWrench,
} from 'react-icons/fa';
import Yachting3DMap from './Yachting3DMap';
import {
  BLUE_CRUISE_ROUTES,
  CHARTER_VESSEL_PRESETS,
  MARINE_SUPPLIERS_DIRECTORY,
  SKIPPER_KNOWLEDGE_CARDS,
  YACHTING_ZONE_PRESETS,
  type CharterVesselPreset,
  type LocaleCode,
  type MarineSupplierEntry,
  type YachtingZoneId,
} from '@/lib/yachting';

interface YachtingHubProps {
  locale: LocaleCode;
}

const HUB_UI: Record<
  LocaleCode,
  {
    zonesEyebrow: string;
    zonesTitle: string;
    zonesDesc: string;
    allZonesBtn: string;
    routesEyebrow: string;
    routesTitle: string;
    routesDesc: string;
    dayByDayLabel: string;
    skipperNoteLabel: string;
    exploreBaysCta: string;
    routesNavDisclaimer: string;
    openPilotGuideCta: string;
    calcEyebrow: string;
    calcTitle: string;
    calcDesc: string;
    crewSizeLabel: string;
    paxUnit: string;
    hireSkipperLabel: string;
    crewIncludedNote: string;
    breakdownTitle: string;
    baseCharterRow: string;
    transitLogRow: string;
    cleaningRow: string;
    skipperRow: string;
    totalEstimateRow: string;
    perPersonRow: string;
    depositNote: string;
    bookCharterCta: string;
    compareFleetCta: string;
    shopsEyebrow: string;
    shopsTitle: string;
    shopsDesc: string;
    tabChandlery: string;
    tabBoatyard: string;
    tabFishing: string;
    visitStoreBtn: string;
    divingHubCta: string;
    skipperEyebrow: string;
    skipperTitle: string;
    skipperDesc: string;
    roadmapTitle: string;
    roadmapDesc: string;
    roadmapPilot: string;
    roadmapFleet: string;
    fleetLiveBadge: string;
    roadmapSchool: string;
  }
> = {
  ru: {
    zonesEyebrow: '5 ЯХТЕННЫХ УЗЛОВ НА 3D-КАРТЕ',
    zonesTitle: 'Марины, таможни Port of Entry, верфи и заправки от Датчи до Кековы',
    zonesDesc:
      'Наведите 3D-камеру на нужный регион и выберите конкретную марину: увидите рабочий VHF-канал, грузоподъёмность Travel-Lift, пункты Mavi Kart и статус выхода в Грецию.',
    allZonesBtn: 'Все 14 портов и марин',
    routesEyebrow: '4 ГОЛУБЫХ КРУИЗА (MAVİ YOLCULUK) ПО ДНЯМ',
    routesTitle: 'Как выглядит неделя или 4 дня в море: проверенные нитки маршрутов',
    routesDesc:
      'От семейной «антикачки» внутри закрытого залива Гёчек без открытого моря до ликийской классики на Кекову, парусной Карии и перехода в Грецию (Сими + Родос).',
    dayByDayLabel: 'Раскладка перехода по дням',
    skipperNoteLabel: 'Навигационная заметка шкипера:',
    exploreBaysCta: 'Смотреть все 15 бухт и якорных стоянок',
    routesNavDisclaimer:
      'НЕ ДЛЯ НАВИГАЦИИ: маршруты и заметки подобраны ИИ исключительно для берегового планирования отпуска. Прокладку курса и заходы проверяйте по официальным картам SHOD, Navily и картплоттеру.',
    openPilotGuideCta: 'Официальные лоции, Mavi Kart и Check-in',
    calcEyebrow: 'ЧЕСТНАЯ СМЕТА ЧАРТЕРА 2026',
    calcTitle: 'Сколько на самом деле стоит неделя на яхте с учётом всех доплат?',
    calcDesc:
      'К базовой аренде лодки в марине почти всегда добавляются обязательный турецкий Transitlog (~130 €), финальная уборка и опционально наёмный шкипер. Посчитайте реальный бюджет на человека.',
    crewSizeLabel: 'Экипаж / гостей:',
    paxUnit: 'чел.',
    hireSkipperLabel: 'Нужен наёмный шкипер (нет лицензии IYT/RYA)',
    crewIncludedNote: 'Команда/капитан уже в стоимости',
    breakdownTitle: 'Детализация недельной сметы',
    baseCharterRow: 'Базовый фрахт / каюты (7 дн.)',
    transitLogRow: 'Турецкий Transitlog (обяз.)',
    cleaningRow: 'Финальная уборка (End cleaning)',
    skipperRow: 'Услуги шкипера (7 дней)',
    totalEstimateRow: 'Итого за выход (без еды и дизеля)',
    perPersonRow: 'На 1 человека при экипаже',
    depositNote: 'Возвратный страховой депозит в марине (блокируется на карте при check-in):',
    bookCharterCta: 'Подобрать судно и забронировать чартер',
    compareFleetCta: 'Сравнить 26 моделей в энциклопедии флота',
    shopsEyebrow: 'СУДОВЫЕ МАСТЕРСКИЕ, ВЕРФИ И МАГАЗИНЫ',
    shopsTitle: 'Где купить запчасти, отремонтировать яхту и взять снасти для рыбалки / ПО',
    shopsDesc:
      'Прямые ссылки на проверенные турецкие онлайн-магазины с доставкой прямо в марины Гёчека и Мармариса, крупнейшие верфи (до 330 т) и магазины для морского троллинга и подводной охоты.',
    tabChandlery: 'Яхтенные магазины',
    tabBoatyard: 'Верфи и Travel-Lift',
    tabFishing: 'Рыбалка и подводная охота',
    visitStoreBtn: 'Перейти на сайт магазина / верфи',
    divingHubCta: 'Наш гид: рыбалка, энциклопедия рыб и законы ПО',
    skipperEyebrow: 'УРОВЕНЬ 2 • ДЛЯ ШКИПЕРОВ И БУДУЩИХ ЯХТСМЕНОВ',
    skipperTitle: 'Школы (IYT/RYA), лоция Turkish Waters Pilot, регаты и поиск экипажа',
    skipperDesc:
      'Всё, что нужно тем, кто хочет не просто кататься пассажиром, а получить права шкипера, готовиться к переходам или найти попутную яхту.',
    roadmapTitle: 'Эволюция яхтенного раздела (следующие модули портала)',
    roadmapDesc:
      'Чтобы не перегружать туристов, глубокая яхтенная наука выносится во второй эшелон справочника:',
    roadmapPilot: 'Официальные лоции (SHOD, Imray, Navily), Mavi Kart и Check-in',
    roadmapFleet: 'Энциклопедия флота: 26 моделей (Bavaria, Beneteau, Jeanneau, Lagoon, Bali, гюлеты)',
    fleetLiveBadge: 'Открыто сейчас',
    roadmapSchool: 'Шпаргалка курсанта (COLREGs, радиопереговоры VHF, узлы)',
  },
  en: {
    zonesEyebrow: '5 SAILING HUBS ON THE 3D MAP',
    zonesTitle: 'Marinas, Customs Ports of Entry & Shipyards from Datça to Kekova',
    zonesDesc:
      'Focus the 3D map and inspect each marina’s VHF channel, travel-lift capacity, Mavi Kart waste pump-out and Greece checkout status.',
    allZonesBtn: 'All 14 Marinas & Ports',
    routesEyebrow: '4 BLUE CRUISE ITINERARIES (DAY BY DAY)',
    routesTitle: 'How a 4- or 7-day sail looks in practice across Southwest Turkey',
    routesDesc:
      'Compare a zero-swell family week inside Göcek with the open Lycian passage to Kekova, upwind Carian sailing or Symi + Rhodes crossings.',
    dayByDayLabel: 'Day-by-Day Route Breakdown',
    skipperNoteLabel: 'Skipper Pilotage Note:',
    exploreBaysCta: 'Explore all 15 anchorages & islands',
    routesNavDisclaimer:
      'NOT FOR NAVIGATION: sample itineraries are AI-curated strictly for trip planning ashore. Verify depths, hazards and harbor approaches on official SHOD charts, Navily and your onboard plotter.',
    openPilotGuideCta: 'Official Pilots, Mavi Kart & Check-In',
    calcEyebrow: 'REALISTIC 2026 CHARTER BUDGET CALCULATOR',
    calcTitle: 'What a charter week actually costs after Transitlog, cleaning & skipper',
    calcDesc:
      'Base yacht rates never tell the whole story. Toggle vessel class, crew count and skipper option to reveal real per-person weekly totals plus security deposits.',
    crewSizeLabel: 'Crew size:',
    paxUnit: 'guests',
    hireSkipperLabel: 'Hire professional skipper (no IYT/RYA license)',
    crewIncludedNote: 'Captain / crew included in rate',
    breakdownTitle: 'Weekly Cost Breakdown',
    baseCharterRow: 'Base charter / cabin rate',
    transitLogRow: 'Mandatory Turkish Transitlog',
    cleaningRow: 'Mandatory final cleaning',
    skipperRow: 'Skipper fee (7 days)',
    totalEstimateRow: 'Estimated weekly total (excl. food/fuel)',
    perPersonRow: 'Estimated cost per person',
    depositNote: 'Refundable marina security deposit (pre-authorized at check-in):',
    bookCharterCta: 'Browse fleet & book yacht charter',
    compareFleetCta: 'Compare 26 Charter Models Side-by-Side',
    shopsEyebrow: 'CHANDLERIES, BOATYARDS & FISHING SHOPS',
    shopsTitle: 'Marine parts, 330 t refit yards, offshore fishing & spearfishing gear',
    shopsDesc:
      'Direct links to Turkey’s primary marine supply chains delivering straight to Göcek and Marmaris docks, heavy shipyards and saltwater fishing / zıpkın shops.',
    tabChandlery: 'Marine Chandleries',
    tabBoatyard: 'Boatyards & Lifts',
    tabFishing: 'Fishing & Spearfishing',
    visitStoreBtn: 'Open Shop / Yard Website',
    divingHubCta: 'Our Guide: Saltwater Fish & Spearfishing Laws',
    skipperEyebrow: 'LEVEL 2 • SKIPPERS, SAILING SCHOOLS & CREW',
    skipperTitle: 'IYT / RYA licenses, Heikell Pilotage, Autumn Regattas & FindACrew',
    skipperDesc:
      'Practical stepping stones for sailors leveling up from charter guests to licensed skippers or delivery crew.',
    roadmapTitle: 'Expanding Yachting Reference Modules (Level 2 Roadmap)',
    roadmapDesc:
      'Dedicated deep-dive sub-hubs built cleanly below tourist charter planning:',
    roadmapPilot: 'Official Pilots (SHOD, Imray, Navily), Mavi Kart & Check-In',
    roadmapFleet: '26-Model Charter Fleet Encyclopedia (Bavaria, Oceanis, Lagoon, Bali, Gulets)',
    fleetLiveBadge: 'Live Now',
    roadmapSchool: 'Skipper Study Sheet (COLREGs, VHF radio scripts, knots)',
  },
  de: {
    zonesEyebrow: '5 SEGEL-ZENTREN AUF DER 3D-KARTE',
    zonesTitle: 'Marinas, Zollhäfen & Werften von Datça bis Kekova',
    zonesDesc:
      'Wählen Sie eine Region und klicken Sie auf einen Hafen für VHF-Kanal, Travel-Lift-Tonnen, Mavi-Kart-Station und Zollstatus.',
    allZonesBtn: 'Alle 14 Häfen & Werften',
    routesEyebrow: '4 BLAUE REISEN IM TAGESVERLAUF',
    routesTitle: 'Praxiserprobte 4- und 7-Tages-Törns entlang der Türkisküste',
    routesDesc:
      'Von der ruhigen Familienwoche im Golf von Göcek über Kekova und das sportliche Datça bis nach Symi & Rhodos.',
    dayByDayLabel: 'Etappenplan Tag für Tag',
    skipperNoteLabel: 'Skipper-Hinweis:',
    exploreBaysCta: 'Alle 15 Ankerbuchten ansehen',
    routesNavDisclaimer:
      'NICHT FÜR NAVIGATION: Törnvorschläge wurden KI-gestützt nur zur Urlaubsvorplanung erstellt. Ansteuerungen und Tiefen stets über amtliche SHOD-Seekarten, Navily und Plotter prüfen.',
    openPilotGuideCta: 'Revier-Quellen, Mavi Kart & Check-in',
    calcEyebrow: 'EHRLICHER CHARTER-KOSTENRECHNER 2026',
    calcTitle: 'Was kostet eine Charterwoche wirklich inkl. Transitlog & Skipper?',
    calcDesc:
      'Zusätzlich zum Wochenpreis fallen vor Ort meist Transitlog (~130 €), Endreinigung und ggf. Skipper-Gage an.',
    crewSizeLabel: 'Crew-Größe:',
    paxUnit: 'Pers.',
    hireSkipperLabel: 'Profiskipper zubuchen (kein Schein vorhanden)',
    crewIncludedNote: 'Crew/Kapitän bereits inklusive',
    breakdownTitle: 'Wochenkosten-Übersicht',
    baseCharterRow: 'Basis-Charter / Kabinenpreis',
    transitLogRow: 'Pflicht-Transitlog Türkei',
    cleaningRow: 'Endreinigung',
    skipperRow: 'Skipper (7 Tage)',
    totalEstimateRow: 'Gesamtbetrag (zzgl. Diesel/Proviant)',
    perPersonRow: 'Pro Person bei dieser Crew',
    depositNote: 'Rückzahlbare Kaution beim Check-in in der Marina:',
    bookCharterCta: 'Yachten vergleichen & chartern',
    compareFleetCta: 'Alle 26 Charter-Modelle im Flotten-Lexikon',
    shopsEyebrow: 'SCHIFFSAUSRÜSTER, WERFTEN & ANGELSHOPS',
    shopsTitle: 'Ersatzteile, Refit-Werften bis 330 t & Shops für Hochseeangeln / Harpunen',
    shopsDesc:
      'Direkte Links zu führenden türkischen Online-Chandleries mit Lieferung an den Steg sowie Angel- und Freitauch-Händlern.',
    tabChandlery: 'Schiffsausrüster',
    tabBoatyard: 'Werften & Kräne',
    tabFishing: 'Angeln & Zıpkın',
    visitStoreBtn: 'Zum Online-Shop / zur Werft',
    divingHubCta: 'Guide: Fischarten & Unterwasserjagd-Regeln',
    skipperEyebrow: 'EBENE 2 • FÜR SKIPPER, SCHÜLER & MITSEGLER',
    skipperTitle: 'Segelschulen (IYT/RYA), Turkish Waters Pilot, Regatten & FindACrew',
    skipperDesc:
      'Wichtige Werkzeuge für alle, die selbst ans Ruder wollen oder Kojen & Überführungen suchen.',
    roadmapTitle: 'Ausbau des tiefen Segel-Nachschlagewerks',
    roadmapDesc: 'Strukturierte Vertiefungsmodule unterhalb des Charter-Einstiegs:',
    roadmapPilot: 'Amtliche Revier-Quellen (SHOD, Imray, Navily), Mavi Kart & Check-in',
    roadmapFleet: 'Flotten-Lexikon (26 Modelle: Bavaria, Oceanis, Jeanneau, Lagoon, Bali, Gulet)',
    fleetLiveBadge: 'Jetzt verfügbar',
    roadmapSchool: 'Segelschul-Spickzettel (KVR, Funk-Sprüche, Seemannsknoten)',
  },
  tr: {
    zonesEyebrow: '3D HARİTADA 5 YATÇILIK MERKEZİ',
    zonesTitle: 'Datça’dan Kekova’ya Marinalar, Gümrük Kapıları ve Tersaneler',
    zonesDesc:
      'Herhangi bir marinayı seçerek VHF kanalını, Travel-Lift kapasitesini, Mavi Kart istasyonunu ve yurt dışı çıkış durumunu inceleyin.',
    allZonesBtn: 'Tüm 14 Marina ve Liman',
    routesEyebrow: 'GÜN GÜN 4 MAVİ YOLCULUK ROTASI',
    routesTitle: '4 ve 7 günlük gerçek seyir programları nasıl planlanır?',
    routesDesc:
      'Göcek içinde dalgasız aile rotasından Likya Kekova geçişine, Karya yelken rotasına ve Simi–Rodos adalarına uzanan 4 klasik parkur.',
    dayByDayLabel: 'Günlük Seyir Planı',
    skipperNoteLabel: 'Kaptan Seyir Notu:',
    exploreBaysCta: 'Tüm 15 koy ve adayı incele',
    routesNavDisclaimer:
      'SEYİR AMAÇLI DEĞİLDİR: rotalar yapay zekâ desteğiyle yalnızca kıyıdan tatil planlaması içindir. Gerçek seyirde mutlaka resmî SHOD haritalarını, Navily ve chartplotter’ı kullanın.',
    openPilotGuideCta: 'Resmî Kılavuzlar, Mavi Kart & Check-in',
    calcEyebrow: '2026 GERÇEKÇİ TEKNE KİRALAMA BÜTÇESİ',
    calcTitle: 'Transitlog, son temizlik ve kaptan dahil 1 haftalık toplam maliyet nedir?',
    calcDesc:
      'Liste fiyatının üzerine eklenen zorunlu giderleri ve kişi sayısına göre gerçek kişi başı bütçeyi anında hesaplayın.',
    crewSizeLabel: 'Ekip / misafir:',
    paxUnit: 'kişi',
    hireSkipperLabel: 'Profesyonel kaptan ekle (Ehliyet yok)',
    crewIncludedNote: 'Kaptan / ekip fiyata dahil',
    breakdownTitle: 'Haftalık Maliyet Dökümü',
    baseCharterRow: 'Tekne / kabin baz ücreti',
    transitLogRow: 'Zorunlu Transitlog belgesi',
    cleaningRow: 'Son temizlik ücreti',
    skipperRow: 'Kaptan ücreti (7 gün)',
    totalEstimateRow: 'Haftalık toplam tahmin (yakıt/kumanya hariç)',
    perPersonRow: 'Kişi başı düşen tutar',
    depositNote: 'Marinada check-in sırasında alınan iade edilebilir hasar depozitosu:',
    bookCharterCta: 'Tekne modellerini gör ve teklif al',
    compareFleetCta: '26 Tekne Modelini Ansiklopedide Karşılaştır',
    shopsEyebrow: 'YAT MARKETLERİ, TERSANELER VE BALIKÇILIK',
    shopsTitle: 'Tekne malzemesi, 330 tonluk çekek sahaları ve olta/zıpkın mağazaları',
    shopsDesc:
      'Göcek ve Marmaris iskelelerine kargo gönderen lider yat ekipmanı siteleri, büyük tamir tersaneleri ve online av marketleri.',
    tabChandlery: 'Yat Malzeme Marketleri',
    tabBoatyard: 'Tersane ve Çekekler',
    tabFishing: 'Balıkçılık & Zıpkın',
    visitStoreBtn: 'Mağaza / Tersane Sitesine Git',
    divingHubCta: 'Rehberimiz: Deniz Balıkları ve Zıpkın Kuralları',
    skipperEyebrow: 'SEVİYE 2 • KAPTANLAR, EĞİTİM VE MÜRETTEBAT',
    skipperTitle: 'Yelken okulları (IYT/RYA), Turkish Waters Pilot, yarışlar ve FindACrew',
    skipperDesc:
      'Yolculuktan kaptanlığa geçmek isteyenler, seyir rehberi arayanlar ve tayfa/yol arkadaşı ilanları için kaynaklar.',
    roadmapTitle: 'Derin Yatçılık Bölümü Gelişim Planı (Seviye 2)',
    roadmapDesc:
      'Turistik kiralama akışını bozmadan uzman yelkenciler için açılacak derin rehber modülleri:',
    roadmapPilot: 'Resmî Kılavuz Kaynakları (SHOD, Imray, Navily), Mavi Kart & Check-in',
    roadmapFleet: '26 Tekne Modeli Ansiklopedisi (Bavaria, Oceanis, Lagoon, Bali, Gulet)',
    fleetLiveBadge: 'Yayında',
    roadmapSchool: 'Yelken Okulu Özet Notları (COLREG, VHF telsiz, bağlar)',
  },
};

function renderBoldMarkdown(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-extrabold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={idx} className="italic text-slate-700">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export default function YachtingHub({ locale }: YachtingHubProps) {
  const ui = HUB_UI[locale];

  const [activeZone, setActiveZone] = useState<YachtingZoneId | 'all'>('all');
  const [focusedPointId, setFocusedPointId] = useState<string | null>(null);
  const [selectedRouteId, setSelectedRouteId] = useState<string>(BLUE_CRUISE_ROUTES[0].id);

  // Charter Calculator State
  const [vesselId, setVesselId] = useState<CharterVesselPreset['id']>('monohull-42');
  const [crewCount, setCrewCount] = useState<number>(6);
  const [hireSkipper, setHireSkipper] = useState<boolean>(true);

  // Workshops & Stores Tabs
  const [supplierTab, setSupplierTab] =
    useState<MarineSupplierEntry['category']>('chandlery');

  const activeRoute = useMemo(
    () => BLUE_CRUISE_ROUTES.find((r) => r.id === selectedRouteId) || BLUE_CRUISE_ROUTES[0],
    [selectedRouteId]
  );

  const selectedVessel = useMemo(
    () => CHARTER_VESSEL_PRESETS.find((v) => v.id === vesselId) || CHARTER_VESSEL_PRESETS[1],
    [vesselId]
  );

  const calcTotals = useMemo(() => {
    const pax = Math.min(crewCount, selectedVessel.maxGuests);
    const skipperCost =
      !selectedVessel.perPersonCabin && selectedVessel.skipperPerDayEur > 0 && hireSkipper
        ? selectedVessel.skipperPerDayEur * 7
        : 0;

    if (selectedVessel.perPersonCabin) {
      const minTotal = selectedVessel.weeklyBaseMinEur * pax;
      const maxTotal = selectedVessel.weeklyBaseMaxEur * pax;
      return {
        pax,
        baseMin: minTotal,
        baseMax: maxTotal,
        skipperCost: 0,
        totalMin: minTotal,
        totalMax: maxTotal,
        perPaxMin: selectedVessel.weeklyBaseMinEur,
        perPaxMax: selectedVessel.weeklyBaseMaxEur,
      };
    }

    const fixedExtras =
      selectedVessel.transitLogEur + selectedVessel.cleaningEur + skipperCost;
    const totalMin = selectedVessel.weeklyBaseMinEur + fixedExtras;
    const totalMax = selectedVessel.weeklyBaseMaxEur + fixedExtras;

    return {
      pax,
      baseMin: selectedVessel.weeklyBaseMinEur,
      baseMax: selectedVessel.weeklyBaseMaxEur,
      skipperCost,
      totalMin,
      totalMax,
      perPaxMin: Math.round(totalMin / pax),
      perPaxMax: Math.round(totalMax / pax),
    };
  }, [selectedVessel, crewCount, hireSkipper]);

  const filteredSuppliers = useMemo(
    () => MARINE_SUPPLIERS_DIRECTORY.filter((s) => s.category === supplierTab),
    [supplierTab]
  );

  return (
    <div className="portal-container py-10 md:py-14 space-y-16">
      {/* 1. 3D Marinas, Yards & Customs Ports Map */}
      <section id="yachting-map" className="scroll-mt-24 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-sky-700">
              <FaCompass size={12} />
              <span>{ui.zonesEyebrow}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {ui.zonesTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium">{ui.zonesDesc}</p>
          </div>

          <button
            type="button"
            onClick={() => {
              setActiveZone('all');
              setFocusedPointId(null);
            }}
            className={`self-start lg:self-auto px-4 py-2 rounded-xl text-xs font-extrabold border transition-colors ${
              activeZone === 'all'
                ? 'bg-sky-600 border-sky-600 text-white shadow'
                : 'bg-white border-slate-300 text-slate-700 hover:border-sky-400'
            }`}
          >
            {ui.allZonesBtn}
          </button>
        </div>

        {/* 5 Zone Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {YACHTING_ZONE_PRESETS.map((z) => {
            const isActive = activeZone === z.id;
            return (
              <button
                key={z.id}
                type="button"
                onClick={() => {
                  setActiveZone(z.id);
                  setFocusedPointId(null);
                }}
                className={`text-left p-4 rounded-2xl border transition-all ${
                  isActive
                    ? 'bg-sky-600 text-white border-sky-600 shadow-lg shadow-sky-600/15'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-sky-300 hover:shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold tracking-wider ${
                      isActive ? 'bg-sky-500 text-white' : 'bg-sky-50 text-sky-800'
                    }`}
                  >
                    {z.code}
                  </span>
                  <FaMapMarkedAlt
                    size={13}
                    className={isActive ? 'text-sky-300' : 'text-slate-400'}
                  />
                </div>
                <h3 className="text-sm font-extrabold leading-snug mb-1">{z.title[locale]}</h3>
                <p
                  className={`text-xs leading-relaxed ${
                    isActive ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {z.subtitle[locale]}
                </p>
              </button>
            );
          })}
        </div>

        <Yachting3DMap
          locale={locale}
          activeZone={activeZone}
          onZoneSelect={setActiveZone}
          focusedPointId={focusedPointId}
          onPointSelect={(pt) => setFocusedPointId(pt ? pt.id : null)}
        />
      </section>

      {/* 2. 4 Multi-Day Blue Cruise Itineraries */}
      <section id="blue-cruises" className="scroll-mt-24 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-cyan-700">
              <FaRoute size={12} />
              <span>{ui.routesEyebrow}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {ui.routesTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium">{ui.routesDesc}</p>
          </div>

          <Link
            href={`/${locale}/islands-bays`}
            className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-cyan-500 text-slate-800 text-xs font-extrabold transition-colors"
          >
            <FaAnchor size={11} className="text-cyan-600" />
            <span>{ui.exploreBaysCta}</span>
            <FaArrowRight size={10} />
          </Link>
        </div>

        {/* Route Switcher Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {BLUE_CRUISE_ROUTES.map((route) => {
            const active = route.id === activeRoute.id;
            return (
              <button
                key={route.id}
                type="button"
                onClick={() => setSelectedRouteId(route.id)}
                className={`text-left p-4 rounded-2xl border transition-all ${
                  active
                    ? 'bg-cyan-50 text-slate-900 border-cyan-500 shadow-sm ring-2 ring-cyan-500/20'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-cyan-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                      active ? 'bg-cyan-600 text-white' : 'bg-cyan-50 text-cyan-800'
                    }`}
                  >
                    {route.durationBadge[locale]}
                  </span>
                  <span
                    className={`text-[11px] font-bold ${
                      active ? 'text-cyan-700' : 'text-slate-500'
                    }`}
                  >
                    {route.milesBadge}
                  </span>
                </div>
                <h3 className="text-sm font-extrabold leading-snug line-clamp-2">
                  {route.title[locale]}
                </h3>
              </button>
            );
          })}
        </div>

        {/* Active Route Detail Panel */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 relative min-h-[260px] bg-slate-900">
            <Image
              src={activeRoute.image}
              alt={activeRoute.title[locale]}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              <span className="px-2.5 py-1 rounded-full bg-slate-950/80 text-cyan-300 text-[10px] font-extrabold tracking-wider border border-white/15">
                {activeRoute.code}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-amber-500/95 text-white text-[11px] font-extrabold">
                {activeRoute.difficultyBadge[locale]}
              </span>
            </div>
            <div className="absolute bottom-4 left-4 right-4 text-white space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-200">
                <FaWind size={12} />
                <span>{activeRoute.windProfile[locale]}</span>
              </div>
              <h3 className="text-xl font-extrabold leading-snug">{activeRoute.title[locale]}</h3>
              <p className="text-xs text-slate-200/95 leading-relaxed">
                {activeRoute.summary[locale]}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  {ui.dayByDayLabel}
                </h4>
                <span className="text-xs font-bold text-cyan-800 bg-cyan-50 px-3 py-1 rounded-full border border-cyan-200">
                  {activeRoute.bestFor[locale]}
                </span>
              </div>

              <ul className="space-y-2">
                {activeRoute.days[locale].map((dayText, idx) => (
                  <li
                    key={idx}
                    className="text-xs sm:text-sm text-slate-700 leading-relaxed flex items-start gap-2.5"
                  >
                    <span className="w-5 h-5 rounded-full bg-cyan-600 text-white text-[10px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{renderBoldMarkdown(dayText)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-950 font-semibold">
              <span className="font-extrabold mr-1">{ui.skipperNoteLabel}</span>
              {activeRoute.skipperNote[locale]}
            </div>
          </div>
        </div>

        {/* Route Non-Navigational Disclaimer & Link to Official Sources */}
        <div className="rounded-2xl bg-amber-50 border border-amber-200 px-4 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-start md:items-center gap-2.5 text-xs text-amber-950 font-semibold leading-relaxed">
            <FaExclamationTriangle size={14} className="text-amber-600 shrink-0 mt-0.5 md:mt-0" />
            <span>{ui.routesNavDisclaimer}</span>
          </div>
          <Link
            href={`/${locale}/yachting/pilot`}
            className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold transition-colors"
          >
            <span>{ui.openPilotGuideCta}</span>
            <FaArrowRight size={10} />
          </Link>
        </div>
      </section>

      {/* 3. Realistic 2026 Charter Budget Calculator */}
      <section id="charter-calculator" className="scroll-mt-24 space-y-6">
        <div className="space-y-2 max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-indigo-700">
            <FaCalculator size={12} />
            <span>{ui.calcEyebrow}</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {ui.calcTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium">{ui.calcDesc}</p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          {/* Controls Header */}
          <div className="px-6 py-4 bg-sky-50 border-b border-sky-200/80 text-slate-900 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold text-sky-800 mr-1">
                <FaUsers size={14} />
                <span>{ui.crewSizeLabel}</span>
              </span>
              {[2, 4, 6, 8, 10].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setCrewCount(num)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-colors border ${
                    crewCount === num
                      ? 'bg-sky-600 border-sky-600 text-white shadow-sm'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-sky-300'
                  }`}
                >
                  {num} {ui.paxUnit}
                </button>
              ))}
            </div>

            {selectedVessel.skipperPerDayEur > 0 ? (
              <label className="inline-flex items-center gap-2.5 text-xs font-bold cursor-pointer bg-white px-3.5 py-2 rounded-xl border border-slate-200 text-slate-800 shadow-xs">
                <input
                  type="checkbox"
                  checked={hireSkipper}
                  onChange={(e) => setHireSkipper(e.target.checked)}
                  className="rounded text-sky-600 focus:ring-sky-500"
                />
                <span>
                  {ui.hireSkipperLabel} (+€{selectedVessel.skipperPerDayEur}/day)
                </span>
              </label>
            ) : (
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-2 rounded-xl border border-emerald-200">
                {ui.crewIncludedNote}
              </span>
            )}
          </div>

          {/* 4 Vessel Format Selector Cards */}
          <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 border-b border-slate-200">
            {CHARTER_VESSEL_PRESETS.map((vessel) => {
              const selected = vessel.id === selectedVessel.id;
              return (
                <button
                  key={vessel.id}
                  type="button"
                  onClick={() => setVesselId(vessel.id)}
                  className={`text-left p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                    selected
                      ? 'bg-sky-50 border-sky-600 shadow-md shadow-sky-500/10'
                      : 'bg-white border-slate-200 hover:border-sky-300'
                  }`}
                >
                  <div>
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-extrabold tracking-wider mb-2 ${
                        selected
                          ? 'bg-sky-600 text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {vessel.badge[locale]}
                    </span>
                    <h3 className="text-sm font-extrabold text-slate-900 leading-snug mb-2">
                      {vessel.title[locale]}
                    </h3>
                  </div>
                  <div className="text-xs font-extrabold text-sky-800">
                    €{vessel.weeklyBaseMinEur.toLocaleString()}–
                    {vessel.weeklyBaseMaxEur.toLocaleString()}
                    {vessel.perPersonCabin ? ` / ${ui.paxUnit}` : ' / wk'}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Vessel Breakdown & Summary */}
          <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-lg font-extrabold text-slate-900">
                {selectedVessel.title[locale]}
              </h3>
              <ul className="space-y-2">
                {selectedVessel.highlights[locale].map((hl, i) => (
                  <li
                    key={i}
                    className="text-xs sm:text-sm text-slate-700 flex items-start gap-2.5 leading-relaxed"
                  >
                    <FaCheckCircle
                      size={13}
                      className="text-emerald-600 mt-0.5 shrink-0"
                    />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
              <div className="rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3 text-xs font-bold text-slate-700">
                {selectedVessel.bestFor[locale]}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 border border-sky-200/80 text-slate-900 shadow-sm p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-sky-200/80 pb-3">
                <span className="text-xs font-extrabold uppercase tracking-wider text-sky-800">
                  {ui.breakdownTitle}
                </span>
                <FaShip size={15} className="text-sky-600" />
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-600">{ui.baseCharterRow}:</span>
                  <span className="font-bold text-slate-900">
                    €{calcTotals.baseMin.toLocaleString()}–{calcTotals.baseMax.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">{ui.transitLogRow}:</span>
                  <span className="font-bold text-slate-900">
                    {selectedVessel.transitLogEur > 0 ? `€${selectedVessel.transitLogEur}` : '€0'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">{ui.cleaningRow}:</span>
                  <span className="font-bold text-slate-900">
                    {selectedVessel.cleaningEur > 0 ? `€${selectedVessel.cleaningEur}` : '€0'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">{ui.skipperRow}:</span>
                  <span className="font-bold text-slate-900">
                    {calcTotals.skipperCost > 0 ? `€${calcTotals.skipperCost}` : '€0'}
                  </span>
                </div>
              </div>

              <div className="border-t border-sky-200/80 pt-3 space-y-1.5">
                <div className="flex justify-between items-baseline text-sm">
                  <span className="text-slate-700 font-bold">{ui.totalEstimateRow}:</span>
                  <span className="font-extrabold text-slate-900">
                    €{calcTotals.totalMin.toLocaleString()}–{calcTotals.totalMax.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-sky-700 font-bold text-xs">
                    {ui.perPersonRow} ({calcTotals.pax} {ui.paxUnit}):
                  </span>
                  <span className="text-xl font-extrabold text-sky-700">
                    ~€{calcTotals.perPaxMin.toLocaleString()}–{calcTotals.perPaxMax.toLocaleString()}
                  </span>
                </div>
              </div>

              {selectedVessel.refundableDepositEur > 0 && (
                <div className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-[11px] text-amber-900 font-semibold">
                  {ui.depositNote}{' '}
                  <strong className="text-amber-950">
                    €{selectedVessel.refundableDepositEur.toLocaleString()}
                  </strong>
                </div>
              )}

              <div className="space-y-2">
                <Link
                  href={`/${locale}/services/yacht-rental`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold transition-colors shadow-sm"
                >
                  <span>{ui.bookCharterCta}</span>
                  <FaArrowRight size={10} />
                </Link>
                <Link
                  href={`/${locale}/yachting/fleet`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-sky-50 border border-sky-200 text-sky-700 text-xs font-extrabold transition-colors"
                >
                  <FaShip size={12} />
                  <span>{ui.compareFleetCta}</span>
                  <FaArrowRight size={10} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Marine Workshops, Boatyards, Chandleries & Fishing/Spearfishing Shops */}
      <section id="workshops-shops" className="scroll-mt-24 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-orange-700">
              <FaTools size={12} />
              <span>{ui.shopsEyebrow}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {ui.shopsTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium">{ui.shopsDesc}</p>
          </div>

          <Link
            href={`/${locale}/diving-fishing`}
            className="self-start lg:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-orange-500 text-slate-800 text-xs font-extrabold transition-colors"
          >
            <FaFish size={12} className="text-orange-600" />
            <span>{ui.divingHubCta}</span>
            <FaArrowRight size={10} />
          </Link>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['chandlery', ui.tabChandlery, <FaAnchor key="c" size={12} />],
              ['boatyard', ui.tabBoatyard, <FaWrench key="b" size={12} />],
              ['fishing-spear', ui.tabFishing, <FaFish key="f" size={12} />],
            ] as [MarineSupplierEntry['category'], string, React.ReactNode][]
          ).map(([cat, label, icon]) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSupplierTab(cat)}
              className={`px-4 py-2.5 rounded-xl text-xs font-extrabold border inline-flex items-center gap-2 transition-colors ${
                supplierTab === cat
                  ? 'bg-sky-600 border-sky-600 text-white shadow'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-sky-400'
              }`}
            >
              {icon}
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredSuppliers.map((sup) => (
            <article
              key={sup.id}
              className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-800 text-[10px] font-extrabold tracking-wider">
                    {sup.badge[locale]}
                  </span>
                  <span className="text-[11px] font-bold text-slate-500">
                    {sup.region[locale]}
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-slate-900">{sup.name}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {sup.description[locale]}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {sup.specialties[locale].map((sp, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 text-[11px] font-bold"
                    >
                      {sp}
                    </span>
                  ))}
                </div>

                <p className="text-xs text-slate-700 bg-amber-50/80 border border-amber-200 rounded-xl px-3 py-2 font-medium">
                  {sup.deliveryNote[locale]}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono font-bold text-slate-400">
                  {sup.websiteLabel}
                </span>
                <a
                  href={sup.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold transition-colors"
                >
                  <span>{ui.visitStoreBtn}</span>
                  <FaExternalLinkAlt size={10} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Level 2 Portal: Sailing Schools, Pilotage, Regattas & Crew (FindACrew) */}
      <section id="skipper-corner" className="scroll-mt-24 space-y-6">
        <div className="space-y-2 max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-indigo-700">
            <FaGraduationCap size={13} />
            <span>{ui.skipperEyebrow}</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {ui.skipperTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium">{ui.skipperDesc}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SKIPPER_KNOWLEDGE_CARDS.map((card) => {
            const toneStyles: Record<
              typeof card.tone,
              { badge: string; border: string }
            > = {
              indigo: { badge: 'bg-indigo-100 text-indigo-800', border: 'border-indigo-200' },
              cyan: { badge: 'bg-cyan-100 text-cyan-800', border: 'border-cyan-200' },
              amber: { badge: 'bg-amber-100 text-amber-800', border: 'border-amber-200' },
              emerald: {
                badge: 'bg-emerald-100 text-emerald-800',
                border: 'border-emerald-200',
              },
            };
            const st = toneStyles[card.tone];

            return (
              <div
                key={card.id}
                className={`bg-white rounded-3xl border ${st.border} p-5 shadow-sm flex flex-col justify-between space-y-4`}
              >
                <div className="space-y-3">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold tracking-wider ${st.badge}`}
                  >
                    {card.eyebrow[locale]}
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                    {card.title[locale]}
                  </h3>
                  <ul className="space-y-2">
                    {card.points[locale].map((pt, i) => (
                      <li
                        key={i}
                        className="text-xs text-slate-700 leading-relaxed flex items-start gap-2"
                      >
                        <span className="text-slate-400 font-bold">•</span>
                        <span>{renderBoldMarkdown(pt)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-slate-400">{card.sourceLabel}</span>
                  {card.ctaHref && card.ctaLabel && (
                    <a
                      href={card.ctaHref}
                      target={card.external ? '_blank' : undefined}
                      rel={card.external ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition-colors"
                    >
                      <span>{card.ctaLabel[locale]}</span>
                      <FaExternalLinkAlt size={10} />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Deep Reference Roadmap Strip */}
        <div className="rounded-3xl bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 border border-sky-200/80 text-slate-900 shadow-sm p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-2xl">
            <h3 className="text-base sm:text-lg font-extrabold text-sky-900">
              {ui.roadmapTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">{ui.roadmapDesc}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full lg:w-auto">
            <Link
              href={`/${locale}/yachting/pilot`}
              className="group rounded-2xl bg-white hover:bg-sky-50 border border-sky-200 px-3.5 py-2.5 text-xs font-bold text-slate-900 transition-colors flex flex-col justify-between gap-1.5 shadow-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-extrabold uppercase tracking-wide">
                  {ui.fleetLiveBadge}
                </span>
                <FaArrowRight
                  size={10}
                  className="text-sky-600 group-hover:translate-x-0.5 transition-transform"
                />
              </div>
              <span>{ui.roadmapPilot}</span>
            </Link>
            <Link
              href={`/${locale}/yachting/fleet`}
              className="group rounded-2xl bg-white hover:bg-sky-50 border border-sky-200 px-3.5 py-2.5 text-xs font-bold text-slate-900 transition-colors flex flex-col justify-between gap-1.5 shadow-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-sky-600 text-white text-[10px] font-extrabold uppercase tracking-wide">
                  {ui.fleetLiveBadge}
                </span>
                <FaArrowRight
                  size={10}
                  className="text-sky-600 group-hover:translate-x-0.5 transition-transform"
                />
              </div>
              <span>{ui.roadmapFleet}</span>
            </Link>
            <Link
              href={`/${locale}/yachting/school`}
              className="group rounded-2xl bg-white hover:bg-indigo-50/70 border border-indigo-200 px-3.5 py-2.5 text-xs font-bold text-slate-900 transition-colors flex flex-col justify-between gap-1.5 shadow-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-indigo-600 text-white text-[10px] font-extrabold uppercase tracking-wide">
                  {ui.fleetLiveBadge}
                </span>
                <FaArrowRight
                  size={10}
                  className="text-indigo-600 group-hover:translate-x-0.5 transition-transform"
                />
              </div>
              <span>{ui.roadmapSchool}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
