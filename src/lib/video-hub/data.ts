import type { CuratedVideo, LocaleCode } from './types';

export const CURATED_VIDEOS: CuratedVideo[] = [
  // ==========================================
  // RUSSIAN (All 8 Main Coastal Menu Cities)
  // ==========================================
  {
    id: 'ru-pink-alsu-dalaman',
    youtubeId: 'ZGb1zH_gaKk',
    locale: 'ru',
    featured: true,
    cityId: 'dalaman',
    cityLabel: 'Даламан',
    title: 'Даламан! Секретный курорт Турции',
    channelName: 'Pink Alsu',
    channelUrl: 'https://www.youtube.com/@PinkAlsu',
    durationLabel: '1:04:26',
    languageBadge: 'Русский',
    uploadYear: '2025',
    thumbnailQuality: 'hqdefault',
    summary:
      'Развёрнутый часовой фильм-путеводитель по региону Даламан без прикрас: скрытые бухты и пляжи, дикие и оборудованные термальные источники, Дальян, яхтенный Гёджек и проверенные места, где вкусно поесть и выпить кофе.',
    highlights: [
      '12 реальных локаций с точными точками на Google Картах',
      'Честный разбор пляжей: Каяджик, Саригерме, Сарсала, Аши (Aşı Koyu) и Изтузу',
      'Сравнение оборудованных и диких термальных источников у Даламана',
      'Живая прогулка по Дальяну и набережной яхтенного Гёджека',
      'Личные рекомендации кафе, локального ресторана и кофе с мороженым',
    ],
    spots: [
      {
        name: 'Каяджик (Kayacık)',
        mapsUrl: 'https://maps.app.goo.gl/QKQK6bdGtv75fX7i6?g_st=ipc',
      },
      {
        name: 'Пляж Саригерме',
        mapsUrl: 'https://maps.app.goo.gl/5GETTrMWgSUMHwtRA?g_st=ipc',
        internalHref: '/beaches',
      },
      {
        name: 'Бухта Сарсала',
        mapsUrl: 'https://maps.app.goo.gl/BsF6HTfXCro8n6Tm7?g_st=ipc',
        internalHref: '/islands-bays',
      },
      {
        name: 'Пляж Аши (Aşı Koyu)',
        mapsUrl: 'https://maps.app.goo.gl/4TeZpGv9uwAc9PbH7?g_st=ipc',
      },
      {
        name: 'Пляж Изтузу',
        mapsUrl: 'https://maps.app.goo.gl/JTCPKo4777ejnteu7?g_st=ipc',
        internalHref: '/beaches',
      },
      {
        name: 'Термальные источники Даламан',
        mapsUrl: 'https://maps.app.goo.gl/eVF5pUNDXpghxj4D8?g_st=ipc',
        internalHref: '/thermal-spa',
      },
      {
        name: 'Дикие термальные источники',
        mapsUrl: 'https://maps.app.goo.gl/NvxUudd6ZkYaHV489?g_st=ipc',
        internalHref: '/thermal-spa',
      },
      {
        name: 'Дальян',
        mapsUrl: 'https://maps.app.goo.gl/DY81xnbcCXkHFHzu6?g_st=ipc',
        internalHref: '/dalyan',
      },
      {
        name: 'Гёджек',
        mapsUrl: 'https://maps.app.goo.gl/ixhX2FrPSSPrCMN4A?g_st=ipc',
        internalHref: '/gocek',
      },
      {
        name: 'Кафе в Гёджеке',
        mapsUrl: 'https://maps.app.goo.gl/AbXwZYpWoRKo13WS6?g_st=ipc',
      },
      {
        name: 'Ресторан в Даламане',
        mapsUrl: 'https://maps.app.goo.gl/EbHjQdoy6Ag1X6te7?g_st=ipc',
      },
      {
        name: 'Кофе и мороженое в Гёджеке',
        mapsUrl: 'https://maps.app.goo.gl/XCWY74G4Ae5GVnis5?g_st=ipc',
      },
    ],
  },
  {
    id: 'ru-nezhny-datca',
    youtubeId: 'HaUJU854POM',
    locale: 'ru',
    featured: false,
    cityId: 'dacha',
    cityLabel: 'Датча',
    title: 'Датча и античный Книдос: бухты без толп и пляжи как на Мальдивах',
    channelName: 'Нежный Travel',
    channelUrl: 'https://www.youtube.com/watch?v=HaUJU854POM',
    durationLabel: '1:03:51',
    languageBadge: 'Русский',
    uploadYear: '2026',
    summary:
      'Большой самостоятельный выпуск по полуострову Датча: бирюзовые бухты без массового туризма, руины античного Книдоса на стыке двух морей и атмосфера спокойной Эгейской Турции.',
    highlights: [
      'Скрытые бирюзовые пляжи полуострова Датча вдали от пакетных отелей',
      'Античный порт Книдос на самом краю мыса',
      'Реальные впечатления от дороги, цен и ритма жизни на полуострове',
    ],
    spots: [
      { name: 'Гид по Датче', internalHref: '/dacha' },
      { name: 'Лучшие пляжи', internalHref: '/beaches' },
      { name: 'Античный Книдос', internalHref: '/ancient-cities' },
    ],
  },
  {
    id: 'ru-mira-marmaris',
    youtubeId: 'XGEzQKrwM24',
    locale: 'ru',
    featured: false,
    cityId: 'marmaris',
    cityLabel: 'Мармарис',
    title: 'Мармарис 2026: пляжи, цены, прогулки и достопримечательности',
    channelName: 'Мира Мало',
    channelUrl: 'https://www.youtube.com/watch?v=XGEzQKrwM24',
    durationLabel: '43:38',
    languageBadge: 'Русский',
    uploadYear: '2026',
    summary:
      'Актуальный путеводитель по Мармарису и окрестностям: набережная, старый город и крепость, городские и загородные пляжи, цены сезона и лучшие прогулочные маршруты.',
    highlights: [
      'Актуальная обстановка и цены в Мармарисе',
      'Прогулка по марине, крепости и пляжной полосе в сторону Ичмелера',
      'Советы, какие районы и пляжи выбрать для отдыха',
    ],
    spots: [
      { name: 'Гид по Мармарису', internalHref: '/marmaris' },
      { name: 'Пляжи региона', internalHref: '/beaches' },
      { name: 'Кайт и Акьяка рядом', internalHref: '/kitesurfing' },
    ],
  },
  {
    id: 'ru-instruktsiya-koycegiz',
    youtubeId: 'BlxkFIMVemg',
    locale: 'ru',
    featured: false,
    cityId: 'koycegiz',
    cityLabel: 'Кёйджегиз',
    title: 'Экзотический Кёйджегиз — тихий озерный курорт Турции (4K)',
    channelName: 'Инструкция, которой не хватало!',
    channelUrl: 'https://www.youtube.com/watch?v=BlxkFIMVemg',
    durationLabel: '26:39',
    languageBadge: 'Русский',
    uploadYear: '2024',
    summary:
      'Спокойный 4K-обзор озерного города Кёйджегиз (статус Cittaslow): променад у пресноводного озера, реликтовые леса амбрового дерева, прогулочные катера и локальный колорит без толп.',
    highlights: [
      'Пресноводное озеро Кёйджегиз и набережная без туристической суеты',
      'Выходы к термальным источникам Султание на лодке',
      'Атмосферная 4K-съёмка улиц, кафе и природных зон вокруг города',
    ],
    spots: [
      { name: 'Гид по Кёйджегизу', internalHref: '/koycegiz' },
      { name: 'Термы Султание', internalHref: '/thermal-spa' },
      { name: 'Природные парки', internalHref: '/nature-parks' },
    ],
  },
  {
    id: 'ru-vorona-dalyan',
    youtubeId: 'QZjyjJkFDdY',
    locale: 'ru',
    featured: false,
    cityId: 'dalyan',
    cityLabel: 'Дальян',
    title: 'Дальян: лодка по реке, ликийские гробницы, черепахи и голубые крабы',
    channelName: 'Elena Vorona',
    channelUrl: 'https://www.youtube.com/watch?v=QZjyjJkFDdY',
    durationLabel: '41:06',
    languageBadge: 'Русский',
    uploadYear: '2026',
    summary:
      'Свежий подробный маршрут по Дальяну с таймкодами: прогулка на лодке через тростниковую дельту мимо скальных гробниц Кауноса, наблюдение за черепахами Caretta и выход на косу Изтузу.',
    highlights: [
      'Речной маршрут по дельте мимо ликийских гробниц в скалах',
      'Черепахи Caretta-Caretta и песчаная коса Изтузу',
      'Удобная разбивка с таймкодами по всем этапам поездки',
    ],
    spots: [
      { name: 'Гид по Дальяну', internalHref: '/dalyan' },
      { name: 'Пляж Изтузу', internalHref: '/beaches' },
      { name: 'Грязевые ванны', internalHref: '/thermal-spa' },
    ],
  },
  {
    id: 'ru-sashalevi-gocek',
    youtubeId: '2OQHKjd3828',
    locale: 'ru',
    featured: false,
    cityId: 'gocek',
    cityLabel: 'Гёджек',
    title: 'Гёджек — яхтенный центр побережья: набережная, марины и цены',
    channelName: 'sashalevi_live',
    channelUrl: 'https://www.youtube.com/watch?v=2OQHKjd3828',
    durationLabel: '18:50',
    languageBadge: 'Русский',
    uploadYear: '2025',
    summary:
      'Прогулка по самому камерному и респектабельному курорту залива Фетхие — Гёджеку: яхтенные марины, бульвар с ресторанами, пляжные выезды в окрестные бухты и актуальные цены.',
    highlights: [
      'Атмосфера набережной, марин и улочек Гёджека без высотных отелей',
      'Обзор цен в кафе, на яхтенные прогулки и отдых в бухтах',
      'Компактный 19-минутный формат для быстрого знакомства с курортом',
    ],
    spots: [
      { name: 'Гид по Гёджеку', internalHref: '/gocek' },
      { name: 'Яхтинг и марины', internalHref: '/yachting' },
      { name: '12 островов Гёджека', internalHref: '/islands-bays' },
    ],
  },
  {
    id: 'ru-nezhny-fethiye',
    youtubeId: 'Rx81USkwVyU',
    locale: 'ru',
    featured: false,
    cityId: 'fethiye',
    cityLabel: 'Фетхие',
    title: 'Фетхие, Олюдениз и Ликийская тропа: большой самостоятельный обзор',
    channelName: 'Нежный Travel',
    channelUrl: 'https://www.youtube.com/watch?v=Rx81USkwVyU',
    durationLabel: '1:03:46',
    languageBadge: 'Русский',
    uploadYear: '2025',
    summary:
      'Масштабный часовой путеводитель по агломерации Фетхие — Олюдениз: жильё и цены, прогулки по началу Ликийской тропы, Голубая лагуна, бухты и жизнь города без «всё включено».',
    highlights: [
      'Детальный разбор Олюдениза, Фетхие, жилья и реального бюджета',
      'Видовые участки Ликийской тропы и дикие бухты',
      'Практические ориентиры для самостоятельного путешествия',
    ],
    spots: [
      { name: 'Гид по Фетхие', internalHref: '/fethiye' },
      { name: 'Параглайдинг Бабадаг', internalHref: '/paragliding' },
      { name: 'Атлас Ликийской тропы', internalHref: '/routes/trekking' },
    ],
  },
  {
    id: 'ru-nezhny-kas',
    youtubeId: 'n54JQLz8Pmk',
    locale: 'ru',
    featured: false,
    cityId: 'kas',
    cityLabel: 'Каш',
    title: 'Каш — секретный рай побережья: лучшие пляжи, яхты, дайвинг и Мейс',
    channelName: 'Нежный Travel',
    channelUrl: 'https://www.youtube.com/watch?v=n54JQLz8Pmk',
    durationLabel: '1:02:07',
    languageBadge: 'Русский',
    uploadYear: '2025',
    summary:
      'Часовой фильм о самом богемном городке Ликийского побережья — Каше: бухты полуострова Чукурбаг, пляжи-платформы, дайвинг и яхты к Кекова, цены в ресторанах и паром на греческий Мейс.',
    highlights: [
      'Почему Каш больше похож на уютную Грецию, чем на типовые курорты',
      'Обзор пляжей Каша, Капуташа, дайвинга и морских прогулок',
      'Реальный бюджет на жильё, еду в кафе и активности на воде',
    ],
    spots: [
      { name: 'Гид по Кашу', internalHref: '/kas' },
      { name: 'Дайвинг и рыбалка', internalHref: '/diving-fishing' },
      { name: 'Пляж Капуташ и бухты', internalHref: '/beaches' },
    ],
  },

  // ==========================================
  // ENGLISH (Verified Embeddable Travel Guides)
  // ==========================================
  {
    id: 'en-patrik-dalaman',
    youtubeId: 'XANTIaZp_aA',
    locale: 'en',
    featured: true,
    cityId: 'dalaman',
    cityLabel: 'Dalaman',
    title: 'DALAMAN, TURKEY (2026) | Best Things To Do In & Around Dalaman',
    channelName: 'Patrik Travel',
    channelUrl: 'https://www.youtube.com/watch?v=XANTIaZp_aA',
    durationLabel: '10:26',
    languageBadge: 'English',
    uploadYear: '2024',
    summary:
      'Concise English-language overview of Dalaman and its immediate coast: beaches near DLM Airport, local bays, thermal waters, and practical highlights for independent travelers.',
    highlights: [
      'Practical orientation around Dalaman & nearby coastline',
      'Beaches, natural coves, and day-trip options from DLM',
      'Clear 10-minute guide before picking up a rental car',
    ],
    spots: [
      { name: 'Dalaman Hub Guide', internalHref: '/dalaman' },
      { name: 'Best Beaches Nearby', internalHref: '/beaches' },
      { name: 'Thermal & Mud Baths', internalHref: '/thermal-spa' },
    ],
  },
  {
    id: 'en-holidaygo-dalyan',
    youtubeId: 'nhpzK3ujsto',
    locale: 'en',
    featured: false,
    cityId: 'dalyan',
    cityLabel: 'Dalyan',
    title: 'DALYAN TURKEY TRAVEL GUIDE (İztuzu Beach, Mud Baths, Kaunos) 4K',
    channelName: 'HolidayGoTV',
    channelUrl: 'https://www.youtube.com/watch?v=nhpzK3ujsto',
    durationLabel: '18:22',
    languageBadge: 'English',
    uploadYear: '2021',
    summary:
      '4K visual walkthrough of Dalyan: river boat cruise past the Kaunos cliff tombs, Köyceğiz sulfur mud baths, and protected Caretta-Caretta nesting sands at İztuzu Beach.',
    highlights: [
      'Dalyan river delta boat route and Kaunos Lycian tombs',
      'Lake Köyceğiz mud baths & thermal pools',
      'İztuzu Turtle Beach conservation overview',
    ],
    spots: [
      { name: 'Dalyan City Guide', internalHref: '/dalyan' },
      { name: 'Thermal & Spa Guide', internalHref: '/thermal-spa' },
    ],
  },
  {
    id: 'en-reigne-kas-oludeniz',
    youtubeId: 'HdxrwA4KkB8',
    locale: 'en',
    featured: false,
    cityId: 'kas',
    cityLabel: 'Kaş & Ölüdeniz',
    title: 'KAŞ & ÖLÜDENİZ | Turkish Riviera — Turquoise Coast Guide',
    channelName: 'Reigne Or Shine',
    channelUrl: 'https://www.youtube.com/watch?v=HdxrwA4KkB8',
    durationLabel: '32:43',
    languageBadge: 'English',
    uploadYear: '2024',
    summary:
      'Full coastal road-trip vlog connecting Ölüdeniz, Fethiye, and bohemian Kaş along the D400 highway — lagoons, cliffside views, and old-town harbors.',
    highlights: [
      'Scenic D400 drive between Fethiye/Ölüdeniz and Kaş',
      'Blue Lagoon, Kaputaş canyon cove, and Kaş evenings',
      'Real atmosphere and timing tips on the road',
    ],
    spots: [
      { name: 'Kaş City Guide', internalHref: '/kas' },
      { name: 'Fethiye & Ölüdeniz', internalHref: '/fethiye' },
    ],
  },

  // ==========================================
  // GERMAN (Verified Embeddable Vlogs)
  // ==========================================
  {
    id: 'de-mentventure-dalyan-gocek',
    youtubeId: 'ceADjJ6hX7o',
    locale: 'de',
    featured: true,
    cityId: 'dalyan',
    cityLabel: 'Dalyan & Göcek',
    title: 'Türkei Urlaub: Dalyan, Göcek, Marmaris, Akyaka, İztuzu & Basar',
    channelName: 'Mentventure',
    channelUrl: 'https://www.youtube.com/watch?v=ceADjJ6hX7o',
    durationLabel: '46:46',
    languageBadge: 'Deutsch',
    uploadYear: '2025',
    thumbnailQuality: 'hqdefault',
    summary:
      'Ausführlicher deutschsprachiger Küsten-Vlog durch die gesamte Region rund um Dalaman: Flussfahrt in Dalyan bis zum İztuzu-Strand, Yachthafen Göcek, Akyaka und lokale Wochenmärkte.',
    highlights: [
      'Detaillierte Route: Dalyan, İztuzu, Göcek, Marmaris & Akyaka',
      'Authentische Eindrücke vom türkischen Basar und den Flusskanälen',
      'Ideal zur Planung individueller Tagesausflüge ab Dalaman',
    ],
    spots: [
      { name: 'Dalyan Reiseführer', internalHref: '/dalyan' },
      { name: 'Göcek & Marinas', internalHref: '/gocek' },
      { name: 'Basare & Märkte', internalHref: '/markets-crafts' },
    ],
  },
  {
    id: 'de-imsem-fethiye-vlog',
    youtubeId: '9UAix8szUik',
    locale: 'de',
    featured: false,
    cityId: 'fethiye',
    cityLabel: 'Fethiye',
    title: 'Fethiye Vlog: Die schönsten Buchten & Eindrücke an der Lykischen Küste',
    channelName: 'Imsem Diary',
    channelUrl: 'https://www.youtube.com/watch?v=9UAix8szUik',
    durationLabel: '18:11',
    languageBadge: 'Deutsch',
    uploadYear: '2024',
    summary:
      'Lebendiger Reise-Vlog aus Fethiye und Umgebung: türkisblaue Buchten, Strände rund um Ölüdeniz, Alltag vor Ort und kulinarische Stopps an der Küste.',
    highlights: [
      'Echte Eindrücke von Fethiye, Stränden und Ausflugszielen',
      'Atmosphäre vor Ort abseits reiner Hotelanlagen',
      'Kompakter Überblick in 18 Minuten auf Deutsch',
    ],
    spots: [
      { name: 'Fethiye Stadtguide', internalHref: '/fethiye' },
      { name: 'Strände der Region', internalHref: '/beaches' },
    ],
  },

  // ==========================================
  // TURKISH (Verified Embeddable Local Guides)
  // ==========================================
  {
    id: 'tr-gezginle-dalaman',
    youtubeId: 'khd3pKii_Zk',
    locale: 'tr',
    featured: true,
    cityId: 'dalaman',
    cityLabel: 'Dalaman',
    title: 'Dalaman Hakkında Tüm Bilgiler: Yaşam ve Gezi Rehberi',
    channelName: 'Gezginle Keşfet',
    channelUrl: 'https://www.youtube.com/watch?v=khd3pKii_Zk',
    durationLabel: '31:09',
    languageBadge: 'Türkçe',
    uploadYear: '2025',
    thumbnailQuality: 'hqdefault',
    summary:
      'Dalaman’da yaşam, ulaşım, yerel koylar ve gezi rotalarını kapsayan kapsamlı Türkçe rehber: şehir merkezi, sahil şeridi ve konaklama dinamikleri tek videoda.',
    highlights: [
      'Dalaman ilçe merkezi, sahil ulaşımı ve günlük yaşam',
      'Çevre koylar, plaj seçenekleri ve bütçe gözlemleri',
      'Bölgeye ilk kez gelecekler için 31 dakikalık detaylı keşif',
    ],
    spots: [
      { name: 'Dalaman Şehir Rehberi', internalHref: '/dalaman' },
      { name: 'Bölge Plajları', internalHref: '/beaches' },
    ],
  },
  {
    id: 'tr-kendinebiryolcu-gocek-dalyan',
    youtubeId: 'D2uELFthD5Q',
    locale: 'tr',
    featured: false,
    cityId: 'gocek',
    cityLabel: 'Göcek & Dalyan',
    title: 'Göcek, İnlice, Dalyan, Köyceğiz Gezi Rehberi (Vlog)',
    channelName: 'Kendine Bir Yolcu ®',
    channelUrl: 'https://www.youtube.com/watch?v=D2uELFthD5Q',
    durationLabel: '32:52',
    languageBadge: 'Türkçe',
    uploadYear: '2025',
    summary:
      'Göcek marinası, İnlice Plajı, Dalyan kanalı ve Köyceğiz Gölü hattını birleştiren doğa ve koy odaklı Türkçe rota videosu.',
    highlights: [
      'Göcek – İnlice – Dalyan – Köyceğiz kıyı hattı',
      'Sakin plaj önerileri ve doğa durakları',
      'Araba ile günübirlik kıyı turu ilhamı',
    ],
    spots: [
      { name: 'Göcek Rehberi', internalHref: '/gocek' },
      { name: 'Dalyan Rehberi', internalHref: '/dalyan' },
      { name: 'Doğa ve Milli Parklar', internalHref: '/nature-parks' },
    ],
  },
];

export function getVideosForLocale(locale: string): CuratedVideo[] {
  const activeLocale: LocaleCode =
    locale === 'ru' || locale === 'en' || locale === 'de' || locale === 'tr' ? locale : 'en';
  const matches = CURATED_VIDEOS.filter((v) => v.locale === activeLocale);
  return matches.length > 0 ? matches : CURATED_VIDEOS.filter((v) => v.locale === 'en');
}

export function getVideoForCity(locale: string, cityId: string): CuratedVideo | undefined {
  const activeLocale: LocaleCode =
    locale === 'ru' || locale === 'en' || locale === 'de' || locale === 'tr' ? locale : 'en';
  const slug = cityId.toLowerCase();
  return CURATED_VIDEOS.find((v) => v.locale === activeLocale && v.cityId === slug);
}
