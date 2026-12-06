'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaAnchor,
  FaArrowRight,
  FaCalculator,
  FaCompass,
  FaExclamationTriangle,
  FaExternalLinkAlt,
  FaFish,
  FaGraduationCap,
  FaMapMarkedAlt,
  FaRoute,
  FaShip,
  FaTools,
  FaWind,
  FaWrench,
} from 'react-icons/fa';
import Yachting3DMap from './Yachting3DMap';
import {
  BLUE_CRUISE_ROUTES,
  MARINE_SUPPLIERS_DIRECTORY,
  SKIPPER_KNOWLEDGE_CARDS,
  YACHTING_ZONE_PRESETS,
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
    calcBullets: string[];
    bookCharterCta: string;
    compareFleetCta: string;
    calcPilotCta: string;
    calcSchoolCta: string;
    guletsEyebrow: string;
    guletsTitle: string;
    guletsDesc: string;
    guletsBullets: string[];
    guletsGuideCta: string;
    guletsPartnerCta: string;
    guletsPhotoAlt: string;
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
    calcEyebrow: 'СМЕТА ЧАРТЕРА И АРЕНДА ЯХТ 2026',
    calcTitle: 'Сколько на самом деле стоит день или неделя на яхте с учётом всех доплат?',
    calcDesc:
      'К базовой аренде лодки в марине почти всегда добавляются обязательный турецкий Transitlog (~130 €), финальная уборка, питание (APA/Full Board) и опционально наёмный шкипер. Точный калькулятор на вашу компанию и подбор лодки вынесены в сервисный раздел аренды яхт.',
    calcBullets: [
      '3 формата: дневная прогулка, недельный чартер (bareboat/шкипер) и гулет «под ключ»',
      'Прозрачный расчёт обязательных сборов марин Гёчека, Фетхие и Мармариса',
      'Подбор 26 моделей флота и официальные правила Check-in / Mavi Kart',
    ],
    bookCharterCta: 'Открыть калькулятор и подобрать яхту →',
    compareFleetCta: 'Энциклопедия флота (26 моделей)',
    calcPilotCta: 'Лоции, Mavi Kart и Check-in',
    calcSchoolCta: 'Школы шкиперов и COLREGs',
    guletsEyebrow: 'ТРАДИЦИЯ MAVI YOLCULUK • ДЕРЕВЯННЫЕ ГУЛЕТЫ',
    guletsTitle: 'Турецкие гулеты: плавучий бутик-отель на 6–10 гостей с капитаном и шеф-поваром',
    guletsDesc:
      'В отличие от обычных парусников, гулет строится для максимально расслабленного отдыха среди бухт Гёджека, Фетхие и Кековы: широкая тиковая палуба, отдельные санузлы в каютах и полная команда на борту.',
    guletsBullets: [
      'Чем гулет отличается от парусника, как устроены Master и Double каюты и питание Full Board / APA',
      'Пример в Фетхие / Гёджеке — 24-метровый гулет Gulet Afilli (5 кают, рефит 2020)',
    ],
    guletsGuideCta: 'Читать полный гид по гулетам →',
    guletsPartnerCta: 'Gulet Afilli (24 м) →',
    guletsPhotoAlt: 'Белый двухмачтовый гулет Afilli днём в бухте Фетхие',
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
    calcEyebrow: '2026 CHARTER BUDGET & YACHT RENTAL',
    calcTitle: 'What a day or week at sea actually costs after Transitlog, cleaning & skipper',
    calcDesc:
      'Base charter rates never tell the full story. Mandatory Turkish Transitlog (~€130), end cleaning, provisions, and optional skipper fees are calculated cleanly inside our dedicated Yacht Rental calculator.',
    calcBullets: [
      '3 charter formats: private day cruise, bareboat/skippered week, and crewed gulet',
      'Full breakdown of Göcek, Fethiye & Marmaris marina extras and deposits',
      'Direct bridges to the 26-model fleet guide, official pilotage & sailing schools',
    ],
    bookCharterCta: 'Open Calculator & Find a Yacht →',
    compareFleetCta: 'Fleet Encyclopedia (26 Models)',
    calcPilotCta: 'Official Pilots & Mavi Kart',
    calcSchoolCta: 'Skipper Schools & COLREGs',
    guletsEyebrow: 'MAVİ YOLCULUK HERITAGE • WOODEN GULETS',
    guletsTitle: 'Turkish Wooden Gulets: Floating Boutique-Hotel Living With Captain & Chef',
    guletsDesc:
      'Unlike bareboat sailboats, traditional wooden gulets offer wide teak decks, private en-suite cabins, and a dedicated 3–4 person crew handling sailing, mooring, and freshly cooked Mediterranean dining.',
    guletsBullets: [
      'Master vs. Double cabins, generator AC rules, Full Board vs. supermarket provisioning & top routes',
      'Real example out of Fethiye & Göcek: 24 m Gulet Afilli (5 cabins, 2020 refit)',
    ],
    guletsGuideCta: 'Read Full Gulet Guide →',
    guletsPartnerCta: 'Gulet Afilli (24 m) →',
    guletsPhotoAlt: 'White two-masted Gulet Afilli anchored in Fethiye Bay in daylight',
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
    calcEyebrow: 'CHARTER-BUDGET & YACHTVERMIETUNG 2026',
    calcTitle: 'Was kostet ein Segeltörn wirklich inkl. Transitlog, Reinigung & Skipper?',
    calcDesc:
      'Zusätzlich zum Basispreis fallen vor Ort Transitlog (~130 €), Endreinigung und ggf. Skipper-Gage an. Den vollständigen Rechner nach Gruppengröße und Saison finden Sie im Yachtcharter-Servicebereich.',
    calcBullets: [
      '3 Formate: Tagestour, Wochencharter (Bareboat/Skipper) & Gulet mit Crew',
      'Transparente Nebenkosten für die Marinas Göcek, Fethiye und Marmaris',
      'Direktzugang zum Flotten-Lexikon, Revierführer & Segelschulen',
    ],
    bookCharterCta: 'Zum Rechner & Yachtcharter →',
    compareFleetCta: 'Flotten-Lexikon (26 Modelle)',
    calcPilotCta: 'Revier-Quellen & Mavi Kart',
    calcSchoolCta: 'Segelschulen & KVR-Spickzettel',
    guletsEyebrow: 'TRADITION BLAUE REISE • TÜRKISCHE HOLZ-GULETS',
    guletsTitle: 'Türkische Gulets: Schwimmendes Boutique-Hotel mit Kapitän & Privatkoch',
    guletsDesc:
      'Anders als Sport-Segelyachten bieten Gulets breite Teakdecks, eigene Duschbäder in allen Kabinen und eine komplette 3–4-köpfige Crew für Navigation, Ankern und frische Bordküche.',
    guletsBullets: [
      'Unterschied zur Segelyacht, Master- vs. Doppelkabinen, Verpflegung & die schönsten Buchten',
      'Konkretes Beispiel ab Fethiye & Göcek: 24 m Gulet Afilli (5 Kabinen, Refit 2020)',
    ],
    guletsGuideCta: 'Zum großen Gulet-Ratgeber →',
    guletsPartnerCta: 'Gulet Afilli (24 m) →',
    guletsPhotoAlt: 'Weißes Holz-Gulet Afilli bei Tageslicht in einer Bucht vor Fethiye',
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
    calcEyebrow: '2026 TEKNE KİRALAMA VE BÜTÇE REHBERİ',
    calcTitle: 'Transitlog, son temizlik ve kaptan dahil tekne kiralama maliyeti nedir?',
    calcDesc:
      'Liste fiyatının üzerine eklenen zorunlu giderleri ve kişi sayısına göre gerçek kişi başı bütçeyi özel Tekne Kiralama sayfamızdaki interaktif hesaplayıcıda görebilirsiniz.',
    calcBullets: [
      '3 format: günlük tekne turu, haftalık bareboat/kaptanlı yat ve tam donanımlı gulet',
      'Göcek, Fethiye ve Marmaris marinalarındaki zorunlu evrak ve depozito detayları',
      '26 tekne modeli ansiklopedisi, seyir kılavuzu ve yelken okullarına geçiş',
    ],
    bookCharterCta: 'Hesaplayıcıyı Aç ve Tekne Seç →',
    compareFleetCta: 'Filo Ansiklopedisi (26 Model)',
    calcPilotCta: 'Seyir Kılavuzları & Mavi Kart',
    calcSchoolCta: 'Yelken Okulları & COLREG',
    guletsEyebrow: 'MAVİ YOLCULUK GELENEĞİ • AHŞAP GULETLER',
    guletsTitle: 'Türk Guletleri: Kaptan ve Özel Aşçıyla Yüzen Butik Otel Konforu',
    guletsDesc:
      'Kaptansız yelkenlilerden farklı olarak geleneksel ahşap guletler; geniş tik güverteleri, özel banyolu kabinleri ve 3–4 kişilik mürettebatıyla Göcek, Fethiye ve Kekova koylarında zahmetsiz tatil sunar.',
    guletsBullets: [
      'Master ve Double kabin farkları, kumanya/tam pansiyon yemek düzeni ve klasik rotalar',
      'Fethiye ve Göcek çıkışlı örnek tekne: 24 m Afilli Gulet (5 kabin, 2020 yenileme)',
    ],
    guletsGuideCta: 'Gulet Rehberini Oku →',
    guletsPartnerCta: 'Afilli Gulet (24 m) →',
    guletsPhotoAlt: 'Gündüz saatlerinde Fethiye koyunda demirli beyaz Afilli Gulet',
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

  // Workshops & Stores Tabs
  const [supplierTab, setSupplierTab] =
    useState<MarineSupplierEntry['category']>('chandlery');

  const activeRoute = useMemo(
    () => BLUE_CRUISE_ROUTES.find((r) => r.id === selectedRouteId) || BLUE_CRUISE_ROUTES[0],
    [selectedRouteId]
  );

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

      {/* 3. Bridge to Dedicated Yacht Rental Calculator & Deep Sub-Hubs */}
      <section id="charter-calculator" className="scroll-mt-24">
        <div className="bg-gradient-to-br from-sky-50 via-white to-cyan-50 border border-sky-200/80 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-indigo-700">
              <FaCalculator size={12} />
              <span>{ui.calcEyebrow}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {ui.calcTitle}
            </h2>
            <p className="text-sm text-slate-600 font-medium leading-relaxed">{ui.calcDesc}</p>
            <ul className="space-y-1.5 pt-1">
              {ui.calcBullets.map((item, idx) => (
                <li key={idx} className="text-xs sm:text-sm text-slate-700 font-semibold flex items-start gap-2">
                  <span className="text-sky-600 mt-0.5">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2.5 w-full lg:w-[340px] flex-shrink-0">
            <Link
              href={`/${locale}/services/yacht-rental`}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold uppercase tracking-wider transition-colors shadow-sm text-center"
            >
              <FaCalculator size={13} />
              <span>{ui.bookCharterCta}</span>
            </Link>
            <Link
              href={`/${locale}/yachting/fleet`}
              className="w-full inline-flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-sky-50 border border-sky-200 text-sky-800 text-xs font-bold transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <FaShip size={12} className="text-sky-600" />
                <span>{ui.compareFleetCta}</span>
              </span>
              <FaArrowRight size={10} />
            </Link>
            <Link
              href={`/${locale}/yachting/pilot`}
              className="w-full inline-flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-sky-50 border border-sky-200 text-slate-700 text-xs font-bold transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <FaCompass size={12} className="text-emerald-600" />
                <span>{ui.calcPilotCta}</span>
              </span>
              <FaArrowRight size={10} />
            </Link>
            <Link
              href={`/${locale}/yachting/school`}
              className="w-full inline-flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-indigo-50/70 border border-indigo-200 text-slate-700 text-xs font-bold transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <FaGraduationCap size={12} className="text-indigo-600" />
                <span>{ui.calcSchoolCta}</span>
              </span>
              <FaArrowRight size={10} />
            </Link>
          </div>
        </div>
      </section>

      {/* 3.5. Turkish Gulets & Mavi Yolculuk Feature */}
      <section id="turkish-gulets" className="scroll-mt-24">
        <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12">
          <div className="relative min-h-[240px] lg:col-span-5 bg-sky-50">
            <Image
              src="/images/partners/afilli-gulet/exterior-day.jpg"
              alt={ui.guletsPhotoAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>

          <div className="p-6 sm:p-8 lg:col-span-7 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-amber-700">
                <FaShip size={12} />
                <span>{ui.guletsEyebrow}</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {ui.guletsTitle}
              </h2>
              <p className="text-sm text-slate-600 font-medium leading-relaxed">{ui.guletsDesc}</p>
              <ul className="space-y-1.5 pt-1">
                {ui.guletsBullets.map((item, idx) => (
                  <li
                    key={idx}
                    className="text-xs sm:text-sm text-slate-700 font-semibold flex items-start gap-2"
                  >
                    <span className="text-amber-600 mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href={`/${locale}/articles/turkish-gulets-blue-cruise`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-cyan-700 hover:bg-cyan-600 text-white text-xs font-extrabold transition-colors shadow-sm"
              >
                <span>{ui.guletsGuideCta}</span>
              </Link>
              <Link
                href={`/${locale}/partners/afilli-gulet`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-50 hover:bg-cyan-50 border border-cyan-200 text-cyan-900 text-xs font-extrabold transition-colors"
              >
                <FaAnchor size={11} />
                <span>{ui.guletsPartnerCta}</span>
              </Link>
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
