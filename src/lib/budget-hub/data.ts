import type {
  ActivityStyleId,
  BudgetFaq,
  CalcOption,
  FoodStyleId,
  LocaleCode,
  LodgingTierId,
  MarketPhotoCard,
  MarketPriceRow,
  PriceCatalogItem,
  ResortBudgetCard,
  SampleMarketDayMeal,
  SavingPlaybookItem,
  SeasonOption,
  TransitStyleId,
  WeeklyPazarQuickRow,
} from './types';

// SOURCE [29.11.2026]: Модели суточного бюджета 2026 (жильё, питание, транспорт MUTTAŞ/UKOME, билеты музеев muze.gov.tr) (URL: https://www.muttas.com.tr, https://muze.gov.tr, https://www.dalamanairporttaxi.com/tr/fiyat-listesi/)
export const LODGING_OPTIONS: CalcOption<LodgingTierId>[] = [
  {
    id: 'budget',
    dailyEurPerPerson: 28,
    label: {
      ru: 'Пансион / апарты 2-й линии',
      en: 'Pansiyon / 2nd-line Apart',
      de: 'Pension / Apart 2. Reihe',
      tr: 'Pansiyon / 2. Sıra Apart',
    },
    detail: {
      ru: '~20–35 € с чел./ночь (Даламан, Чалыш, Оваджик, Дальян)',
      en: '~€20–35 pp/night (Dalaman, Çalış, Ovacık, Dalyan)',
      de: 'ca. 20–35 € p.P./Nacht (Dalaman, Çalış, Ovacık, Dalyan)',
      tr: 'Kişi başı ~20–35 €/gece (Dalaman, Çalış, Ovacık, Dalyan)',
    },
  },
  {
    id: 'comfort',
    dailyEurPerPerson: 62,
    label: {
      ru: 'Бутик-отель / хорошие апарты',
      en: 'Boutique Hotel / Nice Apart',
      de: 'Boutiquehotel / Gutes Apart',
      tr: 'Butik Otel / İyi Apart',
    },
    detail: {
      ru: '~45–80 € с чел./ночь (Олюдениз, Каш, Кёйджегиз, Ичмелер)',
      en: '~€45–80 pp/night (Ölüdeniz, Kaş, Köyceğiz, İçmeler)',
      de: 'ca. 45–80 € p.P./Nacht (Ölüdeniz, Kaş, Köyceğiz, İçmeler)',
      tr: 'Kişi başı ~45–80 €/gece (Ölüdeniz, Kaş, Köyceğiz, İçmeler)',
    },
  },
  {
    id: 'boutique',
    dailyEurPerPerson: 155,
    label: {
      ru: 'Вилла с бассейном / марина-отель',
      en: 'Pool Villa / Marina Luxury',
      de: 'Poolvilla / Marina-Resort',
      tr: 'Havuzlu Villa / Marina Oteli',
    },
    detail: {
      ru: '~110–250+ € с чел./ночь (Гёджек, Калкан, первая линия бухт)',
      en: '~€110–250+ pp/night (Göcek, Kalkan, front-row coves)',
      de: 'ca. 110–250+ € p.P./Nacht (Göcek, Kalkan, erste Reihe)',
      tr: 'Kişi başı ~110–250+ €/gece (Göcek, Kalkan, koy sıfır)',
    },
  },
];

export const FOOD_OPTIONS: CalcOption<FoodStyleId>[] = [
  {
    id: 'market_diy',
    dailyEurPerPerson: 11,
    label: {
      ru: 'Рынок (Pazar) + BİM/Şok + гёзлеме',
      en: 'Weekly Market + BİM + Gözleme',
      de: 'Wochenmarkt + BİM + Gözleme',
      tr: 'Semt Pazarı + BİM + Gözleme',
    },
    detail: {
      ru: '~9–14 €/день: фрукты и сыр с базара, своя кухня + 1 обед в локанта/гёзлеме',
      en: '~€9–14/day: market fruit & cheese, kitchen breakfast + 1 gözleme/lokanta meal',
      de: 'ca. 9–14 €/Tag: Marktgemüse & Käse, Selbstverpflegung + 1× Gözleme/Lokanta',
      tr: 'Günlük ~9–14 €: pazardan meyve-peynir + evde kahvaltı + 1 öğün gözleme/lokanta',
    },
  },
  {
    id: 'lokanta_mix',
    dailyEurPerPerson: 20,
    label: {
      ru: 'Локанты, пидеджи и кофе',
      en: 'Esnaf Lokantası & Pideci Mix',
      de: 'Lokantas, Pideci & Kaffee',
      tr: 'Esnaf Lokantası & Pideci',
    },
    detail: {
      ru: '~16–24 €/день: завтрак из пастане, обед в локанта (5–9 €), пиде вечером',
      en: '~€16–24/day: pastane pastry, lokanta hot lunch (€5–9), stone-oven pide dinner',
      de: 'ca. 16–24 €/Tag: Pastane-Frühstück, Lokanta-Mittag (5–9 €), Steinofen-Pide',
      tr: 'Günlük ~16–24 €: pastane simit-börek, çarşı lokantası, akşam taş fırın pide',
    },
  },
  {
    id: 'cafe_fish',
    dailyEurPerPerson: 38,
    label: {
      ru: 'Кафе + Рыбный рынок Фетхие + мезе',
      en: 'Cafés + Fish Market & Meze',
      de: 'Cafés + Fischmarkt & Meze',
      tr: 'Kafeler + Balık Pazarı & Meze',
    },
    detail: {
      ru: '~30–45 €/день: завтрак серпме, рыба с гриля, пара бокалов вина/пива',
      en: '~€30–45/day: garden serpme breakfast, Balık Pazarı catch & meze',
      de: 'ca. 30–45 €/Tag: Serpme-Frühstück, Fischmarkt-Abendessen & Meze',
      tr: 'Günlük ~30–45 €: serpme kahvaltı, Balık Pazarı ızgara ve meze',
    },
  },
  {
    id: 'marina',
    dailyEurPerPerson: 85,
    label: {
      ru: 'Рестораны у марин и дегустации',
      en: 'Marina Waterfront & Wine',
      de: 'Marina-Restaurants & Wein',
      tr: 'Marina Restoranları & Şarap',
    },
    detail: {
      ru: '~65–120+ €/день: первая линия Гёджека/Калкана, осьминог, коктейли, ракы',
      en: '~€65–120+/day: Göcek/Kalkan marina decks, seafood platters & wine',
      de: 'ca. 65–120+ €/Tag: erste Reihe in Göcek/Kalkan, Oktopus & lokaler Wein',
      tr: 'Günlük ~65–120+ €: Göcek/Kalkan iskele masaları, ahtapot ve şarap eşleşmeleri',
    },
  },
];

export const TRANSIT_OPTIONS: CalcOption<TransitStyleId>[] = [
  {
    id: 'bus_dolmus',
    dailyEurPerPerson: 5,
    label: {
      ru: 'Автобусы MUTTAŞ и долмуши',
      en: 'MUTTAŞ Coaches & Dolmuş',
      de: 'MUTTAŞ-Busse & Dolmuş',
      tr: 'MUTTAŞ & İlçe Dolmuşları',
    },
    detail: {
      ru: '~3–7 €/день: карта MuğlaKart (50 ₺ поездка) + шаттл DLM от 260–500 ₺',
      en: '~€3–7/day: MuğlaKart (50 ₺ hop) + DLM airport coach 260–500 ₺',
      de: 'ca. 3–7 €/Tag: MuğlaKart (50 ₺ Fahrt) + DLM-Shuttle 260–500 ₺',
      tr: 'Günlük ~3–7 €: MuğlaKart (50 ₺ biniş) + DLM servisi 260–500 ₺',
    },
  },
  {
    id: 'car_split',
    dailyEurPerPerson: 26,
    label: {
      ru: 'Аренда авто (на 2 чел.) + бензин',
      en: 'Rental Car (split /2) + Fuel',
      de: 'Mietwagen (geteilt /2) + Sprit',
      tr: 'Kiralık Araç (2 kişi payı) + Yakıt',
    },
    detail: {
      ru: '~20–35 €/день на человека (плюс проезд тоннеля Гёджек 75 ₺)',
      en: '~€20–35 pp/day including fuel & occasional 75 ₺ Göcek Tunnel toll',
      de: 'ca. 20–35 € p.P./Tag inkl. Benzin & Göcek-Tunnel (75 ₺)',
      tr: 'Kişi başı ~20–35 €/gün (yakıt ve 75 ₺ Göcek Tüneli dahil)',
    },
  },
  {
    id: 'taxi_vip',
    dailyEurPerPerson: 65,
    label: {
      ru: 'Такси UKOME и VIP-трансферы',
      en: 'UKOME Taxis & VIP Transfers',
      de: 'UKOME-Taxis & VIP-Transfers',
      tr: 'UKOME Taksi & VIP Transfer',
    },
    detail: {
      ru: '~50–100+ €/день при регулярных поездках между бухтами на такси',
      en: '~€50–100+/day with airport fixed cabs (60–100 €) & daily taxi hops',
      de: 'ca. 50–100+ €/Tag bei Flughafentaxis (60–100 €) & häufigen Fahrten',
      tr: 'Günlük ~50–100+ € (havalimanı taksisi ve günlük kısa mesafeler)',
    },
  },
];

export const ACTIVITY_OPTIONS: CalcOption<ActivityStyleId>[] = [
  {
    id: 'free_halk',
    dailyEurPerPerson: 5,
    label: {
      ru: 'Бесплатные пляжи и руины',
      en: 'Free Halk Plajı & Free Ruins',
      de: 'Freie Strände & Gratis-Ruinen',
      tr: 'Halk Plajları & Ücretsiz Örenler',
    },
    detail: {
      ru: '~0–10 €/день: Halk Plajı, Пинара, Кадианда, треккинг Ликийской тропы',
      en: '~€0–10/day: municipal Halk Plajı, free Pinara/Kadyanda ruins & hiking',
      de: 'ca. 0–10 €/Tag: kostenlose Halk Plajı, Pinara, Kadyanda & Wanderwege',
      tr: 'Günlük ~0–10 €: ücretsiz halk plajları, Pinara/Kadyanda ve Likya Yolu',
    },
  },
  {
    id: 'balanced',
    dailyEurPerPerson: 24,
    label: {
      ru: 'Лодочный тур + музеи выборочно',
      en: 'Day Boat Trip + Key Ruins',
      de: 'Bootstour + ausgewählte Museen',
      tr: 'Tekne Turu + Seçili Müzeler',
    },
    detail: {
      ru: '~20–32 €/день: 1–2 морские прогулки за отпуск и Патара (15 €) / Тлос (3 €)',
      en: '~€20–32/day: group 12-Island / Kekova boat trip plus Patara (€15) / Tlos (€3)',
      de: 'ca. 20–32 €/Tag: Gruppen-Bootstour plus Patara (15 €) & Tlos (3 €)',
      tr: 'Günlük ~20–32 €: 12 Adalar / Kekova tekne turu + seçili antik kentler',
    },
  },
  {
    id: 'active_boats',
    dailyEurPerPerson: 75,
    label: {
      ru: 'Приватные лодки, параглайдинг, дайвинг',
      en: 'Private Boats, Paragliding & Diving',
      de: 'Privatboot, Paragliding & Tauchen',
      tr: 'Özel Tekne, Yamaç Paraşütü & Dalış',
    },
    detail: {
      ru: '~60–150+ €/день: тандем Бабадаг (130–180 €), дайвинг в Каше, аренда катера',
      en: '~€60–150+/day: Babadağ tandem flight (€130–180), Kaş scuba & private charter',
      de: 'ca. 60–150+ €/Tag: Babadağ Tandemflug (130–180 €), Tauchen in Kaş',
      tr: 'Günlük ~60–150+ €: Babadağ paraşüt (130–180 €), Kaş dalış & özel tekne',
    },
  },
];

export const SEASON_OPTIONS: SeasonOption[] = [
  {
    id: 'shoulder',
    lodgingCarFactor: 0.75,
    label: {
      ru: 'Май / нач. июня / сен–окт',
      en: 'May / Early Jun / Sep–Oct',
      de: 'Mai / Anf. Juni / Sep–Okt',
      tr: 'Mayıs / Haz. Başı / Eyl–Ekm',
    },
    badge: {
      ru: '-25% на жильё и авто',
      en: '-25% lodging & car',
      de: '-25 % Unterkunft & Auto',
      tr: 'Konaklama & araç -%25',
    },
  },
  {
    id: 'peak',
    lodgingCarFactor: 1.0,
    label: {
      ru: 'Пик лета (июль–август)',
      en: 'Peak Summer (Jul–Aug)',
      de: 'Hochsommer (Jul–Aug)',
      tr: 'Yüksek Sezon (Tem–Ağu)',
    },
    badge: {
      ru: '100% пиковые цены',
      en: 'Peak summer rates',
      de: 'Hochsaison-Preise',
      tr: 'Zirve sezon tarifesi',
    },
  },
  {
    id: 'winter',
    lodgingCarFactor: 0.65,
    label: {
      ru: 'Несезон (ноябрь–апрель)',
      en: 'Off-Peak (Nov–Apr)',
      de: 'Nebensaison (Nov–Apr)',
      tr: 'Kış Sezonu (Kas–Nis)',
    },
    badge: {
      ru: '-35% на жильё и авто',
      en: '-35% lodging & car',
      de: '-35 % Unterkunft & Auto',
      tr: 'Konaklama & araç -%35',
    },
  },
];

// SOURCE [29.11.2026]: Локальные фото форматов рыночного и локантного питания + цены базаров Муглы и Фетхие 2025–2026 (URL: https://commons.wikimedia.org/wiki/File:Woman_is_making_turkish_gozleme_01.jpg, https://commons.wikimedia.org/wiki/File:Karisik_Meze_Tabagi_-_Vorspeisen.JPG, https://commons.wikimedia.org/wiki/File:Mercimek_%C3%A7orbasi.jpg)
export const MARKET_FOOD_CARDS: MarketPhotoCard[] = [
  {
    id: 'weekly-pazar-produce',
    image: '/images/markets-crafts/fethiye-market.jpg',
    imageAlt: {
      ru: 'Ряды свежего урожая, фруктов и специй на кочующем фермерском рынке Фетхие',
      en: 'Fresh fruit, tomatoes, herbs, and spice mounds at Fethiye weekly farmers market',
      de: 'Frisches Obst, Gemüse und Gewürzberge auf dem Wochenmarkt in Fethiye',
      tr: 'Fethiye semt pazarında taze sebze, meyve ve baharat tezgâhları',
    },
    badge: {
      ru: 'ФЕРМЕРСКИЕ БАЗАРЫ · ПН–ВС',
      en: 'FARMERS’ PAZARS · MON–SUN',
      de: 'WOCHENMÄRKTE · MO–SO',
      tr: 'HALK PAZARLARI · PZT–PAZ',
    },
    title: {
      ru: 'Еженедельные рынки (Halk Pazarı): корзина в 2–3 раза дешевле набережной',
      en: 'Weekly Pazars: Fill a Beach & Breakfast Basket for Half Supermarket Prices',
      de: 'Wochenmärkte (Pazar): Frische Korb-Füllung zum Erzeugerpreis',
      tr: 'Semt Pazarları: Üreticiden Doğrudan Sebze, Meyve ve Köy Kahvaltılığı',
    },
    priceBenchmark: {
      ru: 'Овощи 30–75 ₺/кг · Фрукты 35–95 ₺/кг · Сыры 150–350 ₺/кг',
      en: 'Veggies 30–75 ₺/kg · Fruit 35–95 ₺/kg · Cheeses 150–350 ₺/kg',
      de: 'Gemüse 30–75 ₺/kg · Obst 35–95 ₺/kg · Käse 150–350 ₺/kg',
      tr: 'Sebze 30–75 ₺/kg · Meyve 35–95 ₺/kg · Köy peyniri 150–350 ₺/kg',
    },
    points: {
      ru: [
        'Помидоры, огурцы, зелень, инжир, гранаты и оливки прямо с машин фермеров без курортной наценки',
        'У каждого товара стоит картонка с фиксированной ценой за килограмм — на продуктах не обвешивают и не завышают цену туристам',
        'Крупнейшие ярмарки: Фетхие (Вт и Пт), Даламан и Мармарис (Чт), Дальян и Датча (Сб), Гёджек (Вс)',
      ],
      en: [
        'Tomatoes, cucumbers, figs, citrus, herbs, and olives straight off village trucks with zero boardwalk markup',
        'Prices are written cleanly per kilo on cardboard signs—fresh produce sells at identical rates to locals',
        'Best hubs: Fethiye (Tue grand / Fri farmers), Dalaman & Marmaris (Thu), Dalyan & Datça (Sat), Göcek (Sun)',
      ],
      de: [
        'Tomaten, Gurken, Feigen, Kräuter und Oliven direkt vom Bauern ohne Strandpromenaden-Aufschlag',
        'Preise stehen transparent pro Kilo auf Pappschildern — gleiche Konditionen wie für Einheimische',
        'Top-Tage: Fethiye (Di/Fr), Dalaman & Marmaris (Do), Dalyan & Datça (Sa), Göcek (So)',
      ],
      tr: [
        'Domates, salatalık, yeşillik, incir ve zeytin doğrudan üreticiden turistik kâr eklenmeden satılır',
        'Kasa başındaki etiketler her müşteri için aynı ve şeffaf kilo fiyatını gösterir',
        'Önemli günler: Fethiye (Salı/Cuma), Dalaman & Marmaris (Perşembe), Dalyan & Datça (Cumartesi), Göcek (Pazar)',
      ],
    },
    tip: {
      ru: 'Приходите с 08:30 до 11:00 за лучшими ягодами и сыром, а после 17:00 продавцы часто сбрасывают остатки фруктов на 20–30% перед сбором прилавка.',
      en: 'Shop 08:30–11:00 for crispest greens and cheese; visit after 17:00 when farmers discount remaining fruit crates 20–30%.',
      de: 'Morgens 08:30–11:00 Uhr gibt es die frischeste Ware; nach 17:00 Uhr fallen Obstpreise oft um 20–30 %.',
      tr: 'En taze seçki için 08:30–11:00 arası gidin; 17:00 sonrası kalan meyve kasalarında %20–30 indirim olur.',
    },
  },
  {
    id: 'market-gozleme-tents',
    image: '/images/gastronomy/gozleme.jpg',
    imageAlt: {
      ru: 'Приготовление тонкой горячей лепёшки гёзлеме на раскалённом диске садж на рынке в Турции',
      en: 'Traditional hand-rolled Turkish gözleme flatbread baking on an iron sac griddle',
      de: 'Frisch gerolltes türkisches Gözleme-Fladenbrot auf der heißen Sac-Platte',
      tr: 'Sac üzerinde el açması sıcak gözleme yapımı',
    },
    photoCredit: 'Erondell / Wikimedia Commons (CC BY-SA 4.0)',
    photoSourceUrl: 'https://commons.wikimedia.org/wiki/File:Woman_is_making_turkish_gozleme_01.jpg',
    badge: {
      ru: 'ГОРЯЧИЙ ПЕРЕКУС НА РЫНКЕ',
      en: 'MARKET STREET FOOD',
      de: 'HEISSES MARKT-ESSEN',
      tr: 'PAZARDA SICAK ÖĞÜN',
    },
    title: {
      ru: 'Палатки гёзлеме и чайные на базаре: полноценный перекус за 2–4 €',
      en: 'Market Gözleme Tents & Tea Carts: Hot Lunch Straight Off the Griddle for €2–4',
      de: 'Gözleme-Stände auf dem Basar: Warmes Mittagessen für 2–4 €',
      tr: 'Pazar Gözleme Çadırları: Çay ve Ayranla 2–4 €’ya Doyurucu Öğün',
    },
    priceBenchmark: {
      ru: 'Гёзлеме 70–150 ₺ (~1,8–3,8 €) · Чай 10–25 ₺ · Фреш 40–80 ₺',
      en: 'Gözleme 70–150 ₺ (~€1.8–3.8) · Çay 10–25 ₺ · Fresh juice 40–80 ₺',
      de: 'Gözleme 70–150 ₺ (~1,8–3,8 €) · Çay 10–25 ₺ · Frischsaft 40–80 ₺',
      tr: 'Gözleme 70–150 ₺ (~1,8–3,8 €) · Çay 10–25 ₺ · Taze sıkma meyve suyu 40–80 ₺',
    },
    points: {
      ru: [
        'В центре каждого еженедельного рынка стоят длинные столы под навесами: при вас раскатывают тесто со шпинатом и белым сыром, картофелем или фаршем',
        'Одной большой порции гёзлеме со стаканом солёного айрана или свежевыжатого гранатового сока хватает на 3–4 часа',
        'Никакого Kuver (сбора за стол) и туристических чаевых — расчёт простыми наличными лирами',
      ],
      en: [
        'Every weekly Pazar hides shaded tea-and-gözleme pavilions where village cooks roll cheese, spinach, or potato flatbreads to order',
        'One generous folded flatbread with cold ayran or fresh pomegranate juice replaces an expensive cafe lunch',
        'Zero cover charges (kuver) or service fees—just pay cash at the griddle',
      ],
      de: [
        'Mitten auf jedem Wochenmarkt stehen schattige Gözleme-Zelte, in denen Fladen frisch mit Käse, Spinat oder Kartoffeln gebacken werden',
        'Eine große Portion mit Ayran oder frischem Granatapfelsaft ersetzt ein teures Restaurant-Mittagessen',
        'Kein Gedeckgeld (Kuver), einfach unkompliziert bar zahlen',
      ],
      tr: [
        'Her pazar yerinin içindeki gölgeliklerde peynirli, ıspanaklı veya patatesli gözlemeler gözünüzün önünde pişer',
        'Yanında soğuk ayran veya taze portakal-nar suyuyla kafe fiyatının üçte birine doyarsınız',
        'Kuver veya servis ücreti yok; nakit TL ile hızlı ve sıcak servis',
      ],
    },
    tip: {
      ru: 'Просите начинку «Ispanaklı peynirli» (шпинат и сыр) или «Karışık» — они готовятся за 4 минуты и гарантированно не бывают сухими.',
      en: 'Order "Ispanaklı peynirli" (spinach & white cheese) or "Patatesli"—always juicy and baked fresh in 4 minutes.',
      de: 'Tipp: „Ispanaklı peynirli“ (Spinat & Käse) bestellen – in 4 Minuten knusprig und saftig serviert.',
      tr: 'En garanti seçim "Ispanaklı peynirli" veya "Patatesli"; sacdan 4 dakikada çıtır ve sıcak çıkar.',
    },
  },
  {
    id: 'fethiye-fish-market-pick',
    image: '/images/gastronomy/aegean-meze-trio.jpg',
    imageAlt: {
      ru: 'Холодные эгейские мезе и свежие закуски для ужина на Рыбном рынке Фетхие',
      en: 'Aegean meze plates and freshly prepared market seafood spread in Fethiye',
      de: 'Ägäis-Meze und frischer Fisch vom Fischmarkt in Fethiye',
      tr: 'Fethiye Balık Pazarı etrafındaki restoranlarda sunulan taze Ege mezeleri',
    },
    photoCredit: 'Dr. Bernd Gross / Wikimedia Commons (CC BY-SA 3.0)',
    photoSourceUrl: 'https://commons.wikimedia.org/wiki/File:Karisik_Meze_Tabagi_-_Vorspeisen.JPG',
    badge: {
      ru: 'КОНСТРУКТОР УЖИНА · ФЕТХИЕ',
      en: 'PICK & GRILL · FETHİYE',
      de: 'FISCHMARKT-PRINZIP · FETHİYE',
      tr: 'SEÇ-PİŞİRT · BALIK PAZARI',
    },
    title: {
      ru: 'Рыбный рынок Фетхие (Balık Pazarı): ресторанный ужин без наценки на рыбу',
      en: 'Fethiye Fish Market: Fresh Sea Bream & Calamari Without Waterfront Markups',
      de: 'Fethiye Fischmarkt: Frischer Fisch zum Marktgewicht plus günstige Grillpauschale',
      tr: 'Fethiye Balık Pazarı: Tezgâh Fiyatına Taze Balık ve Sabit Pişirme Ücreti',
    },
    priceBenchmark: {
      ru: 'Рыба 400–900 ₺/кг + готовка 150–300 ₺/чел. (итого ~18–32 €)',
      en: 'Fish 400–900 ₺/kg + grill 150–300 ₺/pp (~€18–32 full dinner)',
      de: 'Fisch 400–900 ₺/kg + Grill 150–300 ₺ p.P. (~18–32 € gesamt)',
      tr: 'Balık 400–900 ₺/kg + pişirme 150–300 ₺/kişi (toplam ~18–32 €)',
    },
    points: {
      ru: [
        'Шаг 1: выбираете дораду (Çipura), сибаса (Levrek) или кальмаров на центральном ледяном прилавке и платите по рыночному весу',
        'Шаг 2: несёте пакет в любой ресторан по периметру — повара жарят улов на гриле всего за 150–300 ₺ с человека',
        'В цену готовки уже входят тёплый хлеб и большой свежий салат на компанию',
      ],
      en: [
        'Step 1: Buy sea bream, sea bass, or squid directly at fishmonger stall weight in the covered courtyard',
        'Step 2: Hand your bag to any perimeter restaurant—kitchens grill it for ~150–300 ₺ per person',
        'Cooking fee already includes crusty warm bread and a generous green salad bowl',
      ],
      de: [
        'Schritt 1: Dorade, Wolfsbarsch oder Kalmar am Mittelstand direkt nach Marktgewicht kaufen',
        'Schritt 2: Tüte einem der umliegenden Lokale geben — gegrillt wird für 150–300 ₺ pro Person',
        'Inklusive frischem Salat und warmem Brot deutlich fairer als Promenade-Speisekarten',
      ],
      tr: [
        '1. Adım: Ortadaki tezgâhtan çipura, levrek veya kalamarı piyasa kilosuyla satın alırsınız',
        '2. Adım: Çevredeki restorana verirsiniz — kişi başı 150–300 ₺ sabit pişirme ücretiyle ızgara yapılır',
        'Pişirme ücretine büyük mevsim salata ve taze ekmek de dâhil edilir',
      ],
    },
    tip: {
      ru: 'Сэкономить ещё больше легко: возьмите 1 крупную рыбу и 300 г кальмаров на двоих и ограничьтесь 2–3 холодными мезе — ужин обойдётся в ~18–22 € на человека.',
      en: 'Share one whole sea bass + 300 g squid and 2 cold mezes for two to keep the bill around €18–22 per diner.',
      de: 'Für zwei reichen ein ganzer Wolfsbarsch, 300 g Kalmar und 2 Meze für ca. 18–22 € pro Person.',
      tr: 'İki kişi 1 büyük balık + 300 gr kalamar ve 2 soğuk meze paylaşarak kişi başı 18–22 € bandında şahane bir akşam yersiniz.',
    },
  },
  {
    id: 'lokanta-neighborhood-pots',
    image: '/images/gastronomy/mercimek-corbasi.jpg',
    imageAlt: {
      ru: 'Турецкий чечевичный суп с лимоном и хлебом — основа доступного обеда в локанта',
      en: 'Turkish Mercimek lentil soup with lemon and bread in a neighborhood lokanta',
      de: 'Türkische Linsensuppe Mercimek Çorbası mit Zitrone und Brot in einer Lokanta',
      tr: 'Esnaf lokantasında limon ve taze ekmekle sunulan mercimek çorbası',
    },
    photoCredit: 'E4024 / Wikimedia Commons (CC BY-SA 4.0)',
    photoSourceUrl: 'https://commons.wikimedia.org/wiki/File:Mercimek_%C3%A7orbasi.jpg',
    badge: {
      ru: 'ОБЕД КАК У МЕСТНЫХ',
      en: 'LOCALS’ LUNCH',
      de: 'EINHEIMISCHEN-KÜCHE',
      tr: 'ESNAF LOKANTASI',
    },
    title: {
      ru: 'Локанты (Esnaf Lokantası) и пекарни Pideci в двух кварталах от моря',
      en: 'Neighborhood Esnaf Lokantası & Pideci: Hot Homemade Meals for €5–9',
      de: 'Esnaf Lokantası & Pideci zwei Straßen vom Meer entfernt: 5–9 €',
      tr: 'Çarşı İçi Esnaf Lokantaları ve Taş Fırın Pideciler: 5–9 €’ya Ev Yemeği',
    },
    priceBenchmark: {
      ru: 'Обед в локанта 5–9 € · Пиде или 2 лахмаджуна 4–9 €',
      en: 'Lokanta 2-dish meal €5–9 · Whole pide / 2 lahmacun €4–9',
      de: 'Lokanta-Menü 5–9 € · Steinofen-Pide / 2 Lahmacun 4–9 €',
      tr: 'Lokanta tabldotu 5–9 € · Tam pide veya 2 lahmacun 4–9 €',
    },
    points: {
      ru: [
        'В стеклянных витринах 10–20 кастрюль: чечевичный суп, тушёный баклажан карныярык, нут, рис и рагу — выбираете глазами за 2 минуты',
        'К свежему пиде или лахмаджуну в любой дровяной пекарне бесплатно приносят миску салата и лимон',
        'Лучшие районы честных цен: центр Даламана, Ортаджа, Кёйджегиз, старый квартал Паспатур и улицы за автовокзалом Фетхие/Каша',
      ],
      en: [
        'Glass steam counters hold 10–20 daily stews, lentil soup, stuffed eggplant, beans, and rice—simply point at what looks best',
        'Stone-oven pideci bakeries serve complimentary herb-and-tomato salads alongside crisp flatbreads',
        'Top value streets: central Dalaman, Ortaca, Köyceğiz, and two blocks behind Fethiye or Kaş marinas',
      ],
      de: [
        '10–20 täglich gekochte Eintöpfe in der Glasvitrine — einfach ohne Sprachbarriere per Fingerzeig wählen',
        'Zu heißem Steinofen-Pide kommt immer ein Gratis-Salatteller mit Petersilie und Zitrone',
        'Beste Viertel: Dalaman Zentrum, Ortaca, Köyceğiz und Seitenstraßen in Fethiye/Kaş',
      ],
      tr: [
        'Cam benmari tezgâhında günlük 10–20 çeşit ev yemeği (mercimek, karnıyarık, kuru fasulye, pilav) görerek seçilir',
        'Taş fırın pidecilerde sıcak pidenin yanında ücretsiz yeşil salata ve limon ikram edilir',
        'En hesaplı duraklar: Dalaman merkez, Ortaca, Köyceğiz ve Fethiye/Kaş arka sokakları',
      ],
    },
    tip: {
      ru: 'Приходите в локанту к 12:30–14:00: выбор кастрюль максимальный, а к 16:00 самые популярные мясные блюда уже разбирают местные работники.',
      en: 'Visit lokantas between 12:30 and 14:00 for peak pot variety before office workers finish the best stews.',
      de: 'Ideal ist 12:30–14:00 Uhr: danach sind die besten Töpfe oft vergriffen.',
      tr: 'En bol çeşit için 12:30–14:00 arası gidin; 16:00’ya doğru en sevilen tencereler tükenir.',
    },
  },
];

// SOURCE [29.11.2026]: Средние рыночные и магазинные цены на продукты в Мугле и Фетхие 2025–2026 (URL: https://www.fethiyetours.com, https://www.fethiye.now, https://www.akakce.com)
export const MARKET_PRICE_ROWS: MarketPriceRow[] = [
  {
    id: 'mp-gozleme',
    group: 'eat_at_market',
    item: {
      ru: 'Гёзлеме с сыром, шпинатом или картофелем (на рынке)',
      en: 'Fresh griddled Gözleme flatbread (at market stall)',
      de: 'Frisches Gözleme mit Käse/Spinat (Marktstand)',
      tr: 'Sacda el açması Gözleme (pazar tezgâhında)',
    },
    unit: { ru: '1 большая порция', en: '1 large flatbread', de: '1 großes Fladenbrot', tr: '1 porsiyon' },
    priceTry: '70–150 ₺',
    priceEurApprox: '~1,8–3,8 €',
    note: {
      ru: 'С мясом/фаршем ближе к 150 ₺; на набережных в туристических кафе — от 250–380 ₺',
      en: 'Cheese/spinach ~70–120 ₺, mince up to 150 ₺; beach cafes charge 250–380 ₺',
      de: 'Käse/Spinat ~70–120 ₺, Hackfleisch bis 150 ₺ (am Strand 250–380 ₺)',
      tr: 'Peynirli/ıspanaklı ~70–120 ₺, kıymalı ~150 ₺; sahil kafelerinde 250–380 ₺',
    },
  },
  {
    id: 'mp-cay',
    group: 'eat_at_market',
    item: {
      ru: 'Турецкий чай (Çay) на рынке или в уличной чайной',
      en: 'Brewed Turkish Black Tea (Çay) at market stall',
      de: 'Türkischer Schwarztee (Çay) auf dem Basar',
      tr: 'Pazarda veya çay ocağında demleme Çay',
    },
    unit: { ru: '1 стаканчик-тюльпан', en: '1 tulip glass', de: '1 Teeglas', tr: '1 ince belli bardak' },
    priceTry: '10–25 ₺',
    priceEurApprox: '~0,25–0,65 €',
    note: {
      ru: 'В палатках гёзлеме и у тележек чайщиков на базаре',
      en: 'At market tea carts & gözleme tents',
      de: 'An Teewagen und Gözleme-Ständen',
      tr: 'Pazar içi çaycılarda ve gözleme çadırlarında',
    },
  },
  {
    id: 'mp-juice',
    group: 'eat_at_market',
    item: {
      ru: 'Свежевыжатый апельсиновый или гранатовый сок',
      en: 'Freshly squeezed orange or pomegranate juice',
      de: 'Frisch gepresster Orangen- oder Granatapfelsaft',
      tr: 'Taze sıkılmış portakal veya nar suyu',
    },
    unit: { ru: 'стакан 250–300 мл', en: '250–300 ml cup', de: 'Becher 250–300 ml', tr: '1 büyük bardak' },
    priceTry: '40–80 ₺',
    priceEurApprox: '~1,0–2,0 €',
    note: {
      ru: 'Выжимают прессом прямо при вас у входа на базар',
      en: 'Cold-pressed to order at market entrances',
      de: 'Direkt am Markteingang frisch gepresst',
      tr: 'Pazar girişlerinde gözünüzün önünde sıkılır',
    },
  },
  {
    id: 'mp-simit',
    group: 'eat_at_market',
    item: {
      ru: 'Тёплый кунжутный бублик Симит / Погача',
      en: 'Warm sesame Simit ring / Poğaça pastry',
      de: 'Warmer Sesamring (Simit) / Poğaça',
      tr: 'Sıcak susamlı Simit / Poğaça',
    },
    unit: { ru: '1 шт. в пекарне', en: '1 piece at bakery', de: '1 Stück beim Bäcker', tr: '1 adet (fırın)' },
    priceTry: '15–25 ₺',
    priceEurApprox: '~0,4–0,65 €',
    note: {
      ru: 'Самый быстрый утренний завтрак с чаем по пути на пляж',
      en: 'Classic morning bite with tea on the way to the bus',
      de: 'Schnelles Bäcker-Frühstück unterwegs zum Bus oder Strand',
      tr: 'Sabah yola çıkarken fırından en hesaplı kahvaltı',
    },
  },
  {
    id: 'mp-balik-pazari',
    group: 'eat_at_market',
    item: {
      ru: 'Ужин на Рыбном рынке Фетхие (дорада/сибас + готовка)',
      en: 'Fethiye Fish Market dinner (fish + restaurant grilling)',
      de: 'Fethiye Fischmarkt-Dinner (Fisch + Zubereitung)',
      tr: 'Fethiye Balık Pazarı (çipura/levrek + pişirme)',
    },
    unit: { ru: 'рыба 1 кг + готовка/чел.', en: '1 kg fish + grill/pp', de: '1 kg Fisch + Grill p.P.', tr: '1 kg balık + kişi başı pişirme' },
    priceTry: '400–900 ₺ + 150–300 ₺',
    priceEurApprox: '~18–32 € итого',
    note: {
      ru: 'В стоимость готовки уже включены тёплый хлеб и большой салат на стол',
      en: 'Grilling fee includes bread and big shared garden salad',
      de: 'Inklusive warmem Brot und großem Salat für den Tisch',
      tr: 'Pişirme ücretine salata ve sıcak ekmek dâhildir',
    },
  },
  {
    id: 'mp-tomatoes',
    group: 'market_basket',
    item: {
      ru: 'Помидоры (грунтовые / розовые деревенские)',
      en: 'Ripe field tomatoes (standard / village pink)',
      de: 'Reife Strauch- & Gartentomaten',
      tr: 'Tarla / pembe köy domatesi',
    },
    unit: { ru: '1 кг', en: '1 kg', de: '1 kg', tr: '1 kg' },
    priceTry: '30–75 ₺',
    priceEurApprox: '~0,8–1,9 €',
    note: {
      ru: 'Зимний сорт Фетхие славится вкусом круглый год; розовый сорт чуть дороже',
      en: 'Fethiye greenhouse belt grows sweet tomatoes year-round',
      de: 'Rund um Fethiye wachsen Tomaten fast ganzjährig',
      tr: 'Fethiye seralarında yıl boyu lezzetli tarla çeşitleri çıkar',
    },
  },
  {
    id: 'mp-veggies',
    group: 'market_basket',
    item: {
      ru: 'Огурцы, картофель и репчатый лук',
      en: 'Cucumbers, potatoes & onions',
      de: 'Gurken, Kartoffeln & Zwiebeln',
      tr: 'Salatalık, patates ve kuru soğan',
    },
    unit: { ru: '1 кг', en: '1 kg', de: '1 kg', tr: '1 kg' },
    priceTry: '30–90 ₺',
    priceEurApprox: '~0,8–2,3 €',
    note: {
      ru: 'Картофель и лук ~30–50 ₺/кг, хрустящие огурцы ~60–90 ₺/кг',
      en: 'Potatoes & onions ~30–50 ₺/kg; crisp cucumbers ~60–90 ₺/kg',
      de: 'Kartoffeln/Zwiebeln ca. 30–50 ₺/kg; Gurken ca. 60–90 ₺/kg',
      tr: 'Patates/soğan ~30–50 ₺/kg; körpe salatalık ~60–90 ₺/kg',
    },
  },
  {
    id: 'mp-greens',
    group: 'market_basket',
    item: {
      ru: 'Свежая зелень (салат, петрушка, мята, рукола)',
      en: 'Fresh herb & lettuce bunches (parsley, mint, arugula)',
      de: 'Frische Kräuter & Salat (Petersilie, Minze, Rucola)',
      tr: 'Taze yeşillik demeti (maydanoz, nane, roka, marul)',
    },
    unit: { ru: '1 большой пучок / кочан', en: '1 large bunch / head', de: '1 großes Bund / Kopf', tr: '1 büyük bağ' },
    priceTry: '15–45 ₺',
    priceEurApprox: '~0,4–1,1 €',
    note: {
      ru: 'Огромные пучки с корнями и каплями росы прямо с утренней грядки',
      en: 'Huge farm bunches picked the same morning',
      de: 'Riesige Bunde erntefrisch vom Morgen',
      tr: 'Sabah hasat edilmiş iri bağlar',
    },
  },
  {
    id: 'mp-fruit',
    group: 'market_basket',
    item: {
      ru: 'Сезонные фрукты (инжир, апельсины, персики, яблоки)',
      en: 'Seasonal fruit (oranges, apples, figs, peaches)',
      de: 'Saisonobst (Orangen, Äpfel, Feigen, Pfirsiche)',
      tr: 'Mevsim meyvesi (portakal, mandalina, elma, incir)',
    },
    unit: { ru: '1 кг', en: '1 kg', de: '1 kg', tr: '1 kg' },
    priceTry: '35–95 ₺',
    priceEurApprox: '~0,9–2,4 €',
    note: {
      ru: 'Весной-летом ещё дешевле арбузы (Karpuz) и местные цитрусы Кёйджегиза',
      en: 'Köyceğiz citrus and summer melons cost even less in peak harvest',
      de: 'Zitrus aus Köyceğiz und Wassermelonen sind in der Ernte extrem günstig',
      tr: 'Köyceğiz narenciyesi ve yazın karpuz kilosu daha da uygundur',
    },
  },
  {
    id: 'mp-cheese',
    group: 'market_basket',
    item: {
      ru: 'Деревенский белый сыр (Beyaz / Köy Peyniri) и оливки',
      en: 'Artisanal village white cheese & cured olives',
      de: 'Dorf-Schafskäse (Beyaz Peynir) & Oliven vom Fass',
      tr: 'Köy beyaz peyniri ve dökme zeytin',
    },
    unit: { ru: '1 кг (берут по 250–500 г)', en: '1 kg (buy 250–500 g)', de: '1 kg (meist 250–500 g)', tr: '1 kg (250–500 gr alınır)' },
    priceTry: '150–350 ₺',
    priceEurApprox: '~3,8–8,8 € / кг',
    note: {
      ru: 'Перед покупкой на базаре обязательно дают кусочек попробовать',
      en: 'Vendors always slice a free sample taste before weighing',
      de: 'Vor dem Abwiegen wird immer eine Kostprobe angeboten',
      tr: 'Tartmadan önce mutlaka tadım için bir dilim ikram edilir',
    },
  },
  {
    id: 'mp-bread',
    group: 'discounter_bim',
    item: {
      ru: 'Свежий батон хлеба (Ekmek 200–250 г)',
      en: 'Standard fresh bakery loaf (Ekmek 200–250 g)',
      de: 'Frisches Weißbrot (Ekmek 200–250 g)',
      tr: 'Standart fırın ekmeği (200–250 gr)',
    },
    unit: { ru: '1 буханка', en: '1 loaf', de: '1 Laib', tr: '1 adet' },
    priceTry: '10–15 ₺',
    priceEurApprox: '~0,25–0,40 €',
    note: {
      ru: 'Продаётся в каждой пекарне Fırın и дискаунтерах BİM / A101 / Şok',
      en: 'Regulated local staple at every Fırın bakery & BİM/A101',
      de: 'Überall bei Fırın-Bäckern und BİM/A101 zum Festpreis',
      tr: 'Her mahalle fırınında ve BİM/A101/Şok’ta bulunur',
    },
  },
  {
    id: 'mp-water',
    group: 'discounter_bim',
    item: {
      ru: 'Питьевая вода 1,5 л / канистра 5 л в BİM или A101',
      en: 'Bottled drinking water (1.5 L / 5 L jug at BİM/A101)',
      de: 'Trinkwasser (1,5-l-Flasche / 5-l-Kanister bei BİM)',
      tr: 'İçme suyu (1,5 L / 5 L damacana BİM-A101)',
    },
    unit: { ru: '1,5 л / 5 л', en: '1.5 L / 5 L', de: '1,5 l / 5 l', tr: '1,5 L / 5 L' },
    priceTry: '7–15 ₺ / 25–40 ₺',
    priceEurApprox: '~0,2–1,0 €',
    note: {
      ru: 'На пляже в киоске бутылка 0,5 л стоит дороже, чем 5-литровая канистра в BİM!',
      en: 'One 0.5 L beach kiosk bottle often costs more than an entire 5 L jug at BİM!',
      de: 'Am Strand kostet 0,5 l oft mehr als ein ganzer 5-Liter-Kanister bei BİM!',
      tr: 'Sahil büfesindeki 0,5 L su fiyatına BİM’den 5 litrelik su alabilirsiniz!',
    },
  },
  {
    id: 'mp-dairy-eggs',
    group: 'discounter_bim',
    item: {
      ru: 'Яйца (15 шт.) и молоко UHT 1 л в супермаркете',
      en: 'Pack of 15 eggs & 1 L milk at supermarket',
      de: '15er-Pack Eier & 1 l H-Milch im Supermarkt',
      tr: '15’li yumurta ve 1 L süt (BİM / Migros)',
    },
    unit: { ru: '15 шт. / 1 л', en: '15 eggs / 1 L', de: '15 Eier / 1 l', tr: '15’li / 1 L' },
    priceTry: '110–130 ₺ / 35–52 ₺',
    priceEurApprox: '~2,8–3,3 € / ~0,9–1,3 €',
    note: {
      ru: 'Выгодно брать на апартаменты для самостоятельных завтраков',
      en: 'Ideal staples if your apartment has a kitchenette',
      de: 'Perfekt für das eigene Apartment-Frühstück',
      tr: 'Apart mutfakta kahvaltı hazırlamak için ideal',
    },
  },
  {
    id: 'mp-chicken',
    group: 'discounter_bim',
    item: {
      ru: 'Курица (тушка 1 кг / филе грудки 1 кг)',
      en: 'Fresh chicken (1 kg whole / 1 kg breast fillet)',
      de: 'Hähnchenfleisch (1 kg ganz / 1 kg Brustfilet)',
      tr: 'Piliç eti (1 kg bütün / 1 kg bonfile)',
    },
    unit: { ru: '1 кг', en: '1 kg', de: '1 kg', tr: '1 kg' },
    priceTry: '100–240 ₺',
    priceEurApprox: '~2,5–6,0 €',
    note: {
      ru: 'В отличие от говядины/баранины, куриное филе в Турции остаётся доступным',
      en: 'Much cheaper than red meat or lamb in Turkey',
      de: 'Deutlich günstiger als Rind- oder Lammfleisch',
      tr: 'Kırmızı ete kıyasla çok daha ekonomik protein kaynağıdır',
    },
  },
];

// SOURCE [29.11.2026]: Расчётный пример дневного рациона на 2 человек через рынок и локанту против кафе первой линии (URL: https://www.fethiyetours.com, https://www.goturkiye.com)
export const SAMPLE_MARKET_DAY_MEALS: SampleMarketDayMeal[] = [
  {
    id: 'breakfast',
    mealTitle: {
      ru: '1. Завтрак из рыночной корзины',
      en: '1. Balcony Breakfast From the Market',
      de: '1. Balkon-Frühstück vom Wochenmarkt',
      tr: '1. Pazar Sepetinden Balkon Kahvaltısı',
    },
    where: {
      ru: 'Апарты / терраса (продукты с Pazar + пекарня)',
      en: 'Your balcony (Pazar produce + Fırın bakery)',
      de: 'Apartment-Balkon (Pazar + Fırın-Bäckerei)',
      tr: 'Apart terası (Pazar alışverişi + fırın)',
    },
    menu: {
      ru: '2 тёплых симита (35 ₺), 250 г деревенского сыра и оливки (80 ₺), помидоры с зеленью и фруктами (60 ₺)',
      en: '2 warm sesame simit (35 ₺), 250 g village white cheese & olives (80 ₺), market tomatoes, herbs & fruit (60 ₺)',
      de: '2 warme Simit (35 ₺), 250 g Dorf-Schafskäse & Oliven (80 ₺), Markttomaten, Kräuter & Obst (60 ₺)',
      tr: '2 sıcak simit (35 ₺), 250 gr köy peyniri ve zeytin (80 ₺), domates, yeşillik ve meyve (60 ₺)',
    },
    costTwoPeopleEur: '~4,5 €',
    costTwoPeopleTry: '~175 ₺',
    comparisonNote: {
      ru: 'Против 20–32 € за туристический завтрак в кафе на набережной',
      en: 'vs €20–32 for a waterfront café breakfast spread',
      de: 'statt 20–32 € im Café an der Promenade',
      tr: 'Sahil kafelerindeki 20–32 €’luk kahvaltı hesabına kıyasla',
    },
  },
  {
    id: 'lunch',
    mealTitle: {
      ru: '2. Горячий обед прямо на рынке',
      en: '2. Hot Street Lunch Inside the Pazar',
      de: '2. Warmes Mittagessen direkt auf dem Markt',
      tr: '2. Pazar Yerinde Sıcak Öğle Yemeği',
    },
    where: {
      ru: 'Палатка гёзлеме и чайная на базаре',
      en: 'Shaded Gözleme tent & tea cart',
      de: 'Gözleme-Pavillon auf dem Wochenmarkt',
      tr: 'Pazar içi gözleme çadırı ve çay ocağı',
    },
    menu: {
      ru: '2 горячих гёзлеме со шпинатом/сыром (220 ₺), 2 чая (30 ₺) + 1 кг черешни или апельсинов на пляж (75 ₺)',
      en: '2 griddled spinach-cheese gözleme (220 ₺), 2 glasses of çay (30 ₺) + 1 kg fresh fruit for the beach (75 ₺)',
      de: '2 frisch gebackene Gözleme mit Spinat/Käse (220 ₺), 2× Çay (30 ₺) + 1 kg Obst für den Strand (75 ₺)',
      tr: '2 ıspanaklı-peynirli gözleme (220 ₺), 2 çay (30 ₺) + plaj için 1 kg taze meyve (75 ₺)',
    },
    costTwoPeopleEur: '~8 €',
    costTwoPeopleTry: '~325 ₺',
    comparisonNote: {
      ru: 'Против 28–40 € за 2 бургера или пасту с напитками в пляжном клубе',
      en: 'vs €28–40 for two burgers & drinks at a beach club',
      de: 'statt 28–40 € im Beach Club am Meer',
      tr: 'Plaj kulüplerindeki 28–40 €’luk öğle hesabına kıyasla',
    },
  },
  {
    id: 'dinner',
    mealTitle: {
      ru: '3. Сытный ужин в локанта или пидеджи',
      en: '3. Hearty Dinner at Neighborhood Lokanta / Pideci',
      de: '3. Sattes Abendessen in Lokanta oder Pideci',
      tr: '3. Arka Sokakta Lokanta veya Taş Fırın Pide',
    },
    where: {
      ru: 'В 2 кварталах от набережной',
      en: 'Two streets behind the harbor',
      de: 'Zwei Straßen abseits des Hafens',
      tr: 'Limanın iki arka sokağındaki esnaf mekânı',
    },
    menu: {
      ru: '2 тарелки чечевичного супа с лимоном, 2 больших пиде из дровяной печи (или жаркое с рисом) + бесплатный салат и хлеб',
      en: '2 lentil soups with lemon, 2 stone-oven pide flatbreads (or stews with rice) + free herb salad & bread',
      de: '2 Linsensuppen mit Zitrone, 2 Steinofen-Pide (oder Schmorgerichte mit Reis) + Gratis-Salat & Brot',
      tr: '2 kâse mercimek çorbası, 2 taş fırın pide (veya sulu ev yemeği + pilav) + ikram salata & ekmek',
    },
    costTwoPeopleEur: '~11–14 €',
    costTwoPeopleTry: '~450–560 ₺',
    comparisonNote: {
      ru: 'Против 45–65 € за обычный ужин на двоих на первой линии марины',
      en: 'vs €45–65 for an average marina boardwalk dinner',
      de: 'statt 45–65 € am Yachthafen',
      tr: 'Marina önündeki 45–65 €’luk akşam hesaplarına kıyasla',
    },
  },
];

export const WEEKLY_PAZAR_QUICK_LIST: WeeklyPazarQuickRow[] = [
  {
    day: { ru: 'Пн', en: 'Mon', de: 'Mo', tr: 'Pzt' },
    towns: { ru: 'Кёйджегиз (берег озера)', en: 'Köyceğiz (Lakeside)', de: 'Köyceğiz (Seeufer)', tr: 'Köyceğiz (Göl Kıyısı)' },
    highlight: { ru: 'Мёд, цитрусовые, зелень по фермерским ценам', en: 'Citrus, pine honey & village herbs', de: 'Zitrus, Honig & Dorfkräuter', tr: 'Narenciye, bal ve köy yeşilliği' },
  },
  {
    day: { ru: 'Вт', en: 'Tue', de: 'Di', tr: 'Sal' },
    towns: { ru: 'Фетхие (Главный у канала)', en: 'Fethiye Grand (Canal)', de: 'Fethiye Großmarkt', tr: 'Fethiye Büyük Salı Pazarı' },
    highlight: { ru: 'Огромные ряды овощей, специй, гёзлеме и текстиля', en: 'Largest coastal produce, spices & gözleme tents', de: 'Größter Markt der Küste + Gözleme-Zelte', tr: 'Bölgenin en büyük sebze, baharat ve tekstil pazarı' },
  },
  {
    day: { ru: 'Ср', en: 'Wed', de: 'Mi', tr: 'Çar' },
    towns: { ru: 'Ортаджа (между DLM и Дальяном)', en: 'Ortaca (DLM–Dalyan)', de: 'Ortaca', tr: 'Ortaca' },
    highlight: { ru: 'Никаких туристов, честные сельские цены', en: 'Locals-only agricultural prices', de: 'Reine Einheimischen-Preise', tr: 'Tam yerel üretici fiyatları' },
  },
  {
    day: { ru: 'Чт', en: 'Thu', de: 'Do', tr: 'Per' },
    towns: { ru: 'Даламан · Мармарис · Калкан', en: 'Dalaman · Marmaris · Kalkan', de: 'Dalaman · Marmaris · Kalkan', tr: 'Dalaman · Marmaris · Kalkan' },
    highlight: { ru: 'Удобно закупиться прямо в городе Даламан перед заселением', en: 'Dalaman town market near DLM is ultra-affordable', de: 'Super Einkauf direkt in Dalaman oder Marmaris', tr: 'Dalaman merkezde ilk gün alışverişi için ideal' },
  },
  {
    day: { ru: 'Пт', en: 'Fri', de: 'Fr', tr: 'Cum' },
    towns: { ru: 'Фетхие (Фермерский) · Каш · Ортаджа', en: 'Fethiye (Farmers’) · Kaş · Ortaca', de: 'Fethiye (Bauern) · Kaş · Ortaca', tr: 'Fethiye (Üretici) · Kaş · Ortaca' },
    highlight: { ru: 'Спокойный чистый продуктовый рынок Фетхие без одежды', en: 'Calm food-only Friday market at Fethiye canal', de: 'Ruhiger reiner Lebensmittelmarkt in Fethiye', tr: 'Fethiye’de sadece köylü ürünlerinin olduğu sakin pazar' },
  },
  {
    day: { ru: 'Сб', en: 'Sat', de: 'Sa', tr: 'Cmt' },
    towns: { ru: 'Дальян · Датча', en: 'Dalyan · Datça', de: 'Dalyan · Datça', tr: 'Dalyan · Datça' },
    highlight: { ru: 'Гранаты Дальяна, миндаль Датчи и горные сыры', en: 'Dalyan pomegranates & Datça almonds', de: 'Dalyan-Granatäpfel & Datça-Mandeln', tr: 'Dalyan narı, Datça bademi ve peynir' },
  },
  {
    day: { ru: 'Вс', en: 'Sun', de: 'So', tr: 'Paz' },
    towns: { ru: 'Гёджек · Чалыш (Фетхие)', en: 'Göcek · Çalış (Fethiye)', de: 'Göcek · Çalış', tr: 'Göcek · Çalış' },
    highlight: { ru: 'Небольшой ярмарочный рынок с гёзлеме и фруктами', en: 'Compact Sunday produce & gözleme lane', de: 'Kompakter Sonntagsmarkt zum Abschluss', tr: 'Hafta sonu taze meyve ve gözleme durağı' },
  },
];

// SOURCE [29.11.2026]: Сводный прейскурант 2026 года, согласованный с транспортным гидом (MUTTAŞ/UKOME/DLM такси), гастро-гидом и гидом античных городов (URL: https://www.muttas.com.tr, https://www.dalamanairporttaxi.com/tr/fiyat-listesi/, https://muze.gov.tr, https://www.kgm.gov.tr)
export const PRICE_CATALOG_ITEMS: PriceCatalogItem[] = [
  // LODGING
  {
    id: 'cat-lodg-1',
    category: 'lodging',
    name: {
      ru: 'Семейный пансион или простые апарты (2-мест. номер целиком)',
      en: 'Family pansiyon or simple apart (entire double room/night)',
      de: 'Familienpension oder einfaches Apart (komplettes DZ/Nacht)',
      tr: 'Aile pansiyonu veya standart apart (oda gecelik)',
    },
    priceEurOrTry: { ru: '40–70 € / ночь', en: '€40–70 / night', de: '40–70 € / Nacht', tr: '40–70 € / gece' },
    whereOrHow: {
      ru: 'Даламан, Ортаджа, Чалыш, Оваджик, Дальян (в май/сентябрь от 35 €)',
      en: 'Dalaman, Ortaca, Çalış, Ovacık, Dalyan (from €35 in May/Sep)',
      de: 'Dalaman, Ortaca, Çalış, Ovacık, Dalyan (ab 35 € im Mai/Sep)',
      tr: 'Dalaman, Ortaca, Çalış, Ovacık, Dalyan (Mayıs/Eylül 35 €’dan)',
    },
  },
  {
    id: 'cat-lodg-2',
    category: 'lodging',
    name: {
      ru: 'Хороший бутик-отель или апарты с бассейном в 5–10 мин от пляжа',
      en: 'Boutique hotel or pool apart 5–10 min from shore',
      de: 'Boutiquehotel oder Pool-Apart 5–10 Min. vom Strand',
      tr: 'Butik otel veya havuzlu apart (plaja 5–10 dk)',
    },
    priceEurOrTry: { ru: '90–160 € / ночь', en: '€90–160 / night', de: '90–160 € / Nacht', tr: '90–160 € / gece' },
    whereOrHow: {
      ru: 'Олюдениз, Каш, Кёйджегиз, Ичмелер, Старая Датча',
      en: 'Ölüdeniz, Kaş, Köyceğiz, İçmeler, Eski Datça',
      de: 'Ölüdeniz, Kaş, Köyceğiz, İçmeler, Alt-Datça',
      tr: 'Ölüdeniz, Kaş, Köyceğiz, İçmeler, Eski Datça',
    },
  },
  {
    id: 'cat-lodg-3',
    category: 'lodging',
    name: {
      ru: 'Частная вилла (4–6 чел.) или марина-отель премиум-класса',
      en: 'Private villa (4–6 guests) or upscale marina hotel',
      de: 'Privatvilla (4–6 Pers.) oder gehobenes Marina-Hotel',
      tr: 'Özel havuzlu villa (4–6 kişi) veya lüks marina oteli',
    },
    priceEurOrTry: { ru: '220–550+ € / ночь', en: '€220–550+ / night', de: '220–550+ € / Nacht', tr: '220–550+ € / gece' },
    whereOrHow: {
      ru: 'Гёджек, Калкан, Каякёй, первая линия Фетхие; на 4–6 человек делить выгоднее',
      en: 'Göcek, Kalkan, Kayaköy; splitting a villa across 4–6 adults drops pp cost fast',
      de: 'Göcek, Kalkan, Kayaköy; zu viert oder sechst oft günstiger als Einzelzimmer',
      tr: 'Göcek, Kalkan, Kayaköy; 4–6 kişilik grupta kişi başı maliyet düşer',
    },
  },

  // FOOD & DRINK
  {
    id: 'cat-food-1',
    category: 'food',
    name: {
      ru: 'Горячий обед на рынке (гёзлеме + чай/айран) или симит-завтрак',
      en: 'Market gözleme + çay/ayran or bakery simit breakfast',
      de: 'Markt-Gözleme + Tee/Ayran oder Simit-Frühstück',
      tr: 'Pazarda gözleme + çay veya fırında simit kahvaltı',
    },
    priceEurOrTry: { ru: '2–4,5 € (85–180 ₺)', en: '€2–4.5 (85–180 ₺)', de: '2–4,5 € (85–180 ₺)', tr: '2–4,5 € (85–180 ₺)' },
    whereOrHow: {
      ru: 'Еженедельные базары (Пн–Вс) и городские пекарни Pastane / Fırın',
      en: 'Weekly Pazar tents & neighborhood Pastane / Fırın bakeries',
      de: 'Wochenmarkt-Stände & lokale Bäckereien (Pastane/Fırın)',
      tr: 'Haftalık semt pazarları ve mahalle fırınları',
    },
  },
  {
    id: 'cat-food-2',
    category: 'food',
    name: {
      ru: 'Обед в локанта (Esnaf Lokantası) или пиде в дровяной печи',
      en: 'Esnaf Lokantası hot meal or wood-fired Pideci lunch',
      de: 'Esnaf Lokantası (2–3 Gänge) oder Steinofen-Pide',
      tr: 'Esnaf lokantasında tabldot veya taş fırında pide',
    },
    priceEurOrTry: { ru: '5–9 € (на 1 чел.)', en: '€5–9 (per person)', de: '5–9 € (pro Person)', tr: '5–9 € (kişi başı)' },
    whereOrHow: {
      ru: 'В 2 кварталах от набережной; хлеб и вода/салат часто уже включены',
      en: 'Backstreets of Dalaman, Fethiye, Kaş; bread & side salad usually included',
      de: 'Seitenstraßen abseits der Uferpromenade inkl. Brot & Salat',
      tr: 'Çarşı içindeki esnaf lokantaları ve taş fırın pideciler',
    },
  },
  {
    id: 'cat-food-3',
    category: 'food',
    name: {
      ru: 'Ужин на Рыбном рынке Фетхие или в эгейской мейхане',
      en: 'Fethiye Fish Market dinner or Aegean meyhane with meze',
      de: 'Fethiye Fischmarkt oder Ägäis-Meyhane mit Meze',
      tr: 'Fethiye Balık Pazarı veya Ege meyhanesi akşam yemeği',
    },
    priceEurOrTry: { ru: '18–45 € (на 1 чел.)', en: '€18–45 (per person)', de: '18–45 € (pro Person)', tr: '18–45 € (kişi başı)' },
    whereOrHow: {
      ru: 'Без алкоголя ~18–26 €; с вином/ракы и кальмарами 32–45+ €',
      en: 'Without alcohol ~€18–26; with rakı/wine and grilled octopus €32–45+',
      de: 'Ohne Alkohol ca. 18–26 €; mit Rakı/Wein 32–45+ €',
      tr: 'Alkolsüz ~18–26 €; rakı/şarap ve ara sıcaklarla 32–45+ €',
    },
  },
  {
    id: 'cat-food-4',
    category: 'food',
    name: {
      ru: 'Местный турецкий завтрак Serpme (на 2 чел.) / кофе-пиво-вино',
      en: 'Serpme breakfast spread (for 2) / Beer & wine markups',
      de: 'Serpme-Frühstück (für 2) / Bier- & Weinpreise',
      tr: '2 kişilik Serpme kahvaltı / Bira ve şarap vergisi (ÖTV)',
    },
    priceEurOrTry: { ru: '18–30 € стол / пиво 4–7 €', en: '€18–30 table / beer €4–7', de: '18–30 € Tisch / Bier 4–7 €', tr: '18–30 € sofra / bira 4–7 €' },
    whereOrHow: {
      ru: 'Высокий акциз ÖTV делает алкоголь дорогим; розничная продажа в магазинах запрещена с 22:00 до 06:00',
      en: 'High ÖTV excise taxes push bar beer/wine up; off-license alcohol sales stop 22:00–06:00',
      de: 'Hohe Alkoholsteuer (ÖTV); Ladenverkauf gesetzlich von 22:00–06:00 verboten',
      tr: 'Yüksek ÖTV nedeniyle alkollü içecekler bütçeyi hızlı artırır; markette 22:00 sonrası satış yasaktır',
    },
  },

  // TRANSPORT
  {
    id: 'cat-tr-1',
    category: 'transport',
    name: {
      ru: 'Шаттл MUTTAŞ / HAVAŞ из аэропорта DLM до курортов',
      en: 'Official MUTTAŞ / HAVAŞ shuttle from Dalaman Airport (DLM)',
      de: 'MUTTAŞ / HAVAŞ Flughafenshuttle ab Dalaman (DLM)',
      tr: 'Dalaman Havalimanı (DLM) MUTTAŞ / HAVAŞ servisleri',
    },
    priceEurOrTry: { ru: '260–500 ₺', en: '260–500 ₺', de: '260–500 ₺', tr: '260–500 ₺' },
    whereOrHow: {
      ru: 'Гёджек / Ортаджа — 260 ₺, Кёйджегиз — 320 ₺, Фетхие — 360 ₺, Мармарис — 500 ₺',
      en: 'Göcek / Ortaca 260 ₺, Köyceğiz 320 ₺, Fethiye 360 ₺, Marmaris 500 ₺',
      de: 'Göcek / Ortaca 260 ₺, Köyceğiz 320 ₺, Fethiye 360 ₺, Marmaris 500 ₺',
      tr: 'Göcek / Ortaca 260 ₺, Köyceğiz 320 ₺, Fethiye 360 ₺, Marmaris 500 ₺',
    },
  },
  {
    id: 'cat-tr-2',
    category: 'transport',
    name: {
      ru: 'Автобусы и долмуши по Мугле (MuğlaKart против разовой карты)',
      en: 'Local Muğla buses & dolmuş (MuğlaKart vs disposable card)',
      de: 'Nahverkehr in Muğla (MuğlaKart vs. Einzelticket)',
      tr: 'Muğla şehir içi otobüs & dolmuş (MuğlaKart)',
    },
    priceEurOrTry: { ru: '50 ₺ (или 71 ₺ без карты)', en: '50 ₺ (vs 71 ₺ cash/2-ride)', de: '50 ₺ (vs. 71 ₺ Einzeln)', tr: '50 ₺ (2D kart 71 ₺)' },
    whereOrHow: {
      ru: 'Фетхие–Олюдениз 107 ₺, Мармарис–Датча 275 ₺. В Каше MuğlaKart не действует!',
      en: 'Fethiye–Ölüdeniz 107 ₺, Marmaris–Datça 275 ₺ (Kaş uses Antalya fares)',
      de: 'Fethiye–Ölüdeniz 107 ₺, Marmaris–Datça 275 ₺ (Kaş nicht im Verbund)',
      tr: 'Fethiye–Ölüdeniz 107 ₺, Marmaris–Datça 275 ₺ (Kaş’ta geçmez)',
    },
  },
  {
    id: 'cat-tr-3',
    category: 'transport',
    name: {
      ru: 'Официальное такси: счётчик UKOME и фикс-стенд DLM за машину',
      en: 'Official yellow taxi: UKOME city meter & fixed DLM airport board',
      de: 'Offizielles Taxi: UKOME-Taxameter & DLM-Festpreis',
      tr: 'Resmi taksi: UKOME taksimetre ve DLM sabit tarife',
    },
    priceEurOrTry: { ru: '50 ₺ + 35 ₺/км (DLM: 20–155 €)', en: '50 ₺ + 35 ₺/km (DLM: €20–155)', de: '50 ₺ + 35 ₺/km (DLM: 20–155 €)', tr: '50 ₺ + 35 ₺/km (DLM: 20–155 €)' },
    whereOrHow: {
      ru: 'Из DLM за машину: Дальян 35 €, Фетхие 60 € (3 000 ₺), Мармарис 100 € (5 000 ₺), Каш 155 €',
      en: 'Per car from DLM: Dalyan €35, Fethiye €60 (3,000 ₺), Marmaris €100 (5,000 ₺), Kaş €155',
      de: 'Pro Pkw ab DLM: Dalyan 35 €, Fethiye 60 €, Marmaris 100 €, Kaş 155 €',
      tr: 'DLM’den araç başı: Dalyan 35 €, Fethiye 60 €, Marmaris 100 €, Kaş 155 €',
    },
  },
  {
    id: 'cat-tr-4',
    category: 'transport',
    name: {
      ru: 'Аренда авто (эконом/компакт) + бензин + тоннель Гёджек',
      en: 'Car rental (compact) + fuel + Göcek Toll Tunnel',
      de: 'Mietwagen (Kompakt) + Benzin + Göcek-Tunnel',
      tr: 'Araç kiralama (ekonomi) + yakıt + Göcek Tüneli',
    },
    priceEurOrTry: { ru: '28–65 € / день + 75 ₺ тоннель', en: '€28–65 / day + 75 ₺ tunnel', de: '28–65 € / Tag + 75 ₺ Tunnel', tr: '28–65 € / gün + 75 ₺ tünel' },
    whereOrHow: {
      ru: 'Весной/осенью от 25–30 €/день на Localrent; в августе от 50–65 €. Тоннель Гёджек без наличных (HGS/карта)',
      en: 'From €25–30/day in spring/autumn via Localrent; €50–65 in August. Tunnel is cashless',
      de: 'Nebensaison ab 25–30 €/Tag über Localrent, August 50–65 €. Tunnel nur HGS/Karte',
      tr: 'Bahar/sonbahar 25–30 €/gün, Ağustos 50–65 €; Göcek Tüneli nakitsiz HGS/kartlıdır',
    },
  },

  // ACTIVITIES & MUSEUMS
  {
    id: 'cat-act-1',
    category: 'activities',
    name: {
      ru: 'Муниципальные пляжи (Halk Plajı) и заповедные тропы',
      en: 'Municipal public beaches (Halk Plajı) & Lycian Way trails',
      de: 'Gemeindestrände (Halk Plajı) & Lykischer Weg',
      tr: 'Halk Plajları ve Likya Yolu yürüyüş parkurları',
    },
    priceEurOrTry: { ru: '0 € вход (лежак 5–15 €)', en: '€0 entry (optional lounger €5–15)', de: '0 € Eintritt (Liege 5–15 €)', tr: '0 € giriş (şezlong 5–15 €)' },
    whereOrHow: {
      ru: 'По закону вход к воде свободен: берите своё полотенце или зонт из маркета',
      en: 'Free shore access by law; only sunbeds & cabanas carry rental or spend minimums',
      de: 'Freier Zugang per Gesetz — eigenes Handtuch reicht, nur Liegen kosten extra',
      tr: 'Kıyı Kanunu gereği plaja giriş ücretsizdir; yalnızca şezlong/şemsiye kiralanır',
    },
  },
  {
    id: 'cat-act-2',
    category: 'activities',
    name: {
      ru: 'Античные города (muze.gov.tr) для иностранных туристов и граждан ТР',
      en: 'Ancient cities & archaeological sites (muze.gov.tr official 2026)',
      de: 'Antike Stätten & Museen (muze.gov.tr Tarife 2026)',
      tr: 'Ören yerleri (Yabancı ziyaretçi € tarifesi ve T.C. MüzeKart)',
    },
    priceEurOrTry: { ru: '0–17 € (или 300 ₺ MüzeKart)', en: '€0–17 (TR MüzeKart 300 ₺)', de: '0–17 € (TR MüzeKart 300 ₺)', tr: 'Yabancı 0–17 € / T.C. MüzeKart 300 ₺' },
    whereOrHow: {
      ru: 'Пинара/Кадианда/DEKAMER — 0 €; Ксантос/Летоон/Тлос/Каунос — 3 €; Мира — 13 €; Патара — 15 €; Св. Николай — 17 €. Абонементы: Akdeniz 90 €, Ege 95 €',
      en: 'Pinara/Kadyanda 0 €; Xanthos/Letoon/Tlos/Kaunos €3; Myra €13; Patara €15; St. Nicholas €17 (MuseumPass Akdeniz €90)',
      de: 'Pinara/Kadyanda 0 €; Xanthos/Letoon/Tlos/Kaunos 3 €; Myra 13 €; Patara 15 €; Akdeniz-Pass 90 €',
      tr: 'Pinara/Kadyanda 0 €; Ksanthos/Tlos/Kaunos 3 €; Myra 13 €; Patara 15 €; MüzeKart tüm yıl 300 ₺',
    },
  },
  {
    id: 'cat-act-3',
    category: 'activities',
    name: {
      ru: 'Групповой морской круиз («12 островов», Кекова, Дальян–Изтузу)',
      en: 'Full-day group boat cruise (12 Islands, Kekova, Dalyan riverboat)',
      de: 'Tages-Bootstour in der Gruppe (12 Inseln, Kekova, Dalyan)',
      tr: 'Günlük grup tekne turu (12 Adalar, Kekova, Dalyan)',
    },
    priceEurOrTry: { ru: '20–40 € / чел. (с обедом)', en: '€20–40 pp (lunch included)', de: '20–40 € p.P. (inkl. Mittag)', tr: '20–40 € / kişi (yemekli)' },
    whereOrHow: {
      ru: 'Покупайте напрямую на пирсе за день до выхода — дешевле на 20–30%, чем через стойки агентств',
      en: 'Book directly at the harbor pier the evening before to save 20–30%',
      de: 'Direkt am Hafenpier am Vorabend buchen spart 20–30 % Vermittlungsgebühr',
      tr: 'Aracı acenteler yerine bir gün önce doğrudan iskeledeki tekneyle anlaşmak daha hesaplıdır',
    },
  },

  // HIDDEN & CONNECTIVITY
  {
    id: 'cat-hid-1',
    category: 'hidden',
    name: {
      ru: 'Мобильный интернет: eSIM до вылета против SIM в аэропорту DLM',
      en: 'Mobile Data: Pre-loaded eSIM vs Dalaman Airport SIM kiosk',
      de: 'Mobiles Internet: Reise-eSIM vs. SIM-Schalter am DLM',
      tr: 'Mobil İnternet: Yurt Dışı eSIM vs. Havalimanı SIM Stantları',
    },
    priceEurOrTry: { ru: '5–18 € (eSIM) vs 45–60 € (DLM)', en: '€5–18 (eSIM) vs €45–60 (DLM)', de: '5–18 € (eSIM) vs. 45–60 € (DLM)', tr: '5–18 € (eSIM) vs. 45–60 € (DLM)' },
    whereOrHow: {
      ru: 'Установите Airalo до вылета в Турцию (внутри страны сайты провайдеров eSIM часто заблокированы) либо берите физ. SIM в городе (~30 €)',
      en: 'Install eSIM BEFORE flying (Turkish networks restrict eSIM setup portals onshore) or visit an in-town Turkcell/Vodafone shop (~€30)',
      de: 'eSIM noch zu Hause aktivieren (vor Ort oft blockiert) oder Stadt-Shop (~30 €) statt DLM-Kiosk nutzen',
      tr: 'Yurt dışından gelen misafirler için eSIM kısıtı nedeniyle inişten önce kurulum en ekonomik çözümdür',
    },
  },
  {
    id: 'cat-hid-2',
    category: 'hidden',
    name: {
      ru: 'Банкоматы (ATM) и ловушка DCC + Kuver в счёте ресторанов',
      en: 'ATM withdrawal DCC trap (8–14%) & restaurant Kuver/Service fees',
      de: 'Geldautomaten-DCC-Falle (8–14 %) & Restaurant-Kuver (10 %)',
      tr: 'ATM’lerde DCC kur farkı ve restoranlarda Kuver / Servis (%10)',
    },
    priceEurOrTry: { ru: 'Экономия 8–14% при отказе от DCC', en: 'Save 8–14% by choosing TRY', de: '8–14 % sparen durch Abrechnung in TL', tr: 'TL çekimle %8–14 tasarruf' },
    whereOrHow: {
      ru: 'Всегда нажимайте «Charge in TRY / Без конвертации». В туристических рыбных ресторанах уточняйте наличие Servis Ücreti 10%',
      en: 'Always decline ATM conversion ("Without Conversion / Charge in TRY"). Check marina menus for optional 10% service fees',
      de: 'Am Automaten immer in Landeswährung (TRY) abrechnen lassen und in Touristenzonen auf „Servis Ücreti“ achten',
      tr: 'Yabancı kartlı misafirler ATM’de daima TL seçeneğini seçmeli; marinalarda %10 servis ücretini kontrol etmelidir',
    },
  },
];

// SOURCE [29.11.2026]: Сравнительная стоимость проживания и питания по 6 субрегионам портала Dalaman Guide
export const RESORT_BUDGET_TIERS: ResortBudgetCard[] = [
  {
    id: 'res-dalaman',
    slug: 'dalaman',
    tierBadge: '€',
    name: {
      ru: 'Даламан и Ортаджа',
      en: 'Dalaman & Ortaca',
      de: 'Dalaman & Ortaca',
      tr: 'Dalaman ve Ortaca',
    },
    dailyRangeEur: '40–65 € / день',
    housingNote: {
      ru: 'Самое доступное жильё и апарты всего побережья рядом с DLM',
      en: 'Lowest overnight rates near DLM airport & highway hub',
      de: 'Günstigste Unterkünfte und Apartments nahe Flughafen DLM',
      tr: 'DLM çevresinde konaklamanın en hesaplı olduğu merkezler',
    },
    foodNote: {
      ru: 'Настоящие локанты, четверговый рынок Даламана и цены «для своих»',
      en: 'Authentic weekday lokantas & zero-markup Thu/Wed town markets',
      de: 'Authentische Lokantas & supergünstiger Donnerstagsmarkt',
      tr: 'Gerçek esnaf lokantaları ve çarşamba/perşembe üretici pazarları',
    },
    bestFor: {
      ru: 'База с авто для радиальных выездов (Сарсала, Изтузу, Гёджек)',
      en: 'Drivers exploring Sarsala, İztuzu & Göcek on a budget',
      de: 'Mietwagen-Basis für Ausflüge nach Sarsala, İztuzu & Göcek',
      tr: 'Araçlı gezginler için bütçe dostu merkez',
    },
  },
  {
    id: 'res-dalyan',
    slug: 'dalyan',
    tierBadge: '€–€€',
    name: {
      ru: 'Дальян и Кёйджегиз',
      en: 'Dalyan & Köyceğiz',
      de: 'Dalyan & Köyceğiz',
      tr: 'Dalyan ve Köyceğiz',
    },
    dailyRangeEur: '50–80 € / день',
    housingNote: {
      ru: 'Уютные бутик-пансионы и садовые апарты у реки и озера',
      en: 'Relaxed garden pansiyons & riverside family apartments',
      de: 'Gemütliche Gartenpensionen & Apartments am Fluss/See',
      tr: 'Nehir ve göl kenarında sakin butik pansiyonlar',
    },
    foodNote: {
      ru: 'Пон/Сб рынки прямо в центре + локанты в 20–30% дешевле Фетхие',
      en: 'Great Mon/Sat markets + lakeside lokantas well below coastal resort prices',
      de: 'Starke Mo/Sa-Märkte & Lokantas deutlich unter Küstenpreisen',
      tr: 'Pzt/Cmt pazarları ve sahile göre %20–30 daha hesaplı restoranlar',
    },
    bestFor: {
      ru: 'Спокойного семейного отдыха, черепашьего пляжа Изтузу и терм',
      en: 'Relaxed families, İztuzu Turtle Beach & thermal springs',
      de: 'Entspannter Familienurlaub, İztuzu-Strand & Thermalbäder',
      tr: 'Aileler, İztuzu ve termal çamur banyoları',
    },
  },
  {
    id: 'res-fethiye',
    slug: 'fethiye',
    tierBadge: '€€',
    name: {
      ru: 'Фетхие (Чалыш и Оваджик)',
      en: 'Fethiye (Çalış & Ovacık)',
      de: 'Fethiye (Çalış & Ovacık)',
      tr: 'Fethiye (Çalış ve Ovacık)',
    },
    dailyRangeEur: '60–110 € / день',
    housingNote: {
      ru: 'Оваджик и Чалыш дешевле лагуны Олюдениз на 30–35% при 10–15 мин на долмуше',
      en: 'Ovacık & Çalış run 30–35% cheaper than Ölüdeniz beachfront hotels',
      de: 'Ovacık & Çalış liegen 30–35 % unter der Bucht von Ölüdeniz',
      tr: 'Çalış ve Ovacık, Ölüdeniz sahiline göre %30–35 daha ekonomiktir',
    },
    foodNote: {
      ru: 'Король экономии и вкуса: Большой рынок (Вт/Пт) + Рыбный рынок + локанты',
      en: 'Foodie capital: Tue/Fri Pazars + Balık Pazarı + backstreet pideci',
      de: 'Preis-Leistungs-Sieger: Di/Fr-Markt + Fischmarkt + Lokantas',
      tr: 'Salı/Cuma pazarları + Balık Pazarı ile her bütçeye uygun gastronomi',
    },
    bestFor: {
      ru: 'Идеального баланса цены, транспорта, пляжей и экскурсий',
      en: 'Best all-round value: transit hub, food markets & boat trips',
      de: 'Beste Preis-Leistungs-Mischung aus Busnetz, Märkten & Ausflügen',
      tr: 'Ulaşım, alışveriş ve aktivite dengesinin zirvesi',
    },
  },
  {
    id: 'res-marmaris',
    slug: 'marmaris',
    tierBadge: '€€',
    name: {
      ru: 'Мармарис и Ичмелер',
      en: 'Marmaris & İçmeler',
      de: 'Marmaris & İçmeler',
      tr: 'Marmaris ve İçmeler',
    },
    dailyRangeEur: '65–115 € / день',
    housingNote: {
      ru: 'Огромный выбор отелей 3*–5* и городских апартов на любой кошелёк',
      en: 'Wide spread from budget apartments in Armutalan to beachfront resorts',
      de: 'Große Auswahl vom Budget-Apart in Armutalan bis zum All-Inclusive',
      tr: 'Armutalan’dan İçmeler’e çok geniş otel ve apart seçeneği',
    },
    foodNote: {
      ru: 'На набережной цены европеизированы, но в Чарши и по четвергам на рынке — дёшево',
      en: 'Harbor promenades are pricey; backstreets & Thu bazaar keep bills low',
      de: 'Promenade eher teuer, Seitenstraßen & Do-Markt sehr fair',
      tr: 'Kordon yüksek fiyatlıdır; çarşı içi ve Perşembe pazarı ekonomiktir',
    },
    bestFor: {
      ru: 'Пакетных и бюджетных путешественников, паромных выездов на Родос',
      en: 'Urban conveniences, nightlife & fast Rhodes ferry connections',
      de: 'Pauschal- & Städtetrips sowie schnelle Rhodos-Fähren',
      tr: 'Şehir konforu ve Rodos feribot bağlantısı arayanlar',
    },
  },
  {
    id: 'res-kas',
    slug: 'kas',
    tierBadge: '€€–€€€',
    name: {
      ru: 'Каш и Датча',
      en: 'Kaş & Datça',
      de: 'Kaş & Datça',
      tr: 'Kaş ve Datça',
    },
    dailyRangeEur: '80–145 € / день',
    housingNote: {
      ru: 'Камерные бутик-отели; в пик июля–августа лучше бронировать за 2–4 месяца',
      en: 'Boutique-heavy markets; book early for Jul–Aug or save 30% in May/Oct',
      de: 'Viele Boutiquehäuser — früh buchen oder Mai/Okt wählen',
      tr: 'Butik konaklama ağırlıklı; erken rezervasyon veya omuz sezon önerilir',
    },
    foodNote: {
      ru: 'Авторские мейхане выше среднего чека, но пятничный рынок Каша и субботняя Датча спасают дневной бюджет',
      en: 'Stylish bistros sit higher, while Fri Kaş & Sat Datça markets keep lunches cheap',
      de: 'Abends schick, tagsüber retten die Wochenmärkte und lokale Lokantas den Schnitt',
      tr: 'Akşamları özgün meyhaneler yüksek olsa da Cuma (Kaş) ve Cumartesi (Datça) pazarları dengeler',
    },
    bestFor: {
      ru: 'Дайвинга, бухты Капуташ, неспешной атмосферы и эстетики',
      en: 'Scuba diving, Kaputaş cove, boutique aesthetic & slow pace',
      de: 'Tauchen, Kaputaş-Bucht, Ruhe & authentische Altstadt',
      tr: 'Dalış, Kaputaş, butik tatil ve sakinlik arayanlar',
    },
  },
  {
    id: 'res-gocek',
    slug: 'gocek',
    tierBadge: '€€€',
    name: {
      ru: 'Гёджек и Калкан',
      en: 'Göcek & Kalkan',
      de: 'Göcek & Kalkan',
      tr: 'Göcek ve Kalkan',
    },
    dailyRangeEur: '120–250+ € / день',
    housingNote: {
      ru: 'Яхтенные марины и видовые виллы с инфинити-бассейнами (самый высокий чек в регионе)',
      en: 'Turkey’s yachting capital & infinity-pool villa cliffs—highest nightly rates on the coast',
      de: 'Yacht-Marinas & Panorama-Villen: höchstes Preisniveau der Region',
      tr: 'Yat marinaları ve sonsuzluk havuzlu villalarla bölgenin en lüks bandı',
    },
    foodNote: {
      ru: 'Рестораны на пирсах рассчитаны на элитный яхтинг; воскресный рынок Гёджека работает как бюджетный оазис',
      en: 'Marina dining caters to superyachts; Göcek Sunday market offers a refreshing local bargain',
      de: 'Marina-Lokale hochpreisig — der Sonntagsmarkt in Göcek ist die einzige Spar-Oase',
      tr: 'Marina restoranları yüksek segmenttedir; Göcek Pazar pazarı uygun alternatif sunar',
    },
    bestFor: {
      ru: 'Яхтсменов, больших компаний в виллах и уединённого премиум-отдыха',
      en: 'Sailing charters, luxury group villa weeks & upscale seclusion',
      de: 'Segeltörns, exklusive Villenwochen & Yacht-Flair',
      tr: 'Yat kiralamaları ve özel villa tatilleri',
    },
  },
];

export const SAVING_PLAYBOOK: SavingPlaybookItem[] = [
  {
    id: 'save-market-food',
    kind: 'save',
    badge: { ru: '-40% НА ЕДЕ', en: '-40% ON FOOD', de: '-40 % BEIM ESSEN', tr: 'YEMEKTE -%40' },
    title: {
      ru: 'Питание на рынках (Pazar), в локантах и Рыбном рынке',
      en: 'Combine Weekly Pazars, Esnaf Lokantas & Balık Pazarı',
      de: 'Wochenmarkt, Esnaf Lokantası & Fischmarkt kombinieren',
      tr: 'Semt Pazarı, Esnaf Lokantası ve Balık Pazarı Üçlüsü',
    },
    description: {
      ru: 'Покупайте фрукты, зелень и сыр на базарах, перекусывайте горячим гёзлеме за 70–150 ₺ и ужинайте в локантах в 2 кварталах от моря — вкус свежее, а счёт вдвое ниже.',
      en: 'Buy morning fruit and village cheese at Pazars, snack on 70–150 ₺ gözleme, and eat backstreet lokantas—fresher ingredients for half the price.',
      de: 'Obst & Käse vom Markt, mittags 70–150 ₺ Gözleme und abends Lokanta: deutlich frischer zum halben Preis.',
      tr: 'Meyve ve peyniri pazardan alıp öğlen gözleme, akşam arka sokak lokantası seçerek yemek hesabını yarıya düşürün.',
    },
    linkHref: '/markets-crafts',
    linkLabel: { ru: 'Календарь рынков Пн–Вс →', en: 'Mon–Sun Market Calendar →', de: 'Marktkalender Mo–So →', tr: 'Pazar Takvimi →' },
  },
  {
    id: 'save-shoulder',
    kind: 'save',
    badge: { ru: '-25–40%', en: '-25–40%', de: '-25–40 %', tr: '-%25–40' },
    title: {
      ru: 'Сдвигайте даты на май, начало июня или сентябрь–октябрь',
      en: 'Travel in Shoulder Season (May, Early Jun, Late Sep–Oct)',
      de: 'Nebensaison nutzen (Mai, Anf. Juni, Ende Sep–Okt)',
      tr: 'Omuz Sezonunu Seçin (Mayıs, Haz. Başı, Eylül–Ekim)',
    },
    description: {
      ru: 'Билеты, апарты и прокат авто дешевле на 25–40% относительно июля–августа, а море в сентябре–октябре всё ещё +25…+27 °C без удушающей жары.',
      en: 'Beds, flights, and cars drop 25–40% compared to July–August while sea temperatures remain +25–27 °C.',
      de: 'Unterkünfte und Mietwagen sind 25–40 % günstiger, das Meer im Frühherbst noch +25–27 °C warm.',
      tr: 'Temmuz–Ağustos zirvesine göre %25–40 tasarruf sağlar; üstelik Eylül–Ekim’de deniz hâlâ +25–27 °C’dir.',
    },
  },
  {
    id: 'save-muttas',
    kind: 'save',
    badge: { ru: 'В 6 РАЗ ДЕШЕВЛЕ', en: '6× CHEAPER', de: '6× GÜNSTIGER', tr: '6 KAT EKONOMİK' },
    title: {
      ru: 'Шаттлы MUTTAŞ / HAVAŞ из DLM и карта MuğlaKart',
      en: 'MUTTAŞ Airport Coaches + Reloadable MuğlaKart',
      de: 'MUTTAŞ Flughafenbus + MuğlaKart im Nahverkehr',
      tr: 'DLM Çıkışı MUTTAŞ & Şehir İçinde MuğlaKart',
    },
    description: {
      ru: 'Поездка от DLM до Фетхие стоит 360 ₺ против 3 000 ₺ (60 €) на такси, до Мармариса — 500 ₺ против 5 000 ₺ (100 €). С MuğlaKart поездка 50 ₺ вместо 71 ₺.',
      en: 'DLM → Fethiye coach is 360 ₺ vs 3,000 ₺ (€60) taxi; Marmaris 500 ₺ vs 5,000 ₺ (€100). MuğlaKart cuts town rides from 71 ₺ to 50 ₺.',
      de: 'Bus DLM → Fethiye 360 ₺ statt 60 € Taxi; Marmaris 500 ₺ statt 100 €. MuğlaKart senkt Bustickets auf 50 ₺.',
      tr: 'Taksi yerine MUTTAŞ (Fethiye 360 ₺, Marmaris 500 ₺) ve şehir içi 50 ₺ MuğlaKart ulaşım giderini minimuma indirir.',
    },
    linkHref: '/articles/transport',
    linkLabel: { ru: 'Гид по транспорту 2026 →', en: '2026 Transport Guide →', de: 'Transport-Guide 2026 →', tr: '2026 Ulaşım Rehberi →' },
  },
  {
    id: 'save-second-line',
    kind: 'save',
    badge: { ru: '-30% ЖИЛЬЁ', en: '-30% LODGING', de: '-30 % UNTERKUNFT', tr: 'KONAKLAMA -%30' },
    title: {
      ru: 'Ночёвка «на второй линии» (Даламан, Чалыш, Оваджик, Дальян)',
      en: 'Sleep 10 Minutes Back (Dalaman, Çalış, Ovacık, Dalyan)',
      de: 'Zweite Reihe wählen (Dalaman, Çalış, Ovacık, Dalyan)',
      tr: 'İkinci Hat Konaklama (Dalaman, Çalış, Ovacık, Dalyan)',
    },
    description: {
      ru: 'Добираться к тем же бухтам Олюдениза или Изтузу всего 10–20 минут на долмуше, а ночёвка стоит на треть дешевле первой линии.',
      en: 'Same turquoise coves within 10–20 min by dolmuş, while nightly room rates sit roughly one-third lower.',
      de: 'Identische Strände in 10–20 Min. erreichbar, Übernachtungen aber rund ein Drittel günstiger.',
      tr: 'Aynı plajlara 10–20 dakikada ulaşırken geceleme faturanızı üçte bir oranında azaltırsınız.',
    },
  },
  {
    id: 'save-museumpass',
    kind: 'save',
    badge: { ru: 'МУЗЕИ И ПЛЯЖИ', en: 'RUINS & BEACHES', de: 'RUINEN & STRÄNDE', tr: 'PLAJ & ÖREN YERİ' },
    title: {
      ru: 'Считайте сумму билетов (muze.gov.tr) и ходите на Halk Plajı',
      en: 'Compare MuseumPass (€90) vs Individual Tickets (€3–15) & Free Ruins',
      de: 'MuseumPass (90 €) vorab durchrechnen & Halk Plajı nutzen',
      tr: 'Ücretsiz Halk Plajları ve MüzeKart / Akdeniz Pass Hesabı',
    },
    description: {
      ru: 'Ксантос, Летоон, Тлос и Каунос стоят всего по 3 €, а Пинара и Кадианда бесплатны! Абонемент MuseumPass Akdeniz (90 €) окупается только если добавляете Патару (15 €), Миру (13 €), Св. Николая (17 €) и сайты Антальи (гражданам ТР хватает MüzeKart за 300 ₺).',
      en: 'Xanthos, Letoon, Tlos & Kaunos cost just €3 each while Pinara & Kadyanda are free! Only buy €90 MuseumPass Akdeniz if visiting Patara (€15), Myra (€13), St. Nicholas (€17) & Antalya sites.',
      de: 'Xanthos, Letoon, Tlos & Kaunos kosten nur je 3 €, Pinara ist gratis. Der 90-€-Pass lohnt erst mit Patara (15 €), Myra (13 €) & Antalya.',
      tr: 'T.C. vatandaşları için yıllık 300 ₺’lik MüzeKart tek bir ören yerinde bile kendini amorti eder; belediye halk plajları her yerde ücretsizdir.',
    },
    linkHref: '/ancient-cities',
    linkLabel: { ru: 'Атлас античных городов →', en: 'Ancient Cities Guide →', de: 'Antike Stätten-Atlas →', tr: 'Antik Kentler Rehberi →' },
  },
  {
    id: 'save-supermarket',
    kind: 'save',
    badge: { ru: 'ВОДА И ПРОДУКТЫ', en: 'BİM / A101 / ŞOK', de: 'DISCOUNTER-TRICK', tr: 'BİM / A101 / ŞOK' },
    title: {
      ru: '5-литровая вода, айран, йогурт и зонты — только в BİM / A101 / Şok',
      en: 'Buy 5 L Water Jugs, Yogurt & Beach Umbrellas at BİM / A101 / Şok',
      de: '5-l-Wasser, Joghurt & Sonnenschirm bei BİM / A101 / Şok',
      tr: 'Su, Yoğurt ve Plaj Şemsiyesi İçin İndirim Marketleri',
    },
    description: {
      ru: 'Бутылка 0,5 л у пляжного лежака стоит дороже, чем целая канистра 5 л (25–40 ₺) в дисконт-маркете. Летом в BİM продают и дешёвые складные пляжные зонты.',
      en: 'One beach kiosk bottle often costs more than a 5 L jug (25–40 ₺) at discounters. You can even buy a folding sun umbrella cheaper than 1 day of beach club sunbeds.',
      de: 'Am Strand kostet 0,5 l oft mehr als 5 Liter bei BİM (25–40 ₺). Auch ein eigener Sonnenschirm rechnet sich ab Tag 2.',
      tr: 'Sahil büfeleri yerine BİM, A101 ve Şok’tan alınan 5 L su ve portatif plaj şemsiyesi tatil boyu ciddi kâr sağlar.',
    },
  },
  {
    id: 'trap-dcc',
    kind: 'trap',
    badge: { ru: 'ЛОВУШКА -8–14%', en: 'TRAP: -8–14%', de: 'FALLE: -8–14 %', tr: 'DİKKAT: -%8–14' },
    title: {
      ru: 'Конвертация DCC в банкоматах (ATM) и выбор «Списание в EUR/RUB»',
      en: 'Dynamic Currency Conversion (DCC) on Foreign Cards & ATMs',
      de: 'Dynamische Währungsumrechnung (DCC) am Geldautomaten',
      tr: 'Yabancı Kartlarda ATM Dinamik Kur Tuzağı (DCC)',
    },
    description: {
      ru: 'На экране банкомата или терминала никогда не соглашайтесь на «гарантированный курс в валюте вашей карты» — теряете 8–14%. Выбирайте только «Charge in TRY / Continue without conversion» и снимайте без комиссии в госбанках (Ziraat, Halkbank, VakıfBank).',
      en: 'Never tap "Guaranteed rate in your home currency" on ATMs or POS terminals—that loses 8–14%. Always pick "Charge in TRY / Without conversion" at Ziraat/Halkbank/PTT.',
      de: 'Am Automaten niemals die Umrechnung in EUR akzeptieren (8–14 % Aufschlag), sondern immer „Ohne Umrechnung / in TRY belasten“ wählen.',
      tr: 'Yabancı banka kartı kullanırken ATM ve POS cihazında mutlaka "TRY olarak öde / kur çevrimi olmadan devam et" seçeneğini seçin.',
    },
    linkHref: '/articles/currency-exchange-and-payments',
    linkLabel: { ru: 'Гид по обмену и картам →', en: 'Currency & ATM Guide →', de: 'Währungs- & Geld-Guide →', tr: 'Döviz & ATM Rehberi →' },
  },
  {
    id: 'trap-airport-sim',
    kind: 'trap',
    badge: { ru: 'ЛОВУШКА В DLM', en: 'DLM AIRPORT TRAP', de: 'FLUGHAFEN-FALLE', tr: 'HAVALİMANI FARKI' },
    title: {
      ru: 'Покупка SIM-карты в аэропорту DLM (45–60 €) и такси без счётчика',
      en: 'Tourist SIM Packs at DLM (45–60 €) & Unmetered Street Rides',
      de: 'Touristen-SIM am Flughafen (45–60 €) & Taxis ohne Taxameter',
      tr: 'Havalimanı Turist Hattı (45–60 €) ve Taksimetresiz Pazarlık',
    },
    description: {
      ru: 'Туристическая SIM прямо в зале прилёта Даламана стоит в 2–3 раза дороже заранее скачанной eSIM (5–18 €). А в городском такси всегда просите включить счётчик UKOME («Taksimetre lütfen»), если едете не из DLM по официальному стенду.',
      en: 'Airport arrivals SIM desks charge €45–60 vs €5–18 for a pre-loaded eSIM. Inside resorts, insist on the UKOME meter rather than inflated flat street quotes.',
      de: 'SIM-Stände im Terminal kosten 45–60 € statt 5–18 € per Reise-eSIM vorab. In der Stadt immer auf dem UKOME-Taxameter bestehen.',
      tr: 'Havalimanı içindeki turist hatları yerine şehirden veya iniş öncesi eSIM almak çok daha hesaplıdır; şehir içi taksilerde mutlaka taksimetre açtırın.',
    },
    linkHref: '/articles/airport-dalaman',
    linkLabel: { ru: 'Шпаргалка аэропорта DLM →', en: 'DLM Airport Playbook →', de: 'DLM Flughafen-Guide →', tr: 'DLM Havalimanı Rehberi →' },
  },
];

export const BUDGET_FAQS: BudgetFaq[] = [
  {
    id: 'faq-market-food-cost',
    question: {
      ru: 'Сколько реально стоит питаться на рынках и в локантах в 2026 году?',
      en: 'How cheap is eating at weekly markets (Pazar) and lokantas in 2026?',
      de: 'Wie günstig ist Essen auf Wochenmärkten (Pazar) und in Lokantas 2026?',
      tr: '2026’da semt pazarlarından ve esnaf lokantalarından beslenmek ne kadar tutar?',
    },
    answer: {
      ru: 'Если комбинировать закупки на еженедельных базарах (помидоры 30–75 ₺/кг, фрукты 35–95 ₺/кг, сыр 150–350 ₺/кг), горячие лепёшки гёзлеме прямо на рынке (70–150 ₺ / ~2–4 €) и обед в локанта или пидеджи (5–9 €), суточный бюджет питания составляет 9–14 € на человека — в 3 раза дешевле ресторанов первой линии.',
      en: 'Mixing weekly farmers’ markets (tomatoes 30–75 ₺/kg, fruit 35–95 ₺/kg, village cheese 150–350 ₺/kg), freshly cooked market gözleme (70–150 ₺ / ~€1.8–3.8), and backstreet lokanta/pideci meals (€5–9) keeps food at €9–14 per person daily—under a third of marina promenade costs.',
      de: 'Wer Wochenmärkte (Gemüse 30–75 ₺/kg, Käse 150–350 ₺/kg), Markt-Gözleme (70–150 ₺ / ca. 2–4 €) und Seitenstraßen-Lokantas (5–9 €) kombiniert, isst für 9–14 € am Tag hervorragend — rund ein Drittel von Hafenpreisen.',
      tr: 'Pazardan sebze-meyve-peynir (30–95 ₺/kg), pazar gözlemesi (70–150 ₺) ve çarşı içi esnaf lokantasını (5–9 €) birleştirdiğinizde günlük yemek maliyeti kişi başı 9–14 € bandında kalır.',
    },
  },
  {
    id: 'faq-total-week',
    question: {
      ru: 'Какой общий бюджет закладывать на 7 дней в Даламане на 1 человека (без авиабилетов)?',
      en: 'How much does 7 days around Dalaman realistically cost per person (excluding flights)?',
      de: 'Wie hoch ist das realistische 7-Tage-Budget pro Person rund um Dalaman (ohne Flug)?',
      tr: 'Dalaman bölgesinde 1 haftalık tatil kişi başı gerçekçi olarak kaç Euro / TL tutar (uçak hariç)?',
    },
    answer: {
      ru: 'При двухместном размещении: эконом-формат (апарты 2-й линии + рынок/локанты + автобусы MUTTAŞ + бесплатные пляжи) укладывается в ~330–480 € за неделю. Комфортный средний отдых с кафе, Рыбным рынком и арендой авто — ~750–1 250 €. Бутик/вилла/яхтинг — от 1 900+ €.',
      en: 'Based on 2 sharing a room: Budget DIY (2nd-line apart + markets/lokantas + MUTTAŞ buses + free Halk Plajı beaches) runs ~€330–480/week. Mid-range comfort with Fish Market dinners and a split rental car totals ~€750–1,250. Villas & yachting start around €1,900+.',
      de: 'Pro Person im Doppelzimmer: Budget-Urlaub (2. Reihe + Märkte/Lokantas + Busse) liegt bei ca. 330–480 € pro Woche. Komfort inkl. Mietwagen & Restaurants ca. 750–1.250 €, Villen & Yachting ab 1.900+ €.',
      tr: '2 kişilik konaklamada kişi başı: Ekonomik tatil (apart + pazar/lokanta + toplu taşıma) haftalık ~330–480 €, orta konfor ~750–1.250 €, villa/yat tatili 1.900+ € seviyesindedir.',
    },
  },
  {
    id: 'faq-cash-vs-card',
    question: {
      ru: 'Нужны ли наличные турецкие лиры или везде принимают карты и евро?',
      en: 'Do I need Turkish Lira cash, or do cards and Euros work everywhere?',
      de: 'Braucht man Türkische Lira in bar oder reichen Karte und Euro?',
      tr: 'Nakit Türk Lirası taşımak şart mı, yoksa kart ve Euro her yerde geçiyor mu?',
    },
    answer: {
      ru: 'Обязательно держите при себе мелкие наличные лиры (купюры по 50, 100 и 200 ₺): на еженедельных базарах у фермеров, в палатках гёзлеме, части долмушей и в Каше карты часто не принимают. В супермаркетах BİM/Migros, шаттлах MUTTAŞ из DLM и ресторанах спокойно платите картой в TRY — и в евро рассчитываться невыгодно из-за уличного курса.',
      en: 'Always carry small TRY bills (50, 100, 200 ₺): weekly produce stalls, market gözleme tents, and many district dolmuş vans are cash-only in Lira. Paying in Euro cash on markets loses money on poor exchange rounding, while supermarkets and DLM shuttles happily take cards in TRY.',
      de: 'Kleine Lira-Scheine (50/100/200 ₺) sind Pflicht für Wochenmärkte, Gözleme-Stände und viele Dolmuşse. In Supermärkten, Lokantas und MUTTAŞ-Bussen zahlt man problemlos per Karte in TRY.',
      tr: 'Semt pazarları, gözleme tezgâhları ve bazı ilçe dolmuşları için yanınızda mutlaka küçük banknotlar hâlinde nakit TL bulundurun; market ve büyük mekânlarda kart sorunsuz geçer.',
    },
  },
  {
    id: 'faq-alcohol-prices',
    question: {
      ru: 'Почему алкоголь в Турции стал дорогим и когда его не продают?',
      en: 'Why are beer and wine expensive in Turkey, and what is the 22:00 store rule?',
      de: 'Warum ist Alkohol in der Türkei relativ teuer und was gilt nach 22:00 Uhr?',
      tr: 'Alkollü içecekler neden bütçeyi zorluyor ve saat 22:00 yasağı nedir?',
    },
    answer: {
      ru: 'В Турции действуют высокие акцизы на алкоголь (ÖTV), поэтому даже в обычном магазине пиво стоит ~1,8–2,5 €, а в баре/ресторане у моря — 4,5–7 €. По закону № 4250 розничная продажа алкоголя в супермаркетах и алкомаркетах (Tekel) строго запрещена с 22:00 до 06:00 — бары и рестораны продолжают подачу внутри заведения.',
      en: 'Steep Turkish excise taxes (ÖTV) put supermarket beer around €1.8–2.5 and harbor bar pints at €4.5–7. Also note Law No. 4250 bans off-license alcohol sales in all shops/Tekel stores between 22:00 and 06:00 (bars and restaurants may still serve seated guests).',
      de: 'Hohe Verbrauchssteuern (ÖTV) treiben Laden- und Barpreise (4,5–7 € pro Bier). Zudem ist der Alkoholverkauf in Supermärkten/Tekel-Shops zwischen 22:00 und 06:00 Uhr gesetzlich verboten.',
      tr: 'Yüksek ÖTV nedeniyle restoranlarda bira ve rakı/şarap toplam hesabı hızla yükseltir. Ayrıca 4250 sayılı kanun gereği market ve tekellerde 22:00–06:00 arası perakende alkol satışı yasaktır.',
    },
  },
  {
    id: 'faq-museumpass-worth',
    question: {
      ru: 'Стоит ли покупать абонемент MuseumPass Akdeniz за 90 €?',
      en: 'Is the €90 MuseumPass Akdeniz actually worth buying around Dalaman?',
      de: 'Lohnt sich der 90 € MuseumPass Akdeniz in der Region Dalaman?',
      tr: 'Bölge gezilerinde MüzeKart (300 ₺) veya MuseumPass Akdeniz (90 €) mantıklı mı?',
    },
    answer: {
      ru: 'Зависит от маршрута! Большинство ликийских руин в районе Фетхие–Даламан стоят всего 3 € (Ксантос, Летоон, Тлос, Каунос) либо 0 € (Пинара, Кадианда). MuseumPass Akdeniz (90 € на 7 дней) выгоден только если вы едете дальше на восток через Патару (15 €), Миру (13 €), Св. Николая (17 €) в сторону Антальи/Аспендоса. Для граждан и обладателей ВНЖ Турции годовая карта MüzeKart стоит всего 300 ₺.',
      en: 'Do the math first: Xantos, Letoon, Tlos, and Kaunos cost just €3 each while Pinara & Kadyanda are free! MuseumPass Akdeniz (€90/7 days) only pays off if you continue east to Patara (€15), Myra (€13), St. Nicholas (€17), and Antalya museums. Turkish citizens & residents pay just 300 ₺/year for MüzeKart.',
      de: 'Erst rechnen: Xanthos, Letoon, Tlos und Kaunos kosten nur je 3 €, Pinara ist gratis. Der 90-€-Pass lohnt sich erst, wenn Sie bis Patara (15 €), Myra (13 €), Demre (17 €) und Antalya fahren.',
      tr: 'T.C. vatandaşları için yıllık 300 ₺ olan MüzeKart tek bir ören yerinde bile kendini kurtarır; yabancı misafirler içinse yalnızca Patara, Myra ve Antalya tarafına da geçilecekse 90 €’luk Akdeniz Pass kârlıdır.',
    },
  },
  {
    id: 'faq-water-safety',
    question: {
      ru: 'Можно ли сэкономить, покупая продукты в BİM, A101 и Şok, и безопасно ли на рынках?',
      en: 'Are BİM/A101/Şok discounters and local market food stalls safe and clean?',
      de: 'Sind Discounter wie BİM/A101/Şok und Markt-Gözleme hygienisch und sicher?',
      tr: 'BİM/A101/Şok ürünleri ve pazar yerlerindeki yiyecekler güvenli ve hijyenik mi?',
    },
    answer: {
      ru: 'Да. Сети BİM, A101 и Şok — это турецкие аналоги Aldi и Lidl с огромным оборотом, свежей молочкой и строгими датами годности. На еженедельных рынках гёзлеме готовят на раскалённом диске садж прямо при вас за 4 минуты, а высокая проходимость гарантирует свежайшее тесто и зелень без залежалых полуфабрикатов.',
      en: 'Yes. BİM, A101, and Şok operate like Aldi/Lidl across Turkey with high turnover and fresh daily dairy. At weekly Pazars, gözleme is rolled and griddled sizzling hot to order on convex iron domes right in front of you.',
      de: 'Ja! BİM, A101 und Şok entsprechen deutschen Discountern wie Aldi/Lidl mit schneller Frische-Rotation. Markt-Gözleme wird direkt vor Ihren Augen heiß durchgebacken.',
      tr: 'Evet; BİM, A101 ve Şok yüksek ürün devir hızıyla taze süt ürünleri ve uygun fiyat sunar. Pazarlardaki gözlemeler ise kızgın sac üzerinde gözünüzün önünde taze pişirilir.',
    },
  },
];

export function resolveBudgetLocale(raw?: string): LocaleCode {
  return ['ru', 'en', 'de', 'tr'].includes(raw || '') ? (raw as LocaleCode) : 'en';
}
