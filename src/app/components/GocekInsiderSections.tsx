"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaUmbrellaBeach,
  FaAnchor,
  FaShip,
  FaWater,
  FaUtensils,
  FaCoffee,
  FaShoppingBasket,
  FaBus,
  FaCar,
  FaPlane,
  FaMapMarkerAlt,
  FaChevronRight,
  FaExternalLinkAlt,
  FaCheckCircle,
  FaCompass,
} from 'react-icons/fa';

// SOURCE [06.12.2026]:
// 1. История (Каллимахе, йорюки / göç, хромовый порт 1930-х), Особая охраняемая природная зона с 1988 г., 6 марин и доставка супермаркетов на яхты — Wikitravel (URL: https://wikitravel.org/en/G%C3%B6cek), Wikivoyage (URL: https://en.wikivoyage.org/wiki/G%C3%B6cek), Türkiye Turizm Ansiklopedisi (URL: https://www.turkiyeturizmansiklopedisi.com).
// 2. Blue Point Beach (D-Resort Göcek, D-Marin) — компактный привозной белый песок, дорогой Day Pass / ограничения в пик, закрытие пляжного клуба на зимний сезон (ноябрь–апрель/май) — D-Resort Göcek (URL: https://www.dresortgocek.com) и Gocek Rentals (URL: https://www.gocekrentals.com).
// 3. Муниципальное кафе Fethiye Belediyesi Halk Evi (Göcek Kafe, Göcek Mah., İskele Sokak No:2, GPS 36.752887, 28.942236, с 08:00) и муниципальный пляж İnlice Halk Plajı — Fethiye Belediyesi (URL: https://www.fethiye.bel.tr) и Yandex Maps TR (URL: https://yandex.com.tr).
// 4. Бесплатный общественный пляж Göcek Halk Plajı (концепция Sıfır Atık / TÜÇEV) и водное такси на Göcek Adası (İncirli) — Muğla Postası / Anka Haber (URL: https://ankahaber.net).
// 5. Марины и экоконтроль Mavi Kart / DAU (D-Marin до 75 м, Port Azure 40–140 м / пирс 250 м, Skopea Marina, Marinturk Village Port & Exclusive, Club Marina, Belediye Marina) + плавучие супермаркеты Migros Deniz Market & CarrefourSA Mavi — D-Marin (URL: https://www.d-marin.com), Port Azure (URL: https://www.portazure.com), Migros & CarrefourSA (URL: https://www.carrefoursa.com).
// 6. Рестораны и кафе центра: Can Restaurant (Skopea Marina, Turgut Özal Cad.), West Cafe & Bistro (Çarşı Yolu Cad. No:24/A), Kebab Hospital Antep Sofrası (Turgut Özal / Çarşı Yolu Cad. No:55) — The Turquoise Collection (URL: https://www.theturquoisecollection.com) и Bulurum / Yandex Maps TR (URL: https://yandex.com.tr).
// 7. Воскресный рынок Göcek Kapalı Pazar Yeri (İnönü Bulvarı, GPS 36.75772, 28.94105, парковка Пн–Сб), платный туннель Göcek Tüneli и бесплатный перевал Göcek Rampası, остановка долмушей (GPS 36.7538, 28.9405), дикие бухты Ayten Koyu и Günlüklü — Mapcarta (URL: https://mapcarta.com) и Göcek Online (URL: https://www.gocekonline.com).

type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

interface BayMarineCard {
  badge: string;
  badgeIcon: 'water' | 'anchor' | 'ship';
  title: string;
  meta: string;
  description: string;
  internalHref: string;
  internalLabel: string;
  mapsUrl: string;
  mapsLabel: string;
}

interface DiningCard {
  badge: string;
  badgeTone: 'amber' | 'cyan' | 'emerald';
  title: string;
  address: string;
  description: string;
  mapsUrl: string;
  mapsLabel: string;
}

interface PracticalCard {
  title: string;
  scheduleOrMeta: string;
  description: string;
  href: string;
  hrefLabel: string;
  mapsUrl: string;
  mapsLabel: string;
  icon: 'market' | 'car' | 'bus' | 'compass';
}

interface GocekLocaleCopy {
  swimEyebrow: string;
  swimTitle: string;
  swimSubtitle: string;
  bluePoint: {
    badge: string;
    title: string;
    meta: string;
    summary: string;
    bullets: string[];
    winterTip: string;
    pageBtn: string;
    mapsBtn: string;
  };
  inlice: {
    badge: string;
    title: string;
    meta: string;
    summary: string;
    bullets: string[];
    tip: string;
    pageBtn: string;
    mapsBtn: string;
  };
  moreWaterCallout: {
    badge: string;
    title: string;
    description: string;
    note: string;
  };
  bayEyebrow: string;
  bayTitle: string;
  baySubtitle: string;
  bayCards: BayMarineCard[];
  diningEyebrow: string;
  diningTitle: string;
  diningSubtitle: string;
  gastronomyLinkLabel: string;
  diningSpots: DiningCard[];
  practicalEyebrow: string;
  practicalTitle: string;
  practicalSubtitle: string;
  practicalCards: PracticalCard[];
}

const COPY: Record<LocaleCode, GocekLocaleCopy> = {
  ru: {
    swimEyebrow: 'Честно про пляжи',
    swimTitle: 'Где на самом деле купаются в Гёджеке',
    swimSubtitle:
      'В центре берег почти целиком отдан яхтенным причалам, поэтому за песком и морем без яхты идут по двум главным сценариям — от компактного приватного пляжа у марины до бесплатного муниципального берега за городом.',
    bluePoint: {
      badge: 'Приватный пляж в центре',
      title: 'Blue Point Beach (D-Resort Göcek)',
      meta: 'Марина D-Marin • Привозной белый песок',
      summary:
        'Единственный песчаный пляж со светлым привозным песком прямо на краю города при пятизвёздочном отеле D-Resort. Береговая полоса очень компактная, поэтому летом вход для сторонних гостей стоит очень дорого, а в пик сезона внешний доступ часто закрывают ради постояльцев.',
      bullets: [
        'Закрытая безветренная лагуна, деревянные настилы, кабаны, полотенца и ресторан The Breeze у воды',
        'Дороже среднего именно из-за дефицита места на берегу и высокого класса отеля',
        'Перед визитом без проживания в отеле обязательно уточняйте на ресепшене доступность Day Pass',
      ],
      winterTip:
        'Зимний нюанс: с ноября по апрель пляжный клуб и обслуживание шезлонгов закрываются — в несезон люди нередко заходили погулять к воде бесплатно (без сервиса, по текущему режиму охраны марины и отеля).',
      pageBtn: 'Подробнее про D-Resort Beach',
      mapsBtn: 'На карте',
    },
    inlice: {
      badge: 'Главный бесплатный берег',
      title: 'Муниципальный пляж Инлидже (İnlice Halk Plajı)',
      meta: '5–6 км к востоку (без платного туннеля) • Пешком бесплатно',
      summary:
        'Главный общественный пляж, куда ездят сами жители Гёджека. Широкий берег с тёмным вулканическим песком и сосновой рощей находится уже по ту сторону города в сторону Фетхие, так что платный туннель проезжать не нужно.',
      bullets: [
        'Управляется муниципалитетом Фетхие (FEBAŞ): чисто, душевые, туалеты, кабинки и спасатели',
        'Недорогое муниципальное кафе прямо у пляжа и сосновая пикниковая зона (Mesire Alanı)',
        'Пешеходам вход свободный; за заезд на машине в сезон берут небольшой муниципальный сбор',
      ],
      tip: 'Совет: тёмный песок днём сильно греется, поэтому берите шлёпанцы; глубина у берега нарастает быстрее, чем в лагуне.',
      pageBtn: 'Страница пляжа Инлидже',
      mapsBtn: 'На карте',
    },
    moreWaterCallout: {
      badge: 'Ещё два варианта воды у города',
      title: 'Бесплатный Göcek Halk Plajı и водный шаттл на остров Гёджек',
      description:
        'Если ехать за город не хочется, в черте Гёджека работает обновлённый общественный пляж Göcek Halk Plajı с концепцией «Ноль отходов» (бесплатные зонтики, навесы, душ, туалет и недорогой киоск). Второй вариант — 10–15 минут на морском такси с центральной набережной до сосновой бухты Инджирли на острове Гёджек (Göcek Adası).',
      note: 'Важно про зиму: регулярные водные шаттлы на остров Гёджек ходят только в тёплый сезон (примерно с мая по октябрь), зимой добираются лишь на частной лодке.',
    },
    bayEyebrow: 'Море, бухты и флот',
    bayTitle: 'Залив, «12 островов» и шесть марин',
    baySubtitle:
      'Ради чего на самом деле едут в Гёджек: закрытый архипелаг с древними руинами под водой, стоянка океанских суперъяхт и плавучие супермаркеты прямо среди бухт.',
    bayCards: [
      {
        badge: 'Снорклинг и история',
        badgeIcon: 'water',
        title: 'Бухта Клеопатры (Hamam Koyu)',
        meta: '12 км по воде или 1,5–2 ч пешком от Сарсалы',
        description:
          'Сосновая бухта с полузатопленными каменными стенами и арками византийских бань. Вода ярко-бирюзовая, на берегу есть причалы и ресторанчики, но для входа в воду у камней обязательны аквашузы.',
        internalHref: '/gocek/beach/hamam',
        internalLabel: 'О бухте',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hamam+Koyu+Gocek',
        mapsLabel: 'На карте',
      },
      {
        badge: 'Символ залива',
        badgeIcon: 'water',
        title: 'Бухта Бедри Рахми (Taşyaka)',
        meta: '10 км по воде • Рисунок рыбы 1974 г. и гробницы',
        description:
          'В 1974 году турецкий художник Бедри Рахми Эюбоглу написал на прибрежном камне рыбу со спрятанными силуэтами шести других рыб. Над оливковой рощей видны ликийские гробницы, а внизу — яхтенные причалы ресторанов.',
        internalHref: '/gocek/beach/bedri',
        internalLabel: 'О бухте',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bedri+Rahmi+Koyu+Gocek',
        mapsLabel: 'На карте',
      },
      {
        badge: 'Руины и верфь',
        badgeIcon: 'water',
        title: 'Остров Терсане (Tersane Adası)',
        meta: '9 км по воде • Летняя и Зимняя гавани',
        description:
          'Самый крупный остров залива с защищённой от любых ветров Зимней гаванью. На берегу сохранились руины антично-османской верфи и каменные дома греческой деревни, оставленной в 1923 году (для прогулки нужны кроссовки).',
        internalHref: '/gocek/beach/tersane',
        internalLabel: 'Об острове',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Tersane+Adasi+Gocek',
        mapsLabel: 'На карте',
      },
      {
        badge: 'Для купания с детьми',
        badgeIcon: 'water',
        title: 'Острова Яссыджа (Yassıca Adaları)',
        meta: '7 км по воде • 5 островков и песчаная коса',
        description:
          'Необитаемый архипелаг без отелей и стационарных кафе: длинная песчаная коса образует тёплую мелкую лагуну, где легко переходить с острова на остров. В сезон к яхтам подплывают лодки со свежими гёзлеме.',
        internalHref: '/gocek/beach/yassica',
        internalLabel: 'Об островах',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Yassica+Adalari+Gocek',
        mapsLabel: 'На карте',
      },
      {
        badge: 'Суперъяхты и экоконтроль',
        badgeIcon: 'anchor',
        title: '6 марин на один небольшой городок',
        meta: 'D-Marin, Port Azure, Skopea, Marinturk x2, Club, Belediye',
        description:
          'В бухтах Гёджека швартуются яхты длиной до 75 м в D-Marin и до 140 м у 250-метрового пирса Port Azure; Skopea и Belediye Marina стоят прямо у центра, а Club Marina спрятана в соснах Бюнгюша. Сброс сточных вод строго запрещён цифровой системой Mavi Kart (DAU).',
        internalHref: '/yachting',
        internalLabel: 'Гид по яхтингу',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=D-Marin+Gocek',
        mapsLabel: 'На карте',
      },
      {
        badge: 'Фишка Гёджека',
        badgeIcon: 'ship',
        title: 'Плавучие супермаркеты и доставка на борт',
        meta: 'Migros Deniz Market • CarrefourSA Mavi',
        description:
          'Местная бытовая особенность, которую ценят все экипажи: городские Migros и CarrefourSA привозят заказы к пирсам марин, а летом по якорным стоянкам курсируют 40-метровый плавучий Migros Deniz Market и лодка CarrefourSA Mavi с обычными береговыми ценами.',
        internalHref: '/services/yacht-rental',
        internalLabel: 'Аренда яхт',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gocek+Marina',
        mapsLabel: 'На карте',
      },
    ],
    diningEyebrow: 'Еда и кофе без воды',
    diningTitle: 'Где поесть и выпить кофе: от муниципального кафе до марин',
    diningSubtitle:
      'В Гёджеке легко потратить половину бюджета за один ужин у суперъяхт, но в городе есть и муниципальное кафе под соснами с честными ценами, и проверенные заведения в Чарши.',
    gastronomyLinkLabel: 'Гастрономия региона',
    diningSpots: [
      {
        badge: 'Муниципальное кафе у воды',
        badgeTone: 'emerald',
        title: 'Fethiye Belediyesi Halk Evi (Göcek Kafe)',
        address: 'Göcek Mah., İskele Sokak No:2 (у воды под соснами, GPS: 36.7529, 28.9422)',
        description:
          'Социальное кафе муниципалитета Фетхие прямо у береговой линии, работает с ~08:00 в формате самообслуживания. Главная точка экономии в Гёджеке: недорогой чай, кофе, турецкие завтраки, тосты, пиде и свежая выпечка в окружении сосен — сюда ходят местные жители и яхтенные экипажи.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.752887,28.942236',
        mapsLabel: 'Точка на карте',
      },
      {
        badge: 'Морепродукты у причала',
        badgeTone: 'amber',
        title: 'Can Restaurant',
        address: 'Skopea Marina, Turgut Özal Cad.',
        description:
          'Многолетний фаворит яхтсменов на тенистой террасе у самой воды в марине Skopea. Известен свежим уловом Эгейского моря, большим выбором холодных и горячих мезе и фирменной рыбой, запечённой в соляной корке (Tuzda Balık).',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Can+Restaurant+Skopea+Marina+Gocek',
        mapsLabel: 'На карте',
      },
      {
        badge: 'Кофе, завтраки и ноутбук',
        badgeTone: 'cyan',
        title: 'West Cafe & Bistro',
        address: 'Göcek Mah., Çarşı Yolu Cad. No:24/A (у марины)',
        description:
          'Надёжное кафе-бистро с утра до позднего вечера на главной прогулочной линии у марин. Сюда идут за спешелти-кофе, круассанами и спокойным завтраком утром, удалённой работой днём и бокалом вина или коктейлем напротив мачт вечером.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=West+Cafe+Bistro+Gocek',
        mapsLabel: 'На карте',
      },
      {
        badge: 'Кебабная с 1999 года',
        badgeTone: 'amber',
        title: 'Kebab Hospital (Antep Sofrası)',
        address: 'Göcek Mah., Turgut Özal / Çarşı Yolu Cad. No:55',
        description:
          'Проверенный с 1999 года мясной ресторан газиантепской кухни прямо в центре рядом с мариной. Отличный выбор, если захотелось сделать паузу от дорогой рыбы и поесть кебабов на дровах, лахмаджун или пиде.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kebab+Hospital+Gocek',
        mapsLabel: 'На карте',
      },
    ],
    practicalEyebrow: 'Логистика и лайфхаки',
    practicalTitle: 'Практика Гёджека: рынок, туннель, транспорт и дикие бухты',
    practicalSubtitle:
      'Точные ориентиры по трассе D400, центральному паркингу и природным бухтам в радиусе 10–25 минут езды без аренды лодки.',
    practicalCards: [
      {
        title: 'Воскресный рынок (Göcek Pazar Alanı)',
        scheduleOrMeta: 'По воскресеньям 08:00–17:00 • Пн–Сб работает как парковка',
        description:
          'Крытая площадь на İnönü Bulvarı прямо за зданием муниципалитета (GPS: 36.7577, 28.9411). По воскресеньям — горный инжир, цитрусы, сыры, специи и хлопковый текстиль пештемаль по сельским ценам; с понедельника по субботу — самая удобная центральная парковка в 5 мин пешком до Кордона.',
        href: '/articles/markets-shopping',
        hrefLabel: 'Все рынки региона',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.75772,28.94105',
        mapsLabel: 'Площадь на карте',
        icon: 'market',
      },
      {
        title: 'Платный туннель Гёджек и бесплатный перевал',
        scheduleOrMeta: 'Трасса D400 между Даламаном и Гёджеком',
        description:
          'Туннель проезжается за минуту, но проезд платный (наличные не берут — только метка HGS на арендной машине или оплата банковской картой на терминале). Если не торопитесь, перед въездом есть съезд на старый бесплатный серпантин Göcek Rampası (+20–30 мин с панорамами сосен и залива).',
        href: '/gocek/transport',
        hrefLabel: 'Раздел транспорта',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gocek+Tuneli',
        mapsLabel: 'Туннель на карте',
        icon: 'car',
      },
      {
        title: 'Аэропорт DLM, шаттлы и остановка долмушей',
        scheduleOrMeta: '22 км до DLM (~20–25 мин) • Фетхие ~30 км',
        description:
          'Все шаттлы Havaş и MUTTAŞ между DLM и Фетхие останавливаются на трассе D400 на краю Гёджека. Локальные маршрутки в Фетхие и на муниципальный пляж Инлидже отходят от центральной остановки Göcek Dolmuş Durağı (GPS: 36.7538, 28.9405).',
        href: '/gocek/transport',
        hrefLabel: 'Как добраться',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.7538,28.9405',
        mapsLabel: 'Долмуши на карте',
        icon: 'bus',
      },
      {
        title: 'Дикие бухты на машине рядом (без лодки)',
        scheduleOrMeta: '10–25 минут от центра',
        description:
          'За тишиной без билетов и яхт едут в дикую бухту Ayten Koyu (Поруклу — бесплатный спуск, без кафе, грунтовка), в заповедный парк амбровых деревьев Günlüklü Koyu по пути к Фетхие или через сосновый полуостров Капыдаг в бухты Сарсала и Килле.',
        href: '/gocek/beaches',
        hrefLabel: 'Все пляжи и бухты',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ayten+Koyu+Gocek',
        mapsLabel: 'Ayten Koyu на карте',
        icon: 'compass',
      },
    ],
  },
  en: {
    swimEyebrow: 'Honest Beach Guide',
    swimTitle: 'Where People Actually Swim in Göcek',
    swimSubtitle:
      'Because yacht marinas occupy most of the town waterfront, locals and visitors rely on two primary land-based options plus free coastal alternatives just outside the docks.',
    bluePoint: {
      badge: 'Private Town Beach',
      title: 'Blue Point Beach (D-Resort Göcek)',
      meta: 'D-Marin waterfront • Imported white sand',
      summary:
        'The only sandy beach right next to central Göcek, belonging to the 5-star D-Resort. Because the shoreline is very compact with limited space, summer external day passes carry a steep price tag—and during peak July–August occupancy external access is often closed altogether.',
      bullets: [
        'Sheltered calm lagoon, timber decks, cabanas, towels and The Breeze beachside restaurant',
        'High entry fee reflects the scarce beach space and 5-star resort positioning',
        'Always call D-Resort reception before visiting if you are not a staying hotel guest',
      ],
      winterTip:
        'Winter note: from November to April the beach club and sunbed service shut down completely; outside season people have often walked near the shore free of charge (no facilities, subject to marina/hotel gate security).',
      pageBtn: 'D-Resort Beach Guide',
      mapsBtn: 'Maps',
    },
    inlice: {
      badge: 'Main Free Public Beach',
      title: 'İnlice Public Beach (İnlice Halk Plajı)',
      meta: '5–6 km east (no toll tunnel) • Free on foot',
      summary:
        'Göcek’s everyday local beach—a broad dark volcanic-sand bay backed by pine hills along the road toward Fethiye, so you never have to cross the toll tunnel.',
      bullets: [
        'Operated by Fethiye Municipality (FEBAŞ): clean showers, changing cabins, WC and lifeguards',
        'Budget municipal café on site plus a shaded pine picnic park (Mesire Alanı)',
        'Free entry for pedestrians and motorbikes; small municipal parking fee for cars in season',
      ],
      tip: 'Tip: dark volcanic sand gets very hot in midday sun—pack flip-flops, and keep an eye on kids as depth increases fairly quickly.',
      pageBtn: 'İnlice Beach Guide',
      mapsBtn: 'Maps',
    },
    moreWaterCallout: {
      badge: 'Two More Ways to Reach the Water',
      title: 'Free Göcek Halk Plajı & Water Taxi to Göcek Island',
      description:
        'Inside Göcek itself, the upgraded Zero-Waste public shoreline Göcek Halk Plajı provides free umbrellas, shade canopies, showers, WC and a reasonably priced municipal kiosk. Alternatively, water taxis run from central marina piers across the bay to pine-shaded İncirli Bay on Göcek Island in 10–15 minutes.',
      note: 'Winter note: scheduled water taxis to Göcek Island operate only in the warm season (roughly May–October); in winter a private boat is required.',
    },
    bayEyebrow: 'Gulf, 12 Islands & Fleet',
    bayTitle: 'The 12 Islands & Six Marinas',
    baySubtitle:
      'What truly defines Göcek: sheltered sailing bays with sunken Byzantine ruins, superyacht berths and floating supermarkets anchoring right among the coves.',
    bayCards: [
      {
        badge: 'Snorkeling & History',
        badgeIcon: 'water',
        title: 'Cleopatra’s Bath Bay (Hamam Koyu)',
        meta: '12 km by sea or 1.5–2 hr Lycian Way hike from Sarsala',
        description:
          'Pine-ringed turquoise cove with submerged Byzantine bathhouse walls right below the surface. Restaurant jetties welcome boats, though water shoes are essential around the submerged masonry.',
        internalHref: '/gocek/beach/hamam',
        internalLabel: 'View Cove',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hamam+Koyu+Gocek',
        mapsLabel: 'Maps',
      },
      {
        badge: 'Symbol of the Gulf',
        badgeIcon: 'water',
        title: 'Bedri Rahmi Bay (Taşyaka)',
        meta: '10 km by sea • 1974 fish mural & Lycian tombs',
        description:
          'Named after Turkish artist Bedri Rahmi Eyüboğlu, who painted a fish hiding six other animal silhouettes on a waterfront boulder in 1974. Lycian rock tombs sit on the olive-clad hillside above dockside tavernas.',
        internalHref: '/gocek/beach/bedri',
        internalLabel: 'View Cove',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bedri+Rahmi+Koyu+Gocek',
        mapsLabel: 'Maps',
      },
      {
        badge: 'Byzantine Shipyard',
        badgeIcon: 'water',
        title: 'Tersane Island (Tersane Adası)',
        meta: '9 km by sea • Summer & Winter harbours',
        description:
          'The largest island in the gulf, split into a deep wind-proof Winter Harbour and Summer Harbour. Explore ancient shipyard ruins and stone houses from the Greek village abandoned in 1923 (wear closed sneakers).',
        internalHref: '/gocek/beach/tersane',
        internalLabel: 'View Island',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Tersane+Adasi+Gocek',
        mapsLabel: 'Maps',
      },
      {
        badge: 'Shallow Lagoon',
        badgeIcon: 'water',
        title: 'Yassıca Islands (Yassıca Adaları)',
        meta: '7 km by sea • 5 uninhabited islets & sandbar',
        description:
          'Five tiny pine islets linked by a long sandy spit creating a calm, shallow natural swimming pool ideal for families. No permanent cafés—local boat vendors sell fresh gözleme pancakes in summer.',
        internalHref: '/gocek/beach/yassica',
        internalLabel: 'View Islands',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Yassica+Adalari+Gocek',
        mapsLabel: 'Maps',
      },
      {
        badge: 'Superyachts & Mavi Kart',
        badgeIcon: 'anchor',
        title: '6 Marinas Along One Small Town',
        meta: 'D-Marin, Port Azure, Skopea, Marinturk x2, Club, Belediye',
        description:
          'D-Marin hosts yachts up to 75 m while Port Azure’s single 250 m pier takes megayachts of 40–140 m; Skopea and Belediye sit in town center and Club Marina hides in pine-fringed Büngüş Bay. Waste discharge is strictly forbidden under the digital Mavi Kart (DAU) system.',
        internalHref: '/yachting',
        internalLabel: 'Yachting Guide',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=D-Marin+Gocek',
        mapsLabel: 'Maps',
      },
      {
        badge: 'Göcek Signature',
        badgeIcon: 'ship',
        title: 'Floating Supermarkets & Berth Delivery',
        meta: 'Migros Deniz Market • CarrefourSA Mavi',
        description:
          'Confirmed by Wikitravel and local chains: town branches of Migros and CarrefourSA deliver groceries straight to marina berths, while in summer the 40-meter floating Migros Deniz Market and CarrefourSA Mavi boat supply yachts out in the bays at regular supermarket prices.',
        internalHref: '/services/yacht-rental',
        internalLabel: 'Yacht Charter',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gocek+Marina',
        mapsLabel: 'Maps',
      },
    ],
    diningEyebrow: 'Where to Eat & Meet',
    diningTitle: 'Cafés & Restaurants: From Municipal Value to the Marinas',
    diningSubtitle:
      'Dining right beside superyachts comes at a premium, yet Göcek also hides a budget-friendly municipal waterfront café alongside long-standing town favorites.',
    gastronomyLinkLabel: 'Regional Gastronomy',
    diningSpots: [
      {
        badge: 'Municipal Seafront Café',
        badgeTone: 'emerald',
        title: 'Fethiye Belediyesi Halk Evi (Göcek Kafe)',
        address: 'Göcek Mah., İskele Sokak No:2 (pine garden on the sea, GPS: 36.7529, 28.9422)',
        description:
          'Self-service social facility run by Fethiye Municipality right on the seafront under mature pines, open from around 08:00. Easily the best-value stop in Göcek for Turkish tea, breakfast plates, toasties, pide and pastries alongside yacht crews and locals.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.752887,28.942236',
        mapsLabel: 'Pin on Maps',
      },
      {
        badge: 'Dockside Seafood',
        badgeTone: 'amber',
        title: 'Can Restaurant',
        address: 'Skopea Marina, Turgut Özal Cad.',
        description:
          'Long-standing sailors’ favorite with a shaded terrace right on the water inside Skopea Marina. Known for crisp Aegean mezes, fresh daily catch and signature salt-baked whole fish (Tuzda Balık).',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Can+Restaurant+Skopea+Marina+Gocek',
        mapsLabel: 'Maps',
      },
      {
        badge: 'Coffee & All-Day Bistro',
        badgeTone: 'cyan',
        title: 'West Cafe & Bistro',
        address: 'Göcek Mah., Çarşı Yolu Cad. No:24/A (near marinas)',
        description:
          'Reliable marina-front café from morning to late night: specialty coffee, croissants and breakfast spreads in the morning, laptop-friendly tables by day and cocktails overlooking the masts after dark.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=West+Cafe+Bistro+Gocek',
        mapsLabel: 'Maps',
      },
      {
        badge: 'Established 1999',
        badgeTone: 'amber',
        title: 'Kebab Hospital (Antep Sofrası)',
        address: 'Göcek Mah., Turgut Özal / Çarşı Yolu Cad. No:55',
        description:
          'Trusted Gaziantep wood-fired grill near the marina promenade since 1999. The local go-to when you want a break from pricey seafood and crave authentic kebabs, lahmacun or crisp pide.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kebab+Hospital+Gocek',
        mapsLabel: 'Maps',
      },
    ],
    practicalEyebrow: 'Logistics & Local Tips',
    practicalTitle: 'Markets, Tunnel Bypass, Transit & Drive-Up Coves',
    practicalSubtitle:
      'Key bearings along the D400, central parking and road-accessible pine bays 10–25 minutes away—no boat charter required.',
    practicalCards: [
      {
        title: 'Sunday Market (Göcek Pazar Alanı)',
        scheduleOrMeta: 'Sundays 08:00–17:00 • Mon–Sat central parking',
        description:
          'Covered market hall on İnönü Bulvarı just behind the town hall (GPS: 36.7577, 28.9411). Sundays bring orchard figs, valley citrus, cheeses and woven peştemal towels at rural prices; Monday–Saturday it doubles as the easiest central car park 5 minutes from the promenade.',
        href: '/articles/markets-shopping',
        hrefLabel: 'Regional Markets',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.75772,28.94105',
        mapsLabel: 'Pin on Maps',
        icon: 'market',
      },
      {
        title: 'Göcek Toll Tunnel & Free Mountain Pass',
        scheduleOrMeta: 'D400 Highway between Dalaman and Göcek',
        description:
          'The 1-minute tunnel requires HGS or bank card payment (no cash booth). If you are unhurried, turn off right before the toll gate onto the scenic old Göcek Rampası mountain road—free to drive and adds 20–30 minutes with gulf viewpoints.',
        href: '/gocek/transport',
        hrefLabel: 'Transport Guide',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gocek+Tuneli',
        mapsLabel: 'Tunnel Maps',
        icon: 'car',
      },
      {
        title: 'DLM Airport, Shuttles & Dolmuş Stop',
        scheduleOrMeta: '22 km from DLM (~20–25 min) • Fethiye ~30 km',
        description:
          'Havaş and MUTTAŞ airport shuttles heading between DLM and Fethiye stop on the D400 at Göcek. Local dolmuş minibuses to Fethiye and İnlice Beach leave frequently from central Göcek Dolmuş Durağı (GPS: 36.7538, 28.9405).',
        href: '/gocek/transport',
        hrefLabel: 'How to Get There',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.7538,28.9405',
        mapsLabel: 'Stop Maps',
        icon: 'bus',
      },
      {
        title: 'Drive-Up Wild Bays Nearby (No Boat)',
        scheduleOrMeta: '10–25 minutes by car',
        description:
          'For wild pine coastline without ticket gates or charters, drive the rough track down to free undeveloped Ayten Koyu (Poruklu), visit sweetgum-shaded Günlüklü Koyu toward Fethiye, or wind across Kapıdağ Peninsula to Sarsala and Kille bays.',
        href: '/gocek/beaches',
        hrefLabel: 'All Beaches & Coves',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ayten+Koyu+Gocek',
        mapsLabel: 'Ayten Koyu',
        icon: 'compass',
      },
    ],
  },
  de: {
    swimEyebrow: 'Ehrlicher Strand-Check',
    swimTitle: 'Wo man in Göcek wirklich baden geht',
    swimSubtitle:
      'Da Yachthäfen fast das gesamte Ortsufer einnehmen, teilen sich Einheimische und Gäste auf zwei klare Optionen an Land sowie zusätzliche Buchten per Boot.',
    bluePoint: {
      badge: 'Privatstrand im Zentrum',
      title: 'Blue Point Beach (D-Resort Göcek)',
      meta: 'D-Marin-Ufer • Importierter weißer Sand',
      summary:
        'Der einzige Sandstrand direkt am Ortsrand von Göcek beim 5-Sterne-Hotel D-Resort. Da die Strandfläche sehr klein und begehrt ist, kostet der Tagespass für externe Gäste im Sommer viel Geld — in der Hochsaison wird externer Zutritt oft ganz gestoppt.',
      bullets: [
        'Ruhige geschützte Lagune, Holzdecks, Cabanas, Handtücher und Strandrestaurant The Breeze',
        'Der hohe Eintrittspreis liegt schlicht am knappen Platz und am 5-Sterne-Niveau',
        'Ohne Hotelbuchung vorab immer an der Rezeption nach Day-Pass-Verfügbarkeit fragen',
      ],
      winterTip:
        'Winter-Hinweis: Von November bis April schließen Strandclub und Liegenservice komplett; in der Nebensaison konnten Besucher oft kostenlos ans Ufer spazieren (ohne Service, je nach Sicherheitsdienst von Marina/Hotel).',
      pageBtn: 'Infos zum D-Resort Beach',
      mapsBtn: 'Karte',
    },
    inlice: {
      badge: 'Wichtigster freier Strand',
      title: 'Gemeindestrand İnlice (İnlice Halk Plajı)',
      meta: '5–6 km östlich (ohne Mauttunnel) • Zu Fuß gratis',
      summary:
        'Der eigentliche Volksstrand für Göcek: ein breiter Streifen aus dunklem Vulkansand vor bewaldeten Hügeln Richtung Fethiye — erreichbar ganz ohne den kostenpflichtigen Tunnel.',
      bullets: [
        'Betrieben von der Stadtverwaltung Fethiye (FEBAŞ): saubere Duschen, Umkleiden, WC & Rettungsschwimmer',
        'Preiswertes Gemeindecafé direkt am Strand plus schattiger Pinien-Picknickpark (Mesire Alanı)',
        'Zu Fuß kostenlos; für Autos fällt in der Saison eine moderate kommunale Parkgebühr an',
      ],
      tip: 'Tipp: Der dunkle Sand heizt sich mittags stark auf — Badeschuhe einpacken; das Wasser wird relativ zügig tief.',
      pageBtn: 'Strandseite İnlice',
      mapsBtn: 'Karte',
    },
    moreWaterCallout: {
      badge: 'Zwei weitere Badeoptionen',
      title: 'Kostenloser Göcek Halk Plajı & Wassertaxi zur Insel Göcek',
      description:
        'Direkt in Göcek bietet der neugestaltete öffentliche Strand Göcek Halk Plajı („Zero Waste“) kostenlose Schirme, Schattendächer, Duschen, Toiletten und einen günstigen Kiosk. Alternativ fahren in der Saison alle 30–60 Min. Wassertaxis vom Zentrum in 10–15 Min. zur Kiefern-Bucht İncirli auf der Insel Göcek (Göcek Adası).',
      note: 'Winter-Hinweis: Reguläre Insel-Shuttles fahren nur in der warmen Saison (ca. Mai–Oktober); im Winter braucht man ein Privatboot.',
    },
    bayEyebrow: 'Golf, 12 Inseln & Flotte',
    bayTitle: 'Die 12 Inseln und sechs Marinas',
    baySubtitle:
      'Was Göcek wirklich ausmacht: geschützte Buchten mit versunkenen Ruinen, Liegeplätze für Megayachten und schwimmende Supermärkte mitten auf dem Wasser.',
    bayCards: [
      {
        badge: 'Schnorcheln & Geschichte',
        badgeIcon: 'water',
        title: 'Kleopatra-Bucht (Hamam Koyu)',
        meta: '12 km per Boot oder 1,5–2 Std. Wanderung ab Sarsala',
        description:
          'Kieferngesäumte türkisfarbene Bucht mit halb versunkenen Mauerresten byzantinischer Bäder. Stege und Restaurants liegen am Ufer; an den Unterwassersteinen empfehlen sich Badeschuhe.',
        internalHref: '/gocek/beach/hamam',
        internalLabel: 'Zur Bucht',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hamam+Koyu+Gocek',
        mapsLabel: 'Karte',
      },
      {
        badge: 'Wahrzeichen der Bucht',
        badgeIcon: 'water',
        title: 'Bedri-Rahmi-Bucht (Taşyaka)',
        meta: '10 km per Boot • Fisch-Felsbild 1974 & Gräber',
        description:
          'Benannt nach dem Maler Bedri Rahmi Eyüboğlu, der 1974 auf einen Küstenfelsen einen Fisch mit sechs versteckten Tiersilhouetten malte. Darüber liegen lykische Felsengräber, unten Stege mit Restaurants.',
        internalHref: '/gocek/beach/bedri',
        internalLabel: 'Zur Bucht',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bedri+Rahmi+Koyu+Gocek',
        mapsLabel: 'Karte',
      },
      {
        badge: 'Antike Werft',
        badgeIcon: 'water',
        title: 'Insel Tersane (Tersane Adası)',
        meta: '9 km per Boot • Sommer- & Winterhafen',
        description:
          'Größte Insel des Golfs mit tief eingeschnittenem, windgeschütztem Winterhafen. Zu sehen sind Ruinen einer historischen Werft sowie Steinhäuser des 1923 verlassenen griechischen Dorfes (feste Schuhe mitnehmen).',
        internalHref: '/gocek/beach/tersane',
        internalLabel: 'Zur Insel',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Tersane+Adasi+Gocek',
        mapsLabel: 'Karte',
      },
      {
        badge: 'Flache Lagune',
        badgeIcon: 'water',
        title: 'Yassıca-Inseln (Yassıca Adaları)',
        meta: '7 km per Boot • 5 kleine Inseln & Sandbank',
        description:
          'Unbewohnte Inselgruppe mit langer Sandzunge und warmem Flachwasserbecken — ideal für Familien. Es gibt keine festen Lokale; im Sommer verkaufen Boote frisch gebackene Gözleme direkt am Wasser.',
        internalHref: '/gocek/beach/yassica',
        internalLabel: 'Zu den Inseln',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Yassica+Adalari+Gocek',
        mapsLabel: 'Karte',
      },
      {
        badge: 'Superyachten & Mavi Kart',
        badgeIcon: 'anchor',
        title: '6 Marinas auf engstem Raum',
        meta: 'D-Marin, Port Azure, Skopea, Marinturk x2, Club, Belediye',
        description:
          'D-Marin nimmt Yachten bis 75 m auf, der 250-m-Steg von Port Azure sogar Megayachten bis 140 m; Skopea und Belediye liegen im Zentrum, Club Marina ruhig in der Büngüş-Bucht. Abwasserabgabe wird streng digital per Mavi Kart (DAU) kontrolliert.',
        internalHref: '/yachting',
        internalLabel: 'Yachting-Guide',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=D-Marin+Gocek',
        mapsLabel: 'Karte',
      },
      {
        badge: 'Besonderheit vor Ort',
        badgeIcon: 'ship',
        title: 'Schwimmende Supermärkte & Steg-Lieferung',
        meta: 'Migros Deniz Market • CarrefourSA Mavi',
        description:
          'Laut Wikitravel und Betreibern eine echte Spezialität Göceks: Ortsfilialen von Migros und CarrefourSA liefern direkt an die Marinastege, und im Sommer fahren der 40-m-Supermarkt Migros Deniz Market sowie CarrefourSA Mavi zu regulären Landpreisen die Buchten ab.',
        internalHref: '/services/yacht-rental',
        internalLabel: 'Yachtcharter',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gocek+Marina',
        mapsLabel: 'Karte',
      },
    ],
    diningEyebrow: 'Essen & Kaffee konkret',
    diningTitle: 'Vom Gemeindecafé unter Pinien bis zum Steg-Restaurant',
    diningSubtitle:
      'Direkt an den Superyachten zahlt man Aufpreis — doch nur wenige Schritte weiter locken ein extrem faires Gemeindecafé am Meer und bewährte Adressen im Çarşı.',
    gastronomyLinkLabel: 'Kulinarik der Region',
    diningSpots: [
      {
        badge: 'Gemeindecafé am Meer',
        badgeTone: 'emerald',
        title: 'Fethiye Belediyesi Halk Evi (Göcek Kafe)',
        address: 'Göcek Mah., İskele Sokak No:2 (direkt am Ufer unter Pinien, GPS: 36.7529, 28.9422)',
        description:
          'Selbstbedienungs-Treffpunkt der Stadtverwaltung Fethiye ab ca. 08:00 Uhr morgens. Die beste Sparadresse in Göcek für Tee, Frühstücksteller, Toast, Pide und Gebäck direkt am Wasser neben Einheimischen und Yachtcrews.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.752887,28.942236',
        mapsLabel: 'Karte',
      },
      {
        badge: 'Fisch direkt am Steg',
        badgeTone: 'amber',
        title: 'Can Restaurant',
        address: 'Skopea Marina, Turgut Özal Cad.',
        description:
          'Traditionsadresse für Segler mit schattiger Terrasse direkt am Wasser der Skopea Marina. Bekannt für frische Ägäis-Meze, Tagesfang und im Salzmantel gebackenen Fisch (Tuzda Balık).',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Can+Restaurant+Skopea+Marina+Gocek',
        mapsLabel: 'Karte',
      },
      {
        badge: 'Kaffee, Frühstück & Arbeit',
        badgeTone: 'cyan',
        title: 'West Cafe & Bistro',
        address: 'Göcek Mah., Çarşı Yolu Cad. No:24/A (bei den Marinas)',
        description:
          'Zuverlässiger Treffpunkt von früh bis spät direkt an der Marina-Linie: Specialty Coffee und Croissants am Morgen, angenehme Tische zum Arbeiten tagsüber und Drinks mit Blick auf die Masten am Abend.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=West+Cafe+Bistro+Gocek',
        mapsLabel: 'Karte',
      },
      {
        badge: 'Seit 1999 vor Ort',
        badgeTone: 'amber',
        title: 'Kebab Hospital (Antep Sofrası)',
        address: 'Göcek Mah., Turgut Özal / Çarşı Yolu Cad. No:55',
        description:
          'Seit 1999 bewährtes Holzofen-Grillhaus aus Gaziantep nahe der Promenade — ideal, wenn man Lust auf ehrliche Kebabs, Lahmacun und Pide statt hochpreisiger Fischmenüs hat.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kebab+Hospital+Gocek',
        mapsLabel: 'Karte',
      },
    ],
    practicalEyebrow: 'Logistik & Tipps',
    practicalTitle: 'Sonntagsmarkt, Tunnel-Umfahrung, Verkehr & Naturbuchten',
    practicalSubtitle:
      'Praktische Orientierung entlang der D400, beim Parken im Zentrum und für naturbelassene Buchten in 10–25 Autominuten ohne Boot.',
    practicalCards: [
      {
        title: 'Sonntagsmarkt (Göcek Pazar Alanı)',
        scheduleOrMeta: 'Sonntags 08:00–17:00 • Mo–Sa zentraler Parkplatz',
        description:
          'Überdachte Markthalle am İnönü Bulvarı hinter dem Rathaus (GPS: 36.7577, 28.9411). Sonntags gibt es Bergfeigen, Käse, Gewürze und Peştemal-Tücher zu Dorfpreisen; werktags dient die Halle als praktischster Zentralparkplatz 5 Gehminuten vom Kordon.',
        href: '/articles/markets-shopping',
        hrefLabel: 'Alle Wochenmärkte',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.75772,28.94105',
        mapsLabel: 'Karte',
        icon: 'market',
      },
      {
        title: 'Mauttunnel Göcek & kostenlose Passstraße',
        scheduleOrMeta: 'Schnellstraße D400 zwischen Dalaman und Göcek',
        description:
          'Der 1-Minuten-Tunnel kostet Maut (kein Bargeld — nur HGS-Transponder im Mietwagen oder Kartenzahlung). Wer 20–30 Minuten Zeit hat, biegt kurz vor dem Tunnel auf die kostenlose alte Panoramastraße Göcek Rampası ab.',
        href: '/gocek/transport',
        hrefLabel: 'Verkehrsinfos',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gocek+Tuneli',
        mapsLabel: 'Tunnel',
        icon: 'car',
      },
      {
        title: 'Flughafen DLM, Shuttles & Dolmuş-Halt',
        scheduleOrMeta: '22 km ab DLM (~20–25 Min.) • Fethiye ~30 km',
        description:
          'Havaş- und MUTTAŞ-Busse zwischen Flughafen Dalaman und Fethiye halten auf der D400 am Ortsrand. Lokale Dolmuş-Kleinbusse nach Fethiye und zum Strand İnlice starten am Göcek Dolmuş Durağı (GPS: 36.7538, 28.9405).',
        href: '/gocek/transport',
        hrefLabel: 'Anreise & Dolmuş',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.7538,28.9405',
        mapsLabel: 'Haltestelle',
        icon: 'bus',
      },
      {
        title: 'Naturbuchten per Auto in der Nähe',
        scheduleOrMeta: '10–25 Autominuten ab Zentrum',
        description:
          'Ohne Boot erreicht man über eine Schotterpiste die kostenlose unbebaute Ayten Koyu (Poruklu), den Amberbaum-Naturpark Günlüklü Koyu Richtung Fethiye sowie die Pinienbuchten Sarsala und Kille auf der Kapıdağ-Halbinsel.',
        href: '/gocek/beaches',
        hrefLabel: 'Alle Strände',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ayten+Koyu+Gocek',
        mapsLabel: 'Ayten Koyu',
        icon: 'compass',
      },
    ],
  },
  tr: {
    swimEyebrow: 'Gerçekçi Plaj Rehberi',
    swimTitle: 'Göcek’te Gerçekten Nerede Denize Girilir?',
    swimSubtitle:
      'Merkez kıyı şeridi neredeyse tamamen yat marinalarıyla kaplı olduğu için Göcek’te deniz keyfi tekne turları dışında başlıca iki kara seçeneği ve yakındaki ücretsiz halk plajlarıyla çözülür.',
    bluePoint: {
      badge: 'Merkezdeki Özel Plaj',
      title: 'Blue Point Beach (D-Resort Göcek)',
      meta: 'D-Marin kıyısı • İthal beyaz kum',
      summary:
        'Göcek merkezinin hemen kenarındaki tek kum plaj, beş yıldızlı D-Resort bünyesindedir. Kıyı şeridi çok dar ve kapasitesi sınırlı olduğu için yazın dışarıdan günlük giriş (Day Pass) oldukça pahalıdır; yoğun sezonda ise yalnızca otel misafirlerine ayrılabilmektedir.',
      bullets: [
        'Sakin ve korunaklı lagün, ahşap güneşlenme iskeleleri, kabanalar ve The Breeze restoran',
        'Yüksek giriş ücreti dar kıyı alanının ve üst segment otel konseptinin doğrudan sonucudur',
        'Otelde konaklamıyorsanız gitmeden önce mutlaka resepsiyondan günlük giriş durumunu teyit edin',
      ],
      winterTip:
        'Kış notu: Kasım–Nisan arasında plaj kulübü ve şezlong hizmeti tamamen kapanır; sezon dışında güvenlik/marina giriş düzenine bağlı olarak kıyıya ücretsiz yürüyüş için girilebildiği dönemler olmaktadır.',
      pageBtn: 'D-Resort Plaj Detayı',
      mapsBtn: 'Harita',
    },
    inlice: {
      badge: 'En Popüler Ücretsiz Sahil',
      title: 'İnlice Halk Plajı',
      meta: 'Merkeze 5–6 km (tünelsiz yol) • Yaya ücretsiz',
      summary:
        'Göcek halkının ve yerel ziyaretçilerin tercih ettiği asıl halka açık sahildir. Fethiye yönünde çam ormanlarıyla çevrili koyu volkanik kumlu bu plaja ulaşmak için ücretli Göcek Tüneli’nden geçmek gerekmez.',
      bullets: [
        'Fethiye Belediyesi (FEBAŞ) işletmesi: temiz duşlar, soyunma kabinleri, tuvalet ve cankurtaran',
        'Uygun fiyatlı belediye kafeteryası ve sahil arkasında gölgeli çam piknik alanı (Mesire Alanı)',
        'Yaya girişi ücretsizdir; sezonda araç otoparkı için mütevazı bir belediye ücreti alınır',
      ],
      tip: 'İpucu: Koyu kum öğle güneşinde çok ısınır, deniz terliği götürün; deniz kıyıda nispeten çabuk derinleşir.',
      pageBtn: 'İnlice Plajı Rehberi',
      mapsBtn: 'Harita',
    },
    moreWaterCallout: {
      badge: 'İki Alternatif Daha',
      title: 'Ücretsiz Göcek Halk Plajı ve Göcek Adası Deniz Taksisi',
      description:
        'Kasabadan çıkmak istemeyenler için merkez hattında Sıfır Atık konseptli ücretsiz Göcek Halk Plajı (ücretsiz şemsiye, gölgelik, duş, WC ve uygun fiyatlı büfe) hizmet vermektedir. Ayrıca yaz sezonunda merkez iskeleden kalkan deniz taksileriyle 10–15 dakikada çam ağaçlı Göcek Adası’na (İncirli) geçilebilir.',
      note: 'Kış notu: Göcek Adası’na tarifeli deniz taksileri yalnızca sıcak sezonda (yaklaşık Mayıs–Ekim) çalışır; kışın özel tekne gerekir.',
    },
    bayEyebrow: 'Körfez, 12 Adalar ve Marinalar',
    bayTitle: '12 Adalar Rotası ve Altı Marina',
    baySubtitle:
      'Göcek’in asıl büyüsü: su altı antik kalıntılarla dolu korunaklı koylar, megayat marinaları ve koyların ortasında demirleyen yüzen süpermarketler.',
    bayCards: [
      {
        badge: 'Şnorkel ve Tarih',
        badgeIcon: 'water',
        title: 'Kleopatra Hamam Koyu',
        meta: 'Denizden 12 km veya Sarsala’dan 1,5–2 sa yürüyüş',
        description:
          'Çamlarla çevrili turkuaz koyda su altında kalmış Bizans hamam kalıntıları arasında yüzebilirsiniz. Kıyıda restoran iskeleleri vardır; taşlık dipte deniz ayakkabısı şarttır.',
        internalHref: '/gocek/beach/hamam',
        internalLabel: 'Koy Detayı',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hamam+Koyu+Gocek',
        mapsLabel: 'Harita',
      },
      {
        badge: 'Körfezin Simgesi',
        badgeIcon: 'water',
        title: 'Bedri Rahmi Koyu (Taşyaka)',
        meta: 'Denizden 10 km • 1974 balık resmi & Likya mezarları',
        description:
          'Ünlü ressam Bedri Rahmi Eyüboğlu’nun 1974’te kıyıdaki bir kayaya içine altı hayvan figürü gizleyerek çizdiği balık resmiyle anılır. Yamaçta Likya kaya mezarları, aşağıda ahşap iskeleli restoranlar bulunur.',
        internalHref: '/gocek/beach/bedri',
        internalLabel: 'Koy Detayı',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bedri+Rahmi+Koyu+Gocek',
        mapsLabel: 'Harita',
      },
      {
        badge: 'Tarihi Tersane',
        badgeIcon: 'water',
        title: 'Tersane Adası',
        meta: 'Denizden 9 km • Yaz ve Kış Limanları',
        description:
          'Körfezin en büyük adası, her rüzgara kapalı Kış Limanı’yla ünlüdür. Adada eski tersane kalıntıları ve 1923 mübadelesiyle boşaltılmış Rum köyünün taş evleri gezilebilir (spor ayakkabı önerilir).',
        internalHref: '/gocek/beach/tersane',
        internalLabel: 'Ada Detayı',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Tersane+Adasi+Gocek',
        mapsLabel: 'Harita',
      },
      {
        badge: 'Sığ Lagün',
        badgeIcon: 'water',
        title: 'Yassıca Adaları',
        meta: 'Denizden 7 km • 5 adacık ve kumsal dil',
        description:
          'Beş küçük ıssız adacığı birbirine yaklaştıran kum dilinin ucunda çocuklu aileler için ideal sığ bir doğal havuz oluşur. Sabit tesis yoktur; yazın teknelere taze gözleme satan kayıklar yanaşır.',
        internalHref: '/gocek/beach/yassica',
        internalLabel: 'Adalar Detayı',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Yassica+Adalari+Gocek',
        mapsLabel: 'Harita',
      },
      {
        badge: 'Süperyatlar ve Mavi Kart',
        badgeIcon: 'anchor',
        title: 'Küçük Kasabada 6 Marina',
        meta: 'D-Marin, Port Azure, Skopea, Marinturk x2, Club, Belediye',
        description:
          'D-Marin 75 m’ye kadar, Port Azure ise 250 m tek parça iskelesiyle 40–140 m arası megayatları ağırlar; Skopea ve Belediye İskelesi merkezdedir, Club Marina Büngüş Koyu’ndadır. Körfezde atık kontrolü dijital Mavi Kart (DAU) ile sıkı denetlenir.',
        internalHref: '/yachting',
        internalLabel: 'Yatçılık Rehberi',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=D-Marin+Gocek',
        mapsLabel: 'Harita',
      },
      {
        badge: 'Göcek Ayrıcalığı',
        badgeIcon: 'ship',
        title: 'Yüzen Süpermarketler ve İskele Teslimatı',
        meta: 'Migros Deniz Market • CarrefourSA Mavi',
        description:
          'Merkezdeki Migros ve CarrefourSA şubeleri teknelere doğrudan iskeleye sipariş ulaştırır; yaz aylarında ise 40 metrelik Migros Deniz Market ve CarrefourSA Mavi teknesi koylardaki yatlara kara fiyatlarıyla alışveriş imkanı sunar.',
        internalHref: '/services/yacht-rental',
        internalLabel: 'Yat Kiralama',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gocek+Marina',
        mapsLabel: 'Harita',
      },
    ],
    diningEyebrow: 'Yeme-İçme ve Kahve',
    diningTitle: 'Belediye Kafesinden Marina Restoranlarına Mekanlar',
    diningSubtitle:
      'Marinaların hemen önündeki restoranlarda hesap ortalamanın üzerindedir; ancak merkezde çamlar altında belediye kafesi ve yıllardır değişmeyen lezzet durakları da vardır.',
    gastronomyLinkLabel: 'Bölge Gastronomisi',
    diningSpots: [
      {
        badge: 'Denize Sıfır Belediye Kafesi',
        badgeTone: 'emerald',
        title: 'Fethiye Belediyesi Halk Evi (Göcek Kafe)',
        address: 'Göcek Mah., İskele Sokak No:2 (çamlık sahil bahçesi, GPS: 36.7529, 28.9422)',
        description:
          'Fethiye Belediyesi tarafından sabah ~08.00’den itibaren self-servis olarak işletilen denize sıfır sosyal tesis. Çay, kahve, kahvaltı tabağı, tost, pide ve tatlı için Göcek’in en hesaplı ve samimi noktasıdır.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.752887,28.942236',
        mapsLabel: 'Haritada Göster',
      },
      {
        badge: 'İskele Deniz Ürünleri',
        badgeTone: 'amber',
        title: 'Can Restaurant',
        address: 'Skopea Marina, Turgut Özal Cad.',
        description:
          'Skopea Marina içinde su kenarındaki gölgeli terasıyla yatçıların yıllardır değişmeyen adresi. Günlük taze Ege balıkları, geniş meze dolabı ve özel Tuzda Balık sunumuyla öne çıkar.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Can+Restaurant+Skopea+Marina+Gocek',
        mapsLabel: 'Harita',
      },
      {
        badge: 'Kahve, Kahvaltı ve Çalışma',
        badgeTone: 'cyan',
        title: 'West Cafe & Bistro',
        address: 'Göcek Mah., Çarşı Yolu Cad. No:24/A (marina yakını)',
        description:
          'Sabahtan gece geç saatlere kadar açık hareketli bistro-kafe. Sabahları nitelikli kahve ve kruvasan, gündüz dizüstü bilgisayarla çalışma, akşamları ise yat direklerine karşı kokteyl ve akşam yemeği için tercih edilir.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=West+Cafe+Bistro+Gocek',
        mapsLabel: 'Harita',
      },
      {
        badge: '1999’dan Beri',
        badgeTone: 'amber',
        title: 'Kebab Hospital (Antep Sofrası)',
        address: 'Göcek Mah., Turgut Özal / Çarşı Yolu Cad. No:55',
        description:
          '1999’dan beri marina hattında hizmet veren köklü Gaziantep mutfağı. Pahalı balık menülerine mola verip odun ateşinde kebap, lahmacun ve pide yemek isteyenlerin klasik durağı.',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kebab+Hospital+Gocek',
        mapsLabel: 'Harita',
      },
    ],
    practicalEyebrow: 'Ulaşım ve İpuçları',
    practicalTitle: 'Pazar Pazarı, Tünel, Dolmuş ve Karadan Koylar',
    practicalSubtitle:
      'D400 hattı, merkez otopark çözümü ve tekne kiralamadan 10–25 dakikada arabayla ulaşılan sakin koylar.',
    practicalCards: [
      {
        title: 'Pazar Pazarı (Göcek Kapalı Pazar Yeri)',
        scheduleOrMeta: 'Her Pazar 08:00–17:00 • Pzt–Cmt otopark',
        description:
          'İnönü Bulvarı üzerinde belediye binasının arkasındaki kapalı pazar alanı (GPS: 36.7577, 28.9411). Pazarları taze incir, narenciye, peynir ve peştemal tezgahlarıyla dolar; haftanın diğer altı günü Kordon’a 5 dk mesafede en pratik merkez otoparkı olarak kullanılır.',
        href: '/articles/markets-shopping',
        hrefLabel: 'Bölge Pazarları',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.75772,28.94105',
        mapsLabel: 'Harita',
        icon: 'market',
      },
      {
        title: 'Ücretli Göcek Tüneli ve Ücretsiz Dağ Yolu',
        scheduleOrMeta: 'Dalaman – Göcek arası D400 yolu',
        description:
          '1 dakikalık tünel geçişi ücretlidir (nakit kabul edilmez — kiralık araç HGS etiketi veya kart geçerlidir). Aceleniz yoksa gişe öncesi eski ücretsiz Göcek Rampası dağ yoluna saparak çam ve körfez manzarasıyla ücretsiz geçebilirsiniz (+20–30 dk).',
        href: '/gocek/transport',
        hrefLabel: 'Ulaşım Rehberi',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gocek+Tuneli',
        mapsLabel: 'Tünel Harita',
        icon: 'car',
      },
      {
        title: 'DLM Havalimanı, Servis ve Dolmuş Durağı',
        scheduleOrMeta: 'DLM 22 km (~20–25 dk) • Fethiye ~30 km',
        description:
          'Havalimanı ile Fethiye arasında çalışan Havaş ve MUTTAŞ otobüsleri D400 üzerinde Göcek’te yolcu indirir. Fethiye ve İnlice Plajı dolmuşları merkezdeki Göcek Dolmuş Durağı’ndan (GPS: 36.7538, 28.9405) kalkar.',
        href: '/gocek/transport',
        hrefLabel: 'Nasıl Gidilir?',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36.7538,28.9405',
        mapsLabel: 'Durak Harita',
        icon: 'bus',
      },
      {
        title: 'Yakındaki Karadan Ulaşılan Doğal Koylar',
        scheduleOrMeta: 'Merkezden araçla 10–25 dakika',
        description:
          'Teknesiz doğa arayanlar için tesis bulunmayan ücretsiz Ayten Koyu (Poruklu), Fethiye yolundaki sığla ormanlı Günlüklü Koyu ve Kapıdağ Yarımadası üzerinden inilen Sarsala ile Kille koyları öne çıkar.',
        href: '/gocek/beaches',
        hrefLabel: 'Tüm Plaj ve Koylar',
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ayten+Koyu+Gocek',
        mapsLabel: 'Ayten Koyu',
        icon: 'compass',
      },
    ],
  },
};

const badgeToneClasses: Record<'amber' | 'cyan' | 'emerald', string> = {
  amber: 'bg-amber-50 text-amber-800 border-amber-200/80',
  cyan: 'bg-cyan-50 text-cyan-800 border-cyan-200/80',
  emerald: 'bg-emerald-50 text-emerald-800 border-emerald-200/80',
};

function renderBayIcon(kind: BayMarineCard['badgeIcon']) {
  switch (kind) {
    case 'anchor':
      return <FaAnchor size={9} />;
    case 'ship':
      return <FaShip size={9} />;
    default:
      return <FaWater size={9} />;
  }
}

function renderPracticalIcon(kind: PracticalCard['icon']) {
  switch (kind) {
    case 'market':
      return <FaShoppingBasket size={16} />;
    case 'car':
      return <FaCar size={16} />;
    case 'bus':
      return <FaBus size={16} />;
    case 'compass':
    default:
      return <FaCompass size={16} />;
  }
}

export default function GocekInsiderSections({ locale }: { locale: LocaleCode }) {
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
      {/* 1. Honest Beach Access in Göcek: Blue Point (D-Resort) + İnlice + Halk Plajı / Göcek Adası */}
      <section className="space-y-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-cyan-600 mb-1">
            <FaUmbrellaBeach size={11} />
            <span>{t.swimEyebrow}</span>
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-1.5">
            {t.swimTitle}
          </h2>
          <p className="text-sm text-slate-600 font-medium max-w-3xl leading-relaxed">
            {t.swimSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card 1: Blue Point Beach (D-Resort Göcek) */}
          <article className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm flex flex-col">
            <div className="relative h-60 w-full overflow-hidden">
              <Image
                src="/api/images/locations/gocek/beach/dresort/dresort.jpg"
                alt={t.bluePoint.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-600 text-white text-[11px] font-bold uppercase tracking-wider shadow">
                  <FaUmbrellaBeach size={11} />
                  <span>{t.bluePoint.badge}</span>
                </span>
              </div>
              <div className="absolute bottom-3.5 left-4 right-4 text-white">
                <p className="text-xs font-bold text-amber-200">{t.bluePoint.meta}</p>
              </div>
            </div>
            <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
              <div className="space-y-3">
                <h3 className="text-xl font-extrabold text-slate-900 leading-snug">
                  {t.bluePoint.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {t.bluePoint.summary}
                </p>
                <ul className="space-y-1.5">
                  {t.bluePoint.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                      <FaCheckCircle size={12} className="text-amber-600 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="rounded-xl bg-amber-50 border border-amber-200/70 px-3.5 py-2.5 text-xs font-semibold text-amber-900">
                  {t.bluePoint.winterTip}
                </div>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <Link
                  href={localize('/gocek/beach/dresort')}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 px-4 py-2.5 text-xs font-extrabold text-white transition-colors"
                >
                  <span>{t.bluePoint.pageBtn}</span>
                  <FaChevronRight size={10} />
                </Link>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=D-Resort+Gocek+Blue+Point+Beach"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-sky-50 px-4 py-2.5 text-xs font-bold text-slate-700 transition-colors"
                >
                  <FaMapMarkerAlt size={11} className="text-rose-500" />
                  <span>{t.bluePoint.mapsBtn}</span>
                  <FaExternalLinkAlt size={9} className="text-slate-400" />
                </a>
              </div>
            </div>
          </article>

          {/* Card 2: İnlice Public Beach */}
          <article className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm flex flex-col">
            <div className="relative h-60 w-full overflow-hidden">
              <Image
                src="/api/images/locations/gocek/beach/inlice/inlice.jpg"
                alt={t.inlice.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-600 text-white text-[11px] font-bold uppercase tracking-wider shadow">
                  <FaUmbrellaBeach size={11} />
                  <span>{t.inlice.badge}</span>
                </span>
              </div>
              <div className="absolute bottom-3.5 left-4 right-4 text-white">
                <p className="text-xs font-bold text-cyan-200">{t.inlice.meta}</p>
              </div>
            </div>
            <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
              <div className="space-y-3">
                <h3 className="text-xl font-extrabold text-slate-900 leading-snug">
                  {t.inlice.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {t.inlice.summary}
                </p>
                <ul className="space-y-1.5">
                  {t.inlice.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                      <FaCheckCircle size={12} className="text-cyan-600 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="rounded-xl bg-sky-50 border border-sky-200/70 px-3.5 py-2.5 text-xs font-semibold text-sky-900">
                  {t.inlice.tip}
                </div>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <Link
                  href={localize('/gocek/beach/inlice')}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 px-4 py-2.5 text-xs font-extrabold text-white transition-colors"
                >
                  <span>{t.inlice.pageBtn}</span>
                  <FaChevronRight size={10} />
                </Link>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Inlice+Halk+Plaji+Gocek"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-sky-50 px-4 py-2.5 text-xs font-bold text-slate-700 transition-colors"
                >
                  <FaMapMarkerAlt size={11} className="text-rose-500" />
                  <span>{t.inlice.mapsBtn}</span>
                  <FaExternalLinkAlt size={9} className="text-slate-400" />
                </a>
              </div>
            </div>
          </article>
        </div>

        {/* Public Town Beach & Water Taxi Callout */}
        <div className="rounded-2xl bg-sky-50/80 border border-sky-200/80 p-5 sm:p-6 flex flex-col sm:flex-row items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-cyan-600 text-white flex items-center justify-center shrink-0 shadow-xs">
            <FaShip size={20} />
          </div>
          <div className="space-y-1.5">
            <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-cyan-700">
              {t.moreWaterCallout.badge}
            </span>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
              {t.moreWaterCallout.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {t.moreWaterCallout.description}
            </p>
            <p className="text-xs font-bold text-cyan-800 pt-0.5">
              {t.moreWaterCallout.note}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Gulf, 12 Islands, 6 Marinas & Floating Supermarkets */}
      <section className="space-y-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-600 mb-1">
            <FaAnchor size={11} />
            <span>{t.bayEyebrow}</span>
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-1.5">
            {t.bayTitle}
          </h2>
          <p className="text-sm text-slate-600 font-medium max-w-3xl leading-relaxed">
            {t.baySubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {t.bayCards.map((card, idx) => (
            <article
              key={idx}
              className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex flex-col justify-between gap-4 hover:border-cyan-300 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-bold uppercase tracking-wider">
                    {renderBayIcon(card.badgeIcon)}
                    <span>{card.badge}</span>
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                  {card.title}
                </h3>
                <p className="text-[11px] font-bold text-cyan-700">{card.meta}</p>
                <p className="text-xs text-slate-600 leading-relaxed">{card.description}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                <Link
                  href={localize(card.internalHref)}
                  className="inline-flex items-center gap-1 rounded-lg bg-cyan-50 hover:bg-cyan-100 border border-cyan-200 px-2.5 py-1.5 text-[11px] font-bold text-cyan-800 transition-colors"
                >
                  <span>{card.internalLabel}</span>
                  <FaChevronRight size={9} />
                </Link>
                <a
                  href={card.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-50 hover:bg-sky-50 border border-slate-200 px-2.5 py-1.5 text-[11px] font-bold text-slate-700 transition-colors"
                >
                  <FaMapMarkerAlt size={10} className="text-rose-500" />
                  <span>{card.mapsLabel}</span>
                  <FaExternalLinkAlt size={8} className="text-slate-400" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Dining & Municipal Café in Göcek */}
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Practical Logistics, Sunday Market, Tunnel & Wild Coves */}
      <section className="space-y-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-sky-700 mb-1">
            <FaPlane size={11} />
            <span>{t.practicalEyebrow}</span>
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-1.5">
            {t.practicalTitle}
          </h2>
          <p className="text-sm text-slate-600 font-medium max-w-3xl leading-relaxed">
            {t.practicalSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {t.practicalCards.map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex flex-col justify-between gap-4 hover:border-cyan-300 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center shrink-0">
                    {renderPracticalIcon(card.icon)}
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
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
