"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaUmbrellaBeach,
  FaHotTub,
  FaWater,
  FaUtensils,
  FaCoffee,
  FaShoppingBasket,
  FaBus,
  FaPlane,
  FaTrain,
  FaMapMarkerAlt,
  FaChevronRight,
  FaExternalLinkAlt,
  FaCheckCircle,
  FaMountain,
  FaCompass,
  FaGift,
  FaIdCard,
} from 'react-icons/fa';
import InlineYoutubeFacade from './InlineYoutubeFacade';

// SOURCE [05.12.2026]:
// 1. Пляж Каяджик (10 км от центра), источники Капыкаргын Кюкюрт (42 га, +27–28 °C, 17 минералов) — Dalaman Belediyesi (URL: https://www.dalaman.bel.tr) и Kaymakamlık Dalaman (URL: https://www.dalaman.gov.tr).
// 2. Муниципальная карта Dalaman Kart (скидки для жителей с регистрацией в муниципальных комплексах Каяджик, Кюкюрт, Сарсала и Килле) — Dalaman Belediyesi (URL: https://www.dalaman.bel.tr) и Dalaman Gazetesi (URL: https://www.dalamangazetesi.com).
// 3. Координаты и расстояния (DLM 6 км, Кюкюрт 5 км от DLM / 36.7257, 28.8131, Dalaman Otogarı 36.7646, 28.8028, Dalaman Perşembe Pazarı 36.7672, 28.8003) — OpenStreetMap Nominatim (URL: https://nominatim.openstreetmap.org) и Pazar Günleri (URL: https://www.pazargunleri.com.tr).
// 4. DAC Cafe & Restaurant (Dalaman Açık Ceza İnfaz Kurumu Sosyal Tesisleri, Altıntaş Mah., Gazi Bulvarı No:175) — Adalet Bakanlığı İşyurtları Kurumu (URL: https://www.adalet.gov.tr).
// 5. G'10 Coffee (Ege Mah., Mehmet Akif Ersoy Cad. No:22/A) — Yandex Maps TR (URL: https://yandex.com.tr).
// 6. Исторический ж/д вокзал TİGEM (Ege Mah., Enver Özdemir Cad., 1905–1908) — TİGEM Dalaman (URL: https://www.tigem.gov.tr) и Anadolu Ajansı (URL: https://www.aa.com.tr).
// 7. Сувенирные лавки центра (Atatürk Cad.) и соседние рынки Гёджек/Фетхие — Yandex Maps TR (URL: https://yandex.com.tr) и Pegasus Guide (URL: https://www.flypgs.com).
// 8. Видеообзор Kapıkargın Kükürt Kaplıcası — YouTube канал Gezginle Keşfet (URL: https://www.youtube.com/watch?v=1KjdJGlV_4M).

type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

interface SpotCard {
  badge: string;
  title: string;
  meta: string;
  description: string;
  internalHref?: string;
  internalLabel?: string;
  mapsUrl: string;
  mapsLabel: string;
}

interface DiningCard {
  badge: string;
  badgeTone: 'amber' | 'cyan' | 'emerald';
  title: string;
  address: string;
  description: string;
  internalHref?: string;
  internalLabel?: string;
  mapsUrl?: string;
  mapsLabel?: string;
}

interface UtilityLinkCard {
  title: string;
  scheduleOrMeta: string;
  description: string;
  href: string;
  hrefLabel: string;
  mapsUrl?: string;
  mapsLabel?: string;
  icon: 'market' | 'bus' | 'train' | 'plane' | 'compass' | 'gift';
}

interface DalamanLocaleCopy {
  signatureEyebrow: string;
  signatureTitle: string;
  signatureSubtitle: string;
  kayacik: {
    badge: string;
    title: string;
    meta: string;
    summary: string;
    bullets: string[];
    pageBtn: string;
    mapsBtn: string;
  };
  kukurt: {
    badge: string;
    title: string;
    meta: string;
    summary: string;
    bullets: string[];
    tip: string;
    pageBtn: string;
    spaBtn: string;
    mapsBtn: string;
  };
  kukurtVideo: {
    badge: string;
    title: string;
    subtitle: string;
    watchOnYoutube: string;
    playLabel: string;
    streamNote: string;
  };
  dalamanKart: {
    badge: string;
    title: string;
    description: string;
    spotsNote: string;
  };
  natureEyebrow: string;
  natureTitle: string;
  natureSubtitle: string;
  natureSpots: SpotCard[];
  diningEyebrow: string;
  diningTitle: string;
  diningSubtitle: string;
  gastronomyLinkLabel: string;
  diningSpots: DiningCard[];
  cityLifeEyebrow: string;
  cityLifeTitle: string;
  cityLifeSubtitle: string;
  cityLifeCards: UtilityLinkCard[];
}

const COPY: Record<LocaleCode, DalamanLocaleCopy> = {
  ru: {
    signatureEyebrow: 'Визитные карточки Даламана',
    signatureTitle: 'Где искупаться, согреться и встретить закат',
    signatureSubtitle:
      'В самом Даламане две главные точки притяжения, куда ездят круглый год — открытый городской пляж с закатами и низко летящими самолётами и тёплая серная речка, особенно приятная в прохладный сезон.',
    kayacik: {
      badge: 'Главный городской пляж',
      title: 'Пляж Каяджик (Kayacık Plajı)',
      meta: '10 км от центра • Вход и парковка бесплатно',
      summary:
        'Просторный муниципальный песчано-галечный пляж у самой взлётной полосы аэропорта. Именно здесь установлена стела I ❤️ DALAMAN, а под вечер собираются ради широких закатов, свежего бриза и споттинга самолётов, заходящих на посадку прямо над головой.',
      bullets: [
        'Открытое море, чистая вода, качели на берегу и закатные фотозоны',
        'Недорогое муниципальное кафе Dalaman Belediyesi, души, туалеты, кабинки и детская площадка',
        'Любимое вечернее место прогулок у жителей города — без закрытых отельных заборов',
      ],
      pageBtn: 'Страница пляжа Каяджик',
      mapsBtn: 'На карте',
    },
    kukurt: {
      badge: 'Зимний и межсезонный хит',
      title: 'Кюкюрт Капыкаргын (Kapıkargın Kükürt)',
      meta: '5 км от DLM • Лучший сезон: Октябрь – Май (+27…+28 °C)',
      summary:
        'Главная природная здравница Даламана — проточная бирюзовая сероводородная речка (+27…+28 °C) с лечебной грязью на дне. В летнюю жару +28 °C не кажутся особенными, зато с октября по май купаться под открытым небом в тёплой речке — настоящее удовольствие. Муниципалитет обустроил 42 га парка с мостками, кафе и караван-парком, а рядом работают отель Therme Maris и дикие участки.',
      bullets: [
        '17 минералов (сера, селен, кальций, магний) — ценят при псориазе, экземе и болях в суставах',
        'Удобно заехать сразу после прилёта или перед рейсом в DLM — дорога полностью заасфальтирована',
        'На территории: муниципальное кафе, раздевалки, душевые, пикники и стоянка для караванов',
      ],
      tip: 'Лайфхак: снимите серебряные украшения перед заходом в воду (потемнеют от серы) и возьмите старый купальник.',
      pageBtn: 'Страница Кюкюрта + видео',
      spaBtn: 'Термы и СПА региона',
      mapsBtn: 'На карте',
    },
    kukurtVideo: {
      badge: 'Видео с места • Капыкаргын Кюкюрт',
      title: 'Тёплая серная речка Кюкюрт вживую',
      subtitle:
        'Прогулка по комплексу Kapıkargın Kükürt Kaplıcası: видно саму проточную бирюзовую речку, вход в воду, территорию и атмосферу купания в прохладный сезон.',
      watchOnYoutube: 'Открыть на YouTube',
      playLabel: 'Смотреть видео о Кюкюрте',
      streamNote: 'Видео загружается с YouTube только по клику — страница не тормозит.',
    },
    dalamanKart: {
      badge: 'Совет для резидентов',
      title: 'Муниципальная карта Dalaman Kart — скидки на пляже и в Кюкюрте',
      description:
        'Если вы живёте в Даламане постоянно (с регистрацией в районе), в муниципалитете Dalaman Belediyesi можно оформить личную карту жителя Dalaman Kart. По ней действуют ощутимые скидки на меню и услуги в муниципальных точках города.',
      spotsNote: 'Работает на объектах Dalaman Belediyesi: кафе на пляже Каяджик, термы Кюкюрт, бухты Сарсала и Килле.',
    },
    natureEyebrow: 'За пределами центра',
    natureTitle: 'Реки, каньоны, озёра и бухты Даламанского района',
    natureSubtitle:
      'Помимо городского берега и тёплой речки, прямо в границах самого Даламанского района есть бурные горные потоки, прохладные водопады для лета и тихие сосновые бухты — без выезда в соседние Дальян или Фетхие.',
    natureSpots: [
      {
        badge: 'Река и каньон • Рафтинг',
        title: 'Река Даламан (Dalaman Çayı) и каньон Аккёпрю',
        meta: 'Исторический мост Аккёпрю • Трасса 12 км (Grade 3–4)',
        description:
          '229-километровая горная река, давшая имя городу. Выше в ущелье у каменного моста Аккёпрю проходит один из лучших в Турции рафтинг-маршрутов, а ниже русло выходит в широкую Даламанскую долину к морю.',
        internalHref: '/dalaman/sight/river',
        internalLabel: 'О реке Даламан',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.9510,28.9191',
        mapsLabel: 'Аккёпрю на карте',
      },
      {
        badge: 'Речка долины и терм',
        title: 'Река Терсакан (Tersakan Çayı)',
        meta: 'Аэропортовая долина • Возле Кюкюрта и садов',
        description:
          'Вторая важная речка Даламана: течёт по равнине мимо цитрусовых садов, аэропорта и термальной зоны Капыкаргын, связывая предгорные ключи с прибрежными лагунами.',
        internalHref: '/canyons-rivers',
        internalLabel: 'Каньоны и реки',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Tersakan+Cayi+Dalaman',
        mapsLabel: 'На карте',
      },
      {
        badge: 'Горный каньон и водопад',
        title: 'Водопад и каньон Гюрлейик (Gürleyk Şelalesi)',
        meta: '~28 км в горы от центра • Спасение от летней жары',
        description:
          'Ледяной горный поток и изумрудные каменные ванны в деревне Гюрлейик (район Даламан). Если летом в долине жарко, сюда едут ради тени и свежей воды.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gurleyk+Selalesi+Dalaman',
        mapsLabel: 'На карте',
      },
      {
        badge: 'Ущелье и ручьи',
        title: 'Долина Гизли Вади / Аккая (Akkaya Gizli Vadi)',
        meta: 'Границы района Даламан • Сосновое ущелье',
        description:
          'Зелёная долина между скалами с лесными ручьями, тропами для прогулок, конными маршрутами и рестораном среди сосен.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Akkaya+Restaurant+Dalaman',
        mapsLabel: 'На карте',
      },
      {
        badge: 'Прибрежные озёра',
        title: 'Озёра Коджагёль (Kocagöl) и Каргын',
        meta: 'Капыкаргын • Подземные источники',
        description:
          'Тростниковые озёра у подножия холмов рядом с Кюкюртом: питаются донными ключами и подходят для тихих прогулок, каякинга и наблюдения за птицами.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kocagol+Dalaman',
        mapsLabel: 'На карте',
      },
      {
        badge: 'Сосновые бухты и родники',
        title: 'Бухта Сарсала, дикая Килле и горные родники',
        meta: '16–18 км к югу от центра • Яхты и снорклинг',
        description:
          'Южный серпантин выводит к спокойной бирюзовой бухте Сарсала и дикой лесной Килле, а у деревень Шерефлер и Кызылкая в предгорьях бьют чистые карстовые ключи.',
        internalHref: '/dalaman/beach/Sarsala',
        internalLabel: 'Бухта Сарсала',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.6627,28.8518',
        mapsLabel: 'Сарсала на карте',
      },
    ],
    diningEyebrow: 'Еда и встречи в городе',
    diningTitle: 'Где поесть и встретиться в Даламане',
    diningSubtitle:
      'Три проверенных городских ориентира без курортных наценок: от знаменитого ресторана «Тюрьма» до современной кофейни для встреч и ужина на закате у моря.',
    gastronomyLinkLabel: 'Весь гастрогид побережья',
    diningSpots: [
      {
        badge: 'Легенда Даламана • Поесть',
        badgeTone: 'amber',
        title: 'Кафе «Тюрьма» — DAC Cafe & Restaurant',
        address: 'Altıntaş Mah., Gazi Bulvarı No:175, Dalaman',
        description:
          'Популярнейший социальный ресторан при открытой колонии-поселении (İşyurtları). Сюда заезжают и местные, и экспаты: щедрые завтраки, мясо на гриле, пиде, лахмаджун и супы по очень честным ценам, большой сад с детской площадкой и фирменный магазин натурального мяса, сыров и выпечки.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=DAC+Cafe+Restaurant+Dalaman',
        mapsLabel: 'Открыть на карте',
      },
      {
        badge: 'Meeting Point • Кофе и встречи',
        badgeTone: 'cyan',
        title: 'Кофейня G’10 Coffee',
        address: 'Ege Mah., Mehmet Akif Ersoy Cad. No:22/A, Dalaman',
        description:
          'Современная кофейня со specialty-кофе, холодными напитками и десертами. Очень удобный и понятный meeting point в центре Даламана — именно здесь туристы и знакомые часто назначают встречи перед выездом к морю или в аэропорт.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=G10+Coffee+Dalaman',
        mapsLabel: 'Открыть на карте',
      },
      {
        badge: 'Закат на берегу • Dalaman Kart',
        badgeTone: 'emerald',
        title: 'Муниципальное кафе на пляже Каяджик',
        address: 'Kayacık Sahili, Dalaman Belediyesi Tesisleri',
        description:
          'Чай, турецкий кофе, гёзлеме, пиде и ужин прямо у кромки прибоя по ценам муниципалитета (а для владельцев карты Dalaman Kart — с дополнительной скидкой). Лучшее место встретить закат под садящимися самолётами.',
        internalHref: '/dalaman/beach/Kayacik',
        internalLabel: 'О пляже Каяджик',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kayacik+Plaji+Dalaman',
        mapsLabel: 'На карте',
      },
    ],
    cityLifeEyebrow: 'Городская практика и маршруты',
    cityLifeTitle: 'Рынок, вокзалы, сувениры и выезды из города',
    cityLifeSubtitle:
      'Чтобы в поездке всё было под рукой — от дня работы местного базара и точного адреса вокзала без поездов до подарков перед вылетом и зимнего трекинга.',
    cityLifeCards: [
      {
        icon: 'market',
        title: 'Городской рынок (Perşembe Pazarı)',
        scheduleOrMeta: 'Каждый четверг • 08:00–18:00',
        description:
          'Крытый фермерский рынок в центре в 10 мин от DLM: сезонные гранаты и цитрусы, сыры, оливки, специи и текстиль по реальным ценам в лирах.',
        href: '/markets-crafts',
        hrefLabel: 'Все рынки и дни недели',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.7672,28.8003',
        mapsLabel: 'Рынок на карте',
      },
      {
        icon: 'bus',
        title: 'Автовокзал Даламана (Dalaman Otogarı)',
        scheduleOrMeta: 'Междугородние автобусы и долмуши',
        description:
          'Наземный транспортный узел города: рейсы по Турции и регулярные маршрутки-долмуши в соседние Ортаджу, Гёджек и Фетхие.',
        href: '/dalaman/transport',
        hrefLabel: 'Транспорт Даламана',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.7646,28.8028',
        mapsLabel: 'Автовокзал на карте',
      },
      {
        icon: 'train',
        title: 'Исторический ж/д вокзал без рельсов',
        scheduleOrMeta: 'Ege Mah., Enver Özdemir Cad. • TİGEM',
        description:
          'Курьёз XX века: египетский хедив заказал охотничий домик, а по ошибке построили вокзал из Александрии — хотя поездов здесь не было. Стоит в центре на территории TİGEM: зайти в пальмовый сад через КПП охраны и осмотреть фасад снаружи можно бесплатно.',
        href: '/dalaman/sight/railstation',
        hrefLabel: 'История и фото вокзала',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Dalaman+TIGEM+Tren+Gari',
        mapsLabel: 'Вокзал на карте',
      },
      {
        icon: 'gift',
        title: 'Сувениры и подарки перед вылетом из DLM',
        scheduleOrMeta: 'В 3–4 раза дешевле Duty Free',
        description:
          'Крупных «магнитных» базаров в Даламане нет (за керамикой лучше в Гёджек или Паспатур Фетхие), но перед рейсом выгодно взять гастро-подарки: лавки сладостей и специй на Atatürk Cad., фермерский магазин DAC при «Тюрьме», четверговый рынок (мёд, гранатовый соус) и Migros / CarrefourSA. Жидкости >100 мл — в багаж!',
        href: '/markets-crafts',
        hrefLabel: 'Базары и шопинг региона',
      },
      {
        icon: 'plane',
        title: 'Аэропорт DLM, трансферы и авто',
        scheduleOrMeta: '6 км от центра • Шаттлы Havaş / Muttaş',
        description:
          'Схемы терминалов, расписание автобусов под прилёты, тарифы такси и выгодная зимняя аренда авто без депозита.',
        href: '/articles/airport-dalaman',
        hrefLabel: 'Гид по аэропорту DLM',
      },
      {
        icon: 'compass',
        title: 'Трекинг и шпаргалка (деньги, eSIM, FPV, язык)',
        scheduleOrMeta: 'Октябрь–Май: лучшее время для троп',
        description:
          'Маршруты трекинга без жары, обмен валюты, eSIM до вылета, правила ввоза/полётов FPV-дронов и краткий турецкий разговорник.',
        href: '/articles/turkish-phrasebook',
        hrefLabel: 'Турецкий разговорник',
      },
    ],
  },
  en: {
    signatureEyebrow: 'Dalaman’s Signature Spots',
    signatureTitle: 'Where to Swim, Soak & Catch Sunset',
    signatureSubtitle:
      'Right inside Dalaman sit two beloved staples: an open municipal sunset beach beneath landing aircraft and a warm flowing sulfur river that comes into its own during cool months.',
    kayacik: {
      badge: 'Main Municipal Beach',
      title: 'Kayacık Beach (Kayacık Plajı)',
      meta: '10 km from center • Free entry & parking',
      summary:
        'Dalaman’s wide sand-and-pebble municipal beach next to the airport runway. Home to the I ❤️ DALAMAN landmark, golden sunsets, refreshing sea breeze, and low-flying planes passing overhead.',
      bullets: [
        'Open sea, shoreline swings, and popular evening sunset photo spots',
        'Affordable Dalaman Belediyesi café, showers, restrooms, changing cabins, and playground',
        'A lively evening hangout for locals without resort fences',
      ],
      pageBtn: 'Kayacık Beach Guide',
      mapsBtn: 'Google Maps',
    },
    kukurt: {
      badge: 'Winter & Shoulder-Season Hit',
      title: 'Kapıkargın Kükürt Thermal Springs',
      meta: '5 km from DLM • Best Season: Oct – May (+27–28 °C)',
      summary:
        'Dalaman’s natural geothermal river holding +27–28 °C with mineral mud on the bottom. While lukewarm in midsummer heat, bathing here under open skies from October to May is wonderful. Features a 42-hectare municipal park with boardwalks, café, and caravan camp right beside Therme Maris and wild spots.',
      bullets: [
        '17 minerals (sulfur, selenium, calcium, magnesium) prized for skin and joint comfort',
        'Easy 10-minute paved drive from DLM Airport before a flight or upon landing',
        'Municipal restaurant, cabins, showers, picnic lawns, and campervan parking on site',
      ],
      tip: 'Tip: Remove all silver jewelry before entering (sulfur blackens it fast) and wear an older swimsuit.',
      pageBtn: 'Kükürt Page + Video',
      spaBtn: 'Regional Thermal Guide',
      mapsBtn: 'Google Maps',
    },
    kukurtVideo: {
      badge: 'On-Site Video • Kapıkargın Kükürt',
      title: 'See the Warm Kükürt Sulfur Stream in Person',
      subtitle:
        'Real walkthrough of Kapıkargın Kükürt Kaplıcası showing the turquoise flowing stream, pool ladders, and cool-season bathing vibe.',
      watchOnYoutube: 'Watch on YouTube',
      playLabel: 'Play Kükürt video',
      streamNote: 'Loads from YouTube only on click to keep the page fast.',
    },
    dalamanKart: {
      badge: 'Resident Tip',
      title: 'Dalaman Kart — Local Discounts at Kayacık & Kükürt',
      description:
        'If you live in Dalaman full-time with district residency, you can apply for a municipal Dalaman Kart at Dalaman Belediyesi. Cardholders receive discounted resident pricing across municipal cafés and facilities.',
      spotsNote: 'Valid at Dalaman Belediyesi venues: Kayacık Beach café, Kükürt thermal complex, Sarsala Bay, and Kille Cove.',
    },
    natureEyebrow: 'Beyond the Town Center',
    natureTitle: 'Rivers, Canyons, Lakes & Coves Inside Dalaman District',
    natureSubtitle:
      'Without driving out to neighboring Dalyan or Fethiye, Dalaman district itself packs whitewater canyons, icy summer waterfalls, reed lakes, and sheltered pine coves.',
    natureSpots: [
      {
        badge: 'River & Canyon • Rafting',
        title: 'Dalaman River (Dalaman Çayı) & Akköprü Canyon',
        meta: 'Historic Akköprü Bridge • 12 km Grade 3–4 Rafting',
        description:
          'The 229 km mountain river that named the town. Upstream near Akköprü runs one of Turkey’s premier Grade 3–4 rafting canyons before the valley opens toward the sea.',
        internalHref: '/dalaman/sight/river',
        internalLabel: 'Dalaman River Guide',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.9510,28.9191',
        mapsLabel: 'Akköprü on Map',
      },
      {
        badge: 'Valley & Spring Stream',
        title: 'Tersakan Stream (Tersakan Çayı)',
        meta: 'Airport Plain • Passes Kükürt & Orchards',
        description:
          'Dalaman’s second vital waterway winding past citrus groves, the airport plain, and Kapıkargın thermal springs toward coastal lagoons.',
        internalHref: '/canyons-rivers',
        internalLabel: 'Canyons & Rivers Hub',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Tersakan+Cayi+Dalaman',
        mapsLabel: 'Google Maps',
      },
      {
        badge: 'Mountain Canyon & Waterfall',
        title: 'Gürleyk Waterfall & Canyon (Gürleyk Şelalesi)',
        meta: '~28 km inland • Refreshing Summer Escape',
        description:
          'Icy mountain cascades and emerald rock pools in Gürleyk village inside Dalaman district — a great natural cool-down when valley temperatures climb.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gurleyk+Selalesi+Dalaman',
        mapsLabel: 'Google Maps',
      },
      {
        badge: 'Pine Gorge & Trails',
        title: 'Akkaya / Gizli Vadi (Hidden Valley)',
        meta: 'Dalaman District • Pine Canyon & Streams',
        description:
          'Green rocky valley with forest streams, walking and horseback trails, and the scenic Akkaya restaurant nestled among pines.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Akkaya+Restaurant+Dalaman',
        mapsLabel: 'Google Maps',
      },
      {
        badge: 'Coastal Lakes',
        title: 'Lake Kocagöl & Kargın Lake',
        meta: 'Kapıkargın • Underground Springs',
        description:
          'Reed-fringed lakes near Kükürt fed by mineral bottom springs — peaceful for kayaking, walking, and birdwatching.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kocagol+Dalaman',
        mapsLabel: 'Google Maps',
      },
      {
        badge: 'Coves & Karst Springs',
        title: 'Sarsala Bay, Wild Kille Cove & Foothill Springs',
        meta: '16–18 km South • Yachts & Snorkeling',
        description:
          'Southern switchbacks drop down to calm turquoise Sarsala Bay and wild forested Kille Cove, while foothill villages like Şerefler and Kızılkaya hold crisp karst springs.',
        internalHref: '/dalaman/beach/Sarsala',
        internalLabel: 'Sarsala Bay Guide',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.6627,28.8518',
        mapsLabel: 'Sarsala on Map',
      },
    ],
    diningEyebrow: 'Food & Meeting Points',
    diningTitle: 'Where to Eat & Meet in Dalaman',
    diningSubtitle:
      'Three trusted local spots in Dalaman without resort markups — from the famous “Prison Café” to the town’s go-to coffee meeting point and sunset dining by the sea.',
    gastronomyLinkLabel: 'Regional Gastronomy Hub',
    diningSpots: [
      {
        badge: 'Local Legend • Dining',
        badgeTone: 'amber',
        title: '“Prison Café” — DAC Cafe & Restaurant',
        address: 'Altıntaş Mah., Gazi Bulvarı No:175, Dalaman',
        description:
          'Operated by the open-prison İşyurtları social facility, DAC is a local favorite for generous Turkish breakfasts, grilled meats, pide, and soups at fair prices, plus a leafy playground garden and farm shop selling fresh meat, dairy, and baked goods.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=DAC+Cafe+Restaurant+Dalaman',
        mapsLabel: 'Google Maps',
      },
      {
        badge: 'Meeting Point • Specialty Coffee',
        badgeTone: 'cyan',
        title: 'G’10 Coffee',
        address: 'Ege Mah., Mehmet Akif Ersoy Cad. No:22/A, Dalaman',
        description:
          'Modern central coffee house serving espresso, iced drinks, and desserts. A clear, easy-to-find meeting point in Dalaman where travelers and friends gather before heading to the coast or DLM.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=G10+Coffee+Dalaman',
        mapsLabel: 'Google Maps',
      },
      {
        badge: 'Sunset by the Sea • Dalaman Kart',
        badgeTone: 'emerald',
        title: 'Kayacık Municipal Beach Café',
        address: 'Kayacık Sahili, Dalaman Belediyesi',
        description:
          'Tea, Turkish coffee, gözleme flatbreads, and dinner right beside the waves at municipal prices (with extra discounts for Dalaman Kart holders). Unbeatable spot for sunset under landing planes.',
        internalHref: '/dalaman/beach/Kayacik',
        internalLabel: 'Kayacık Beach',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kayacik+Plaji+Dalaman',
        mapsLabel: 'Google Maps',
      },
    ],
    cityLifeEyebrow: 'City Logistics & Practical Links',
    cityLifeTitle: 'Market Day, Stations, Gifts & Day-to-Day Dalaman',
    cityLifeSubtitle:
      'Everything practical within 10 minutes of the terminal — from Thursday bazaar bargains and the trainless station address to last-minute food gifts and winter trail guides.',
    cityLifeCards: [
      {
        icon: 'market',
        title: 'Dalaman Thursday Market (Perşembe Pazarı)',
        scheduleOrMeta: 'Every Thursday • 08:00–18:00',
        description:
          'Covered town market 10 min from DLM: local pomegranates, citrus, village cheeses, olives, spices, and cotton goods at real TRY prices.',
        href: '/markets-crafts',
        hrefLabel: 'All Regional Markets',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.7672,28.8003',
        mapsLabel: 'Market on Map',
      },
      {
        icon: 'bus',
        title: 'Dalaman Bus Station (Otogar)',
        scheduleOrMeta: 'Intercity Coaches & Dolmuş Minibuses',
        description:
          'Main overland hub with coaches across Turkey and frequent local dolmuş lines to Ortaca, Göcek, and Fethiye.',
        href: '/dalaman/transport',
        hrefLabel: 'Dalaman Transport',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.7646,28.8028',
        mapsLabel: 'Otogar on Map',
      },
      {
        icon: 'train',
        title: 'Historic Train Station Without Tracks',
        scheduleOrMeta: 'Ege Mah., Enver Özdemir Cad. • TİGEM',
        description:
          'Famous 1905–1908 mix-up: Egyptian Khedive ordered a hunting lodge, yet railway station plans arrived from Alexandria. Free exterior & palm-garden viewing after checking in at the TİGEM security gate.',
        href: '/dalaman/sight/railstation',
        hrefLabel: 'Station Story & Directions',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Dalaman+TIGEM+Tren+Gari',
        mapsLabel: 'Station on Map',
      },
      {
        icon: 'gift',
        title: 'Last-Minute Gifts & Souvenirs Before DLM',
        scheduleOrMeta: '3–4x Cheaper Than Duty Free',
        description:
          'For big craft bazaars visit nearby Göcek or Fethiye Paspatur, yet Dalaman excels for edible gifts: spice/lokum shops on Atatürk Cad., DAC İşyurtları shop, Thursday market (honey, pomegranate molasses), and Migros/CarrefourSA. Liquids >100 ml go in checked bags!',
        href: '/markets-crafts',
        hrefLabel: 'Regional Markets Guide',
      },
      {
        icon: 'plane',
        title: 'DLM Airport, Shuttles & Winter Car Rental',
        scheduleOrMeta: '6 km from Center • Havaş & Muttaş',
        description:
          'Terminal maps, arrival-synced buses, taxi tariffs, and affordable off-season no-deposit car rentals.',
        href: '/articles/airport-dalaman',
        hrefLabel: 'DLM Airport Guide',
      },
      {
        icon: 'compass',
        title: 'Hiking & Cheat Sheet (Money, eSIM, FPV, Turkish)',
        scheduleOrMeta: 'Oct–May Prime Trail Weather',
        description:
          'Cool-season hiking routes, currency tips, eSIM setup, SHGM FPV drone laws, and essential Turkish phrases.',
        href: '/articles/turkish-phrasebook',
        hrefLabel: 'Turkish Phrasebook',
      },
    ],
  },
  de: {
    signatureEyebrow: 'Wahrzeichen von Dalaman',
    signatureTitle: 'Baden, Thermalwasser & Sonnenuntergänge',
    signatureSubtitle:
      'Direkt in Dalaman liegen zwei echte Publikumslieblinge: der weite Stadtstrand unter landenden Flugzeugen und der warme Schwefelfluss, der vor allem im Herbst und Winter begeistert.',
    kayacik: {
      badge: 'Städtischer Hauptstrand',
      title: 'Kayacık-Strand (Kayacık Plajı)',
      meta: '10 km ab Zentrum • Eintritt & Parken frei',
      summary:
        'Dalamans weiter Gemeinde-Strand direkt an der Landebahn. Hier steht das I ❤️ DALAMAN-Monument; abends trifft man sich zu weiten Sonnenuntergängen, frischer Brise und Flugzeug-Spotting direkt über dem Kopf.',
      bullets: [
        'Offenes Meer, Strandschaukeln und beliebte Sonnenuntergangs-Kulisse',
        'Günstiges Gemeindecafé (Dalaman Belediyesi), Duschen, Toiletten, Umkleiden und Spielplatz',
        'Lebhafter Abendtreff der Einheimischen ohne abgesperrte Hotelmeile',
      ],
      pageBtn: 'Kayacık-Strand Guide',
      mapsBtn: 'Google Maps',
    },
    kukurt: {
      badge: 'Winter- & Nebensaison-Hit',
      title: 'Schwefelquellen Kapıkargın Kükürt',
      meta: '5 km ab DLM • Beste Zeit: Okt – Mai (+27–28 °C)',
      summary:
        'Dalamans fließender Schwefelfluss mit konstanten +27–28 °C und mineralischem Heilschlamm. Im Hochsommer wirkt 28 °C warmes Wasser unscheinbar, doch von Oktober bis Mai ist das Bad unter freiem Himmel ein Genuss. Mit 42-Hektar-Gemeindepark, Caravan-Plätzen, Naturbereich und dem benachbarten Therme Maris.',
      bullets: [
        '17 Mineralstoffe (u. a. Schwefel, Selen, Kalzium) — geschätzt bei Haut- und Gelenkproblemen',
        'Asphaltierte Zufahrt nur 10 Min. ab Flughafen DLM — ideal vor dem Abflug oder nach Ankunft',
        'Gemeinderestaurant, Umkleiden, Duschen, Picknickwiesen und Wohnmobil-Stellplätze',
      ],
      tip: 'Tipp: Silberschmuck unbedingt ablegen (läuft durch Schwefel schwarz an) und alte Badekleidung wählen.',
      pageBtn: 'Kükürt-Seite + Video',
      spaBtn: 'Thermen & Spa-Guide',
      mapsBtn: 'Google Maps',
    },
    kukurtVideo: {
      badge: 'Video vor Ort • Kapıkargın Kükürt',
      title: 'Der warme Kükürt-Schwefelfluss im Video',
      subtitle:
        'Echte Aufnahmen aus der Anlage Kapıkargın Kükürt Kaplıcası: der türkisfarbene Thermalfluss, Stege und die entspannte Winterbade-Atmosphäre.',
      watchOnYoutube: 'Auf YouTube ansehen',
      playLabel: 'Kükürt-Video abspielen',
      streamNote: 'Wird erst beim Klick datensparsam von YouTube geladen.',
    },
    dalamanKart: {
      badge: 'Tipp für Residenten',
      title: 'Dalaman Kart — Rabatte am Strand und in Kükürt',
      description:
        'Wer dauerhaft mit Wohnsitz in Dalaman lebt, kann bei der Stadtverwaltung (Dalaman Belediyesi) die Einwohnerkarte Dalaman Kart beantragen und erhält in kommunalen Betrieben vergünstigte Preise.',
      spotsNote: 'Gilt u. a. in Einrichtungen von Dalaman Belediyesi: Kayacık-Strandcafé, Kükürt-Thermen sowie Sarsala und Kille.',
    },
    natureEyebrow: 'Natur im Landkreis Dalaman',
    natureTitle: 'Flüsse, Schluchten, Seen & Buchten der Umgebung',
    natureSubtitle:
      'Auch jenseits des Stadtzentrums bietet der eigene Landkreis Dalaman viel Abwechslung — von Wildwasser-Schluchten über kühle Sommerwasserfälle bis zu stillen Pinienbuchten.',
    natureSpots: [
      {
        badge: 'Fluss & Schlucht • Rafting',
        title: 'Dalaman-Fluss (Dalaman Çayı) & Akköprü-Schlucht',
        meta: 'Historische Akköprü-Brücke • 12 km Rafting (Grad 3–4)',
        description:
          'Der 229 km lange Gebirgsfluss, der der Stadt ihren Namen gab — mit einer der besten Wildwasser-Strecken der Türkei bei Akköprü.',
        internalHref: '/dalaman/sight/river',
        internalLabel: 'Über den Dalaman-Fluss',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.9510,28.9191',
        mapsLabel: 'Akköprü auf Karte',
      },
      {
        badge: 'Tal- & Thermenbach',
        title: 'Fluss Tersakan (Tersakan Çayı)',
        meta: 'Dalaman-Ebene • Nahe Kükürt & Zitrusgärten',
        description:
          'Zweite wichtige Wasserader Dalamans: fließt durch die Zitrushaine, vorbei am Flughafen und an den Kapıkargın-Quellen Richtung Küste.',
        internalHref: '/canyons-rivers',
        internalLabel: 'Schluchten & Flüsse',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Tersakan+Cayi+Dalaman',
        mapsLabel: 'Google Maps',
      },
      {
        badge: 'Bergschlucht & Wasserfall',
        title: 'Wasserfall & Schlucht Gürleyk (Gürleyk Şelalesi)',
        meta: '~28 km landeinwärts • Sommerfrische',
        description:
          'Kühler Gebirgsbach mit smaragdgrünen Naturbecken im Bergdorf Gürleyk (Kreis Dalaman) — ideal als Erfrischung an heißen Sommertagen.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gurleyk+Selalesi+Dalaman',
        mapsLabel: 'Google Maps',
      },
      {
        badge: 'Waldschlucht & Bäche',
        title: 'Akkaya / Gizli Vadi (Verstecktes Tal)',
        meta: 'Kreis Dalaman • Kiefern-Canyon',
        description:
          'Grüne Felsschlucht mit Waldbächen, Wander- und Reitwegen sowie dem beliebten Waldrestaurant Akkaya.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Akkaya+Restaurant+Dalaman',
        mapsLabel: 'Google Maps',
      },
      {
        badge: 'Küstenseen',
        title: 'Seen Kocagöl & Kargın Gölü',
        meta: 'Kapıkargın • Unterwasser-Quellen',
        description:
          'Schilfgesäumte Seen nahe Kükürt mit mineralhaltigen Bodenquellen — ruhig für Kajakfahrten und Naturspaziergänge.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kocagol+Dalaman',
        mapsLabel: 'Google Maps',
      },
      {
        badge: 'Buchten & Karstquellen',
        title: 'Sarsala-Bucht, Kille-Bucht & Bergquellen',
        meta: '16–18 km südlich • Yachten & Schnorcheln',
        description:
          'Serpentinen führen zu den türkisfarbenen Pinienbuchten Sarsala und Kille; in Dörfern wie Şerefler und Kızılkaya sprudeln klare Karstquellen.',
        internalHref: '/dalaman/beach/Sarsala',
        internalLabel: 'Sarsala-Bucht',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.6627,28.8518',
        mapsLabel: 'Sarsala auf Karte',
      },
    ],
    diningEyebrow: 'Essen & Treffen in Dalaman',
    diningTitle: 'Bewährte Lokale und Treffpunkte in der Stadt',
    diningSubtitle:
      'Drei verlässliche Adressen ohne Touristenaufschlag: vom berühmten „Gefängnis-Café“ über den zentralen Coffee-Meeting-Point bis zum Abendessen direkt am Meer.',
    gastronomyLinkLabel: 'Kulinarik-Guide der Küste',
    diningSpots: [
      {
        badge: 'Dalamans Kult-Tipp • Essen',
        badgeTone: 'amber',
        title: '„Gefängnis-Café“ — DAC Cafe & Restaurant',
        address: 'Altıntaş Mah., Gazi Bulvarı No:175, Dalaman',
        description:
          'Die öffentliche Sozial- und Ausbildungsstätte des offenen Strafvollzugs (İşyurtları) ist berühmt für reichhaltiges Frühstück, Grillgerichte, Pide und Suppen zu sehr fairen Preisen, einen großen Garten mit Spielplatz sowie einen Hofladen mit Fleisch, Käse und Backwaren.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=DAC+Cafe+Restaurant+Dalaman',
        mapsLabel: 'Google Maps',
      },
      {
        badge: 'Meeting Point • Kaffee',
        badgeTone: 'cyan',
        title: 'G’10 Coffee',
        address: 'Ege Mah., Mehmet Akif Ersoy Cad. No:22/A, Dalaman',
        description:
          'Modernes Café mit Specialty Coffee, kalten Drinks und Desserts — ein idealer, leicht auffindbarer Meeting Point im Zentrum von Dalaman für Treffen unter Reisenden und Freunden.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=G10+Coffee+Dalaman',
        mapsLabel: 'Google Maps',
      },
      {
        badge: 'Sonnenuntergang • Dalaman Kart',
        badgeTone: 'emerald',
        title: 'Gemeinde-Café am Kayacık-Strand',
        address: 'Kayacık Sahili, Dalaman Belediyesi',
        description:
          'Günstiger Tee, Gözleme und Abendessen direkt am Meer (mit Rabatt über Dalaman Kart), während Flugzeuge tief über die Bucht einschweben.',
        internalHref: '/dalaman/beach/Kayacik',
        internalLabel: 'Kayacık-Strand',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kayacik+Plaji+Dalaman',
        mapsLabel: 'Google Maps',
      },
    ],
    cityLifeEyebrow: 'Stadtlogistik & Ausflüge',
    cityLifeTitle: 'Wochenmarkt, Bahnhöfe, Souvenirs & Reise-Basics',
    cityLifeSubtitle:
      'Alles Praktische im Radius von zehn Minuten rund um Dalaman und den Flughafen DLM.',
    cityLifeCards: [
      {
        icon: 'market',
        title: 'Donnerstagsmarkt Dalaman (Perşembe Pazarı)',
        scheduleOrMeta: 'Jeden Donnerstag • 08:00–18:00',
        description:
          'Überdachter Bauernmarkt 10 Min. ab DLM: Granatäpfel, Zitrusfrüchte, Käse, Oliven, Gewürze und Baumwolltextilien zu lokalen TRY-Preisen.',
        href: '/markets-crafts',
        hrefLabel: 'Alle Märkte der Region',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.7672,28.8003',
        mapsLabel: 'Markt auf Karte',
      },
      {
        icon: 'bus',
        title: 'Busbahnhof Dalaman (Otogar)',
        scheduleOrMeta: 'Fernbusse & Dolmuş-Linien',
        description:
          'Zentraler Verkehrsknoten für Fernbusse durch die Türkei sowie häufige Dolmuş-Minibusse nach Ortaca, Göcek und Fethiye.',
        href: '/dalaman/transport',
        hrefLabel: 'Transport in Dalaman',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.7646,28.8028',
        mapsLabel: 'Otogar auf Karte',
      },
      {
        icon: 'train',
        title: 'Historischer Bahnhof ohne Gleise',
        scheduleOrMeta: 'Ege Mah., Enver Özdemir Cad. • TİGEM-Gelände',
        description:
          'Kuriosität von 1905–1908: Der ägyptische Khedive bestellte ein Jagdschloss, doch kamen Bahnhofspläne aus Alexandria. Im Zentrum auf dem palmengesäumten TİGEM-Gelände — Außenbesichtigung nach Anmeldung an der Pforte kostenlos.',
        href: '/dalaman/sight/railstation',
        hrefLabel: 'Geschichte & Lage lesen',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Dalaman+TIGEM+Tren+Gari',
        mapsLabel: 'Bahnhof auf Karte',
      },
      {
        icon: 'gift',
        title: 'Souvenirs & Mitbringsel vor dem Abflug (DLM)',
        scheduleOrMeta: '3–4x günstiger als am Flughafen',
        description:
          'Große Basare gibt es eher in Göcek oder Fethiye (Paspatur), doch für kulinarische Geschenke lohnt Dalaman: Gewürze & Lokum an der Atatürk Cad., Hofladen DAC („Gefängnis-Café“), Donnerstagsmarkt (Pinienhonig, Granatapfelsirup) sowie Migros/CarrefourSA. Gläser >100 ml ins Aufgabegepäck!',
        href: '/markets-crafts',
        hrefLabel: 'Alle Märkte der Region',
      },
      {
        icon: 'plane',
        title: 'Flughafen DLM, Shuttles & Winter-Mietwagen',
        scheduleOrMeta: '6 km ab Zentrum • Havaş & Muttaş',
        description:
          'Terminals, Shuttle-Zeiten, Taxitarife und besonders günstige Winter-Mietwagen ohne Kaution direkt am Gate.',
        href: '/articles/airport-dalaman',
        hrefLabel: 'DLM-Flughafen-Guide',
      },
      {
        icon: 'compass',
        title: 'Wandern & Spickzettel (Geld, eSIM, FPV, Türkisch)',
        scheduleOrMeta: 'Okt–Mai ideale Wanderbedingungen',
        description:
          'Wanderrouten ohne Sommerhitze, eSIM-Regeln, SHGM-FPV-Drohnenregeln und kompakter Türkisch-Sprachführer.',
        href: '/articles/turkish-phrasebook',
        hrefLabel: 'Türkisch-Sprachführer',
      },
    ],
  },
  tr: {
    signatureEyebrow: 'Dalaman’ın İmzası',
    signatureTitle: 'Deniz, Sıcak Kükürt ve Gün Batımı Noktaları',
    signatureSubtitle:
      'Dalaman’ın kendi sınırları içinde yılın farklı dönemlerinde öne çıkan iki temel durak vardır: inişe geçen uçakların altında gün batımı izlenen Kayacık Plajı ve asıl serin aylarda parlayan sıcak Kükürt nehri.',
    kayacik: {
      badge: 'Belediye Halk Plajı',
      title: 'Kayacık Plajı',
      meta: 'Merkeze 10 km • Giriş ve otopark ücretsiz',
      summary:
        'Havalimanı pistinin yanında uzanan geniş kum-çakıl halk plajı. Meşhur I ❤️ DALAMAN yazısı buradadır; akşamüstü esinti eşliğinde gün batımı izlemek ve baş üzerinden alçaktan geçen uçakları fotoğraflamak için idealdir.',
      bullets: [
        'Açık deniz, sahil salıncakları ve gün batımı fotoğraf noktaları',
        'Ekonomik Dalaman Belediyesi kafeteryası, duşlar, tuvalet, soyunma kabinleri ve çocuk parkı',
        'Akşamları yerel halkla iç içe, samimi bir sahil atmosferi',
      ],
      pageBtn: 'Kayacık Plajı Sayfası',
      mapsBtn: 'Haritada Aç',
    },
    kukurt: {
      badge: 'Kış ve Ara Sezon Yıldızı',
      title: 'Kapıkargın Kükürt Kaplıcası',
      meta: 'DLM’ye 5 km • En İyi Sezon: Ekim – Mayıs (+27–28 °C)',
      summary:
        'Yıl boyu +27–28 °C sıcaklıkta akan 17 mineralli turkuaz kükürt suyu ve dibindeki şifalı çamuruyla Dalaman’ın doğal hazinesi. Yaz sıcağında +28 °C sıradan gelse de Ekim–Mayıs arası serin havada yüzmek eşsizdir. Belediye parkı, karavan alanı, doğal bölümler ve yanında Therme Maris yer alır.',
      bullets: [
        'Kükürt, selenyum ve kalsiyum dahil 17 mineral — cilt ve eklem sağlığı için tercih edilir',
        'DLM’ye 10 dakika asfalt yol — uçuş öncesi veya sonrası uğramak çok kolaydır',
        'Belediye restoranı, duşlar, piknik alanları ve karavan parkı mevcuttur',
      ],
      tip: 'İpucu: Suya girmeden gümüş takılarınızı çıkarın (anında kararır) ve eski bir mayo giyin.',
      pageBtn: 'Kükürt Sayfası + Video',
      spaBtn: 'Bölge Kaplıca Rehberi',
      mapsBtn: 'Haritada Aç',
    },
    kukurtVideo: {
      badge: 'Yerinden Video • Kapıkargın Kükürt',
      title: 'Kapıkargın Kükürt Kaplıcası ve Sıcak Su Akıntısı',
      subtitle:
        'Tesisin gerçek görüntüleri: turkuaz kükürtlü akan su, giriş merdivenleri ve özellikle kış aylarındaki keyifli atmosfer.',
      watchOnYoutube: 'YouTube’da Aç',
      playLabel: 'Kükürt videosunu oynat',
      streamNote: 'Sayfayı yavaşlatmamak için video yalnızca tıkladığınızda yüklenir.',
    },
    dalamanKart: {
      badge: 'İlçe Sakinlerine İpucu',
      title: 'Dalaman Kart — Belediye Plajlarında ve Kükürt’te İndirim',
      description:
        'Dalaman’da ikamet ediyorsanız Dalaman Belediyesi’nden Dalaman Kart çıkarabilirsiniz. Kart sahipleri belediyeye ait sosyal tesislerde indirimli tarifelerden yararlanır.',
      spotsNote: 'Geçerli olduğu tesisler: Kayacık Plajı kafeteryası, Kapıkargın Kükürt Kaplıcası, Sarsala ve Kille.',
    },
    natureEyebrow: 'Merkez Dışındaki Doğa',
    natureTitle: 'Dalaman İlçesinin Çayları, Kanyonları, Gölleri ve Koyları',
    natureSubtitle:
      'Komşu Dalyan veya Fethiye’ye geçmeden doğrudan Dalaman sınırları içinde de rafting kanyonu, yaz sıcağında serinleten şelale, sakin göller ve çam ormanlı koylar bulunur.',
    natureSpots: [
      {
        badge: 'Nehir ve Kanyon • Rafting',
        title: 'Dalaman Çayı ve Akköprü Kanyonu',
        meta: 'Tarihi Akköprü • 12 km (3–4. Derece) Rafting',
        description:
          'İlçeye adını veren 229 km’lik dağ nehri. Yukarı havzadaki Akköprü kanyonu Türkiye’nin en heyecanlı rafting parkurlarından birini sunar.',
        internalHref: '/dalaman/sight/river',
        internalLabel: 'Dalaman Çayı Rehberi',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.9510,28.9191',
        mapsLabel: 'Akköprü Haritası',
      },
      {
        badge: 'Ova ve Kaynak Çayı',
        title: 'Tersakan Çayı',
        meta: 'Dalaman Ovası • Havalimanı ve Kükürt Hattı',
        description:
          'Narenciye bahçelerini, havalimanı ovasını ve Kapıkargın termal bölgesini besleyerek kıyıya uzanan Dalaman’ın önemli su arteri.',
        internalHref: '/canyons-rivers',
        internalLabel: 'Kanyonlar ve Nehirler',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Tersakan+Cayi+Dalaman',
        mapsLabel: 'Haritada Aç',
      },
      {
        badge: 'Dağ Kanyonu ve Şelale',
        title: 'Gürleyk Şelalesi ve Kanyonu',
        meta: 'Merkezden ~28 km • Yaz Sıcaklarında Serin Kaçış',
        description:
          'Dalaman’ın Gürleyk mahallesinde buz gibi dağ suları ve zümrüt kaya havuzlarıyla yaz aylarının en ferah doğa rotası.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gurleyk+Selalesi+Dalaman',
        mapsLabel: 'Haritada Aç',
      },
      {
        badge: 'Çam Vadisi ve Dereler',
        title: 'Akkaya / Gizli Vadi',
        meta: 'Dalaman Sınırları • Orman Kanyonu',
        description:
          'Çam ormanları arasında yürüyüş parkurları, dereler, at binme ve vadi içindeki meşhur Akkaya restoranıyla sakin bir keşif alanı.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Akkaya+Restaurant+Dalaman',
        mapsLabel: 'Haritada Aç',
      },
      {
        badge: 'Kıyı Gölleri',
        title: 'Kocagöl ve Kargın Gölü',
        meta: 'Kapıkargın • Tabandan Kaynak Suları',
        description:
          'Kükürt çevresinde sazlıklarla çevrili, yeraltı sularıyla beslenen sakin göller; kano ve doğa yürüyüşü için idealdir.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kocagol+Dalaman',
        mapsLabel: 'Haritada Aç',
      },
      {
        badge: 'Dalaman Koyları ve Pınarlar',
        title: 'Sarsala Koyu, Kille Koyu ve Köy Pınarları',
        meta: 'Güneyde 16–18 km • Yatlar ve Şnorkel',
        description:
          'Güneyde orman yolları Sarsala ve bakir Kille koylarına iner; Şerefler ve Kızılkaya gibi kırsal mahallelerde ise doğal dağ pınarları bulunur.',
        internalHref: '/dalaman/beach/Sarsala',
        internalLabel: 'Sarsala Koyu',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.6627,28.8518',
        mapsLabel: 'Sarsala Haritası',
      },
    ],
    diningEyebrow: 'Şehirde Yeme-İçme ve Buluşma',
    diningTitle: 'Dalaman Merkezde Güvenilir Adresler',
    diningSubtitle:
      'Turistik fiyatlardan uzak, doğrudan Dalamanlıların tercih ettiği üç gerçek durak: meşhur «Cezaevi» tesisi, merkezdeki buluşma kafesi G’10 ve Kayacık sahili.',
    gastronomyLinkLabel: 'Bölge Gastronomi Rehberi',
    diningSpots: [
      {
        badge: 'Dalaman Efsanesi • Restoran',
        badgeTone: 'amber',
        title: 'DAC Cafe & Restaurant (Açık Cezaevi Sosyal Tesisi)',
        address: 'Altıntaş Mah., Gazi Bulvarı No:175, Dalaman',
        description:
          'Adalet Bakanlığı İşyurtları Kurumu’na bağlı olarak işletilen ve halk arasında çok sevilen tesis: serpme kahvaltı, ızgara, pide ve çorbalarıyla hem lezzetli hem hesaplıdır. Çocuk parklı geniş bahçesinin yanında taze et, süt ürünleri ve unlu mamuller satılan mağazası da bulunur.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=DAC+Cafe+Restaurant+Dalaman',
        mapsLabel: 'Haritada Aç',
      },
      {
        badge: 'Meeting Point • Kahve ve Buluşma',
        badgeTone: 'cyan',
        title: 'G’10 Coffee',
        address: 'Ege Mah., Mehmet Akif Ersoy Cad. No:22/A, Dalaman',
        description:
          'Nitelikli kahveleri, soğuk içecekleri ve tatlılarıyla Dalaman merkezde herkesin kolayca bulabileceği modern bir buluşma noktası (meeting point). Yola çıkmadan veya uçuş öncesi arkadaşlarla buluşmak için idealdir.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=G10+Coffee+Dalaman',
        mapsLabel: 'Haritada Aç',
      },
      {
        badge: 'Gün Batımı • Dalaman Kart',
        badgeTone: 'emerald',
        title: 'Kayacık Belediye Kafeteryası',
        address: 'Kayacık Sahili, Dalaman Belediyesi',
        description:
          'Denize sıfır masalarda uygun fiyatlı çay, kahve, gözleme ve akşam yemeği (Dalaman Kart sahiplerine ek indirimle) eşliğinde uçakların ve gün batımının keyfini çıkarın.',
        internalHref: '/dalaman/beach/Kayacik',
        internalLabel: 'Kayacık Plajı',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kayacik+Plaji+Dalaman',
        mapsLabel: 'Haritada Aç',
      },
    ],
    cityLifeEyebrow: 'Şehir Pratiği ve Bağlantılar',
    cityLifeTitle: 'Pazar Günü, Otogar, Gar ve Uçuş Öncesi Duraklar',
    cityLifeSubtitle:
      'Havalimanına 10 dakika mesafedeki tüm günlük pratik bağlantılar tek ekranda.',
    cityLifeCards: [
      {
        icon: 'market',
        title: 'Dalaman Perşembe Halk Pazarı',
        scheduleOrMeta: 'Her Perşembe • 08:00–18:00',
        description:
          'DLM’ye 10 dakika mesafedeki kapalı pazar yerinde taze nar, narenciye, köy peynirleri, zeytin ve baharatlar doğrudan üreticiden.',
        href: '/markets-crafts',
        hrefLabel: 'Tüm Bölge Pazarları',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.7672,28.8003',
        mapsLabel: 'Pazar Haritası',
      },
      {
        icon: 'bus',
        title: 'Dalaman Şehirlerarası Otogarı',
        scheduleOrMeta: 'Otobüs ve İlçe Dolmuşları',
        description:
          'Türkiye’nin dört bir yanına şehirlerarası otobüsler ve Ortaca, Göcek, Fethiye yönüne sık dolmuş seferleri.',
        href: '/dalaman/transport',
        hrefLabel: 'Dalaman Ulaşım Rehberi',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.7646,28.8028',
        mapsLabel: 'Otogar Haritası',
      },
      {
        icon: 'train',
        title: 'Rayları Olmayan Tarihi Tren Garı',
        scheduleOrMeta: 'Ege Mah., Enver Özdemir Cad. • TİGEM',
        description:
          'Mısır Hıdivi’nin av köşkü siparişi yerine İskenderiye gar projesinin yanlışlıkla gelmesiyle inşa edilen tarihi yapı. Dalaman merkezde TİGEM işletmesi içinde yer alır; girişteki güvenlik noktasına bilgi vererek bahçesini ücretsiz görebilirsiniz.',
        href: '/dalaman/sight/railstation',
        hrefLabel: 'Konum ve Hikaye',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Dalaman+TIGEM+Tren+Gari',
        mapsLabel: 'Gar Haritası',
      },
      {
        icon: 'gift',
        title: 'Uçuş Öncesi Hediyelik ve Yöresel Alışveriş',
        scheduleOrMeta: 'Havalimanına göre 3–4 kat ekonomik',
        description:
          'Büyük el sanatları çarşıları için 15 dk mesafedeki Göcek veya Fethiye Paspatur tercih edilse de uçuş öncesi lezzet hediyeleri Dalaman’da çok uygundur: Atatürk Cad. üzerindeki lokum/baharat dükkanları, DAC İşyurtları satış mağazası, Perşembe pazarı (çam balı, nar ekşisi) ve Migros/CarrefourSA. Sıvıları bagaja verin!',
        href: '/markets-crafts',
        hrefLabel: 'Pazarlar ve Çarşılar',
      },
      {
        icon: 'plane',
        title: 'DLM Havalimanı, Servisler ve Kışlık Araç',
        scheduleOrMeta: 'Merkeze 6 km • Havaş ve Muttaş',
        description:
          'Terminal bilgileri, uçuş saatlerine göre otobüsler, taksi tarifeleri ve kışın uygun fiyatlı araç kiralama.',
        href: '/articles/airport-dalaman',
        hrefLabel: 'DLM Havalimanı Rehberi',
      },
      {
        icon: 'compass',
        title: 'Trekking, Döviz, eSIM, Drone ve İfadeler',
        scheduleOrMeta: 'Ekim–Mayıs yürüyüş için ideal',
        description:
          'Sıcaksız doğa yürüyüş rotaları, döviz, eSIM kuralları, SHGM FPV drone mevzuatı ve misafirler için günlük Türkçe ifadeler.',
        href: '/articles/turkish-phrasebook',
        hrefLabel: 'Günlük Türkçe Rehberi',
      },
    ],
  },
};

const badgeToneClasses: Record<DiningCard['badgeTone'], string> = {
  amber: 'bg-amber-50 text-amber-800 border-amber-200/80',
  cyan: 'bg-cyan-50 text-cyan-800 border-cyan-200/80',
  emerald: 'bg-emerald-50 text-emerald-800 border-emerald-200/80',
};

function renderUtilityIcon(icon: UtilityLinkCard['icon']) {
  switch (icon) {
    case 'market':
      return <FaShoppingBasket size={17} />;
    case 'bus':
      return <FaBus size={17} />;
    case 'train':
      return <FaTrain size={17} />;
    case 'plane':
      return <FaPlane size={17} />;
    case 'gift':
      return <FaGift size={17} />;
    default:
      return <FaCompass size={17} />;
  }
}

export default function DalamanInsiderSections({ locale = 'ru' }: { locale?: string }) {
  const activeLoc: LocaleCode =
    locale === 'ru' || locale === 'en' || locale === 'de' || locale === 'tr' ? locale : 'en';
  const t = COPY[activeLoc];

  const localize = (path: string) => {
    if (!path || path === '#' || path.startsWith('http') || path.startsWith('tel:')) return path;
    const clean = path.startsWith('/') ? path : `/${path}`;
    return `/${activeLoc}${clean}`;
  };

  return (
    <div className="space-y-14 mb-16">
      {/* 1. Signature Dalaman Highlights: Kayacık Beach + Kükürt Thermal River, Video & Dalaman Kart */}
      <section className="space-y-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-cyan-600 mb-1">
            <FaUmbrellaBeach size={11} />
            <span>{t.signatureEyebrow}</span>
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-1.5">
            {t.signatureTitle}
          </h2>
          <p className="text-sm text-slate-600 font-medium max-w-3xl leading-relaxed">
            {t.signatureSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card 1: Kayacık Beach */}
          <article className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm flex flex-col">
            <div className="relative h-60 w-full overflow-hidden">
              <Image
                src="/api/images/locations/dalaman/beach/Kayacik/kayacik.jpg"
                alt={t.kayacik.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-600 text-white text-[11px] font-bold uppercase tracking-wider shadow">
                  <FaUmbrellaBeach size={11} />
                  <span>{t.kayacik.badge}</span>
                </span>
              </div>
              <div className="absolute bottom-3.5 left-4 right-4 text-white">
                <p className="text-xs font-bold text-cyan-200">{t.kayacik.meta}</p>
              </div>
            </div>
            <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
              <div className="space-y-3">
                <h3 className="text-xl font-extrabold text-slate-900 leading-snug">
                  {t.kayacik.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {t.kayacik.summary}
                </p>
                <ul className="space-y-1.5">
                  {t.kayacik.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                      <FaCheckCircle size={12} className="text-cyan-600 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <Link
                  href={localize('/dalaman/beach/Kayacik')}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 px-4 py-2.5 text-xs font-extrabold text-white transition-colors"
                >
                  <span>{t.kayacik.pageBtn}</span>
                  <FaChevronRight size={10} />
                </Link>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Kayacik+Plaji+Dalaman"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-sky-50 px-4 py-2.5 text-xs font-bold text-slate-700 transition-colors"
                >
                  <FaMapMarkerAlt size={11} className="text-rose-500" />
                  <span>{t.kayacik.mapsBtn}</span>
                  <FaExternalLinkAlt size={9} className="text-slate-400" />
                </a>
              </div>
            </div>
          </article>

          {/* Card 2: Kükürt Kapıkargın */}
          <article className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm flex flex-col">
            <div className="relative h-60 w-full overflow-hidden">
              <Image
                src="/api/images/locations/dalaman/todo/kukurt/kukurt3.jpg"
                alt={t.kukurt.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-600 text-white text-[11px] font-bold uppercase tracking-wider shadow">
                  <FaHotTub size={11} />
                  <span>{t.kukurt.badge}</span>
                </span>
              </div>
              <div className="absolute bottom-3.5 left-4 right-4 text-white">
                <p className="text-xs font-bold text-emerald-200">{t.kukurt.meta}</p>
              </div>
            </div>
            <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
              <div className="space-y-3">
                <h3 className="text-xl font-extrabold text-slate-900 leading-snug">
                  {t.kukurt.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {t.kukurt.summary}
                </p>
                <ul className="space-y-1.5">
                  {t.kukurt.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                      <FaCheckCircle size={12} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="rounded-xl bg-amber-50 border border-amber-200/70 px-3.5 py-2.5 text-xs font-semibold text-amber-900">
                  {t.kukurt.tip}
                </div>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <Link
                  href={localize('/dalaman/sight/kukurt')}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2.5 text-xs font-extrabold text-white transition-colors"
                >
                  <span>{t.kukurt.pageBtn}</span>
                  <FaChevronRight size={10} />
                </Link>
                <Link
                  href={localize('/thermal-spa')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-200 bg-cyan-50 hover:bg-cyan-100 px-3.5 py-2.5 text-xs font-bold text-cyan-800 transition-colors"
                >
                  <span>{t.kukurt.spaBtn}</span>
                </Link>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=36.7257,28.8131"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-sky-50 px-3.5 py-2.5 text-xs font-bold text-slate-700 transition-colors"
                >
                  <FaMapMarkerAlt size={11} className="text-rose-500" />
                  <span>{t.kukurt.mapsBtn}</span>
                  <FaExternalLinkAlt size={9} className="text-slate-400" />
                </a>
              </div>
            </div>
          </article>
        </div>

        {/* Embedded Kükürt Video */}
        <InlineYoutubeFacade
          youtubeId="1KjdJGlV_4M"
          title={t.kukurtVideo.title}
          subtitle={t.kukurtVideo.subtitle}
          channelName="Gezginle Keşfet"
          channelUrl="https://www.youtube.com/watch?v=1KjdJGlV_4M"
          badgeLabel={t.kukurtVideo.badge}
          watchOnYoutubeLabel={t.kukurtVideo.watchOnYoutube}
          playLabel={t.kukurtVideo.playLabel}
          streamNote={t.kukurtVideo.streamNote}
        />

        {/* Dalaman Kart Resident Discount Callout */}
        <div className="rounded-2xl bg-sky-50/80 border border-sky-200/80 p-5 sm:p-6 flex flex-col sm:flex-row items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-cyan-600 text-white flex items-center justify-center shrink-0 shadow-xs">
            <FaIdCard size={20} />
          </div>
          <div className="space-y-1.5">
            <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-cyan-700">
              {t.dalamanKart.badge}
            </span>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
              {t.dalamanKart.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {t.dalamanKart.description}
            </p>
            <p className="text-xs font-bold text-cyan-800 pt-0.5">
              {t.dalamanKart.spotsNote}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Rivers, Canyons, Waterfalls, Lakes & Coves of Dalaman */}
      <section className="space-y-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-600 mb-1">
            <FaMountain size={11} />
            <span>{t.natureEyebrow}</span>
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-1.5">
            {t.natureTitle}
          </h2>
          <p className="text-sm text-slate-600 font-medium max-w-3xl leading-relaxed">
            {t.natureSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {t.natureSpots.map((spot, idx) => (
            <article
              key={idx}
              className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex flex-col justify-between gap-4 hover:border-cyan-300 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-bold uppercase tracking-wider">
                    <FaWater size={9} />
                    <span>{spot.badge}</span>
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                  {spot.title}
                </h3>
                <p className="text-[11px] font-bold text-cyan-700">{spot.meta}</p>
                <p className="text-xs text-slate-600 leading-relaxed">{spot.description}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                {spot.internalHref && spot.internalLabel && (
                  <Link
                    href={localize(spot.internalHref)}
                    className="inline-flex items-center gap-1 rounded-lg bg-cyan-50 hover:bg-cyan-100 border border-cyan-200 px-2.5 py-1.5 text-[11px] font-bold text-cyan-800 transition-colors"
                  >
                    <span>{spot.internalLabel}</span>
                    <FaChevronRight size={9} />
                  </Link>
                )}
                <a
                  href={spot.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-50 hover:bg-sky-50 border border-slate-200 px-2.5 py-1.5 text-[11px] font-bold text-slate-700 transition-colors"
                >
                  <FaMapMarkerAlt size={10} className="text-rose-500" />
                  <span>{spot.mapsLabel}</span>
                  <FaExternalLinkAlt size={8} className="text-slate-400" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Dining & Meeting Points in Dalaman (3 verified places) */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-600 mb-1">
              <FaUtensils size={11} />
              <span>{t.diningEyebrow}</span>
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-1.5">
              {t.diningTitle}
            </h2>
            <p className="text-sm text-slate-600 font-medium max-w-3xl leading-relaxed">
              {t.diningSubtitle}
            </p>
          </div>
          <Link
            href={localize('/gastronomy')}
            className="text-cyan-600 font-bold text-xs hover:text-cyan-700 inline-flex items-center gap-1.5 uppercase tracking-wider shrink-0"
          >
            <span>{t.gastronomyLinkLabel}</span>
            <FaChevronRight size={10} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {t.diningSpots.map((spot, idx) => (
            <article
              key={idx}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between gap-4 hover:border-cyan-300 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full border text-[10px] font-extrabold uppercase tracking-wider ${badgeToneClasses[spot.badgeTone]}`}
                  >
                    {spot.badgeTone === 'cyan' ? <FaCoffee size={10} /> : <FaUtensils size={10} />}
                    <span>{spot.badge}</span>
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
                  {spot.title}
                </h3>
                <p className="text-[11px] font-semibold text-slate-500 flex items-center gap-1.5">
                  <FaMapMarkerAlt size={10} className="text-cyan-600 shrink-0" />
                  <span>{spot.address}</span>
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {spot.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-slate-100">
                {spot.internalHref && spot.internalLabel && (
                  <Link
                    href={localize(spot.internalHref)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 px-3.5 py-2 text-xs font-extrabold text-white transition-colors"
                  >
                    <span>{spot.internalLabel}</span>
                    <FaChevronRight size={9} />
                  </Link>
                )}
                {spot.mapsUrl && spot.mapsLabel && (
                  <a
                    href={spot.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-sky-50 px-3.5 py-2 text-xs font-bold text-slate-700 transition-colors"
                  >
                    <FaMapMarkerAlt size={10} className="text-rose-500" />
                    <span>{spot.mapsLabel}</span>
                    <FaExternalLinkAlt size={8} className="text-slate-400" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. City Logistics & Cross-Links */}
      <section className="space-y-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-sky-700 mb-1">
            <FaBus size={11} />
            <span>{t.cityLifeEyebrow}</span>
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-1.5">
            {t.cityLifeTitle}
          </h2>
          <p className="text-sm text-slate-600 font-medium max-w-3xl leading-relaxed">
            {t.cityLifeSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {t.cityLifeCards.map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex flex-col justify-between gap-4 hover:border-cyan-300 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center shrink-0">
                    {renderUtilityIcon(card.icon)}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-[11px] font-bold text-cyan-700">{card.scheduleOrMeta}</p>
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{card.description}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                <Link
                  href={localize(card.href)}
                  className="inline-flex items-center gap-1 rounded-lg bg-cyan-600 hover:bg-cyan-700 px-3 py-1.5 text-[11px] font-extrabold text-white transition-colors"
                >
                  <span>{card.hrefLabel}</span>
                  <FaChevronRight size={9} />
                </Link>
                {card.mapsUrl && card.mapsLabel && (
                  <a
                    href={card.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 hover:bg-sky-50 px-2.5 py-1.5 text-[11px] font-bold text-slate-700 transition-colors"
                  >
                    <FaMapMarkerAlt size={10} className="text-rose-500" />
                    <span>{card.mapsLabel}</span>
                    <FaExternalLinkAlt size={8} className="text-slate-400" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
