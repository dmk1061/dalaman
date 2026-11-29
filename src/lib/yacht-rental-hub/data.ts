import {
  BookingPlatformItem,
  CharterFormatCard,
  HiddenCostItem,
  LocaleCode,
  PortEmbarkationItem,
  YachtRentalFaq,
} from './types';

export function resolveYachtRentalLocale(raw?: string): LocaleCode {
  if (raw === 'ru' || raw === 'en' || raw === 'de' || raw === 'tr') {
    return raw;
  }
  return 'en';
}

export const CHARTER_FORMATS: CharterFormatCard[] = [
  {
    id: 'daily',
    image: '/images/yachting-fleet/azimut-motoryacht.jpg',
    badge: {
      ru: 'ФОРМАТ 1 • 1 ДЕНЬ БЕЗ НОЧЁВКИ',
      en: 'FORMAT 1 • SINGLE-DAY CHARTER',
      de: 'FORMAT 1 • TAGESCHARTER',
      tr: 'FORMAT 1 • GÜNLÜK ÖZEL TUR',
    },
    title: {
      ru: 'Дневная прогулка на катере, яхте или мини-гулете',
      en: 'Private Day Charter (Motorboat, Sailing or Small Gulet)',
      de: 'Privater Tagesausflug (Motoryacht, Segelboot oder kleines Gulet)',
      tr: 'Özel Günlük Tekne, Motoryat veya Gulet Turu',
    },
    subtitle: {
      ru: 'Старт ~10:00 → возвращение ~17:00 в марину Гёджека или Фетхие',
      en: '10:00 embarkation → 17:00 return into Göcek, Fethiye or Marmaris',
      de: '10:00 Ablegen → 17:00 Rückkehr in Göcek, Fethiye oder Marmaris',
      tr: '10:00 hareket → 17:00 Göcek, Fethiye veya Marmaris dönüş',
    },
    durationLabel: {
      ru: '6–7 часов в море',
      en: '6–7 hours at sea',
      de: '6–7 Std. auf See',
      tr: '6–7 saat denizde',
    },
    guestsRange: {
      ru: '4–12 гостей на судно',
      en: '4–12 guests per boat',
      de: '4–12 Gäste pro Boot',
      tr: '4–12 misafir / tekne',
    },
    priceRangeEur: {
      ru: '€450–€1 100 / день за всю лодку',
      en: '€450–€1,100 / day per boat',
      de: '450–1.100 € / Tag für das Boot',
      tr: '€450–€1.100 / günlük tekne',
    },
    crewModel: {
      ru: 'Капитан и матрос всегда включены (права не нужны)',
      en: 'Captain & deckhand always included (no license needed)',
      de: 'Kapitän & Matrose inklusive (kein Schein nötig)',
      tr: 'Kaptan ve miço dahil (ehliyet gerekmez)',
    },
    included: {
      ru: 'Топливо по стандартному маршруту «12 островов», часто обед из рыбы/мезе (у гулетов), SUP и маски.',
      en: 'Standard 12-Islands route fuel, masks/SUP boards, and often onboard freshly grilled lunch (on gulets).',
      de: 'Standard-Treibstoff für die 12-Inseln-Runde, Schnorchel/SUP & bei Gulets oft Mittagessen an Bord.',
      tr: '12 Adalar standart yakıtı, şnorkel/SUP ve çoğu gulette öğle yemeği fiyata dahildir.',
    },
    extraCosts: {
      ru: 'На скоростных моторных катерах топливо при дальних переходах считают по моточасам/литрам отдельно; алкоголь обычно оплачивается сверх.',
      en: 'High-speed motor yachts often charge fuel separately beyond slow cruising; drinks/alcohol usually extra.',
      de: 'Bei schnellen Motoryachten wird Zusatz-Treibstoff teils nach Motorstunden berechnet; Getränke meist extra.',
      tr: 'Süratli motoryatlarda ekstra yol yakıtı ve alkollü içecekler genellikle fiyata dahil değildir.',
    },
    bestFor: {
      ru: 'Семьям и компаниям, которые хотят без отеля на воде провести день в тихих бухтах без толпы групповых корабликов.',
      en: 'Families & groups wanting a private day hopping quiet bays without staying overnight onboard.',
      de: 'Familien & Gruppen, die ohne Übernachtung einsame Buchten abseits der Ausflugsdampfer genießen wollen.',
      tr: 'Konaklama yapmadan kalabalık tur teknelerinden uzak, sakin koylarda özel bir gün geçirmek isteyenler için.',
    },
  },
  {
    id: 'gulet_week',
    image: '/images/yachting-fleet/turkish-gulet.jpg',
    badge: {
      ru: 'ФОРМАТ 2 • «BLUE CRUISE» С ПОЛНЫМ ЭКИПАЖЕМ',
      en: 'FORMAT 2 • CREWED TURKISH GULET (BLUE CRUISE)',
      de: 'FORMAT 2 • GULET MIT FULL-CREW (BLAUE REISE)',
      tr: 'FORMAT 2 • MÜRETTEBATLI MAVİ YOLCULUK GULETİ',
    },
    title: {
      ru: 'Недельный турецкий гулет (капитан, шеф-повар и матросы)',
      en: 'Weekly Crewed Wooden Gulet (Captain, Private Chef & Sailors)',
      de: 'Wöchentliches Holz-Gulet (Kapitän, Privatkoch & Crew)',
      tr: 'Haftalık Mürettebatlı Ahşap Gulet (Kaptan + Aşçı)',
    },
    subtitle: {
      ru: 'Формат «плавучего бутик-отеля»: вы только отдыхаете, готовит и швартуется команда',
      en: 'Floating boutique hotel: crew handles navigation, mooring, cleaning and Mediterranean meals',
      de: 'Schwimmendes Boutique-Hotel: die Crew übernimmt Navigation, Kochen, Anlegen und Service',
      tr: 'Yüzen butik otel konforu: rota, yemek, servis ve bağlama tamamen profesyonel ekipte',
    },
    durationLabel: {
      ru: '7 ночей (суббота → суббота)',
      en: '7 nights (Saturday → Saturday)',
      de: '7 Nächte (Samstag → Samstag)',
      tr: '7 gece (Cumartesi → Cumartesi)',
    },
    guestsRange: {
      ru: '6–16 гостей (4–8 кают с санузлами)',
      en: '6–16 guests (4–8 en-suite cabins)',
      de: '6–16 Gäste (4–8 Kabinen mit eigenem Bad)',
      tr: '6–16 misafir (4–8 duşlu kabin)',
    },
    priceRangeEur: {
      ru: '€7 500–€25 000+ / нед. за весь гулет',
      en: '€7,500–€25,000+ / week per gulet',
      de: '7.500–25.000+ € / Woche für das ganze Gulet',
      tr: '€7.500–€25.000+ / haftalık gulet',
    },
    crewModel: {
      ru: 'Полный экипаж 3–5 человек живёт на борту',
      en: 'Full 3–5 person crew (zero sailing skills needed)',
      de: 'Komplette 3–5-köpfige Crew an Bord',
      tr: '3–5 kişilik tam mürettebat (kaptan, aşçı, gemici)',
    },
    included: {
      ru: 'Аренда судна, работа экипажа, постельное бельё, 3–4 часа хода на двигателе в день (на стандартных гулетах), каяки и снасти.',
      en: 'Boat charter, full crew service, linens, water toys, and typically 3–4 hours daily cruising fuel inside Muğla bays.',
      de: 'Schiffsmiete, Crew-Service, Bettwäsche, Wassersportzeug & meist 3–4 Std. Motorfahrt pro Tag.',
      tr: 'Tekne kirası, ekip hizmeti, havlu/nevresim ve genellikle günlük 3–4 saatlik standart seyir yakıtı.',
    },
    extraCosts: {
      ru: 'Питание и напитки оплачиваются отдельно (Full Board €55–€90/чел./день либо по факту чеков APA 20–30%) + чаевые команде 5–10% + частные марины.',
      en: 'Provisions & drinks extra (Full Board €55–€90/person/day or 20–30% APA) + customary 5–10% crew gratuity + private marina berths.',
      de: 'Verpflegung & Getränke extra (Vollpension 55–90 €/Pers./Tag oder 20–30 % APA) + 5–10 % Crew-Trinkgeld.',
      tr: 'Kumanya/menü (€55–€90/kişi/gün veya %20–30 APA), %5–10 ekip bahşişi ve özel marina palamar ücretleri hariçtir.',
    },
    bestFor: {
      ru: 'Большим семьям, друзьям на юбилей или 2–4 семьям с детьми: максимальная ширина палубы и 0 бытовых забот.',
      en: 'Multi-generational families or 3–6 couples seeking maximum deck space and zero cooking/anchoring chores.',
      de: 'Mehrgenerationen-Familien oder Freundesgruppen mit Wunsch nach maximalem Platz und Rundum-Service.',
      tr: 'Kalabalık aileler ve arkadaş grupları için sıfır mutfak/bağlama zahmetiyle tam dinlenme.',
    },
  },
  {
    id: 'bareboat_week',
    image: '/images/yachting-fleet/catamaran-sail.jpg',
    badge: {
      ru: 'ФОРМАТ 3 • ПАРУСНИК / КАТАМАРАН (BAREBOAT)',
      en: 'FORMAT 3 • SAILING MONOHULL OR CATAMARAN',
      de: 'FORMAT 3 • SEGELYACHT / KATAMARAN (BAREBOAT)',
      tr: 'FORMAT 3 • YELKENLİ / KATAMARAN KİRALAMA',
    },
    title: {
      ru: 'Недельный чартер парусной яхты или катамарана',
      en: 'Weekly Bareboat / Skippered Sailing Yacht or Catamaran',
      de: 'Wochencharter Segelyacht oder Katamaran (mit/ohne Skipper)',
      tr: 'Haftalık Yelkenli veya Katamaran (Kaptanlı / Kaptansız)',
    },
    subtitle: {
      ru: 'Классика яхтинга: суббота 17:00 → суббота 09:00, сам себе капитан или наёмный шкипер',
      en: 'Classic Saturday 17:00 → Saturday 09:00 charter slot; self-skippered or hire a freelance skipper',
      de: 'Klassischer Törn Samstag 17:00 → Samstag 09:00; selbst steuern (mit Schein) oder mit Skipper',
      tr: 'Cumartesi 17:00 → Cumartesi 09:00 klasik haftalık kiralama; ehliyetiniz varsa kaptansız',
    },
    durationLabel: {
      ru: '7–14 дней (шаг — неделя)',
      en: '7–14 days (weekly blocks)',
      de: '7–14 Tage (Wochenrhythmus)',
      tr: '7–14 gün (haftalık)',
    },
    guestsRange: {
      ru: '4–10 гостей (3–5 кают)',
      en: '4–10 guests (3–5 cabins)',
      de: '4–10 Gäste (3–5 Kabinen)',
      tr: '4–10 misafir (3–5 kabin)',
    },
    priceRangeEur: {
      ru: 'Парус €2 600–€5 200 · Кат €4 800–€9 500 / нед.',
      en: 'Monohull €2,600–€5,200 · Cat €4,800–€9,500 / wk',
      de: 'Mono 2.600–5.200 € · Kat 4.800–9.500 € / Wo.',
      tr: 'Tek gövde €2.600–€5.200 · Kat €4.800–€9.500',
    },
    crewModel: {
      ru: 'Лицензия шкипера (IYT/RYA/ICC) либо наёмный шкипер (€180–€220/день)',
      en: 'Valid IYT/RYA/ICC license required, or add hired skipper (~€180–€220/day)',
      de: 'Führerschein (SBF See/ICC/IYT) nötig oder Skipper zubuchen (~180–220 €/Tag)',
      tr: 'ADB / IYT / RYA belgesi gerekir; yoksa kaptan kiralanır (~€180–€220/gün)',
    },
    included: {
      ru: 'Лодка с тузиком (dinghy), парусами, кухней, навигацией и базовой страховкой корпуса.',
      en: 'Boat with dinghy, sails, full galley, chartplotters and hull insurance.',
      de: 'Yacht inkl. Beiboot (Dinghy), Segelsatz, Pantry, Plotter & Kaskoversicherung.',
      tr: 'Bot (dinghy), yelkenler, tam mutfak donanımı ve tekne sigortası.',
    },
    extraCosts: {
      ru: 'Обязательно сверху: Transitlog (€120–€160), уборка (€150–€250), дизель (~€150–€350/нед.), стоянки, возвратный депозит (€2 000–€4 000).',
      en: 'Mandatory extras: Transitlog (€120–€160), end cleaning (€150–€250), diesel, marina fees, refundable deposit (€2,000–€4,000).',
      de: 'Pflicht-Extras: Transitlog (120–160 €), Endreinigung (150–250 €), Diesel, Liegeplätze, Kaution (2.000–4.000 €).',
      tr: 'Ekstralar: Transitlog (€120–€160), son temizlik (€150–€250), yakıt, bağlama ve depozito (€2.000–€4.000).',
    },
    bestFor: {
      ru: 'Яхтсменам с лицензией или компаниям, которым важен парусный драйв и максимальная свобода маршрута по бюджету ниже гулета.',
      en: 'Licensed sailors or adventure groups wanting genuine sailing dynamics at lower per-person cost than a crewed gulet.',
      de: 'Seglern mit Schein oder Aktivgruppen, die echtes Segeln günstiger als ein Vollcharter-Gulet suchen.',
      tr: 'Ehliyetli denizciler veya gulete göre kişi başı daha ekonomik yelken deneyimi arayan ekipler için.',
    },
  },
];

export const HIDDEN_COSTS_2026: HiddenCostItem[] = [
  {
    id: 'transitlog',
    badge: {
      ru: 'ОБЯЗАТЕЛЬНЫЙ ДОКУМЕНТ',
      en: 'MANDATORY PERMIT',
      de: 'PFLICHTDOKUMENT',
      tr: 'ZORUNLU BELGE',
    },
    title: {
      ru: 'Transitlog и судовая роль',
      en: 'Transitlog (Cruising Permit)',
      de: 'Transitlog & Crewliste',
      tr: 'Transitlog Seyir Belgesi',
    },
    costRange: {
      ru: '€120–€160 / чартер (внутри Турции)',
      en: '€120–€160 / charter (domestic Turkey)',
      de: '120–160 € / Charter (Inland)',
      tr: '€120–€160 / kiralama başına',
    },
    detail: {
      ru: 'Государственное разрешение на выход из порта и список экипажа. Для выхода в Грецию (Родос/Сими) оформляется отдельный международный штамп и портовые сборы (€250–€450).',
      en: 'Mandatory Turkish Coast Guard cruising log listing every passenger. Crossing to Greek islands (Rhodes/Symi) triggers separate customs clearance (€250–€450 extra).',
      de: 'Amtliches türkisches Bordpapier mit Crewliste. Bei Törns nach Griechenland (Rhodos/Symi) fallen zusätzliche Aus-/Einklarierungsgebühren an.',
      tr: 'Tüm mürettebat ve misafirlerin kaydedildiği resmî seyir izin belgesi; Yunan adalarına çıkışlarda ek gümrük masrafı doğar.',
    },
  },
  {
    id: 'cleaning-linen',
    badge: {
      ru: 'BAREBOAT CHARTER PACK',
      en: 'BAREBOAT CHARTER PACK',
      de: 'CHARTER-PAKET',
      tr: 'FİNAL TEMİZLİK PAKETİ',
    },
    title: {
      ru: 'Финальная уборка, бельё и подвесной мотор',
      en: 'End Cleaning, Linens & Outboard Engine',
      de: 'Endreinigung, Bettwäsche & Außenborder',
      tr: 'Son Temizlik, Nevresim ve Dıştan Takma Motor',
    },
    costRange: {
      ru: '€150–€280 / неделя',
      en: '€150–€280 / week',
      de: '150–280 € / Woche',
      tr: '€150–€280 / hafta',
    },
    detail: {
      ru: 'В прайсах парусников и катамаранов эту сумму обычно не включают в рекламную цену за лодку, а берут наличными на базе при Check-in.',
      en: 'Rarely rolled into headline boat prices on aggregators — paid separately at the marina check-in desk (higher on catamarans).',
      de: 'Wird bei Plattform-Preisen meist separat als „Mandatory Extras“ beim Check-in vor Ort fällig.',
      tr: 'İlan fiyatlarına genelde dahil edilmez; marinada giriş (check-in) sırasında nakit/kartla tahsil edilir.',
    },
  },
  {
    id: 'apa-food',
    badge: {
      ru: 'ПИТАНИЕ И ТОПЛИВО НА ГУЛЕТЕ',
      en: 'GULET PROVISIONING / APA',
      de: 'BORDKASSE / APA (GULET)',
      tr: 'KUMANYA VE APA SİSTEMİ',
    },
    title: {
      ru: 'Full Board меню или депозит APA (20–30%)',
      en: 'Full Board Menu vs. 20–30% APA Account',
      de: 'Vollpension oder 20–30 % APA-Bordkasse',
      tr: 'Tam Pansiyon Menü veya %20–30 APA',
    },
    costRange: {
      ru: '€55–€90 / чел. в день или 25% APA',
      en: '€55–€90 / person/day or 25% APA',
      de: '55–90 € / Pers./Tag oder 25 % APA',
      tr: '€55–€90 / kişi/gün veya %25 APA',
    },
    detail: {
      ru: 'На стандартных гулетах можно выбрать фиксированное меню с шеф-поваром (обычно без крепкого алкоголя — свой алкоголь часто можно взять с собой) либо закупку по реальным чекам через APA.',
      en: 'Classic gulets offer either a set daily chef meal plan (usually excluding alcohol, though BYOB is common) or an open APA expense account settled with receipts.',
      de: 'Wählen Sie zwischen fester Halbpension/Vollpension (oft darf eigener Alkohol mitgebracht werden) oder Abrechnung nach Kassenbelegen per APA.',
      tr: 'Standart guletlerde kişi başı sabit yemek menüsü seçilebilir veya yakıt/kumanya/marina için %20–30 APA bütçesi açılır.',
    },
  },
  {
    id: 'deposit-waiver',
    badge: {
      ru: 'СТРАХОВКА ОТВЕТСТВЕННОСТИ',
      en: 'SECURITY DEPOSIT RULE',
      de: 'KAUTION VS. VERSICHERUNG',
      tr: 'DEPOZİTO VEYA HASAR MUAFİYETİ',
    },
    title: {
      ru: 'Блокировка €2 000–€4 000 или невозвратный Waiver',
      en: '€2,000–€4,000 Card Hold vs. Non-Refundable Waiver',
      de: '2.000–4.000 € Kaution vs. Kautionsversicherung',
      tr: '€2.000–€4.000 Depozito veya İadesiz Sigorta',
    },
    costRange: {
      ru: 'Залог €2k–€4k или ~€200–€400 Waiver',
      en: '€2k–€4k hold or ~€200–€400 waiver',
      de: '2k–4k € Block oder ~200–400 € Verzicht',
      tr: '€2k–€4k blokaj veya ~€200–€400 muafiyet',
    },
    detail: {
      ru: 'При Bareboat чартере база замораживает €2 000–€4 000 на карте (даже если вы наняли шкипера — если только шкипер не берёт ответственность на себя при покупке Damage Waiver). На гулетах депозита нет.',
      en: 'Bareboat operators hold €2,000–€4,000 on a credit card at embarkation (gulets with full crew require zero security deposit).',
      de: 'Bei Bareboat wird eine Kreditkarten-Kaution fällig; bei Crewed Gulets gibt es keine Kaution.',
      tr: 'Kaptansız kiralamalarda kredi kartından depozito bloke edilir; mürettebatlı guletlerde konuklardan tekne depozitosu alınmaz.',
    },
  },
  {
    id: 'mooring-jetties',
    badge: {
      ru: 'ЛАЙФХАК ЗАЛИВА ГЁДЖЕК',
      en: 'GÖCEK MOORING HACK',
      de: 'LIEGEPLATZ-TIPP GÖCEK',
      tr: 'GÖCEK BAĞLAMA İPUCU',
    },
    title: {
      ru: 'Ресторанные причалы в бухтах vs частные марины',
      en: 'Free Bay Restaurant Jetties vs. Expensive Marinas',
      de: 'Kostenlose Tavernen-Stege vs. teure Marinas',
      tr: 'Koy Restoran İskeleleri ve Marina Farkı',
    },
    costRange: {
      ru: '€0 при ужине в таверне · €120–€280 в марине',
      en: '€0 with bay dinner · €120–€280 inside marinas',
      de: '0 € beim Tavernen-Abendessen · 120–280 € Marina',
      tr: 'Restoranda yemekle €0 · Özel marinalarda €120–€280',
    },
    detail: {
      ru: 'В середине недели вы не тратите деньги на марины: при швартовке у деревянного пирса бухты (Gobun, Bedri Rahmi, Boynuz Bükü) стоянка с мурингом и водой обычно бесплатна, если команда ужинает в ресторане.',
      en: 'Mid-week overnight stops rarely need costly marinas: mooring lines at Göcek bay jetties (Gobun, Bedri Rahmi) are typically free if your crew dines ashore.',
      de: 'Unter der Woche übernachtet man gratis am Steg der Buchten-Tavernen (Gobun, Bedri Rahmi), sofern man dort zu Abend isst.',
      tr: 'Hafta içi Göcek ve Fethiye koylarındaki restoran iskelelerinde akşam yemeği yediğinizde bağlama genellikle ücretsizdir.',
    },
  },
];

export const EMBARKATION_PORTS: PortEmbarkationItem[] = [
  {
    id: 'gocek',
    name: {
      ru: 'Гёджек (D-Marin / Skopea / Club Marina)',
      en: 'Göcek (D-Marin / Skopea / Municipal)',
      de: 'Göcek (D-Marin / Skopea / Hafen)',
      tr: 'Göcek (D-Marin / Skopea / Belediye)',
    },
    distanceFromDlm: {
      ru: '20 минут (22 км) от аэропорта DLM',
      en: '20 min (22 km) from DLM Airport',
      de: '20 Min. (22 km) ab Flughafen DLM',
      tr: 'DLM Havalimanına 20 dk (22 km)',
    },
    vibe: {
      ru: 'Главная яхтенная столица Турции: штилевый залив 12 островов без океанской качки уже через 15 минут после выхода.',
      en: 'Turkey’s yachting capital: enter sheltered 12-Island waters with flat anchorage inside 15 minutes of leaving dock.',
      de: 'Segelhauptstadt der Türkei: 15 Minuten nach dem Auslaufen geschützte Buchten ohne Dünung.',
      tr: 'Türkiye’nin yatçılık merkezi: limandan çıktıktan 15 dakika sonra dalgasız 12 Adalar koylarına girilir.',
    },
    bestFormat: {
      ru: 'Дневные катера, катамараны и люксовые гулеты.',
      en: 'Day yachts, catamarans & premium crewed gulets.',
      de: 'Tagesboote, Katamarane & gehobene Gulets.',
      tr: 'Günlük motoryatlar, katamaranlar ve üst segment guletler.',
    },
  },
  {
    id: 'fethiye',
    name: {
      ru: 'Фетхие (Ece Marina / Yes Marina)',
      en: 'Fethiye (Ece Marina / Yes Marina)',
      de: 'Fethiye (Ece Marina / Yes Marina)',
      tr: 'Fethiye (Ece Marina / Belediye Limanı)',
    },
    distanceFromDlm: {
      ru: '45–50 минут (50 км) от аэропорта DLM',
      en: '45–50 min (50 km) from DLM Airport',
      de: '45–50 Min. (50 km) ab Flughafen DLM',
      tr: 'DLM Havalimanına 45–50 dk (50 km)',
    },
    vibe: {
      ru: 'Огромный выбор более доступных гулет и парусников + удобный рыбный рынок и супермаркеты Carrefour/Migros для закупки провизии.',
      en: 'Larger choice of mid-budget gulets & sailboats plus cheap provisioning right at Fethiye’s fish market and supermarkets.',
      de: 'Breitere Auswahl preiswerterer Gulets & Segelyachten plus günstige Verproviantierung am Fischmarkt.',
      tr: 'Daha ekonomik gulet/yelkenli alternatifleri ve alışveriş için balık pazarı ile süpermarketlere yürüme mesafesi.',
    },
    bestFormat: {
      ru: 'Бюджетные/средние гулеты, Bareboat парусники и дневные маршруты к Олюденизу.',
      en: 'Value gulets, Bareboat monohulls & routes toward Ölüdeniz/Gemiler.',
      de: 'Preis-Leistungs-Gulets, Bareboat-Segler & Touren nach Ölüdeniz/Gemiler.',
      tr: 'Fiyat/performans guletleri, kaptansız yelkenliler ve Ölüdeniz/Gemiler rotaları.',
    },
  },
  {
    id: 'marmaris',
    name: {
      ru: 'Мармарис (Netsel / Albatros / Yacht Marina)',
      en: 'Marmaris (Netsel / Yacht Marina)',
      de: 'Marmaris (Netsel / Yacht Marina)',
      tr: 'Marmaris (Netsel / Yacht Marina)',
    },
    distanceFromDlm: {
      ru: '1 ч 20 мин (95 км) от аэропорта DLM',
      en: '1 hr 20 min (95 km) from DLM Airport',
      de: '1 Std. 20 Min. (95 km) ab DLM',
      tr: 'DLM Havalimanına 1 saat 20 dk (95 km)',
    },
    vibe: {
      ru: 'Крупнейшая концентрация чартерных флотов парусников и катамаранов на востоке Эгейского моря + быстрый переход на Родос и Сими.',
      en: 'Massive bareboat fleet hub (Bavaria, Beneteau, Lagoon) plus convenient customs gateway toward Rhodes & Symi.',
      de: 'Riesiges Charterangebot an Segelyachten/Katamaranen sowie schneller Absprung nach Rhodos & Symi.',
      tr: 'Geniş kiralık yelkenli filosu ve Yunan adalarına (Rodos / Simi) yakın gümrük kapısı.',
    },
    bestFormat: {
      ru: 'Парусный Bareboat 7–14 дней (в т.ч. в сторону Датчи и Хисароню).',
      en: '7–14 day Bareboat sailing toward Hisarönü Gulf & Datça.',
      de: '7–14 Tage Bareboat Richtung Hisarönü-Golf & Datça.',
      tr: 'Hisarönü Körfezi ve Datça yönüne 7–14 günlük yelken turları.',
    },
  },
  {
    id: 'kas-bozburun',
    name: {
      ru: 'Каш (Setur Marina) и Бозбурун',
      en: 'Kaş (Setur Marina) & Bozburun',
      de: 'Kaş (Setur Marina) & Bozburun',
      tr: 'Kaş (Setur Marina) ve Bozburun',
    },
    distanceFromDlm: {
      ru: '1 ч 50 мин – 2 ч 15 мин от DLM',
      en: '1 hr 50 min – 2 hr 15 min from DLM',
      de: 'ca. 2 Std. ab Flughafen DLM',
      tr: 'DLM Havalimanına ~2 saat mesafede',
    },
    vibe: {
      ru: 'В Бозбуруне строят легендарные деревянные гулеты, а из Каша стартуют маршруты на затонувший город Кекова и остров Меис.',
      en: 'Bozburun is Turkey’s artisanal gulet boatbuilding hub; Kaş unlocks private boat days straight to Kekova Sunken City.',
      de: 'Bozburun ist Heimat traditioneller Gulet-Werften; ab Kaş starten Touren zur versunkenen Stadt Kekova.',
      tr: 'Bozburun geleneksel gulet tersanelerinin merkezi; Kaş ise Kekova Batık Şehir günlük tekne turlarının başlangıcıdır.',
    },
    bestFormat: {
      ru: 'Поездки одного дня в Кекова и авторские гулет-круизы.',
      en: 'Full-day private charters to Kekova & boutique gulet trips.',
      de: 'Tagescharter nach Kekova & individuelle Gulet-Reisen.',
      tr: 'Kekova günlük özel tekne turları ve butik gulet gezileri.',
    },
  },
];

export const BOOKING_PLATFORMS: BookingPlatformItem[] = [
  {
    id: 'viravira',
    badge: {
      ru: '№1 В ТУРЦИИ ПО ГУЛЕТАМ',
      en: '#1 IN TURKEY FOR GULETS',
      de: 'NR. 1 IN DER TÜRKEI FÜR GULETS',
      tr: 'TÜRKİYE’NİN EN BÜYÜK TEKNE AĞI',
    },
    name: 'Viravira.co',
    domain: 'viravira.co',
    urlByLocale: {
      ru: 'https://www.viravira.co/en/yacht-charter/gocek',
      en: 'https://www.viravira.co/en/yacht-charter/gocek',
      de: 'https://www.viravira.co/en/yacht-charter/gocek',
      tr: 'https://www.viravira.co/tekne-kiralama/gocek',
    },
    bestFor: {
      ru: 'Поиск деревянных гулетов (полный экипаж) и дневных лодок напрямую от локальных турецких капитанов.',
      en: 'Comparing verified wooden Turkish gulets and local day boats across Göcek, Fethiye, and Bozburun.',
      de: 'Große Auswahl authentischer türkischer Holz-Gulets und Tagesboote in Göcek, Fethiye & Bozburun.',
      tr: 'Göcek, Fethiye ve Bozburun’da yerel kaptanlı guletler, saatlik/günlük tekneler ve katamaranlar.',
    },
    pros: {
      ru: 'Самая широкая локальная база Турции + прозрачные опции питания на борту.',
      en: 'Deepest Turkish owner inventory plus built-in meal-package add-ons.',
      de: 'Tiefstes türkisches Direktangebot inklusive optionaler Verpflegungspakete.',
      tr: 'Türkçe doğrudan destek, kaptan puanları ve kumanya seçeneklerini tek ekranda görme imkanı.',
    },
    tip: {
      ru: 'Сравнивайте конечную цену с учётом пункта «Топливо включено / не включено».',
      en: 'Always filter or check whether daily cruising fuel is included in the quote.',
      de: 'Achten Sie im Kleingedruckten darauf, ob Tages-Treibstoff enthalten ist.',
      tr: 'Günlük veya haftalık fiyatlarda yakıtın dahil olup olmadığını mutlaka detaylarda kontrol edin.',
    },
  },
  {
    id: 'clickandboat',
    badge: {
      ru: 'ЕВРОПЕЙСКИЙ АГРЕГАТОР',
      en: 'EUROPEAN MARKETPLACE',
      de: 'EUROPÄISCHER MARKTFÜHRER',
      tr: 'ULUSLARARASI PLATFORM',
    },
    name: 'Click&Boat',
    domain: 'clickandboat.com',
    urlByLocale: {
      ru: 'https://www.clickandboat.com/ru/arenda-yaht/turtsiya/gocek',
      en: 'https://www.clickandboat.com/en/boat-rental/turkey/gocek',
      de: 'https://www.clickandboat.com/de/boot-mieten/tuerkei/gocek',
      tr: 'https://www.clickandboat.com/en/boat-rental/turkey/gocek',
    },
    bestFor: {
      ru: 'Дневные прогулки на скоростных катерах, небольшие парусники и катамараны с оплатой картой в EUR.',
      en: 'Single-day motorboats, speedboats, and skippered catamarans with buyer payment protection.',
      de: 'Tagesboote, schnelle Motoryachten und Katamarane mit europäischem Käuferschutz.',
      tr: 'Avrupa ve yabancı kartlarla kolay ödeme sunan günlük motoryat ve katamaran kiralama.',
    },
    pros: {
      ru: 'Интерфейс на русском и немецком, безопасный эскроу-платёж, реальные отзывы.',
      en: 'Localized interface, protected card checkout, and verified renter reviews.',
      de: 'Deutschsprachige Oberfläche, abgesicherte Kartenzahlung & echte Gästebewertungen.',
      tr: 'Uluslararası kart uyumluluğu, gerçek kullanıcı yorumları ve güvenli ödeme altyapısı.',
    },
    tip: {
      ru: 'Уточняйте в чате с владельцем точную марину посадки (например, Муниципальная марина или D-Marin).',
      en: 'Message the skipper inside the platform first to confirm exact marina pier & lunch fee.',
      de: 'Vorab kurz per Chat genauen Pier in Göcek/Fethiye und ggf. Skipper-/Endreinigungskosten abstimmen.',
      tr: 'Rezervasyon öncesi tekne sahibiyle mesajlaşarak bağlama yerini ve temizlik/yakıt detayını teyit edin.',
    },
  },
  {
    id: 'boataround',
    badge: {
      ru: 'НЕДЕЛЬНЫЕ BAREBOAT СЛОТЫ',
      en: 'WEEKLY BAREBOAT SPECIALIST',
      de: 'WOCHENCHARTER-SPEZIALIST',
      tr: 'HAFTALIK BAREBOAT FİLOLAR',
    },
    name: 'Boataround',
    domain: 'boataround.com',
    urlByLocale: {
      ru: 'https://www.boataround.com/ru/poisk?destinations=turkey-mugla',
      en: 'https://www.boataround.com/search?destinations=turkey-mugla',
      de: 'https://www.boataround.com/de/suche?destinations=turkey-mugla',
      tr: 'https://www.boataround.com/tr/arama?destinations=turkey-mugla',
    },
    bestFor: {
      ru: 'Сравнение профессиональных чартерных компаний (Bavaria, Oceanis, Lagoon, Bali) на неделю суббота–суббота.',
      en: 'Comparing professional fleet operators (Bavaria, Oceanis, Lagoon, Bali) Saturday-to-Saturday.',
      de: 'Direktvergleich professioneller Vercharterer (Bavaria, Oceanis, Lagoon, Bali) Samstag bis Samstag.',
      tr: 'Profesyonel filoların (Bavaria, Beneteau, Lagoon) cumartesi–cumartesi haftalık fiyatlarını kıyaslamak için.',
    },
    pros: {
      ru: 'Сразу видны все обязательные доплаты (Transitlog, уборка) и размер возвратного депозита.',
      en: 'Upfront itemized list of mandatory extras (Transitlog, cleaning) and exact security deposit.',
      de: 'Transparente Aufschlüsselung aller Pflicht-Extras (Transitlog, Reinigung) und Kaution.',
      tr: 'Transitlog, son temizlik ve depozito tutarlarını rezervasyon ekranında açıkça listeler.',
    },
    tip: {
      ru: 'Хорошие катамараны и 4-каютные парусники на июль–сентябрь разбирают за 4–6 месяцев по скидке Early Booking.',
      en: 'Top catamarans for June–September sell out 4–6 months ahead during early-bird windows.',
      de: 'Beliebte Katamarane für Juni–September sind oft 4–6 Monate im Voraus vergriffen.',
      tr: 'Haziran–Eylül dönemi için popüler katamaranlar 4–6 ay önceden erken rezervasyonla dolmaktadır.',
    },
  },
];

export const YACHT_RENTAL_FAQS: YachtRentalFaq[] = [
  {
    id: 'faq-no-license',
    question: {
      ru: 'Нужны ли яхтенные права (лицензия шкипера), чтобы арендовать яхту или гулет?',
      en: 'Do I need a sailing license to rent a yacht or gulet in Turkey?',
      de: 'Braucht man einen Bootsführerschein, um in der Türkei eine Yacht oder ein Gulet zu mieten?',
      tr: 'Türkiye’de tekne veya gulet kiralamak için kaptan ehliyeti şart mı?',
    },
    answer: {
      ru: 'Нет, если вы выбираете дневную прогулку, турецкий гулет с экипажем или добавляете опцию наёмного шкипера (~€180–€220/день) к паруснику/катамарану. Собственная международная лицензия (IYT, RYA Day Skipper, ICC или турецкая ADB) обязательна только для формата Bareboat (самостоятельное управление без капитана).',
      en: 'Only if you choose a self-skippered Bareboat charter. Every day-boat tour, crewed Turkish gulet, and skippered catamaran comes with a licensed professional captain (adding a freelance skipper to a sailboat typically runs €180–€220/day plus crew food).',
      de: 'Nur bei Bareboat (Selbstfahrer). Bei Tagesausflügen, Crewed Gulets oder beim Zubuchen eines Skippers (~180–220 €/Tag) brauchen Sie keinerlei Bootsführerschein.',
      tr: 'Yalnızca kaptansız (bareboat) kiralamalarda ABD, IYT veya RYA belgesi istenir. Günlük turlar ve mürettebatlı guletler her zaman kendi kaptanıyla gelir; yelkenlilere de günlük ~€180–€220 karşılığı kaptan eklenebilir.',
    },
  },
  {
    id: 'faq-what-is-apa',
    question: {
      ru: 'Что такое APA на гулете и обязательно ли её платить?',
      en: 'What is APA on a luxury gulet charter and how does it work?',
      de: 'Was bedeutet APA (Bordkasse) bei der Gulet-Miete und wie wird abgerechnet?',
      tr: 'Lüks gulet kiralamada APA nedir ve nasıl hesaplanır?',
    },
    answer: {
      ru: 'APA (Advance Provisioning Allowance) — это авансовая касса на продукты, напитки, топливо (если не включено) и стоянки в частных маринах, обычно 20–30% от цены чартера. Капитан покупает всё по вашим пожеланиям и в конце недели отчитывается по реальным чекам (остаток возвращается). На гулетах среднего класса вместо APA часто предлагают удобное фиксированное меню (Full Board €55–€90 с человека в день).',
      en: 'APA (Advance Provisioning Allowance) is a 20–30% onboard expense fund covering gourmet food, drinks, extra fuel, and private marina berths, settled strictly against real receipts at disembarkation. Standard Muğla gulets often let you pick a simpler fixed per-person Full Board menu (€55–€90/day) instead.',
      de: 'APA (meist 20–30 % des Charterpreises) ist eine Bordkasse für Lebensmittel, Getränke, Zusatz-Diesel und Marinas. Am Ende wird exakt nach Quittungen abgerechnet; alternativ bieten viele Standard-Gulets feste Vollpension-Pauschalen (55–90 €/Pers./Tag).',
      tr: 'APA, kumanya, içecek, ekstra yakıt ve marina giderleri için genellikle kira bedelinin %20–30’u kadar ayrılan avans bütçesidir; tur sonunda fiş/faturaya göre mahsuplaşılır. Standart guletlerde bunun yerine kişi başı sabit tam pansiyon menü tercih edilebilir.',
    },
  },
  {
    id: 'faq-saturday-slot',
    question: {
      ru: 'Почему почти все недельные парусники и катамараны сдаются строго с субботы по субботу?',
      en: 'Why do weekly sailing and catamaran charters almost always run Saturday to Saturday?',
      de: 'Warum laufen fast alle Wochencharter streng von Samstag bis Samstag?',
      tr: 'Haftalık yelkenli ve katamaran kiralamaları neden genelde Cumartesi–Cumartesi yapılır?',
    },
    answer: {
      ru: 'Это мировой стандарт чартерных баз Гёджека, Фетхие и Мармариса: в пятницу вечером все лодки возвращаются в марину на заправку, субботнее утро 09:00–17:00 выделено на водолазный осмотр киля/винтов, генеральную уборку, прачечную и выдачу новому экипажу. Разбить неделю на 3–4 дня в высокий сезон (июнь–сентябрь) почти невозможно, а вот в апреле или ноябре базы идут навстречу.',
      en: 'Every major charter fleet in Göcek, Fethiye, and Marmaris syncs turnaround in port: crews return Friday afternoon for refueling, while Saturday 09:00–17:00 handles hull diver inspections, technical maintenance, cleaning, and check-in. Split 3–4 day charters are rare June–September but sometimes negotiable off-season.',
      de: 'Das ist der feste Logistik-Takt der Charterbasen: Freitagabend Rückkehr zum Tanken, Samstag 09:00–17:00 Uhr Tauchercheck am Rumpf, Reinigung & Übergabe. Kurztrips (3–4 Tage) klappen meist nur in der Nebensaison (April/November).',
      tr: 'Göcek, Fethiye ve Marmaris filolarında tekneler Cuma akşamı döner; Cumartesi 09:00–17:00 arası dalgıç kontrolü, teknik bakım ve temizlik yapılır. Yüksek sezonda 3–4 günlük parçalı kiralama bulmak zordur.',
    },
  },
  {
    id: 'faq-gocek-vs-fethiye',
    question: {
      ru: 'Откуда выгоднее и проще стартовать: из Гёджека или из Фетхие?',
      en: 'Should I charter from Göcek Marina or Fethiye Marina?',
      de: 'Lieber ab Göcek oder ab Fethiye starten — was ist günstiger?',
      tr: 'Tekneyi Göcek’ten mi yoksa Fethiye’den mi kiralamak daha mantıklı?',
    },
    answer: {
      ru: 'Если бюджет не критичен и у вас мало времени (особенно на 1 день или с детьми) — берите Гёджек: всего 20 минут от аэропорта Даламан и сразу выход в закрытый от волн залив 12 островов. Если хотите сэкономить 10–20% на гулете/паруснике и планируете закупать много свежей рыбы, овощей и продуктов на неделю — удобнее Фетхие: рядом крупный рыбный рынок и супермаркеты, а до бухт Гёджека идти всего 45 минут по воде.',
      en: 'Pick Göcek if airport proximity (20 min from DLM) and instant entry into sheltered coves matter most — especially for day trips. Pick Fethiye if you want 10–20% lower boat rates and easy supermarket/fish-market provisioning before sailing 45 minutes into the very same Göcek islands.',
      de: 'Göcek punktet durch nur 20 Min. Transfer ab DLM und den direkten Start in den geschützten Inseln. Fethiye bietet oft 10–20 % günstigere Charterpreise sowie perfekte Einkaufsmöglichkeiten (Fischmarkt & Supermärkte), bevor man in ca. 45 Min. ebenfalls nach Göcek segelt.',
      tr: 'DLM havalimanına 20 dk mesafe ve hızlıca sakin koylara girmek için Göcek idealdir. Aynı koylara 45 dakikalık seyirle geçip tekne kirasında %10–20 tasarruf etmek ve alışverişi balık pazarından uygun yapmak isterseniz Fethiye daha avantajlıdır.',
    },
  },
  {
    id: 'faq-early-booking',
    question: {
      ru: 'Можно ли приехать и просто снять хорошую яхту/гулет «на завтра» в марине?',
      en: 'Can I walk onto the dock in Göcek or Fethiye and book a yacht or gulet for tomorrow?',
      de: 'Kann man spontan am Steg in Göcek oder Fethiye eine Yacht für den nächsten Tag buchen?',
      tr: 'Marinaya gidip ertesi gün için doğrudan boş tekne veya gulet bulabilir miyim?',
    },
    answer: {
      ru: 'Дневной катер на 1 день в мае или октябре найти реально, а вот качественный недельный гулет или новый катамаран в июне–сентябре — почти невозможно. Надёжные суда бронируют за 3–6 месяцев вперёд по предоплате 30–50% с остатком за 4 недели до выхода (либо при посадке для однодневных лодок).',
      en: 'A single-day speedboat in May or October can often be arranged last-minute, but quality weekly gulets and modern catamarans for June–September sell out 3–6 months early with a 30–50% booking deposit.',
      de: 'Ein Tagesboot im Mai oder Oktober lässt sich manchmal spontan finden; gute Wochen-Gulets und Katamarane für Juni–September sind jedoch meist 3–6 Monate vorab ausgebucht.',
      tr: 'Mayıs veya Ekim aylarında günlük tekne son dakika bulunabilir; ancak Haziran–Eylül arası iyi gulet ve katamaranların büyük bölümü 3–6 ay önceden %30–50 ön ödemeyle rezerve edilir.',
    },
  },
];
