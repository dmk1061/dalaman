import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { LEGACY_ARTICLE_REDIRECTS, SUPPORTED_LOCALES_LIST } from '@/lib/legacy-redirects';
import type { SearchCategory, SearchItem } from '@/lib/search-utils';

type LocaleKey = (typeof SUPPORTED_LOCALES_LIST)[number];

const indexCache = new Map<string, SearchItem[]>();

const REGION_NAMES: Record<LocaleKey, Record<string, string>> = {
  ru: {
    dalaman: 'Даламан',
    fethiye: 'Фетхие',
    marmaris: 'Мармарис',
    kas: 'Каш',
    dalyan: 'Дальян',
    gocek: 'Гёджек',
    dacha: 'Датча',
    koycegiz: 'Кёйджегиз',
  },
  en: {
    dalaman: 'Dalaman',
    fethiye: 'Fethiye',
    marmaris: 'Marmaris',
    kas: 'Kaş',
    dalyan: 'Dalyan',
    gocek: 'Göcek',
    dacha: 'Datça',
    koycegiz: 'Köyceğiz',
  },
  de: {
    dalaman: 'Dalaman',
    fethiye: 'Fethiye',
    marmaris: 'Marmaris',
    kas: 'Kaş',
    dalyan: 'Dalyan',
    gocek: 'Göcek',
    dacha: 'Datça',
    koycegiz: 'Köyceğiz',
  },
  tr: {
    dalaman: 'Dalaman',
    fethiye: 'Fethiye',
    marmaris: 'Marmaris',
    kas: 'Kaş',
    dalyan: 'Dalyan',
    gocek: 'Göcek',
    dacha: 'Datça',
    koycegiz: 'Köyceğiz',
  },
};

const TOPONYM_SYNONYMS: Record<string, string> = {
  sarigerme: 'сарыгерме саригерме sarigerme',
  sarsala: 'сарсала sarsala бухта',
  kayacik: 'каяджик каячик kayacik',
  kukurt: 'кюкюрт кукурт серные источники термы kukurt',
  kalynda: 'калинда калында kalynda руины',
  istuzu: 'изтузу истузу черепаший пляж caretta iztuzu',
  asikoyu: 'аши кою аси кою ашикую asikoyu бухта',
  lyciantombs: 'ликийские гробницы каунос дальян скальные гробницы',
  bluelagoon: 'олюдениз олудениз голубая лагуна oludeniz blue lagoon',
  belcekiz: 'бельджекиз бельчекиз олюдениз belcekiz',
  kelebekler: 'долина бабочек келебеклер kelebekler butterfly valley',
  kabakkoyu: 'кабак кабак кою kabak valley фаралья',
  kidrak: 'кыдрак кидрак kidrak',
  kayakoy: 'каякёй каякей город призрак kayakoy',
  saklikent: 'саклыкент сакликент каньон ущелье saklikent',
  babadag: 'бабадаг параглайдинг параплан babadag',
  tlos: 'тлос античный город tlos',
  kaputas: 'капуташ каш калкан kaputas',
  patara: 'патара дюны пляж античный город patara',
  kekova: 'кекова затонувший город симена калекёй калекей kekova simena',
  xanthos: 'ксантос ксанф античный город xanthos',
  letoon: 'летоон летун античный город letoon',
  akchagerme: 'акчагерме акчагирме akcagerme',
  limangzi: 'лиманагзы лиманазы limanagzi',
  incebogaz: 'инджебогаз инджебоаз incebogaz',
  buyuk: 'бююк чакыл бьюкчакыл buyuk cakil',
  kucuk: 'кючюк чакыл кучукчакыл kucuk cakil',
  knidos: 'книдос датча руины маяк knidos',
  eskidacha: 'старая датча эски датча дача eski datca',
  palamutbuku: 'паламутбюкю палламутбюкю паламутбуку palamutbuku',
  ovobuku: 'овабюкю овобюкю ovabuku',
  domuzbuku: 'домузбюкю домузбуку domuzbuku',
  kargi: 'каргы карги kargi',
  sultanye: 'султание термальные источники грязи султанийе sultaniye',
  youvarlakcay: 'юварлакчай юварлак чай качели форель yuvarlakcay',
  ekincik: 'экинджик экинчик ekincik',
  kaunos: 'каунос кавн руины kaunos',
  akyaka: 'акьяка акяка азмак кайт akyaka',
  icmeler: 'ичмелер мармарис icmeler',
  turunc: 'турунч мармарис turunc',
  ciftlik: 'чифтлик бухта ciftlik',
  amosbay: 'амос бухта руины amos',
  cleopatrasedir: 'остров клеопатры седир песок sedir cleopatra',
  bedri: 'бедри рахми ташъяка bedri rahmi',
  hamam: 'бухта хамам ванны клеопатры клеопатра hamam',
  tersane: 'остров терсане верфь tersane',
  yassica: 'острова яссыджа яссиджа yassica',
  dresort: 'д ресорт гечек d resort gocek',
  inlice: 'инлидже инлице гечек гёджек inlice',
};

function resolveLocale(locale: string): LocaleKey {
  return (SUPPORTED_LOCALES_LIST as readonly string[]).includes(locale)
    ? (locale as LocaleKey)
    : 'ru';
}

function truncateText(text: string, maxLen = 110): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1).trimEnd()}…`;
}

function cleanLocationHeading(rawLine: string, fallback: string, locale: LocaleKey): { title: string; subtitle: string } {
  const withoutHash = rawLine.replace(/^#+\s*/, '').trim();
  if (!withoutHash) {
    return { title: fallback, subtitle: '' };
  }

  const dashParts = withoutHash.split(/\s+[—–]\s+/);
  let mainTitle = dashParts[0].trim();
  const subtitle = dashParts.length > 1 ? dashParts.slice(1).join(' — ').trim() : '';

  if (locale === 'ru') {
    mainTitle = mainTitle.replace(/\s*\([^)]+\)\s*$/, '').trim();
  }

  return {
    title: mainTitle || fallback,
    subtitle,
  };
}

function buildResortsItems(locale: LocaleKey): SearchItem[] {
  const cities: Record<LocaleKey, Record<string, { title: string; subtitle: string; keywords: string }>> = {
    ru: {
      dalaman: {
        title: 'Даламан (Dalaman)',
        subtitle: 'Ворота региона (DLM), пляж Сарыгерме, бухта Сарсала',
        keywords: 'даламан dalaman dlm аэропорт река термы сарыгерме саригерме сарсала',
      },
      fethiye: {
        title: 'Фетхие (Fethiye)',
        subtitle: 'Голубая лагуна Олюдениз, Бабадаг, Каякёй, Саклыкент',
        keywords: 'фетхие фетие fethiye олюдениз олудениз oludeniz чалыш каякёй бабадаг саклыкент сакликент',
      },
      marmaris: {
        title: 'Мармарис (Marmaris)',
        subtitle: 'Ичмелер, Турунч, бухта Амос, Акьяка, Бозбурун',
        keywords: 'мармарис marmaris ичмелер турунч замок марина акьяка селимие бозбурун',
      },
      kas: {
        title: 'Каш (Kaş)',
        subtitle: 'Калкан, пляж Капуташ, Патара, затонувший город Кекова',
        keywords: 'каш kas капуташ кекова дайвинг патара калкан симена',
      },
      gocek: {
        title: 'Гёджек (Göcek)',
        subtitle: 'Яхтенные марины, 12 островов, бухта Бедри Рахми',
        keywords: 'гёджек гечек геджек gocek яхты 12 островов марины инлидже',
      },
      dalyan: {
        title: 'Дальян (Dalyan)',
        subtitle: 'Черепаший пляж Изтузу, Каунос, ликийские гробницы',
        keywords: 'дальян dalyan изтузу истузу черепахи гробницы каунос кавн грязи',
      },
      dacha: {
        title: 'Датча (Datça)',
        subtitle: 'Античный Книдос, Паламутбюкю, Старая Датча',
        keywords: 'датча дача datca книдос паламутбюкю палламутбюкю миндаль старая датча',
      },
      koycegiz: {
        title: 'Кёйджегиз (Köyceğiz)',
        subtitle: 'Озеро, термы Султание, река Юварлакчай, бухта Экинджик',
        keywords: 'кёйджегиз кейджегиз koycegiz озеро султание экинджик юварлакчай',
      },
    },
    en: {
      dalaman: {
        title: 'Dalaman',
        subtitle: 'Main Gateway (DLM), Sarıgerme Beach, Sarsala Bay',
        keywords: 'dalaman dlm airport sarigerme sarsala river hot springs',
      },
      fethiye: {
        title: 'Fethiye',
        subtitle: 'Ölüdeniz Blue Lagoon, Babadağ, Butterfly Valley, Kayaköy',
        keywords: 'fethiye oludeniz calis kayakoy babadag saklikent butterfly valley',
      },
      marmaris: {
        title: 'Marmaris',
        subtitle: 'İçmeler, Turunç, Amos Bay, Akyaka, Bozburun',
        keywords: 'marmaris icmeler turunc marina castle akyaka bozburun selimiye',
      },
      kas: {
        title: 'Kaş',
        subtitle: 'Kalkan, Kaputaş Beach, Patara, Kekova Sunken City',
        keywords: 'kas kaputas kekova diving patara kalkan simena',
      },
      gocek: {
        title: 'Göcek',
        subtitle: '6 Yacht Marinas, 12 Islands, Bedri Rahmi Bay',
        keywords: 'gocek yacht marinas 12 islands bedri rahmi inlice',
      },
      dalyan: {
        title: 'Dalyan',
        subtitle: 'İztuzu Turtle Beach, Kaunos, Lycian Rock Tombs',
        keywords: 'dalyan iztuzu turtle beach kaunos rock tombs mud baths',
      },
      dacha: {
        title: 'Datça',
        subtitle: 'Ancient Knidos, Palamutbükü, Old Datça',
        keywords: 'datca dacha knidos palamutbuku old datca almond',
      },
      koycegiz: {
        title: 'Köyceğiz',
        subtitle: 'Lake Köyceğiz, Sultaniye Hot Springs, Ekincik',
        keywords: 'koycegiz lake sultaniye ekincik yuvarlakcay',
      },
    },
    de: {
      dalaman: {
        title: 'Dalaman',
        subtitle: 'Haupttor (DLM), Sarıgerme-Strand, Sarsala-Bucht',
        keywords: 'dalaman dlm flughafen sarigerme sarsala',
      },
      fethiye: {
        title: 'Fethiye',
        subtitle: 'Ölüdeniz Blaue Lagune, Babadağ, Schmetterlingstal',
        keywords: 'fethiye oludeniz calis kayakoy babadag saklikent',
      },
      marmaris: {
        title: 'Marmaris',
        subtitle: 'İçmeler, Turunç, Amos-Bucht, Akyaka',
        keywords: 'marmaris icmeler turunc akyaka bozburun',
      },
      kas: {
        title: 'Kaş',
        subtitle: 'Kalkan, Kaputaş-Strand, Patara, Kekova',
        keywords: 'kas kaputas kekova tauchen patara kalkan',
      },
      gocek: {
        title: 'Göcek',
        subtitle: 'Yachthäfen, 12 Inseln, Bedri-Rahmi-Bucht',
        keywords: 'gocek yachthafen 12 inseln bedri rahmi',
      },
      dalyan: {
        title: 'Dalyan',
        subtitle: 'İztuzu-Strand, Kaunos, Lykische Felsengräber',
        keywords: 'dalyan iztuzu schildkröten kaunos felsengräber',
      },
      dacha: {
        title: 'Datça',
        subtitle: 'Knidos, Palamutbükü, Alt-Datça',
        keywords: 'datca knidos palamutbuku alt datca',
      },
      koycegiz: {
        title: 'Köyceğiz',
        subtitle: 'Köyceğiz-See, Sultaniye-Thermen, Ekincik',
        keywords: 'koycegiz see sultaniye ekincik yuvarlakcay',
      },
    },
    tr: {
      dalaman: {
        title: 'Dalaman',
        subtitle: 'Bölgenin Ana Kapısı (DLM), Sarıgerme, Sarsala Koyu',
        keywords: 'dalaman havalimanı sarigerme sarsala kükürt',
      },
      fethiye: {
        title: 'Fethiye',
        subtitle: 'Ölüdeniz, Babadağ, Kelebekler Vadisi, Kayaköy',
        keywords: 'fethiye oludeniz calis kayakoy babadag saklikent',
      },
      marmaris: {
        title: 'Marmaris',
        subtitle: 'İçmeler, Turunç, Amos Koyu, Akyaka',
        keywords: 'marmaris icmeler turunc akyaka bozburun selimiye',
      },
      kas: {
        title: 'Kaş',
        subtitle: 'Kalkan, Kaputaş Plajı, Patara, Kekova',
        keywords: 'kas kaputas kekova dalis patara kalkan',
      },
      gocek: {
        title: 'Göcek',
        subtitle: 'Marinalar, 12 Adalar, Bedri Rahmi Koyu',
        keywords: 'gocek marina 12 adalar bedri rahmi',
      },
      dalyan: {
        title: 'Dalyan',
        subtitle: 'İztuzu Plajı, Kaunos, Kral Mezarları',
        keywords: 'dalyan iztuzu caretta kaunos kral mezarları',
      },
      dacha: {
        title: 'Datça',
        subtitle: 'Knidos, Palamutbükü, Eski Datça',
        keywords: 'datca knidos palamutbuku eski datca',
      },
      koycegiz: {
        title: 'Köyceğiz',
        subtitle: 'Köyceğiz Gölü, Sultaniye Kaplıcaları, Ekincik',
        keywords: 'koycegiz göl sultaniye ekincik yuvarlakcay',
      },
    },
  };

  const order = ['dalaman', 'fethiye', 'marmaris', 'kas', 'gocek', 'dalyan', 'dacha', 'koycegiz'];
  const dict = cities[locale];
  return order.map((slug) => ({
    title: dict[slug].title,
    subtitle: dict[slug].subtitle,
    category: 'city',
    href: `/${slug}`,
    keywords: `${slug} ${dict[slug].keywords}`,
  }));
}

function buildHubsAndServicesItems(locale: LocaleKey): SearchItem[] {
  const entries: {
    href: string;
    category: SearchCategory;
    title: Record<LocaleKey, string>;
    subtitle?: Record<LocaleKey, string>;
    keywords: string;
  }[] = [
    {
      href: '/city-guide',
      category: 'hub',
      title: {
        ru: 'Все курорты региона: обзор и сравнение',
        en: 'All Resorts Overview & Finder',
        de: 'Alle Küstenorte im Vergleich',
        tr: 'Tüm Tatil Bölgeleri Karşılaştırma',
      },
      keywords: 'курорты города обзор сравнение выбор база датча дача мармарис фетхие каш даламан гёджек resorts cities',
    },
    {
      href: '/beaches',
      category: 'hub',
      title: {
        ru: 'Лучшие пляжи побережья (3D-карта)',
        en: 'Best Beaches of the Coast (3D Map)',
        de: 'Die besten Strände der Küste (3D-Karte)',
        tr: 'Bölgenin En İyi Plajları (3D Harita)',
      },
      keywords: 'пляжи бухты лагуны песок галька сарыгерме саригерме изтузу истузу олюдениз капуташ патара beaches strände plajlar',
    },
    {
      href: '/islands-bays',
      category: 'hub',
      title: {
        ru: 'Острова, бухты и заливы (12 островов, Кекова)',
        en: 'Islands, Bays & Coves (12 Islands, Kekova)',
        de: 'Inseln, Buchten & Golf (12 Inseln, Kekova)',
        tr: 'Adalar, Koylar ve Körfezler',
      },
      keywords: 'острова бухты заливы 12 островов гёчек седир кекова сарсала клеопатра бедри рахми islands bays buchten koylar',
    },
    {
      href: '/canyons-rivers',
      category: 'hub',
      title: {
        ru: 'Каньоны, реки, водопады и озёра (Саклыкент, Азмак)',
        en: 'Canyons, Rivers & Lakes (Saklıkent, Azmak)',
        de: 'Schluchten, Flüsse & Seen (Saklıkent, Azmak)',
        tr: 'Kanyonlar, Nehirler ve Göller',
      },
      keywords: 'каньоны реки водопады озера саклыкент сакликент юварлакчай азмак даламан кёйджегиз рафтинг canyons rivers',
    },
    {
      href: '/ancient-cities',
      category: 'hub',
      title: {
        ru: 'Античные города Ликии и Карии (3D-карта)',
        en: 'Ancient Cities of Lycia & Caria (3D Map)',
        de: 'Antike Städte Lykiens & Kariens (3D-Karte)',
        tr: 'Likya ve Karya Antik Kentleri (3D Harita)',
      },
      keywords: 'античные города руины история ликия кария книдос каунос тлос ксантос патара каякёй древние ancient cities',
    },
    {
      href: '/nature-parks',
      category: 'hub',
      title: {
        ru: 'Национальные парки и заповедники',
        en: 'National Parks & Nature Reserves',
        de: 'Nationalparks & Naturschutzgebiete',
        tr: 'Milli Parklar ve Doğa Koruma Alanları',
      },
      keywords: 'национальные парки заповедники природа флора фауна черепахи caretta изтузу саклыкент nature parks',
    },
    {
      href: '/yachting',
      category: 'hub',
      title: {
        ru: 'Яхтинг, марины и маршруты (Гёджек, Мармарис)',
        en: 'Yachting, Marinas & Routes (Göcek, Marmaris)',
        de: 'Yachting, Marinas & Routen (Göcek, Marmaris)',
        tr: 'Yatçılık, Marinalar ve Rotalar',
      },
      keywords: 'яхтинг парус марины гулеты шкипер 12 островов гёджек гечек мармарис фетхие yachting sailing',
    },
    {
      href: '/yachting/fleet',
      category: 'hub',
      title: {
        ru: 'Флот яхт, катамаранов и гулет',
        en: 'Yacht, Catamaran & Gulet Fleet',
        de: 'Yacht-, Katamaran- & Gulet-Flotte',
        tr: 'Yat, Katamaran ve Gulet Filosu',
      },
      keywords: 'флот яхты катамараны гулеты лодки чартер аренда fleet gulet catamaran',
    },
    {
      href: '/yachting/pilot',
      category: 'hub',
      title: {
        ru: 'Лоции, карты и формальности Турции (Transitlog, Mavi Kart)',
        en: 'Pilot Charts & Formalities (Transitlog, Mavi Kart)',
        de: 'Seehandbuch & Formalitäten (Transitlog, Mavi Kart)',
        tr: 'Kılavuz Haritalar ve Resmi İşlemler (Transitlog, Mavi Kart)',
      },
      keywords: 'лоции шкипер транзитлог мави карт transitlog mavi kart якорные стоянки',
    },
    {
      href: '/yachting/school',
      category: 'hub',
      title: {
        ru: 'Яхтенные школы и обучение шкиперов',
        en: 'Sailing Schools & Skipper Training',
        de: 'Segelschulen & Skipper-Ausbildung',
        tr: 'Yelken Okulları ve Kaptanlık Eğitimi',
      },
      keywords: 'яхтенная школа обучение шкипер iyt rya парусный спорт sailing school',
    },
    {
      href: '/paragliding',
      category: 'hub',
      title: {
        ru: 'Параглайдинг в Олюденизе (Бабадаг 1969 м)',
        en: 'Paragliding in Ölüdeniz (Babadağ 1969m)',
        de: 'Paragliding in Ölüdeniz (Babadağ 1969m)',
        tr: 'Ölüdeniz Yamaç Paraşütü (Babadağ)',
      },
      keywords: 'параглайдинг параплан полет олюдениз олудениз бабадаг тандем цены 2026 paragliding',
    },
    {
      href: '/diving-fishing',
      category: 'hub',
      title: {
        ru: 'Дайвинг и морская рыбалка (карта сайтов и рыбы)',
        en: 'Diving & Sea Fishing (Dive Sites & Fish Guide)',
        de: 'Tauchen & Meeresangeln (Tauchspots & Fischguide)',
        tr: 'Dalış ve Deniz Balıkçılığı Rehberi',
      },
      keywords: 'дайвинг снорклинг погружения каш рыбалка тунец подводная охота diving fishing',
    },
    {
      href: '/kitesurfing',
      category: 'hub',
      title: {
        ru: 'Кайт и виндсёрфинг (Акьяка, Датча, Сарыгерме)',
        en: 'Kitesurfing & Windsurfing (Akyaka, Datça, Sarıgerme)',
        de: 'Kite- & Windsurfen (Akyaka, Datça, Sarıgerme)',
        tr: 'Kite ve Rüzgar Sörfü (Akyaka, Datça, Sarıgerme)',
      },
      keywords: 'кайтсерфинг виндсерфинг акьяка датча сарыгерме саригерме ветер термик kitesurfing',
    },
    {
      href: '/gastronomy',
      category: 'hub',
      title: {
        ru: 'Гастрономия, местная кухня и рестораны',
        en: 'Gastronomy, Local Cuisine & Restaurants',
        de: 'Gastronomie, Lokale Küche & Restaurants',
        tr: 'Gastronomi, Yöresel Mutfak ve Restoranlar',
      },
      keywords: 'гастрономия еда кухня мезе рыба морепродукты кебаб завтрак рестораны кафе вино gastronomy food',
    },
    {
      href: '/thermal-spa',
      category: 'hub',
      title: {
        ru: 'Термы, горячие источники, хаммамы и СПА',
        en: 'Hot Springs, Hammams & Thermal Spa',
        de: 'Thermalquellen, Hamam & Spa',
        tr: 'Kaplıcalar, Hamam ve Spa',
      },
      keywords: 'термы горячие источники грязи султание дальян кюкюрт даламан хаммам спа spa hammam',
    },
    {
      href: '/markets-crafts',
      category: 'hub',
      title: {
        ru: 'Рынки, базары, сувениры и ремёсла',
        en: 'Weekly Markets, Bazaars & Crafts',
        de: 'Wochenmärkte, Basare & Handwerk',
        tr: 'Pazarlar, Çarşılar ve El Sanatları',
      },
      keywords: 'рынки базары шопинг сувениры мед миндаль оливковое масло расписание рынков markets shopping',
    },
    {
      href: '/family',
      category: 'hub',
      title: {
        ru: 'Семейный отдых с детьми (индекс коляски)',
        en: 'Family Vacation with Kids',
        de: 'Familienurlaub mit Kindern',
        tr: 'Çocuklu Aile Tatili Rehberi',
      },
      keywords: 'семья дети отдых с детьми коляска пологие пляжи аквапарк family kids',
    },
    {
      href: '/nightlife',
      category: 'hub',
      title: {
        ru: 'Вечерняя жизнь, бары и фестивали 2026',
        en: 'Nightlife, Bars & Festivals 2026',
        de: 'Nachtleben, Bars & Festivals 2026',
        tr: 'Gece Hayatı, Barlar ve Festivaller 2026',
      },
      keywords: 'ночная жизнь бары клубы вечеринки фестивали мармарис бар стрит фетхие каш nightlife',
    },
    {
      href: '/map',
      category: 'hub',
      title: {
        ru: 'Интерактивная карта побережья и курортов',
        en: 'Interactive Coast & Resorts Map',
        de: 'Interaktive Küsten- und Ortekarte',
        tr: 'İnteraktif Sahil ve Bölge Haritası',
      },
      keywords: 'карта интерактивная координаты маршруты пляжи курорты map interactive',
    },
    {
      href: '/routes',
      category: 'hub',
      title: {
        ru: 'Автомаршруты и выезды на 1 день',
        en: 'Road Trips & Day Itineraries',
        de: 'Roadtrips & Tagesausflüge',
        tr: 'Araç Rotaları ve Günübirlik Geziler',
      },
      keywords: 'маршруты авто на машине выезды 1 день экскурсии самостоятельно routes roadtrip',
    },
    {
      href: '/routes/trekking',
      category: 'hub',
      title: {
        ru: 'Интерактивный Атлас Ликийской и Карийской троп',
        en: 'Interactive Lycian & Carian Way Trail Atlas',
        de: 'Interaktiver Wanderatlas (Lykischer & Karischer Weg)',
        tr: 'İnteraktif Likya ve Karya Yolu Atlası',
      },
      keywords: 'трекинг треккинг хайкинг поход горы ликийская тропа карийская тропа gpx карты trekking hiking',
    },
    {
      href: '/routes/weekends',
      category: 'hub',
      title: {
        ru: 'Уикенды на 48 часов: 4 готовых сценария',
        en: '48-Hour Weekend Itineraries',
        de: '48-Stunden-Wochenendpläne',
        tr: '48 Saatlik Hafta Sonu Rotaları',
      },
      keywords: 'уикенд выходные 48 часов 2 дня сценарий маршрут weekend',
    },
    {
      href: '/collections',
      category: 'hub',
      title: {
        ru: 'Подборки и идеи отдыха',
        en: 'Travel Collections & Ideas',
        de: 'Kuratierte Sammlungen & Reiseideen',
        tr: 'Özel Tatil Seçkileri',
      },
      keywords: 'подборки коллекции романтика семья гастрономия бухты идеи отдыха collections',
    },
    {
      href: '/blogs',
      category: 'hub',
      title: {
        ru: 'Блоги путешественников и опыт поездок',
        en: 'Travelers’ Blogs & Stories',
        de: 'Reise-Blogs & Erfahrungsberichte',
        tr: 'Gezgin Blogları ve Deneyimler',
      },
      keywords: 'блоги истории отчеты опыт путешественников blogs stories',
    },
    {
      href: '/contacts',
      category: 'hub',
      title: {
        ru: 'Контакты редакции и обратная связь',
        en: 'Editorial Contacts & Feedback',
        de: 'Redaktionskontakt & Feedback',
        tr: 'Editör İletişim ve Geri Bildirim',
      },
      keywords: 'контакты редакция вопрос сотрудничество партнерство обратная связь contacts',
    },
    {
      href: '/services',
      category: 'service',
      title: {
        ru: 'Все услуги и сервисы портала',
        en: 'All Portal Services',
        de: 'Alle Dienste & Services',
        tr: 'Tüm Portal Hizmetleri',
      },
      keywords: 'услуги сервисы трансфер авто яхты отели билеты экскурсии services',
    },
    {
      href: '/services/hot-deals',
      category: 'service',
      title: {
        ru: 'Горящее: дешёвые авиабилеты и туры в Даламан (DLM)',
        en: 'Hot Deals: Cheap Flights & Last-Minute Tours to DLM',
        de: 'Last-Minute & Deals: Günstige Flüge & Hotels nach Dalaman',
        tr: 'Fırsatlar: Dalaman (DLM) Ucuz Uçak Bileti ve Tatil İndirimleri',
      },
      keywords: 'горящее горящие туры путевки скидки дешевые билеты распродажа чартеры даламан hot deals last minute',
    },
    {
      href: '/services/transfers',
      category: 'service',
      title: {
        ru: 'Трансферы и такси из аэропорта Даламан (DLM)',
        en: 'DLM Airport Transfers & Taxi',
        de: 'Flughafentransfer & Taxi (DLM)',
        tr: 'Dalaman Havalimanı (DLM) Transfer ve Taksi',
      },
      keywords: 'трансфер такси аэропорт даламан dlm цены ukome vip шаттл transfer taxi',
    },
    {
      href: '/services/car-rental',
      category: 'service',
      title: {
        ru: 'Аренда авто без депозита, скутеры и байки',
        en: 'Car Rental (No Deposit) & Scooters',
        de: 'Mietwagen ohne Kaution & Roller',
        tr: 'Depozitosuz Araç ve Scooter Kiralama',
      },
      keywords: 'аренда авто прокат машин без депозита скутер мопед машина каршеринг car rental',
    },
    {
      href: '/services/yacht-rental',
      category: 'service',
      title: {
        ru: 'Аренда яхт, катамаранов и гулет',
        en: 'Yacht, Catamaran & Gulet Charter',
        de: 'Yacht- & Gulet-Charter',
        tr: 'Yat, Katamaran ve Gulet Kiralama',
      },
      keywords: 'аренда яхт лодок гулет катамаран чартер морская прогулка yacht charter',
    },
    {
      href: '/services/flights',
      category: 'service',
      title: {
        ru: 'Авиабилеты и чартеры в Даламан (DLM)',
        en: 'Flights & Direct Charters to Dalaman (DLM)',
        de: 'Flüge & Charter nach Dalaman (DLM)',
        tr: 'Dalaman (DLM) Uçak Bileti ve Çarter',
      },
      keywords: 'авиабилеты перелет рейсы чартер билеты самолет dlm даламан flights',
    },
    {
      href: '/services/hotels',
      category: 'service',
      title: {
        ru: 'Отели, виллы и апартаменты: как выбрать жильё',
        en: 'Hotels, Villas & Apartments',
        de: 'Hotels, Villen & Unterkünfte',
        tr: 'Oteller, Villalar ve Konaklama',
      },
      keywords: 'отели жилье виллы апартаменты бутик отель бронирование hotels villas',
    },
    {
      href: '/services/excursions-tours',
      category: 'service',
      title: {
        ru: 'Экскурсии и активные туры по побережью',
        en: 'Excursions & Guided Tours',
        de: 'Ausflüge & Geführte Touren',
        tr: 'Günübirlik Turlar ve Geziler',
      },
      keywords: 'экскурсии туры гид рафтинг джип сафари морской тур 12 островов дальян excursions tours',
    },
    {
      href: '/services/tuna-fishing',
      category: 'service',
      title: {
        ru: 'Морская рыбалка на тунца и дайвинг-туры',
        en: 'Deep-Sea Tuna Fishing & Diving Tours',
        de: 'Hochseeangeln & Tauchtouren',
        tr: 'Orkinos Avı ve Dalış Turları',
      },
      keywords: 'рыбалка тунец троллинг катер дайвинг подводная охота tuna fishing diving',
    },
    {
      href: '/services/real-estate',
      category: 'service',
      title: {
        ru: 'Недвижимость: покупка и долгосрочная аренда',
        en: 'Real Estate: Buy & Long-Term Rent',
        de: 'Immobilien: Kauf & Miete',
        tr: 'Emlak: Satılık ve Kiralık',
      },
      keywords: 'недвижимость купить квартиру вилла аренда тапу икамет даламан фетхие каш мармарис real estate',
    },
    {
      href: '/articles/airport-dalaman',
      category: 'article',
      title: {
        ru: 'Аэропорт Даламан (DLM): табло, терминалы, автобусы',
        en: 'Dalaman Airport (DLM): Live Flights & Terminals',
        de: 'Flughafen Dalaman (DLM): Ankunft & Terminals',
        tr: 'Dalaman Havalimanı (DLM) Rehberi',
      },
      keywords: 'аэропорт даламан dlm прилет вылет табло терминал хаваш мутташ парковка камера хранения airport',
    },
    {
      href: '/articles/transport',
      category: 'article',
      title: {
        ru: 'Транспорт: автобусы Havaş, Muttaş, долмуши и паромы',
        en: 'Public Transport: Havaş, Muttaş, Dolmuş & Ferries',
        de: 'Öffentlicher Verkehr: Havaş, Muttaş, Dolmuş & Fähren',
        tr: 'Toplu Taşıma: Havaş, Muttaş, Dolmuş ve Feribot',
      },
      keywords: 'транспорт автобус автобусы расписание хаваш мутташ долмуш маршрутка паром родос мугла kart transport bus',
    },
    {
      href: '/articles/travel-budget-and-money-saving-tips',
      category: 'article',
      title: {
        ru: 'Бюджет поездки и цены 2026: как сэкономить',
        en: 'Travel Budget & Prices 2026',
        de: 'Reisebudget & Preise 2026',
        tr: 'Tatil Bütçesi ve Fiyatlar 2026',
      },
      keywords: 'бюджет цены расходы сколько стоит еда билеты в музеи museum pass экономия budget prices',
    },
    {
      href: '/articles/currency-exchange-and-payments',
      category: 'article',
      title: {
        ru: 'Валюта, обмен денег, лиры и банковские карты',
        en: 'Currency Exchange, Lira & Cards',
        de: 'Währung, Geldwechsel & Karten',
        tr: 'Döviz, Kur, Ödeme ve Kart Kullanımı',
      },
      keywords: 'валюта лира евро доллар рубль обменник банкомат карты мир unionpay letim курс currency',
    },
    {
      href: '/articles/mobile-connection-and-internet-sim-cards',
      category: 'article',
      title: {
        ru: 'Связь, интернет, местные SIM-карты и eSIM',
        en: 'Mobile Internet, SIM Cards & eSIM Rules',
        de: 'Mobilfunk, Internet, SIM & eSIM',
        tr: 'İnternet, SIM Kart ve eSIM Kuralları',
      },
      keywords: 'связь интернет сим карта sim esim turkcell vodafone turk telekom imei блокировка телефона',
    },
    {
      href: '/articles/climate-and-seasons',
      category: 'article',
      title: {
        ru: 'Климат, погода по месяцам и температура воды',
        en: 'Climate, Weather by Month & Sea Temperature',
        de: 'Klima, Wetter & Wassertemperatur',
        tr: 'İklim, Hava Durumu ve Deniz Suyu Sıcaklığı',
      },
      keywords: 'климат погода сезон температура воды море когда лучше ехать май сентябрь октябрь зима weather',
    },
    {
      href: '/articles/residency-permit',
      category: 'article',
      title: {
        ru: 'ВНЖ (икамет) и переезд в Турцию',
        en: 'Residency Permit (İkamet) & Relocation',
        de: 'Aufenthaltserlaubnis (İkamet) & Umzug',
        tr: 'İkamet İzni ve Taşınma Rehberi',
      },
      keywords: 'внж икамет переезд зимовка документы аренда закрытые районы residency ikamet',
    },
    {
      href: '/articles/useful-contacts',
      category: 'article',
      title: {
        ru: 'Дежурные аптеки (Nöbetçi Eczane), врачи и 112',
        en: '24/7 Pharmacies (Nöbetçi Eczane), Hospitals & 112',
        de: 'Notdienstapotheken, Krankenhäuser & 112',
        tr: 'Nöbetçi Eczaneler, Hastaneler ve 112',
      },
      keywords: 'аптека аптеки дежурная больница полиция скорая помощь 112 страховка телефон экстренные eczane pharmacy',
    },
    {
      href: '/articles/photo-guide-best-instagram-spots',
      category: 'article',
      title: {
        ru: 'Фотогид: лучшие панорамы и смотровые площадки',
        en: 'Photo Guide: Best Scenic Viewpoints',
        de: 'Fotoguide: Die besten Aussichtspunkte',
        tr: 'Fotoğraf Rehberi: En İyi Manzara Noktaları',
      },
      keywords: 'фото панорамы смотровые закаты инстаграм локации дроны photo viewpoints',
    },
  ];

  return entries.map((e) => ({
    title: e.title[locale],
    subtitle: e.subtitle?.[locale],
    category: e.category,
    href: e.href,
    keywords: `${e.href} ${e.keywords}`,
  }));
}

function buildLocationItems(locale: LocaleKey): SearchItem[] {
  const locationsRoot = path.join(process.cwd(), 'content', 'locations');
  if (!fs.existsSync(locationsRoot)) return [];

  const regionDict = REGION_NAMES[locale];
  const items: SearchItem[] = [];

  const cities = fs.readdirSync(locationsRoot).filter((dir) => {
    const fullPath = path.join(locationsRoot, dir);
    return fs.existsSync(fullPath) && fs.statSync(fullPath).isDirectory();
  });

  const categoryFolders: { dirName: string; routeSegment: 'beach' | 'sight'; searchCategory: SearchCategory }[] = [
    { dirName: 'beach', routeSegment: 'beach', searchCategory: 'beach' },
    { dirName: 'ruine', routeSegment: 'sight', searchCategory: 'sight' },
    { dirName: 'ruines', routeSegment: 'sight', searchCategory: 'sight' },
    { dirName: 'todo', routeSegment: 'sight', searchCategory: 'sight' },
  ];

  for (const city of cities) {
    const regionName = regionDict[city] || city;
    const regionKeywords = `${city} ${REGION_NAMES.ru[city] || ''} ${REGION_NAMES.en[city] || ''}`.trim();

    for (const cat of categoryFolders) {
      const catDir = path.join(locationsRoot, city, cat.dirName);
      if (!fs.existsSync(catDir) || !fs.statSync(catDir).isDirectory()) continue;

      const placeFolders = fs.readdirSync(catDir);
      for (const placeSlug of placeFolders) {
        const placePath = path.join(catDir, placeSlug);
        if (!fs.statSync(placePath).isDirectory()) continue;

        const files = fs.readdirSync(placePath);
        let textFile = files.find((f) => f.toLowerCase() === `${placeSlug.toLowerCase()}.${locale}.txt`);
        if (!textFile && locale !== 'ru') {
          textFile = files.find((f) => f.toLowerCase().endsWith(`.${locale}.txt`));
        }
        if (!textFile) {
          textFile = files.find((f) => f.toLowerCase() === `${placeSlug.toLowerCase()}.txt`);
        }
        if (!textFile) {
          textFile = files.find((f) => f.endsWith('.txt') && !/\.(en|de|tr)\.txt$/i.test(f));
        }

        // Если нет ни текста, ни картинок — пропускаем пустую папку
        const hasImages = files.some((f) => /\.(jpg|jpeg|png|webp)$/i.test(f));
        if (!textFile && !hasImages) continue;

        let title = placeSlug;
        let subtitle = '';
        let snippetKeywords = '';

        if (textFile) {
          try {
            const raw = fs.readFileSync(path.join(placePath, textFile), 'utf8');
            const lines = raw
              .split(/\r?\n/)
              .map((l) => l.trim())
              .filter(Boolean);
            const firstLine = lines[0] || placeSlug;
            const parsed = cleanLocationHeading(firstLine, placeSlug, locale);
            title = parsed.title;
            subtitle = parsed.subtitle;
            snippetKeywords = lines.slice(0, 4).join(' ').slice(0, 260);
          } catch {
            // keep slug fallback
          }
        }

        const extraSyn = TOPONYM_SYNONYMS[placeSlug.toLowerCase()] || '';
        items.push({
          title,
          subtitle: subtitle ? truncateText(subtitle, 90) : undefined,
          region: regionName,
          category: cat.searchCategory,
          href: `/${city}/${cat.routeSegment}/${placeSlug}`,
          keywords: `${placeSlug} ${regionKeywords} ${extraSyn} ${snippetKeywords}`.trim(),
        });
      }
    }
  }

  return items;
}

function getArticleFilePaths(dir: string): string[] {
  const result: string[] = [];
  if (!fs.existsSync(dir)) return result;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      result.push(...getArticleFilePaths(fullPath));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      result.push(fullPath);
    }
  }
  return result;
}

function buildArticleItems(locale: LocaleKey): SearchItem[] {
  const articlesDirectory = path.join(process.cwd(), 'content', 'articles');
  const filePaths = getArticleFilePaths(articlesDirectory);
  const fileMap = new Map<string, string>();

  for (const filePath of filePaths) {
    const isLocalized = ['.en.md', '.de.md', '.tr.md'].some((ext) => filePath.endsWith(ext));
    if (!isLocalized) {
      fileMap.set(filePath, filePath);
    }
  }

  if (locale !== 'ru') {
    for (const filePath of filePaths) {
      if (filePath.endsWith(`.${locale}.md`)) {
        const basePath = filePath.replace(/\.(en|de|tr)\.md$/, '.md');
        fileMap.set(basePath, filePath);
      }
    }
  }

  const items: SearchItem[] = [];
  for (const filePath of Array.from(fileMap.values())) {
    try {
      const fileContents = fs.readFileSync(filePath, 'utf8');
      const { data } = matter(fileContents);
      const slug = typeof data.slug === 'string' ? data.slug.trim() : '';
      const title = typeof data.title === 'string' ? data.title.trim() : '';
      if (!slug || !title || slug in LEGACY_ARTICLE_REDIRECTS) {
        continue;
      }

      const description = typeof data.description === 'string' ? data.description.trim() : '';
      const rawTags = Array.isArray(data.tags)
        ? data.tags.join(' ')
        : typeof data.tags === 'string'
          ? data.tags
          : '';
      const rawKeywords = Array.isArray(data.keywords)
        ? data.keywords.join(' ')
        : typeof data.keywords === 'string'
          ? data.keywords
          : '';

      const slugCompact = slug.replace(/-/g, '');
      const extraSyn =
        TOPONYM_SYNONYMS[slug.replace(/-(guide|bay|beach|peninsula|gorge)$/i, '').replace(/-/g, '').toLowerCase()] || '';

      items.push({
        title,
        subtitle: description ? truncateText(description, 110) : undefined,
        category: 'article',
        href: `/articles/${slug}`,
        keywords: `${slug.replace(/-/g, ' ')} ${slugCompact} ${rawKeywords} ${rawTags} ${extraSyn} ${description}`.trim(),
      });
    } catch {
      // skip malformed markdown file
    }
  }

  return items;
}

const CATEGORY_PRIORITY: Record<SearchCategory, number> = {
  city: 6,
  beach: 5,
  sight: 5,
  hub: 4,
  service: 4,
  article: 3,
};

function mergeAndDeduplicate(rawItems: SearchItem[]): SearchItem[] {
  const byHref = new Map<string, SearchItem>();

  for (const item of rawItems) {
    const existing = byHref.get(item.href);
    if (!existing) {
      byHref.set(item.href, { ...item });
      continue;
    }

    const keepNewPrimary =
      (CATEGORY_PRIORITY[item.category] ?? 0) > (CATEGORY_PRIORITY[existing.category] ?? 0);

    const primary = keepNewPrimary ? item : existing;
    const secondary = keepNewPrimary ? existing : item;

    const mergedKeywords = Array.from(
      new Set(`${primary.keywords} ${secondary.keywords}`.split(/\s+/).filter(Boolean))
    ).join(' ');

    byHref.set(item.href, {
      title: primary.title,
      subtitle: primary.subtitle || secondary.subtitle,
      region: primary.region || secondary.region,
      category: primary.category,
      href: primary.href,
      keywords: mergedKeywords,
    });
  }

  return Array.from(byHref.values());
}

/**
 * Собирает (и кэширует в памяти процесса) полный поисковый индекс портала для указанной локали.
 */
export function getSearchIndex(rawLocale: string = 'ru'): SearchItem[] {
  const locale = resolveLocale(rawLocale);
  const cached = indexCache.get(locale);
  if (cached) {
    return cached;
  }

  const combined = [
    ...buildResortsItems(locale),
    ...buildHubsAndServicesItems(locale),
    ...buildLocationItems(locale),
    ...buildArticleItems(locale),
  ];

  const deduplicated = mergeAndDeduplicate(combined);
  indexCache.set(locale, deduplicated);
  return deduplicated;
}
