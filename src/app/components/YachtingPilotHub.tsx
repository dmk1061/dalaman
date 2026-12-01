'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import ContextualMonetizationBar from './ContextualMonetizationBar';
import {
  FaAnchor,
  FaArrowRight,
  FaBookOpen,
  FaCheckCircle,
  FaClipboardCheck,
  FaCloudSun,
  FaCompass,
  FaExclamationTriangle,
  FaExternalLinkAlt,
  FaLifeRing,
  FaPassport,
  FaRedo,
  FaShieldAlt,
  FaShip,
  FaTools,
  FaWind,
} from 'react-icons/fa';
import {
  CHECKIN_ITEMS,
  FORMALITY_GUIDES,
  PILOT_RESOURCES,
  WIND_PATTERNS,
  type CheckInGroupId,
  type LocaleCode,
  type PilotResourceCategory,
  type ResourceAccessType,
} from '@/lib/yachting-pilot';

interface YachtingPilotHubProps {
  locale: LocaleCode;
}

const CHECKIN_STORAGE_KEY = 'dalaman_yachting_checkin_v1';

const PILOT_UI: Record<
  LocaleCode,
  {
    disclaimerTitle: string;
    disclaimerBody: string;
    disclaimerBullets: string[];
    sourcesEyebrow: string;
    sourcesTitle: string;
    sourcesDesc: string;
    filterAll: string;
    catCharts: string;
    catPilots: string;
    catWeather: string;
    catSafety: string;
    whySkippersLabel: string;
    regionLabel: string;
    openOfficialBtn: string;
    accessLabels: Record<ResourceAccessType, string>;
    formalitiesEyebrow: string;
    formalitiesTitle: string;
    formalitiesDesc: string;
    keyRulesLabel: string;
    warningLabel: string;
    officialSourceLabel: string;
    windEyebrow: string;
    windTitle: string;
    windDesc: string;
    planningAdviceLabel: string;
    checkinEyebrow: string;
    checkinTitle: string;
    checkinDesc: string;
    progressLabel: string;
    criticalBadge: string;
    resetChecklistBtn: string;
    allGroupsBtn: string;
    groupLabels: Record<CheckInGroupId, string>;
    crossNavTitle: string;
    crossNavDesc: string;
    fleetCta: string;
    hubCta: string;
    footerDisclaimer: string;
  }
> = {
  ru: {
    disclaimerTitle: 'НЕ ДЛЯ НАВИГАЦИИ • СПРАВОЧНЫЕ МАТЕРИАЛЫ С УЧАСТИЕМ ИИ',
    disclaimerBody:
      'Раздел НЕ содержит самописных лоций, глубин или курсов прохода. Все обзоры и подборки источников на этом сайте составлены при помощи искусственного интеллекта исключительно для берегового планирования и ознакомления. Мы не несём ответственности за посадки на мель и навигационные решения.',
    disclaimerBullets: [
      'Для прокладки курса и захода в бухты используйте только официальные карты SHOD (ENC), лицензионный картплоттер (Garmin / Navionics / C-MAP) и бумажную книгу Imray на борту.',
      'Сверяйте закрытые зоны и неработающие маяки по еженедельным извещениям SHOD (Denizcilere İlanlar), а состояние якорного грунта — по свежим отчётам шкиперов в Navily.',
    ],
    sourcesEyebrow: 'ПРОВЕРЕННЫЕ ПЕРВОИСТОЧНИКИ И ОФИЦИАЛЬНЫЕ ЛОЦИИ',
    sourcesTitle: 'Откуда шкиперы реально берут карты, лоции, погоду и извещения по Турции',
    sourcesDesc:
      'Прямые ссылки на государственную гидрографию (SHOD), авторов книги Turkish Waters Pilot (Imray), базу стоянок Navily и морские метеомодели — без пересказа «из головы».',
    filterAll: 'Все 12 источников',
    catCharts: 'Карты и гидрография',
    catPilots: 'Лоции, бухты и таможня',
    catWeather: 'Морская погода',
    catSafety: 'Береговая охрана',
    whySkippersLabel: 'Зачем шкиперу на практике:',
    regionLabel: 'Охват:',
    openOfficialBtn: 'Перейти на официальный ресурс',
    accessLabels: {
      official: 'Гос. источник',
      free: 'Бесплатно',
      freemium: 'Базово бесплатно',
      paid: 'Издание / подписка',
    },
    formalitiesEyebrow: 'ТУРЕЦКИЕ МОРСКИЕ ПРАВИЛА И БЮРОКРАТИЯ',
    formalitiesTitle: 'Transitlog, Mavi Kart / DAU, выход в Грецию и досмотры Sahil Güvenlik',
    formalitiesDesc:
      'Чёткие административные правила юго-запада Турции (провинция Мугла), за нарушение которых на воде выписывают самые крупные штрафы.',
    keyRulesLabel: 'Главные требования:',
    warningLabel: 'Риск штрафа / задержки:',
    officialSourceLabel: 'Источник регламента:',
    windEyebrow: 'КЛИМАТИЧЕСКИЙ ЛИКБЕЗ БЕЗ НАВИГАЦИИ',
    windTitle: 'Почему в регионе дуют Мельтеми, дневной бриз и ночные горные порывы',
    windDesc:
      'Физика ветров от Датчи до Каша — только для выбора правильного направления планируемой недели. Точную силу ветра проверяйте в MGM, Windy и POSEIDON.',
    planningAdviceLabel: 'Как учитывать на берегу:',
    checkinEyebrow: 'ИНТЕРАКТИВНЫЙ ИНСТРУМЕНТ НА ПИРСЕ (СОХРАНЯЕТСЯ В БРАУЗЕРЕ)',
    checkinTitle: 'Чек-лист приёмки чартерной яхты (Check-in • 24 пункта)',
    checkinDesc:
      'Отмечайте проверенные узлы прямо с телефона на пирсе — отметки сохраняются автоматически. Особое внимание уделите критическим пунктам, защищающим депозит €2 000–5 000.',
    progressLabel: 'Проверено пунктов:',
    criticalBadge: 'Важно для депозита / безопасности',
    resetChecklistBtn: 'Сбросить отметки',
    allGroupsBtn: 'Все 24 пункта',
    groupLabels: {
      hull: 'Корпус и динги',
      rig: 'Такелаж и паруса',
      anchor: 'Якорь и швартовы',
      engine: 'Двигатель и системы',
      safety: 'Навигация и бумаги',
    },
    crossNavTitle: 'Дальше по яхтенному разделу',
    crossNavDesc:
      'Выберите конкретную модель яхты под экипаж или вернитесь к 3D-карте марин, верфей и калькулятору бюджета.',
    fleetCta: 'Энциклопедия флота (26 моделей)',
    hubCta: 'Главный яхтенный хаб (3D-карта и смета)',
    footerDisclaimer:
      'Напоминание: все карты, описания и подборки ссылок на dalaman.info сформированы с участием ИИ в справочных целях (NOT FOR NAVIGATION). Всегда используйте сертифицированные морские карты и действующие извещения SHOD.',
  },
  en: {
    disclaimerTitle: 'NOT FOR NAVIGATION • AI-ASSISTED REFERENCE PORTAL',
    disclaimerBody:
      'This guide does NOT publish AI-invented depths, harbor approaches or waypoint courses. All reference lists and map previews on this site are AI-curated strictly for onshore planning and carry zero navigational warranty.',
    disclaimerBullets: [
      'For passage making and harbor entry, rely exclusively on official SHOD (ENC) charts, your onboard licensed chartplotter (Garmin / Navionics / C-MAP) and Imray paper/digital pilots.',
      'Check active military zones and unlit beacons via SHOD Notices to Mariners, and verify current holding-ground reports via Navily.',
    ],
    sourcesEyebrow: 'VERIFIED PRIMARY SOURCES & OFFICIAL PILOTS',
    sourcesTitle: 'Where skippers actually source Turkish charts, pilot updates, weather & clearance rules',
    sourcesDesc:
      'Direct links to the Turkish Navy Hydrographic Office (SHOD), Imray’s Heikell Pilot & free supplements, Navily anchorage reviews and marine weather models.',
    filterAll: 'All 12 Sources',
    catCharts: 'Official Charts & ENC',
    catPilots: 'Pilots, Bays & Customs',
    catWeather: 'Marine Weather Models',
    catSafety: 'Coast Guard & SAR',
    whySkippersLabel: 'Why skippers use it:',
    regionLabel: 'Coverage:',
    openOfficialBtn: 'Open Primary Resource',
    accessLabels: {
      official: 'Official Authority',
      free: 'Free Access',
      freemium: 'Freemium',
      paid: 'Paid Edition / Sub',
    },
    formalitiesEyebrow: 'TURKISH MARITIME FORMALITIES & COMPLIANCE',
    formalitiesTitle: 'Transitlog, Mavi Kart / DAU Holding Tanks, Greece Check-Out & Coast Guard',
    formalitiesDesc:
      'Zero-navigation-risk administrative realities in Muğla Province where unaware charter crews pick up avoidable fines.',
    keyRulesLabel: 'Key Rules:',
    warningLabel: 'Compliance Warning:',
    officialSourceLabel: 'Primary Source:',
    windEyebrow: 'ONSHORE WIND BRIEFING (NON-NAVIGATIONAL)',
    windTitle: 'Understanding Meltemi, Afternoon Sea Breezes & Nocturnal Mountain Gusts',
    windDesc:
      'High-level seasonal physics for planning your itinerary direction — always verify day-of forecasts on MGM, Windy and POSEIDON.',
    planningAdviceLabel: 'Planning Takeaway:',
    checkinEyebrow: 'INTERACTIVE DOCKSIDE TOOL (SAVED LOCALLY ON YOUR DEVICE)',
    checkinTitle: 'Charter Yacht Check-In Inspection Checklist (24 Points)',
    checkinDesc:
      'Tick items off on your phone during marina handover — progress saves automatically in your browser. Pay extra attention to flagged safety & deposit items.',
    progressLabel: 'Items Checked:',
    criticalBadge: 'Deposit / Safety Critical',
    resetChecklistBtn: 'Reset Checklist',
    allGroupsBtn: 'All 24 Points',
    groupLabels: {
      hull: 'Hull & Dinghy',
      rig: 'Rig & Sails',
      anchor: 'Anchor & Mooring',
      engine: 'Engine & Systems',
      safety: 'Electronics & Papers',
    },
    crossNavTitle: 'Continue Exploring the Yachting Portal',
    crossNavDesc:
      'Compare 26 real charter yacht models side-by-side or return to the 3D marina map and realistic weekly budget calculator.',
    fleetCta: '26-Model Fleet Encyclopedia',
    hubCta: 'Main Yachting Hub (3D Map & Calc)',
    footerDisclaimer:
      'Reminder: map previews and curated links on dalaman.info are AI-assisted informational summaries (NOT FOR NAVIGATION). Always navigate using official SHOD charts and onboard instruments.',
  },
  de: {
    disclaimerTitle: 'NICHT FÜR DIE NAVIGATION • KI-GESTÜTZTES NACHSCHLAGEWERK',
    disclaimerBody:
      'Diese Seite veröffentlicht KEINE von KI erfundenen Wassertiefen oder Ansteuerungskurse. Alle Übersichten und Kartenansichten auf dieser Website wurden mithilfe von KI ausschließlich zur Vorplanung an Land zusammengestellt.',
    disclaimerBullets: [
      'Für die echte Schiffsführung nutzen Sie ausschließlich amtliche SHOD-Seekarten (ENC), lizenzierte Bord-Kartenplotter sowie aktuelle Imray-Revierführer.',
      'Sperrgebiete und ausgefallene Seezeichen prüfen Sie direkt über die wöchentlichen Bekanntmachungen des SHOD, aktuelle Ankerbewertungen über Navily.',
    ],
    sourcesEyebrow: 'GEPRÜFTE PRIMÄRQUELLEN & AMTLICHE REVIERFÜHRER',
    sourcesTitle: 'Wo Skipper echte Seekarten, Imray-Nachträge, Seewetter & Zollregeln abrufen',
    sourcesDesc:
      'Direkte Links zur türkischen Marine-Hydrographie (SHOD), Imrays Turkish Waters Pilot samt Gratis-Updates, Navily-Ankerbuchten und Wettermodellen.',
    filterAll: 'Alle 12 Quellen',
    catCharts: 'Seekarten & Hydrographie',
    catPilots: 'Revierführer & Zoll',
    catWeather: 'Seewetter-Modelle',
    catSafety: 'Küstenwache & Seenot',
    whySkippersLabel: 'Nutzen für Skipper:',
    regionLabel: 'Abdeckung:',
    openOfficialBtn: 'Original-Portal öffnen',
    accessLabels: {
      official: 'Amtliche Behörde',
      free: 'Kostenlos',
      freemium: 'Basis kostenlos',
      paid: 'Buch / Abo',
    },
    formalitiesEyebrow: 'TÜRKISCHE VORSCHRIFTEN & FORMALITÄTEN',
    formalitiesTitle: 'Transitlog, Mavi Kart / DAU-Abwasserpflicht, Griechenland & Küstenwache',
    formalitiesDesc:
      'Rechtliche und administrative Pflichtpunkte in der Provinz Muğla, bei deren Missachtung empfindliche Bußgelder drohen.',
    keyRulesLabel: 'Wesentliche Regeln:',
    warningLabel: 'Bußgeld-/Kontrollrisiko:',
    officialSourceLabel: 'Quelle:',
    windEyebrow: 'KLIMA-ÜBERBLICK (KEINE NAVIGATIONSANWEISUNG)',
    windTitle: 'Meltemi, Nachmittags-Thermik & nächtliche Fallböen richtig einordnen',
    windDesc:
      'Grundlegende Windmechanik zwischen Datça und Kaş zur Wahl der Törnrichtung. Aktuelle Vorhersagen immer bei MGM, Windy & POSEIDON prüfen.',
    planningAdviceLabel: 'Für die Vorplanung:',
    checkinEyebrow: 'INTERAKTIVES STEG-WERKZEUG (LOKAL GESPEICHERT)',
    checkinTitle: 'Charter-Übernahme-Checkliste (24 Punkte)',
    checkinDesc:
      'Haken Sie jeden Prüfpunkt direkt am Steg auf dem Smartphone ab — Ihr Fortschritt bleibt im Browser gespeichert und schützt die Kaution.',
    progressLabel: 'Geprüfte Punkte:',
    criticalBadge: 'Kautions-/Sicherheitsrelevant',
    resetChecklistBtn: 'Zurücksetzen',
    allGroupsBtn: 'Alle 24 Punkte',
    groupLabels: {
      hull: 'Rumpf & Beiboot',
      rig: 'Rigg & Segel',
      anchor: 'Anker & Landleinen',
      engine: 'Motor & Technik',
      safety: 'Elektronik & Papiere',
    },
    crossNavTitle: 'Weiter im Yachting-Bereich',
    crossNavDesc:
      'Vergleichen Sie 26 Charter-Modelle direkt nebeneinander oder kehren Sie zur 3D-Marina-Karte und zum Kostenrechner zurück.',
    fleetCta: 'Flotten-Lexikon (26 Modelle)',
    hubCta: 'Haupt-Yachting-Hub (3D-Karte)',
    footerDisclaimer:
      'Hinweis: Kartenansichten und kuratierte Links auf dalaman.info wurden KI-gestützt zur reinen Information erstellt (NOT FOR NAVIGATION). Nutzen Sie zur Schiffsführung stets amtliche Seekarten.',
  },
  tr: {
    disclaimerTitle: 'SEYİR AMAÇLI DEĞİLDİR (NOT FOR NAVIGATION) • YAPAY ZEKÂ DESTEKLİ REHBER',
    disclaimerBody:
      'Bu sayfada yapay zekâ tarafından uydurulmuş derinlik veya rota koordinatı yer ALMAZ. Sitedeki tüm haritalar ve kaynak derlemeleri yapay zekâ desteğiyle yalnızca kıyıdan ön bilgilendirme amacıyla hazırlanmıştır.',
    disclaimerBullets: [
      'Gerçek deniz seyri için yalnızca SHOD resmî ENC deniz haritalarını, lisanslı tekne chartplotter cihazını ve güncel basılı kılavuz kitapları kullanın.',
      'Yasak sahalar ve fener güncellemeleri için SHOD Denizcilere İlanlar bültenini, güncel koy dip durumu için Navily kaptan yorumlarını kontrol edin.',
    ],
    sourcesEyebrow: 'DOĞRULANMIŞ RESMÎ KAYNAKLAR VE KILAVUZLAR',
    sourcesTitle: 'Kaptanların gerçek harita, kılavuz güncellemesi, hava tahmini ve gümrük kaynağı listesi',
    sourcesDesc:
      'SHOD Hidrografi Dairesi, Imray Turkish Waters Pilot ve ücretsiz ekleri, Navily koy değerlendirmeleri ve deniz hava tahmin portallarına doğrudan bağlantılar.',
    filterAll: 'Tüm 12 Kaynak',
    catCharts: 'Harita & Hidrografi',
    catPilots: 'Kılavuz, Koy & Gümrük',
    catWeather: 'Deniz Hava Tahmini',
    catSafety: 'Sahil Güvenlik',
    whySkippersLabel: 'Kaptana sağladığı fayda:',
    regionLabel: 'Kapsam:',
    openOfficialBtn: 'Resmî Kaynağa Git',
    accessLabels: {
      official: 'Resmî Kurum',
      free: 'Ücretsiz',
      freemium: 'Temel Ücretsiz',
      paid: 'Kitap / Abonelik',
    },
    formalitiesEyebrow: 'TÜRKİYE DENİZCİLİK PROSEDÜRLERİ VE CEZA RİSKLERİ',
    formalitiesTitle: 'Transitlog, Mavi Kart / DAU Sistemi, Yunanistan Çıkışı ve Sahil Güvenlik',
    formalitiesDesc:
      'Muğla koylarında özellikle Özel Çevre Koruma Bölgelerinde uyulması gereken resmî kurallar ve denetim maddeleri.',
    keyRulesLabel: 'Temel Kurallar:',
    warningLabel: 'Ceza / İşlem Uyarısı:',
    officialSourceLabel: 'Resmî Referans:',
    windEyebrow: 'RÜZGAR FİZİĞİ (SEYİR TALİMATI DEĞİLDİR)',
    windTitle: 'Meltem, Öğleden Sonra Termal Meltemi ve Gece Dağ Sağanakları',
    windDesc:
      'Datça’dan Kaş’a rota yönünü seçerken göz önünde bulundurulan genel rüzgar düzeni — günlük tahmin için daima MGM, Windy ve POSEIDON’a bakın.',
    planningAdviceLabel: 'Planlama Notu:',
    checkinEyebrow: 'İSKELEDE İNTERAKTİF KONTROL ARACI (TARAYICIDA KAYDEDİLİR)',
    checkinTitle: 'Kiralık Tekne Teslim Alma (Check-in) Listesi — 24 Madde',
    checkinDesc:
      'Marinada tekneyi teslim alırken maddeleri telefonunuzdan işaretleyin; seçimleriniz tarayıcıda saklanır. Özellikle depozito ve güvenlik maddelerine dikkat edin.',
    progressLabel: 'Kontrol edilen:',
    criticalBadge: 'Depozito / Güvenlik Kritiği',
    resetChecklistBtn: 'Listeyi Sıfırla',
    allGroupsBtn: 'Tüm 24 Madde',
    groupLabels: {
      hull: 'Gövde & Bot',
      rig: 'Arma & Yelken',
      anchor: 'Demir & Halatlar',
      engine: 'Motor & Sistemler',
      safety: 'Elektronik & Evrak',
    },
    crossNavTitle: 'Yatçılık Bölümünde Devam Edin',
    crossNavDesc:
      '26 popüler kiralık tekne modelini kıyaslayın veya 3D marina haritası ve haftalık bütçe hesaplayıcıya dönün.',
    fleetCta: '26 Tekne Filo Ansiklopedisi',
    hubCta: 'Ana Yatçılık Portalı (3D Harita)',
    footerDisclaimer:
      'Hatırlatma: dalaman.info üzerindeki harita ve kaynak özetleri yapay zekâ desteğiyle bilgilendirme amaçlı hazırlanmıştır (NOT FOR NAVIGATION). Seyir için daima resmî SHOD haritalarını kullanın.',
  },
};

const ACCESS_BADGE_CLASS: Record<ResourceAccessType, string> = {
  official: 'bg-sky-100 text-sky-900 border border-sky-200',
  free: 'bg-emerald-100 text-emerald-900',
  freemium: 'bg-sky-100 text-sky-900',
  paid: 'bg-amber-100 text-amber-900',
};

const GROUP_ICONS: Record<CheckInGroupId, React.ReactNode> = {
  hull: <FaShip size={13} />,
  rig: <FaWind size={13} />,
  anchor: <FaAnchor size={13} />,
  engine: <FaTools size={13} />,
  safety: <FaLifeRing size={13} />,
};

export default function YachtingPilotHub({ locale }: YachtingPilotHubProps) {
  const ui = PILOT_UI[locale];

  const [resourceCat, setResourceCat] = useState<'all' | PilotResourceCategory>('all');
  const [checkInGroup, setCheckInGroup] = useState<'all' | CheckInGroupId>('all');
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CHECKIN_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setCheckedIds(parsed.filter((v): v is string => typeof v === 'string'));
        }
      }
    } catch {
      // Ignore storage read errors in private/restricted browsers
    }
  }, []);

  const persistChecked = (next: string[]) => {
    setCheckedIds(next);
    try {
      window.localStorage.setItem(CHECKIN_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write errors
    }
  };

  const toggleCheckItem = (id: string) => {
    if (checkedIds.includes(id)) {
      persistChecked(checkedIds.filter((item) => item !== id));
    } else {
      persistChecked([...checkedIds, id]);
    }
  };

  const handleResetChecklist = () => {
    persistChecked([]);
  };

  const filteredResources = useMemo(
    () =>
      resourceCat === 'all'
        ? PILOT_RESOURCES
        : PILOT_RESOURCES.filter((r) => r.category === resourceCat),
    [resourceCat]
  );

  const filteredCheckIn = useMemo(
    () =>
      checkInGroup === 'all'
        ? CHECKIN_ITEMS
        : CHECKIN_ITEMS.filter((item) => item.group === checkInGroup),
    [checkInGroup]
  );

  const checkedCount = checkedIds.length;
  const totalCheckIn = CHECKIN_ITEMS.length;
  const progressPct = Math.round((checkedCount / totalCheckIn) * 100);

  return (
    <div className="portal-container py-10 md:py-14 space-y-14">
      {/* 0. Mandatory NOT FOR NAVIGATION Disclaimer Banner */}
      <section aria-label={ui.disclaimerTitle}>
        <div className="rounded-3xl border-2 border-amber-400 bg-amber-50/95 p-6 shadow-sm space-y-3">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow">
              <FaExclamationTriangle size={20} />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-sm sm:text-base font-extrabold uppercase tracking-wide text-amber-950">
                {ui.disclaimerTitle}
              </h2>
              <p className="text-xs sm:text-sm text-amber-950 font-semibold leading-relaxed">
                {ui.disclaimerBody}
              </p>
            </div>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
            {ui.disclaimerBullets.map((line, i) => (
              <li
                key={i}
                className="rounded-2xl bg-white/85 border border-amber-200 px-3.5 py-2.5 text-xs text-amber-950 font-medium leading-relaxed"
              >
                {line}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 1. Primary Authoritative Sources Directory */}
      <section id="official-sources" className="scroll-mt-24 space-y-6">
        <div className="space-y-2 max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-sky-700">
            <FaBookOpen size={12} />
            <span>{ui.sourcesEyebrow}</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {ui.sourcesTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium">{ui.sourcesDesc}</p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'all', label: ui.filterAll, icon: <FaCompass size={12} /> },
              { id: 'charts', label: ui.catCharts, icon: <FaCompass size={12} /> },
              { id: 'pilots', label: ui.catPilots, icon: <FaBookOpen size={12} /> },
              { id: 'weather', label: ui.catWeather, icon: <FaCloudSun size={12} /> },
              { id: 'safety', label: ui.catSafety, icon: <FaShieldAlt size={12} /> },
            ] as const
          ).map((tab) => {
            const active = resourceCat === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setResourceCat(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold inline-flex items-center gap-2 border transition-all ${
                  active
                    ? 'bg-sky-600 border-sky-600 text-white shadow'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-sky-400'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredResources.map((res) => (
            <article
              key={res.id}
              className="rounded-3xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col justify-between gap-4 hover:border-sky-300 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider ${ACCESS_BADGE_CLASS[res.accessType]}`}
                  >
                    {ui.accessLabels[res.accessType]}
                  </span>
                  <span className="text-[11px] font-bold text-slate-500">{res.badge[locale]}</span>
                </div>

                <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                  {res.name}
                </h3>
                <p className="text-[11px] font-bold text-sky-700">{res.publisher}</p>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {res.description[locale]}
                </p>

                <div className="rounded-2xl bg-slate-50 border border-slate-100 p-3 text-xs text-slate-700 leading-relaxed">
                  <span className="font-extrabold text-slate-900 block mb-0.5">
                    {ui.whySkippersLabel}
                  </span>
                  {res.whySkippersUse[locale]}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 space-y-2.5">
                <p className="text-[11px] font-semibold text-slate-500">
                  <span className="font-bold text-slate-700">{ui.regionLabel}</span>{' '}
                  {res.regionHint[locale]}
                </p>
                <a
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold transition-colors"
                >
                  <span>{ui.openOfficialBtn}</span>
                  <FaExternalLinkAlt size={10} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2. Turkish Maritime Formalities & Regulations */}
      <section id="formalities" className="scroll-mt-24 space-y-6">
        <div className="space-y-2 max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-indigo-700">
            <FaPassport size={12} />
            <span>{ui.formalitiesEyebrow}</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {ui.formalitiesTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium">{ui.formalitiesDesc}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {FORMALITY_GUIDES.map((card) => (
            <div
              key={card.id}
              className="rounded-3xl bg-white border border-slate-200 shadow-sm p-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <span className="inline-flex px-2.5 py-0.5 rounded-md bg-indigo-50 border border-indigo-200 text-indigo-800 text-[10px] font-extrabold tracking-wider">
                  {card.code}
                </span>
                <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
                  {card.title[locale]}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {card.summary[locale]}
                </p>

                <div className="space-y-1.5">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                    {ui.keyRulesLabel}
                  </p>
                  <ul className="space-y-1.5">
                    {card.keyRules[locale].map((rule, idx) => (
                      <li
                        key={idx}
                        className="text-xs text-slate-700 leading-relaxed flex items-start gap-2"
                      >
                        <FaCheckCircle size={12} className="text-emerald-600 shrink-0 mt-0.5" />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs text-rose-950 font-semibold leading-relaxed">
                  <span className="font-extrabold block mb-0.5">{ui.warningLabel}</span>
                  {card.warningNote[locale]}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-slate-500">{ui.officialSourceLabel}</span>
                <a
                  href={card.officialSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-extrabold text-sky-700 hover:text-sky-900"
                >
                  <span>{card.officialSourceName}</span>
                  <FaExternalLinkAlt size={10} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. General Onshore Wind Briefing */}
      <section id="wind-patterns" className="scroll-mt-24 space-y-6">
        <div className="space-y-2 max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-cyan-700">
            <FaWind size={12} />
            <span>{ui.windEyebrow}</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {ui.windTitle}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium">{ui.windDesc}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {WIND_PATTERNS.map((wind) => (
            <div
              key={wind.id}
              className="rounded-3xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <span className="inline-flex px-2.5 py-0.5 rounded-md bg-cyan-50 text-cyan-900 text-[10px] font-extrabold">
                  {wind.season[locale]}
                </span>
                <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                  {wind.name[locale]}
                </h3>
                <p className="text-xs font-extrabold text-sky-700">{wind.typicalForce}</p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {wind.summary[locale]}
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs text-slate-800 font-semibold leading-relaxed">
                <span className="font-extrabold text-slate-900 block mb-0.5">
                  {ui.planningAdviceLabel}
                </span>
                {wind.planningAdvice[locale]}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Interactive Check-In Checklist */}
      <section id="checkin-checklist" className="scroll-mt-24 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-emerald-700">
              <FaClipboardCheck size={12} />
              <span>{ui.checkinEyebrow}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {ui.checkinTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium">{ui.checkinDesc}</p>
          </div>

          <button
            type="button"
            onClick={handleResetChecklist}
            disabled={checkedCount === 0}
            className="self-start lg:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-rose-400 hover:text-rose-700 disabled:opacity-45 disabled:pointer-events-none text-slate-700 text-xs font-extrabold transition-colors"
          >
            <FaRedo size={11} />
            <span>{ui.resetChecklistBtn}</span>
          </button>
        </div>

        {/* Progress Card & Group Filter */}
        <div className="rounded-3xl bg-gradient-to-br from-emerald-50/90 via-white to-sky-50/70 border border-emerald-200/80 text-slate-900 shadow-sm p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">
              {ui.progressLabel} {checkedCount} / {totalCheckIn} ({progressPct}%)
            </span>
            <div className="w-full sm:w-64 h-2.5 rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full bg-emerald-600 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCheckInGroup('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold border transition-colors ${
                checkInGroup === 'all'
                  ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-emerald-300'
              }`}
            >
              {ui.allGroupsBtn}
            </button>
            {(['hull', 'rig', 'anchor', 'engine', 'safety'] as CheckInGroupId[]).map((grp) => {
              const active = checkInGroup === grp;
              return (
                <button
                  key={grp}
                  type="button"
                  onClick={() => setCheckInGroup(grp)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold border inline-flex items-center gap-1.5 transition-colors ${
                    active
                      ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-emerald-300'
                  }`}
                >
                  {GROUP_ICONS[grp]}
                  <span>{ui.groupLabels[grp]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Checklist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredCheckIn.map((item) => {
            const isChecked = checkedIds.includes(item.id);
            return (
              <label
                key={item.id}
                className={`cursor-pointer rounded-2xl border p-4 flex items-start gap-3.5 transition-all ${
                  isChecked
                    ? 'bg-emerald-50/75 border-emerald-400'
                    : 'bg-white border-slate-200 hover:border-sky-300'
                }`}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleCheckItem(item.id)}
                  className="mt-1 w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 shrink-0"
                />
                <div className="space-y-1 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                      {GROUP_ICONS[item.group]}
                      <span>{ui.groupLabels[item.group]}</span>
                    </span>
                    {item.critical && (
                      <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 text-[10px] font-extrabold">
                        {ui.criticalBadge}
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-sm font-extrabold leading-snug ${
                      isChecked ? 'line-through text-emerald-900/70' : 'text-slate-900'
                    }`}
                  >
                    {item.title[locale]}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.detail[locale]}</p>
                </div>
              </label>
            );
          })}
        </div>
      </section>

      {/* Cross-links & Bottom Reminder */}
      <section className="space-y-4">
        <div className="rounded-3xl bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 border border-sky-200/80 text-slate-900 shadow-sm p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-xl">
            <h3 className="text-lg font-extrabold text-sky-900">{ui.crossNavTitle}</h3>
            <p className="text-xs sm:text-sm text-slate-600">{ui.crossNavDesc}</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href={`/${locale}/yachting/fleet`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold transition-colors shadow-sm"
            >
              <FaShip size={12} />
              <span>{ui.fleetCta}</span>
              <FaArrowRight size={10} />
            </Link>
            <Link
              href={`/${locale}/yachting`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-sky-50 border border-sky-200 text-slate-800 text-xs font-extrabold transition-colors"
            >
              <FaCompass size={12} className="text-cyan-600" />
              <span>{ui.hubCta}</span>
            </Link>
          </div>
        </div>

        <p className="text-xs text-slate-500 text-center max-w-4xl mx-auto leading-relaxed font-medium">
          {ui.footerDisclaimer}
        </p>
      </section>

      <ContextualMonetizationBar locale={locale} preset="yachting_deep" />
    </div>
  );
}
